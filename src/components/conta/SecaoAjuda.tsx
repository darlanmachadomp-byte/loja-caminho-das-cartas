import Link from "next/link";
import { EMAIL_ATENDIMENTO } from "@/lib/contato";
import { ArrowIcon, ShieldIcon } from "@/components/Icons";
import { blocoTitulo, divisor, linkTexto, painel, subtitulo, titulo, tituloBloco } from "./estilos";
import type { ContextoConta } from "./tipos";

// Ajuda: atendimento, garantia de 7 dias e as páginas de informação.
export default function SecaoAjuda({ ctx }: { ctx: ContextoConta }) {
  const { t, lang } = ctx;
  const links = [
    { href: "/#duvidas", texto: t.duvidas },
    { href: "/termos", texto: t.termos },
    { href: "/privacidade", texto: t.privacidade },
  ];
  const sufixo = lang === "es" ? "?lang=es" : "";

  return (
    <section aria-labelledby="secao-ajuda" className={painel}>
      <div className={blocoTitulo}>
        <h2 id="secao-ajuda" className={titulo}>
          {t.ajudaTitulo}
        </h2>
        <p className={subtitulo}>{t.ajudaSub}</p>
      </div>

      <div className="flex flex-col gap-4">
        <h3 className={tituloBloco}>{t.atendimentoTitulo}</h3>
        <a href={`mailto:${EMAIL_ATENDIMENTO}`} className={`${linkTexto} break-all text-base`}>
          {EMAIL_ATENDIMENTO}
        </a>
        <p className={subtitulo}>{t.atendimentoTexto}</p>
        <Link href={`/atendimento${sufixo}`} className={`${linkTexto} self-start text-sm`}>
          {t.verAtendimento}
        </Link>
      </div>

      <hr className={divisor} />

      <div className="flex gap-4">
        <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-violet-soft text-violet">
          <ShieldIcon className="h-6 w-6" />
        </span>
        <div className="flex flex-col gap-2">
          <h3 className={tituloBloco}>{t.garantiaTitulo}</h3>
          <p className="text-sm leading-relaxed text-ink/80">{t.garantiaTexto}</p>
          <Link href={`/atendimento${sufixo}`} className={`${linkTexto} self-start text-sm`}>
            {t.pedirReembolso}
          </Link>
        </div>
      </div>

      <hr className={divisor} />

      <div className="flex flex-col gap-2">
        <h3 className={tituloBloco}>{t.maisLinks}</h3>
        <ul className="-mx-4 flex flex-col">
          {links.map((l) => (
            <li key={l.href}>
              <Link
                href={l.href}
                className="flex h-12 items-center justify-between gap-4 rounded-lg px-4 text-sm font-semibold text-ink transition-colors hover:bg-paper"
              >
                {l.texto}
                <ArrowIcon className="h-4 w-4 text-muted" />
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
