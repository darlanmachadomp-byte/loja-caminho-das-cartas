"use client";

import Link from "next/link";
import { useCallback, useEffect, useRef, useState } from "react";
import { findProductById, formatPrice, type EbookItem } from "@/data/catalog";
import { HERO_BANNERS } from "@/data/heroBanners";

const TEXTO = {
  pt: { comprar: "Comprar", de: "De", por: "por", anterior: "Banner anterior", proximo: "Próximo banner", ir: (n: number) => `Ir para o banner ${n}`, rotulo: "Destaques da loja", paginaDe: (t: string) => `Página de dentro de ${t}` },
  es: { comprar: "Comprar", de: "Antes", por: "ahora", anterior: "Banner anterior", proximo: "Banner siguiente", ir: (n: number) => `Ir al banner ${n}`, rotulo: "Destacados de la tienda", paginaDe: (t: string) => `Página interior de ${t}` },
};

// Escurece a cor da capa mantendo o tom: fator 0.35 = 35% do brilho original
function escurecer(hex: string, fator: number, alfa = 1) {
  const n = parseInt(hex.replace("#", ""), 16);
  const c = [(n >> 16) & 255, (n >> 8) & 255, n & 255].map((v) => Math.round(v * fator));
  return `rgba(${c[0]}, ${c[1]}, ${c[2]}, ${alfa})`;
}

// "R$ 27,00" vira "R$ 27" e "US$ 7.00" vira "US$ 7", como no modelo
const semCentavosZerados = (p: string) => p.replace(/[,.]00$/, "");

