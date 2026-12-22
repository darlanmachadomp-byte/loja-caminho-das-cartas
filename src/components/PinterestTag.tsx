"use client";

import { useEffect } from "react";
import { EVENTO_MUDOU, lerConsentimento, type Consentimento } from "@/lib/cookiesConsentimento";
import { carregarTagPinterest } from "@/lib/pinterestTag";

// Carrega a Tag do Pinterest só depois que a pessoa aceita os cookies.
// Se ela recusar depois, os eventos param (trackPinterest confere o aceite antes de enviar).
export default function PinterestTag() {
  useEffect(() => {
    if (lerConsentimento() === "aceito") carregarTagPinterest();
    const aoMudar = (e: Event) => {
      if ((e as CustomEvent<Consentimento>).detail === "aceito") carregarTagPinterest();
    };
    window.addEventListener(EVENTO_MUDOU, aoMudar);
    return () => window.removeEventListener(EVENTO_MUDOU, aoMudar);
  }, []);
  return null;
}
