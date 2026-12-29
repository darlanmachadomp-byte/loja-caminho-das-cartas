import Link from "next/link";
import { Lang, UI_TEXT } from "@/lib/i18n";
import { EMPRESA } from "@/lib/empresa";
import BotaoCookies from "@/components/BotaoCookies";

export default function SiteFooter({ lang, homeHref = "" }: { lang: Lang; homeHref?: string }) {
  const t = UI_TEXT[lang];
  return (
    <div className="mt-auto">
    <footer className="bg-ink text-white/70">
      <div className="max-w-6xl mx-auto px-4 sm:px-8 pt-16 pb-8">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12">
          <div className="md:col-span-6 flex flex-col gap-4">
            <img
              src="/images/logo_white.png"
              alt="Caminho das Cartas"
              className="h-8 w-auto object-contain self-start"
            />
            <p className="text-sm leading-relaxed max-w-sm">{t.footerTagline}</p>
          </div>
          <div className="md:col-span-3 flex flex-col gap-4">
            <span className="text-xs font-bold tracking-[0.16em] uppercase text-amber">
              {t.footerLoja}
            </span>
            <ul className="flex flex-col gap-3 text-sm">
              <li><a href={`${homeHref}#colecao`} className="text-white hover:text-amber transition-colors">{t.navColecao}</a></li>
              <li><a href={`${homeHref}#combo`} className="text-white hover:text-amber transition-colors">{t.navCombo}</a></li>
              <li><Link href={lang === "es" ? "/significado-de-las-cartas" : "/significado-das-cartas"} className="text-white hover:text-amber transition-colors">{t.navSignificado}</Link></li>
              <li><Link href={lang === "es" ? "/significado-de-las-cartas/arcanos-menores" : "/significado-das-cartas/arcanos-menores"} className="text-white hover:text-amber transition-colors">{t.navMenores}</Link></li>
              <li><Link href={lang === "es" ? "/articulos" : "/artigos"} className="text-white hover:text-amber transition-colors">{t.navArtigos}</Link></li>
              {lang !== "es" && <li><Link href="/livros-recomendados" className="text-white hover:text-amber transition-colors">Livros recomendados</Link></li>}
              <li><Link href="/minha-conta" className="text-white hover:text-amber transition-colors">{t.minhaConta}</Link></li>
            </ul>
          </div>
          <div className="md:col-span-3 flex flex-col gap-4">
            <span className="text-xs font-bold tracking-[0.16em] uppercase text-amber">
              {t.footerAjuda}
            </span>
            <ul className="flex flex-col gap-3 text-sm">
              <li><a href={`${homeHref}#duvidas`} className="text-white hover:text-amber transition-colors">{t.perguntasFrequentes}</a></li>
              <li><a href="mailto:darlan.machado.mp@gmail.com" className="text-white hover:text-amber transition-colors break-all">darlan.machado.mp@gmail.com</a></li>
              <li><Link href="/atendimento" className="text-white hover:text-amber transition-colors">{t.atendimento}</Link></li>
              <li><Link href="/privacidade" className="text-white hover:text-amber transition-colors">{t.politicaPrivacidade}</Link></li>
              <li><Link href="/termos" className="text-white hover:text-amber transition-colors">{t.termosUso}</Link></li>
            </ul>
          </div>
        </div>
        <div className="mt-12 pt-8 border-t border-white/10 flex flex-col gap-2 text-xs leading-relaxed text-white/50">
          <span>© 2026 O Caminho das Cartas · ocaminhodascartas.com.br</span>
          <span>
            {EMPRESA.nome} · CNPJ {EMPRESA.cnpj} · {EMPRESA.email}
          </span>
          <BotaoCookies lang={lang} className="self-start text-amber hover:underline" />
        </div>
      </div>
    </footer>
    </div>
  );
}