// Banners do topo da home (v37): até 5 e-books, troca sozinho e tem setas, bolinhas e arrastar no celular.
export default function HeroBanners({
  lang,
  onComprar,
  carregando,
}: {
  lang: "pt" | "es";
  onComprar: (id: string) => void;
  carregando: boolean;
}) {
  const t = TEXTO[lang];
  const slides = HERO_BANNERS[lang]
    .map((b) => ({ ...b, book: findProductById(b.id) }))
    .filter((b): b is typeof b & { book: EbookItem } => Boolean(b.book))
    .slice(0, 5);

  const [atual, setAtual] = useState(0);
  const [pausado, setPausado] = useState(false);
  const toque = useRef<number | null>(null);
  const total = slides.length;

  const ir = useCallback((i: number) => setAtual(((i % total) + total) % total), [total]);

  useEffect(() => setAtual(0), [lang]);

  useEffect(() => {
    if (pausado || total < 2) return;
    if (typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const id = window.setTimeout(() => ir(atual + 1), 7000);
    return () => window.clearTimeout(id);
  }, [atual, pausado, total, ir]);

  if (!total) return null;

  return (
    <section
      aria-roledescription="carousel"
      aria-label={t.rotulo}
      className="relative overflow-hidden bg-ink-deep"
      onMouseEnter={() => setPausado(true)}
      onMouseLeave={() => setPausado(false)}
      onFocusCapture={() => setPausado(true)}
      onBlurCapture={() => setPausado(false)}
      onTouchStart={(e) => (toque.current = e.touches[0].clientX)}
      onTouchEnd={(e) => {
        if (toque.current === null) return;
        const dx = e.changedTouches[0].clientX - toque.current;
        if (Math.abs(dx) > 48) ir(atual + (dx < 0 ? 1 : -1));
        toque.current = null;
      }}
    >
      {/* Todos os banners ocupam a mesma célula: a altura é a do maior e a troca é um esmaecer */}
      <div className="grid">
        {slides.map((s, i) => {
          const ativo = i === atual;
          const book = s.book;
          return (
            <div
              key={s.id}
              role="group"
              aria-roledescription="slide"
              aria-label={`${i + 1} / ${total}`}
              aria-hidden={!ativo}
              inert={!ativo}
              className={`[grid-area:1/1] relative transition-opacity duration-700 ${ativo ? "opacity-100 z-10" : "opacity-0 z-0"}`}
            >
              {/* Fundo: a própria capa cobrindo o bloco, desfocada e escurecida no tom dela (v41) */}
              <div className="absolute inset-0" style={{ backgroundColor: escurecer(s.tom, 0.35) }} aria-hidden="true" />
              <img
                src={book.capa}
                alt=""
                aria-hidden="true"
                loading={i === 0 ? "eager" : "lazy"}
                className="absolute inset-0 w-full h-full object-cover scale-125 blur-3xl opacity-70"
              />
              <div
                className="absolute inset-0"
                aria-hidden="true"
                style={{
                  background: `linear-gradient(90deg, ${escurecer(s.tom, 0.3, 0.92)} 0%, ${escurecer(s.tom, 0.35, 0.72)} 50%, ${escurecer(s.tom, 0.4, 0.35)} 100%)`,
                }}
              />

              <div className="relative max-w-6xl mx-auto px-4 sm:px-8 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center lg:h-[480px] pt-8 pb-20 lg:py-0">
                {/* Capa na frente e página de dentro atrás, passando da borda do bloco */}
                <div className="relative h-[300px] sm:h-[360px] lg:h-full lg:col-span-6 lg:order-2">
                  <img
                    src={s.pagina}
                    alt={t.paginaDe(book.titulo)}
                    loading={i === 0 ? "eager" : "lazy"}
                    className="absolute top-1/2 -translate-y-1/2 left-[42%] sm:left-[44%] lg:left-[36%] h-[116%] lg:h-[132%] w-auto max-w-none shadow-book"
                  />
                  <Link
                    href={`/produto/${book.id}`}
                    className="absolute top-1/2 -translate-y-1/2 left-[12%] sm:left-[20%] lg:left-[4%] h-[86%] lg:h-[72%] aspect-[707/1000] z-10 transition-transform hover:-translate-y-[calc(50%+4px)]"
                    aria-label={book.titulo}
                  >
                    <img
                      src={book.capa}
                      alt={book.titulo}
                      loading={i === 0 ? "eager" : "lazy"}
                      className="w-full h-full object-cover rounded-sm shadow-book"
                    />
                  </Link>
                </div>

                {/* Texto, botão e preço */}
                <div className="lg:col-span-6 lg:order-1 flex flex-col gap-8 text-white">
                  <div className="flex flex-col gap-4">
                    <h2 className="font-display font-bold text-3xl sm:text-4xl leading-tight">{book.titulo}</h2>
                    <p className="text-base sm:text-lg leading-relaxed text-white/80 max-w-xl">{book.resumo}</p>
                  </div>
                  <div className="flex flex-wrap items-center gap-x-8 gap-y-4">
                    <button
                      type="button"
                      disabled={carregando}
                      onClick={() => onComprar(book.id)}
                      className="inline-flex items-center justify-center h-12 px-8 rounded-full bg-amber text-ink font-bold text-sm tracking-[0.12em] uppercase hover:bg-amber-dark disabled:opacity-60 transition-colors"
                    >
                      {t.comprar}
                    </button>
                    <div className="flex items-baseline gap-4">
                      {book.precoAntigoCents > book.precoCents && (
                        <span className="text-xl sm:text-2xl font-semibold text-white/60 line-through">
                          <span className="sr-only">{t.de} </span>
                          {semCentavosZerados(formatPrice(book.precoAntigoCents, book.currency))}
                        </span>
                      )}
                      <span className="font-display font-extrabold text-4xl sm:text-5xl leading-none">
                        <span className="sr-only">{t.por} </span>
                        {semCentavosZerados(formatPrice(book.precoCents, book.currency))}
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {total > 1 && (
        <div className="absolute z-20 bottom-6 left-0 right-0">
          <div className="max-w-6xl mx-auto px-4 sm:px-8 flex items-center gap-4">
            <button type="button" onClick={() => ir(atual - 1)} aria-label={t.anterior} className="w-10 h-10 rounded-full border border-white/25 text-white hover:border-amber hover:text-amber transition-colors">
              ‹
            </button>
            <div className="flex items-center gap-2">
              {slides.map((s, i) => (
                <button
                  key={s.id}
                  type="button"
                  onClick={() => ir(i)}
                  aria-label={t.ir(i + 1)}
                  aria-current={i === atual ? "true" : undefined}
                  className={`h-2 rounded-full transition-all ${i === atual ? "w-8 bg-amber" : "w-2 bg-white/40 hover:bg-white/70"}`}
                />
              ))}
            </div>
            <button type="button" onClick={() => ir(atual + 1)} aria-label={t.proximo} className="w-10 h-10 rounded-full border border-white/25 text-white hover:border-amber hover:text-amber transition-colors">
              ›
            </button>
          </div>
        </div>
      )}
    </section>
  );
}
