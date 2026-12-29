"use client";

import { Children, useEffect, useRef, useState, type ReactNode } from "react";

// Vitrine que a pessoa escolhe ver em carrossel (uma fileira que desliza) ou em grade de 4 colunas.
// A escolha fica guardada no navegador e vale para todas as vitrines da página.
export type ModoVitrine = "carrossel" | "grade";

const CHAVE = "cdc_vitrine";
const EVENTO = "cdc-vitrine";

export function useModoVitrine(): [ModoVitrine, (m: ModoVitrine) => void] {
  const [modo, setModo] = useState<ModoVitrine>("carrossel");
  useEffect(() => {
    try {
      const salvo = localStorage.getItem(CHAVE);
      if (salvo === "grade" || salvo === "carrossel") setModo(salvo);
    } catch {}
    const ouvir = (e: Event) => setModo((e as CustomEvent<ModoVitrine>).detail);
    window.addEventListener(EVENTO, ouvir);
    return () => window.removeEventListener(EVENTO, ouvir);
  }, []);
  function trocar(m: ModoVitrine) {
    setModo(m);
    try {
      localStorage.setItem(CHAVE, m);
    } catch {}
    window.dispatchEvent(new CustomEvent(EVENTO, { detail: m }));
  }
  return [modo, trocar];
}

const IconeCarrossel = () => (
  <svg viewBox="0 0 20 20" className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true">
    <rect x="5" y="4" width="10" height="12" rx="1.5" />
    <path d="M2 6v8M18 6v8" strokeLinecap="round" />
  </svg>
);
const IconeGrade = () => (
  <svg viewBox="0 0 20 20" className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true">
    <rect x="3" y="3" width="6" height="6" rx="1" />
    <rect x="11" y="3" width="6" height="6" rx="1" />
    <rect x="3" y="11" width="6" height="6" rx="1" />
    <rect x="11" y="11" width="6" height="6" rx="1" />
  </svg>
);

/** Botões "Carrossel / Grade" e, no carrossel, as setas para deslizar. */
export function ControlesVitrine({
  modo,
  onModo,
  trilhoId,
  rotulo,
}: {
  modo: ModoVitrine;
  onModo: (m: ModoVitrine) => void;
  trilhoId: string;
  rotulo: string;
}) {
  function deslizar(dir: 1 | -1) {
    const el = document.getElementById(trilhoId);
    if (el) el.scrollBy({ left: dir * el.clientWidth * 0.9, behavior: "smooth" });
  }
  const opcao = (m: ModoVitrine, nome: string, icone: ReactNode) => (
    <button
      type="button"
      onClick={() => onModo(m)}
      aria-pressed={modo === m}
      className={`inline-flex items-center gap-2 h-8 px-3 rounded-full text-xs font-semibold transition-colors ${
        modo === m ? "bg-ink text-white" : "text-ink hover:bg-ink/5"
      }`}
    >
      {icone}
      <span className="hidden sm:inline">{nome}</span>
      <span className="sm:hidden sr-only">{nome}</span>
    </button>
  );

  return (
    <div className="flex items-center gap-2 shrink-0">
      {modo === "carrossel" && (
        <div className="hidden sm:flex items-center gap-2">
          <button
            type="button"
            onClick={() => deslizar(-1)}
            aria-label={`Voltar ${rotulo}`}
            className="w-10 h-10 rounded-full border border-line bg-card text-ink inline-flex items-center justify-center hover:border-ink transition-colors"
          >
            <span aria-hidden="true">←</span>
          </button>
          <button
            type="button"
            onClick={() => deslizar(1)}
            aria-label={`Avançar ${rotulo}`}
            className="w-10 h-10 rounded-full border border-line bg-card text-ink inline-flex items-center justify-center hover:border-ink transition-colors"
          >
            <span aria-hidden="true">→</span>
          </button>
        </div>
      )}
      <div role="group" aria-label={`Exibir ${rotulo} como`} className="inline-flex items-center gap-1 h-10 p-1 rounded-full border border-line bg-card">
        {opcao("carrossel", "Carrossel", <IconeCarrossel />)}
        {opcao("grade", "Grade", <IconeGrade />)}
      </div>
    </div>
  );
}

/** Os cards em grade (2 colunas no celular, 4 no computador) ou numa fileira que desliza. */
export function Vitrine({ modo, id, children, className = "" }: { modo: ModoVitrine; id: string; children: ReactNode; className?: string }) {
  const trilho = useRef<HTMLDivElement>(null);
  if (modo === "grade") {
    return (
      <div id={id} className={`grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-6 ${className}`}>
        {children}
      </div>
    );
  }
  return (
    <div
      id={id}
      ref={trilho}
      className={`flex gap-3 sm:gap-6 overflow-x-auto snap-x snap-mandatory no-scrollbar -mx-4 px-4 scroll-px-4 sm:mx-0 sm:px-0 sm:scroll-px-0 pb-2 ${className}`}
    >
      {Children.toArray(children).map((filho, i) => (
        <div key={i} className="snap-start shrink-0 w-[46%] sm:w-[calc((100%-48px)/3)] lg:w-[calc((100%-72px)/4)] flex [&>*]:w-full">
          {filho}
        </div>
      ))}
    </div>
  );
}
