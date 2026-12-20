"use client";

import { EbookItem } from "@/data/catalog";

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
}
