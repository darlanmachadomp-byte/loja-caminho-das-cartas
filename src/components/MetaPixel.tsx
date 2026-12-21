"use client";

import { useEffect } from "react";
import { EVENTO_MUDOU, lerConsentimento, type Consentimento } from "@/lib/cookiesConsentimento";

const PIXEL_ID = "1640139674253603";

// Carrega o Pixel da Meta só depois que a pessoa aceita os cookies.
function carregarPixel() {
  const w = window as unknown as { fbq?: (...a: unknown[]) => void; _fbq?: unknown };
  if (w.fbq) {
    w.fbq("consent", "grant");
    return;
  }
  /* eslint-disable */
  (function (f: any, b: Document, e: string, v: string) {
    if (f.fbq) return;
    const n: any = (f.fbq = function () {
      n.callMethod ? n.callMethod.apply(n, arguments) : n.queue.push(arguments);
    });
    if (!f._fbq) f._fbq = n;
    n.push = n;
    n.loaded = true;
    n.version = "2.0";
    n.queue = [];
    const t = b.createElement(e) as HTMLScriptElement;
    t.async = true;
    t.src = v;
    const s = b.getElementsByTagName(e)[0];
    s.parentNode!.insertBefore(t, s);
  })(window, document, "script", "https://connect.facebook.net/en_US/fbevents.js");
  /* eslint-enable */
  w.fbq!("init", PIXEL_ID);
  w.fbq!("track", "PageView");
}

export default function MetaPixel() {
  useEffect(() => {
    if (lerConsentimento() === "aceito") carregarPixel();
    const aoMudar = (e: Event) => {
      const v = (e as CustomEvent<Consentimento>).detail;
      if (v === "aceito") carregarPixel();
      else {
        // Se a pessoa mudar de ideia, o Pixel para de enviar dados
        const w = window as unknown as { fbq?: (...a: unknown[]) => void };
        w.fbq?.("consent", "revoke");
      }
    };
    window.addEventListener(EVENTO_MUDOU, aoMudar);
    return () => window.removeEventListener(EVENTO_MUDOU, aoMudar);
  }, []);
  return null;
}
