import { NextResponse } from "next/server";
import { getSupabaseAdmin } from "@/lib/supabase";
import { configCartaDoDia, hojeBrasilia } from "@/lib/cartaDoDia/config";
import { COLUNAS, enviarCarta, supabaseConfigurado, TABELA_ASSINANTES, type Assinante, type ResultadoEnvio } from "@/lib/cartaDoDia/servico";

// Envio diário da carta do dia. A Vercel chama esta rota todo dia às 10h UTC (7h em Brasília),
// pelo agendamento do vercel.json. Cada assinante ativo recebe uma carta sorteada.
//
// Segurança: só roda com o CRON_SECRET (a Vercel manda sozinha). Para testar pelo navegador:
//   /api/carta-do-dia/enviar?chave=SEU_CRON_SECRET
//
// Enquanto CARTA_DO_DIA_ENVIO_LIGADO não for "true", manda só para CARTA_DO_DIA_EMAIL_TESTE.

export const dynamic = "force-dynamic";
export const maxDuration = 60;

const EM_PARALELO = 5;

function autorizado(req: Request, segredo: string): boolean {
  if (!segredo) return false;
  if (req.headers.get("authorization") === `Bearer ${segredo}`) return true;
  return new URL(req.url).searchParams.get("chave") === segredo;
}

export async function GET(req: Request) {
  const c = configCartaDoDia();
  if (!autorizado(req, c.cronSecret)) {
    return NextResponse.json({ ok: false, code: c.cronSecret ? "nao_autorizado" : "falta_CRON_SECRET" }, { status: 401 });
  }
  if (!c.apiKey || !supabaseConfigurado()) {
    return NextResponse.json({ ok: false, code: "not_configured" }, { status: 500 });
  }

  const hoje = hojeBrasilia();
  const db = getSupabaseAdmin();

  let consulta = db
    .from(TABELA_ASSINANTES)
    .select(COLUNAS)
    .eq("status", "ativo")
    .or(`ultimo_envio.is.null,ultimo_envio.lt.${hoje}`)
    .order("ultimo_envio", { ascending: true, nullsFirst: true })
    .order("criado_em", { ascending: true })
    .limit(c.limiteDiario);

  if (!c.envioLigado) {
    if (!c.emailTeste) {
      return NextResponse.json({ ok: true, modo: "desligado", enviados: 0, aviso: "Envio diário desligado. Coloque CARTA_DO_DIA_EMAIL_TESTE para testar ou CARTA_DO_DIA_ENVIO_LIGADO=true para ligar." });
    }
    consulta = consulta.eq("email", c.emailTeste);
  }

  const { data, error } = await consulta;
  if (error) {
    console.error("[carta-do-dia] Supabase:", error.message);
    return NextResponse.json({ ok: false, code: "server_error" }, { status: 502 });
  }
  const fila = (data ?? []) as Assinante[];

  const contagem: Record<ResultadoEnvio, number> = { enviado: 0, "ja-enviado": 0, erro: 0 };
  for (let i = 0; i < fila.length; i += EM_PARALELO) {
    const lote = fila.slice(i, i + EM_PARALELO);
    const resultados = await Promise.all(lote.map((a) => enviarCarta(a, "diario", hoje).catch(() => "erro" as const)));
    resultados.forEach((r) => (contagem[r] += 1));
  }

  // Quantos ficaram sem carta hoje por causa do limite diário
  let faltaram = 0;
  if (c.envioLigado && fila.length === c.limiteDiario) {
    const resto = await db
      .from(TABELA_ASSINANTES)
      .select("id", { count: "exact", head: true })
      .eq("status", "ativo")
      .or(`ultimo_envio.is.null,ultimo_envio.lt.${hoje}`);
    faltaram = resto.count ?? 0;
  }

  const resumo = {
    ok: true,
    modo: c.envioLigado ? "ligado" : "teste",
    dia: hoje,
    enviados: contagem.enviado,
    jaTinhamRecebido: contagem["ja-enviado"],
    erros: contagem.erro,
    ficaramParaAmanha: faltaram,
    ...(!c.envioLigado && fila.length === 0
      ? { aviso: "Nenhum envio de teste: o e-mail de teste precisa ter feito o cadastro completo e ainda não ter recebido a carta hoje." }
      : {}),
  };
  console.log("[carta-do-dia] Envio diário:", JSON.stringify(resumo));
  return NextResponse.json(resumo);
}
