"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { createClient, type SupabaseClient } from "@supabase/supabase-js";
import {
  AREAS,
  MAX_CARTAS,
  TIRAGENS_PRONTAS,
  nomeArea,
  tirarCartas,
  type AreaId,
  type Posicao,
  type Tiragem,
} from "@/data/leitura/tiragens";

// Mesa de Tarô (MVP): escolher a tiragem, tirar as cartas, ver o significado e guardar a leitura.
// Sem animações nesta primeira versão (pedido do Darlan).
//
// Medidas: espaçamentos em múltiplos de 4 e cantos concêntricos.
// Painéis: raio 32 px com 24 px de respiro, então o que fica dentro usa raio 8 px.

export interface CartaMesa {
  n: number;
  nome: string;
  url: string;
  imagem: string | null;
  mini: string | null;
  palavras: string[];
  textos: Record<AreaId, string>;
}

interface Leitura {
  id?: string;
  tiragemId: string;
  nome: string;
  desenho: Tiragem["desenho"];
  pergunta: string;
  posicoes: Posicao[];
  cartas: number[];
  notas: string;
  criadaEm?: string;
}

interface LeituraSalva {
  id: string;
  titulo: string;
  pergunta: string | null;
  tiragem: string;
  desenho: string;
  posicoes: { rotulo: string; area: AreaId; carta: number }[];
  notas: string | null;
  created_at: string;
}

type Modo = "pronta" | "livre" | "montar";

const RASCUNHO = "cdc_mesa_rascunho";

// Um único cliente do Supabase para a página. Sem as variáveis, a mesa funciona sem login.
let clienteSupabase: SupabaseClient | null | undefined;
function supa(): SupabaseClient | null {
  if (clienteSupabase !== undefined) return clienteSupabase;
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const chave = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
  clienteSupabase = url && chave ? createClient(url, chave) : null;
  return clienteSupabase;
}

const LOGIN_GOOGLE = process.env.NEXT_PUBLIC_LOGIN_GOOGLE === "true";

const formatarData = (iso: string) =>
  new Date(iso).toLocaleDateString("pt-BR", { day: "2-digit", month: "short", year: "numeric" });

