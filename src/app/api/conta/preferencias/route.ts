import { NextResponse } from "next/server";
import { getSupabaseAdmin } from "@/lib/supabase";
import { usuarioDaRequisicao } from "@/lib/contaServidor";
import { hojeBrasilia, type Idioma } from "@/lib/cartaDoDia/config";
import { brevoAdicionarNaLista, brevoAtualizarContato, brevoTirarDaLista } from "@/lib/cartaDoDia/brevo";
import {
  COLUNAS,
  enviarCarta,
  separarNome,
  supabaseConfigurado,
  TABELA_ASSINANTES,
  type Assinante,
} from "@/lib/cartaDoDia/servico";

// Preferências da Minha conta: idioma e o tarô diário por e-mail (carta do dia).
// A assinatura da carta do dia é ligada ao e-mail da conta.

export const dynamic = "force-dynamic";
export const maxDuration = 30;

type StatusCarta = "ativo" | "pendente" | "saiu" | "nenhum";

function nascimentoValido(valor: string, hoje: string): boolean {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(valor)) return false;
  const [a, m, d] = valor.split("-").map(Number);
  const data = new Date(Date.UTC(a, m - 1, d));
  if (data.getUTCFullYear() !== a || data.getUTCMonth() !== m - 1 || data.getUTCDate() !== d) return false;
  return a >= 1900 && valor <= hoje;
}

function resumo(a: Assinante | null): { status: StatusCarta; temDados: boolean } {
  if (!a) return { status: "nenhum", temDados: false };
  return { status: a.status, temDados: Boolean(a.nome_completo && a.data_nascimento) };
}

export async function GET(req: Request) {
  if (!supabaseConfigurado()) return NextResponse.json({ ok: false, code: "not_configured" }, { status: 500 });
  const usuario = await usuarioDaRequisicao(req);
  if (!usuario) return NextResponse.json({ ok: false, code: "sessao" }, { status: 401 });

  const db = getSupabaseAdmin();
  const r = await db.from(TABELA_ASSINANTES).select(COLUNAS).eq("email", usuario.email).maybeSingle();
  if (r.error) {
    console.error("[conta] Supabase:", r.error.message);
    return NextResponse.json({ ok: false, code: "server_error" }, { status: 502 });
  }
  return NextResponse.json({ ok: true, carta: resumo(r.data as Assinante | null) });
}

export async function POST(req: Request) {
  if (!supabaseConfigurado()) return NextResponse.json({ ok: false, code: "not_configured" }, { status: 500 });
  const usuario = await usuarioDaRequisicao(req);
  if (!usuario) return NextResponse.json({ ok: false, code: "sessao" }, { status: 401 });

  let body: { acao?: unknown; ligar?: unknown; nome?: unknown; nascimento?: unknown; idioma?: unknown } = {};
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ ok: false, code: "bad_request" }, { status: 400 });
  }

  const idioma: Idioma = body.idioma === "es" ? "es" : "pt";
  const db = getSupabaseAdmin();
  const busca = await db.from(TABELA_ASSINANTES).select(COLUNAS).eq("email", usuario.email).maybeSingle();
  if (busca.error) {
    console.error("[conta] Supabase:", busca.error.message);
    return NextResponse.json({ ok: false, code: "server_error" }, { status: 502 });
  }
  const atual = busca.data as Assinante | null;
  const agora = new Date().toISOString();

  // Idioma: muda o idioma dos e-mails da carta do dia, se a pessoa assina
  if (body.acao === "idioma") {
    if (atual && atual.idioma !== idioma) {
      const r = await db.from(TABELA_ASSINANTES).update({ idioma, atualizado_em: agora }).eq("id", atual.id);
      if (r.error) return NextResponse.json({ ok: false, code: "server_error" }, { status: 502 });
      if (atual.status === "ativo") {
        // Troca de lista no Brevo quando cada idioma tem a sua
        await brevoTirarDaLista(atual.email, atual.idioma);
        await brevoAdicionarNaLista(atual.email, idioma);
      }
    }
    return NextResponse.json({ ok: true });
  }

  if (body.acao !== "carta") return NextResponse.json({ ok: false, code: "bad_request" }, { status: 400 });

  // Desligar
  if (body.ligar !== true) {
    if (atual && atual.status !== "saiu") {
      const r = await db
        .from(TABELA_ASSINANTES)
        .update({ status: "saiu", saiu_em: agora, atualizado_em: agora })
        .eq("id", atual.id)
        .select(COLUNAS)
        .single();
      if (r.error) return NextResponse.json({ ok: false, code: "server_error" }, { status: 502 });
      const brevo = await brevoTirarDaLista(atual.email, atual.idioma);
      if (!brevo.ok) console.error(`[conta] Brevo não tirou da lista (${brevo.status})`);
      return NextResponse.json({ ok: true, carta: resumo(r.data as Assinante) });
    }
    return NextResponse.json({ ok: true, carta: resumo(atual) });
  }

  // Ligar: com nome e nascimento já guardados, só reativa. Sem eles, pede os dois.
  const hoje = hojeBrasilia();
  let nomeCompleto = atual?.nome_completo || "";
  let nascimento = atual?.data_nascimento || "";
  if (!nomeCompleto || !nascimento) {
    nomeCompleto = typeof body.nome === "string" ? body.nome.replace(/\s+/g, " ").trim() : "";
    nascimento = typeof body.nascimento === "string" ? body.nascimento.trim() : "";
    if (nomeCompleto.length < 2 || nomeCompleto.length > 120 || !/\p{L}.*\p{L}/u.test(nomeCompleto) || /[<>]/.test(nomeCompleto)) {
      return NextResponse.json({ ok: false, code: "nome_invalido" }, { status: 400 });
    }
    if (!nascimentoValido(nascimento, hoje)) {
      return NextResponse.json({ ok: false, code: "nascimento_invalido" }, { status: 400 });
    }
  }
  const { primeiro, resto } = separarNome(nomeCompleto);
  const dados = {
    nome_completo: nomeCompleto,
    primeiro_nome: primeiro,
    data_nascimento: nascimento,
    status: "ativo",
    saiu_em: null,
    atualizado_em: agora,
  };

  const salvo = atual
    ? await db.from(TABELA_ASSINANTES).update(dados).eq("id", atual.id).select(COLUNAS).single()
    : await db.from(TABELA_ASSINANTES).insert({ ...dados, email: usuario.email, idioma }).select(COLUNAS).single();
  if (salvo.error) {
    console.error("[conta] Supabase:", salvo.error.message);
    return NextResponse.json({ ok: false, code: "server_error" }, { status: 502 });
  }
  const assinante = salvo.data as Assinante;

  const brevo = await brevoAtualizarContato(assinante.email, assinante.idioma, primeiro, resto, nascimento);
  if (!brevo.ok) console.error(`[conta] Brevo não atualizou o contato (${brevo.status})`);

  // Quem nunca recebeu ganha a primeira carta na hora, como no cadastro do site
  if (!assinante.ultimo_envio) await enviarCarta(assinante, "boas-vindas", hoje);

  return NextResponse.json({ ok: true, carta: resumo(assinante) });
}
