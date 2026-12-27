"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import Link from "next/link";
import type { Session, SupabaseClient } from "@supabase/supabase-js";
import { getSupabaseBrowser } from "@/lib/supabase";
import { useLang, type Lang } from "@/lib/i18n";
import { TEXTOS_CONTA } from "@/lib/contaTextos";
import LanguageSwitcher from "@/components/LanguageSwitcher";
import Avatar from "@/components/conta/Avatar";
import SecaoEbooks from "@/components/conta/SecaoEbooks";
import SecaoPerfil, { urlDaFoto } from "@/components/conta/SecaoPerfil";
import SecaoAcesso from "@/components/conta/SecaoAcesso";
import SecaoPreferencias from "@/components/conta/SecaoPreferencias";
import SecaoAjuda from "@/components/conta/SecaoAjuda";
import MensagemAviso from "@/components/conta/MensagemAviso";
import { botaoPrimario, campo, rotulo, subtitulo, type Aviso } from "@/components/conta/estilos";
import {
  DEMO_AVALIACOES,
  DEMO_BIBLIOTECA,
  DEMO_BIBLIOTECA_ES,
  DEMO_CARTA,
  DEMO_EMAIL,
  DEMO_PERFIL,
} from "@/components/conta/demo";
import type {
  AbaConta,
  ContextoConta,
  EstadoCarta,
  ItemBiblioteca,
  MinhaAvaliacao,
  Perfil,
} from "@/components/conta/tipos";

// A prévia da Vercel não tem as chaves do Supabase: lá a conta abre com dados de exemplo.
// No site no ar as chaves existem, então isso nunca aparece para o cliente.
const DEMO = !process.env.NEXT_PUBLIC_SUPABASE_URL;

const ABAS: AbaConta[] = ["ebooks", "perfil", "acesso", "preferencias", "ajuda"];

