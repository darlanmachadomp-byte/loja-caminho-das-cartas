import Link from "next/link";
import { findProductById, formatPrice, getDiscountPercent } from "@/data/catalog";
import BotaoComprarAgora from "./BotaoComprarAgora";

const TEXTO = {
  pt: { oferta: "Oferta", capa: "Capa do e-book", botao: "Comprar agora", pdf: "PDF na hora, pagamento único", ver: "Ver o que tem dentro" },
  es: { oferta: "Oferta", capa: "Portada del e-book", botao: "Comprar ahora", pdf: "PDF al instante, pago único", ver: "Ver qué incluye" },
} as const;

// Order bump no fim de todo artigo (celular e computador): o e-book que combina com o tema,
// com capa, nome, descrição curta, preço e um botão que leva direto ao pagamento.
// Mesmo visual da oferta "Leve também" da página /finalizar (borda tracejada âmbar).
// Cantos concêntricos: moldura de 32px com respiro de 24px (40px com 32px no sm), então
// a capa e o botão, que encostam nos cantos de dentro, ficam com 8px.
export default function OrderBumpArtigo({
  id,
  eyebrow,
  texto,
  botao,
  lang = "pt",
}: {
  id: string;
  eyebrow: string;
  texto: string;
  botao?: string;
  lang?: "pt" | "es";
}) {
  const tx = TEXTO[lang];
  const book = findProductById(id);
  if (!book) return null;
  const desconto = getDiscountPercent(book);

  return (
    <aside
      aria-label={`${tx.oferta}: ${book.titulo}`}
      className="rounded-[32px] sm:rounded-[40px] border-2 border-dashed border-amber bg-card p-6 sm:p-8 flex flex-col gap-8"
    >
      <div className="flex flex-col sm:flex-row sm:items-start gap-6 sm:gap-8">
        <Link href={`/produto/${book.id}`} className="shrink-0 self-start">
          <img
            src={book.capa}
            alt={`${tx.capa} ${book.titulo}: ${book.subtitulo}`}
            width={128}
            height={171}
            loading="lazy"
            decoding="async"
            className="w-28 sm:w-32 aspect-[3/4] object-cover rounded-lg shadow-book"
          />
        </Link>

        <div className="flex flex-col gap-4 min-w-0">
          <div className="flex flex-col gap-2">
            <span className="text-xs font-bold tracking-[0.16em] uppercase text-gold">{eyebrow}</span>
            <p className="font-display font-bold text-xl sm:text-2xl leading-snug text-ink">{book.titulo}</p>
            <p className="text-sm text-muted">{book.subtitulo}</p>
          </div>
          <p className="text-base leading-relaxed text-ink/80">{texto}</p>
        </div>
      </div>

      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between sm:gap-8 border-t border-line pt-6">
        <div className="flex flex-col gap-1">
          <div className="flex items-baseline gap-2 whitespace-nowrap">
            {desconto > 0 && (
              <span className="text-sm text-muted line-through">{formatPrice(book.precoAntigoCents, book.currency)}</span>
            )}
            <span className="font-display font-bold text-3xl text-ink">{formatPrice(book.precoCents, book.currency)}</span>
          </div>
          <span className="text-sm text-muted">{tx.pdf}</span>
        </div>

        <div className="flex flex-col gap-3 sm:items-end">
          <BotaoComprarAgora
            id={book.id}
            className="inline-flex items-center justify-center gap-2 h-14 px-8 rounded-lg bg-amber text-ink text-base font-bold whitespace-nowrap hover:bg-amber-dark transition-colors"
          >
            {botao ?? tx.botao}
            <span aria-hidden="true">→</span>
          </BotaoComprarAgora>
          <Link
            href={`/produto/${book.id}`}
            className="text-sm font-semibold text-violet underline underline-offset-4 decoration-violet/30 hover:decoration-violet transition-colors text-center sm:text-right"
          >
            {tx.ver}
          </Link>
        </div>
      </div>
    </aside>
  );
}
