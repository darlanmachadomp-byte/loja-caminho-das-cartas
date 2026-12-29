"use client";

import { useEffect, useMemo, useState, type FormEvent } from "react";
import Link from "next/link";
import {
  EbookItem,
  findProductById,
  formatPrice,
  getCatalogByLang,
  getComboByLang,
  getDiscountPercent,
} from "@/data/catalog";
import { UI_TEXT, useLang } from "@/lib/i18n";
import { CATEGORIAS, ordemCategoria } from "@/data/categorias";
import { trackAddToCart, trackInitiateCheckout } from "@/lib/metaPixel";
import BookCover from "@/components/BookCover";
import CartDrawer from "@/components/CartDrawer";
import SelosConfianca from "@/components/SelosConfianca";
import HeroBanners from "@/components/HeroBanners";
import SiteHeader from "@/components/SiteHeader";
import SiteFooter from "@/components/SiteFooter";
import CartaDoDia from "@/components/CartaDoDia";
import UltimosArtigos from "@/components/artigos/UltimosArtigos";
import type { ArtigoResumo } from "@/data/artigos/types";
import LivrosAmazonSecao from "@/components/livros/LivrosAmazonSecao";
import { ControlesVitrine, Vitrine, useModoVitrine } from "@/components/Vitrine";
import type { LivrosAmazonResultado } from "@/data/livrosAmazon";
import {
  ArrowIcon,
  BagIcon,
  CheckIcon,
  DownloadIcon,
  LockIcon,
  SearchIcon,
  StarIcon,
  CategoryIcon,
} from "@/components/Icons";

const ALL = "Todos";

