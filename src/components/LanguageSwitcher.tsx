"use client";

import { Lang } from "@/lib/i18n";

export default function LanguageSwitcher({
  lang,
  onChange,
  tone = "dark",
}: {
  lang: Lang;
  onChange: (l: Lang) => void;
  /** "dark" = sobre fundo escuro (cabeçalho); "light" = sobre fundo claro */
  tone?: "dark" | "light";
}) {
  const idle = tone === "dark" ? "text-white/70 hover:text-white" : "text-muted hover:text-ink";
  const btn = (code: Lang, label: string, title: string) => (
    <button
      type="button"
      onClick={() => onChange(code)}
      aria-pressed={lang === code}
      className={`h-8 min-w-[32px] px-2 rounded-full transition-colors ${
        lang === code ? "bg-amber text-ink" : idle
      }`}
      title={title}
    >
      {label}
    </button>
  );
  return (
    <div
      role="group"
      aria-label="Selecionar idioma / Seleccionar idioma"
      className={`inline-flex items-center rounded-full border p-1 text-xs font-bold tracking-wide ${tone === "dark" ? "border-white/20" : "border-line bg-card"}`}
    >
      {btn("pt", "PT", "Português")}
      {btn("es", "ES", "Español")}
    </div>
  );
}
