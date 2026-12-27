"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useMemo, useState } from "react";
import BuscaArcanos from "@/components/arcanos/BuscaArcanos";
import { itensLoja } from "@/lib/buscaItens";
import { Lang, UI_TEXT } from "@/lib/i18n";
import LanguageSwitcher from "@/components/LanguageSwitcher";
import { BagIcon, UserIcon } from "@/components/Icons";

export type NavItem = { href: string; label: string };

export default function SiteHeader({
  lang,
  onLangChange,
  cartCount,
  onCartOpen,
  nav,
  homeHref = "/",
}: {
  lang: Lang;
  onLangChange: (l: Lang) => void;
  cartCount: number;
  onCartOpen: () => void;
  nav: NavItem[];
  homeHref?: string;
}) {
  const t = UI_TEXT[lang];
  const pathname = usePathname() || "";
  // Busca do topo: e-books, combo e as 78 cartas
  const itensBusca = useMemo(() => itensLoja(lang), [lang]);
  const [buscaAberta, setBuscaAberta] = useState(false);
  useEffect(() => setBuscaAberta(false), [pathname]);
  // Seção "Significado das cartas": endereço próprio em cada idioma
  const cartasHref = lang === "es" ? "/significado-de-las-cartas" : "/significado-das-cartas";
  const naSecaoCartas =
    pathname.startsWith("/significado-das-cartas") || pathname.startsWith("/significado-de-las-cartas");
  // Arcanos Menores: a página dos 56 e as cartas dos quatro naipes
  const naMenores =
    naSecaoCartas && /(\/arcanos-menores|-de-(paus|copas|espadas|ouros|bastos|oros))$/.test(pathname);
  // Blog: os artigos, com endereço próprio em cada idioma
  const blogHref = lang === "es" ? "/articulos" : "/artigos";
  const naSecaoBlog = pathname.startsWith("/artigos") || pathname.startsWith("/articulos");
  const conteudos = [
    { href: cartasHref, label: t.navSignificado, ativo: naSecaoCartas && !naMenores },
    { href: `${cartasHref}/arcanos-menores`, label: t.navMenores, ativo: naMenores },
    { href: blogHref, label: t.navBlog, ativo: naSecaoBlog },
  ];
  // "Dúvidas" fica do lado direito, depois do traço; os outros links da loja ficam à esquerda
  const ehDuvidas = (n: NavItem) => n.href.endsWith("#duvidas");
  const navLoja = nav.filter((n) => !ehDuvidas(n));
  const navDireita = nav.filter(ehDuvidas);
  return (
    <>
      {/* Faixa de confiança */}
      <div className="bg-ink-deep text-white/80 text-xs">
        <div className="max-w-6xl mx-auto px-4 sm:px-8 h-8 flex items-center justify-center gap-8">
          <span className="sm:hidden">{destacar(t.anuncioCurto, t.anunciosDestaque)}</span>
          {t.anuncios.map((a, i) => (
            <span key={i} className="hidden sm:inline-flex items-center gap-2">
              <span className="w-1 h-1 rounded-full bg-amber" aria-hidden="true" />
              <span>{destacar(a, t.anunciosDestaque)}</span>
            </span>
          ))}
        </div>
      </div>

      <header className="sticky top-0 z-40 bg-ink/95 backdrop-blur-md border-b border-white/10">
        <div className="max-w-6xl mx-auto px-4 sm:px-8 h-16 sm:h-20 flex items-center justify-between gap-2 sm:gap-4">
          <Link href={homeHref} className="flex items-center shrink-0" aria-label="O Caminho das Cartas">
            <img
              src="/images/logo_white.png"
              alt="Caminho das Cartas"
              className="h-5 sm:h-8 lg:h-9 w-auto object-contain"
            />
          </Link>

          {/* Busca: em telas largas fica entre a logo e Minha Conta */}
          <div className="hidden lg:block flex-1 max-w-md mx-8">
            <BuscaArcanos key={lang} lang={lang} itens={itensBusca} variante="cabecalho" />
          </div>

          <div className="flex items-center gap-1 sm:gap-4">
            {/* No celular e no tablet, a lupa abre o campo numa linha logo abaixo */}
            <button
              type="button"
              onClick={() => setBuscaAberta((v) => !v)}
              aria-label="Buscar"
              aria-expanded={buscaAberta}
              className={`lg:hidden inline-flex items-center justify-center h-10 w-10 rounded-full transition-colors ${buscaAberta ? "text-amber" : "text-white/90 hover:text-amber"}`}
            >
              <svg aria-hidden="true" viewBox="0 0 24 24" className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
                <circle cx="11" cy="11" r="7" />
                <path d="m20 20-3.5-3.5" />
              </svg>
            </button>
            <Link
              href="/minha-conta"
              aria-label={t.minhaConta}
              className="inline-flex items-center justify-center gap-2 h-10 w-10 sm:w-auto sm:px-4 rounded-full text-white/90 text-sm font-medium hover:text-amber transition-colors"
            >
              <UserIcon className="w-5 h-5 sm:hidden" />
              <span className="hidden sm:inline">{t.minhaConta}</span>
            </Link>
            <button
              type="button"
              onClick={onCartOpen}
              aria-label={`${t.sacola} (${cartCount})`}
              className="inline-flex items-center gap-2 h-10 pl-2 pr-2 sm:pl-4 rounded-full border border-white/25 text-white text-sm font-semibold hover:border-amber transition-colors"
            >
              <BagIcon className="w-5 h-5" />
              <span className="hidden sm:inline">{t.sacola}</span>
              <span className="inline-flex items-center justify-center min-w-[24px] h-6 px-2 rounded-full bg-amber text-ink text-xs font-bold">
                {cartCount}
              </span>
            </button>
            <LanguageSwitcher lang={lang} onChange={onLangChange} />
          </div>
        </div>
        {buscaAberta && (
          <div className="lg:hidden max-w-6xl mx-auto px-4 sm:px-8 pb-4">
            <BuscaArcanos key={lang} lang={lang} itens={itensBusca} variante="cabecalho" autoFocus />
          </div>
        )}
      </header>

      {/* Segunda linha: à esquerda os links da loja, um traço, à direita os conteúdos e Dúvidas.
          No celular a linha inteira rola para o lado. Para incluir outro link de conteúdo,
          é só acrescentar um item em "conteudos". */}
      <nav aria-label="Menu" className="bg-ink border-b border-white/10">
        <ul className="max-w-6xl mx-auto px-4 sm:px-8 h-12 flex items-center gap-6 sm:gap-8 overflow-x-auto whitespace-nowrap text-sm font-medium [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
          {navLoja.map((n) => (
            <li key={n.href} className="shrink-0">
              <a href={n.href} className="text-white/80 hover:text-amber transition-colors">
                {n.label}
              </a>
            </li>
          ))}
          <li aria-hidden="true" className="shrink-0 w-px h-4 bg-white/25" />
          {conteudos.map((c) => (
            <li key={c.href} className="shrink-0">
              <Link
                href={c.href}
                aria-current={c.ativo ? "page" : undefined}
                className="inline-flex items-center gap-2 text-amber hover:text-white transition-colors"
              >
                <span aria-hidden="true">✦</span>
                {c.label}
              </Link>
            </li>
          ))}
          {navDireita.map((n) => (
            <li key={n.href} className="shrink-0">
              <a href={n.href} className="text-white/80 hover:text-amber transition-colors">
                {n.label}
              </a>
            </li>
          ))}
        </ul>
      </nav>
    </>
  );
}

/** Põe em negrito rosa os trechos de destaque da faixa de confiança. */
function destacar(texto: string, termos: readonly string[]) {
  const lista = [...termos].sort((a, b) => b.length - a.length);
  const partes: React.ReactNode[] = [];
  let resto = texto;
  let k = 0;
  while (resto) {
    let pos = -1;
    let termo = "";
    for (const t of lista) {
      const i = resto.indexOf(t);
      if (i !== -1 && (pos === -1 || i < pos)) { pos = i; termo = t; }
    }
    if (pos === -1) { partes.push(resto); break; }
    if (pos > 0) partes.push(resto.slice(0, pos));
    partes.push(<strong key={k++} className="font-bold text-rosa">{termo}</strong>);
    resto = resto.slice(pos + termo.length);
  }
  return partes;
}
