import { configCartaDoDia, hojeBrasilia } from "@/lib/cartaDoDia/config";
import { montarEmail } from "@/lib/cartaDoDia/email";
import { findArcano } from "@/data/arcanos";
import { cartaPorNumero, sortearCarta } from "@/lib/cartaDoDia/servico";

// Prévia do e-mail no navegador, sem mandar nada:
//   /api/carta-do-dia/previa?chave=SEU_CRON_SECRET
//   &carta=a-torre  (opcional, nome da carta como no endereço em português)
//   &lang=es        (opcional)
//   &tipo=boas-vindas (opcional)
//   &nome=Darlan    (opcional)

export const dynamic = "force-dynamic";

export async function GET(req: Request) {
  const c = configCartaDoDia();
  const p = new URL(req.url).searchParams;
  if (!c.cronSecret || p.get("chave") !== c.cronSecret) {
    return new Response("Não autorizado", { status: 401 });
  }
  const lang = p.get("lang") === "es" ? "es" : "pt";
  const carta = findArcano("pt", p.get("carta") || "") ?? cartaPorNumero(sortearCarta(null));
  const { assunto, html } = montarEmail({
    lang,
    tipo: p.get("tipo") === "boas-vindas" ? "boas-vindas" : "diario",
    primeiroNome: (p.get("nome") || "").slice(0, 40),
    carta,
    dataIso: hojeBrasilia(),
    token: "00000000-0000-0000-0000-000000000000",
  });
  return new Response(html.replace("<body", `<!-- Assunto: ${assunto.replace(/--/g, "")} --><body`), {
    headers: { "content-type": "text/html; charset=utf-8", "x-robots-tag": "noindex" },
  });
}
