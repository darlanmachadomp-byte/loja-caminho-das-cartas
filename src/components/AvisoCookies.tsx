"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { useLang } from "@/lib/i18n";
import {
  EVENTO_ABRIR,
  lerConsentimento,
  salvarConsentimento,
  type Consentimento,
} from "@/lib/cookiesConsentimento";

const TEXTO = {
  pt: {
    titulo: "Sua privacidade",
    texto:
      "Usamos cookies para lembrar o seu idioma e guardar a sua sacola, e o Google usa cookies nos anúncios que aparecem no site. Se você permitir, também usamos cookies da Meta e do Pinterest para medir os nossos anúncios, e os anúncios do Google podem ser personalizados.",
    link: "Política de Privacidade",
    recusar: "Recusar",
    aceitar: "Aceitar",
  },
  es: {
    titulo: "Tu privacidad",
    texto:
      "Usamos cookies para recordar tu idioma y guardar tu bolsa de compras, y Google usa cookies en los anuncios que aparecen en el sitio. Si lo permites, también usamos cookies de Meta y Pinterest para medir nuestros anuncios, y los anuncios de Google pueden ser personalizados.",
    link: "Política de Privacidad",
    recusar: "Rechazar",
    aceitar: "Aceptar",
  },
} as const;

// Aviso de cookies (LGPD): aparece até a pessoa escolher. Recusar e Aceitar têm o mesmo
// tamanho e destaque, como pede o guia da ANPD. O Pixel da Meta só carrega depois do Aceitar.
export default function AvisoCookies() {
  const [lang] = useLang();
  const [aberto, setAberto] = useState(false);
  const t = TEXTO[lang];

  useEffect(() => {
    if (!lerConsentimento()) setAberto(true);
    const abrir = () => setAberto(true);
    window.addEventListener(EVENTO_ABRIR, abrir);
    return () => window.removeEventListener(EVENTO_ABRIR, abrir);
  }, []);

  if (!aberto) return null;

  const escolher = (v: Consentimento) => {
    salvarConsentimento(v);
    setAberto(false);
  };

  // Cantos concêntricos: caixa com raio 32 e espaçamento 16, botões com raio 16 (32 - 16)
  return (
    <div
      role="dialog"
      aria-live="polite"
      aria-labelledby="aviso-cookies-titulo"
      aria-describedby="aviso-cookies-texto"
      className="fixed inset-x-4 bottom-4 z-[60] mx-auto max-w-3xl rounded-[32px] bg-ink p-4 text-white shadow-book"
    >
      <div className="flex flex-col gap-4 md:flex-row md:items-center md:gap-8">
        <div className="flex flex-col gap-2 px-2 pt-2 md:py-2">
          <p id="aviso-cookies-titulo" className="text-sm font-bold text-amber">
            {t.titulo}
          </p>
          <p id="aviso-cookies-texto" className="text-sm leading-relaxed text-white/80">
            {t.texto}{" "}
            <Link href="/privacidade" className="font-semibold text-white underline hover:text-amber">
              {t.link}
            </Link>
            .
          </p>
        </div>
        <div className="grid grid-cols-2 gap-2 md:flex md:shrink-0">
          <button
            type="button"
            onClick={() => escolher("recusado")}
            className="h-12 rounded-2xl border border-white/30 bg-white/10 px-6 text-sm font-bold text-white transition-colors hover:bg-white/20"
          >
            {t.recusar}
          </button>
          <button
            type="button"
            onClick={() => escolher("aceito")}
            className="h-12 rounded-2xl bg-amber px-6 text-sm font-bold text-ink transition-colors hover:bg-amber-dark"
          >
            {t.aceitar}
          </button>
        </div>
      </div>
    </div>
  );
}
