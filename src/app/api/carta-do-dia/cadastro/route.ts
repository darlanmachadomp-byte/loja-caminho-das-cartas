import { NextResponse } from "next/server";
import { getSupabaseAdmin } from "@/lib/supabase";
import { hojeBrasilia, TOKEN_RE } from "@/lib/cartaDoDia/config";
import { brevoAtualizarContato } from "@/lib/cartaDoDia/brevo";
import { COLUNAS, enviarCarta, separarNome, supabaseConfigurado, TABELA_ASSINANTES, type Assinante } from "@/lib/cartaDoDia/servico";

// Passo 2 da carta do dia: nome completo e data de nascimento.
// Depois de salvar, manda na hora o primeiro e-mail com a carta sorteada.

export const dynamic = "force-dynamic";
export const maxDuration = 30;

function nascimentoValido(valor: string, hoje: string): boolean {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(valor)) return false;
  const [a, m, d] = valor.split("-").map(Number);
  const data = new Date(Date.UTC(a, m - 1, d));
  if (data.getUTCFullYear() !== a || data.getUTCMonth() !== m - 1 || data.getUTCDate() !== d) return false;
  return a >= 1900 && valor <= hoje;
}

export async function POST(req: Request) {
  let body: { token?: unknown; nome?: unknown; nascimento?: unknown; website?: unknown } = {};
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ ok: false, code: "bad_request" }, { status: 400 });
  }

  if (typeof body.website === "string" && body.website.trim() !== "") {
    return NextResponse.json({ ok: true, primeiroNome: "", enviado: true });
  }

  const token = typeof body.token === "string" ? body.token.trim() : "";
  const nomeCompleto = typeof body.nome === "string" ? body.nome.replace(/\s+/g, " ").trim() : "";
  const nascimento = typeof body.nascimento === "string" ? body.nascimento.trim() : "";
  const hoje = hojeBrasilia();

  if (!TOKEN_RE.test(token)) return NextResponse.json({ ok: false, code: "token_invalido" }, { status: 400 });
  if (nomeCompleto.length < 2 || nomeCompleto.length > 120 || !/\p{L}.*\p{L}/u.test(nomeCompleto) || /[<>]/.test(nomeCompleto)) {
    return NextResponse.json({ ok: false, code: "nome_invalido" }, { status: 400 });
  }
  if (!nascimentoValido(nascimento, hoje)) {
    return NextResponse.json({ ok: false, code: "nascimento_invalido" }, { status: 400 });
  }
  if (!supabaseConfigurado()) {
    console.error("[carta-do-dia] Faltam as variáveis do Supabase na Vercel.");
    return NextResponse.json({ ok: false, code: "not_configured" }, { status: 500 });
  }

  const db = getSupabaseAdmin();
  const busca = await db.from(TABELA_ASSINANTES).select(COLUNAS).eq("token", token).maybeSingle();
  if (busca.error) {
    console.error("[carta-do-dia] Supabase:", busca.error.message);
    return NextResponse.json({ ok: false, code: "server_error" }, { status: 502 });
  }
  if (!busca.data) return NextResponse.json({ ok: false, code: "token_invalido" }, { status: 404 });

  const { primeiro, resto } = separarNome(nomeCompleto);
  const atualizado = await db
    .from(TABELA_ASSINANTES)
    .update({
      nome_completo: nomeCompleto,
      primeiro_nome: primeiro,
      data_nascimento: nascimento,
      status: "ativo",
      saiu_em: null,
      atualizado_em: new Date().toISOString(),
    })
    .eq("id", busca.data.id)
    .select(COLUNAS)
    .single();
  if (atualizado.error) {
    console.error("[carta-do-dia] Supabase:", atualizado.error.message);
    return NextResponse.json({ ok: false, code: "server_error" }, { status: 502 });
  }
  const assinante = atualizado.data as Assinante;

  // Brevo: nome e nascimento no contato (se falhar, o cadastro continua valendo)
  const brevo = await brevoAtualizarContato(assinante.email, assinante.idioma, primeiro, resto, nascimento);
  if (!brevo.ok) console.error(`[carta-do-dia] Brevo não atualizou o contato (${brevo.status}): ${brevo.texto.slice(0, 200)}`);

  // Primeira carta, na hora. Se a pessoa já recebeu uma carta hoje, não manda outra.
  let enviado = assinante.ultimo_envio === hoje;
  if (!enviado) {
    const r = await enviarCarta(assinante, "boas-vindas", hoje);
    enviado = r !== "erro";
  }

  return NextResponse.json({ ok: true, primeiroNome: primeiro, enviado });
}
