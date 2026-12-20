import { NextResponse } from "next/server";
import { stripe } from "@/lib/stripe";

export async function GET(req: Request) {
  try {
    const { searchParams } = new URL(req.url);
    const sessionId = (searchParams.get("session_id") || "").trim();

    if (!sessionId || !sessionId.startsWith("cs_")) {
      return NextResponse.json({ paid: false }, { status: 400 });
    }

    const session = await stripe.checkout.sessions.retrieve(sessionId);
    const isPaid =
      session.payment_status === "paid" || session.status === "complete";

    if (!isPaid) {
      return NextResponse.json({ paid: false });
    }

    const productIds = (session.metadata?.product_ids || "")
      .split(",")
      .map((s) => s.trim())
      .filter(Boolean);

    const amountTotal = session.amount_total ?? 0;
    const currency = (session.currency || "brl").toUpperCase();

    return NextResponse.json({
      paid: true,
      sessionId: session.id,
      value: Number((amountTotal / 100).toFixed(2)),
      currency,
      productIds,
    });
  } catch {
    return NextResponse.json({ paid: false }, { status: 400 });
  }
}
