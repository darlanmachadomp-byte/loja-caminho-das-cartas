"use client";

import { useEffect, useState, type FormEvent } from "react";
import Link from "next/link";
import { useLang } from "@/lib/i18n";
import MolduraCartaDoDia from "@/components/cartaDoDia/MolduraCartaDoDia";

// Passo 2 da carta do dia: depois de deixar o e-mail no bloco da página inicial,
// a pessoa chega aqui (/carta-do-dia?t=...) para preencher nome completo e data de nascimento.
// Ao enviar, aparece o agradecimento e a primeira carta sai na hora para o e-mail.

const TEXT = {
  pt: {
    rotulo: "Carta do dia",
    titulo: "Falta pouco para a sua primeira carta",
    sub: "Conte como podemos te chamar. Assim que você enviar, a sua carta chega no seu e-mail.",
    nome: "Nome completo",
    nomePlaceholder: "Seu nome completo",
    nascimento: "Data de nascimento",
    botao: "Receber minha carta",
    enviando: "Enviando...",
    privacidade: "Usamos seus dados só para enviar a carta do dia. Você pode cancelar quando quiser.",
    linkPrivacidade: "Política de privacidade",
    nomeInvalido: "Escreva seu nome completo.",
    nascimentoInvalido: "Confira a data de nascimento.",
    erro: "Não deu para salvar agora. Tente de novo em alguns minutos.",
    tokenInvalido: "Não encontramos a sua inscrição. Volte à página inicial e deixe seu e-mail de novo.",
    voltarInicio: "Ir para a página inicial",
    obrigado: (nome: string) => (nome ? `Obrigado, ${nome}!` : "Obrigado!"),
    olheEmail: "Sua primeira carta já está a caminho. Dê uma olhada no seu e-mail.",
    olheEmailDepois: "Sua inscrição está feita. Sua primeira carta chega amanhã de manhã no seu e-mail.",
    dicaSpam: "Se não aparecer em alguns minutos, procure também na caixa de spam ou na aba Promoções.",
    verCartas: "Conhecer o significado das cartas",
    voltarLoja: "Voltar para a loja",
  },
  es: {
    rotulo: "Carta del día",
    titulo: "Falta poco para tu primera carta",
    sub: "Cuéntanos cómo te llamas. En cuanto lo envíes, tu carta llegará a tu correo.",
    nome: "Nombre completo",
    nomePlaceholder: "Tu nombre completo",
    nascimento: "Fecha de nacimiento",
    botao: "Recibir mi carta",
    enviando: "Enviando...",
    privacidade: "Usamos tus datos solo para enviarte la carta del día. Puedes cancelar cuando quieras.",
    linkPrivacidade: "Política de privacidad",
    nomeInvalido: "Escribe tu nombre completo.",
    nascimentoInvalido: "Revisa la fecha de nacimiento.",
    erro: "No pudimos guardar ahora. Inténtalo de nuevo en unos minutos.",
    tokenInvalido: "No encontramos tu suscripción. Vuelve a la página principal y deja tu correo otra vez.",
    voltarInicio: "Ir a la página principal",
    obrigado: (nome: string) => (nome ? `¡Gracias, ${nome}!` : "¡Gracias!"),
    olheEmail: "Tu primera carta ya está en camino. Echa un vistazo a tu correo.",
    olheEmailDepois: "Tu suscripción está lista. Tu primera carta llegará mañana por la mañana a tu correo.",
    dicaSpam: "Si no aparece en unos minutos, busca también en la carpeta de spam o en la pestaña Promociones.",
    verCartas: "Conocer el significado de las cartas",
    voltarLoja: "Volver a la tienda",
  },
} as const;

type Estado = "carregando" | "form" | "enviando" | "pronto" | "sem-token";

function hojeLocal(): string {
  const d = new Date();
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
}

