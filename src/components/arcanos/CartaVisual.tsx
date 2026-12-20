// Carta desenhada só com CSS (a loja não tem as imagens das 22 cartas).
// Mostra o número romano e o nome, no visual escuro com dourado da loja.
const TAMANHOS = {
  sm: { box: "w-16 sm:w-20 p-1 rounded-xl", inner: "rounded-lg py-2 px-1 gap-1", num: "text-xs", orn: "w-6 h-6 text-[10px]", nome: "text-[7px] sm:text-[8px] tracking-[0.08em]" },
  md: { box: "w-24 sm:w-28 p-1.5 rounded-2xl", inner: "rounded-[10px] py-3 px-2 gap-2", num: "text-sm", orn: "w-8 h-8 text-xs", nome: "text-[9px] tracking-[0.12em]" },
  lg: { box: "w-44 xl:w-52 p-2 rounded-3xl", inner: "rounded-2xl py-6 px-3 gap-4", num: "text-xl", orn: "w-16 h-16 text-2xl", nome: "text-xs tracking-[0.16em]" },
} as const;

export default function CartaVisual({
  romano,
  nome,
  size = "md",
  src,
  alt = "",
}: {
  romano: string;
  nome: string;
  size?: keyof typeof TAMANHOS;
  /** Imagem da carta (Rider-Waite). Sem ela, mostra a carta desenhada em CSS. */
  src?: string | null;
  alt?: string;
}) {
  const s = TAMANHOS[size];
  if (src) {
    return (
      <img
        src={src}
        alt={alt}
        loading={size === "lg" ? "eager" : "lazy"}
        className={`${s.box.replace(/p-[\d.]+/, "p-0")} aspect-[7/12] object-cover bg-ink shadow-book shrink-0`}
      />
    );
  }
  return (
    <div aria-hidden="true" className={`${s.box} aspect-[7/12] bg-ink shadow-book shrink-0`}>
      <div
        className={`${s.inner} h-full w-full border border-amber/50 flex flex-col items-center justify-between text-center`}
      >
        <span className={`${s.num} font-display font-bold text-amber tracking-[0.12em]`}>{romano}</span>
        <span
          className={`${s.orn} rounded-full border border-amber/40 bg-white/5 inline-flex items-center justify-center text-amber`}
        >
          ✦
        </span>
        <span className={`${s.nome} uppercase font-semibold text-white leading-tight`}>{nome}</span>
      </div>
    </div>
  );
}
