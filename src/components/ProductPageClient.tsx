"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  EbookItem,
  PreviewPage,
  ProductReview,
  findProductById,
  formatPrice,
  getDiscountPercent,
} from "@/data/catalog";
import { Lang, setSiteLang, UI_TEXT, useLang } from "@/lib/i18n";
import { trackAddToCart, trackInitiateCheckout, trackViewContent } from "@/lib/metaPixel";
import { AMOSTRAS, paginasDaAmostra } from "@/data/amostras";
import BookCover from "@/components/BookCover";
import CartDrawer from "@/components/CartDrawer";
import SiteHeader from "@/components/SiteHeader";
import SiteFooter from "@/components/SiteFooter";
import {
  BagIcon,
  CheckIcon,
  CloseIcon,
  DownloadIcon,
  LockIcon,
  ShieldIcon,
  StarIcon,
  CategoryIcon,
} from "@/components/Icons";

function Stars({ count = 5, size = "w-4 h-4" }: { count?: number; size?: string }) {
  return (
    <span className="inline-flex items-center gap-1 text-amber-dark" aria-label={`${count} / 5`}>
      {Array.from({ length: 5 }).map((_, i) => (
        <StarIcon key={i} className={`${size} ${i < count ? "" : "opacity-25"}`} />
      ))}
    </span>
  );
}

const clean = (s: string) => s.replace(/^[✦✓]\s*/, "").replace(/\s*[→↓↗]$/, "");