export default function CadastroCartaDoDia() {
  const [lang, setLang] = useLang();
  const t = TEXT[lang];
  const [token, setToken] = useState("");
  const [estado, setEstado] = useState<Estado>("carregando");
  const [nome, setNome] = useState("");
  const [nascimento, setNascimento] = useState("");
  const [website, setWebsite] = useState(""); // campo-isca contra robôs
  const [erro, setErro] = useState("");
  const [primeiroNome, setPrimeiroNome] = useState("");
  const [enviado, setEnviado] = useState(true);

  useEffect(() => {
    const t = new URLSearchParams(window.location.search).get("t") || "";
    setToken(t);
    setEstado(t ? "form" : "sem-token");
  }, []);

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    if (estado === "enviando") return;
    if (nome.trim().split(/\s+/).join("").length < 2) {
      setErro(t.nomeInvalido);
      return;
    }
    if (!nascimento) {
      setErro(t.nascimentoInvalido);
      return;
    }
    setEstado("enviando");
    setErro("");
    try {
      const res = await fetch("/api/carta-do-dia/cadastro", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ token, nome, nascimento, website }),
      });
      const data = await res.json().catch(() => ({}));
      if (res.ok && data?.ok) {
        setPrimeiroNome(typeof data.primeiroNome === "string" ? data.primeiroNome : "");
        setEnviado(data.enviado !== false);
        setEstado("pronto");
        return;
      }
      if (data?.code === "token_invalido") {
        setEstado("sem-token");
        return;
      }
      setEstado("form");
      setErro(
        data?.code === "nome_invalido" ? t.nomeInvalido : data?.code === "nascimento_invalido" ? t.nascimentoInvalido : t.erro,
      );
    } catch {
      setEstado("form");
      setErro(t.erro);
    }
  }

  const inputClass =
    "w-full h-14 rounded-full bg-white border border-line px-6 text-base text-ink placeholder:text-[#8A8A8A] focus:outline-none focus-visible:ring-4 focus-visible:ring-[#EDB240]/60";

  return (
    <MolduraCartaDoDia lang={lang} onLangChange={setLang}>
      {estado === "carregando" && <div className="h-64" aria-hidden="true" />}

      {estado === "sem-token" && (
        <div className="flex flex-col items-center text-center gap-8">
          <p className="text-base leading-relaxed text-muted">{t.tokenInvalido}</p>
          <Link
            href="/#carta-do-dia"
            className="h-14 px-8 inline-flex items-center rounded-full bg-[#EDB240] text-[#583C05] font-semibold hover:bg-[#E0A231]"
          >
            {t.voltarInicio}
          </Link>
        </div>
      )}

      {(estado === "form" || estado === "enviando") && (
        <form onSubmit={handleSubmit} noValidate className="flex flex-col gap-8">
          <div className="flex flex-col gap-3">
            <span className="text-xs font-bold tracking-[0.2em] uppercase text-gold">{t.rotulo}</span>
            <h1 className="font-display font-bold text-3xl sm:text-4xl leading-tight text-ink">{t.titulo}</h1>
            <p className="text-base leading-relaxed text-muted">{t.sub}</p>
          </div>

          <div className="flex flex-col gap-6">
            <div className="flex flex-col gap-2">
              <label htmlFor="cdd-nome" className="px-2 text-sm font-semibold text-ink">
                {t.nome}
              </label>
              <input
                id="cdd-nome"
                name="nome"
                type="text"
                autoComplete="name"
                required
                maxLength={120}
                value={nome}
                onChange={(e) => {
                  setNome(e.target.value);
                  setErro("");
                }}
                placeholder={t.nomePlaceholder}
                className={inputClass}
              />
            </div>
            <div className="flex flex-col gap-2">
              <label htmlFor="cdd-nascimento" className="px-2 text-sm font-semibold text-ink">
                {t.nascimento}
              </label>
              <input
                id="cdd-nascimento"
                name="nascimento"
                type="date"
                autoComplete="bday"
                required
                min="1900-01-01"
                max={hojeLocal()}
                value={nascimento}
                onChange={(e) => {
                  setNascimento(e.target.value);
                  setErro("");
                }}
                className={`${inputClass} appearance-none`}
              />
            </div>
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
          </div>

          <div className="flex flex-col gap-4">
            {erro && (
              <p role="alert" className="px-2 text-sm text-[#B3261E]">
                {erro}
              </p>
            )}
            <button
              type="submit"
              disabled={estado === "enviando"}
              className="w-full h-14 sm:h-16 rounded-full bg-[#EDB240] text-[#583C05] text-base sm:text-lg font-semibold hover:bg-[#E0A231] disabled:opacity-70 focus:outline-none focus-visible:ring-4 focus-visible:ring-[#63356B]/40 transition-colors"
            >
              {estado === "enviando" ? t.enviando : t.botao}
            </button>
            <p className="px-2 text-xs leading-relaxed text-muted text-center">
              {t.privacidade}{" "}
              <Link href="/privacidade" className="underline hover:text-ink">
                {t.linkPrivacidade}
              </Link>
            </p>
          </div>
        </form>
      )}

      {estado === "pronto" && (
        <div role="status" className="flex flex-col items-center text-center gap-8">
          <div className="w-16 h-16 rounded-full bg-[#EDB240] text-[#583C05] text-2xl font-bold flex items-center justify-center" aria-hidden="true">
            ✓
          </div>
          <div className="flex flex-col gap-3">
            <h1 className="font-display font-bold text-3xl sm:text-4xl leading-tight text-ink">{t.obrigado(primeiroNome)}</h1>
            <p className="text-lg leading-relaxed text-ink">{enviado ? t.olheEmail : t.olheEmailDepois}</p>
            {enviado && <p className="text-sm leading-relaxed text-muted">{t.dicaSpam}</p>}
          </div>
          <div className="w-full flex flex-col gap-3">
            <Link
              href={lang === "es" ? "/significado-de-las-cartas" : "/significado-das-cartas"}
              className="h-14 px-8 inline-flex items-center justify-center rounded-full bg-[#63356B] text-white font-semibold hover:bg-[#542C5B]"
            >
              {t.verCartas}
            </Link>
            <Link href="/" className="h-12 inline-flex items-center justify-center text-sm font-semibold text-muted hover:text-ink">
              {t.voltarLoja}
            </Link>
          </div>
        </div>
      )}
    </MolduraCartaDoDia>
  );
}
