import Link from "next/link";
import type { ArtigoResumo } from "@/data/artigos/types";

// Bloco da página inicial com os artigos mais recentes do blog, em cards em pé.
// Os artigos vêm de src/data/artigos: um artigo novo aparece aqui sozinho.
const TEXTO = {
  pt: {
    eyebrow: "Do blog",
    titulo: "Últimos artigos",
    sub: "Guias gratuitos de numerologia, tarô e espiritualidade para estudar no seu ritmo.",
    href: "/artigos",
    verTodos: "Ver todos os artigos",
    minLeitura: "min de leitura",
    ler: "Ler artigo",
  },
  es: {
    eyebrow: "Del blog",
    titulo: "Últimos artículos",
    sub: "Guías gratuitas de tarot, hierbas y espiritualidad para leer a tu ritmo.",
    href: "/articulos",
    verTodos: "Ver todos los artículos",
    minLeitura: "min de lectura",
    ler: "Leer artículo",
  },
} as const;

export default function UltimosArtigos({ artigos, lang = "pt" }: { artigos: ArtigoResumo[]; lang?: "pt" | "es" }) {
  if (!artigos.length) return null;
  const t = TEXTO[lang];

  return (
    <section id="artigos" aria-labelledby="ultimos-artigos-titulo">
      <div className="max-w-6xl mx-auto px-4 sm:px-8 py-16 sm:py-24 flex flex-col gap-12">
        <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-6">
          <div className="flex flex-col gap-4 max-w-2xl">
            <span className="text-xs font-bold tracking-[0.16em] uppercase text-violet">{t.eyebrow}</span>
            <h2 id="ultimos-artigos-titulo" className="font-display font-bold text-3xl sm:text-4xl leading-tight text-ink">
              {t.titulo}
            </h2>
            <p className="text-base leading-relaxed text-muted">
              {t.sub}
            </p>
          </div>
          <Link
            href={t.href}
            className="self-start sm:self-auto inline-flex items-center gap-2 h-12 px-6 rounded-full border border-line bg-card text-sm font-semibold text-ink hover:border-violet hover:text-violet transition-colors"
          >
            {t.verTodos}
            <span aria-hidden="true">→</span>
          </Link>
        </div>

        <ul className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {artigos.map((a) => (
            <li key={a.href} className="flex">
              {/* Card em pé: a imagem encosta nas bordas e o card corta os cantos, então o raio fica concêntrico */}
              <Link
                href={a.href}
                className="group flex flex-col w-full rounded-2xl bg-card border border-line overflow-hidden hover:shadow-soft hover:border-violet transition-[box-shadow,border-color]"
              >
                <img
                  src={a.imagem.src}
                  alt={a.imagem.alt}
                  width={a.imagem.largura}
                  height={a.imagem.altura}
                  loading="lazy"
                  decoding="async"
                  className="w-full h-auto"
                />
                <div className="flex flex-col gap-4 p-6 flex-1">
                  <div className="flex flex-col gap-2">
                    <span className="text-xs font-bold tracking-[0.08em] uppercase text-violet">
                      {a.categoria} · {a.minutosLeitura} {t.minLeitura}
                    </span>
                    <h3 className="font-display font-bold text-lg sm:text-xl leading-snug text-ink group-hover:text-violet transition-colors">
                      {a.titulo}
                    </h3>
                    <p className="text-sm leading-relaxed text-muted line-clamp-3">{a.resumo}</p>
                  </div>
                  <span className="mt-auto pt-2 inline-flex items-center gap-2 text-sm font-semibold text-ink group-hover:text-violet transition-colors">
                    {t.ler}
                    <span aria-hidden="true">→</span>
                  </span>
                </div>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
