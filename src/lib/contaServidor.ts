import { getSupabaseAdmin } from "@/lib/supabase";

// Confere quem está chamando uma rota da Minha conta, pelo token da sessão do Supabase
// (o mesmo jeito da rota de download). Devolve id e e-mail, ou null se a sessão não vale.
export async function usuarioDaRequisicao(req: Request): Promise<{ id: string; email: string } | null> {
  const token = (req.headers.get("authorization") || "").replace(/^Bearer\s+/i, "").trim();
  if (!token) return null;
  const db = getSupabaseAdmin();
  const { data, error } = await db.auth.getUser(token);
  const email = data?.user?.email?.toLowerCase();
  if (error || !data?.user?.id || !email) return null;
  return { id: data.user.id, email };
}

/** "Maria da Silva" vira "Maria S." para mostrar nas avaliações */
export function nomePublico(nome: string | null | undefined): string {
  const partes = (nome || "").trim().split(/\s+/).filter(Boolean);
  if (partes.length === 0) return "";
  const primeiro = partes[0].charAt(0).toUpperCase() + partes[0].slice(1);
  const ultimo = partes.length > 1 ? partes[partes.length - 1] : "";
  return ultimo ? `${primeiro} ${ultimo.charAt(0).toUpperCase()}.` : primeiro;
}
