"use client";

import { useEffect } from "react";
import { EVENTO_MUDOU, type Consentimento } from "@/lib/cookiesConsentimento";

type FilaAdSense = { requestNonPersonalizedAds?: 0 | 1 };

// Quando a pessoa aceita ou recusa os cookies, os próximos anúncios do AdSense
// passam a seguir a escolha (personalizados só depois do Aceitar).
export default function AdSenseConsentimento() {
  useEffect(() => {
    const aoMudar = (e: Event) => {
      const w = window as unknown as { adsbygoogle?: FilaAdSense };
      const fila = (w.adsbygoogle = w.adsbygoogle || ([] as unknown as FilaAdSense));
      fila.requestNonPersonalizedAds =
        (e as CustomEvent<Consentimento>).detail === "aceito" ? 0 : 1;
    };
    window.addEventListener(EVENTO_MUDOU, aoMudar);
    return () => window.removeEventListener(EVENTO_MUDOU, aoMudar);
  }, []);
  return null;
}
