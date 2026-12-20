import { NextResponse } from "next/server";
import { getSupabaseAdmin } from "@/lib/supabase";
import { configCartaDoDia, EMAIL_RE } from "@/lib/cartaDoDia/config";
import { brevoAdicionarNaLista } from "@/lib/cartaDoDia/brevo";
import { supabaseConfigurado, TABELA_ASSINANTES } from "@/lib/cartaDoDia/servico";

// Passo 1 da carta do dia: a pessoa deixa o e-mail no bloco "Receba uma carta de tarot por dia".
// O e-mail é guardado no Supabase e entra na lista do Brevo. A resposta traz o código (token)
// que leva para o passo 2, a página /carta-do-dia, onde a pessoa preenche nome e nascimento.

export const dynamic = "force-dynamic";

export async function POST(req: Request) {
  let body: { email?: unknown; lang?: unknown; website?: unknown } = {};
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ ok: false, code: "bad_request" }, { status: 400 });
  }

  const lang: "pt" | "es" = body.lang === "es" ? "es" : "pt";
  const email = typeof body.email === "string" ? body.email.trim().toLowerCase() : "";

  // Campo-isca preenchido: é robô. Responde "ok" sem cadastrar.
  if (typeof body.website === "string" && body.website.trim() !== "") {
    return NextResponse.json({ ok: true });
  }

  if (!email || email.length > 254 || !EMAIL_RE.test(email)) {
    return NextResponse.json({ ok: false, code: "invalid_email" }, { status: 400 });
  }

  // 1. Supabase: cria o assinante (ou reaproveita o cadastro que já existe)
  let token: string | null = null;
  if (supabaseConfigurado()) {
    try {
      const db = getSupabaseAdmin();
      const existente = await db.from(TABELA_ASSINANTES).select("id,token,status").eq("email", email).maybeSingle();
      if (existente.error) throw existente.error;

      if (existente.data) {
        token = existente.data.token as string;
        if (existente.data.status === "saiu") {
          await db
            .from(TABELA_ASSINANTES)
            .update({ status: "pendente", saiu_em: null, idioma: lang, atualizado_em: new Date().toISOString() })
            .eq("id", existente.data.id);
        }
      } else {
        const novo = await db.from(TABELA_ASSINANTES).insert({ email, idioma: lang }).select("token").single();
        if (novo.error) {
          // Duas inscrições ao mesmo tempo com o mesmo e-mail: pega a que entrou primeiro
          if (novo.error.code === "23505") {
            const outra = await db.from(TABELA_ASSINANTES).select("token").eq("email", email).single();
            token = (outra.data?.token as string) ?? null;
          } else {
            throw novo.error;
          }
        } else {
          token = novo.data.token as string;
        }
      }
    } catch (err) {
      console.error("[carta-do-dia] Supabase recusou o cadastro (rodou o supabase/carta-do-dia.sql?):", err);
    }
  }

  // 2. Brevo: coloca o contato na lista (se falhar, o cadastro no Supabase continua valendo)
  const { apiKey, lista } = configCartaDoDia();
  let brevoOk = false;
  if (apiKey && lista(lang)) {
    const res = await brevoAdicionarNaLista(email, lang);
    brevoOk = res.ok;
    if (!res.ok) {
      if (res.status === 400 && /invalid.*email|email.*invalid/i.test(res.texto) && !token) {
        return NextResponse.json({ ok: false, code: "invalid_email" }, { status: 400 });
      }
      console.error(`[carta-do-dia] Brevo recusou o contato (${res.status}): ${res.texto.slice(0, 300)}`);
    }
  }

  if (token) return NextResponse.json({ ok: true, token });
  if (brevoOk) return NextResponse.json({ ok: true }); // sem Supabase: só entrou na lista, como na v23

  if (!supabaseConfigurado() && !(apiKey && lista(lang))) {
    console.error("[carta-do-dia] Faltam as variáveis do Supabase e do Brevo na Vercel.");
    return NextResponse.json({ ok: false, code: "not_configured" }, { status: 500 });
  }
  return NextResponse.json({ ok: false, code: "server_error" }, { status: 502 });
}

// Conferência rápida pelo navegador: /api/carta-do-dia
// Mostra se as variáveis e a tabela estão prontas, sem revelar chave nem e-mail.
export async function GET() {
  const c = configCartaDoDia();
  const chave = !c.apiKey
    ? "faltando"
    : c.apiKey.startsWith("xsmtpsib-")
      ? "smtp (incorreta, use uma chave de API)"
      : "configurada";

  let tabela = "sem as variáveis do Supabase";
  if (supabaseConfigurado()) {
    try {
      const db = getSupabaseAdmin();
      const r = await db.from(TABELA_ASSINANTES).select("id", { count: "exact", head: true });
      if (r.error) throw r.error;
      tabela = "ok";
    } catch {
      tabela = "faltando (rode o supabase/carta-do-dia.sql no Supabase)";
    }
  }

  return NextResponse.json({
    bloco: "carta-do-dia",
    versao: "v36",
    chave,
    lista: c.listPt ?? "faltando",
    listaEspanhol: c.listEs ?? "usa a mesma lista",
    tabela,
    remetente: c.remetenteEmail,
    envioDiario: c.envioLigado ? "ligado" : c.emailTeste ? "teste (só para o e-mail de teste)" : "desligado",
    limiteDiario: c.limiteDiario,
    segredoDoAgendamento: c.cronSecret ? "configurado" : "faltando",
  });
}
