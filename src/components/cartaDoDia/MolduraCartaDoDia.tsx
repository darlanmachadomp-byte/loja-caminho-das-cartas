"use client";

import Link from "next/link";
import type { ReactNode } from "react";
import type { Lang } from "@/lib/i18n";
import LanguageSwitcher from "@/components/LanguageSwitcher";

// Moldura simples das páginas da carta do dia: faixa roxa com o logo, conteúdo num cartão claro.
export default function MolduraCartaDoDia({
  lang,
  onLangChange,
  children,
}: {
  lang: Lang;
  onLangChange: (l: Lang) => void;
  children: ReactNode;
}) {
  return (
    <main className="min-h-screen flex flex-col bg-paper text-ink">
      <header className="bg-[#63356B] px-4 sm:px-8 py-4">
        <div className="max-w-6xl mx-auto flex items-center justify-between gap-4">
          <Link href="/" className="flex items-center shrink-0">
            <img src="/images/logo_white.png" alt="O Caminho das Cartas" className="h-7 sm:h-8 w-auto object-contain" />
          </Link>
          <LanguageSwitcher lang={lang} onChange={onLangChange} />
        </div>
      </header>
      <div className="flex-1 flex items-start sm:items-center justify-center px-4 py-12 sm:py-16">
        <div className="w-full max-w-lg bg-card rounded-3xl border border-line shadow-soft px-6 py-10 sm:px-12 sm:py-12">
          {children}
        </div>
      </div>
    </main>
  );
}
