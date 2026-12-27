// Estilos da Minha conta. Espaços em múltiplos de 4 e cantos concêntricos:
// painel com raio 32 e respiro 24 (40 e 32 a partir do sm), então o que encosta
// nos cantos de dentro (campos e botões) fica com raio 8.
export const painel =
  "rounded-[32px] sm:rounded-[40px] bg-card border border-line p-6 sm:p-8 flex flex-col gap-8";
export const blocoTitulo = "flex flex-col gap-2";
export const titulo = "font-display font-bold text-2xl text-ink";
export const subtitulo = "text-sm leading-relaxed text-muted";
export const tituloBloco = "font-display font-bold text-lg text-ink";
export const rotulo = "text-sm font-semibold text-ink";
export const campo =
  "h-12 w-full rounded-lg border border-line bg-white px-4 text-base sm:text-sm text-ink placeholder:text-muted/70 focus:outline-none focus:border-violet focus:ring-2 focus:ring-violet/20 disabled:bg-paper disabled:text-muted";
export const botaoPrimario =
  "inline-flex h-12 items-center justify-center gap-2 rounded-lg bg-ink px-6 text-sm font-bold text-white transition-colors hover:bg-ink-soft disabled:cursor-not-allowed disabled:opacity-50";
export const botaoSecundario =
  "inline-flex h-12 items-center justify-center gap-2 rounded-lg border border-line bg-white px-6 text-sm font-bold text-ink transition-colors hover:border-ink disabled:cursor-not-allowed disabled:opacity-50";
export const botaoTexto =
  "inline-flex h-12 items-center justify-center rounded-lg px-4 text-sm font-semibold text-muted transition-colors hover:text-ink";
export const divisor = "border-t border-line";
export const linkTexto = "font-semibold text-ink underline underline-offset-4 hover:text-violet";

export type Aviso = { tipo: "ok" | "erro"; texto: string } | null;

export function classeAviso(a: NonNullable<Aviso>): string {
  return a.tipo === "ok"
    ? "rounded-lg bg-violet-soft px-4 py-3 text-sm text-ink"
    : "rounded-lg bg-rosa/30 px-4 py-3 text-sm text-ink";
}
