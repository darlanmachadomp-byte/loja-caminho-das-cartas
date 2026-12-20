import type { Lang } from "@/lib/i18n";

// Selos de confiança perto do botão de pagar (v39): pagamento seguro, garantia, entrega do PDF e bandeiras.
const TEXTO = {
  pt: { seguro: "Pagamento seguro pela Stripe", garantia: "Garantia de 7 dias", entrega: "PDF liberado na hora" },
  es: { seguro: "Pago seguro con Stripe", garantia: "Garantía de 7 días", entrega: "PDF disponible al instante" },
};
const BANDEIRAS = ["Visa", "Mastercard", "Amex", "Elo"];

function Icone({ d }: { d: string }) {
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24" className="w-4 h-4 shrink-0 text-violet" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d={d} />
    </svg>
  );
}

export default function SelosPagamento({ lang, compacto = false }: { lang: Lang; compacto?: boolean }) {
  const t = TEXTO[lang];
  return (
    <div className="flex flex-col gap-4">
      <ul className={`grid gap-2 text-xs text-ink/80 ${compacto ? "grid-cols-1" : "grid-cols-1 sm:grid-cols-3"}`}>
        <li className="flex items-center gap-2">
          <Icone d="M6 11V8a6 6 0 0 1 12 0v3M5 11h14v10H5z" />
          {t.seguro}
        </li>
        <li className="flex items-center gap-2">
          <Icone d="M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6z M9 12l2 2 4-4" />
          {t.garantia}
        </li>
        <li className="flex items-center gap-2">
          <Icone d="M12 4v11m0 0l-4-4m4 4l4-4M5 20h14" />
          {t.entrega}
        </li>
      </ul>
      <ul aria-label={lang === "es" ? "Tarjetas aceptadas" : "Cartões aceitos"} className="flex flex-wrap items-center gap-2">
        {BANDEIRAS.map((b) => (
          <li key={b} className="inline-flex items-center h-7 px-3 rounded-md border border-line bg-paper text-[11px] font-bold tracking-wide text-ink/70">
            {b}
          </li>
        ))}
      </ul>
    </div>
  );
}
