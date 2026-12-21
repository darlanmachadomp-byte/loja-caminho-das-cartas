"use client";

// Escolha da pessoa sobre os cookies de anúncios (Meta Pixel).
// Fica guardada no navegador. Sem escolha, o Pixel não carrega.
export type Consentimento = "aceito" | "recusado";

const CHAVE = "cdc_cookies";
export const EVENTO_MUDOU = "cdc_cookies_mudou";
export const EVENTO_ABRIR = "cdc_cookies_abrir";

export function lerConsentimento(): Consentimento | null {
  if (typeof window === "undefined") return null;
  try {
    const v = localStorage.getItem(CHAVE);
    return v === "aceito" || v === "recusado" ? v : null;
  } catch {
    return null;
  }
}

export function salvarConsentimento(v: Consentimento) {
  try {
    localStorage.setItem(CHAVE, v);
  } catch {}
  window.dispatchEvent(new CustomEvent<Consentimento>(EVENTO_MUDOU, { detail: v }));
}

// Abre o aviso de novo (link "Preferências de cookies" no rodapé)
export function abrirPreferencias() {
  window.dispatchEvent(new Event(EVENTO_ABRIR));
}
