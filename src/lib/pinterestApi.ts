import { createHash } from "crypto";
import type Stripe from "stripe";

// API de conversões do Pinterest: avisa o Pinterest de cada compra confirmada pela Stripe.
// O token fica só na Vercel (PINTEREST_CONVERSIONS_TOKEN) e nunca aparece no código nem nos logs.
const CONTA_ANUNCIOS = "549771089301";

const sha256 = (v: string) => createHash("sha256").update(v).digest("hex");

export async function enviarCompraPinterest(session: Stripe.Checkout.Session, email: string, productIds: string[]) {
  const token = process.env.PINTEREST_CONVERSIONS_TOKEN;
  // Só envia se a pessoa aceitou os cookies de anúncios antes de pagar
  if (!token || session.metadata?.pin_ok !== "1") return;

  const siteUrl = (process.env.NEXT_PUBLIC_SITE_URL || "").replace(/\/$/, "");
  const md = session.metadata || {};
  const emailHash = sha256(email.trim().toLowerCase());
  // external_id: o mesmo e-mail codificado, para o Pinterest ligar compras da mesma pessoa
  const userData: Record<string, unknown> = { em: [emailHash], external_id: [emailHash] };
  if (md.pin_ip) userData.client_ip_address = md.pin_ip;
  if (md.pin_ua) userData.client_user_agent = md.pin_ua;
  if (md.pin_epik) userData.click_id = md.pin_epik;

  const evento = {
    event_name: "checkout",
    action_source: "web",
    event_time: Math.floor((session.created || Date.now() / 1000)),
    // Mesmo ID do evento "checkout" da tag na página de sucesso: o Pinterest conta uma vez só
    event_id: session.id,
    event_source_url: `${siteUrl}/sucesso`,
    partner_name: "direct",
    user_data: userData,
    custom_data: {
      currency: (session.currency || "brl").toUpperCase(),
      value: ((session.amount_total || 0) / 100).toFixed(2),
      order_id: session.id,
      num_items: productIds.length,
      content_ids: productIds,
      contents: productIds.map((id) => ({ id, quantity: 1 })),
    },
  };

  const teste = process.env.PINTEREST_TEST_MODE === "true" ? "?test=true" : "";
  try {
    const res = await fetch(`https://api.pinterest.com/v5/ad_accounts/${CONTA_ANUNCIOS}/events${teste}`, {
      method: "POST",
      headers: { Authorization: `Bearer ${token}`, "Content-Type": "application/json" },
      body: JSON.stringify({ data: [evento] }),
      signal: AbortSignal.timeout(5000),
    });
    if (!res.ok) {
      const corpo = (await res.text()).slice(0, 300);
      console.error(`[pinterest] Compra não enviada (${res.status}): ${corpo}`);
    }
  } catch (err) {
    console.error(`[pinterest] Falha ao enviar compra: ${err instanceof Error ? err.message : err}`);
  }
}
