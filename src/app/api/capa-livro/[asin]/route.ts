import { LIVROS_AMAZON } from "@/data/livrosAmazon";

// Capa do livro pelo ISBN, buscada no catálogo público de uma livraria (Martins Fontes Paulista).
// Serve quando a API da Amazon não devolve a imagem. Só atende os ASINs da nossa lista.
// A resposta fica guardada no cache da Vercel por 30 dias.

function isbn13(isbn10: string) {
  const base = `978${isbn10.slice(0, 9)}`;
  const soma = base.split("").reduce((s, c, i) => s + Number(c) * (i % 2 === 0 ? 1 : 3), 0);
  return `${base}${(10 - (soma % 10)) % 10}`;
}

export async function GET(_req: Request, { params }: { params: Promise<{ asin: string }> }) {
  const { asin } = await params;
  if (!LIVROS_AMAZON.some((l) => l.asin === asin) || !/^\d{9}[\dX]$/.test(asin)) {
    return new Response("not found", { status: 404 });
  }
  try {
    const busca = await fetch(
      `https://www.martinsfontespaulista.com.br/api/catalog_system/pub/products/search?fq=alternateIds_Ean:${isbn13(asin)}`,
      { next: { revalidate: 60 * 60 * 24 * 30 } }
    );
    const produtos = (await busca.json()) as { items?: { images?: { imageUrl?: string }[] }[] }[];
    const url = produtos?.[0]?.items?.[0]?.images?.[0]?.imageUrl;
    if (!url || !url.startsWith("https://martinsfontespaulista.vteximg.com.br/")) {
      return new Response("not found", { status: 404, headers: { "Cache-Control": "public, s-maxage=86400" } });
    }
    const img = await fetch(url, { next: { revalidate: 60 * 60 * 24 * 30 } });
    if (!img.ok) return new Response("not found", { status: 404 });
    return new Response(await img.arrayBuffer(), {
      headers: {
        "Content-Type": img.headers.get("content-type") || "image/jpeg",
        "Cache-Control": "public, max-age=86400, s-maxage=2592000, stale-while-revalidate=86400",
      },
    });
  } catch {
    return new Response("not found", { status: 404 });
  }
}
