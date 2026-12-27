import Link from "next/link";
import ArcanosShell from "@/components/arcanos/ArcanosShell";
import CartaDoDia from "@/components/CartaDoDia";
import ProdutoPonte from "@/components/arcanos/ProdutoPonte";
import OrderBumpArtigo from "./OrderBumpArtigo";
import { SITE_URL } from "@/data/arcanos";
import { ARTIGOS_BASE, ARTIGOS_BASE_ES, urlArtigo, type Artigo } from "@/data/artigos";
import { h2, h3, p } from "./estilos";

// Textos fixos da página em cada idioma
const TEXTO = {
  pt: {
    locale: "pt-BR",
    inicio: "Início",
    artigos: "Artigos",
    minLeitura: "min de leitura",
    nestaPagina: "Nesta página",
    perguntas: "Perguntas frequentes",
    eyebrowBump: "Leve para a sua mesa",
    aviso:
      "A numerologia é uma ferramenta de reflexão e autoconhecimento. Ela não substitui orientação médica, psicológica, jurídica ou financeira.",
  },
  es: {
    locale: "es",
    inicio: "Inicio",
    artigos: "Artículos",
    minLeitura: "min de lectura",
    nestaPagina: "En esta página",
    perguntas: "Preguntas frecuentes",
    eyebrowBump: "Llévalo contigo",
    aviso:
      "Los baños de hierbas son una práctica tradicional y espiritual. No reemplazan la atención médica, psicológica, jurídica ni financiera.",
  },
} as const;