export default function MesaDeTaro({ cartas }: { cartas: CartaMesa[] }) {
  // Configuração da nova leitura
  const [modo, setModo] = useState<Modo>("pronta");
  const [tiragemId, setTiragemId] = useState(TIRAGENS_PRONTAS[1].id);
  const [areasPronta, setAreasPronta] = useState<Record<string, AreaId[]>>(() =>
    Object.fromEntries(TIRAGENS_PRONTAS.map((t) => [t.id, t.posicoes.map((p) => p.area)])),
  );
  const [qtdLivre, setQtdLivre] = useState(3);
  const [areaLivre, setAreaLivre] = useState<AreaId>("geral");
  const [posicoesMontar, setPosicoesMontar] = useState<Posicao[]>([
    { rotulo: "", area: "geral" },
    { rotulo: "", area: "geral" },
  ]);
  const [pergunta, setPergunta] = useState("");

  // Leitura na mesa
  const [leitura, setLeitura] = useState<Leitura | null>(null);
  const [selecionada, setSelecionada] = useState<number | null>(null);

  // Conta e leituras guardadas
  const [email, setEmail] = useState<string | null>(null);
  const [salvas, setSalvas] = useState<LeituraSalva[]>([]);
  const [loginAberto, setLoginAberto] = useState(false);
  const [emailLogin, setEmailLogin] = useState("");
  const [statusLogin, setStatusLogin] = useState("");
  const [status, setStatus] = useState("");
  const [salvando, setSalvando] = useState(false);

  const porNumero = useMemo(() => new Map(cartas.map((c) => [c.n, c])), [cartas]);

  // Sessão do Supabase e rascunho guardado antes do login
  useEffect(() => {
    try {
      const salvo = localStorage.getItem(RASCUNHO);
      if (salvo) {
        localStorage.removeItem(RASCUNHO);
        const l = JSON.parse(salvo) as Leitura;
        if (Array.isArray(l.cartas) && l.cartas.length) {
          setLeitura(l);
          setSelecionada(0);
        }
      }
    } catch {}

    const s = supa();
    if (!s) return;
    s.auth.getSession().then(({ data }) => setEmail(data.session?.user?.email ?? null));
    const { data } = s.auth.onAuthStateChange((_evento, sessao) => {
      setEmail(sessao?.user?.email ?? null);
    });
    return () => data.subscription.unsubscribe();
  }, []);

  useEffect(() => {
    if (email) carregarSalvas();
    else setSalvas([]);
  }, [email]);

  async function carregarSalvas() {
    const s = supa();
    if (!s) return;
    const { data, error } = await s
      .from("leituras")
      .select("id, titulo, pergunta, tiragem, desenho, posicoes, notas, created_at")
      .order("created_at", { ascending: false })
      .limit(50);
    if (!error && data) setSalvas(data as LeituraSalva[]);
  }

  // Posições da leitura conforme o modo escolhido
  function posicoesEscolhidas(): { tiragem: Omit<Tiragem, "descricao">; posicoes: Posicao[] } {
    if (modo === "pronta") {
      const t = TIRAGENS_PRONTAS.find((x) => x.id === tiragemId) ?? TIRAGENS_PRONTAS[0];
      const areas = areasPronta[t.id];
      return {
        tiragem: t,
        posicoes: t.posicoes.map((p, i) => ({ rotulo: p.rotulo, area: areas[i] ?? p.area })),
      };
    }
    if (modo === "livre") {
      return {
        tiragem: { id: "livre", nome: `Sorteio livre de ${qtdLivre} ${qtdLivre === 1 ? "carta" : "cartas"}`, desenho: "linha", posicoes: [] },
        posicoes: Array.from({ length: qtdLivre }, (_, i) => ({ rotulo: `Carta ${i + 1}`, area: areaLivre })),
      };
    }
    return {
      tiragem: { id: "minha", nome: "Minha tiragem", desenho: "linha", posicoes: [] },
      posicoes: posicoesMontar.map((p, i) => ({ rotulo: p.rotulo.trim() || `Posição ${i + 1}`, area: p.area })),
    };
  }

  function tirar() {
    const { tiragem, posicoes } = posicoesEscolhidas();
    if (!posicoes.length) return;
    setLeitura({
      tiragemId: tiragem.id,
      nome: tiragem.nome,
      desenho: tiragem.desenho,
      pergunta: pergunta.trim(),
      posicoes,
      cartas: tirarCartas(posicoes.length, cartas.length),
      notas: "",
    });
    setSelecionada(0);
    setStatus("");
    window.scrollTo({ top: 0 });
  }

  function novaLeitura() {
    window.scrollTo({ top: 0 });
    setLeitura(null);
    setSelecionada(null);
    setStatus("");
    setPergunta("");
  }

  function abrirSalva(l: LeituraSalva) {
    setLeitura({
      id: l.id,
      tiragemId: l.tiragem,
      nome: l.titulo,
      desenho: l.desenho === "cruz-celta" ? "cruz-celta" : "linha",
      pergunta: l.pergunta ?? "",
      posicoes: l.posicoes.map((p) => ({ rotulo: p.rotulo, area: p.area })),
      cartas: l.posicoes.map((p) => p.carta),
      notas: l.notas ?? "",
      criadaEm: l.created_at,
    });
    setSelecionada(0);
    setStatus("");
    window.scrollTo({ top: 0 });
  }

  async function salvar() {
    if (!leitura) return;
    const s = supa();
    if (!s || !email) {
      // Guarda a leitura para ela voltar depois do link de acesso
      try {
        localStorage.setItem(RASCUNHO, JSON.stringify(leitura));
      } catch {}
      setLoginAberto(true);
      return;
    }
    setSalvando(true);
    setStatus("");
    const linha = {
      titulo: leitura.nome,
      pergunta: leitura.pergunta || null,
      tiragem: leitura.tiragemId,
      desenho: leitura.desenho,
      posicoes: leitura.posicoes.map((p, i) => ({ ...p, carta: leitura.cartas[i] })),
      notas: leitura.notas,
    };
    const resposta = leitura.id
      ? await s.from("leituras").update({ ...linha, updated_at: new Date().toISOString() }).eq("id", leitura.id).select("id, created_at").single()
      : await s.from("leituras").insert(linha).select("id, created_at").single();
    setSalvando(false);
    if (resposta.error || !resposta.data) {
      setStatus("Não deu para salvar agora. Tente de novo em instantes.");
      return;
    }
    localStorage.removeItem(RASCUNHO);
    setLeitura({ ...leitura, id: resposta.data.id, criadaEm: resposta.data.created_at });
    setStatus("Leitura salva no seu perfil.");
    carregarSalvas();
  }

  async function excluir() {
    const s = supa();
    if (!s || !leitura?.id) return;
    if (!window.confirm("Excluir esta leitura do seu perfil?")) return;
    const { error } = await s.from("leituras").delete().eq("id", leitura.id);
    if (error) {
      setStatus("Não deu para excluir agora.");
      return;
    }
    novaLeitura();
    carregarSalvas();
  }

  async function enviarLink(e: React.FormEvent) {
    e.preventDefault();
    const s = supa();
    if (!s) {
      setStatusLogin("O login ainda não está ligado nesta versão do site.");
      return;
    }
    setStatusLogin("Enviando...");
    const { error } = await s.auth.signInWithOtp({
      email: emailLogin.trim().toLowerCase(),
      options: { emailRedirectTo: `${window.location.origin}/leitura` },
    });
    setStatusLogin(
      error ? "Não deu para enviar o link. Confira o e-mail e tente de novo." : "Pronto! Abra o link que enviamos para o seu e-mail.",
    );
  }

  async function entrarGoogle() {
    const s = supa();
    if (!s) return;
    await s.auth.signInWithOAuth({
      provider: "google",
      options: { redirectTo: `${window.location.origin}/leitura` },
    });
  }

  async function sair() {
    await supa()?.auth.signOut();
    setEmail(null);
  }

  const cartaSel = leitura && selecionada !== null ? porNumero.get(leitura.cartas[selecionada]) : undefined;
  const posSel = leitura && selecionada !== null ? leitura.posicoes[selecionada] : undefined;

  return (
    <div className="min-h-screen bg-paper text-ink">
      {/* Cabeçalho */}
      <header className="bg-ink text-white">
        <div className="max-w-[1440px] mx-auto px-4 lg:px-8 h-16 flex items-center justify-between gap-4">
          <div className="flex items-center gap-4 min-w-0">
            <Link href="/" aria-label="O Caminho das Cartas, voltar para a loja">
              <img src="/images/logo_white.png" alt="O Caminho das Cartas" className="h-8 w-auto" />
            </Link>
            <span className="hidden sm:block h-6 w-px bg-white/20" aria-hidden="true" />
            <span className="hidden sm:block text-sm font-semibold text-white/80">Mesa de Tarô</span>
          </div>
          <div className="flex items-center gap-4 text-sm">
            <Link href="/" className="hidden sm:block text-white/70 hover:text-white">
              Voltar à loja
            </Link>
            {email ? (
              <button type="button" onClick={sair} className="h-10 px-4 rounded-lg border border-white/20 text-white/90 hover:bg-white/10">
                Sair
              </button>
            ) : (
              <button
                type="button"
                onClick={() => setLoginAberto(true)}
                className="h-10 px-4 rounded-lg bg-amber text-ink font-bold hover:bg-amber-dark"
              >
                Entrar
              </button>
            )}
          </div>
        </div>
      </header>

      <main className="max-w-[1440px] mx-auto px-4 lg:px-8 py-6 lg:py-8 grid gap-6 lg:grid-cols-[240px_minmax(0,1fr)_360px] items-start">
        {/* Menu da esquerda */}
        <aside className="order-3 lg:order-1 bg-card border border-line rounded-[32px] p-6 lg:sticky lg:top-8">
          <button
            type="button"
            onClick={novaLeitura}
            className="w-full h-12 rounded-lg bg-ink text-white text-sm font-bold hover:bg-ink-soft"
          >
            Nova leitura
          </button>

          <div className="mt-8">
            <h2 className="text-xs font-bold uppercase tracking-wider text-muted">Minhas leituras</h2>
            {!email ? (
              <div className="mt-4 space-y-4">
                <p className="text-sm text-muted leading-relaxed">
                  Entre com seu e-mail para guardar suas leituras e anotações.
                </p>
                <button
                  type="button"
                  onClick={() => setLoginAberto(true)}
                  className="w-full h-10 rounded-lg border border-line bg-paper text-sm font-semibold hover:border-ink"
                >
                  Entrar
                </button>
              </div>
            ) : salvas.length === 0 ? (
              <p className="mt-4 text-sm text-muted leading-relaxed">
                Suas leituras salvas aparecem aqui.
              </p>
            ) : (
              <ul className="mt-4 -mx-2 space-y-1">
                {salvas.map((l) => (
                  <li key={l.id}>
                    <button
                      type="button"
                      onClick={() => abrirSalva(l)}
                      className={`w-full text-left px-2 py-2 rounded-lg hover:bg-paper ${leitura?.id === l.id ? "bg-paper" : ""}`}
                    >
                      <span className="block text-sm font-semibold truncate">{l.pergunta || l.titulo}</span>
                      <span className="block text-xs text-muted mt-1">{formatarData(l.created_at)}</span>
                    </button>
                  </li>
                ))}
              </ul>
            )}
          </div>

          {email && (
            <p className="mt-8 pt-4 border-t border-line text-xs text-muted break-all">Conectado como {email}</p>
          )}
        </aside>

        {/* Centro: configuração ou mesa */}
        <section className="order-1 lg:order-2 min-w-0 space-y-6">
          {!leitura ? (
            <ConfigurarLeitura
              modo={modo}
              setModo={setModo}
              tiragemId={tiragemId}
              setTiragemId={setTiragemId}
              areasPronta={areasPronta}
              setAreasPronta={setAreasPronta}
              qtdLivre={qtdLivre}
              setQtdLivre={setQtdLivre}
              areaLivre={areaLivre}
              setAreaLivre={setAreaLivre}
              posicoesMontar={posicoesMontar}
              setPosicoesMontar={setPosicoesMontar}
              pergunta={pergunta}
              setPergunta={setPergunta}
              onTirar={tirar}
            />
          ) : (
            <>
              <div className="bg-ink rounded-[32px] p-6 lg:p-8 text-white">
                <div className="flex flex-wrap items-start justify-between gap-4">
                  <div className="min-w-0">
                    <p className="text-xs font-bold uppercase tracking-wider text-amber">{leitura.nome}</p>
                    <h1 className="mt-2 text-xl lg:text-2xl font-bold leading-snug">
                      {leitura.pergunta || "Sua leitura"}
                    </h1>
                    {leitura.criadaEm && <p className="mt-2 text-xs text-white/60">{formatarData(leitura.criadaEm)}</p>}
                  </div>
                </div>
                <div className="mt-8">
                  <Mesa
                    leitura={leitura}
                    porNumero={porNumero}
                    selecionada={selecionada}
                    onSelecionar={setSelecionada}
                  />
                </div>
              </div>

              {/* No celular, o significado da carta aparece logo abaixo da mesa */}
              {cartaSel && posSel && (
                <div className="lg:hidden bg-card border border-line rounded-[32px] p-6">
                  <PainelCarta carta={cartaSel} posicao={posSel} indice={selecionada ?? 0} />
                </div>
              )}

              {/* Resumo e anotações */}
              <div className="bg-card border border-line rounded-[32px] p-6 lg:p-8">
                <h2 className="text-xs font-bold uppercase tracking-wider text-muted">Cartas desta leitura</h2>
                <ol className="mt-4 grid gap-2 sm:grid-cols-2">
                  {leitura.posicoes.map((p, i) => {
                    const c = porNumero.get(leitura.cartas[i]);
                    return (
                      <li key={i}>
                        <button
                          type="button"
                          onClick={() => setSelecionada(i)}
                          className={`w-full flex items-center gap-3 text-left px-3 py-2 rounded-lg border ${selecionada === i ? "border-ink bg-paper" : "border-transparent hover:bg-paper"}`}
                        >
                          <span className="shrink-0 w-6 h-6 rounded-full bg-ink text-white text-xs font-bold grid place-items-center">{i + 1}</span>
                          <span className="min-w-0">
                            <span className="block text-xs text-muted truncate">{p.rotulo}</span>
                            <span className="block text-sm font-semibold truncate">{c?.nome}</span>
                          </span>
                        </button>
                      </li>
                    );
                  })}
                </ol>

                <label htmlFor="notas" className="block mt-8 text-xs font-bold uppercase tracking-wider text-muted">
                  Suas anotações
                </label>
                <textarea
                  id="notas"
                  value={leitura.notas}
                  onChange={(e) => setLeitura({ ...leitura, notas: e.target.value })}
                  rows={4}
                  placeholder="O que essa leitura despertou em você?"
                  className="mt-4 w-full px-4 py-3 rounded-lg border border-line bg-white text-sm leading-relaxed focus:outline-none focus:border-ink"
                />
                <div className="mt-6 flex flex-wrap items-center gap-4">
                  <button
                    type="button"
                    onClick={salvar}
                    disabled={salvando}
                    className="h-12 px-6 rounded-lg bg-ink text-white text-sm font-bold hover:bg-ink-soft disabled:opacity-60"
                  >
                    {salvando ? "Salvando..." : leitura.id ? "Salvar alterações" : email ? "Salvar leitura" : "Entrar para salvar"}
                  </button>
                  <button
                    type="button"
                    onClick={novaLeitura}
                    className="h-12 px-6 rounded-lg border border-line bg-paper text-sm font-semibold hover:border-ink"
                  >
                    Nova leitura
                  </button>
                  {leitura.id && (
                    <button type="button" onClick={excluir} className="h-12 px-2 text-sm text-muted hover:text-ink underline underline-offset-4">
                      Excluir
                    </button>
                  )}
                  {status && <p className="text-sm text-muted" role="status">{status}</p>}
                </div>
              </div>
            </>
          )}
        </section>

        {/* Painel da direita: a carta escolhida */}
        <aside className={`order-2 lg:order-3 bg-card border border-line rounded-[32px] p-6 lg:sticky lg:top-8 ${leitura ? "hidden lg:block" : ""}`}>
          {cartaSel && posSel ? (
            <PainelCarta carta={cartaSel} posicao={posSel} indice={selecionada ?? 0} />
          ) : leitura ? (
            <p className="text-sm text-muted leading-relaxed">Clique em uma carta da mesa para ver o significado.</p>
          ) : (
            <ComoFunciona />
          )}
        </aside>
      </main>

      <p className="max-w-[1440px] mx-auto px-4 lg:px-8 pb-12 text-xs text-muted leading-relaxed">
        O Tarô é uma ferramenta de reflexão e autoconhecimento. As leituras não substituem orientação médica, psicológica, jurídica ou financeira.
        Cartas do Tarô Rider-Waite, arte original de Pamela Colman Smith (1909), domínio público.
      </p>

      {/* Entrar */}
      {loginAberto && (
        <div className="fixed inset-0 z-50 bg-ink/60 grid place-items-center p-4" role="dialog" aria-modal="true" aria-labelledby="titulo-login">
          <div className="w-full max-w-md bg-card rounded-[32px] p-6 lg:p-8">
            <div className="flex items-start justify-between gap-4">
              <h2 id="titulo-login" className="text-2xl font-bold">Entrar na Mesa de Tarô</h2>
              <button type="button" onClick={() => setLoginAberto(false)} className="w-10 h-10 -mt-2 -mr-2 rounded-lg text-muted hover:bg-paper" aria-label="Fechar">
                ✕
              </button>
            </div>
            <p className="mt-2 text-sm text-muted leading-relaxed">
              Use o mesmo e-mail das suas compras na loja. Enviamos um link de acesso, sem senha.
            </p>
            <form onSubmit={enviarLink} className="mt-6 space-y-4">
              <input
                type="email"
                required
                value={emailLogin}
                onChange={(e) => setEmailLogin(e.target.value)}
                placeholder="seu@email.com"
                aria-label="Seu e-mail"
                className="w-full h-12 px-4 rounded-lg border border-line bg-white text-sm focus:outline-none focus:border-ink"
              />
              <button type="submit" className="w-full h-12 rounded-lg bg-ink text-white text-sm font-bold hover:bg-ink-soft">
                Enviar link de acesso
              </button>
            </form>
            {LOGIN_GOOGLE && (
              <button
                type="button"
                onClick={entrarGoogle}
                className="mt-4 w-full h-12 rounded-lg border border-line bg-white text-sm font-semibold hover:border-ink"
              >
                Entrar com Google
              </button>
            )}
            {statusLogin && <p className="mt-4 text-sm text-ink bg-paper px-4 py-3 rounded-lg" role="status">{statusLogin}</p>}
          </div>
        </div>
      )}
    </div>
  );
}

