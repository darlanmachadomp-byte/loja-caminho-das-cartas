"use client";

import { useState } from "react";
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
import type { ContextoConta } from "./tipos";

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

// E-mail e acesso: troca de e-mail (com confirmação no e-mail novo) e senha opcional.
export default function SecaoAcesso({
  ctx,
  email,
  emailPendente,
  temSenha,
  onSenhaCriada,
  onEmailPendente,
}: {
  ctx: ContextoConta;
  email: string;
  emailPendente: string | null;
  temSenha: boolean;
  onSenhaCriada: () => void;
  onEmailPendente: (novo: string) => void;
}) {
  const { t, lang } = ctx;

  // E-mail
  const [novoEmail, setNovoEmail] = useState("");
  const [avisoEmail, setAvisoEmail] = useState<Aviso>(null);
  const [enviandoEmail, setEnviandoEmail] = useState(false);

  // Senha
  const [senha, setSenha] = useState("");
  const [senha2, setSenha2] = useState("");
  const [codigo, setCodigo] = useState("");
  const [pedirCodigo, setPedirCodigo] = useState(false);
  const [avisoSenha, setAvisoSenha] = useState<Aviso>(null);
  const [salvandoSenha, setSalvandoSenha] = useState(false);

  async function trocarEmail(e: React.FormEvent) {
    e.preventDefault();
    const alvo = novoEmail.trim().toLowerCase();
    setAvisoEmail(null);
    if (!EMAIL_RE.test(alvo)) return setAvisoEmail({ tipo: "erro", texto: t.emailInvalido });
    if (alvo === email.toLowerCase()) return setAvisoEmail({ tipo: "erro", texto: t.emailIgual });
    if (ctx.demo) {
      onEmailPendente(alvo);
      setNovoEmail("");
      return setAvisoEmail({ tipo: "ok", texto: t.emailEnviado });
    }
    if (!ctx.supabase) return;
    setEnviandoEmail(true);
    const volta = `${window.location.origin}/minha-conta${lang === "es" ? "?lang=es" : ""}`;
    const { error } = await ctx.supabase.auth.updateUser({ email: alvo }, { emailRedirectTo: volta });
    setEnviandoEmail(false);
    if (error) return setAvisoEmail({ tipo: "erro", texto: error.message || t.erroGenerico });
    onEmailPendente(alvo);
    setNovoEmail("");
    setAvisoEmail({ tipo: "ok", texto: t.emailEnviado });
  }

  async function salvarSenha(e: React.FormEvent) {
    e.preventDefault();
    setAvisoSenha(null);
    if (senha.length < 8) return setAvisoSenha({ tipo: "erro", texto: t.senhaCurta });
    if (senha !== senha2) return setAvisoSenha({ tipo: "erro", texto: t.senhasDiferentes });
    if (ctx.demo) {
      limparSenha();
      onSenhaCriada();
      return setAvisoSenha({ tipo: "ok", texto: t.senhaSalva });
    }
    if (!ctx.supabase) return;
    setSalvandoSenha(true);
    const { error } = await ctx.supabase.auth.updateUser({
      password: senha,
      data: { tem_senha: true },
      ...(pedirCodigo && codigo.trim() ? { nonce: codigo.trim() } : {}),
    });
    if (error) {
      // Com a "troca de senha segura" do Supabase ligada, quem entrou há mais de um dia
      // precisa confirmar com um código enviado por e-mail.
      if (!pedirCodigo && (error.code === "reauthentication_needed" || /reauthenticat/i.test(error.message))) {
        const r = await ctx.supabase.auth.reauthenticate();
        setSalvandoSenha(false);
        if (r.error) return setAvisoSenha({ tipo: "erro", texto: r.error.message || t.erroGenerico });
        setPedirCodigo(true);
        return setAvisoSenha({ tipo: "ok", texto: t.codigoEnviado });
      }
      setSalvandoSenha(false);
      if (error.code === "weak_password") return setAvisoSenha({ tipo: "erro", texto: t.senhaCurta });
      return setAvisoSenha({ tipo: "erro", texto: error.message || t.erroGenerico });
    }
    setSalvandoSenha(false);
    limparSenha();
    onSenhaCriada();
    setAvisoSenha({ tipo: "ok", texto: t.senhaSalva });
  }

  function limparSenha() {
    setSenha("");
    setSenha2("");
    setCodigo("");
    setPedirCodigo(false);
  }

  return (
    <section aria-labelledby="secao-acesso" className={painel}>
      <h2 id="secao-acesso" className={titulo}>
        {t.acessoTitulo}
      </h2>

      {/* E-mail */}
      <form onSubmit={trocarEmail} className="flex flex-col gap-6">
        <div className={blocoTitulo}>
          <h3 className={tituloBloco}>{t.emailTitulo}</h3>
          <p className={subtitulo}>{t.emailSub}</p>
        </div>

        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          <div className="flex flex-col gap-2">
            <label htmlFor="acesso-email-atual" className={rotulo}>
              {t.emailAtual}
            </label>
            <input id="acesso-email-atual" type="email" value={email} disabled className={campo} />
          </div>
          <div className="flex flex-col gap-2">
            <label htmlFor="acesso-email-novo" className={rotulo}>
              {t.emailNovo}
            </label>
            <input
              id="acesso-email-novo"
              type="email"
              autoComplete="email"
              required
              value={novoEmail}
              onChange={(e) => setNovoEmail(e.target.value)}
              placeholder={t.emailPlaceholder}
              className={campo}
            />
          </div>
        </div>

        {emailPendente && !avisoEmail && (
          <p className="rounded-lg bg-amber/20 px-4 py-3 text-sm text-ink">{t.emailPendente(emailPendente)}</p>
        )}
        <MensagemAviso aviso={avisoEmail} />

        <div>
          <button type="submit" disabled={enviandoEmail} className={botaoPrimario}>
            {enviandoEmail ? t.enviando : t.trocarEmail}
          </button>
        </div>
      </form>

      <hr className={divisor} />

      {/* Senha */}
      <form onSubmit={salvarSenha} className="flex flex-col gap-6">
        <div className={blocoTitulo}>
          <h3 className={tituloBloco}>{t.senhaTitulo}</h3>
          <p className={subtitulo}>{temSenha ? t.senhaComSenha : t.senhaSemSenha}</p>
        </div>

        {/* Campo escondido com o e-mail ajuda o gerenciador de senhas a guardar a senha certa */}
        <input type="email" name="username" autoComplete="username" value={email} readOnly hidden />

        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          <div className="flex flex-col gap-2">
            <label htmlFor="acesso-senha" className={rotulo}>
              {t.novaSenha}
            </label>
            <input
              id="acesso-senha"
              type="password"
              autoComplete="new-password"
              minLength={8}
              required
              value={senha}
              onChange={(e) => setSenha(e.target.value)}
              className={campo}
            />
          </div>
          <div className="flex flex-col gap-2">
            <label htmlFor="acesso-senha2" className={rotulo}>
              {t.confirmarSenha}
            </label>
            <input
              id="acesso-senha2"
              type="password"
              autoComplete="new-password"
              minLength={8}
              required
              value={senha2}
              onChange={(e) => setSenha2(e.target.value)}
              className={campo}
            />
          </div>
        </div>
        <p className="-mt-2 text-xs text-muted">{t.senhaCurta}</p>

        {pedirCodigo && (
          <div className="flex flex-col gap-2">
            <label htmlFor="acesso-codigo" className={rotulo}>
              {t.codigo}
            </label>
            <input
              id="acesso-codigo"
              type="text"
              inputMode="numeric"
              autoComplete="one-time-code"
              required
              value={codigo}
              onChange={(e) => setCodigo(e.target.value)}
              className={`${campo} sm:max-w-[200px] tracking-[0.3em]`}
            />
          </div>
        )}

        <MensagemAviso aviso={avisoSenha} />

        <div>
          <button type="submit" disabled={salvandoSenha} className={botaoPrimario}>
            {salvandoSenha ? t.salvando : pedirCodigo ? t.confirmar : temSenha ? t.trocarSenha : t.criarSenha}
          </button>
        </div>
      </form>
    </section>
  );
}
