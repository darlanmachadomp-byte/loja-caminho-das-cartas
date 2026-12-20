import { EbookItem } from "@/data/catalog";

export default function BookCover({
  book,
  sizeClass,
  eager = false,
}: {
  book: EbookItem;
  sizeClass: string;
  eager?: boolean;
}) {
  return (
    <div className={`book-frame ${sizeClass}`}>
      <img
        src={book.capa}
        alt={`Capa de ${book.titulo}`}
        loading={eager ? "eager" : "lazy"}
        className="w-full h-full object-cover block"
      />
      {!book.hasOwnTypography && (
        <>
          <div className="absolute inset-0 bg-gradient-to-b from-ink/85 via-transparent to-ink/85 pointer-events-none" />
          <div className="absolute inset-2 border border-amber/40 rounded pointer-events-none" />
          <div className="absolute top-4 left-3 right-3 text-center pointer-events-none">
            <div className="text-[8px] tracking-[0.2em] uppercase text-amber/90">
              O Caminho das Cartas
            </div>
            <div className="font-display font-semibold text-white text-sm sm:text-base leading-tight mt-1">
              {book.capaLinha1}
            </div>
            <div className="font-display text-amber text-xs sm:text-sm tracking-[0.12em] leading-tight">
              {book.capaLinha2}
            </div>
          </div>
        </>
      )}
    </div>
  );
}
