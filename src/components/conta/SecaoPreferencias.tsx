"use client";

import { useState } from "react";
import type { Lang } from "@/lib/i18n";
import MensagemAviso from "./MensagemAviso";
import {
  blocoTitulo,
  botaoPrimario,
  campo,
  divisor,
  painel,
  rotulo,
  subtitulo,
  titulo,
  tituloBloco,
  type Aviso,
} from "./estilos";
import type { ContextoConta, EstadoCarta } from "./tipos";

// Preferências: idioma e o tarô diário por e-mail (liga e desliga).
export default function SecaoPreferencias({
  ctx,
  carta,
  nomeSugerido,
  onIdioma,
  onCarta,
}: {
  ctx: ContextoConta;
  carta: EstadoCarta | null;
  nomeSugerido: string;
  onIdioma: (l: Lang) => Promise<boolean>;
  onCarta: (c: EstadoCarta) => void;
}) {
  const { t, lang } = ctx;
  const [avisoIdioma, setAvisoIdioma] = useState<Aviso>(null);
  const [avisoCarta, setAvisoCarta] = useState<Aviso>(null);
  const [ocupado, setOcupado] = useState(false);
  const [pedirDados, setPedirDados] = useState(false);
  const [nome, setNome] = useState(nomeSugerido);
  const [nascimento, setNascimento] = useState("");

  const ligada = carta?.status === "ativo";

  async function escolherIdioma(l: Lang) {
    if (l === lang) return;
    setAvisoIdioma(null);
    const ok = await onIdioma(l);
    // O texto já sai no idioma novo, porque a página troca junto
    setAvisoIdioma(ok ? { tipo: "ok", texto: l === "es" ? "Idioma actualizado." : "Idioma atualizado." } : null);
  }

  async function mudarCarta(ligar: boolean, dados?: { nome: string; nascimento: string }) {
    setAvisoCarta(null);
    if (ligar && !carta?.temDados && !dados) {
      setPedirDados(true);
      return;
    }
    if (ctx.demo) {
      onCarta({ status: ligar ? "ativo" : "saiu", temDados: carta?.temDados || Boolean(dados) });
      setPedirDados(false);
      setAvisoCarta({ tipo: "ok", texto: ligar ? t.cartaLigou : t.cartaDesligou });
      return;
    }
    if (!ctx.token) return;
    setOcupado(true);
    try {
      const res = await fetch("/api/conta/preferencias", {
        method: "POST",
        headers: { "content-type": "application/json", Authorization: `Bearer ${ctx.token}` },
        body: JSON.stringify({ acao: "carta", ligar, idioma: lang, ...dados }),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok || !data.ok) {
        const texto =
          data.code === "nome_invalido" ? t.nomeInvalido : data.code === "nascimento_invalido" ? t.nascimentoInvalido : t.erroCarta;
        setAvisoCarta({ tipo: "erro", texto });
        return;
      }
      if (data.carta) onCarta(data.carta);
      setPedirDados(false);
      setAvisoCarta({ tipo: "ok", texto: ligar ? t.cartaLigou : t.cartaDesligou });
    } catch {
      setAvisoCarta({ tipo: "erro", texto: t.erroCarta });
    } finally {
      setOcupado(false);
    }
  }

  const opcaoIdioma = (codigo: Lang, texto: string) => (
    <button
      type="button"
      role="radio"
      aria-checked={lang === codigo}
      onClick={() => escolherIdioma(codigo)}
      className={`h-10 rounded-lg px-6 text-sm font-bold transition-colors ${
        lang === codigo ? "bg-ink text-white" : "text-muted hover:text-ink"
      }`}
    >
      {texto}
    </button>
  );

  const hoje = new Date().toISOString().slice(0, 10);

  return (
    <section aria-labelledby="secao-preferencias" className={painel}>
      <h2 id="secao-preferencias" className={titulo}>
        {t.prefTitulo}
      </h2>

      {/* Idioma. Caixa com raio 12 e respiro 4, opções com raio 8. */}
      <div className="flex flex-col gap-6">
        <div className={blocoTitulo}>
          <h3 className={tituloBloco}>{t.idiomaTitulo}</h3>
          <p className={subtitulo}>{t.idiomaSub}</p>
        </div>
        <div
          role="radiogroup"
          aria-label={t.idiomaTitulo}
          className="inline-flex self-start rounded-xl border border-line bg-white p-1"
        >
          {opcaoIdioma("pt", t.portugues)}
          {opcaoIdioma("es", t.espanhol)}
        </div>
        <MensagemAviso aviso={avisoIdioma} />
      </div>

      <hr className={divisor} />

      {/* Tarô diário */}
      <div className="flex flex-col gap-6">
        <div className="flex items-start justify-between gap-6">
          <div className={blocoTitulo}>
            <h3 id="carta-titulo" className={tituloBloco}>
              {t.cartaTitulo}
            </h3>
            <p id="carta-sub" className={subtitulo}>
              {t.cartaSub}
            </p>
          </div>
          {carta && (
            <div className="flex shrink-0 flex-col items-end gap-2 pt-1">
              <button
                type="button"
                role="switch"
                aria-checked={ligada}
                aria-labelledby="carta-titulo"
                aria-describedby="carta-sub"
                disabled={ocupado}
                onClick={() => mudarCarta(!ligada)}
                className={`relative h-8 w-14 rounded-full transition-colors disabled:opacity-50 ${
                  ligada ? "bg-violet" : "bg-ink/20"
                }`}
              >
                <span
                  className={`absolute top-1 h-6 w-6 rounded-full bg-white shadow transition-all ${
                    ligada ? "left-7" : "left-1"
                  }`}
                />
              </button>
              <span className="text-xs font-semibold text-muted">{ligada ? t.cartaLigada : t.cartaDesligada}</span>
            </div>
          )}
        </div>

        {pedirDados && !ligada && (
          <form
            onSubmit={(e) => {
              e.preventDefault();
              mudarCarta(true, { nome, nascimento });
            }}
            className="flex flex-col gap-6 rounded-3xl bg-paper p-4 sm:rounded-[32px] sm:p-6"
          >
            <p className="text-sm text-ink">{t.cartaFaltaDados}</p>
            <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
              <div className="flex flex-col gap-2">
                <label htmlFor="carta-nome" className={rotulo}>
                  {t.nomeCompleto}
                </label>
                <input
                  id="carta-nome"
                  type="text"
                  autoComplete="name"
                  required
                  maxLength={120}
                  value={nome}
                  onChange={(e) => setNome(e.target.value)}
                  className={campo}
                />
              </div>
              <div className="flex flex-col gap-2">
                <label htmlFor="carta-nascimento" className={rotulo}>
                  {t.nascimento}
                </label>
                <input
                  id="carta-nascimento"
                  type="date"
                  autoComplete="bday"
                  required
                  min="1900-01-01"
                  max={hoje}
                  value={nascimento}
                  onChange={(e) => setNascimento(e.target.value)}
                  className={campo}
                />
              </div>
            </div>
            <div>
              <button type="submit" disabled={ocupado} className={botaoPrimario}>
                {ocupado ? t.salvando : t.ligarCarta}
              </button>
            </div>
          </form>
        )}

        <MensagemAviso aviso={avisoCarta} />
      </div>
    </section>
  );
}
