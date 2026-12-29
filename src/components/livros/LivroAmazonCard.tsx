import type { LivroAmazon } from "@/data/livrosAmazon";

// Card de livro da Amazon no mesmo formato dos cards de produto da loja.
// Card com raio 16px e etiqueta a 16px da borda com raio 4px: o raio de dentro acompanha o de fora.
export default function LivroAmazonCard({ livro, mostrarNota = false }: { livro: LivroAmazon; mostrarNota?: boolean }) {
  const ehBaralho = livro.tipo === "baralho";
  const linkProps = {
    href: livro.link,
    target: "_blank",
    rel: "sponsored nofollow noopener",
  } as const;

  return (
    <article className="group flex flex-col rounded-2xl bg-card border border-line overflow-hidden hover:shadow-soft transition-shadow">
      <a
        {...linkProps}
        className="cover-stage relative flex items-start justify-center aspect-[4/5] overflow-hidden px-4 pt-12 sm:pt-16"
        aria-label={`${livro.titulo}, de ${livro.autor}, na Amazon (abre em nova aba)`}
      >
        {livro.descontoPct ? (
          <span className="absolute top-3 left-3 sm:top-4 sm:left-4 z-10 inline-flex items-center h-6 px-3 rounded bg-amber text-ink text-xs font-bold">
            Desconto na Amazon
          </span>
        ) : null}
        {livro.capa ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={livro.capa.url}
            width={livro.capa.largura}
            height={livro.capa.altura}
            alt={`Capa ${ehBaralho ? "do baralho" : "do livro"} ${livro.titulo}, de ${livro.autor}`}
            loading="lazy"
            decoding="async"
            className="book-frame w-[72%] h-auto max-h-full object-contain object-top shadow-book transition-transform duration-300"
          />
        ) : (
          // Sem resposta da API: capa tipográfica, sem imagem da Amazon
          <span
            role="img"
            aria-label={`${ehBaralho ? "Baralho" : "Livro"} ${livro.titulo}, de ${livro.autor}`}
            className="book-frame w-[72%] aspect-[2/3] shrink-0 flex flex-col justify-between gap-4 rounded-sm bg-ink p-4 shadow-book transition-transform duration-300"
          >
            <span className="font-display font-bold text-sm sm:text-base leading-snug text-amber line-clamp-5">{livro.titulo}</span>
            <span className="text-[11px] sm:text-xs leading-snug text-white/70 line-clamp-2">{livro.autor}</span>
          </span>
        )}
      </a>
      <div className="flex flex-col gap-4 p-4 sm:p-6 flex-1">
        <div className="flex flex-col gap-2">
          <span className="text-xs font-bold tracking-[0.08em] uppercase text-violet">{ehBaralho ? "Baralho" : "Livro"} · Amazon</span>
          <a {...linkProps} className="font-display font-bold text-base sm:text-lg leading-snug text-ink hover:text-violet transition-colors line-clamp-3">
            {livro.titulo}
          </a>
          <p className="text-xs sm:text-sm leading-relaxed text-muted line-clamp-1">{livro.autor}</p>
          {mostrarNota && <p className="text-xs sm:text-sm leading-relaxed text-ink/80">{livro.nota}</p>}
        </div>
        <div className="mt-auto flex flex-col gap-4">
          {livro.preco && (
            <div className="flex items-baseline flex-wrap gap-x-2">
              <span className="font-display font-bold text-xl text-ink">{livro.preco}</span>
              {livro.precoAntigo && <span className="text-sm text-muted line-through">{livro.precoAntigo}</span>}
              {livro.descontoPct ? <span className="text-xs font-bold text-violet">{livro.descontoPct}% off</span> : null}
            </div>
          )}
          <a
            {...linkProps}
            className="inline-flex items-center justify-center h-11 rounded bg-ink text-white text-sm font-semibold hover:bg-ink-soft transition-colors"
          >
            Ver na Amazon
            <span className="sr-only"> (abre em nova aba)</span>
          </a>
        </div>
      </div>
    </article>
  );
}

export function avisoPrecos(atualizadoEm?: string) {
  if (!atualizadoEm) return null;
  const quando = new Intl.DateTimeFormat("pt-BR", {
    timeZone: "America/Sao_Paulo",
    day: "2-digit",
    month: "2-digit",
    hour: "2-digit",
    minute: "2-digit",
  }).format(new Date(atualizadoEm));
  return `Preços e descontos lidos na Amazon em ${quando.replace(",", " às")}. Podem mudar até a compra.`;
}
