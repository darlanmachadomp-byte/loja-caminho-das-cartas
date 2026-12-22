import { NextResponse } from "next/server";
import Stripe from "stripe";
import { stripe } from "@/lib/stripe";
import { getSupabaseAdmin } from "@/lib/supabase";
import { findProductById } from "@/data/catalog";
import { enviarCompraPinterest } from "@/lib/pinterestApi";

export async function POST(req: Request) {
  const sig = req.headers.get("stripe-signature");
  const webhookSecret = process.env.STRIPE_WEBHOOK_SECRET;

  if (!sig || !webhookSecret) {
    return NextResponse.json({ error: "Webhook Stripe não configurado." }, { status: 400 });
  }

  let event: Stripe.Event;
  try {
    const rawBody = await req.text();
    event = stripe.webhooks.constructEvent(rawBody, sig, webhookSecret);
  } catch (err) {
    const msg = err instanceof Error ? err.message : "Assinatura inválida";
    return NextResponse.json({ error: msg }, { status: 400 });
  }

  if (event.type === "checkout.session.completed") {
    const session = event.data.object as Stripe.Checkout.Session;
    const email = (session.customer_details?.email || session.customer_email || "").trim().toLowerCase();
    const rawIds = (session.metadata?.product_ids || "").split(",").filter(Boolean);

    if (email && rawIds.length > 0) {
      const supabase = getSupabaseAdmin();

      // 1. Gravar pedido (idempotente por stripe_session_id)
      const { data: order, error: orderErr } = await supabase
        .from("orders")
        .upsert(
          {
            stripe_session_id: session.id,
            customer_email: email,
            amount_total: session.amount_total || 0,
            currency: session.currency || "brl",
            status: session.payment_status || "paid",
            items: rawIds,
          },
          { onConflict: "stripe_session_id" }
        )
        .select("id")
        .single();

      if (orderErr) {
        return NextResponse.json({ error: orderErr.message }, { status: 500 });
      }

      // 2. Expandir combos e liberar todos os PDFs na biblioteca do cliente
      const grantedIds = new Set<string>();
      for (const id of rawIds) {
        const prod = findProductById(id);
        if (!prod) continue;
        if (prod.comboGrants?.length) {
          prod.comboGrants.forEach((g) => grantedIds.add(g));
        } else {
          grantedIds.add(prod.id);
        }
      }

      const rows = Array.from(grantedIds).map((ebookId) => ({
        customer_email: email,
        ebook_id: ebookId,
        order_id: order?.id ?? null,
      }));

      if (rows.length > 0) {
        await supabase
          .from("user_library")
          .upsert(rows, { onConflict: "customer_email,ebook_id" });
      }

      // 3. Avisar o Pinterest da compra (API de conversões). Falha aqui não atrapalha o pedido.
      await enviarCompraPinterest(session, email, rawIds);
    }
  }

  return NextResponse.json({ received: true });
}
