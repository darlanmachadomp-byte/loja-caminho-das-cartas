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

/** Botões "Carrossel / Grade". */
export function ControlesVitrine({
  modo,
  onModo,
  rotulo,
}: {
  modo: ModoVitrine;
  onModo: (m: ModoVitrine) => void;
  trilhoId?: string;
  rotulo: string;
}) {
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
    <div role="group" aria-label={`Exibir ${rotulo} como`} className="inline-flex shrink-0 items-center gap-1 h-10 p-1 rounded-full border border-line bg-card">
      {opcao("carrossel", "Carrossel", <IconeCarrossel />)}
      {opcao("grade", "Grade", <IconeGrade />)}
    </div>
  );
}

const VELOCIDADE = 24; // pixels por segundo
const ESPERA_DEPOIS_DO_TOQUE = 2500; // ms parado depois que a pessoa solta

/** Os cards em grade (2 colunas no celular, 4 no computador) ou numa fileira que passa devagar sozinha
 *  e pode ser arrastada com o mouse ou com o dedo. Para enquanto a pessoa passa o mouse, arrasta ou
 *  usa o teclado, e não se mexe sozinha para quem pediu menos movimento no sistema. */
export function Vitrine({ modo, id, children, className = "" }: { modo: ModoVitrine; id: string; children: ReactNode; className?: string }) {
  const trilho = useRef<HTMLDivElement>(null);
  const pausado = useRef(false);
  const retomarEm = useRef(0);
  const posicao = useRef(0);
  const sentido = useRef<1 | -1>(1);
  const arraste = useRef<{ x: number; inicio: number; moveu: boolean } | null>(null);

  useEffect(() => {
    if (modo !== "carrossel") return;
    const el = trilho.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    posicao.current = el.scrollLeft;
    let anterior = performance.now();
    let quadro = 0;
    const passo = (agora: number) => {
      const dt = Math.min(agora - anterior, 64) / 1000;
      anterior = agora;
      const max = el.scrollWidth - el.clientWidth;
      if (max > 0 && !pausado.current && agora >= retomarEm.current && !document.hidden) {
        // Se a pessoa rolou por conta própria, continua de onde ela parou.
        if (Math.abs(el.scrollLeft - posicao.current) > 2) posicao.current = el.scrollLeft;
        posicao.current += sentido.current * VELOCIDADE * dt;
        if (posicao.current >= max) {
          posicao.current = max;
          sentido.current = -1;
        } else if (posicao.current <= 0) {
          posicao.current = 0;
          sentido.current = 1;
        }
        el.scrollLeft = posicao.current;
      }
      quadro = requestAnimationFrame(passo);
    };
    quadro = requestAnimationFrame(passo);
    return () => cancelAnimationFrame(quadro);
  }, [modo]);

  function pausar() {
    pausado.current = true;
  }
  function retomarDepois(ms = 0) {
    pausado.current = false;
    retomarEm.current = performance.now() + ms;
    if (trilho.current) posicao.current = trilho.current.scrollLeft;
  }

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
      onMouseEnter={pausar}
      onMouseLeave={() => {
        arraste.current = null;
        retomarDepois();
      }}
      onFocusCapture={pausar}
      onBlurCapture={() => retomarDepois(ESPERA_DEPOIS_DO_TOQUE)}
      onTouchStart={pausar}
      onTouchEnd={() => retomarDepois(ESPERA_DEPOIS_DO_TOQUE)}
      onPointerDown={(e) => {
        if (e.pointerType !== "mouse" || e.button !== 0) return;
        arraste.current = { x: e.clientX, inicio: e.currentTarget.scrollLeft, moveu: false };
      }}
      onPointerMove={(e) => {
        const a = arraste.current;
        if (!a) return;
        const dx = e.clientX - a.x;
        if (Math.abs(dx) > 4) a.moveu = true;
        if (a.moveu) e.currentTarget.scrollLeft = a.inicio - dx;
      }}
      onPointerUp={() => {
        const a = arraste.current;
        if (a?.moveu) {
          // Um arraste não vale como clique no card que estava embaixo do mouse.
          const el = trilho.current;
          const bloquear = (ev: MouseEvent) => {
            ev.preventDefault();
            ev.stopPropagation();
          };
          el?.addEventListener("click", bloquear, { capture: true, once: true });
          setTimeout(() => el?.removeEventListener("click", bloquear, { capture: true }), 0);
        }
        arraste.current = null;
        if (trilho.current) posicao.current = trilho.current.scrollLeft;
      }}
      onDragStart={(e) => e.preventDefault()}
      className={`flex gap-3 sm:gap-6 overflow-x-auto no-scrollbar -mx-4 px-4 sm:mx-0 sm:px-0 pb-2 cursor-grab active:cursor-grabbing select-none ${className}`}
    >
      {Children.toArray(children).map((filho, i) => (
        <div key={i} className="shrink-0 w-[46%] sm:w-[calc((100%-48px)/3)] lg:w-[calc((100%-72px)/4)] flex [&>*]:w-full">
          {filho}
        </div>
      ))}
    </div>
  );
}
