import Link from "next/link";
import CartaDoDia from "@/components/CartaDoDia";
import ArcanosShell from "@/components/arcanos/ArcanosShell";
import CartaVisual from "@/components/arcanos/CartaVisual";
import ProdutoPonte from "@/components/arcanos/ProdutoPonte";
import { findProductById } from "@/data/catalog";
import { imagemArcano } from "@/lib/arcanosImagem";
import {
  ARCANOS_BASE,
  ARCANOS_META,
  ARCANOS_PUBLICADO,
  ARCANOS_REVISADO,
  TODOS_ARCANOS,
  aliasesDe,
  getArcanoPessoal,
  getCombinacoes,
  MENORES_META,
  MENORES_PUBLICADO,
  cartasDoNaipe,
  ehMenor,
  menoresUrl,
  ARCANOS_UI,
  SITE_URL,
  astroDe,
  getReflexao,
  getTexto,
  nomeDe,
  outroIdioma,
  produtosDe,
  urlDe,
  type ArcanoLang,
  type ArcanoMeta,
} from "@/data/arcanos";

// Página de uma carta (servidor): todo o texto sai no HTML, para o Google ler.
export default function ArcanoPagina({ lang, meta }: { lang: ArcanoLang; meta: ArcanoMeta }) {
  const ui = ARCANOS_UI[lang];
  const nome = nomeDe(meta, lang);
  const astro = astroDe(meta, lang);
  const tx = getTexto(lang, meta.n);
  const rf = getReflexao(lang, meta.n);
  const produtos = produtosDe(meta, lang);
  const diario = findProductById(produtos.diario);
  const imagem = imagemArcano(meta);
  const altImagem = ui.altCarta(nome);
  const aliases = aliasesDe(meta, lang);
  const pessoal = getArcanoPessoal(lang, meta.n);
  const combinacoes = getCombinacoes(lang, meta.n).flatMap((c) => {
    const carta = TODOS_ARCANOS.find((m) => m.n === c.com);
    return carta ? [{ com: c.com, texto: c.texto, carta }] : [];
  });
  const ehAmor = Boolean(lang === "pt" ? meta.produtoPt : meta.produtoEs);

  // Arcano Menor: textos de interface próprios, navegação entre os 56 e lista do mesmo naipe.
  const menor = ehMenor(meta);
  const um = ui.menores;
  const naipeNome = menor && meta.naipe ? um.naipes[meta.naipe] : "";
  const grupo = menor ? MENORES_META : ARCANOS_META;
  const idx = grupo.findIndex((m) => m.n === meta.n);
  const anterior = idx > 0 ? grupo[idx - 1] : null;
  const proxima = idx < grupo.length - 1 ? grupo[idx + 1] : null;
  const lista = menor && meta.naipe ? cartasDoNaipe(meta.naipe) : ARCANOS_META;
  const secaoNome = menor ? um.secao : ui.secao;
  const secaoHref = menor ? menoresUrl(lang) : ARCANOS_BASE[lang];

  const url = `${SITE_URL}${urlDe(meta, lang)}`;
  const faq = [
    { q: ui.faqQ1(nome), a: tx.resumo },
    { q: ui.faqQ2(nome), a: `${ui.simNao[tx.simOuNao.resposta]}. ${tx.simOuNao.texto}` },
    { q: ui.faqAmor(nome), a: tx.amor },
    menor
      ? { q: um.faqQ3(nome), a: um.faqA3(nome, naipeNome, astro) }
      : { q: ui.faqQ3(nome), a: ui.faqA3(nome, meta.romano, astro) },
  ];

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Article",
        headline: ui.h1Carta(nome),
        description: tx.resumo,
        inLanguage: lang === "es" ? "es" : "pt-BR",
        mainEntityOfPage: url,
        ...(imagem ? { image: `${SITE_URL}${imagem}` } : {}),
        url,
        datePublished: menor ? MENORES_PUBLICADO : ARCANOS_PUBLICADO,
        dateModified: ARCANOS_REVISADO,
        about: { "@type": "Thing", name: nome, ...(aliases.length ? { alternateName: aliases } : {}) },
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
          { "@type": "ListItem", position: 1, name: ui.inicio, item: `${SITE_URL}/` },
          { "@type": "ListItem", position: 2, name: secaoNome, item: `${SITE_URL}${secaoHref}` },
          { "@type": "ListItem", position: 3, name: nome, item: url },
        ],
      },
      {
        "@type": "FAQPage",
        mainEntity: faq.map((f) => ({
          "@type": "Question",
          name: f.q,
          acceptedAnswer: { "@type": "Answer", text: f.a },
        })),
      },
    ],
  };

  const h2 = "font-display font-bold text-2xl sm:text-3xl leading-tight text-ink";
  const p = "text-base sm:text-lg leading-relaxed text-ink/80";
  const bloco = "flex flex-col gap-4 scroll-mt-28";

  const ancoras: [string, string][] = [
    ["mensagem", ui.ancoras.mensagem],
    ["significado", ui.ancoras.significado],
    ["invertida", ui.ancoras.invertida],
    ["amor", ui.ancoras.amor],
    ["trabalho", ui.ancoras.trabalho],
    ["conselho", ui.ancoras.conselho],
    ...(pessoal ? ([["arcano-pessoal", ui.ancoras.arcanoPessoal]] as [string, string][]) : []),
    ["sim-ou-nao", ui.ancoras.simOuNao],
    ...(combinacoes.length ? ([["combinacoes", ui.ancoras.combinacoes]] as [string, string][]) : []),
    ["reflexao", ui.ancoras.reflexao],
  ];

  return (
    <ArcanosShell lang={lang} altHref={urlDe(meta, outroIdioma(lang))}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

      <main className="flex-1">
        {/* ================= TOPO ================= */}
        <section className="border-b border-line">
          <div className="max-w-6xl mx-auto px-4 sm:px-8 pt-8 pb-12 sm:pb-16 flex flex-col gap-8">
            <nav aria-label="breadcrumb" className="flex flex-wrap items-center gap-2 text-sm text-muted">
              <Link href="/" className="hover:text-ink transition-colors">{ui.inicio}</Link>
              <span aria-hidden="true">/</span>
              <Link href={secaoHref} className="hover:text-ink transition-colors">{secaoNome}</Link>
              <span aria-hidden="true">/</span>
              <span className="text-ink">{nome}</span>
            </nav>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
              <div className="lg:col-span-8 flex flex-col gap-8">
                <div className="flex flex-col gap-4">
                  <span className="text-xs font-bold tracking-[0.16em] uppercase text-gold">
                    {menor ? um.arcano(naipeNome) : ui.arcano(meta.romano)}
                  </span>
                  <h1 className="font-display font-bold text-4xl sm:text-5xl lg:text-6xl leading-[1.05] text-ink">
                    {ui.h1Carta(nome)}
                  </h1>
                  <p className="text-lg sm:text-xl leading-relaxed text-muted max-w-2xl">{tx.resumo}</p>
                  {aliases.length > 0 && <p className="text-base text-muted">{ui.tambemChamada(aliases)}</p>}
                </div>

                {imagem && (
                  <div className="lg:hidden flex justify-center">
                    <CartaVisual romano={meta.romano} nome={nome} size="lg" src={imagem} alt={altImagem} />
                  </div>
                )}

                {/* Resumo rápido */}
                <dl className="grid grid-cols-1 sm:grid-cols-2 gap-6 rounded-3xl bg-card border border-line p-6 sm:p-8">
                  <div className="flex flex-col gap-2">
                    <dt className="text-xs font-bold tracking-[0.16em] uppercase text-gold">{ui.palavrasChave}</dt>
                    <dd className="text-base text-ink">{tx.palavrasChave.join(" · ")}</dd>
                  </div>
                  <div className="flex flex-col gap-2">
                    <dt className="text-xs font-bold tracking-[0.16em] uppercase text-gold">{ui.invertidaRotulo}</dt>
                    <dd className="text-base text-ink">{tx.palavrasInvertida.join(" · ")}</dd>
                  </div>
                  <div className="flex flex-col gap-2">
                    <dt className="text-xs font-bold tracking-[0.16em] uppercase text-gold">{ui.simOuNaoRotulo}</dt>
                    <dd className="text-base text-ink">{ui.simNao[tx.simOuNao.resposta]}</dd>
                  </div>
                  <div className="flex flex-col gap-2">
                    <dt className="text-xs font-bold tracking-[0.16em] uppercase text-gold">{menor ? um.elementoRotulo : ui.correspondencia}</dt>
                    <dd className="text-base text-ink">{astro}</dd>
                  </div>
                </dl>
              </div>

              <div className="hidden lg:flex lg:col-span-4 justify-end">
                <CartaVisual romano={meta.romano} nome={nome} size="lg" src={imagem} alt={altImagem} />
              </div>
            </div>

            {/* Nesta página */}
            <nav aria-label={ui.nestaPagina} className="flex flex-col gap-3">
              <span className="text-xs font-bold tracking-[0.16em] uppercase text-muted">{ui.nestaPagina}</span>
              <ul className="flex flex-wrap gap-2">
                {ancoras.map(([id, label]) => (
                  <li key={id}>
                    <a
                      href={`#${id}`}
                      className="inline-flex items-center h-9 px-4 rounded-full border border-line bg-card text-sm font-medium text-ink hover:border-violet hover:text-violet transition-colors"
                    >
                      {label}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>
          </div>
        </section>

        {/* ================= CONTEÚDO ================= */}
        <section>
          <div className="max-w-6xl mx-auto px-4 sm:px-8 py-12 sm:py-16 grid grid-cols-1 lg:grid-cols-12 gap-12">
            <article className="lg:col-span-8 flex flex-col gap-12 sm:gap-16">
              {/* Mensagem da carta */}
              <div id="mensagem" className="scroll-mt-28 rounded-3xl bg-violet-soft p-6 sm:p-10 flex flex-col gap-4">
                <span className="text-xs font-bold tracking-[0.16em] uppercase text-violet">{ui.mensagemEyebrow}</span>
                <h2 className={h2}>{ui.mensagemTitulo(nome)}</h2>
                <p className="text-lg sm:text-xl leading-relaxed text-ink">{rf.mensagem}</p>
              </div>

              <div id="significado" className={bloco}>
                <h2 className={h2}>{ui.hSignificado(nome)}</h2>
                {tx.significado.map((par, i) => (
                  <p key={i} className={p}>{par}</p>
                ))}
              </div>

              <div className={bloco}>
                <h2 className={h2}>{ui.hCena}</h2>
                <p className={p}>{tx.cena}</p>
              </div>

              <div id="invertida" className={bloco}>
                <h2 className={h2}>{ui.hInvertida(nome)}</h2>
                <p className={p}>{tx.invertida}</p>
              </div>

              <div id="amor" className={bloco}>
                <h2 className={h2}>{ui.hAmor(nome)}</h2>
                <p className={p}>{tx.amor}</p>
              </div>

              <div id="trabalho" className={bloco}>
                <h2 className={h2}>{ui.hTrabalho(nome)}</h2>
                <p className={p}>{tx.trabalho}</p>
              </div>

              <div className={bloco}>
                <h2 className={h2}>{ui.hBemEstar(nome)}</h2>
                <p className={p}>{tx.bemEstar}</p>
              </div>

              <div id="conselho" className={bloco}>
                <h2 className={h2}>{ui.hConselho(nome)}</h2>
                <p className={p}>{tx.conselho}</p>
              </div>

              {pessoal && (
                <div id="arcano-pessoal" className={bloco}>
                  <h2 className={h2}>{ui.hArcanoPessoal(nome)}</h2>
                  <p className={p}>{pessoal}</p>
                  <div className="rounded-2xl border border-line bg-card p-6 flex flex-col gap-2">
                    <span className="text-xs font-bold tracking-[0.16em] uppercase text-gold">{ui.comoCalcularRotulo}</span>
                    <p className="text-base leading-relaxed text-ink/80">{ui.comoCalcular}</p>
                  </div>
                </div>
              )}

              <div id="sim-ou-nao" className={bloco}>
                <h2 className={h2}>{ui.hSimOuNao(nome)}</h2>
                <div className="flex flex-col sm:flex-row sm:items-start gap-4">
                  <span className="self-start inline-flex items-center h-10 px-6 rounded-full bg-ink text-amber text-base font-bold">
                    {ui.simNao[tx.simOuNao.resposta]}
                  </span>
                  <p className={p}>{tx.simOuNao.texto}</p>
                </div>
              </div>

              {combinacoes.length > 0 && (
                <div id="combinacoes" className="flex flex-col gap-8 scroll-mt-28">
                  <div className="flex flex-col gap-4">
                    <h2 className={h2}>{ui.hCombinacoes(nome)}</h2>
                    <p className={p}>{ui.combinacoesIntro(nome)}</p>
                  </div>
                  <ul className="flex flex-col gap-4">
                    {combinacoes.map((c) => {
                      const outra = nomeDe(c.carta, lang);
                      return (
                        <li key={c.com} className="rounded-2xl border border-line bg-card p-6 flex flex-col gap-4">
                          <div className="flex flex-col gap-2">
                            <h3 className="font-display font-bold text-lg sm:text-xl text-ink">{ui.par(nome, outra)}</h3>
                            <p className="text-base sm:text-lg leading-relaxed text-ink/80">{c.texto}</p>
                          </div>
                          <Link
                            href={urlDe(c.carta, lang)}
                            className="self-start inline-flex items-center gap-2 text-sm font-semibold text-violet hover:text-ink transition-colors"
                          >
                            {ui.verCarta(outra)}
                            <span aria-hidden="true">→</span>
                          </Link>
                        </li>
                      );
                    })}
                  </ul>
                </div>
              )}

              {/* Perguntas de autoconhecimento + ponte para o caderno */}
              <div id="reflexao" className="scroll-mt-28 rounded-3xl border border-line bg-card p-6 sm:p-10 flex flex-col gap-8">
                <div className="flex flex-col gap-4">
                  <span className="text-xs font-bold tracking-[0.16em] uppercase text-gold">{ui.reflexaoEyebrow}</span>
                  <h2 className={h2}>{ui.reflexaoTitulo}</h2>
                  <p className={p}>{ui.reflexaoIntro}</p>
                </div>
                <ol className="flex flex-col gap-4">
                  {rf.perguntas.map((q, i) => (
                    <li key={i} className="flex items-start gap-4">
                      <span className="shrink-0 w-8 h-8 rounded-full bg-violet-soft text-violet text-sm font-bold inline-flex items-center justify-center">
                        {i + 1}
                      </span>
                      <span className="text-base sm:text-lg leading-relaxed text-ink pt-0.5">{q}</span>
                    </li>
                  ))}
                </ol>
                {diario && (
                  <ProdutoPonte
                    id={diario.id}
                    lang={lang}
                    eyebrow={ui.reflexaoEyebrow}
                    texto={ehAmor ? ui.amorPonte(diario.titulo) : ui.diarioPonte(diario.titulo)}
                    botao={ehAmor ? ui.verEbook : ui.verCaderno}
                  />
                )}
              </div>

              {/* Produto principal no celular (no computador ele fica na lateral) */}
              <div className="lg:hidden">
                <ProdutoPonte
                  id={produtos.principal}
                  lang={lang}
                  eyebrow={ui.principalEyebrow}
                  titulo={ui.principalTitulo}
                  texto={ui.principalPonte(nome)}
                  botao={ui.verEbook}
                  tone="dark"
                />
              </div>

              {/* Perguntas frequentes */}
              <div className="flex flex-col gap-8">
                <h2 className={h2}>{ui.faqTitulo}</h2>
                <div className="flex flex-col gap-8">
                  {faq.map((f) => (
                    <div key={f.q} className="flex flex-col gap-2">
                      <h3 className="font-display font-bold text-lg sm:text-xl text-ink">{f.q}</h3>
                      <p className={p}>{f.a}</p>
                    </div>
                  ))}
                </div>
              </div>

              <p className="text-sm leading-relaxed text-muted border-t border-line pt-8">{ui.aviso}</p>
            </article>

            <aside className="hidden lg:block lg:col-span-4">
              <div className="sticky top-28">
                <ProdutoPonte
                  empilhado
                  id={produtos.principal}
                  lang={lang}
                  eyebrow={ui.principalEyebrow}
                  titulo={ui.principalTitulo}
                  texto={ui.principalPonte(nome)}
                  botao={ui.verEbook}
                  tone="dark"
                />
              </div>
            </aside>
          </div>
        </section>

        {/* ================= OUTRAS CARTAS ================= */}
        <section className="border-t border-line">
          <div className="max-w-6xl mx-auto px-4 sm:px-8 py-12 sm:py-16 flex flex-col gap-12">
            <div className="grid grid-cols-2 gap-4">
              {anterior ? (
                <Link
                  href={urlDe(anterior, lang)}
                  className="flex items-center gap-4 rounded-2xl border border-line bg-card p-4 sm:p-6 hover:border-violet transition-colors"
                >
                  <span className="text-xl text-muted" aria-hidden="true">‹</span>
                  <span className="flex flex-col gap-1 min-w-0">
                    <span className="text-xs text-muted">{ui.anterior}</span>
                    <span className="font-semibold text-ink truncate">{nomeDe(anterior, lang)}</span>
                  </span>
                </Link>
              ) : (
                <span />
              )}
              {proxima ? (
                <Link
                  href={urlDe(proxima, lang)}
                  className="flex items-center justify-end gap-4 rounded-2xl border border-line bg-card p-4 sm:p-6 text-right hover:border-violet transition-colors"
                >
                  <span className="flex flex-col gap-1 min-w-0">
                    <span className="text-xs text-muted">{ui.proxima}</span>
                    <span className="font-semibold text-ink truncate">{nomeDe(proxima, lang)}</span>
                  </span>
                  <span className="text-xl text-muted" aria-hidden="true">›</span>
                </Link>
              ) : (
                <span />
              )}
            </div>

            <div className="flex flex-col gap-6">
              <div className="flex flex-col gap-2">
                <h2 className={h2}>{menor ? um.todasCartas(naipeNome) : ui.todasCartas}</h2>
                <p className="text-base text-muted">{menor ? um.todasCartasSub : ui.todasCartasSub}</p>
              </div>
              <ul className="flex flex-wrap gap-2">
                {lista.map((m) => (
                  <li key={m.n}>
                    <Link
                      href={urlDe(m, lang)}
                      aria-current={m.n === meta.n ? "page" : undefined}
                      className={`inline-flex items-center gap-2 h-10 px-4 rounded-full border text-sm font-medium transition-colors ${
                        m.n === meta.n
                          ? "bg-ink text-white border-ink"
                          : "bg-card border-line text-ink hover:border-violet hover:text-violet"
                      }`}
                    >
                      {m.romano && <span className={m.n === meta.n ? "text-amber" : "text-gold"}>{m.romano}</span>}
                      {nomeDe(m, lang)}
                    </Link>
                  </li>
                ))}
              </ul>
              {menor && (
                <Link
                  href={menoresUrl(lang)}
                  className="self-start inline-flex items-center gap-2 h-12 px-6 rounded-full bg-ink text-white text-sm font-semibold hover:bg-ink-soft transition-colors"
                >
                  {um.verTodos}
                  <span aria-hidden="true">→</span>
                </Link>
              )}
            </div>
          </div>
        </section>

        <CartaDoDia lang={lang} />
      </main>
    </ArcanosShell>
  );
}
