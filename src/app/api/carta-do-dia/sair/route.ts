import { NextResponse } from "next/server";
import { getSupabaseAdmin } from "@/lib/supabase";
import { TOKEN_RE } from "@/lib/cartaDoDia/config";
import { brevoTirarDaLista } from "@/lib/cartaDoDia/brevo";
import { supabaseConfigurado, TABELA_ASSINANTES } from "@/lib/cartaDoDia/servico";

// Cancelar a carta do dia. A página /carta-do-dia/sair pede a confirmação e chama esta rota.
// (A confirmação evita que programas que abrem links de e-mail sozinhos cancelem por engano.)

export const dynamic = "force-dynamic";

export async function POST(req: Request) {
  let token = "";
  try {
    const body = await req.json();
    token = typeof body?.token === "string" ? body.token.trim() : "";
  } catch {
    return NextResponse.json({ ok: false, code: "bad_request" }, { status: 400 });
  }
  if (!TOKEN_RE.test(token)) return NextResponse.json({ ok: false, code: "token_invalido" }, { status: 400 });
  if (!supabaseConfigurado()) return NextResponse.json({ ok: false, code: "not_configured" }, { status: 500 });

  const db = getSupabaseAdmin();
  const r = await db
    .from(TABELA_ASSINANTES)
    .update({ status: "saiu", saiu_em: new Date().toISOString(), atualizado_em: new Date().toISOString() })
    .eq("token", token)
    .select("email,idioma")
    .maybeSingle();
  if (r.error) {
    console.error("[carta-do-dia] Supabase:", r.error.message);
    return NextResponse.json({ ok: false, code: "server_error" }, { status: 502 });
  }
  if (!r.data) return NextResponse.json({ ok: false, code: "token_invalido" }, { status: 404 });

  const brevo = await brevoTirarDaLista(r.data.email as string, r.data.idioma === "es" ? "es" : "pt");
  if (!brevo.ok) console.error(`[carta-do-dia] Brevo não tirou da lista (${brevo.status}): ${brevo.texto.slice(0, 200)}`);

  return NextResponse.json({ ok: true });
}