/* ---------- Configuração da nova leitura ---------- */

function ConfigurarLeitura(props: {
  modo: Modo;
  setModo: (m: Modo) => void;
  tiragemId: string;
  setTiragemId: (id: string) => void;
  areasPronta: Record<string, AreaId[]>;
  setAreasPronta: (v: Record<string, AreaId[]>) => void;
  qtdLivre: number;
  setQtdLivre: (n: number) => void;
  areaLivre: AreaId;
  setAreaLivre: (a: AreaId) => void;
  posicoesMontar: Posicao[];
  setPosicoesMontar: (p: Posicao[]) => void;
  pergunta: string;
  setPergunta: (s: string) => void;
  onTirar: () => void;
}) {
  const { modo, setModo, tiragemId, setTiragemId, areasPronta, setAreasPronta } = props;
  const tiragem = TIRAGENS_PRONTAS.find((t) => t.id === tiragemId) ?? TIRAGENS_PRONTAS[0];

  const modos: { id: Modo; titulo: string; texto: string }[] = [
    { id: "pronta", titulo: "Tiragem pronta", texto: "Uma carta, passado, presente e futuro, ou Cruz Celta." },
    { id: "livre", titulo: "Sorteio livre", texto: "Escolha quantas cartas quer tirar, sem posições." },
    { id: "montar", titulo: "Montar minha tiragem", texto: "Crie as posições e o assunto de cada uma." },
  ];

  return (
    <div className="bg-card border border-line rounded-[32px] p-6 lg:p-8">
      <p className="text-xs font-bold uppercase tracking-wider text-gold">Nova leitura</p>
      <h1 className="mt-2 text-2xl lg:text-3xl font-bold">Como você quer tirar as cartas?</h1>

      <div className="mt-6 grid gap-4 sm:grid-cols-3" role="radiogroup" aria-label="Tipo de leitura">
        {modos.map((m) => (
          <button
            key={m.id}
            type="button"
            role="radio"
            aria-checked={modo === m.id}
            onClick={() => setModo(m.id)}
            className={`flex flex-col justify-start text-left p-4 rounded-lg border-2 ${modo === m.id ? "border-ink bg-paper" : "border-line bg-white hover:border-muted"}`}
          >
            <span className="block text-sm font-bold">{m.titulo}</span>
            <span className="block mt-1 text-xs text-muted leading-relaxed">{m.texto}</span>
          </button>
        ))}
      </div>

      <div className="mt-8 pt-8 border-t border-line">
        {modo === "pronta" && (
          <>
            <h2 className="text-sm font-bold">Escolha a tiragem</h2>
            <div className="mt-4 flex flex-wrap gap-2">
              {TIRAGENS_PRONTAS.map((t) => (
                <button
                  key={t.id}
                  type="button"
                  onClick={() => setTiragemId(t.id)}
                  aria-pressed={tiragemId === t.id}
                  className={`h-10 px-4 rounded-lg text-sm font-semibold border ${tiragemId === t.id ? "bg-ink text-white border-ink" : "bg-white border-line hover:border-ink"}`}
                >
                  {t.nome} · {t.posicoes.length}
                </button>
              ))}
            </div>
            <p className="mt-4 text-sm text-muted">{tiragem.descricao}</p>

            <h2 className="mt-8 text-sm font-bold">Posições e assunto de cada uma</h2>
            <ol className="mt-2 divide-y divide-line">
              {tiragem.posicoes.map((p, i) => (
                <li key={i} className="py-3 flex flex-wrap items-center gap-4">
                  <span className="shrink-0 w-6 h-6 rounded-full bg-ink text-white text-xs font-bold grid place-items-center">{i + 1}</span>
                  <span className="flex-1 min-w-[120px] text-sm font-semibold">{p.rotulo}</span>
                  <SeletorArea
                    valor={areasPronta[tiragem.id][i]}
                    rotulo={`Assunto da posição ${i + 1}`}
                    onChange={(a) => {
                      const novas = [...areasPronta[tiragem.id]];
                      novas[i] = a;
                      setAreasPronta({ ...areasPronta, [tiragem.id]: novas });
                    }}
                  />
                </li>
              ))}
            </ol>
          </>
        )}

        {modo === "livre" && (
          <div className="grid gap-6 sm:grid-cols-2">
            <div>
              <h2 className="text-sm font-bold">Quantas cartas?</h2>
              <div className="mt-4 flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => props.setQtdLivre(Math.max(1, props.qtdLivre - 1))}
                  className="w-12 h-12 rounded-lg border border-line bg-white text-lg font-bold hover:border-ink"
                  aria-label="Menos uma carta"
                >
                  −
                </button>
                <span className="w-16 text-center text-2xl font-bold" aria-live="polite">{props.qtdLivre}</span>
                <button
                  type="button"
                  onClick={() => props.setQtdLivre(Math.min(MAX_CARTAS, props.qtdLivre + 1))}
                  className="w-12 h-12 rounded-lg border border-line bg-white text-lg font-bold hover:border-ink"
                  aria-label="Mais uma carta"
                >
                  +
                </button>
              </div>
              <p className="mt-2 text-xs text-muted">De 1 a {MAX_CARTAS} cartas.</p>
            </div>
            <div>
              <h2 className="text-sm font-bold">Sobre qual assunto?</h2>
              <div className="mt-4">
                <SeletorArea valor={props.areaLivre} rotulo="Assunto das cartas" onChange={props.setAreaLivre} largo />
              </div>
            </div>
          </div>
        )}

        {modo === "montar" && (
          <>
            <h2 className="text-sm font-bold">Suas posições</h2>
            <ol className="mt-2 divide-y divide-line">
              {props.posicoesMontar.map((p, i) => (
                <li key={i} className="py-3 flex flex-wrap items-center gap-4">
                  <span className="shrink-0 w-6 h-6 rounded-full bg-ink text-white text-xs font-bold grid place-items-center">{i + 1}</span>
                  <input
                    value={p.rotulo}
                    onChange={(e) => {
                      const novas = [...props.posicoesMontar];
                      novas[i] = { ...p, rotulo: e.target.value };
                      props.setPosicoesMontar(novas);
                    }}
                    placeholder={`Ex.: O que preciso saber`}
                    aria-label={`Nome da posição ${i + 1}`}
                    maxLength={60}
                    className="flex-1 min-w-[160px] h-10 px-3 rounded-lg border border-line bg-white text-sm focus:outline-none focus:border-ink"
                  />
                  <SeletorArea
                    valor={p.area}
                    rotulo={`Assunto da posição ${i + 1}`}
                    onChange={(a) => {
                      const novas = [...props.posicoesMontar];
                      novas[i] = { ...p, area: a };
                      props.setPosicoesMontar(novas);
                    }}
                  />
                  <button
                    type="button"
                    onClick={() => props.setPosicoesMontar(props.posicoesMontar.filter((_, j) => j !== i))}
                    disabled={props.posicoesMontar.length <= 1}
                    className="w-10 h-10 rounded-lg text-muted hover:bg-paper disabled:opacity-30"
                    aria-label={`Remover posição ${i + 1}`}
                  >
                    ✕
                  </button>
                </li>
              ))}
            </ol>
            <button
              type="button"
              onClick={() => props.setPosicoesMontar([...props.posicoesMontar, { rotulo: "", area: "geral" }])}
              disabled={props.posicoesMontar.length >= MAX_CARTAS}
              className="mt-4 h-10 px-4 rounded-lg border border-dashed border-muted text-sm font-semibold hover:border-ink disabled:opacity-40"
            >
              + Adicionar posição
            </button>
          </>
        )}
      </div>

      <div className="mt-8 pt-8 border-t border-line">
        <label htmlFor="pergunta" className="text-sm font-bold">
          Sua pergunta <span className="font-normal text-muted">(opcional)</span>
        </label>
        <input
          id="pergunta"
          value={props.pergunta}
          onChange={(e) => props.setPergunta(e.target.value)}
          placeholder="Ex.: O que preciso saber sobre o meu trabalho agora?"
          maxLength={160}
          className="mt-4 w-full h-12 px-4 rounded-lg border border-line bg-white text-sm focus:outline-none focus:border-ink"
        />
        <button
          type="button"
          onClick={props.onTirar}
          className="mt-6 w-full sm:w-auto h-12 px-8 rounded-lg bg-ink text-white text-sm font-bold hover:bg-ink-soft"
        >
          Embaralhar e tirar as cartas
        </button>
      </div>
    </div>
  );
}