export default function ProductPageClient({
  book,
  relatedBooks,
}: {
  book: EbookItem;
  relatedBooks: EbookItem[];
}) {
  const router = useRouter();
  const [storedLang, setStoredLang] = useLang();
  const activeLang: Lang = book.lang;
  const t = UI_TEXT[activeLang];

  // Alinha o idioma do site ao idioma do produto quando acessado por link direto
  useEffect(() => {
    if (storedLang !== book.lang) {
      setSiteLang(book.lang);
    }
  }, [book.lang, storedLang]);

  // Dispara ViewContent no Meta Pixel ao abrir a página do produto
  useEffect(() => {
    trackViewContent(book);
  }, [book]);

  function handleLanguageSwitch(next: Lang) {
    setStoredLang(next);
    if (next !== book.lang) {
      router.push("/");
    }
  }

  const [cartIds, setCartIds] = useState<string[]>([]);
  const [cartOpen, setCartOpen] = useState(false);
  const [loadingCheckout, setLoadingCheckout] = useState(false);
  const [lightboxIdx, setLightboxIdx] = useState<number | null>(null);
  const [toast, setToast] = useState<string | null>(null);

  // Avaliações de clientes que compraram (feitas em Minha conta), vindas do banco
  const [avaliacoesClientes, setAvaliacoesClientes] = useState<ProductReview[]>([]);
  useEffect(() => {
    let ativo = true;
    fetch(`/api/avaliacoes/${encodeURIComponent(book.id)}`)
      .then((r) => (r.ok ? r.json() : { avaliacoes: [] }))
      .then((d: { avaliacoes?: { autor: string; nota: number; comentario: string; data: string }[] }) => {
        if (!ativo) return;
        const es = book.lang === "es";
        setAvaliacoesClientes(
          (d.avaliacoes || []).map((a) => ({
            autor: a.autor || (es ? "Lector verificado" : "Leitor verificado"),
            nota: a.nota,
            data: new Date(a.data).toLocaleDateString(es ? "es-ES" : "pt-BR", {
              day: "2-digit",
              month: "2-digit",
              year: "numeric",
              timeZone: "America/Sao_Paulo",
            }),
            texto: a.comentario,
            verificado: true,
          }))
        );
      })
      .catch(() => {});
    return () => {
      ativo = false;
    };
  }, [book.id, book.lang]);

  // v51: amostra de 10% (páginas reais do PDF). Sem amostra, usa as prévias com imagem.
  const amostra = AMOSTRAS[book.id];
  const comImagem = book.previewPages.filter((pg) => pg.image);
  const paginas: PreviewPage[] = amostra
    ? paginasDaAmostra(book.id).map((src, i) => ({
        title: t.paginaN(i + 1),
        subtitle: "",
        image: src,
      }))
    : comImagem.length > 0
      ? comImagem
      : book.previewPages;

  const amostraRef = useRef<HTMLDivElement>(null);
  function rolarAmostra(dir: number) {
    const el = amostraRef.current;
    if (!el) return;
    const item = el.firstElementChild as HTMLElement | null;
    const passo = item ? item.offsetWidth + 16 : el.clientWidth;
    el.scrollBy({ left: dir * passo, behavior: "smooth" });
  }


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

  useEffect(() => {
    if (lightboxIdx === null) return;
    function onKey(e: KeyboardEvent) {
      if (e.key === "Escape") setLightboxIdx(null);
      if (e.key === "ArrowRight") {
        setLightboxIdx((i) =>
          i === null ? null : (i + 1) % paginas.length
        );
      }
      if (e.key === "ArrowLeft") {
        setLightboxIdx((i) =>
          i === null
            ? null
            : (i - 1 + paginas.length) % paginas.length
        );
      }
    }
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [lightboxIdx, paginas.length]);

  function notify(msg: string) {
    setToast(msg);
    setTimeout(() => setToast(null), 3200);
  }

  function toggleCart(id: string, openDrawerOnAdd = false) {
    setCartIds((prev) => {
      if (prev.includes(id)) {
        notify(t.removidoSacola);
        return prev.filter((x) => x !== id);
      }
      const prod = findProductById(id);
      if (prod) trackAddToCart(prod);
      notify(t.adicionadoSacola);
      if (openDrawerOnAdd) setCartOpen(true);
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

  const cartItems = cartIds
    .map((id) => findProductById(id))
    .filter((x): x is EbookItem => x !== undefined && x.lang === activeLang);
  const inCart = cartIds.includes(book.id);
  const discount = getDiscountPercent(book);
  // As avaliações de clientes aparecem primeiro, depois as que já estavam na página
  const todasAvaliacoes = [...avaliacoesClientes, ...book.avaliacoes];
  const hasReviews = todasAvaliacoes.length > 0;
  const mediaNumero =
    todasAvaliacoes.length > 0
      ? todasAvaliacoes.reduce((acc, r) => acc + r.nota, 0) / todasAvaliacoes.length
      : 5;
  const avgRating = mediaNumero.toFixed(1);
  const avgRatingTexto = activeLang === "es" ? avgRating : avgRating.replace(".", ",");
  const estrelasMedia = Math.round(mediaNumero);

  const activeLightboxPage =
    lightboxIdx !== null ? paginas[lightboxIdx] : null;

  return (
    <div className="min-h-screen flex flex-col bg-paper pb-24 md:pb-0">
      <SiteHeader
        lang={activeLang}
        onLangChange={handleLanguageSwitch}
        cartCount={cartItems.length}
        onCartOpen={() => setCartOpen(true)}
        nav={[
          { href: "/#colecao", label: t.navColecao },
          { href: "#paginas", label: t.navPaginas },
          { href: "#descricao", label: t.navDescricao },
          ...(hasReviews ? [{ href: "#avaliacoes", label: t.navAvaliacoes }] : []),
        ]}
      />

      <main className="flex-1">
        {/* ================= PRODUTO ================= */}
        <section className="border-b border-line">
          <div className="max-w-6xl mx-auto px-4 sm:px-8 pt-8 pb-16 sm:pb-24 flex flex-col gap-8">
            <nav className="flex flex-wrap items-center gap-2 text-sm text-muted" aria-label="breadcrumb">
              <Link href="/" className="hover:text-ink transition-colors">{t.inicio}</Link>
              <span aria-hidden="true">/</span>
              <Link href="/#colecao" className="hover:text-ink transition-colors">
                {t.catLabels[book.categoria] || book.categoria}
              </Link>
              <span aria-hidden="true">/</span>
              <span className="text-ink truncate max-w-[60vw]">{book.titulo}</span>
            </nav>

            <div className="grid grid-cols-1 md:grid-cols-12 gap-12 lg:gap-16 items-start">
              <div className="md:col-span-5 flex flex-col items-center gap-6">
                <div className="cover-stage relative w-full rounded-3xl flex items-center justify-center py-12 sm:py-16 overflow-hidden">
                  <div className="orbit w-[280px] h-[280px] sm:w-[340px] sm:h-[340px] left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2" />
                  <span className="absolute top-4 left-4 inline-flex items-center h-8 px-4 rounded-full bg-amber text-ink text-xs font-bold">
                    {book.badge}
                  </span>
                  <BookCover book={book} sizeClass="w-48 sm:w-60 md:w-64 aspect-[1/1.414]" eager />
                </div>
                {paginas.length > 0 && (
                  <a
                    href="#paginas"
                    className="inline-flex items-center gap-2 h-10 px-6 rounded-full border border-ink/15 text-sm font-semibold text-ink hover:border-ink transition-colors"
                  >
                    {clean(t.espiarPaginasBtn(paginas.length))}
                  </a>
                )}
              </div>

              <div className="md:col-span-7 flex flex-col gap-8">
                <div className="flex flex-col gap-4">
                  <span className="inline-flex items-center gap-2 text-xs font-bold tracking-[0.12em] uppercase text-violet">
                    <CategoryIcon cat={book.categoria} className="w-4 h-4" />
                    {t.catLabels[book.categoria] || book.categoria}
                  </span>
                  <div className="flex flex-col gap-2">
                    <h1 className="font-display font-extrabold text-3xl sm:text-4xl lg:text-5xl leading-[1.1] text-ink">
                      {book.titulo}
                    </h1>
                    <p className="text-lg sm:text-xl text-muted leading-snug">{book.subtitulo}</p>
                  </div>
                  {hasReviews && (
                  <a href="#avaliacoes" className="inline-flex items-center gap-2 self-start text-sm text-muted hover:text-ink transition-colors">
                    <Stars count={estrelasMedia} />
                    <span className="font-bold text-ink">{avgRatingTexto}</span>
                    <span>
                      ({todasAvaliacoes.length}{" "}
                      {todasAvaliacoes.length === 1 ? t.avaliacaoSingular : t.avaliacaoPlural})
                    </span>
                  </a>
                  )}
                </div>

                <p className="text-base leading-relaxed text-ink/80 max-w-2xl">{book.resumo}</p>

                <div className="flex flex-col gap-6 rounded-3xl bg-card border border-line p-6 sm:p-8">
                  <div className="flex flex-col gap-2">
                    <div className="flex flex-wrap items-baseline gap-3">
                      <span className="font-display font-extrabold text-4xl sm:text-5xl text-ink">
                        {formatPrice(book.precoCents, book.currency)}
                      </span>
                      <span className="text-base text-muted line-through">
                        {formatPrice(book.precoAntigoCents, book.currency)}
                      </span>
                      {discount > 0 && (
                        <span className="inline-flex items-center h-6 px-3 rounded-full bg-violet-soft text-violet text-xs font-bold">
                          {discount}% OFF
                        </span>
                      )}
                    </div>
                    <p className="text-sm text-muted">{t.pagamentoUnicoInfo(book.paginas)}</p>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <button
                      type="button"
                      disabled={loadingCheckout}
                      onClick={() => startStripeCheckout([book.id])}
                      className="w-full h-12 px-6 rounded-full bg-ink hover:bg-ink-soft disabled:opacity-60 text-white font-bold text-sm transition-colors"
                    >
                      {loadingCheckout ? t.abrindoPagamento : t.comprarAgora}
                    </button>
                    {inCart ? (
                      <button
                        type="button"
                        onClick={() => setCartOpen(true)}
                        className="w-full h-12 px-6 rounded-full bg-amber text-ink font-semibold text-sm inline-flex items-center justify-center gap-2"
                      >
                        <CheckIcon />
                        {clean(t.verSacola)}
                      </button>
                    ) : (
                      <button
                        type="button"
                        onClick={() => toggleCart(book.id, true)}
                        className="w-full h-12 px-6 rounded-full border-2 border-ink/15 hover:border-ink text-ink font-semibold text-sm inline-flex items-center justify-center gap-2 transition-colors"
                      >
                        <BagIcon />
                        {t.addSacolaLong.replace(/^\+\s*/, "")}
                      </button>
                    )}
                  </div>

                  <ul className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-6 border-t border-line text-sm text-ink">
                    <li className="flex items-start gap-3"><DownloadIcon className="w-5 h-5 text-violet shrink-0" />{clean(t.selo1)}</li>
                    <li className="flex items-start gap-3"><LockIcon className="w-5 h-5 text-violet shrink-0" />{clean(t.selo2)}</li>
                    <li className="flex items-start gap-3"><ShieldIcon className="w-5 h-5 text-violet shrink-0" />{clean(t.selo3)}</li>
                  </ul>
                  <ul aria-label={activeLang === "es" ? "Tarjetas aceptadas" : "Cartões aceitos"} className="flex flex-wrap items-center gap-2">
                    {["Visa", "Mastercard", "Amex", "Elo"].map((b) => (
                      <li key={b} className="inline-flex items-center h-7 px-3 rounded-md border border-line bg-paper text-[11px] font-bold tracking-wide text-ink/70">
                        {b}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ================= PÁGINAS ================= */}
        {paginas.length > 0 && (
          <section id="paginas" className="bg-parch/60 border-b border-line">
            <div className="max-w-6xl mx-auto px-4 sm:px-8 py-16 sm:py-24 flex flex-col gap-12">
              <div className="flex flex-wrap items-end justify-between gap-4">
                <div className="flex flex-col gap-4">
                  <span className="text-xs font-bold tracking-[0.16em] uppercase text-violet">{t.amostraConteudo}</span>
                  <h2 className="font-display font-bold text-3xl sm:text-4xl leading-tight text-ink">
                    {amostra ? t.amostraTitulo : t.espiePorDentro}
                  </h2>
                  {amostra && (
                    <p className="text-base text-muted">{t.amostraSub(amostra.paginas, amostra.total)}</p>
                  )}
                </div>
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => rolarAmostra(-1)}
                    aria-label={t.anterior}
                    className="w-11 h-11 rounded-full bg-card border border-line text-ink inline-flex items-center justify-center hover:border-ink transition-colors"
                  >
                    ‹
                  </button>
                  <button
                    type="button"
                    onClick={() => rolarAmostra(1)}
                    aria-label={t.proxima}
                    className="w-11 h-11 rounded-full bg-card border border-line text-ink inline-flex items-center justify-center hover:border-ink transition-colors"
                  >
                    ›
                  </button>
                </div>
              </div>

              <div
                ref={amostraRef}
                className="flex gap-4 sm:gap-6 overflow-x-auto snap-x snap-mandatory no-scrollbar -mx-4 px-4 sm:mx-0 sm:px-0 scroll-px-4 sm:scroll-px-0"
              >
                {paginas.map((page, idx) => (
                  <button
                    key={idx}
                    type="button"
                    onClick={() => setLightboxIdx(idx)}
                    className="group snap-start shrink-0 basis-full sm:basis-[calc((100%-24px)/2)] lg:basis-[calc((100%-72px)/4)] text-left flex flex-col gap-3 rounded-2xl bg-card border border-line hover:border-ink/30 p-2 sm:p-3 transition-colors"
                  >
                    <div className="w-full aspect-[1/1.414] rounded-lg sm:rounded overflow-hidden bg-paper border border-line relative">
                      {page.image ? (
                        <img
                          src={page.image}
                          alt={`${book.titulo} — ${page.title}`}
                          loading={idx < 2 ? "eager" : "lazy"}
                          className="w-full h-full object-cover object-top group-hover:scale-[1.02] transition-transform duration-300"
                        />
                      ) : (
                        <div className="w-full h-full p-4 flex flex-col gap-4">
                          <h3 className="font-display font-bold text-base text-ink leading-snug">{page.title}</h3>
                          {page.sampleLines && (
                            <ul className="flex flex-col gap-2 text-sm text-ink/80">
                              {page.sampleLines.map((line, i) => (
                                <li key={i} className="leading-snug">• {line}</li>
                              ))}
                            </ul>
                          )}
                        </div>
                      )}
                    </div>
                    <div className="flex items-baseline justify-between gap-2 px-2 pb-1">
                      <span className="font-display font-bold text-sm sm:text-base text-ink leading-snug">{page.title}</span>
                      <span className="shrink-0 text-xs text-muted">{idx + 1} / {paginas.length}</span>
                    </div>
                  </button>
                ))}
              </div>
              <p className="text-sm text-muted">{t.cliqueAmpliar}</p>
            </div>
          </section>
        )}

        {/* ================= DESCRIÇÃO ================= */}
        <section id="descricao" className="border-b border-line">
          <div className="max-w-6xl mx-auto px-4 sm:px-8 py-16 sm:py-24 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
            <div className="lg:col-span-8 flex flex-col gap-12">
              <div className="flex flex-col gap-6">
                <div className="flex flex-col gap-4">
                  <span className="text-xs font-bold tracking-[0.16em] uppercase text-violet">{t.sobreEbook}</span>
                  <h2 className="font-display font-bold text-3xl sm:text-4xl leading-tight text-ink">{t.descricaoCompleta}</h2>
                </div>
                <div className="flex flex-col gap-4 text-base leading-relaxed text-ink/80">
                  {book.descricaoCompleta.map((par, i) => (
                    <p key={i}>{par}</p>
                  ))}
                </div>
              </div>

              <div className="flex flex-col gap-6">
                <h3 className="font-display font-bold text-2xl text-ink">{t.oQueVaiEncontrar}</h3>
                <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {book.topicos.map((topico, i) => (
                    <li key={i} className="flex items-start gap-3 p-4 rounded-2xl bg-card border border-line text-sm text-ink leading-snug">
                      <span className="w-6 h-6 rounded-full bg-violet-soft text-violet inline-flex items-center justify-center shrink-0">
                        <CheckIcon className="w-3 h-3" />
                      </span>
                      <span className="pt-0.5">{topico}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <aside className="lg:col-span-4 lg:sticky lg:top-28">
              <div className="flex flex-col gap-6 rounded-3xl bg-card border border-line p-6 sm:p-8">
                <h3 className="font-display font-bold text-xl text-ink">{t.fichaTecnica}</h3>
                <dl className="flex flex-col text-sm">
                  {[
                    [t.ftFormato, book.fichaTecnica.formato],
                    [t.ftIdioma, book.fichaTecnica.idioma],
                    [t.ftAcesso, book.fichaTecnica.acesso],
                    [t.ftOndeLer, book.fichaTecnica.dispositivos],
                  ].map(([k, v], i, arr) => (
                    <div key={k} className={`flex justify-between gap-4 py-3 ${i < arr.length - 1 ? "border-b border-line" : ""}`}>
                      <dt className="text-muted">{k}</dt>
                      <dd className="font-semibold text-ink text-right">{v}</dd>
                    </div>
                  ))}
                </dl>
              </div>
            </aside>
          </div>
        </section>

        {/* ================= AVALIAÇÕES ================= */}
        {hasReviews && (
        <section id="avaliacoes" className="bg-card border-b border-line">
          <div className="max-w-6xl mx-auto px-4 sm:px-8 py-16 sm:py-24 flex flex-col gap-12">
            <div className="flex flex-wrap items-end justify-between gap-6">
              <div className="flex flex-col gap-4">
                <span className="text-xs font-bold tracking-[0.16em] uppercase text-violet">{t.quemJaLeu}</span>
                <h2 className="font-display font-bold text-3xl sm:text-4xl leading-tight text-ink">{t.avaliacoesLeitores}</h2>
              </div>
              <div className="flex items-center gap-3 h-12 px-6 rounded-full bg-paper border border-line">
                <Stars count={estrelasMedia} />
                <span className="font-display font-bold text-lg text-ink">{avgRatingTexto} / {activeLang === "es" ? "5.0" : "5,0"}</span>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
              {todasAvaliacoes.map((rev, idx) => (
                <article key={idx} className="flex flex-col gap-6 rounded-2xl bg-paper border border-line p-6 sm:p-8">
                  <div className="flex items-center justify-between gap-2">
                    <Stars count={rev.nota} />
                    {rev.verificado && (
                      <span className="inline-flex items-center gap-1 h-6 px-3 rounded-full bg-violet-soft text-violet text-xs font-bold">
                        {t.compraVerificada}
                      </span>
                    )}
                  </div>
                  {rev.texto && <p className="text-base leading-relaxed text-ink">“{rev.texto}”</p>}
                  <div className="mt-auto pt-6 border-t border-line flex items-end justify-between gap-2">
                    <div className="flex flex-col gap-1">
                      <span className="text-sm font-bold text-ink">{rev.autor}</span>
                      {rev.perfil && <span className="text-xs text-muted">{rev.perfil}</span>}
                    </div>
                    <span className="text-xs text-muted">{rev.data}</span>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>
        )}

        {/* ================= RELACIONADOS ================= */}
        {relatedBooks.length > 0 && (
          <section>
            <div className="max-w-6xl mx-auto px-4 sm:px-8 py-16 sm:py-24 flex flex-col gap-12">
              <div className="flex flex-wrap items-end justify-between gap-4">
                <div className="flex flex-col gap-4">
                  <span className="text-xs font-bold tracking-[0.16em] uppercase text-violet">{t.completeBiblioteca}</span>
                  <h2 className="font-display font-bold text-3xl sm:text-4xl leading-tight text-ink">{t.ebooksRelacionados}</h2>
                </div>
                <Link href="/#colecao" className="text-sm font-semibold text-ink underline underline-offset-4 hover:text-violet transition-colors">
                  {clean(t.verCatalogoCompleto)}
                </Link>
              </div>

              <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-6">
                {relatedBooks.map((rel) => {
                  const relInCart = cartIds.includes(rel.id);
                  return (
                    <article key={rel.id} className="group flex flex-col rounded-2xl bg-card border border-line overflow-hidden hover:shadow-soft transition-shadow">
                      <Link href={`/produto/${rel.id}`} className="cover-stage relative flex items-start justify-center aspect-[4/5] overflow-hidden px-4 pt-12 sm:pt-16">
                        <span className="absolute top-3 left-3 sm:top-4 sm:left-4 z-10 inline-flex items-center h-6 px-3 rounded bg-amber text-ink text-xs font-bold">
                          {rel.badge}
                        </span>
                        <BookCover book={rel} sizeClass="w-[84%] aspect-[2/3] shrink-0" />
                      </Link>
                      <div className="flex flex-col gap-4 p-4 sm:p-6 flex-1">
                        <div className="flex flex-col gap-2">
                          <span className="inline-flex items-center gap-2 text-xs font-bold tracking-[0.08em] uppercase text-violet">
                            <CategoryIcon cat={rel.categoria} className="w-4 h-4" />
                            {t.catLabels[rel.categoria] || rel.categoria}
                          </span>
                          <Link href={`/produto/${rel.id}`} className="font-display font-bold text-base sm:text-lg leading-snug text-ink hover:text-violet transition-colors">
                            {rel.titulo}
                          </Link>
                          <p className="text-xs sm:text-sm leading-relaxed text-muted line-clamp-2">{rel.subtitulo}</p>
                        </div>
                        <div className="mt-auto flex flex-col gap-4">
                          <div className="flex items-baseline flex-wrap gap-x-2">
                            <span className="font-display font-bold text-xl text-ink">{formatPrice(rel.precoCents, rel.currency)}</span>
                            <span className="text-sm text-muted line-through">{formatPrice(rel.precoAntigoCents, rel.currency)}</span>
                          </div>
                          <div className="flex items-center gap-2">
                            <Link
                              href={`/produto/${rel.id}`}
                              className="flex-1 h-11 rounded bg-ink text-white text-sm font-semibold inline-flex items-center justify-center hover:bg-ink-soft transition-colors"
                            >
                              {t.verDetalhes}
                            </Link>
                            <button
                              type="button"
                              onClick={() => toggleCart(rel.id)}
                              aria-label={relInCart ? t.removerSacolaAria : t.addSacolaAria}
                              aria-pressed={relInCart}
                              className={`shrink-0 w-11 h-11 rounded border inline-flex items-center justify-center transition-colors ${
                                relInCart ? "bg-amber border-amber text-ink" : "border-line text-ink hover:border-ink"
                              }`}
                            >
                              {relInCart ? <CheckIcon className="w-5 h-5" /> : <BagIcon />}
                            </button>
                          </div>
                        </div>
                      </div>
                    </article>
                  );
                })}
              </div>
            </div>
          </section>
        )}
      </main>

      <SiteFooter lang={activeLang} homeHref="/" />

      {/* BARRA FIXA NO CELULAR */}
      <div className="md:hidden fixed bottom-0 inset-x-0 z-30 bg-card/95 backdrop-blur-md border-t border-line px-4 py-3 flex items-center justify-between gap-3">
        <div className="flex flex-col">
          <span className="text-xs text-muted line-through leading-none">
            {formatPrice(book.precoAntigoCents, book.currency)}
          </span>
          <span className="font-display font-extrabold text-xl text-ink leading-tight">
            {formatPrice(book.precoCents, book.currency)}
          </span>
        </div>
        <div className="flex items-center gap-2 flex-1 justify-end">
          <button
            type="button"
            onClick={() => (inCart ? setCartOpen(true) : toggleCart(book.id, true))}
            aria-label={inCart ? t.sacola : t.addSacolaAria}
            className={`shrink-0 w-12 h-12 rounded-full border inline-flex items-center justify-center ${
              inCart ? "bg-amber border-amber text-ink" : "border-ink/20 text-ink"
            }`}
          >
            {inCart ? <CheckIcon className="w-5 h-5" /> : <BagIcon />}
          </button>
          <button
            type="button"
            disabled={loadingCheckout}
            onClick={() => startStripeCheckout([book.id])}
            className="h-12 px-6 rounded-full bg-ink text-white text-sm font-bold disabled:opacity-60"
          >
            {loadingCheckout ? t.abrindoPagamento : t.comprarAgoraShort}
          </button>
        </div>
      </div>

      {/* LIGHTBOX */}
      {activeLightboxPage && lightboxIdx !== null && (
        <div
          onClick={() => setLightboxIdx(null)}
          className="fixed inset-0 z-50 bg-ink-deep/90 flex items-center justify-center p-4"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative max-w-2xl w-full bg-paper rounded-3xl p-4 sm:p-6 max-h-[92vh] flex flex-col gap-4"
          >
            <div className="flex items-center justify-between gap-4">
              <h3 className="font-display font-bold text-lg sm:text-xl text-ink leading-tight">
                {activeLightboxPage.title}
              </h3>
              <button
                type="button"
                onClick={() => setLightboxIdx(null)}
                aria-label="Fechar"
                className="shrink-0 w-10 h-10 rounded-full bg-card border border-line text-ink inline-flex items-center justify-center"
              >
                <CloseIcon />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto flex justify-center bg-card rounded-2xl border border-line p-3">
              {activeLightboxPage.image ? (
                <img
                  src={activeLightboxPage.image}
                  alt={activeLightboxPage.title}
                  className="max-h-[65vh] w-auto object-contain rounded"
                />
              ) : (
                <div className="max-w-md w-full py-6 px-4 text-left flex flex-col gap-4">
                  <p className="text-sm text-muted">{activeLightboxPage.subtitle}</p>
                  {activeLightboxPage.sampleLines && (
                    <ul className="flex flex-col gap-3 text-sm text-ink">
                      {activeLightboxPage.sampleLines.map((line, i) => (
                        <li key={i} className="flex items-start gap-2">
                          <CheckIcon className="w-4 h-4 text-violet shrink-0 mt-0.5" />
                          <span>{line}</span>
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
              )}
            </div>

            <div className="flex items-center justify-between gap-2">
              <button
                type="button"
                onClick={() => setLightboxIdx((lightboxIdx - 1 + paginas.length) % paginas.length)}
                className="h-11 px-4 rounded-full bg-card border border-line text-sm font-semibold text-ink"
              >
                {t.anterior}
              </button>
              <button
                type="button"
                disabled={loadingCheckout}
                onClick={() => startStripeCheckout([book.id])}
                className="h-11 px-4 sm:px-6 rounded-full bg-ink text-white text-xs sm:text-sm font-bold"
              >
                {t.comprarCompleto(formatPrice(book.precoCents, book.currency))}
              </button>
              <button
                type="button"
                onClick={() => setLightboxIdx((lightboxIdx + 1) % paginas.length)}
                className="h-11 px-4 rounded-full bg-card border border-line text-sm font-semibold text-ink"
              >
                {t.proxima}
              </button>
            </div>
          </div>
        </div>
      )}

      <CartDrawer
        open={cartOpen}
        onClose={() => setCartOpen(false)}
        items={cartItems}
        onAdd={(id) => toggleCart(id)}
        onRemove={(id) => toggleCart(id)}
        onCheckout={(oferta) => startStripeCheckout(cartItems.map((x) => x.id), oferta)}
        loadingCheckout={loadingCheckout}
        lang={activeLang}
      />

      {toast && (
        <div role="status" className="fixed bottom-24 md:bottom-6 left-1/2 -translate-x-1/2 z-50 px-6 h-12 inline-flex items-center rounded-full bg-ink text-white text-sm font-medium shadow-soft">
          {toast}
        </div>
      )}
    </div>
  );
}
