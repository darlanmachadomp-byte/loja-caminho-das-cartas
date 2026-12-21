"use client";

import type { Lang } from "@/lib/i18n";
import { abrirPreferencias } from "@/lib/cookiesConsentimento";

// Link do rodapé para rever a escolha de cookies
export default function BotaoCookies({ lang, className }: { lang: Lang; className?: string }) {
  return (
    <button type="button" onClick={abrirPreferencias} className={className}>
      {lang === "es" ? "Preferencias de cookies" : "Preferências de cookies"}
    </button>
  );
}