function SeletorArea({
  valor,
  onChange,
  rotulo,
  largo = false,
}: {
  valor: AreaId;
  onChange: (a: AreaId) => void;
  rotulo: string;
  largo?: boolean;
}) {
  return (
    <select
      value={valor}
      onChange={(e) => onChange(e.target.value as AreaId)}
      aria-label={rotulo}
      className={`h-10 px-3 rounded-lg border border-line bg-white text-sm focus:outline-none focus:border-ink ${largo ? "w-full" : "w-48"}`}
    >
      {AREAS.map((a) => (
        <option key={a.id} value={a.id}>
          {a.nome}
        </option>
      ))}
    </select>
  );
}

/* ---------- A mesa com as cartas ---------- */

function CartaNaMesa({
  carta,
  numero,
  rotulo,
  ativa,
  onClick,
  largura,
  legenda,
  deitada = false,
}: {
  carta: CartaMesa | undefined;
  numero: number;
  rotulo: string;
  ativa: boolean;
  onClick: () => void;
  largura: number;
  legenda?: string;
  deitada?: boolean;
}) {
  if (!carta) return null;
  return (
    <button
      type="button"
      onClick={onClick}
      aria-pressed={ativa}
      aria-label={`Posição ${numero}, ${rotulo}: ${carta.nome}`}
      title={`${numero}. ${rotulo}: ${carta.nome}`}
      className="group relative block text-left focus:outline-none pointer-events-auto"
      style={{ width: largura, transform: deitada ? "rotate(90deg)" : undefined }}
    >
      <span
        className={`relative block rounded-lg overflow-hidden bg-ink-soft ring-offset-4 ring-offset-ink ${ativa ? "ring-2 ring-amber" : "group-hover:ring-2 group-hover:ring-white/40 group-focus-visible:ring-2 group-focus-visible:ring-white"}`}
        style={{ aspectRatio: "11 / 19" }}
      >
        {carta.mini || carta.imagem ? (
          <img
            src={(largura > 120 ? carta.imagem : carta.mini) ?? carta.imagem ?? ""}
            alt={`Carta ${carta.nome} do Tarô Rider-Waite`}
            className="w-full h-full object-cover"
          />
        ) : (
          <span className="grid place-items-center h-full p-2 text-xs text-white text-center">{carta.nome}</span>
        )}
        <span className={`absolute top-1 left-1 rounded-full bg-ink/80 text-white font-bold grid place-items-center ${largura < 72 ? "w-4 h-4 text-[10px]" : "w-6 h-6 text-xs"}`}>{numero}</span>
      </span>
      {legenda && (
        <span className="block mt-2">
          <span className="block text-xs font-semibold text-white truncate">{rotulo}</span>
          <span className="block text-xs text-white/60 truncate">{legenda}</span>
        </span>
      )}
    </button>
  );
}

