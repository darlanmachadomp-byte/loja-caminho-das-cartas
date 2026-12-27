import { NextResponse } from "next/server";
import { getSupabaseAdmin } from "@/lib/supabase";
import { findProductById } from "@/data/catalog";
import { nomePublico } from "@/lib/contaServidor";

// Avaliações de clientes de um e-book, para a página do produto.
// Só aparecem as de quem comprou (o banco só aceita avaliação de e-book que está na biblioteca)
// e que a loja não escondeu (coluna "visivel"). Não devolve e-mail nem id de ninguém.

export const revalidate = 60;

export async function GET(_req: Request, context: { params: Promise<{ id: string }> }) {
  const { id } = await context.params;
  if (!findProductById(id)) return NextResponse.json({ avaliacoes: [] }, { status: 404 });
  if (!process.env.NEXT_PUBLIC_SUPABASE_URL || !process.env.SUPABASE_SERVICE_ROLE_KEY) {
    return NextResponse.json({ avaliacoes: [] });
  }

  const db = getSupabaseAdmin();
  const r = await db
    .from("avaliacoes")
    .select("user_id,nota,comentario,criado_em")
    .eq("ebook_id", id)
    .eq("visivel", true)
    .order("criado_em", { ascending: false })
    .limit(60);
  if (r.error || !r.data) {
    if (r.error) console.error("[avaliacoes] Supabase:", r.error.message);
    return NextResponse.json({ avaliacoes: [] });
  }

  const ids = Array.from(new Set(r.data.map((a) => a.user_id as string)));
  const nomes = new Map<string, string>();
  if (ids.length) {
    const p = await db.from("perfis").select("user_id,nome").in("user_id", ids);
    for (const row of p.data || []) nomes.set(row.user_id as string, nomePublico(row.nome as string | null));
  }

  const avaliacoes = r.data.map((a) => ({
    autor: nomes.get(a.user_id as string) || "",
    nota: a.nota as number,
    comentario: ((a.comentario as string | null) || "").trim(),
    data: a.criado_em as string,
  }));

  return NextResponse.json(
    { avaliacoes },
    { headers: { "Cache-Control": "public, s-maxage=60, stale-while-revalidate=300" } }
  );
}
