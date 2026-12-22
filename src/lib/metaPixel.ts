"use client";

import { EbookItem } from "@/data/catalog";
import { trackPinterest } from "@/lib/pinterestTag";

// Cada evento vai para o Pixel da Meta e para a Tag do Pinterest (os dois só com cookies aceitos).

declare global {
  interface Window {
    fbq?: (...args: unknown[]) => void;
  }
}

export function trackMetaEvent(
  eventName: string,
  params?: Record<string, unknown>,
  eventId?: string
) {
  if (typeof window === "undefined") return;

  const fire = () => {
    if (typeof window.fbq !== "function") return false;
    if (eventId) {
      window.fbq("track", eventName, params || {}, { eventID: eventId });
    } else if (params) {
      window.fbq("track", eventName, params);
    } else {
      window.fbq("track", eventName);
    }
    return true;
  };

  if (fire()) return;

  // Pequena espera caso o script do Pixel ainda esteja carregando
  let attempts = 0;
  const timer = setInterval(() => {
    attempts += 1;
    if (fire() || attempts >= 10) {
      clearInterval(timer);
    }
  }, 300);
}

export function trackViewContent(book: EbookItem) {
  trackMetaEvent("ViewContent", {
    content_ids: [book.id],
    content_name: book.titulo,
    content_category: book.categoria,
    content_type: "product",
    value: Number((book.precoCents / 100).toFixed(2)),
    currency: book.currency.toUpperCase(),
  });
  trackPinterest("pagevisit", pinItens([book]));
}

export function trackAddToCart(book: EbookItem) {
  trackMetaEvent("AddToCart", {
    content_ids: [book.id],
    content_name: book.titulo,
    content_category: book.categoria,
    content_type: "product",
    value: Number((book.precoCents / 100).toFixed(2)),
    currency: book.currency.toUpperCase(),
  });
  trackPinterest("addtocart", pinItens([book]));
}

export function trackInitiateCheckout(products: EbookItem[]) {
  if (!products.length) return;
  const currency = products[0].currency.toUpperCase();
  const totalCents = products.reduce((sum, p) => sum + p.precoCents, 0);

  trackMetaEvent("InitiateCheckout", {
    content_ids: products.map((p) => p.id),
    content_type: "product",
    num_items: products.length,
    value: Number((totalCents / 100).toFixed(2)),
    currency,
  });
  trackPinterest("initiatecheckout", pinItens(products));
}

export function trackPurchase(data: {
  sessionId: string;
  productIds: string[];
  value: number;
  currency: string;
}) {
  if (typeof window === "undefined") return;
  const guardKey = `cdc_meta_purchase_${data.sessionId}`;
  try {
    if (sessionStorage.getItem(guardKey)) return;
    sessionStorage.setItem(guardKey, "1");
  } catch {}

  trackMetaEvent(
    "Purchase",
    {
      content_ids: data.productIds,
      content_type: "product",
      num_items: Math.max(1, data.productIds.length),
      value: Number(data.value.toFixed(2)),
      currency: data.currency.toUpperCase(),
    },
    data.sessionId
  );
  // Mesmo ID que a API de conversões usa no servidor: o Pinterest conta a compra uma vez só
  trackPinterest("checkout", {
    event_id: data.sessionId,
    order_id: data.sessionId,
    value: Number(data.value.toFixed(2)),
    currency: data.currency.toUpperCase(),
    order_quantity: Math.max(1, data.productIds.length),
    line_items: data.productIds.map((id) => ({ product_id: id, product_quantity: 1 })),
  });
}

function pinItens(products: EbookItem[]) {
  const currency = products[0]?.currency.toUpperCase() || "BRL";
  const totalCents = products.reduce((sum, p) => sum + p.precoCents, 0);
  return {
    value: Number((totalCents / 100).toFixed(2)),
    currency,
    order_quantity: products.length,
    line_items: products.map((p) => ({
      product_id: p.id,
      product_name: p.titulo,
      product_category: p.categoria,
      product_price: Number((p.precoCents / 100).toFixed(2)),
      product_quantity: 1,
    })),
  };
}
