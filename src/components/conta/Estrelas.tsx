"use client";

import { StarIcon } from "@/components/Icons";

/** Estrelas só para mostrar a nota */
export function EstrelasNota({ nota, tamanho = "w-4 h-4", rotulo }: { nota: number; tamanho?: string; rotulo: string }) {
  return (
    <span className="inline-flex items-center gap-1 text-amber-dark" role="img" aria-label={rotulo}>
      {[1, 2, 3, 4, 5].map((n) => (
        <StarIcon key={n} className={`${tamanho} ${n <= nota ? "" : "opacity-25"}`} />
      ))}
    </span>
  );
}

/** Estrelas para escolher a nota (botões de 48px, bons de tocar no celular) */
export function EstrelasEscolha({
  nota,
  onChange,
  rotuloGrupo,
  rotuloEstrela,
}: {
  nota: number;
  onChange: (n: number) => void;
  rotuloGrupo: string;
  rotuloEstrela: (n: number) => string;
}) {
  return (
    <div role="radiogroup" aria-label={rotuloGrupo} className="flex items-center gap-1">
      {[1, 2, 3, 4, 5].map((n) => (
        <button
          key={n}
          type="button"
          role="radio"
          aria-checked={nota === n}
          aria-label={rotuloEstrela(n)}
          onClick={() => onChange(n)}
          className={`flex h-12 w-12 items-center justify-center rounded-lg transition-colors hover:bg-paper ${
            n <= nota ? "text-amber-dark" : "text-ink/20"
          }`}
        >
          <StarIcon className="h-8 w-8" />
        </button>
      ))}
    </div>
  );
}
