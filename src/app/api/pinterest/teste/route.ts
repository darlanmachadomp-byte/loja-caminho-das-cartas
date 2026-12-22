import { NextResponse } from "next/server";
import { createHash } from "crypto";

// TEMPORÁRIO: confere se o token do Pinterest funciona, mandando 1 evento de TESTE
// (test=true, não entra nos relatórios). Será removido logo depois da conferência.
export const dynamic = "force-dynamic";

export async function GET() {
  const token = process.env.PINTEREST_CONVERSIONS_TOKEN;
  if (!token) return NextResponse.json({ ok: false, motivo: "sem token" });
  const res = await fetch("https://api.pinterest.com/v5/ad_accounts/549771089301/events?test=true", {
    method: "POST",
    headers: { Authorization: `Bearer ${token}`, "Content-Type": "application/json" },
    body: JSON.stringify({
      data: [
        {
          event_name: "checkout",
          action_source: "web",
          event_time: Math.floor(Date.now() / 1000),
          event_id: `teste-${Date.now()}`,
          event_source_url: "https://caminhodascartas.vercel.app/sucesso",
          partner_name: "direct",
          user_data: { em: [createHash("sha256").update("teste@exemplo.com").digest("hex")] },
          custom_data: { currency: "BRL", value: "27.00", order_id: `teste-${Date.now()}`, num_items: 1 },
        },
      ],
    }),
    signal: AbortSignal.timeout(8000),
  });
  const corpo = await res.text();
  return NextResponse.json({ status: res.status, resposta: corpo.slice(0, 600) });
}
