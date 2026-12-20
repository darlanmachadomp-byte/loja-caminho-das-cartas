import { configCartaDoDia, type Idioma } from "./config";

// Conversa com a API do Brevo (https://developers.brevo.com).
// Usa só a chave de API (xkeysib-...), nunca a chave SMTP.

const BASE = "https://api.brevo.com/v3";

async function brevo(path: string, method: string, body?: unknown): Promise<{ ok: boolean; status: number; texto: string }> {
  const { apiKey } = configCartaDoDia();
  if (!apiKey) return { ok: false, status: 0, texto: "BREVO_API_KEY faltando" };
  try {
    const res = await fetch(`${BASE}${path}`, {
      method,
      headers: { accept: "application/json", "content-type": "application/json", "api-key": apiKey },
      body: body === undefined ? undefined : JSON.stringify(body),
      cache: "no-store",
    });
    const texto = res.status === 204 ? "" : await res.text().catch(() => "");
    return { ok: res.ok, status: res.status, texto };
  } catch (err) {
    return { ok: false, status: 0, texto: String(err) };
  }
}

/** Passo 1: coloca o e-mail na lista da carta do dia (cria o contato se for novo) */
export async function brevoAdicionarNaLista(email: string, lang: Idioma) {
  const lista = configCartaDoDia().lista(lang);
  if (!lista) return { ok: false, status: 0, texto: "lista faltando" };
  return brevo("/contacts", "POST", { email, listIds: [lista], updateEnabled: true });
}

/**
 * Passo 2: grava nome e data de nascimento no contato.
 * FIRSTNAME e LASTNAME já existem no Brevo. DATA_NASCIMENTO precisa ser criado uma vez
 * (Contatos -> Configurações -> Atributos, tipo Data). Se ainda não existir, grava só o nome.
 */
export async function brevoAtualizarContato(email: string, lang: Idioma, nome: string, sobrenome: string, nascimento: string) {
  const lista = configCartaDoDia().lista(lang);
  const base = { email, updateEnabled: true, ...(lista ? { listIds: [lista] } : {}) };
  const comData = await brevo("/contacts", "POST", {
    ...base,
    attributes: { FIRSTNAME: nome, LASTNAME: sobrenome, DATA_NASCIMENTO: nascimento },
  });
  if (comData.ok) return comData;
  if (comData.status === 400) {
    console.warn(`[carta-do-dia] Brevo recusou DATA_NASCIMENTO (crie o atributo): ${comData.texto.slice(0, 200)}`);
    return brevo("/contacts", "POST", { ...base, attributes: { FIRSTNAME: nome, LASTNAME: sobrenome } });
  }
  return comData;
}

/** Saída: tira o e-mail da lista da carta do dia (não bloqueia outros e-mails da loja) */
export async function brevoTirarDaLista(email: string, lang: Idioma) {
  const lista = configCartaDoDia().lista(lang);
  if (!lista) return { ok: true, status: 0, texto: "" };
  return brevo(`/contacts/lists/${lista}/contacts/remove`, "POST", { emails: [email] });
}

/** Manda um e-mail (API transacional do Brevo) */
export async function brevoEnviarEmail(msg: { para: string; nome?: string; assunto: string; html: string; texto: string; tag: string }) {
  const c = configCartaDoDia();
  return brevo("/smtp/email", "POST", {
    sender: { email: c.remetenteEmail, name: c.remetenteNome },
    to: [{ email: msg.para, ...(msg.nome ? { name: msg.nome.slice(0, 70) } : {}) }],
    ...(c.responderPara ? { replyTo: { email: c.responderPara } } : {}),
    subject: msg.assunto,
    htmlContent: msg.html,
    textContent: msg.texto,
    tags: ["carta-do-dia", msg.tag],
  });
}