const dataExtenso = (iso: string, locale: string) =>
  new Date(`${iso}T12:00:00Z`).toLocaleDateString(locale, { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" });

// Página de um artigo (servidor): todo o texto sai no HTML, para o Google ler.
export default function ArtigoPagina({ artigo }: { artigo: Artigo }) {
  const url = `${SITE_URL}${urlArtigo(artigo)}`;
  const { Corpo } = artigo;
  const lang = artigo.lang ?? "pt";
  const tx = TEXTO[lang];
  const base = lang === "es" ? ARTIGOS_BASE_ES : ARTIGOS_BASE;

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "BlogPosting",
        headline: artigo.titulo,
        description: artigo.descricao,
        inLanguage: tx.locale,
        mainEntityOfPage: url,
        url,
        image: {
          "@type": "ImageObject",
          url: `${SITE_URL}${artigo.imagem.srcJpg}`,
          width: artigo.imagem.largura,
          height: artigo.imagem.altura,
          caption: artigo.imagem.alt,
        },
        datePublished: artigo.publicado,
        dateModified: artigo.atualizado,
        keywords: artigo.palavrasChave.join(", "),
        articleSection: artigo.categoria,
        author: { "@type": "Organization", name: "O Caminho das Cartas", url: SITE_URL },
        publisher: {
          "@type": "Organization",
          name: "O Caminho das Cartas",
          url: SITE_URL,
          logo: { "@type": "ImageObject", url: `${SITE_URL}/icon.png` },
        },
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: tx.inicio, item: `${SITE_URL}/` },
          { "@type": "ListItem", position: 2, name: tx.artigos, item: `${SITE_URL}${base}` },
          { "@type": "ListItem", position: 3, name: artigo.titulo, item: url },
        ],
      },
      {
        "@type": "FAQPage",
        mainEntity: artigo.faq.map((f) => ({
          "@type": "Question",
          name: f.q,
          acceptedAnswer: { "@type": "Answer", text: f.a },
        })),
      },
    ],
  };

  const ponte = (empilhado = false) => (
    <ProdutoPonte
      empilhado={empilhado}
      id={artigo.produto.id}
      lang={lang}
      eyebrow={artigo.produto.eyebrow}
      titulo={artigo.produto.titulo}
      texto={artigo.produto.texto}
      botao={artigo.produto.botao}
      tone="dark"
    />
  );

  return (
    // Cada artigo existe num idioma só: trocar de idioma leva à loja no outro idioma.
    <ArcanosShell lang={lang} altHref="/">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

      <main className="flex-1">
        {/* ================= TOPO ================= */}
        <section className="border-b border-line">
          <div className="max-w-6xl mx-auto px-4 sm:px-8 pt-8 pb-12 sm:pb-16 flex flex-col gap-8">
            <nav aria-label="breadcrumb" className="flex flex-wrap items-center gap-2 text-sm text-muted">
              <Link href="/" className="hover:text-ink transition-colors">{tx.inicio}</Link>
              <span aria-hidden="true">/</span>
              <Link href={base} className="hover:text-ink transition-colors">{tx.artigos}</Link>
              <span aria-hidden="true">/</span>
              <span className="text-ink">{artigo.categoria}</span>
            </nav>

            <div className="flex flex-col gap-4 max-w-4xl">
              <span className="text-xs font-bold tracking-[0.16em] uppercase text-gold">
                {artigo.categoria} · {artigo.minutosLeitura} {tx.minLeitura}
              </span>
              <h1 className="font-display font-bold text-4xl sm:text-5xl lg:text-6xl leading-[1.05] text-ink text-balance">
                {artigo.titulo}
              </h1>
              <p className="text-lg sm:text-xl leading-relaxed text-muted max-w-3xl">{artigo.resumo}</p>
              <p className="text-sm text-muted">
                Por O Caminho das Cartas · <time dateTime={artigo.publicado}>{dataExtenso(artigo.publicado, tx.locale)}</time>
              </p>
            </div>
          </div>
        </section>

        {/* ================= CONTEÚDO ================= */}
        <section>
          <div className="max-w-6xl mx-auto px-4 sm:px-8 py-12 sm:py-16 grid grid-cols-1 lg:grid-cols-12 gap-12">
            <article className="lg:col-span-8 flex flex-col gap-12 sm:gap-16">
              <div className="flex flex-col gap-8">
                <picture>
                  <source srcSet={artigo.imagem.src} type="image/webp" />
                  <img
                    src={artigo.imagem.srcJpg}
                    alt={artigo.imagem.alt}
                    width={artigo.imagem.largura}
                    height={artigo.imagem.altura}
                    fetchPriority="high"
                    decoding="async"
                    className="w-full h-auto rounded-3xl"
                  />
                </picture>

                {/* Nesta página */}
                <nav aria-label={tx.nestaPagina} className="flex flex-col gap-3">
                  <span className="text-xs font-bold tracking-[0.16em] uppercase text-muted">{tx.nestaPagina}</span>
                  <ul className="flex flex-wrap gap-2">
                    {artigo.sumario.map((s) => (
                      <li key={s.id}>
                        <a
                          href={`#${s.id}`}
                          className="inline-flex items-center h-9 px-4 rounded-full border border-line bg-card text-sm font-medium text-ink hover:border-violet hover:text-violet transition-colors"
                        >
                          {s.titulo}
                        </a>
                      </li>
                    ))}
                  </ul>
                </nav>
              </div>

              <Corpo />

              {/* Perguntas frequentes */}
              <div id="perguntas" className="flex flex-col gap-8 scroll-mt-28">
                <h2 className={h2}>{tx.perguntas}</h2>
                <div className="flex flex-col gap-8">
                  {artigo.faq.map((f) => (
                    <div key={f.q} className="flex flex-col gap-2">
                      <h3 className={h3}>{f.q}</h3>
                      <p className={p}>{f.a}</p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Order bump no fim de todo artigo, no celular e no computador */}
              <OrderBumpArtigo
                id={artigo.orderBump?.id ?? artigo.produto.id}
                eyebrow={artigo.orderBump?.eyebrow ?? tx.eyebrowBump}
                texto={artigo.orderBump?.texto ?? artigo.produto.texto}
                lang={lang}
              />

              <p className="text-sm leading-relaxed text-muted border-t border-line pt-8">
                {artigo.aviso || tx.aviso}
              </p>
            </article>

            <aside className="hidden lg:block lg:col-span-4">
              <div className="sticky top-28">{ponte(true)}</div>
            </aside>
          </div>
        </section>

        {/* Cadastro da carta do dia: o mesmo bloco das páginas das cartas, no fim de todo artigo */}
        <CartaDoDia lang={lang} />
      </main>
    </ArcanosShell>
  );
}
