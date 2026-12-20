import Link from "next/link";
import CartaDoDia from "@/components/CartaDoDia";
import ArcanosShell from "@/components/arcanos/ArcanosShell";
import BuscaArcanos from "@/components/arcanos/BuscaArcanos";
import CartaVisual from "@/components/arcanos/CartaVisual";
import ProdutoPonte from "@/components/arcanos/ProdutoPonte";
import { imagemArcano } from "@/lib/arcanosImagem";
import { itensCartas } from "@/lib/buscaItens";
import {
  ARCANOS_BASE,
  ARCANOS_META,
  ARCANOS_UI,
  SITE_URL,
  getTexto,
  menoresUrl,
  nomeDe,
  outroIdioma,
  produtosDe,
  urlDe,
  type ArcanoLang,
} from "@/data/arcanos";

// Página índice da seção: os 22 Arcanos Maiores.
export default function ArcanosIndex({ lang }: { lang: ArcanoLang }) {
  const ui = ARCANOS_UI[lang];
  const produtos = produtosDe(null, lang);
  const url = `${SITE_URL}${ARCANOS_BASE[lang]}`;

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "CollectionPage",
        name: ui.indexTitulo,
        description: ui.indexDescricao,
        url,
        inLanguage: lang === "es" ? "es" : "pt-BR",
      },
      {
        "@type": "ItemList",
        itemListElement: ARCANOS_META.map((m, i) => ({
          "@type": "ListItem",
          position: i + 1,
          name: nomeDe(m, lang),
          url: `${SITE_URL}${urlDe(m, lang)}`,
        })),
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: ui.inicio, item: `${SITE_URL}/` },
          { "@type": "ListItem", position: 2, name: ui.secao, item: url },
        ],
      },
    ],
  };

  return (
    <ArcanosShell lang={lang} altHref={ARCANOS_BASE[outroIdioma(lang)]}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

      <main className="flex-1">
        <section className="border-b border-line">
          <div className="max-w-6xl mx-auto px-4 sm:px-8 pt-8 pb-12 sm:pb-16 flex flex-col gap-8">
            <nav aria-label="breadcrumb" className="flex flex-wrap items-center gap-2 text-sm text-muted">
              <Link href="/" className="hover:text-ink transition-colors">{ui.inicio}</Link>
              <span aria-hidden="true">/</span>
              <span className="text-ink">{ui.secao}</span>
            </nav>

            <div className="flex flex-col gap-4 max-w-3xl">
              <span className="text-xs font-bold tracking-[0.16em] uppercase text-gold">Tarot</span>
              <h1 className="font-display font-bold text-4xl sm:text-5xl lg:text-6xl leading-[1.05] text-ink">
                {ui.indexTitulo}
              </h1>
              <p className="text-lg sm:text-xl leading-relaxed text-muted">{ui.indexSub}</p>
            </div>

            <BuscaArcanos lang={lang} itens={itensCartas(lang)} />

            <div className="flex flex-col gap-4 max-w-3xl">
              {ui.indexIntro.map((par, i) => (
                <p key={i} className="text-base sm:text-lg leading-relaxed text-ink/80">{par}</p>
              ))}
            </div>
          </div>
        </section>

        <section>
          <div className="max-w-6xl mx-auto px-4 sm:px-8 py-12 sm:py-16 flex flex-col gap-12">
            <ul className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {ARCANOS_META.map((m) => {
                const tx = getTexto(lang, m.n);
                const nome = nomeDe(m, lang);
                return (
                  <li key={m.n}>
                    <Link
                      href={urlDe(m, lang)}
                      className="group h-full flex items-start gap-4 rounded-2xl border border-line bg-card p-4 sm:p-6 hover:border-violet transition-colors"
                    >
                      <CartaVisual romano={m.romano} nome={nome} size="sm" src={imagemArcano(m, true)} />
                      <span className="flex flex-col gap-2 min-w-0">
                        <span className="text-xs font-bold tracking-[0.16em] uppercase text-gold">
                          {ui.arcano(m.romano)}
                        </span>
                        <span className="font-display font-bold text-lg sm:text-xl leading-snug text-ink group-hover:text-violet transition-colors">
                          {nome}
                        </span>
                        <span className="text-sm text-muted leading-relaxed">
                          {tx.palavrasChave.slice(0, 3).join(" · ")}
                        </span>
                        <span className="text-sm font-semibold text-violet">{ui.verSignificado} →</span>
                      </span>
                    </Link>
                  </li>
                );
              })}
            </ul>

            <div className="flex flex-col gap-4 rounded-3xl border border-line bg-card p-6 sm:p-8 max-w-3xl">
              <h2 className="font-display font-bold text-2xl sm:text-3xl leading-tight text-ink">{ui.menores.secao}</h2>
              <p className="text-base sm:text-lg leading-relaxed text-ink/80">{ui.menores.ponteDoMaiores}</p>
              <Link
                href={menoresUrl(lang)}
                className="self-start inline-flex items-center gap-2 h-12 px-6 rounded-full bg-ink text-white text-sm font-semibold hover:bg-ink-soft transition-colors"
              >
                {ui.menores.verTodos}
                <span aria-hidden="true">→</span>
              </Link>
            </div>

            <div className="max-w-3xl">
              <ProdutoPonte
                id={produtos.principal}
                lang={lang}
                eyebrow={ui.principalEyebrow}
                titulo={ui.principalTitulo}
                texto={ui.indexPonte}
                botao={ui.verEbook}
                tone="dark"
              />
            </div>
          </div>
        </section>

        <CartaDoDia lang={lang} />
      </main>
    </ArcanosShell>
  );
}
