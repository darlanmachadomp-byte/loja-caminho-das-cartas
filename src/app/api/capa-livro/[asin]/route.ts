import { TODOS_AMAZON } from "@/data/livrosAmazon";

// Capa do livro pelo ISBN, buscada no catálogo público de uma livraria (Martins Fontes Paulista).
// Serve quando a API da Amazon não devolve a imagem. Só atende os ASINs da nossa lista.
// A resposta fica guardada no cache da Vercel por 30 dias.

function isbn13(isbn10: string) {
  const base = `978${isbn10.slice(0, 9)}`;
  const soma = base.split("").reduce((s, c, i) => s + Number(c) * (i % 2 === 0 ? 1 : 3), 0);
  return `${base}${(10 - (soma % 10)) % 10}`;
}

function esc(t: string) {
  return t.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
}

// Quebra o título em linhas de até ~16 caracteres
function linhas(t: string, max = 16) {
  const out: string[] = [];
  let atual = "";
  for (const p of t.split(" ")) {
    if ((atual + " " + p).trim().length > max && atual) {
      out.push(atual);
      atual = p;
    } else atual = (atual + " " + p).trim();
  }
  if (atual) out.push(atual);
  return out.slice(0, 6);
}

function svgCapa(titulo: string, autor: string) {
  const ls = linhas(titulo);
  const texto = ls
    .map((l, i) => `<text x="40" y="${96 + i * 44}" font-size="34" font-weight="700" fill="#F2B84B">${esc(l)}</text>`)
    .join("");
  return `<svg xmlns="http://www.w3.org/2000/svg" width="400" height="600" viewBox="0 0 400 600" font-family="system-ui, sans-serif"><rect width="400" height="600" fill="#17122B"/><rect x="0" y="0" width="12" height="600" fill="#0F0B1F"/>${texto}<text x="40" y="552" font-size="20" fill="#ffffff" fill-opacity="0.7">${esc(autor.slice(0, 32))}</text></svg>`;
}

export async function GET(_req: Request, { params }: { params: Promise<{ asin: string }> }) {
  const { asin } = await params;
  const item = TODOS_AMAZON.find((l) => l.asin === asin);
  if (!item || !/^\d{9}[\dX]$/.test(asin)) {
    return new Response("not found", { status: 404 });
  }
  // Se a livraria não tiver a capa, devolvemos uma capa tipográfica, para nunca aparecer imagem quebrada
  const capaTexto = () =>
    new Response(svgCapa(item.titulo, item.autor), {
      headers: { "Content-Type": "image/svg+xml", "Cache-Control": "public, max-age=3600, s-maxage=86400" },
    });
  try {
    const busca = await fetch(
      `https://www.martinsfontespaulista.com.br/api/catalog_system/pub/products/search?fq=alternateIds_Ean:${isbn13(asin)}`,
      { next: { revalidate: 60 * 60 * 24 * 30 } }
    );
    const produtos = (await busca.json()) as { items?: { images?: { imageUrl?: string }[] }[] }[];
    const url = produtos?.[0]?.items?.[0]?.images?.[0]?.imageUrl;
    if (!url || !url.startsWith("https://martinsfontespaulista.vteximg.com.br/")) {
      return capaTexto();
    }
    const img = await fetch(url, { next: { revalidate: 60 * 60 * 24 * 30 } });
    if (!img.ok) return capaTexto();
    return new Response(await img.arrayBuffer(), {
      headers: {
        "Content-Type": img.headers.get("content-type") || "image/jpeg",
        "Cache-Control": "public, max-age=86400, s-maxage=2592000, stale-while-revalidate=86400",
      },
    });
  } catch {
    return capaTexto();
  }
}