export default function MinhaContaPage() {
  const [lang, setLang] = useLang();
  const t = TEXTOS_CONTA[lang];
  const supabase = useMemo<SupabaseClient | null>(() => (DEMO ? null : getSupabaseBrowser()), []);

  const [session, setSession] = useState<Session | null>(null);
  const [carregando, setCarregando] = useState(!DEMO);
  const [demoEntrou, setDemoEntrou] = useState(true);
  const [aba, setAba] = useState<AbaConta>("ebooks");

  const [biblioteca, setBiblioteca] = useState<ItemBiblioteca[]>([]);
  const [avaliacoes, setAvaliacoes] = useState<Record<string, MinhaAvaliacao>>({});
  const [perfil, setPerfil] = useState<Perfil>({ nome: "", fotoPath: null, idioma: null });
  const [carta, setCarta] = useState<EstadoCarta | null>(null);
  const [emailPendente, setEmailPendente] = useState<string | null>(null);
  const [temSenha, setTemSenha] = useState(false);

  // Aba pelo endereço (#perfil, #acesso...), para dar para voltar direto nela
  useEffect(() => {
    const ler = () => {
      const h = window.location.hash.replace("#", "") as AbaConta;
      if (ABAS.includes(h)) setAba(h);
    };
    ler();
    window.addEventListener("hashchange", ler);
    return () => window.removeEventListener("hashchange", ler);
  }, []);

  function irPara(a: AbaConta) {
    setAba(a);
    history.replaceState(null, "", `#${a}`);
  }

  // Sessão do Supabase
  useEffect(() => {
    if (!supabase) return;
    supabase.auth.getSession().then(({ data }) => {
      setSession(data.session);
      if (!data.session) setCarregando(false);
    });
    const { data } = supabase.auth.onAuthStateChange((_evento, nova) => setSession(nova));
    return () => data.subscription.unsubscribe();
  }, [supabase]);

  // Dados da conta. Recarrega quando a pessoa entra ou quando o e-mail muda.
  const userId = session?.user?.id ?? null;
  const userEmail = session?.user?.email ?? null;
  useEffect(() => {
    if (!supabase || !userId) return;
    let ativo = true;
    (async () => {
      const [lib, perf, aval, usuario] = await Promise.all([
        supabase.from("user_library").select("ebook_id,granted_at").order("granted_at", { ascending: false }),
        supabase.from("perfis").select("nome,foto_path,idioma").eq("user_id", userId).maybeSingle(),
        supabase.from("avaliacoes").select("ebook_id,nota,comentario").eq("user_id", userId),
        supabase.auth.getUser(),
      ]);
      if (!ativo) return;
      setBiblioteca(
        (lib.data || []).map((r: { ebook_id: string; granted_at: string }) => ({
          ebookId: r.ebook_id,
          compradoEm: r.granted_at,
        }))
      );
      if (perf.data) {
        setPerfil({
          nome: (perf.data.nome as string | null) || "",
          fotoPath: (perf.data.foto_path as string | null) || null,
          idioma: perf.data.idioma === "es" || perf.data.idioma === "pt" ? perf.data.idioma : null,
        });
      }
      const mapa: Record<string, MinhaAvaliacao> = {};
      for (const a of aval.data || []) {
        mapa[a.ebook_id as string] = { nota: a.nota as number, comentario: (a.comentario as string | null) || "" };
      }
      setAvaliacoes(mapa);
      const u = usuario.data.user;
      setEmailPendente(u?.new_email || null);
      setTemSenha(Boolean(u?.user_metadata?.tem_senha));
      setCarregando(false);
    })();
    return () => {
      ativo = false;
    };
  }, [supabase, userId, userEmail]);

  // Estado do tarô diário (vem do servidor, que lê a assinatura pelo e-mail da conta)
  const token = session?.access_token ?? null;
  useEffect(() => {
    if (!token) return;
    fetch("/api/conta/preferencias", { headers: { Authorization: `Bearer ${token}` } })
      .then((r) => r.json())
      .then((d) => d?.ok && setCarta(d.carta))
      .catch(() => {});
  }, [token, userEmail]);

  // Prévia: dados de exemplo
  useEffect(() => {
    if (!DEMO) return;
    setBiblioteca(lang === "es" ? DEMO_BIBLIOTECA_ES : DEMO_BIBLIOTECA);
    setAvaliacoes(DEMO_AVALIACOES);
    setPerfil((p) => (p.nome ? p : DEMO_PERFIL));
    setCarta((c) => c ?? DEMO_CARTA);
  }, [lang]);

  const ctx: ContextoConta = {
    lang,
    t,
    demo: DEMO,
    supabase,
    user: session?.user ?? null,
    token,
  };

  const entrou = DEMO ? demoEntrou : Boolean(session?.user);
  const email = DEMO ? DEMO_EMAIL : session?.user?.email || "";

  const trocarIdioma = useCallback(
    async (novo: Lang) => {
      setLang(novo);
      setPerfil((p) => ({ ...p, idioma: novo }));
      if (DEMO || !supabase || !userId || !token) return true;
      await Promise.all([
        supabase
          .from("perfis")
          .upsert({ user_id: userId, idioma: novo, atualizado_em: new Date().toISOString() }, { onConflict: "user_id" }),
        fetch("/api/conta/preferencias", {
          method: "POST",
          headers: { "content-type": "application/json", Authorization: `Bearer ${token}` },
          body: JSON.stringify({ acao: "idioma", idioma: novo }),
        }).catch(() => null),
      ]);
      return true;
    },
    [setLang, supabase, userId, token]
  );

  async function sair() {
    if (DEMO) {
      setDemoEntrou(false);
      return;
    }
    await supabase?.auth.signOut();
    setSession(null);
    setBiblioteca([]);
    setAvaliacoes({});
    setPerfil({ nome: "", fotoPath: null, idioma: null });
    setCarta(null);
  }

  const primeiroNome = perfil.nome.trim().split(/\s+/)[0] || "";

  return (
    <main className="min-h-screen bg-paper text-ink">
      <header className="bg-ink text-white">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-4 sm:h-20 sm:px-8">
          <Link href="/" aria-label="O Caminho das Cartas">
            <img src="/images/logo_white.png" alt="Logo O Caminho das Cartas" className="h-6 w-auto sm:h-8" />
          </Link>
          <div className="flex items-center gap-4">
            <Link href="/" className="text-xs font-semibold text-amber hover:underline">
              {t.voltarLoja}
            </Link>
            <LanguageSwitcher lang={lang} onChange={(l) => (entrou ? trocarIdioma(l) : setLang(l))} />
          </div>
        </div>
      </header>

      {DEMO && (
        <div className="bg-amber/30 text-ink">
          <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-2 px-4 py-2 text-xs sm:px-8">
            <span className="font-semibold">{t.demoAviso}</span>
            <button
              type="button"
              onClick={() => setDemoEntrou((v) => !v)}
              className="h-8 rounded-full px-4 font-bold underline underline-offset-4"
            >
              {demoEntrou ? t.demoVerEntrada : t.demoVerConta}
            </button>
          </div>
        </div>
      )}

      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-8 sm:py-16">
        {carregando ? (
          <p role="status" className="py-24 text-center text-sm text-muted">
            {t.carregando}
          </p>
        ) : !entrou ? (
          <TelaEntrada ctx={ctx} onDemoEntrar={() => setDemoEntrou(true)} />
        ) : (
          <div className="flex flex-col gap-12">
            {/* Topo: foto, nome, e-mail e sair */}
            <div className="flex flex-wrap items-center justify-between gap-6">
              <div className="flex min-w-0 items-center gap-4">
                <Avatar url={urlDaFoto(ctx, perfil.fotoPath)} nome={perfil.nome} alt={t.fotoDe(perfil.nome)} />
                <div className="flex min-w-0 flex-col gap-1">
                  <h1 className="font-display text-3xl font-bold leading-tight text-ink sm:text-4xl">
                    {t.ola(primeiroNome)}
                  </h1>
                  <p className="truncate text-sm text-muted">{email}</p>
                </div>
              </div>
              <button
                type="button"
                onClick={sair}
                className="h-10 rounded-full border border-line bg-card px-6 text-sm font-semibold text-ink transition-colors hover:border-ink"
              >
                {t.sair}
              </button>
            </div>

            <div className="flex flex-col gap-8 md:flex-row md:items-start md:gap-12">
              {/* Menu: no celular, uma fila que rola de lado; no computador, uma coluna fixa.
                  No computador a caixa tem raio 32 e respiro 8, então os itens ficam com raio 24. */}
              <nav aria-label={t.menuConta} className="-mx-4 md:sticky md:top-8 md:mx-0 md:w-60 md:shrink-0">
                <ul className="no-scrollbar flex gap-2 overflow-x-auto px-4 md:flex-col md:gap-1 md:overflow-visible md:rounded-[32px] md:border md:border-line md:bg-card md:p-2">
                  {ABAS.map((a) => (
                    <li key={a} className="shrink-0">
                      <button
                        type="button"
                        onClick={() => irPara(a)}
                        aria-current={aba === a ? "page" : undefined}
                        className={`flex h-10 w-full items-center whitespace-nowrap rounded-full px-4 text-sm font-semibold transition-colors md:h-12 md:rounded-3xl md:px-6 ${
                          aba === a
                            ? "bg-ink text-white"
                            : "border border-line bg-card text-muted hover:text-ink md:border-0 md:bg-transparent md:hover:bg-paper"
                        }`}
                      >
                        {t.abas[a]}
                      </button>
                    </li>
                  ))}
                </ul>
              </nav>

              <div className="min-w-0 flex-1">
                {aba === "ebooks" && (
                  <SecaoEbooks
                    ctx={ctx}
                    biblioteca={biblioteca}
                    avaliacoes={avaliacoes}
                    onAvaliacao={(id, valor) =>
                      setAvaliacoes((atual) => {
                        const novo = { ...atual };
                        if (valor) novo[id] = valor;
                        else delete novo[id];
                        return novo;
                      })
                    }
                  />
                )}
                {aba === "perfil" && <SecaoPerfil ctx={ctx} perfil={perfil} onPerfil={setPerfil} />}
                {aba === "acesso" && (
                  <SecaoAcesso
                    ctx={ctx}
                    email={email}
                    emailPendente={emailPendente}
                    temSenha={temSenha}
                    onSenhaCriada={() => setTemSenha(true)}
                    onEmailPendente={setEmailPendente}
                  />
                )}
                {aba === "preferencias" && (
                  <SecaoPreferencias
                    ctx={ctx}
                    carta={carta}
                    nomeSugerido={perfil.nome}
                    onIdioma={trocarIdioma}
                    onCarta={setCarta}
                  />
                )}
                {aba === "ajuda" && <SecaoAjuda ctx={ctx} />}
              </div>
            </div>
          </div>
        )}
      </div>
    </main>
  );
}

