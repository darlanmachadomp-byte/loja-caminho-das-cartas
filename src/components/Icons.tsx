type P = { className?: string };

export function BagIcon({ className = "w-5 h-5" }: P) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
      <path d="M5 8h14l-1 12H6L5 8Z" />
      <path d="M9 8V6a3 3 0 0 1 6 0v2" />
    </svg>
  );
}

export function UserIcon({ className = "w-5 h-5" }: P) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
      <circle cx="12" cy="8" r="4" />
      <path d="M4 21a8 8 0 0 1 16 0" />
    </svg>
  );
}

export function ArrowIcon({ className = "w-4 h-4" }: P) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
      <path d="M5 12h14M13 6l6 6-6 6" />
    </svg>
  );
}

export function SearchIcon({ className = "w-4 h-4" }: P) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
      <circle cx="11" cy="11" r="7" />
      <path d="m20 20-3.5-3.5" />
    </svg>
  );
}

export function CheckIcon({ className = "w-4 h-4" }: P) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
      <path d="m5 12 5 5 9-10" />
    </svg>
  );
}

export function StarIcon({ className = "w-4 h-4" }: P) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
      <path d="M12 2.8l2.8 5.9 6.4.8-4.7 4.4 1.2 6.4L12 17.2l-5.7 3.1 1.2-6.4L2.8 9.5l6.4-.8L12 2.8Z" />
    </svg>
  );
}

export function DownloadIcon({ className = "w-5 h-5" }: P) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
      <path d="M12 4v11M7 10l5 5 5-5M5 20h14" />
    </svg>
  );
}

export function LockIcon({ className = "w-5 h-5" }: P) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
      <rect x="5" y="11" width="14" height="9" rx="2" />
      <path d="M8 11V8a4 4 0 0 1 8 0v3" />
    </svg>
  );
}

export function ShieldIcon({ className = "w-5 h-5" }: P) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
      <path d="M12 3 5 6v6c0 4.5 3 7.5 7 9 4-1.5 7-4.5 7-9V6l-7-3Z" />
      <path d="m9 12 2 2 4-4" />
    </svg>
  );
}

export function CloseIcon({ className = "w-4 h-4" }: P) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" className={className} aria-hidden="true">
      <path d="M6 6l12 12M18 6 6 18" />
    </svg>
  );
}

/**
 * Fases da lua = categorias. Cada tema ganha uma fase; temas novos
 * (outras -mancias, oráculos etc.) recebem a próxima fase automaticamente.
 */
export function MoonIcon({ phase, className = "w-8 h-8" }: { phase: number; className?: string }) {
  const p = ((phase % 6) + 6) % 6;
  return (
    <svg viewBox="0 0 32 32" className={className} aria-hidden="true">
      <circle cx="16" cy="16" r="13" fill="none" stroke="currentColor" strokeWidth="2" />
      {p === 0 && <circle cx="16" cy="16" r="13" fill="currentColor" />}
      {p === 1 && <path d="M16 3a13 13 0 0 1 0 26a9 13 0 0 0 0-26Z" fill="currentColor" />}
      {p === 2 && <path d="M16 3a13 13 0 0 1 0 26Z" fill="currentColor" />}
      {p === 3 && <path d="M16 3a13 13 0 0 1 0 26a6 13 0 0 1 0-26Z" fill="currentColor" />}
      {p === 5 && <path d="M16 7.5l2.4 6.1 6.1 2.4-6.1 2.4-2.4 6.1-2.4-6.1-6.1-2.4 6.1-2.4Z" fill="currentColor" />}
    </svg>
  );
}

const CATEGORY_ORDER = ["Tarot", "Quiromancia", "Numerologia", "Cristais & Ferramentas", "Combo", "Astrologia", "Espiritualidade"];
export function categoryPhase(cat: string): number {
  const i = CATEGORY_ORDER.indexOf(cat);
  if (i >= 0) return i;
  // Temas futuros: fase estável a partir do nome
  return [...cat].reduce((a, c) => a + c.charCodeAt(0), 0) % 6;
}

