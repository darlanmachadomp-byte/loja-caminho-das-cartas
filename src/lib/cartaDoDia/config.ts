// Configuração da "carta do dia" por e-mail (v36). Tudo vem das variáveis da Vercel.
// A lista completa, com explicação, está em COMO-ATIVAR-TARO-DIARIO.md e no .env.example.

/** Tolera espaços, aspas e "#" colados por engano no painel da Vercel */
export function cleanEnv(value: string | undefined): string {
  return (value || "").trim().replace(/^["']+|["']+$/g, "").trim();
}

function numeroEnv(value: string | undefined): number | null {
  const n = Number(cleanEnv(value).replace(/^#/, ""));
  return Number.isInteger(n) && n > 0 ? n : null;
}

export type Idioma = "pt" | "es";

export const FUSO = "America/Sao_Paulo";

export function siteUrl(): string {
  return (cleanEnv(process.env.NEXT_PUBLIC_SITE_URL) || "https://www.ocaminhodascartas.com.br").replace(/\/$/, "");
}

export function configCartaDoDia() {
  const apiKey = cleanEnv(process.env.BREVO_API_KEY);
  const listPt = numeroEnv(process.env.BREVO_LIST_CARTA_DO_DIA_ID);
  const listEs = numeroEnv(process.env.BREVO_LIST_CARTA_DO_DIA_ES_ID);
  const remetenteEmail = cleanEnv(process.env.CARTA_DO_DIA_REMETENTE) || "contato@ocaminhodascartas.com.br";
  const remetenteNome = cleanEnv(process.env.CARTA_DO_DIA_REMETENTE_NOME) || "O Caminho das Cartas";
  const responderPara = cleanEnv(process.env.CARTA_DO_DIA_RESPONDER_PARA);
  // Envio diário só sai para todo mundo com CARTA_DO_DIA_ENVIO_LIGADO=true
  const envioLigado = cleanEnv(process.env.CARTA_DO_DIA_ENVIO_LIGADO).toLowerCase() === "true";
  // Enquanto o envio está desligado, o envio diário vai só para este e-mail (teste)
  const emailTeste = cleanEnv(process.env.CARTA_DO_DIA_EMAIL_TESTE).toLowerCase();
  // Plano grátis do Brevo: 300 e-mails por dia, divididos com o login da loja e o quiz
  const limiteDiario = numeroEnv(process.env.CARTA_DO_DIA_LIMITE_DIARIO) ?? 250;
  const cronSecret = cleanEnv(process.env.CRON_SECRET);
  return {
    apiKey,
    listPt,
    listEs,
    lista: (lang: Idioma) => (lang === "es" ? listEs ?? listPt : listPt),
    remetenteEmail,
    remetenteNome,
    responderPara,
    envioLigado,
    emailTeste,
    limiteDiario,
    cronSecret,
  };
}

/** Data de hoje no fuso de Brasília, no formato AAAA-MM-DD */
export function hojeBrasilia(agora = new Date()): string {
  return new Intl.DateTimeFormat("en-CA", { timeZone: FUSO, year: "numeric", month: "2-digit", day: "2-digit" }).format(agora);
}

/** "20 de dezembro" / "20 de diciembre" */
export function dataPorExtenso(dataIso: string, lang: Idioma): string {
  const [a, m, d] = dataIso.split("-").map(Number);
  const data = new Date(Date.UTC(a, m - 1, d, 12));
  return new Intl.DateTimeFormat(lang === "es" ? "es" : "pt-BR", { day: "numeric", month: "long", timeZone: "UTC" }).format(data);
}

export const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
export const TOKEN_RE = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;
