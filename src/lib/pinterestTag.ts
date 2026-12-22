"use client";

import { lerConsentimento } from "@/lib/cookiesConsentimento";

// Tag do Pinterest (conta de anúncios 549771089301). Só carrega e só envia eventos
// depois que a pessoa aceita os cookies, igual ao Pixel da Meta.
export const PINTEREST_TAG_ID = "2612679282680";

type Pintrk = ((...args: unknown[]) => void) & { queue?: unknown[]; version?: string };

declare global {
  interface Window {
    pintrk?: Pintrk;
  }
}

export function carregarTagPinterest() {
  if (typeof window === "undefined" || window.pintrk) return;
  const fila: Pintrk = function (...args: unknown[]) {
    fila.queue!.push(args);
  } as Pintrk;
  fila.queue = [];
  fila.version = "3.0";
  window.pintrk = fila;
  const s = document.createElement("script");
  s.async = true;
  s.src = "https://s.pinimg.com/ct/core.js";
  const primeiro = document.getElementsByTagName("script")[0];
  primeiro.parentNode!.insertBefore(s, primeiro);
  window.pintrk("load", PINTEREST_TAG_ID);
  window.pintrk("page");
}

// Envia um evento da tag. Nomes da tag: pagevisit, addtocart, initiatecheckout, checkout.
export function trackPinterest(evento: string, dados: Record<string, unknown> = {}) {
  if (typeof window === "undefined") return;
  if (lerConsentimento() !== "aceito") return;
  const enviar = () => {
    if (typeof window.pintrk !== "function") return false;
    window.pintrk("track", evento, dados);
    return true;
  };
  if (enviar()) return;
  // Pequena espera caso a tag ainda esteja carregando
  let tentativas = 0;
  const timer = setInterval(() => {
    tentativas += 1;
    if (enviar() || tentativas >= 10) clearInterval(timer);
  }, 300);
}

// Dados que vão junto com o pedido para a API de conversões avisar o Pinterest da compra.
// Sem o aceite dos cookies, nada é enviado ao Pinterest pelo servidor.
export function dadosAnunciosCheckout(): { ok: boolean; epik?: string } {
  if (typeof window === "undefined" || lerConsentimento() !== "aceito") return { ok: false };
  let epik: string | undefined;
  try {
    const m = document.cookie.match(/(?:^|;\s*)_epik=([^;]+)/);
    if (m) epik = decodeURIComponent(m[1]);
  } catch {}
  return { ok: true, ...(epik ? { epik } : {}) };
}
