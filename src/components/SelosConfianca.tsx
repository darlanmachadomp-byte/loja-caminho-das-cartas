import type { Lang } from "@/lib/i18n";

// Selos com ícones logo abaixo dos banners da home (v43; garantia incluída na v46).
const SELOS = {
  pt: [
    { titulo: "Compra segura pela Stripe", texto: "Pagamento criptografado. A loja nunca vê os dados do seu cartão.", icone: "cadeado" },
    { titulo: "Envio imediato após pagamento", texto: "O PDF fica em Minha Conta assim que o pagamento é confirmado.", icone: "envio" },
    { titulo: "Garantia de 7 dias", texto: "Se não gostar, devolvemos o valor integral, sem perguntas.", icone: "escudo" },
    { titulo: "Pronto para imprimir", texto: "Arquivos em PDF para ler na tela ou imprimir em casa.", icone: "impressora" },
  ],
  es: [
    { titulo: "Compra segura con Stripe", texto: "Pago cifrado. La tienda nunca ve los datos de tu tarjeta.", icone: "cadeado" },
    { titulo: "Envío inmediato tras el pago", texto: "El PDF queda en Mi Cuenta en cuanto se confirma el pago.", icone: "envio" },
    { titulo: "Garantía de 7 días", texto: "Si no te gusta, te devolvemos el importe total, sin preguntas.", icone: "escudo" },
    { titulo: "Listo para imprimir", texto: "Archivos en PDF para leer en pantalla o imprimir en casa.", icone: "impressora" },
  ],
} as const;

const ICONES: Record<string, string> = {
  cadeado: "M7 11V8a5 5 0 0 1 10 0v3 M5 11h14v10H5z M12 15v2",
  envio: "M22 2 11 13 M22 2l-7 20-4-9-9-4z",
  escudo: "M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z M9 12l2 2 4-4",
  impressora: "M6 9V3h12v6 M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2 M6 14h12v7H6z",
};

export default function SelosConfianca({ lang }: { lang: Lang }) {
  return (
    <section aria-label={lang === "es" ? "Garantías de compra" : "Garantias de compra"} className="bg-card border-b border-line">
      <ul className="max-w-6xl mx-auto px-4 sm:px-8 py-12 sm:py-16 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-12">
        {SELOS[lang].map((s) => (
          <li key={s.titulo} className="flex items-start gap-4">
            <span className="w-12 h-12 shrink-0 rounded-2xl bg-violet-soft text-violet inline-flex items-center justify-center">
              <svg aria-hidden="true" viewBox="0 0 24 24" className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                <path d={ICONES[s.icone]} />
              </svg>
            </span>
            <span className="flex flex-col gap-1">
              <span className="font-display font-bold text-base text-ink">{s.titulo}</span>
              <span className="text-sm leading-relaxed text-muted">{s.texto}</span>
            </span>
          </li>
        ))}
      </ul>
    </section>
  );
}