export default function Storefront({
  artigos = [],
  artigosEs = [],
  livros,
}: {
  artigos?: ArtigoResumo[];
  artigosEs?: ArtigoResumo[];
  livros?: LivrosAmazonResultado;
}) {
  const [lang, setLang] = useLang();
  const t = UI_TEXT[lang];

  // Separação estrita: em PT só aparecem livros PT; em ES só aparecem os livros ES
  const activeCatalog = getCatalogByLang(lang);
  const combo = getComboByLang(lang);

  const [activeCat, setActiveCat] = useState(ALL);
  const [search, setSearch] = useState("");
  const [cartIds, setCartIds] = useState<string[]>([]);
  const [cartOpen, setCartOpen] = useState(false);
  const [loadingCheckout, setLoadingCheckout] = useState(false);
  const [toast, setToast] = useState<string | null>(null);
  const [modoVitrine, setModoVitrine] = useModoVitrine();

  useEffect(() => {
    setActiveCat(ALL);
    setSearch("");
  }, [lang]);

  useEffect(() => {
    try {
      const saved = localStorage.getItem("cdc_stripe_cart");
      if (saved) setCartIds(JSON.parse(saved));
    } catch {}
  }, []);

  useEffect(() => {
    try {
      localStorage.setItem("cdc_stripe_cart", JSON.stringify(cartIds));
    } catch {}
  }, [cartIds]);

  function notify(msg: string) {
    setToast(msg);
    setTimeout(() => setToast(null), 3200);
  }

  function toggleCart(id: string) {
    setCartIds((prev) => {
      if (prev.includes(id)) {
        notify(t.removidoSacola);
        return prev.filter((x) => x !== id);
      }
      const prod = findProductById(id);
      if (prod) trackAddToCart(prod);
      notify(t.adicionadoSacola);
      return [...prev, id];
    });
  }

  async function startStripeCheckout(itemIds: string[], oferta?: string) {
    if (!itemIds.length || loadingCheckout) return;
    const checkoutProducts = itemIds
      .map((id) => findProductById(id))
      .filter((p): p is EbookItem => p !== undefined);
    trackInitiateCheckout(checkoutProducts);
    setLoadingCheckout(true);
    // Se a pessoa voltar pelo navegador, o botão volta a funcionar
    window.addEventListener("pageshow", () => setLoadingCheckout(false), { once: true });
    // v42: o pagamento abre na página /finalizar da loja, com o formulário da Stripe dentro dela
    window.location.href = `/finalizar?itens=${encodeURIComponent(itemIds.join(","))}${oferta ? `&oferta=${encodeURIComponent(oferta)}` : ""}`;
  }

  // ---------- dados derivados ----------
  const categories = useMemo(() => {
    const map = new Map<string, number>();
    activeCatalog.forEach((b) => map.set(b.categoria, (map.get(b.categoria) || 0) + 1));
    return Array.from(map.entries())
      .map(([cat, count]) => ({ cat, count }))
      .sort((a, b) => ordemCategoria(a.cat) - ordemCategoria(b.cat));
  }, [activeCatalog]);

  // v48: cards de categoria com imagem (Figma). Só entram os temas com livro no idioma.
  const categoryCards = CATEGORIAS.map((c) => ({
    ...c,
    count: categories.find((x) => x.cat === c.id)?.count || 0,
  })).filter((c) => c.count > 0);

  // Topo: o mais vendido no centro e um livro de cada outro tema nas laterais

  const currency = activeCatalog[0]?.currency || "brl";

  const filteredBooks = activeCatalog.filter((b) => {
    const matchCat = activeCat === ALL || b.categoria === activeCat;
    const q = search.trim().toLowerCase();
    const matchQ =
      !q ||
      `${b.titulo} ${b.subtitulo} ${b.resumo} ${b.categoria} ${t.catLabels[b.categoria] || ""}`
        .toLowerCase()
        .includes(q);
    return matchCat && matchQ;
  });
  const showComboCard = activeCat === ALL && !search.trim();

  // Três avaliações de livros diferentes, já presentes no catálogo
  const reviews = useMemo(() => {
    const out: { autor: string; perfil?: string; nota: number; texto: string; livro: string }[] = [];
    for (const b of activeCatalog) {
      const r = [...b.avaliacoes].sort((a, c) => c.nota - a.nota)[0];
      if (r) out.push({ ...r, livro: b.titulo });
      if (out.length === 3) break;
    }
    return out;
  }, [activeCatalog]);

  const cartItems = cartIds
    .map((id) => findProductById(id))
    .filter((x): x is EbookItem => x !== undefined && x.lang === lang);

  function pickCategory(cat: string) {
    setActiveCat(cat);
    document.getElementById("colecao")?.scrollIntoView({ behavior: "smooth" });
  }

  function submitSearch(e: FormEvent) {
    e.preventDefault();
    setActiveCat(ALL);
    document.getElementById("grade")?.scrollIntoView({ behavior: "smooth", block: "start" });
  }

  const nav = [
    { href: "#temas", label: t.navTemas },
    { href: "#colecao", label: t.navColecao },
    { href: "#como-funciona", label: t.navComoFunciona },
    { href: "#combo", label: t.navCombo },
    { href: "#duvidas", label: t.navDuvidas },
  ];

  const sectionHead = (eyebrow: string, title: string, sub?: string, light = false) => (
    <div className="flex flex-col gap-4 max-w-2xl">
      <span className={`text-xs font-bold tracking-[0.16em] uppercase ${light ? "text-amber" : "text-violet"}`}>
        {eyebrow}
      </span>
      <h2 className={`font-display font-bold text-3xl sm:text-4xl leading-tight ${light ? "text-white" : "text-ink"}`}>
        {title}
      </h2>
      {sub && <p className={`text-base leading-relaxed ${light ? "text-white/70" : "text-muted"}`}>{sub}</p>}
    </div>
  );

  return (
    <div id="topo" className="min-h-screen flex flex-col bg-paper">
      <SiteHeader
        lang={lang}
        onLangChange={setLang}
        cartCount={cartItems.length}
        onCartOpen={() => setCartOpen(true)}
        nav={nav}
        homeHref="#topo"
      />

      <main className="flex-1">
        {/* ================= TOPO: banners dos e-books (v37) ================= */}
        <h1 className="sr-only">{t.heroTitulo}</h1>
        <HeroBanners lang={lang} onComprar={(id) => startStripeCheckout([id])} carregando={loadingCheckout} />

        {/* Selos com ícones e descrições: logo abaixo dos banners (v43; antes ficavam acima do rodapé) */}
        <SelosConfianca lang={lang} />


        {/* ================= TEMAS ================= */}
        <section id="temas" className="bg-parch/60 border-y border-line">
          <div className="max-w-6xl mx-auto px-4 sm:px-8 py-16 sm:py-24 flex flex-col gap-6">
            <h2 className="text-xs font-bold tracking-[0.16em] uppercase text-violet">{t.temasTitulo}</h2>
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-5">
              {categoryCards.map((c) => (
                <button
                  key={c.id}
                  type="button"
                  onClick={() => pickCategory(c.id)}
                  className="group relative h-[120px] sm:h-[140px] rounded-2xl sm:rounded-3xl overflow-hidden text-left focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ink"
                >
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={c.imagem}
                    alt=""
                    loading="lazy"
                    className="absolute inset-0 w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <span
                    className="absolute left-2 bottom-2 sm:left-3 sm:bottom-3 inline-flex items-center h-10 sm:h-12 px-3 rounded-lg sm:rounded-xl text-base sm:text-xl xl:text-2xl font-medium leading-none"
                    style={{ backgroundColor: c.seloFundo, color: c.seloTexto }}
                  >
                    {t.catLabels[c.id] || c.id}
                  </span>
                  <span className="sr-only">
                    {c.count} {c.count === 1 ? t.guiaSingular : t.guiaPlural}
                  </span>
                </button>
              ))}
            </div>
          </div>
        </section>

        {/* ================= COLEÇÃO ================= */}
        <section id="colecao">
          <div className="max-w-6xl mx-auto px-4 sm:px-8 py-16 sm:py-24 flex flex-col gap-8">
            <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-8">
              <div className="flex flex-col gap-4">
                <span className="text-xs font-bold tracking-[0.16em] uppercase text-violet">{t.navColecao}</span>
                <h2 className="font-display font-bold text-3xl sm:text-4xl leading-tight text-ink">
                  {t.todosGuias}
                </h2>
              </div>
              <form onSubmit={submitSearch} role="search" className="flex w-full lg:w-[400px] h-12 rounded-full bg-card border border-line focus-within:border-ink transition-colors">
                <label htmlFor="busca" className="sr-only">{t.buscar}</label>
                <span className="pl-4 flex items-center text-muted"><SearchIcon /></span>
                <input
                  id="busca"
                  type="search"
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  placeholder={t.buscarPlaceholder}
                  className="flex-1 min-w-0 bg-transparent px-3 text-sm text-ink placeholder:text-muted focus:outline-none"
                />
                <button type="submit" className="m-1 px-5 rounded-full bg-ink text-white text-sm font-semibold hover:bg-ink-soft transition-colors">
                  {t.buscar}
                </button>
              </form>
            </div>

            <div className="flex items-center gap-4">
            <div className="flex-1 min-w-0 flex gap-2 overflow-x-auto no-scrollbar -ml-4 pl-4 sm:ml-0 sm:pl-0 sm:flex-wrap" role="tablist">
              {[ALL, ...categories.map((c) => c.cat)].map((cat) => {
                const active = activeCat === cat;
                return (
                  <button
                    key={cat}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setActiveCat(cat)}
                    className={`shrink-0 inline-flex items-center gap-2 h-10 px-4 rounded-full text-sm font-semibold border transition-colors ${
                      active ? "bg-ink text-white border-ink" : "bg-card text-ink border-line hover:border-ink/40"
                    }`}
                  >
                    {cat !== ALL && <CategoryIcon cat={cat} className="w-4 h-4" />}
                    {t.catLabels[cat] || cat}
                  </button>
                );
              })}
            </div>
            <ControlesVitrine modo={modoVitrine} onModo={setModoVitrine} trilhoId="grade" rotulo="os e-books" />
            </div>

            <Vitrine modo={modoVitrine} id="grade" className="scroll-mt-24">
              {filteredBooks.map((book) => {
                const inCart = cartIds.includes(book.id);
                return (
                  <article key={book.id} className="group flex flex-col rounded-2xl bg-card border border-line overflow-hidden hover:shadow-soft transition-shadow">
                    <Link href={`/produto/${book.id}`} className="cover-stage relative flex items-start justify-center aspect-[4/5] overflow-hidden px-4 pt-12 sm:pt-16">
                      <span className="absolute top-3 left-3 sm:top-4 sm:left-4 z-10 inline-flex items-center h-6 px-3 rounded bg-amber text-ink text-xs font-bold">
                        {book.badge}
                      </span>
                      <BookCover book={book} sizeClass="w-[84%] aspect-[2/3] shrink-0" />
                    </Link>
                    <div className="flex flex-col gap-4 p-4 sm:p-6 flex-1">
                      <div className="flex flex-col gap-2">
                        <span className="inline-flex items-center gap-2 text-xs font-bold tracking-[0.08em] uppercase text-violet">
                          <CategoryIcon cat={book.categoria} className="w-4 h-4" />
                          {t.catLabels[book.categoria] || book.categoria}
                        </span>
                        <Link href={`/produto/${book.id}`} className="font-display font-bold text-base sm:text-lg leading-snug text-ink hover:text-violet transition-colors">
                          {book.titulo}
                        </Link>
                        <p className="text-xs sm:text-sm leading-relaxed text-muted line-clamp-2">{book.subtitulo}</p>
                      </div>
                      <div className="mt-auto flex flex-col gap-4">
                        <div className="flex items-baseline flex-wrap gap-x-2">
                          <span className="font-display font-bold text-xl text-ink">
                            {formatPrice(book.precoCents, book.currency)}
                          </span>
                          {book.precoAntigoCents > book.precoCents && (
                            <span className="text-sm text-muted line-through">
                              {formatPrice(book.precoAntigoCents, book.currency)}
                            </span>
                          )}
                        </div>
                        <div className="flex items-center gap-2">
                          <button
                            type="button"
                            disabled={loadingCheckout}
                            onClick={() => startStripeCheckout([book.id])}
                            className="flex-1 h-11 rounded bg-ink text-white text-sm font-semibold hover:bg-ink-soft disabled:opacity-60 transition-colors"
                          >
                            {t.comprar}
                          </button>
                          <button
                            type="button"
                            onClick={() => toggleCart(book.id)}
                            aria-label={inCart ? t.removerSacolaAria : t.addSacolaAria}
                            aria-pressed={inCart}
                            className={`shrink-0 w-11 h-11 rounded border inline-flex items-center justify-center transition-colors ${
                              inCart ? "bg-amber border-amber text-ink" : "border-line text-ink hover:border-ink"
                            }`}
                          >
                            {inCart ? <CheckIcon className="w-5 h-5" /> : <BagIcon />}
                          </button>
                        </div>
                      </div>
                    </div>
                  </article>
                );
              })}

              {showComboCard && (
                <article className={`${modoVitrine === "carrossel" ? "" : `${filteredBooks.length % 2 === 1 ? "col-span-1" : "col-span-2"} ${filteredBooks.length % 4 === 0 ? "lg:hidden" : ""} lg:col-span-1`} flex flex-col justify-between gap-6 rounded-2xl bg-ink p-4 sm:p-6 overflow-hidden`}>
                  <div className="flex flex-col gap-4">
                    <span className="inline-flex items-center self-start min-h-6 py-1 px-3 rounded bg-amber text-ink text-xs font-bold leading-tight">
                      {t.melhorCustoBeneficio}
                    </span>
                    <h3 className="font-display font-bold text-lg sm:text-2xl leading-snug text-white">{t.comboHeadline}</h3>
                    <p className="hidden sm:block text-sm leading-relaxed text-white/70">{combo.subtitulo}</p>
                  </div>
                  <div className="relative h-[120px] sm:h-[148px]" aria-hidden="true">
                    {(combo.comboGrants || [])
                      .map((id) => findProductById(id))
                      .filter((b): b is EbookItem => !!b)
                      .slice(0, 3)
                      .map((b, i, arr) => {
                        const pos = i - (arr.length - 1) / 2;
                        return (
                          <div
                            key={b.id}
                            className="absolute left-1/2 top-1/2"
                            style={{
                              transform: `translate(calc(-50% + ${pos * 30}px), -50%) rotate(${pos * 8}deg)`,
                              zIndex: 10 - Math.abs(Math.round(pos * 2)),
                            }}
                          >
                            <BookCover book={b} sizeClass="w-[56px] h-[84px] sm:w-[72px] sm:h-[108px]" />
                          </div>
                        );
                      })}
                  </div>
                  <div className="flex flex-col gap-4">
                    <div className="flex items-baseline flex-wrap gap-x-2">
                      <span className="font-display font-bold text-xl sm:text-2xl text-white">{formatPrice(combo.precoCents, combo.currency)}</span>
                      <span className="text-sm text-white/50 line-through">{formatPrice(combo.precoAntigoCents, combo.currency)}</span>
                    </div>
                    <Link href={`/produto/${combo.id}`} className="inline-flex items-center justify-center gap-2 h-11 rounded bg-amber text-ink text-sm font-bold hover:bg-amber-dark transition-colors">
                      {t.verCombo}
                      <ArrowIcon />
                    </Link>
                  </div>
                </article>
              )}
            </Vitrine>

            {filteredBooks.length === 0 && (
              <div className="flex flex-col items-center gap-4 py-16 text-center">
                <p className="text-base text-muted">{t.semResultados}</p>
                <button
                  type="button"
                  onClick={() => { setSearch(""); setActiveCat(ALL); }}
                  className="h-10 px-6 rounded-full border border-ink/20 text-sm font-semibold text-ink hover:border-ink"
                >
                  {t.limparBusca}
                </button>
              </div>
            )}
          </div>
        </section>

        {/* ================= LIVROS DA AMAZON (afiliado, só em português) ================= */}
        {lang === "pt" && <LivrosAmazonSecao dados={livros} />}

        {/* ================= COMO FUNCIONA ================= */}
        <section id="como-funciona" className="bg-card border-y border-line">
          <div className="max-w-6xl mx-auto px-4 sm:px-8 py-16 sm:py-24 flex flex-col gap-12">
            {sectionHead(t.comoEyebrow, t.comoTitulo)}
            <ol className="grid md:grid-cols-3 gap-4 sm:gap-6">
              {t.passos.map((p, i) => {
                const Icon = [BagIcon, LockIcon, DownloadIcon][i] || BagIcon;
                return (
                  <li key={i} className="flex flex-col gap-6 rounded-2xl bg-paper border border-line p-6 sm:p-8">
                    <div className="flex items-center justify-between">
                      <span className="w-12 h-12 rounded-full bg-ink text-amber inline-flex items-center justify-center">
                        <Icon className="w-5 h-5" />
                      </span>
                      <span className="font-display font-bold text-4xl text-ink/10">0{i + 1}</span>
                    </div>
                    <div className="flex flex-col gap-2">
                      <h3 className="font-display font-bold text-lg text-ink">{p.t}</h3>
                      <p className="text-sm leading-relaxed text-muted">{p.d}</p>
                    </div>
                  </li>
                );
              })}
            </ol>
          </div>
        </section>

        {/* ================= CARTA DO DIA (assinatura) ================= */}
        <CartaDoDia lang={lang} />

        {/* ================= ÚLTIMOS ARTIGOS (cada idioma mostra os seus) ================= */}
        {lang === "es" ? <UltimosArtigos artigos={artigosEs} lang="es" /> : <UltimosArtigos artigos={artigos} />}

        {/* ================= AVALIAÇÕES ================= */}
        {reviews.length > 0 && (
          <section id="avaliacoes">
            <div className="max-w-6xl mx-auto px-4 sm:px-8 py-16 sm:py-24 flex flex-col gap-12">
              {sectionHead(t.avalEyebrow, t.avalTitulo)}
              <div className="grid md:grid-cols-3 gap-4 sm:gap-6">
                {reviews.map((r, i) => (
                  <figure key={i} className="flex flex-col gap-6 rounded-2xl bg-card border border-line p-6 sm:p-8">
                    <div className="flex gap-1 text-amber-dark" aria-label={`${r.nota}/5`}>
                      {Array.from({ length: 5 }).map((_, s) => (
                        <StarIcon key={s} className={`w-4 h-4 ${s < r.nota ? "" : "opacity-25"}`} />
                      ))}
                    </div>
                    <blockquote className="text-base leading-relaxed text-ink">“{r.texto}”</blockquote>
                    <figcaption className="mt-auto flex flex-col gap-1 pt-6 border-t border-line">
                      <span className="text-sm font-bold text-ink">{r.autor}</span>
                      <span className="text-xs text-muted">
                        {t.sobreLivro} {r.livro}
                      </span>
                    </figcaption>
                  </figure>
                ))}
              </div>
            </div>
          </section>
        )}

        {/* ================= COMBO ================= */}
        <section id="combo" className="px-4 sm:px-8">
          <div className="max-w-6xl mx-auto rounded-3xl bg-violet-soft overflow-hidden grid lg:grid-cols-12 gap-12 p-8 sm:p-12 lg:p-16 items-center">
            <div className="lg:col-span-7 flex flex-col gap-8">
              {sectionHead(t.melhorCustoBeneficio, t.comboHeadline, t.comboDesc)}
              <ul className="flex flex-col gap-3">
                {(combo.comboGrants || [])
                  .map((id) => findProductById(id))
                  .filter((b): b is EbookItem => !!b)
                  .map((b) => (
                    <li key={b.id} className="flex items-center gap-3 text-sm text-ink">
                      <span className="w-6 h-6 rounded-full bg-violet/10 text-violet inline-flex items-center justify-center shrink-0">
                        <CheckIcon className="w-3 h-3" />
                      </span>
                      {b.titulo}
                    </li>
                  ))}
              </ul>
              <div className="flex flex-col sm:flex-row sm:items-center gap-6">
                <div className="flex flex-col gap-2">
                  <span className="text-sm text-muted line-through">
                    {t.de} {formatPrice(combo.precoAntigoCents, combo.currency)}
                  </span>
                  <span className="font-display font-extrabold text-4xl text-ink">
                    {formatPrice(combo.precoCents, combo.currency)}
                  </span>
                  <span className="text-xs font-bold text-violet">
                    {t.economize(formatPrice(combo.precoAntigoCents - combo.precoCents, combo.currency))} · {getDiscountPercent(combo)}% off
                  </span>
                </div>
                <div className="flex flex-col sm:flex-row gap-3 sm:ml-auto lg:ml-0">
                  <button
                    type="button"
                    disabled={loadingCheckout}
                    onClick={() => startStripeCheckout([combo.id])}
                    className="inline-flex items-center justify-center gap-2 h-12 px-8 rounded-full bg-amber text-ink font-bold text-sm hover:bg-amber-dark disabled:opacity-60 transition-colors"
                  >
                    {loadingCheckout ? t.abrindoPagamento : t.queroComboCurto}
                    {!loadingCheckout && <ArrowIcon />}
                  </button>
                  <Link
                    href={`/produto/${combo.id}`}
                    className="inline-flex items-center justify-center h-12 px-8 rounded-full border border-ink/20 text-ink font-semibold text-sm hover:border-ink transition-colors"
                  >
                    {t.verDetalhes}
                  </Link>
                </div>
              </div>
            </div>
            <div className="lg:col-span-5 relative h-[260px] sm:h-[320px]">
              {(combo.comboGrants || [])
                .map((id) => findProductById(id))
                .filter((b): b is EbookItem => !!b)
                .slice(0, 3)
                .map((b, i, arr) => {
                  const pos = arr.length === 1 ? 0 : i - (arr.length - 1) / 2;
                  return (
                    <div
                      key={b.id}
                      className="absolute left-1/2 top-1/2"
                      style={{
                        transform: `translate(calc(-50% + ${pos * 96}px), -50%) rotate(${pos * 8}deg)`,
                        zIndex: 10 - Math.abs(Math.round(pos * 2)),
                      }}
                    >
                      <BookCover book={b} sizeClass="w-[128px] h-[192px] sm:w-[160px] sm:h-[240px]" />
                    </div>
                  );
                })}
            </div>
          </div>
        </section>

        {/* ================= DÚVIDAS ================= */}
        <section id="duvidas">
          <div className="max-w-6xl mx-auto px-4 sm:px-8 py-16 sm:py-24 grid lg:grid-cols-12 gap-12">
            <div className="lg:col-span-4">{sectionHead(t.duvidasEyebrow, t.perguntasFrequentes)}</div>
            <dl className="lg:col-span-8 grid sm:grid-cols-2 gap-4 sm:gap-6">
              {t.faq.map((item, idx) => (
                <div key={idx} className="flex flex-col gap-3 rounded-2xl bg-card border border-line p-6">
                  <dt className="font-display font-bold text-base text-ink leading-snug">{item.q}</dt>
                  <dd className="text-sm leading-relaxed text-muted">{item.a}</dd>
                </div>
              ))}
            </dl>
          </div>
        </section>

      </main>

      <SiteFooter lang={lang} />

      <CartDrawer
        open={cartOpen}
        onClose={() => setCartOpen(false)}
        items={cartItems}
        onAdd={(id) => toggleCart(id)}
        onRemove={(id) => toggleCart(id)}
        onCheckout={(oferta) => startStripeCheckout(cartItems.map((x) => x.id), oferta)}
        loadingCheckout={loadingCheckout}
        lang={lang}
      />

      {toast && (
        <div role="status" className="fixed bottom-6 left-1/2 -translate-x-1/2 z-50 px-6 h-12 inline-flex items-center rounded-full bg-ink text-white text-sm font-medium shadow-soft">
          {toast}
        </div>
      )}
    </div>
  );
}
