"use client";

import { dadosAnunciosCheckout } from "@/lib/pinterestTag";
import Link from "next/link";
import { useEffect, useMemo, useRef, useState } from "react";
import { useSearchParams } from "next/navigation";
import { findProductById, formatPrice, type EbookItem } from "@/data/catalog";
import { ofertaPara, precoOferta } from "@/lib/ofertaPedido";

// Página de pagamento da loja (v42): o formulário oficial da Stripe aparece dentro
// desta página (checkout embutido), cercado pelo banner, pelo resumo do pedido e pelos selos.
// Os dados do cartão vão direto para a Stripe, num quadro seguro dela.

type EmbeddedCheckout = { mount: (el: HTMLElement) => void; destroy: () => void };
type StripeJs = {
  initEmbeddedCheckout?: (o: { fetchClientSecret: () => Promise<string> }) => Promise<EmbeddedCheckout>;
  createEmbeddedCheckoutPage?: (o: { fetchClientSecret: () => Promise<string> }) => Promise<EmbeddedCheckout>;
};
declare global {
  interface Window {
    Stripe?: (key: string) => StripeJs;
  }
}

const CHAVE_PUBLICA = process.env.NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY || "";

const TEXTO = {
  pt: {
    voltar: "← Voltar para a loja",
    eyebrow: "Pagamento seguro",
    titulo: "Seu caminho começa aqui",
    sub: "Pague com segurança e receba o PDF na hora.",
    ofertaEyebrow: "Leve também com desconto",
    ofertaBotao: "Sim, quero adicionar à minha compra",
    ofertaSoAqui: "Só nesta compra",
    pedido: "Seu pedido",
    total: "Total",
    pagamento: "Pagamento",
    carregando: "Carregando o pagamento seguro…",
    erro: "Não conseguimos abrir o pagamento agora.",
    tentar: "Tentar de novo",
    vazio: "Sua sacola está vazia.",
    verLoja: "Ver os e-books",
    selos: [
      { icone: "cadeado", titulo: "Compra segura pela Stripe", texto: "Os dados do cartão vão direto para a Stripe, criptografados." },
      { icone: "aviao", titulo: "PDF liberado na hora", texto: "Logo depois do pagamento, em Minha Conta e no seu e-mail." },
      { icone: "escudo", titulo: "Garantia de 7 dias", texto: "Se não gostar, devolvemos o valor integral." },
      { icone: "impressora", titulo: "Pronto para imprimir", texto: "Arquivo em PDF para ler na tela ou imprimir." },
    ],
  },
  es: {
    voltar: "← Volver a la tienda",
    eyebrow: "Pago seguro",
    titulo: "Tu camino empieza aquí",
    sub: "Paga con seguridad y recibe el PDF al instante.",
    ofertaEyebrow: "Llévate también con descuento",
    ofertaBotao: "Sí, quiero sumarlo a mi compra",
    ofertaSoAqui: "Solo en esta compra",
    pedido: "Tu pedido",
    total: "Total",
    pagamento: "Pago",
    carregando: "Cargando el pago seguro…",
    erro: "No pudimos abrir el pago ahora.",
    tentar: "Intentar de nuevo",
    vazio: "Tu bolsa está vacía.",
    verLoja: "Ver los e-books",
    selos: [
      { icone: "cadeado", titulo: "Compra segura con Stripe", texto: "Los datos de la tarjeta van directo a Stripe, cifrados." },
      { icone: "aviao", titulo: "PDF disponible al instante", texto: "Justo después del pago, en Mi Cuenta y en tu correo." },
      { icone: "escudo", titulo: "Garantía de 7 días", texto: "Si no te gusta, te devolvemos el importe total." },
      { icone: "impressora", titulo: "Listo para imprimir", texto: "Archivo PDF para leer en pantalla o imprimir." },
    ],
  },
};

