"use client";

import Link from "next/link";
import type { ReactNode } from "react";
import { useLang } from "@/lib/i18n";
import LanguageSwitcher from "@/components/LanguageSwitcher";

export type Secao = { titulo: string; corpo: ReactNode };
type Conteudo = { eyebrow: string; titulo: string; atualizacao: string; intro?: ReactNode; secoes: Secao[] };

// Moldura das páginas institucionais (Termos de uso, Atendimento), no mesmo visual da Política de Privacidade.
export default function PaginaInfo({ pt, es }: { pt: Conteudo; es: Conteudo }) {
  const [lang, setLang] = useLang();
  const isEs = lang === "es";
  const c = isEs ? es : pt;

  return (
    <main className="min-h-screen flex flex-col bg-paper text-ink">
      <header className="bg-ink text-white py-4 px-4 sm:px-6 border-b border-white/10">
        <div className="max-w-4xl mx-auto flex items-center justify-between gap-3">
          <Link href="/" className="flex items-center shrink-0">
            <img src="/images/logo_white.png" alt="Caminho das Cartas" className="h-7 sm:h-8 w-auto object-contain" />
          </Link>
          <div className="flex items-center gap-3">
            <Link href="/" className="text-xs sm:text-sm text-amber hover:underline">
              {isEs ? "← Volver a la tienda" : "← Voltar para a loja"}
            </Link>
            <LanguageSwitcher lang={lang} onChange={setLang} />
          </div>
        </div>
      </header>

      <div className="max-w-3xl w-full mx-auto px-4 sm:px-6 py-12 sm:py-16 flex-1">
        <article className="bg-card rounded-2xl border border-line p-6 sm:p-10 shadow-sm flex flex-col gap-8">
          <div className="flex flex-col gap-2">
            <span className="text-xs font-bold tracking-[0.2em] uppercase text-violet">{c.eyebrow}</span>
            <h1 className="font-display font-bold text-3xl sm:text-4xl text-ink">{c.titulo}</h1>
            <p className="text-xs text-muted">{c.atualizacao}</p>
          </div>
          {c.intro && <div className="text-base text-ink/80 leading-relaxed">{c.intro}</div>}
          <div className="flex flex-col gap-8 text-sm sm:text-[15px] text-ink/80 leading-relaxed">
            {c.secoes.map((s, i) => (
              <section key={i} className="flex flex-col gap-3">
                <h2 className="font-display font-bold text-xl sm:text-2xl text-ink">
                  {i + 1}. {s.titulo}
                </h2>
                {s.corpo}
              </section>
            ))}
          </div>
        </article>
      </div>

      <footer className="bg-ink text-white/70 border-t border-white/10 py-8 mt-auto">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-white/50">
          <span>© 2026 O Caminho das Cartas • ocaminhodascartas.com.br</span>
          <div className="flex items-center gap-4">
            <Link href="/termos" className="text-amber hover:underline">{isEs ? "Términos de uso" : "Termos de uso"}</Link>
            <Link href="/privacidade" className="text-amber hover:underline">{isEs ? "Privacidad" : "Privacidade"}</Link>
            <Link href="/atendimento" className="text-amber hover:underline">{isEs ? "Atención" : "Atendimento"}</Link>
          </div>
        </div>
      </footer>
    </main>
  );
}