/**
 * Ícone de cada tema da loja (mesmo traço em todos). Temas novos usam a estrela
 * até ganharem um desenho próprio.
 */
function TarotGlyph() {
  return (
    <>
      <rect x="5" y="2.5" width="14" height="19" rx="2" />
      <path d="M12 7.5l1.2 3.3 3.3 1.2-3.3 1.2L12 16.5l-1.2-3.3L7.5 12l3.3-1.2Z" />
    </>
  );
}
function NumberGlyph() {
  return (
    <>
      <circle cx="12" cy="12" r="9.5" />
      <path d="M8.5 7.5h7l-4.5 9.5" />
      <path d="M9.5 12.5h5" />
    </>
  );
}
function HandGlyph() {
  return (
    <>
      <path d="M18 11V6a2 2 0 0 0-4 0" />
      <path d="M14 10V4a2 2 0 0 0-4 0v2" />
      <path d="M10 10.5V6a2 2 0 0 0-4 0v8" />
      <path d="M18 8a2 2 0 1 1 4 0v6a8 8 0 0 1-8 8h-2c-2.8 0-4.5-.86-6-2.34l-3.6-3.6a2 2 0 0 1 2.83-2.83L7 15" />
    </>
  );
}
function CrystalGlyph() {
  return (
    <>
      <path d="M6 3h12l4 6-10 13L2 9Z" />
      <path d="M11 3 8 9l4 13 4-13-3-6" />
      <path d="M2 9h20" />
    </>
  );
}
function AstroGlyph() {
  return (
    <>
      <circle cx="12" cy="12" r="5.5" />
      <ellipse cx="12" cy="12" rx="10.5" ry="3.6" transform="rotate(-24 12 12)" />
    </>
  );
}
function SpiritGlyph() {
  return (
    <>
      <path d="M14.5 3.5a8.5 8.5 0 1 0 6 14.4A7 7 0 0 1 14.5 3.5Z" />
      <path d="M18.5 4.5l.7 1.8 1.8.7-1.8.7-.7 1.8-.7-1.8-1.8-.7 1.8-.7Z" />
    </>
  );
}
function SparkGlyph() {
  return <path d="M12 3l2.2 6.8L21 12l-6.8 2.2L12 21l-2.2-6.8L3 12l6.8-2.2Z" />;
}

export function CategoryIcon({ cat, className = "w-8 h-8" }: { cat: string; className?: string }) {
  const common = {
    viewBox: "0 0 24 24",
    className,
    fill: "none",
    stroke: "currentColor",
    strokeWidth: 1.75,
    strokeLinecap: "round" as const,
    strokeLinejoin: "round" as const,
    "aria-hidden": true,
  };
  if (cat === "Combo") {
    return (
      <svg {...common} viewBox="0 0 50 18">
        <g transform="translate(0 0.6) scale(0.7)" strokeWidth={2.5}><TarotGlyph /></g>
        <g transform="translate(16.6 0.6) scale(0.7)" strokeWidth={2.5}><AstroGlyph /></g>
        <g transform="translate(33.2 0.6) scale(0.7)" strokeWidth={2.5}><CrystalGlyph /></g>
      </svg>
    );
  }
  return (
    <svg {...common}>
      {cat === "Tarot" ? (
        <TarotGlyph />
      ) : cat === "Numerologia" ? (
        <NumberGlyph />
      ) : cat === "Quiromancia" ? (
        <HandGlyph />
      ) : cat === "Cristais & Ferramentas" ? (
        <CrystalGlyph />
      ) : cat === "Astrologia" ? (
        <AstroGlyph />
      ) : cat === "Espiritualidade" ? (
        <SpiritGlyph />
      ) : (
        <SparkGlyph />
      )}
    </svg>
  );
}
