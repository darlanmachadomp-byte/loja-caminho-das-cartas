import { EbookItem, findProductById, getCatalogByLang } from "@/data/catalog";

// Oferta "Leve também" com desconto (order bump), usada na sacola, na página /finalizar
// e conferida de novo no servidor antes de criar o pagamento na Stripe.
export const PRECO_OFERTA: Record<string, number> = { brl: 990, usd: 400 };

/** O e-book oferecido para um pedido: o primeiro relacionado que ainda não está nele. */
export function ofertaPara(items: EbookItem[]): EbookItem | undefined {
  if (items.length === 0) return undefined;
  const lang = items[0].lang;
  const noPedido = new Set(items.flatMap((b) => [b.id, ...(b.comboGrants || [])]));
  return [...items.flatMap((b) => b.relatedIds).map((id) => findProductById(id)), ...getCatalogByLang(lang)].find(
    (b): b is EbookItem =>
      Boolean(b) && b!.lang === lang && b!.currency === items[0].currency && !b!.comboGrants?.length && !noPedido.has(b!.id)
  );
}

/** Preço da oferta: R$ 9,90 ou US$ 4 (nunca mais caro que o preço normal). */
export function precoOferta(p: EbookItem): number {
  return Math.min(p.precoCents, PRECO_OFERTA[p.currency] ?? p.precoCents);
}