/* --------------------------------------------------------------------------
   Tela de entrada: link no e-mail (como sempre foi) ou senha, para quem criou uma.
   Caixa com raio 32 e respiro 24 (40 e 32 no sm), campos e botões com raio 8.
   -------------------------------------------------------------------------- */
function TelaEntrada({ ctx, onDemoEntrar }: { ctx: ContextoConta; onDemoEntrar: () => void }) {
  const { t, lang, supabase } = ctx;
  const [modo, setModo] = useState<"link" | "senha">("link");
  const [email, setEmail] = useState("");
  const [senha, setSenha] = useState("");
  const [aviso, setAviso] = useState<Aviso>(null);
  const [ocupado, setOcupado] = useState(false);

  async function enviar(e: React.FormEvent) {
    e.preventDefault();
    setAviso(null);
    if (ctx.demo) {
      if (modo === "senha") onDemoEntrar();
      else setAviso({ tipo: "ok", texto: t.linkEnviado });
      return;
    }
    if (!supabase) return;
    setOcupado(true);
    const endereco = email.trim().toLowerCase();
    if (modo === "link") {
      const { error } = await supabase.auth.signInWithOtp({
        email: endereco,
        options: {
          // O idioma vai no link de volta: o modelo de e-mail do Supabase lê {{ .RedirectTo }}
          // e mostra o texto em espanhol quando termina em ?lang=es.
          emailRedirectTo:
            lang === "es" ? `${window.location.origin}/minha-conta?lang=es` : `${window.location.origin}/minha-conta`,
          data: { lang },
        },
      });
      setOcupado(false);
      setAviso(error ? { tipo: "erro", texto: error.message } : { tipo: "ok", texto: t.linkEnviado });
      return;
    }
    const { error } = await supabase.auth.signInWithPassword({ email: endereco, password: senha });
    setOcupado(false);
    if (error) setAviso({ tipo: "erro", texto: t.senhaErrada });
  }

  const opcao = (m: "link" | "senha", texto: string) => (
    <button
      type="button"
      role="tab"
      aria-selected={modo === m}
      onClick={() => {
        setModo(m);
        setAviso(null);
      }}
      className={`h-10 flex-1 rounded-lg px-4 text-sm font-bold transition-colors ${
        modo === m ? "bg-ink text-white" : "text-muted hover:text-ink"
      }`}
    >
      {texto}
    </button>
  );

  return (
    <div className="mx-auto flex max-w-md flex-col gap-8 rounded-[32px] border border-line bg-card p-6 sm:rounded-[40px] sm:p-8">
      <div className="flex flex-col gap-2">
        <h1 className="font-display text-3xl font-bold leading-tight text-ink">{t.entrarTitulo}</h1>
        <p className={subtitulo}>{t.entrarSub}</p>
      </div>

      {/* Caixa com raio 12 e respiro 4, opções com raio 8 */}
      <div role="tablist" className="flex rounded-xl border border-line bg-white p-1">
        {opcao("link", t.modoLink)}
        {opcao("senha", t.modoSenha)}
      </div>

      <form onSubmit={enviar} className="flex flex-col gap-6">
        <div className="flex flex-col gap-4">
          <div className="flex flex-col gap-2">
            <label htmlFor="entrar-email" className={rotulo}>
              {t.email}
            </label>
            <input
              id="entrar-email"
              type="email"
              autoComplete="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder={t.emailPlaceholder}
              className={campo}
            />
          </div>
          {modo === "senha" && (
            <div className="flex flex-col gap-2">
              <label htmlFor="entrar-senha" className={rotulo}>
                {t.senha}
              </label>
              <input
                id="entrar-senha"
                type="password"
                autoComplete="current-password"
                required
                value={senha}
                onChange={(e) => setSenha(e.target.value)}
                className={campo}
              />
            </div>
          )}
          <p className="text-xs leading-relaxed text-muted">{modo === "link" ? t.dicaLink : t.dicaSenha}</p>
        </div>

        <MensagemAviso aviso={aviso} />

        <button type="submit" disabled={ocupado} className={`${botaoPrimario} w-full`}>
          {ocupado ? (modo === "link" ? t.enviando : t.entrando) : modo === "link" ? t.enviarLink : t.entrar}
        </button>
      </form>
    </div>
  );
}
