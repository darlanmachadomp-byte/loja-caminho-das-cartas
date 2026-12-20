import { NextResponse } from "next/server";
import { getSupabaseAdmin } from "@/lib/supabase";
import { findProductById } from "@/data/catalog";

export async function GET(
  req: Request,
  context: { params: Promise<{ id: string }> }
) {
  const { id } = await context.params;
  const authHeader = req.headers.get("authorization") || "";
  const token = authHeader.replace(/^Bearer\s+/i, "").trim();

  if (!token) {
    return NextResponse.json({ error: "Faça login para baixar seu e-book." }, { status: 401 });
  }

  const product = findProductById(id);
  if (!product || !product.storagePath) {
    return NextResponse.json({ error: "E-book não encontrado." }, { status: 404 });
  }

  const supabase = getSupabaseAdmin();
  const { data: userData, error: userErr } = await supabase.auth.getUser(token);
  const email = userData?.user?.email?.toLowerCase();

  if (userErr || !email) {
    return NextResponse.json({ error: "Sessão inválida ou expirada." }, { status: 401 });
  }

  const { data: owned } = await supabase
    .from("user_library")
    .select("id")
    .eq("customer_email", email)
    .eq("ebook_id", id)
    .maybeSingle();

  if (!owned) {
    return NextResponse.json({ error: "Este e-book não está liberado na sua conta." }, { status: 403 });
  }

  // Gera link temporário seguro de 60 segundos no bucket privado "ebooks"
  const { data: signed, error: signErr } = await supabase.storage
    .from("ebooks")
    .createSignedUrl(product.storagePath, 60, { download: product.storagePath });

  if (signErr || !signed?.signedUrl) {
    return NextResponse.json(
      { error: "Arquivo PDF ainda não enviado ao bucket 'ebooks' no Supabase." },
      { status: 404 }
    );
  }

  return NextResponse.json({ url: signed.signedUrl });
}
