"use client";

import Link from "next/link";
import SelosPagamento from "@/components/SelosPagamento";
import { useState } from "react";
import { EbookItem, formatPrice } from "@/data/catalog";
import { ofertaPara, precoOferta } from "@/lib/ofertaPedido";
import { Lang, localizeBook, UI_TEXT } from "@/lib/i18n";

export default function CartDrawer({
  open,
  onClose,
  items,
  onRemove,
  onCheckout,
  loadingCheckout,
  lang,
  onAdd,
}: {
  open: boolean;
  onClose: () => void;
  items: EbookItem[];
  onRemove: (id: string) => void;
  /** Vai para o pagamento; recebe o e-book da oferta com desconto, se a pessoa marcou */
  onCheckout: (ofertaId?: string) => void;
  loadingCheckout: boolean;
  lang: Lang;
  /** Adiciona um e-book à sacola (usado pela oferta "Leve também") */
  onAdd?: (id: string) => void;
}) {
  const [ofertaMarcada, setOfertaMarcada] = useState<string | null>(null);
  if (!open) return null;

  const t = UI_TEXT[lang];
  const tx = TEXTO_SACOLA[lang];

  // Oferta "Leve também" com desconto (order bump): um e-book relacionado ao que já está na sacola.
  const oferta = ofertaPara(items);
  const aceita = Boolean(oferta) && ofertaMarcada === oferta!.id;
  const totalCents = items.reduce((sum, b) => sum + b.precoCents, 0) + (aceita ? precoOferta(oferta!) : 0);

  return (
    <div
      onClick={onClose}
      className="fixed inset-0 z-50 bg-ink-deep/70 flex justify-end"
    >
      <aside
        onClick={(e) => e.stopPropagation()}
        className="h-full w-full max-w-md bg-paper flex flex-col"
      >
        <div className="px-6 h-20 bg-ink text-white flex items-center justify-between">
          <div>
            <h3 className="font-display font-bold text-xl">{t.suaSacola}</h3>
            <p className="text-xs text-white/70">
              {t.pagamentoUnicoStripe}
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Fechar"
            className="w-10 h-10 rounded-full border border-white/20 hover:border-amber transition-colors"
          >
            ✕
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-6 space-y-3">
          {/* Banner decorativo da marca */}
          <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-ink via-ink-soft to-violet p-6 text-white">
            <span aria-hidden="true" className="absolute right-6 top-4 text-amber text-2xl">✦</span>
            <span aria-hidden="true" className="absolute right-16 bottom-4 text-white/30 text-sm">✦</span>
            <span aria-hidden="true" className="absolute -right-8 -bottom-8 w-32 h-32 rounded-full border border-white/10" />
            <div className="relative flex flex-col gap-2 pr-8">
              <span className="text-xs font-bold tracking-[0.16em] uppercase text-amber">{tx.bannerEyebrow}</span>
              <p className="font-display font-bold text-lg leading-snug">{tx.bannerTitulo}</p>
              <p className="text-sm text-white/70 leading-relaxed">{tx.bannerTexto}</p>
            </div>
          </div>

          {items.length === 0 ? (
            <div className="text-center py-14">
              <p className="text-sm text-muted">{t.sacolaVazia}</p>
              <button
                type="button"
                onClick={onClose}
                className="mt-4 h-10 px-6 rounded-full border border-line bg-card text-sm font-semibold text-ink"
              >
                {t.continuarExplorando}
              </button>
            </div>
          ) : (
            items.map((raw) => {
              const b = localizeBook(raw, lang);
              return (
                <div
                  key={b.id}
                  className="bg-card rounded-2xl border border-line p-3 flex items-center gap-3"
                >
                  <Link href={`/produto/${b.id}`} onClick={onClose} className="shrink-0">
                    <img
                      src={b.capa}
                      alt={b.titulo}
                      className="w-12 h-16 rounded object-cover"
                    />
                  </Link>
                  <div className="flex-1 min-w-0">
                    <Link
                      href={`/produto/${b.id}`}
                      onClick={onClose}
                      className="font-display font-semibold text-sm text-ink hover:text-violet truncate block"
                    >
                      {b.titulo}
                    </Link>
                    <div className="text-sm font-bold text-ink">
                      {formatPrice(b.precoCents, b.currency)}
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => onRemove(b.id)}
                    aria-label={b.titulo}
                    className="w-10 h-10 inline-flex items-center justify-center text-sm text-muted hover:text-ink rounded-full"
                  >
                    ✕
                  </button>
                </div>
              );
            })
          )}

          {oferta && (
            <div className="mt-6 flex flex-col gap-4 rounded-3xl border-2 border-dashed border-amber bg-card p-4">
              <span className="text-xs font-bold tracking-[0.16em] uppercase text-gold">{tx.ofertaEyebrow}</span>
              <div className="flex items-start gap-4">
                <img src={oferta.capa} alt={oferta.titulo} className="w-16 h-[90px] object-cover rounded shadow-soft shrink-0" />
                <div className="flex flex-col gap-1 min-w-0">
                  <span className="font-semibold text-ink leading-snug">{oferta.titulo}</span>
                  <span className="text-xs text-muted leading-relaxed">{oferta.subtitulo}</span>
                  <span className="flex items-baseline gap-2 pt-1">
                    <span className="text-xs text-muted line-through">{formatPrice(oferta.precoCents, oferta.currency)}</span>
                    <span className="font-display font-bold text-ink">{formatPrice(precoOferta(oferta), oferta.currency)}</span>
                    <span className="text-[11px] font-bold uppercase tracking-wide text-violet">{tx.ofertaSoAqui}</span>
                  </span>
                </div>
              </div>
              <label className="flex items-center gap-3 h-12 px-4 rounded-full bg-amber/15 text-sm font-semibold text-ink cursor-pointer hover:bg-amber/25 transition-colors">
                <input
                  type="checkbox"
                  className="w-5 h-5 accent-violet"
                  checked={aceita}
                  onChange={(e) => setOfertaMarcada(e.target.checked ? oferta.id : null)}
                />
                {tx.ofertaBotao}
              </label>
            </div>
          )}
        </div>

        <div className="p-6 bg-card border-t border-line">
          <div className="flex items-center justify-between mb-4">
            <span className="text-sm text-muted">
              {t.total} ({items.length + (aceita ? 1 : 0)})
            </span>
            <span className="font-display text-2xl font-bold text-ink">
              {formatPrice(totalCents, lang === "es" ? "usd" : "brl")}
            </span>
          </div>
          <button
            type="button"
            disabled={items.length === 0 || loadingCheckout}
            onClick={() => onCheckout(aceita ? oferta!.id : undefined)}
            className="w-full h-12 rounded-full bg-ink hover:bg-ink-soft disabled:opacity-50 text-white font-bold text-sm transition-colors"
          >
            {loadingCheckout ? t.redirecionandoStripe : t.finalizarStripe}
          </button>
          <div className="mt-4">
            <SelosPagamento lang={lang} compacto />
          </div>
        </div>
      </aside>
    </div>
  );
}

const TEXTO_SACOLA = {
  pt: {
    bannerEyebrow: "Quase lá",
    bannerTitulo: "Sua próxima leitura começa aqui",
    bannerTexto: "Assim que o pagamento é confirmado, os PDFs ficam em Minha Conta para ler no celular, no tablet ou impressos.",
    ofertaEyebrow: "Leve também",
    ofertaBotao: "Sim, quero adicionar à minha compra",
    ofertaSoAqui: "Só nesta compra",
  },
  es: {
    bannerEyebrow: "Ya casi",
    bannerTitulo: "Tu próxima lectura empieza aquí",
    bannerTexto: "En cuanto se confirma el pago, los PDF quedan en Mi Cuenta para leer en el celular, la tablet o impresos.",
    ofertaEyebrow: "Llévate también",
    ofertaBotao: "Sí, quiero sumarlo a mi compra",
    ofertaSoAqui: "Solo en esta compra",
  },
};
