"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useId, useMemo, useState } from "react";

import type { ItemBusca } from "@/lib/buscaItens";
export type { ItemBusca };

const TEXTO = {
  pt: {
    rotulo: "Buscar uma carta",
    placeholder: "Digite a carta, ex.: A Torre",
    placeholderLoja: "Buscar e-books e cartas",
    nenhuma: "Nada encontrado. Tente só uma palavra, como \"torre\" ou \"copas\".",
    limpar: "Limpar busca",
    numeros: ["", "as", "dois", "tres", "quatro", "cinco", "seis", "sete", "oito", "nove", "dez"],
  },
  es: {
    rotulo: "Buscar una carta",
    placeholder: "Escribe la carta, ej.: La Torre",
    placeholderLoja: "Buscar e-books y cartas",
    nenhuma: "No encontramos nada. Prueba con una sola palabra, como \"torre\" o \"copas\".",
    limpar: "Borrar búsqueda",
    numeros: ["", "as", "dos", "tres", "cuatro", "cinco", "seis", "siete", "ocho", "nueve", "diez"],
  },
};

// Tira acentos e maiúsculas: "Ás de Copas" e "as de copas" ficam iguais.
function normalizar(s: string) {
  return s.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/[^a-z0-9 ]/g, " ").replace(/\s+/g, " ").trim();
}

// Campo de busca: nas páginas de Arcanos procura as 78 cartas; no topo do site, também os e-books.
export default function BuscaArcanos({
  lang,
  itens,
  variante = "pagina",
  autoFocus = false,
}: {
  lang: "pt" | "es";
  itens: ItemBusca[];
  /** "pagina": campo grande e claro (páginas de Arcanos). "cabecalho": campo compacto no fundo escuro do topo. */
  variante?: "pagina" | "cabecalho";
  autoFocus?: boolean;
}) {
  const cab = variante === "cabecalho";
  const t = TEXTO[lang];
  const router = useRouter();
  const id = useId();
  const [q, setQ] = useState("");
  const [ativo, setAtivo] = useState(0);

  const indice = useMemo(
    () => itens.map((it) => ({ ...it, chave: normalizar(it.nome), busca: normalizar(`${it.nome} ${it.extra || ""}`) })),
    [itens],
  );

  const resultados = useMemo(() => {
    // "2 de copas" vira "dois de copas"
    const termos = normalizar(q)
      .split(" ")
      .filter(Boolean)
      .map((p) => (/^\d+$/.test(p) && Number(p) >= 1 && Number(p) <= 10 ? t.numeros[Number(p)] : p));
    if (!termos.length) return [];
    const achados = indice.filter((it) => termos.every((termo) => it.busca.split(" ").some((pal) => pal.startsWith(termo))));
    const frase = termos.join(" ");
    return achados
      .map((it) => ({ it, peso: it.chave.startsWith(frase) || it.chave.replace(/^(o|a|os|as|el|la|los|las) /, "").startsWith(frase) ? 0 : 1 }))
      .sort((a, b) => a.peso - b.peso)
      .map((r) => r.it)
      .slice(0, 8);
  }, [q, indice, t.numeros]);

  const aberto = q.trim().length > 0;

  function ir(url: string) {
    router.push(url);
  }

  return (
    <div className={`relative w-full ${cab ? "" : "max-w-xl"}`}>
      <label htmlFor={`${id}-q`} className="sr-only">{t.rotulo}</label>
      <div
        className={
          cab
            ? "flex items-center gap-2 h-10 px-4 rounded-full bg-white/10 border border-white/15 focus-within:border-amber transition-colors"
            : "flex items-center gap-3 h-14 px-5 rounded-full bg-card border-2 border-line focus-within:border-violet transition-colors shadow-soft"
        }
      >
        <svg aria-hidden="true" viewBox="0 0 24 24" className={`shrink-0 ${cab ? "w-4 h-4 text-white/60" : "w-5 h-5 text-muted"}`} fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
          <circle cx="11" cy="11" r="7" />
          <path d="m20 20-3.5-3.5" />
        </svg>
        <input
          id={`${id}-q`}
          type="search"
          role="combobox"
          aria-expanded={aberto && resultados.length > 0}
          aria-controls={`${id}-lista`}
          aria-autocomplete="list"
          autoComplete="off"
          value={q}
          placeholder={cab ? t.placeholderLoja : t.placeholder}
          autoFocus={autoFocus}
          onChange={(e) => {
            setQ(e.target.value);
            setAtivo(0);
          }}
          onKeyDown={(e) => {
            if (e.key === "ArrowDown") {
              e.preventDefault();
              setAtivo((a) => Math.min(a + 1, resultados.length - 1));
            } else if (e.key === "ArrowUp") {
              e.preventDefault();
              setAtivo((a) => Math.max(a - 1, 0));
            } else if (e.key === "Enter" && resultados[ativo]) {
              e.preventDefault();
              ir(resultados[ativo].url);
            } else if (e.key === "Escape") {
              setQ("");
            }
          }}
          className={`flex-1 min-w-0 bg-transparent outline-none [&::-webkit-search-cancel-button]:hidden ${cab ? "text-sm text-white placeholder:text-white/50" : "text-base text-ink placeholder:text-muted"}`}
        />
        {q && (
          <button type="button" onClick={() => setQ("")} aria-label={t.limpar} className={`shrink-0 w-8 h-8 rounded-full transition-colors ${cab ? "text-white/60 hover:text-white" : "text-muted hover:text-ink hover:bg-line/60"}`}>
            ✕
          </button>
        )}
      </div>

      {aberto && (
        <div className="absolute z-50 left-0 right-0 mt-2 rounded-3xl bg-card border border-line shadow-book overflow-hidden">
          {resultados.length > 0 ? (
            <ul id={`${id}-lista`} role="listbox" className="flex flex-col p-2">
              {resultados.map((r, i) => (
                <li key={r.url} role="option" aria-selected={i === ativo}>
                  <Link
                    href={r.url}
                    onMouseEnter={() => setAtivo(i)}
                    className={`flex items-center justify-between gap-4 h-12 px-4 rounded-2xl text-base transition-colors ${
                      i === ativo ? "bg-violet-soft text-violet" : "text-ink"
                    }`}
                  >
                    <span className="font-semibold truncate">{r.nome}</span>
                    <span className="text-xs text-muted shrink-0">{r.grupo}</span>
                  </Link>
                </li>
              ))}
            </ul>
          ) : (
            <p className="px-6 py-4 text-sm text-muted">{t.nenhuma}</p>
          )}
        </div>
      )}
    </div>
  );
}
