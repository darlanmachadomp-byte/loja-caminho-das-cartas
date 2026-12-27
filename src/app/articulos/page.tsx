import type { Metadata } from "next";
import Link from "next/link";
import ArcanosShell from "@/components/arcanos/ArcanosShell";
import { SITE_URL } from "@/data/arcanos";
import { ARTIGOS_ES, ARTIGOS_BASE, ARTIGOS_BASE_ES, urlArtigo } from "@/data/artigos";

const TITULO = "Artículos de Tarot, Hierbas y Espiritualidad";
const DESCRICAO =
  "Guías de O Caminho das Cartas sobre tarot, baños de hierbas y espiritualidad: de dónde viene cada costumbre, cómo se hace paso a paso y sus cuidados.";

export const metadata: Metadata = {
  title: { absolute: `${TITULO} | O Caminho das Cartas` },
  description: DESCRICAO,
  alternates: {
    canonical: `${SITE_URL}${ARTIGOS_BASE_ES}`,
    languages: {
      "pt-BR": `${SITE_URL}${ARTIGOS_BASE}`,
      es: `${SITE_URL}${ARTIGOS_BASE_ES}`,
      "x-default": `${SITE_URL}${ARTIGOS_BASE}`,
    },
  },
  openGraph: {
    type: "website",
    url: `${SITE_URL}${ARTIGOS_BASE_ES}`,
    title: TITULO,
    description: DESCRICAO,
    siteName: "O Caminho das Cartas",
    locale: "es_ES",
    images: ARTIGOS_ES[0]
      ? [{ url: `${SITE_URL}${ARTIGOS_ES[0].imagem.srcJpg}`, width: 1200, height: 630, alt: ARTIGOS_ES[0].imagem.alt }]
      : undefined,
  },
};

export default function Page() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Blog",
    name: TITULO,
    description: DESCRICAO,
    url: `${SITE_URL}${ARTIGOS_BASE_ES}`,
    inLanguage: "es",
    publisher: { "@type": "Organization", name: "O Caminho das Cartas", url: SITE_URL },
    blogPost: ARTIGOS_ES.map((a) => ({
      "@type": "BlogPosting",
      headline: a.titulo,
      url: `${SITE_URL}${urlArtigo(a)}`,
      datePublished: a.publicado,
    })),
  };

  return (
    <ArcanosShell lang="es" altHref={ARTIGOS_BASE}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <main className="flex-1">
        <section className="border-b border-line">
          <div className="max-w-6xl mx-auto px-4 sm:px-8 pt-8 pb-12 sm:pb-16 flex flex-col gap-8">
            <nav aria-label="breadcrumb" className="flex flex-wrap items-center gap-2 text-sm text-muted">
              <Link href="/" className="hover:text-ink transition-colors">Inicio</Link>
              <span aria-hidden="true">/</span>
              <span className="text-ink">Artículos</span>
            </nav>
            <div className="flex flex-col gap-4 max-w-3xl">
              <span className="text-xs font-bold tracking-[0.16em] uppercase text-gold">Artículos</span>
              <h1 className="font-display font-bold text-4xl sm:text-5xl leading-[1.05] text-ink">{TITULO}</h1>
              <p className="text-lg sm:text-xl leading-relaxed text-muted">{DESCRICAO}</p>
            </div>
          </div>
        </section>

        <section>
          <div className="max-w-6xl mx-auto px-4 sm:px-8 py-12 sm:py-16">
            <ul className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {ARTIGOS_ES.map((a) => (
                <li key={a.slug}>
                  <Link
                    href={urlArtigo(a)}
                    className="group h-full flex flex-col gap-6 rounded-3xl bg-card border border-line p-4 hover:border-violet transition-colors"
                  >
                    {/* Raio concêntrico: card 24px menos o espaço de 16px = imagem com 8px */}
                    <img
                      src={a.imagem.src}
                      alt={a.imagem.alt}
                      width={a.imagem.largura}
                      height={a.imagem.altura}
                      loading="lazy"
                      className="w-full h-auto rounded-lg"
                    />
                    <div className="flex flex-col gap-2 px-2 pb-2">
                      <span className="text-xs font-bold tracking-[0.16em] uppercase text-gold">
                        {a.categoria} · {a.minutosLeitura} min
                      </span>
                      <h2 className="font-display font-bold text-xl sm:text-2xl leading-snug text-ink group-hover:text-violet transition-colors">
                        {a.titulo}
                      </h2>
                      <p className="text-base leading-relaxed text-ink/80">{a.resumo}</p>
                    </div>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </section>
      </main>
    </ArcanosShell>
  );
}
