import Link from "next/link";
import { findProductById, formatPrice, getDiscountPercent } from "@/data/catalog";
import { ARCANOS_UI, type ArcanoLang } from "@/data/arcanos";

// Cartão de produto usado no fim das páginas de significado (e na lateral, no computador).
export default function ProdutoPonte({
  id,
  lang,
  eyebrow,
  titulo,
  texto,
  botao,
  tone = "light",
  empilhado = false,
}: {
  id: string;
  lang: ArcanoLang;
  eyebrow: string;
  titulo?: string;
  texto: string;
  botao: string;
  tone?: "light" | "dark";
  // Na lateral estreita do computador: preço em cima e botão inteiro embaixo, sem quebrar o texto
  empilhado?: boolean;
}) {
  const book = findProductById(id);
  if (!book) return null;
  const ui = ARCANOS_UI[lang];
  const desconto = getDiscountPercent(book);
  const dark = tone === "dark";

  return (
    <div
      className={`rounded-3xl p-6 sm:p-8 flex flex-col gap-6 ${
        dark ? "bg-ink text-white" : "bg-card border border-line"
      }`}
    >
      <div className="flex items-start gap-4 sm:gap-6">
        <Link href={`/produto/${book.id}`} className="shrink-0" tabIndex={-1} aria-hidden="true">
          <img
            src={book.capa}
            alt=""
            loading="lazy"
            className="w-20 sm:w-24 aspect-[3/4] object-cover rounded-lg shadow-book"
          />
        </Link>
        <div className="flex flex-col gap-2 min-w-0">
          <span className={`text-xs font-bold tracking-[0.16em] uppercase ${dark ? "text-amber" : "text-gold"}`}>
            {eyebrow}
          </span>
          <p className="font-display font-bold text-lg sm:text-xl leading-snug">{titulo || book.titulo}</p>
          {titulo && (
            <p className={`text-sm ${dark ? "text-white/70" : "text-muted"}`}>{book.titulo}</p>
          )}
        </div>
      </div>

      <p className={`text-base leading-relaxed ${dark ? "text-white/85" : "text-ink/80"}`}>{texto}</p>

      <div className={`flex flex-col gap-4 ${empilhado ? "" : "sm:flex-row sm:items-center sm:gap-6"}`}>
        <div className="flex items-baseline gap-2 whitespace-nowrap">
          {desconto > 0 && (
            <span className={`text-sm line-through ${dark ? "text-white/50" : "text-muted"}`}>
              {ui.deAntigo} {formatPrice(book.precoAntigoCents, book.currency)}
            </span>
          )}
          <span className="font-display font-bold text-2xl">{formatPrice(book.precoCents, book.currency)}</span>
        </div>
        <Link
          href={`/produto/${book.id}`}
          className={`inline-flex items-center justify-center gap-2 h-12 px-6 rounded-full bg-amber text-ink text-base font-semibold whitespace-nowrap hover:bg-amber-dark transition-colors ${
            empilhado ? "w-full" : "sm:ml-auto"
          }`}
        >
          {botao}
          <span aria-hidden="true">→</span>
        </Link>
      </div>
    </div>
  );
}
