"use client";

import { useEffect } from "react";
import Link from "next/link";
import { UI_TEXT, useLang } from "@/lib/i18n";
import { trackPurchase } from "@/lib/metaPixel";
import LanguageSwitcher from "@/components/LanguageSwitcher";

export default function SucessoPage() {
  const [lang, setLang] = useLang();
  const t = UI_TEXT[lang];

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const sessionId = params.get("session_id");
    if (!sessionId) return;

    fetch(`/api/checkout/session?session_id=${encodeURIComponent(sessionId)}`)
      .then((res) => res.json())
      .then((data) => {
        if (data?.paid && data?.sessionId) {
          trackPurchase({
            sessionId: data.sessionId,
            productIds: Array.isArray(data.productIds) ? data.productIds : [],
            value: typeof data.value === "number" ? data.value : 0,
            currency: typeof data.currency === "string" ? data.currency : "BRL",
          });
          try {
            localStorage.removeItem("cdc_stripe_cart");
          } catch {}
        }
      })
      .catch(() => {});
  }, []);

  return (
    <main className="min-h-screen bg-paper flex flex-col">
      <div className="p-4 flex justify-end">
        <LanguageSwitcher lang={lang} onChange={setLang} tone="light" />
      </div>
      <div className="flex-1 flex items-center justify-center p-4">
        <div className="max-w-lg w-full bg-card rounded-2xl border border-line p-8 text-center shadow-lg">
          <div className="w-14 h-14 rounded-full bg-violet-soft text-violet text-2xl flex items-center justify-center mx-auto mb-4">
            ✓
          </div>
          <h1 className="font-display font-bold text-4xl text-ink">
            {t.pagamentoConfirmado}
          </h1>
          <p className="text-sm text-muted mt-3 leading-relaxed">
            {t.sucessoDesc}
          </p>
          <div className="mt-6 flex flex-col sm:flex-row gap-3 justify-center">
            <Link
              href="/minha-conta"
              className="px-6 py-3 rounded-full bg-ink hover:bg-ink-soft text-white font-bold text-sm"
            >
              {t.acessarMeusEbooksBtn}
            </Link>
            <Link
              href="/"
              className="px-6 py-3 rounded-xl border border-line text-ink font-semibold text-sm"
            >
              {t.voltarParaLojaBtn}
            </Link>
          </div>
        </div>
      </div>
    </main>
  );
}
