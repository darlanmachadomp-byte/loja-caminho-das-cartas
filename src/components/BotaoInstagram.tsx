"use client";

import { usePathname } from "next/navigation";
import { useLang } from "@/lib/i18n";

export const INSTAGRAM_URL = "https://www.instagram.com/caminho.cartas/";

const TEXTO = {
  pt: {
    rotulo: "Siga no Instagram",
    aria: "Seguir O Caminho das Cartas no Instagram, @caminho.cartas (abre em nova aba)",
  },
  es: {
    rotulo: "Síguenos en Instagram",
    aria: "Seguir a O Caminho das Cartas en Instagram, @caminho.cartas (se abre en una pestaña nueva)",
  },
} as const;

function InstagramIcon({ className = "w-6 h-6" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <rect x="3" y="3" width="18" height="18" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.5" cy="6.5" r="0.6" fill="currentColor" stroke="none" />
    </svg>
  );
}

// Botão fixo para seguir o Instagram da loja (pedido do Darlan).
// Fica no canto inferior direito, abaixo do aviso de cookies (z-40 contra z-60) e da sacola (z-50).
// Na página de produto, no celular, sobe acima da barra fixa de compra (73px de altura + 16 de folga).
// Celular: só o ícone, círculo de 56px. Computador: pílula de 56px com ícone e texto.
export default function BotaoInstagram() {
  const [lang] = useLang();
  const pathname = usePathname() || "";
  const t = TEXTO[lang];
  const temBarraDeCompra = pathname.startsWith("/produto/");

  return (
    <a
      href={INSTAGRAM_URL}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={t.aria}
      title="@caminho.cartas"
      className={`fixed right-4 z-40 inline-flex h-14 w-14 items-center justify-center gap-2 rounded-full bg-[linear-gradient(45deg,#F9A13A_0%,#E1306C_45%,#833AB4_100%)] text-white shadow-book transition-transform duration-200 hover:-translate-y-1 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ink md:right-8 md:bottom-8 md:w-auto md:px-6 ${
        temBarraDeCompra ? "bottom-[92px]" : "bottom-4"
      }`}
    >
      <InstagramIcon />
      <span className="hidden text-sm font-bold md:inline">{t.rotulo}</span>
    </a>
  );
}
