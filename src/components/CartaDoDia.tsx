"use client";

import { useState, type FormEvent } from "react";
import { useRouter } from "next/navigation";
import type { Lang } from "@/lib/i18n";

// Bloco de assinatura "Receba uma carta de tarot por dia" (modelo do Darlan, Frame 9).
// Passo 1: o e-mail vai para /api/carta-do-dia (Supabase + lista do Brevo).
// Passo 2 (v36): a pessoa segue para /carta-do-dia, onde preenche nome e data de nascimento.

const TEXT = {
  pt: {
    titulo: "Receba uma carta de tarot por dia",
    sub: "Descubra qual energia terá seu dia",
    placeholder: "Insira seu email",
    rotuloEmail: "Seu e-mail",
    botao: "Assinar gratuitamente",
    enviando: "Enviando...",
    sucesso: "Pronto, sua inscrição foi feita. As cartas vão chegar no seu e-mail.",
    emailInvalido: "Digite um e-mail válido.",
    erro: "Não deu para fazer sua inscrição agora. Tente de novo em alguns minutos.",
    altCartas: "Cartas O Louco e O Mundo do tarô Rider-Waite",
  },
  es: {
    titulo: "Recibe una carta de tarot al día",
    sub: "Descubre qué energía tendrá tu día",
    placeholder: "Escribe tu email",
    rotuloEmail: "Tu correo",
    botao: "Suscribirme gratis",
    enviando: "Enviando...",
    sucesso: "Listo, ya estás suscrito. Las cartas llegarán a tu correo.",
    emailInvalido: "Escribe un correo válido.",
    erro: "No pudimos completar tu suscripción. Inténtalo de nuevo en unos minutos.",
    altCartas: "Cartas El Loco y El Mundo del tarot Rider-Waite",
  },
} as const;

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

type Status = "idle" | "loading" | "success" | "error";

export default function CartaDoDia({ lang }: { lang: Lang }) {
  const t = TEXT[lang];
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [website, setWebsite] = useState(""); // campo-isca contra robôs (fica escondido)
  const [status, setStatus] = useState<Status>("idle");
  const [message, setMessage] = useState("");

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    if (status === "loading") return;
    const value = email.trim();
    if (!EMAIL_RE.test(value)) {
      setStatus("error");
      setMessage(t.emailInvalido);
      return;
    }
    setStatus("loading");
    setMessage("");
    try {
      const res = await fetch("/api/carta-do-dia", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email: value, lang, website }),
      });
      if (res.ok) {
        const data = await res.json().catch(() => ({}));
        // Com o token, segue para o passo 2 (nome e nascimento)
        if (typeof data?.token === "string" && data.token) {
          router.push(`/carta-do-dia?t=${encodeURIComponent(data.token)}&lang=${lang}`);
          return;
        }
        setStatus("success");
        setMessage(t.sucesso);
        setEmail("");
        return;
      }
      const data = await res.json().catch(() => ({}));
      setStatus("error");
      setMessage(data?.code === "invalid_email" ? t.emailInvalido : t.erro);
    } catch {
      setStatus("error");
      setMessage(t.erro);
    }
  }

  const loading = status === "loading";

  return (
    <section
      id="carta-do-dia"
      aria-labelledby="carta-do-dia-titulo"
      className="relative bg-[#63356B] mt-16 lg:mt-32"
    >
      <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-8 pt-12 sm:pt-16 lg:py-16 flex flex-col">
        {/* Texto + formulário */}
        <div className="w-full lg:max-w-[50%] xl:max-w-[560px] flex flex-col gap-8 lg:gap-12">
          <div className="flex flex-col gap-2 sm:gap-3">
            <h2
              id="carta-do-dia-titulo"
              className="font-display font-bold text-3xl sm:text-4xl xl:text-[40px] leading-tight text-white"
            >
              {t.titulo}
            </h2>
            <p className="text-lg sm:text-xl lg:text-2xl leading-snug text-white">{t.sub}</p>
          </div>

          <div className="flex flex-col gap-3">
            {status === "success" ? (
              <p
                role="status"
                className="inline-flex items-center gap-3 self-start rounded-2xl bg-white/10 px-6 py-4 text-base text-white"
              >
                <span aria-hidden="true" className="w-6 h-6 shrink-0 rounded-full bg-[#EDB240] text-[#583C05] inline-flex items-center justify-center text-sm font-bold">
                  ✓
                </span>
                {message}
              </p>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="flex flex-col sm:flex-row lg:flex-col xl:flex-row gap-3 sm:gap-4 lg:gap-3 xl:gap-4">
                <label htmlFor="carta-do-dia-email" className="sr-only">
                  {t.rotuloEmail}
                </label>
                <input
                  id="carta-do-dia-email"
                  type="email"
                  name="email"
                  inputMode="email"
                  autoComplete="email"
                  required
                  value={email}
                  onChange={(e) => {
                    setEmail(e.target.value);
                    if (status === "error") setStatus("idle");
                  }}
                  placeholder={t.placeholder}
                  aria-invalid={status === "error"}
                  aria-describedby={message ? "carta-do-dia-msg" : undefined}
                  className="w-full sm:flex-1 lg:flex-none xl:flex-1 min-w-0 h-14 sm:h-16 rounded-full bg-white px-6 text-base sm:text-lg text-ink placeholder:text-[#8A8A8A] focus:outline-none focus-visible:ring-4 focus-visible:ring-[#EDB240]/60"
                />
                {/* Campo-isca: pessoas não veem; robôs costumam preencher */}
                <input
                  type="text"
                  name="website"
                  tabIndex={-1}
                  autoComplete="off"
                  value={website}
                  onChange={(e) => setWebsite(e.target.value)}
                  className="hidden"
                  aria-hidden="true"
                />
                <button
                  type="submit"
                  disabled={loading}
                  className="w-full sm:w-auto lg:w-full xl:w-auto shrink-0 h-14 sm:h-16 px-8 rounded-full bg-[#EDB240] text-[#583C05] text-base sm:text-lg font-medium whitespace-nowrap hover:bg-[#E0A231] disabled:opacity-70 focus:outline-none focus-visible:ring-4 focus-visible:ring-white/60 transition-colors"
                >
                  {loading ? t.enviando : t.botao}
                </button>
              </form>
            )}
            {status === "error" && message && (
              <p id="carta-do-dia-msg" role="alert" className="px-6 text-sm text-[#FFD98A]">
                {message}
              </p>
            )}
          </div>
        </div>

        {/* Cartas no celular e tablet: sobem pela base da faixa */}
        <img
          src="/images/carta-do-dia-cartas.webp"
          alt=""
          aria-hidden="true"
          width={635}
          height={528}
          loading="lazy"
          className="lg:hidden block w-[84%] max-w-[360px] mx-auto mt-12 sm:mt-16 pointer-events-none select-none"
        />
      </div>

      {/* Cartas no computador: saem por cima da faixa, presas na base */}
      <img
        src="/images/carta-do-dia-cartas.webp"
        alt={t.altCartas}
        width={635}
        height={528}
        loading="lazy"
        className="hidden lg:block absolute bottom-0 right-4 xl:right-[max(16px,calc(50%-608px))] h-[124%] w-[calc(50%-48px)] xl:w-[560px] object-contain object-right-bottom pointer-events-none select-none"
      />
    </section>
  );
}