function Icone({ nome }: { nome: string }) {
  const p = { width: 20, height: 20, viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: 1.8, strokeLinecap: "round" as const, strokeLinejoin: "round" as const, "aria-hidden": true };
  if (nome === "cadeado")
    return (<svg {...p}><rect x="4" y="11" width="16" height="10" rx="2" /><path d="M8 11V7a4 4 0 0 1 8 0v4" /></svg>);
  if (nome === "aviao")
    return (<svg {...p}><path d="M22 2 11 13" /><path d="M22 2 15 22l-4-9-9-4 20-7z" /></svg>);
  if (nome === "escudo")
    return (<svg {...p}><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" /><path d="m9 12 2 2 4-4" /></svg>);
  return (<svg {...p}><path d="M6 9V2h12v7" /><rect x="3" y="9" width="18" height="8" rx="2" /><path d="M6 14h12v8H6z" /></svg>);
}

function carregarStripeJs(): Promise<void> {
  if (typeof window === "undefined") return Promise.reject();
  if (window.Stripe) return Promise.resolve();
  return new Promise((resolve, reject) => {
    const existente = document.querySelector<HTMLScriptElement>('script[src="https://js.stripe.com/v3/"]');
    const s = existente || document.createElement("script");
    s.addEventListener("load", () => resolve());
    s.addEventListener("error", () => reject());
    if (!existente) {
      s.src = "https://js.stripe.com/v3/";
      s.async = true;
      document.head.appendChild(s);
    }
  });
}

export default function FinalizarCompra() {
  const params = useSearchParams();
  const ids = useMemo(
    () => Array.from(new Set((params.get("itens") || "").split(",").map((x) => x.trim()).filter(Boolean))),
    [params]
  );
  const produtos = useMemo(
    () => ids.map((id) => findProductById(id)).filter((p): p is EbookItem => p !== undefined),
    [ids]
  );
  // O idioma segue os produtos (cada e-book é de uma loja: português ou espanhol)
  const lang: "pt" | "es" = produtos[0]?.lang === "es" ? "es" : "pt";
  const t = TEXTO[lang];
  const moeda = produtos[0]?.currency || "brl";
  const itens = produtos.filter((p) => p.currency === moeda);
  const oferta = ofertaPara(itens);
  const [aceita, setAceita] = useState(() => Boolean(oferta) && params.get("oferta") === oferta!.id);
  const comOferta = aceita && oferta ? oferta : undefined;
  const total = itens.reduce((s, p) => s + p.precoCents, 0) + (comOferta ? precoOferta(comOferta) : 0);

  const caixa = useRef<HTMLDivElement>(null);
  const [estado, setEstado] = useState<"carregando" | "pronto" | "erro">("carregando");
  const [tentativa, setTentativa] = useState(0);

  useEffect(() => {
    if (itens.length === 0) return;
    let instancia: EmbeddedCheckout | null = null;
    let cancelado = false;
    const ofertaId = comOferta?.id;
    const anuncios = dadosAnunciosCheckout();
    const corpo = JSON.stringify({ itemIds: itens.map((p) => p.id), lang, oferta: ofertaId, anuncios });

    // Sem a chave pública na Vercel, a loja segue com o checkout na página da Stripe, como antes.
    async function paginaDaStripe() {
      const res = await fetch("/api/checkout", { method: "POST", headers: { "Content-Type": "application/json" }, body: corpo });
      const data = await res.json();
      if (!res.ok || !data.url) throw new Error(data.error || "erro");
      window.location.href = data.url;
    }

    async function iniciar() {
      setEstado("carregando");
      try {
        if (!CHAVE_PUBLICA) return await paginaDaStripe();
        try {
          await carregarStripeJs();
        } catch {
          return await paginaDaStripe();
        }
        const stripe = window.Stripe!(CHAVE_PUBLICA);
        const criar = stripe.createEmbeddedCheckoutPage || stripe.initEmbeddedCheckout;
        if (!criar) return await paginaDaStripe();
        // Pede a sessão antes de abrir o formulário: se a Stripe recusar o modo embutido,
        // a pessoa vai para a página de pagamento da Stripe em vez de ver um erro.
        let segredo: string;
        try {
          const res = await fetch("/api/checkout", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ itemIds: itens.map((p) => p.id), lang, oferta: ofertaId, modo: "embutido", anuncios }),
          });
          const data = await res.json();
          if (!res.ok || !data.clientSecret) throw new Error(data.error || "erro");
          segredo = data.clientSecret as string;
        } catch {
          return await paginaDaStripe();
        }
        if (cancelado) return;
        const fetchClientSecret = async () => segredo;
        const checkout = await criar.call(stripe, { fetchClientSecret });
        if (cancelado || !caixa.current) {
          checkout.destroy();
          return;
        }
        instancia = checkout;
        checkout.mount(caixa.current);
        setEstado("pronto");
      } catch {
        if (!cancelado) setEstado("erro");
      }
    }
    iniciar();
    return () => {
      cancelado = true;
      instancia?.destroy();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [ids.join(","), tentativa, comOferta?.id]);

  const voltar = lang === "es" ? "/?lang=es" : "/";

  return (
    <main className="min-h-screen flex flex-col bg-paper text-ink">
      <header className="bg-ink text-white py-4 px-4 sm:px-6 border-b border-white/10">
        <div className="max-w-6xl mx-auto flex items-center justify-between gap-4">
          <Link href={voltar} className="flex items-center shrink-0">
            <img src="/images/logo_white.png" alt="O Caminho das Cartas" className="h-7 sm:h-8 w-auto object-contain" />
          </Link>
          <Link href={voltar} className="text-xs sm:text-sm text-amber hover:underline">
            {t.voltar}
          </Link>
        </div>
      </header>

      <div className="max-w-6xl w-full mx-auto px-4 sm:px-6 py-8 sm:py-12 flex flex-col gap-8 flex-1">
        {/* Banner da marca */}
        <section className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-ink via-ink-soft to-violet text-white px-6 py-8 sm:px-12 sm:py-12">
          <svg aria-hidden className="absolute -right-8 -top-8 w-48 h-48 sm:w-64 sm:h-64 text-amber/20" viewBox="0 0 100 100" fill="currentColor">
            <path d="M50 0 L56 44 L100 50 L56 56 L50 100 L44 56 L0 50 L44 44 Z" />
          </svg>
          <svg aria-hidden className="absolute right-24 bottom-6 w-8 h-8 text-amber/40 hidden sm:block" viewBox="0 0 100 100" fill="currentColor">
            <path d="M50 0 L56 44 L100 50 L56 56 L50 100 L44 56 L0 50 L44 44 Z" />
          </svg>
          <div className="relative flex flex-col gap-3 max-w-2xl">
            <span className="inline-flex items-center gap-2 text-xs font-bold tracking-[0.2em] uppercase text-amber">
              <Icone nome="cadeado" /> {t.eyebrow}
            </span>
            <h1 className="font-display font-bold text-2xl sm:text-4xl leading-tight">{t.titulo}</h1>
            <p className="text-sm sm:text-base text-white/80 leading-relaxed">{t.sub}</p>
          </div>
        </section>

        {itens.length === 0 ? (
          <section className="bg-card rounded-2xl border border-line p-8 flex flex-col items-center gap-4 text-center">
            <p className="text-base text-ink/80">{t.vazio}</p>
            <Link href={voltar} className="rounded-full bg-amber text-ink font-bold px-6 py-3 text-sm hover:bg-amber-dark">
              {t.verLoja}
            </Link>
          </section>
        ) : (
          <div className="grid gap-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,560px)] lg:items-start">
            {/* Resumo do pedido */}
            <section className="bg-card rounded-2xl border border-line p-6 sm:p-8 flex flex-col gap-6 lg:order-1">
              <h2 className="font-display font-bold text-xl">{t.pedido}</h2>
              <ul className="flex flex-col gap-4">
                {itens.map((p) => (
                  <li key={p.id} className="flex items-center gap-4">
                    <img src={p.capa} alt="" className="w-14 h-20 sm:w-16 sm:h-24 object-cover rounded-md shadow-soft shrink-0" />
                    <div className="flex flex-col gap-1 min-w-0 flex-1">
                      <span className="font-semibold text-sm sm:text-base leading-snug">{p.titulo}</span>
                      {p.subtitulo && <span className="text-xs text-muted leading-snug line-clamp-2">{p.subtitulo}</span>}
                    </div>
                    <span className="font-bold text-sm sm:text-base whitespace-nowrap">{formatPrice(p.precoCents, p.currency)}</span>
                  </li>
                ))}
                {comOferta && (
                  <li className="flex items-center gap-4">
                    <img src={comOferta.capa} alt="" className="w-14 h-20 sm:w-16 sm:h-24 object-cover rounded-md shadow-soft shrink-0" />
                    <div className="flex flex-col gap-1 min-w-0 flex-1">
                      <span className="font-semibold text-sm sm:text-base leading-snug">{comOferta.titulo}</span>
                      <span className="text-xs font-bold text-violet">{t.ofertaSoAqui}</span>
                    </div>
                    <span className="flex flex-col items-end">
                      <span className="text-xs text-muted line-through">{formatPrice(comOferta.precoCents, comOferta.currency)}</span>
                      <span className="font-bold text-sm sm:text-base whitespace-nowrap">{formatPrice(precoOferta(comOferta), comOferta.currency)}</span>
                    </span>
                  </li>
                )}
              </ul>

              {/* Oferta com desconto (order bump) */}
              {oferta && (
                <div className="flex flex-col gap-4 rounded-2xl border-2 border-dashed border-amber bg-paper p-4 sm:p-6">
                  <span className="text-xs font-bold tracking-[0.16em] uppercase text-gold">{t.ofertaEyebrow}</span>
                  <div className="flex items-start gap-4">
                    <img src={oferta.capa} alt={oferta.titulo} className="w-16 h-[90px] object-cover rounded shadow-soft shrink-0" />
                    <div className="flex flex-col gap-1 min-w-0">
                      <span className="font-semibold text-ink leading-snug">{oferta.titulo}</span>
                      {oferta.subtitulo && <span className="text-xs text-muted leading-relaxed">{oferta.subtitulo}</span>}
                      <span className="flex flex-wrap items-baseline gap-2 pt-1">
                        <span className="text-xs text-muted line-through">{formatPrice(oferta.precoCents, oferta.currency)}</span>
                        <span className="font-display font-bold text-lg text-ink">{formatPrice(precoOferta(oferta), oferta.currency)}</span>
                        <span className="text-[11px] font-bold uppercase tracking-wide text-violet">{t.ofertaSoAqui}</span>
                      </span>
                    </div>
                  </div>
                  <label className="flex items-center gap-3 min-h-12 px-4 py-3 rounded-full bg-amber/15 text-sm font-semibold text-ink cursor-pointer hover:bg-amber/25 transition-colors">
                    <input
                      type="checkbox"
                      className="w-5 h-5 accent-violet shrink-0"
                      checked={aceita}
                      onChange={(e) => setAceita(e.target.checked)}
                    />
                    {t.ofertaBotao}
                  </label>
                </div>
              )}

              <div className="flex items-center justify-between border-t border-line pt-4">
                <span className="font-semibold">{t.total}</span>
                <span className="font-display font-bold text-2xl">{formatPrice(total, moeda)}</span>
              </div>

              {/* Selos (no computador ficam embaixo do resumo) */}
              <ul className="hidden lg:grid grid-cols-2 gap-4 border-t border-line pt-6">
                {t.selos.map((s) => (
                  <li key={s.titulo} className="flex gap-3">
                    <span className="w-10 h-10 rounded-full bg-violet-soft text-violet flex items-center justify-center shrink-0">
                      <Icone nome={s.icone} />
                    </span>
                    <div className="flex flex-col gap-1">
                      <span className="font-semibold text-sm">{s.titulo}</span>
                      <span className="text-xs text-muted leading-snug">{s.texto}</span>
                    </div>
                  </li>
                ))}
              </ul>
            </section>

            {/* Formulário da Stripe */}
            <section className="bg-white rounded-2xl border border-line p-2 sm:p-4 shadow-soft lg:order-2">
              {estado === "carregando" && (
                <div className="flex flex-col items-center justify-center gap-4 py-24 text-muted text-sm">
                  <span className="w-8 h-8 rounded-full border-2 border-violet/30 border-t-violet animate-spin" aria-hidden />
                  {t.carregando}
                </div>
              )}
              {estado === "erro" && (
                <div className="flex flex-col items-center justify-center gap-4 py-24 text-center px-4">
                  <p className="text-sm text-ink/80">{t.erro}</p>
                  <button
                    type="button"
                    onClick={() => setTentativa((n) => n + 1)}
                    className="rounded-full bg-ink text-white font-bold px-6 py-3 text-sm hover:bg-ink-soft"
                  >
                    {t.tentar}
                  </button>
                </div>
              )}
              <div ref={caixa} id="checkout-stripe" className={estado === "erro" ? "hidden" : ""} />
            </section>

            {/* Selos (no celular ficam depois do formulário) */}
            <ul className="grid gap-4 sm:grid-cols-2 lg:hidden">
              {t.selos.map((s) => (
                <li key={s.titulo} className="flex gap-3 bg-card rounded-2xl border border-line p-4">
                  <span className="w-10 h-10 rounded-full bg-violet-soft text-violet flex items-center justify-center shrink-0">
                    <Icone nome={s.icone} />
                  </span>
                  <div className="flex flex-col gap-1">
                    <span className="font-semibold text-sm">{s.titulo}</span>
                    <span className="text-xs text-muted leading-snug">{s.texto}</span>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>
    </main>
  );
}
