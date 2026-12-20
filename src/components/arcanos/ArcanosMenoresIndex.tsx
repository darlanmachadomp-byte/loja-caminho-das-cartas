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
  ARCANOS_UI,
  MENORES_META,
  NAIPES,
  SITE_URL,
  cartasDoNaipe,
  getTexto,
  menoresUrl,
  nomeDe,
  outroIdioma,
  produtosDe,
  urlDe,
  type ArcanoLang,
} from "@/data/arcanos";

// Página dos 56 Arcanos Menores, separados por naipe (v33).
export default function ArcanosMenoresIndex({ lang }: { lang: ArcanoLang }) {
  const ui = ARCANOS_UI[lang];
  const um = ui.menores;
  const produtos = produtosDe(null, lang);
  const url = `${SITE_URL}${menoresUrl(lang)}`;

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "CollectionPage",
        name: um.indexTitulo,
        description: um.indexDescricao,
        url,
        inLanguage: lang === "es" ? "es" : "pt-BR",
      },
      {
        "@type": "ItemList",
        itemListElement: MENORES_META.map((m, i) => ({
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
          { "@type": "ListItem", position: 2, name: um.secao, item: url },
        ],
      },
    ],
  };

  return (
    <ArcanosShell lang={lang} altHref={menoresUrl(outroIdioma(lang))}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

      <main className="flex-1">
        <section className="border-b border-line">
          <div className="max-w-6xl mx-auto px-4 sm:px-8 pt-8 pb-12 sm:pb-16 flex flex-col gap-8">
            <nav aria-label="breadcrumb" className="flex flex-wrap items-center gap-2 text-sm text-muted">
              <Link href="/" className="hover:text-ink transition-colors">{ui.inicio}</Link>
              <span aria-hidden="true">/</span>
              <span className="text-ink">{um.secao}</span>
            </nav>

            <div className="flex flex-col gap-4 max-w-3xl">
              <span className="text-xs font-bold tracking-[0.16em] uppercase text-gold">Tarot</span>
              <h1 className="font-display font-bold text-4xl sm:text-5xl lg:text-6xl leading-[1.05] text-ink">
                {um.indexTitulo}
              </h1>
              <p className="text-lg sm:text-xl leading-relaxed text-muted">{um.indexSub}</p>
            </div>

            <BuscaArcanos lang={lang} itens={itensCartas(lang)} />

            <div className="flex flex-col gap-4 max-w-3xl">
              {um.indexIntro.map((par, i) => (
                <p key={i} className="text-base sm:text-lg leading-relaxed text-ink/80">{par}</p>
              ))}
            </div>

            <ul className="flex flex-wrap gap-2">
              {NAIPES.map((n) => (
                <li key={n}>
                  <a
                    href={`#${n}`}
                    className="inline-flex items-center h-10 px-4 rounded-full border border-line bg-card text-sm font-medium text-ink hover:border-violet hover:text-violet transition-colors"
                  >
                    {um.naipeTitulo(um.naipes[n])}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {NAIPES.map((naipe) => (
          <section key={naipe} id={naipe} className="scroll-mt-28 border-b border-line">
            <div className="max-w-6xl mx-auto px-4 sm:px-8 py-12 sm:py-16 flex flex-col gap-8">
              <div className="flex flex-col gap-4 max-w-3xl">
                <span className="text-xs font-bold tracking-[0.16em] uppercase text-gold">{um.naipeTema[naipe]}</span>
                <h2 className="font-display font-bold text-3xl sm:text-4xl leading-tight text-ink">
                  {um.naipeTitulo(um.naipes[naipe])}
                </h2>
                <p className="text-base sm:text-lg leading-relaxed text-ink/80">{um.naipeIntro[naipe]}</p>
              </div>

              <ul className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                {cartasDoNaipe(naipe).map((m) => {
                  const tx = getTexto(lang, m.n);
                  const nome = nomeDe(m, lang);
                  return (
                    <li key={m.n}>
                      <Link
                        href={urlDe(m, lang)}
                        className="group h-full flex items-start gap-4 rounded-2xl border border-line bg-card p-4 sm:p-6 hover:border-violet transition-colors"
                      >
                        <CartaVisual romano="" nome={nome} size="sm" src={imagemArcano(m, true)} />
                        <span className="flex flex-col gap-2 min-w-0">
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
            </div>
          </section>
        ))}

        <section>
          <div className="max-w-6xl mx-auto px-4 sm:px-8 py-12 sm:py-16 flex flex-col gap-8">
            <Link
              href={ARCANOS_BASE[lang]}
              className="self-start inline-flex items-center gap-2 h-12 px-6 rounded-full border-2 border-ink/15 text-ink text-sm font-semibold hover:border-ink transition-colors"
            >
              {um.verMaiores}
              <span aria-hidden="true">→</span>
            </Link>
            <div className="max-w-3xl">
              <ProdutoPonte
                id={produtos.principal}
                lang={lang}
                eyebrow={ui.principalEyebrow}
                titulo={ui.principalTitulo}
                texto={um.indexPonte}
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
