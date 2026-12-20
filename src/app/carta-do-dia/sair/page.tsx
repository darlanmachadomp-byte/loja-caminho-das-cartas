"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useLang } from "@/lib/i18n";
import MolduraCartaDoDia from "@/components/cartaDoDia/MolduraCartaDoDia";

// Cancelar a carta do dia (link no rodapé de cada e-mail: /carta-do-dia/sair?t=...).
// Pede uma confirmação antes, para que programas que abrem links sozinhos não cancelem por engano.

const TEXT = {
  pt: {
    titulo: "Quer parar de receber a carta do dia?",
    sub: "Você deixa de receber o e-mail diário. Pode voltar quando quiser, deixando seu e-mail de novo na página inicial.",
    confirmar: "Sim, cancelar",
    manter: "Quero continuar recebendo",
    enviando: "Cancelando...",
    pronto: "Pronto, assinatura cancelada",
    prontoSub: "Você não vai mais receber a carta do dia. Obrigado por ter caminhado com a gente.",
    erro: "Não deu para cancelar agora. Tente de novo em alguns minutos.",
    invalido: "Este link de cancelamento não é válido. Use o link que está no rodapé de um dos e-mails.",
    voltarLoja: "Voltar para a loja",
  },
  es: {
    titulo: "¿Quieres dejar de recibir la carta del día?",
    sub: "Dejarás de recibir el correo diario. Puedes volver cuando quieras, dejando tu correo otra vez en la página principal.",
    confirmar: "Sí, cancelar",
    manter: "Quiero seguir recibiéndola",
    enviando: "Cancelando...",
    pronto: "Listo, suscripción cancelada",
    prontoSub: "Ya no recibirás la carta del día. Gracias por haber caminado con nosotros.",
    erro: "No pudimos cancelar ahora. Inténtalo de nuevo en unos minutos.",
    invalido: "Este enlace de cancelación no es válido. Usa el enlace que aparece al pie de uno de los correos.",
    voltarLoja: "Volver a la tienda",
  },
} as const;

type Estado = "carregando" | "pergunta" | "enviando" | "pronto" | "invalido";

export default function SairCartaDoDia() {
  const [lang, setLang] = useLang();
  const t = TEXT[lang];
  const [token, setToken] = useState("");
  const [estado, setEstado] = useState<Estado>("carregando");
  const [erro, setErro] = useState("");

  useEffect(() => {
    const valor = new URLSearchParams(window.location.search).get("t") || "";
    setToken(valor);
    setEstado(valor ? "pergunta" : "invalido");
  }, []);

  async function cancelar() {
    if (estado === "enviando") return;
    setEstado("enviando");
    setErro("");
    try {
      const res = await fetch("/api/carta-do-dia/sair", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ token }),
      });
      const data = await res.json().catch(() => ({}));
      if (res.ok && data?.ok) {
        setEstado("pronto");
        return;
      }
      if (data?.code === "token_invalido") {
        setEstado("invalido");
        return;
      }
      setEstado("pergunta");
      setErro(t.erro);
    } catch {
      setEstado("pergunta");
      setErro(t.erro);
    }
  }

  return (
    <MolduraCartaDoDia lang={lang} onLangChange={setLang}>
      {estado === "carregando" && <div className="h-48" aria-hidden="true" />}

      {(estado === "pergunta" || estado === "enviando") && (
        <div className="flex flex-col gap-8">
          <div className="flex flex-col gap-3">
            <h1 className="font-display font-bold text-3xl leading-tight text-ink">{t.titulo}</h1>
            <p className="text-base leading-relaxed text-muted">{t.sub}</p>
          </div>
          <div className="flex flex-col gap-3">
            {erro && (
              <p role="alert" className="px-2 text-sm text-[#B3261E]">
                {erro}
              </p>
            )}
            <button
              type="button"
              onClick={cancelar}
              disabled={estado === "enviando"}
              className="w-full h-14 rounded-full bg-ink text-white font-semibold hover:bg-ink-soft disabled:opacity-70"
            >
              {estado === "enviando" ? t.enviando : t.confirmar}
            </button>
            <Link href="/" className="w-full h-14 inline-flex items-center justify-center rounded-full border border-line text-ink font-semibold hover:bg-white">
              {t.manter}
            </Link>
          </div>
        </div>
      )}

      {estado === "pronto" && (
        <div role="status" className="flex flex-col gap-8 text-center items-center">
          <div className="flex flex-col gap-3">
            <h1 className="font-display font-bold text-3xl leading-tight text-ink">{t.pronto}</h1>
            <p className="text-base leading-relaxed text-muted">{t.prontoSub}</p>
          </div>
          <Link href="/" className="h-14 px-8 inline-flex items-center rounded-full bg-[#EDB240] text-[#583C05] font-semibold hover:bg-[#E0A231]">
            {t.voltarLoja}
          </Link>
        </div>
      )}

      {estado === "invalido" && (
        <div className="flex flex-col gap-8 text-center items-center">
          <p className="text-base leading-relaxed text-muted">{t.invalido}</p>
          <Link href="/" className="h-14 px-8 inline-flex items-center rounded-full bg-[#EDB240] text-[#583C05] font-semibold hover:bg-[#E0A231]">
            {t.voltarLoja}
          </Link>
        </div>
      )}
    </MolduraCartaDoDia>
  );
}
