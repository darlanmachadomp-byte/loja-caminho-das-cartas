import Link from "next/link";
import ArcanosShell from "@/components/arcanos/ArcanosShell";
import CartaDoDia from "@/components/CartaDoDia";
import ProdutoPonte from "@/components/arcanos/ProdutoPonte";
import OrderBumpArtigo from "./OrderBumpArtigo";
import { SITE_URL } from "@/data/arcanos";
import { ARTIGOS_BASE, urlArtigo, type Artigo } from "@/data/artigos";
import { h2, h3, p } from "./estilos";

const dataExtenso = (iso: string) =>
  new Date(`${iso}T12:00:00Z`).toLocaleDateString("pt-BR", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" });

// Página de um artigo (servidor): todo o texto sai no HTML, para o Google ler.
export default function ArtigoPagina({ artigo }: { artigo: Artigo }) {
  const url = `${SITE_URL}${urlArtigo(artigo)}`;
  const { Corpo } = artigo;

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "BlogPosting",
        headline: artigo.titulo,
        description: artigo.descricao,
        inLanguage: "pt-BR",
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
          { "@type": "ListItem", position: 1, name: "Início", item: `${SITE_URL}/` },
          { "@type": "ListItem", position: 2, name: "Artigos", item: `${SITE_URL}${ARTIGOS_BASE}` },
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
      lang="pt"
      eyebrow={artigo.produto.eyebrow}
      titulo={artigo.produto.titulo}
      texto={artigo.produto.texto}
      botao={artigo.produto.botao}
      tone="dark"
    />
  );

  return (
    // Artigo só em português por enquanto: trocar para espanhol leva à loja em espanhol.
    <ArcanosShell lang="pt" altHref="/">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

      <main className="flex-1">
        {/* ================= TOPO ================= */}
        <section className="border-b border-line">
          <div className="max-w-6xl mx-auto px-4 sm:px-8 pt-8 pb-12 sm:pb-16 flex flex-col gap-8">
            <nav aria-label="breadcrumb" className="flex flex-wrap items-center gap-2 text-sm text-muted">
              <Link href="/" className="hover:text-ink transition-colors">Início</Link>
              <span aria-hidden="true">/</span>
              <Link href={ARTIGOS_BASE} className="hover:text-ink transition-colors">Artigos</Link>
              <span aria-hidden="true">/</span>
              <span className="text-ink">{artigo.categoria}</span>
            </nav>

            <div className="flex flex-col gap-4 max-w-4xl">
              <span className="text-xs font-bold tracking-[0.16em] uppercase text-gold">
                {artigo.categoria} · {artigo.minutosLeitura} min de leitura
              </span>
              <h1 className="font-display font-bold text-4xl sm:text-5xl lg:text-6xl leading-[1.05] text-ink text-balance">
                {artigo.titulo}
              </h1>
              <p className="text-lg sm:text-xl leading-relaxed text-muted max-w-3xl">{artigo.resumo}</p>
              <p className="text-sm text-muted">
                Por O Caminho das Cartas · <time dateTime={artigo.publicado}>{dataExtenso(artigo.publicado)}</time>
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
                <nav aria-label="Nesta página" className="flex flex-col gap-3">
                  <span className="text-xs font-bold tracking-[0.16em] uppercase text-muted">Nesta página</span>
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
                <h2 className={h2}>Perguntas frequentes</h2>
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
                eyebrow={artigo.orderBump?.eyebrow ?? "Leve para a sua mesa"}
                texto={artigo.orderBump?.texto ?? artigo.produto.texto}
              />

              <p className="text-sm leading-relaxed text-muted border-t border-line pt-8">
                {artigo.aviso ||
                  "A numerologia é uma ferramenta de reflexão e autoconhecimento. Ela não substitui orientação médica, psicológica, jurídica ou financeira."}
              </p>
            </article>

            <aside className="hidden lg:block lg:col-span-4">
              <div className="sticky top-28">{ponte(true)}</div>
            </aside>
          </div>
        </section>

        {/* Cadastro da carta do dia: o mesmo bloco das páginas das cartas, no fim de todo artigo */}
        <CartaDoDia lang="pt" />
      </main>
    </ArcanosShell>
  );
}