function Mesa({
  leitura,
  porNumero,
  selecionada,
  onSelecionar,
}: {
  leitura: Leitura;
  porNumero: Map<number, CartaMesa>;
  selecionada: number | null;
  onSelecionar: (i: number) => void;
}) {
  const total = leitura.cartas.length;
  // No celular as cartas ficam menores para a tiragem caber na tela sem rolar para o lado
  const [estreito, setEstreito] = useState(false);
  useEffect(() => {
    const mq = window.matchMedia("(max-width: 639px)");
    const atualizar = () => setEstreito(mq.matches);
    atualizar();
    mq.addEventListener("change", atualizar);
    return () => mq.removeEventListener("change", atualizar);
  }, []);

  if (leitura.desenho === "cruz-celta" && total === 10) {
    // Desenho tradicional (A. E. Waite): a cruz à esquerda e a coluna de 4 cartas à direita.
    // [linha, coluna] de cada posição na grade de 4 linhas por 5 colunas.
    const lugar: Record<number, [number, number]> = {
      0: [2, 2], 2: [3, 2], 3: [2, 1], 4: [1, 2], 5: [2, 3],
      6: [4, 5], 7: [3, 5], 8: [2, 5], 9: [1, 5],
    };
    const W = estreito ? 52 : 88;
    const carta = (i: number, deitada = false) => (
      <CartaNaMesa
        carta={porNumero.get(leitura.cartas[i])}
        numero={i + 1}
        rotulo={leitura.posicoes[i].rotulo}
        ativa={selecionada === i}
        onClick={() => onSelecionar(i)}
        largura={W}
        deitada={deitada}
      />
    );
    return (
      <div className="overflow-x-auto">
        <div
          className="grid gap-y-4 gap-x-6 sm:gap-x-10 mx-auto w-max"
          style={{ gridTemplateColumns: `repeat(3, ${W}px) 0px ${W}px`, gridTemplateRows: `repeat(4, auto)` }}
        >
          {Object.entries(lugar).map(([i, [l, c]]) => (
            <div key={i} style={{ gridRow: l, gridColumn: c }} className="relative grid place-items-center">
              {carta(Number(i))}
              {Number(i) === 0 && (
                <div className="absolute inset-0 grid place-items-center pointer-events-none">
                  {carta(1, true)}
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    );
  }

  const largura = estreito
    ? (total <= 1 ? 160 : total <= 3 ? 88 : 72)
    : (total <= 1 ? 200 : total <= 3 ? 168 : total <= 5 ? 120 : 96);
  return (
    <div className="flex flex-wrap justify-center gap-x-4 sm:gap-x-6 gap-y-8">
      {leitura.cartas.map((n, i) => (
        <CartaNaMesa
          key={i}
          carta={porNumero.get(n)}
          numero={i + 1}
          rotulo={leitura.posicoes[i].rotulo}
          legenda={nomeArea(leitura.posicoes[i].area)}
          ativa={selecionada === i}
          onClick={() => onSelecionar(i)}
          largura={largura}
        />
      ))}
    </div>
  );
}

/* ---------- Painel da carta ---------- */

const TITULO_AREA: Record<AreaId, string> = {
  geral: "O que a carta diz",
  amor: "No amor",
  trabalho: "No trabalho e no dinheiro",
  emocoes: "Nas emoções e no bem-estar",
  conselho: "Como conselho",
  mensagem: "A mensagem da carta",
};

function PainelCarta({ carta, posicao, indice }: { carta: CartaMesa; posicao: Posicao; indice: number }) {
  return (
    <div>
      <p className="text-xs font-bold uppercase tracking-wider text-gold">
        Posição {indice + 1} · {posicao.rotulo}
      </p>
      {carta.imagem && (
        <img
          src={carta.imagem}
          alt={`Carta ${carta.nome} do Tarô Rider-Waite`}
          className="mt-4 w-full max-w-[160px] rounded-lg shadow-soft"
        />
      )}
      <h2 className="mt-6 text-2xl font-bold">{carta.nome}</h2>
      <ul className="mt-4 flex flex-wrap gap-2" aria-label="Palavras-chave">
        {carta.palavras.slice(0, 4).map((p) => (
          <li key={p} className="px-3 py-1 rounded-full bg-paper border border-line text-xs font-semibold">
            {p}
          </li>
        ))}
      </ul>
      <div className="mt-6 pt-6 border-t border-line">
        <h3 className="text-sm font-bold">{TITULO_AREA[posicao.area]}</h3>
        <div className="mt-2 space-y-4 text-sm leading-relaxed text-ink/90">
          {carta.textos[posicao.area].split("\n\n").map((par, i) => (
            <p key={i}>{par}</p>
          ))}
        </div>
      </div>
      <a
        href={carta.url}
        target="_blank"
        rel="noopener"
        className="mt-6 inline-flex items-center h-10 px-4 rounded-lg border border-line bg-paper text-sm font-semibold hover:border-ink"
      >
        Ler o significado completo
      </a>
    </div>
  );
}

function ComoFunciona() {
  const passos = [
    { t: "Escolha a tiragem", d: "Pronta, sorteio livre ou montada por você." },
    { t: "Defina o assunto", d: "Cada posição pode falar de amor, trabalho, emoções ou ser um conselho." },
    { t: "Tire as cartas", d: "O baralho de 78 cartas é embaralhado e cada posição recebe uma carta." },
    { t: "Guarde a leitura", d: "Salve as cartas e suas anotações no seu perfil." },
  ];
  return (
    <div>
      <p className="text-xs font-bold uppercase tracking-wider text-gold">Como funciona</p>
      <ol className="mt-6 space-y-6">
        {passos.map((p, i) => (
          <li key={p.t} className="flex gap-4">
            <span className="shrink-0 w-8 h-8 rounded-full bg-ink text-white text-sm font-bold grid place-items-center">{i + 1}</span>
            <span>
              <span className="block text-sm font-bold">{p.t}</span>
              <span className="block mt-1 text-sm text-muted leading-relaxed">{p.d}</span>
            </span>
          </li>
        ))}
      </ol>
    </div>
  );
}
