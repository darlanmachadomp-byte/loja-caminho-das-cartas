"use client";

import { useCallback, useState } from "react";
import Link from "next/link";
import { findProductById, type EbookItem } from "@/data/catalog";
import { localizeBook } from "@/lib/i18n";
import { dataCurta } from "@/lib/contaTextos";
import { DownloadIcon, StarIcon } from "@/components/Icons";
import { EstrelasNota } from "./Estrelas";
import MensagemAviso from "./MensagemAviso";
import ModalAvaliacao from "./ModalAvaliacao";
import { blocoTitulo, botaoPrimario, botaoSecundario, painel, subtitulo, titulo, type Aviso } from "./estilos";
import type { ContextoConta, ItemBiblioteca, MinhaAvaliacao } from "./tipos";

// Meus e-books: capa, data da compra, baixar e avaliar.
// Card com raio 24 e respiro 16, então a capa e os botões ficam com raio 8.
export default function SecaoEbooks({
  ctx,
  biblioteca,
  avaliacoes,
  onAvaliacao,
}: {
  ctx: ContextoConta;
  biblioteca: ItemBiblioteca[];
  avaliacoes: Record<string, MinhaAvaliacao>;
  onAvaliacao: (ebookId: string, valor: MinhaAvaliacao | null) => void;
}) {
  const { t, lang } = ctx;
  const [aviso, setAviso] = useState<Aviso>(null);
  const [baixando, setBaixando] = useState<string | null>(null);
  const [avaliando, setAvaliando] = useState<EbookItem | null>(null);
  const fecharModal = useCallback(() => setAvaliando(null), []);

  const livros = biblioteca
    .map((item) => {
      const produto = findProductById(item.ebookId);
      return produto ? { livro: localizeBook(produto, lang), compradoEm: item.compradoEm } : null;
    })
    .filter((x): x is { livro: EbookItem; compradoEm: string } => Boolean(x));

  async function baixar(ebookId: string) {
    if (ctx.demo) {
      setAviso({ tipo: "ok", texto: t.demoAviso });
      return;
    }
    if (!ctx.token) return;
    setBaixando(ebookId);
    setAviso({ tipo: "ok", texto: t.gerandoDownload });
    try {
      const res = await fetch(`/api/download/${ebookId}`, { headers: { Authorization: `Bearer ${ctx.token}` } });
      const data = await res.json();
      if (!res.ok || !data.url) throw new Error(data.error || t.erroDownload);
      setAviso(null);
      window.open(data.url, "_blank", "noopener");
    } catch (err) {
      setAviso({ tipo: "erro", texto: err instanceof Error && err.message ? err.message : t.erroDownload });
    } finally {
      setBaixando(null);
    }
  }

  if (livros.length === 0) {
    return (
      <section aria-labelledby="secao-ebooks" className={`${painel} items-center text-center`}>
        <div className={`${blocoTitulo} items-center`}>
          <h2 id="secao-ebooks" className={titulo}>
            {t.nenhumEbook}
          </h2>
          <p className={subtitulo}>{t.nenhumEbookSub}</p>
        </div>
        <Link href="/#colecao" className={botaoPrimario}>
          {t.explorar}
        </Link>
      </section>
    );
  }

  return (
    <section aria-labelledby="secao-ebooks" className="flex flex-col gap-8">
      <div className={blocoTitulo}>
        <h2 id="secao-ebooks" className={titulo}>
          {t.ebooksTitulo}
        </h2>
        <p className={subtitulo}>{t.ebooksSub}</p>
      </div>

      <MensagemAviso aviso={aviso} />

      <ul className="grid grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-6 xl:grid-cols-3">
        {livros.map(({ livro, compradoEm }) => {
          const minha = avaliacoes[livro.id];
          return (
            <li key={livro.id} className="flex flex-col gap-6 rounded-3xl border border-line bg-card p-4">
              <div className="flex items-start gap-4">
                <Link href={`/produto/${livro.id}`} className="shrink-0">
                  <img
                    src={livro.capa}
                    alt={t.capaDe(livro.titulo)}
                    width={80}
                    height={113}
                    loading="lazy"
                    className="w-20 aspect-[1/1.414] rounded-lg object-cover shadow-soft"
                  />
                </Link>
                <div className="flex min-w-0 flex-col gap-2 pt-1">
                  <h3 className="font-display text-base font-bold leading-snug text-ink">{livro.titulo}</h3>
                  <p className="text-xs text-muted">{t.compradoEm(dataCurta(compradoEm, lang))}</p>
                  {minha && (
                    <div className="flex flex-col gap-1 pt-1">
                      <span className="text-xs font-semibold text-muted">{t.suaNota}</span>
                      <EstrelasNota nota={minha.nota} rotulo={`${t.suaNota}: ${t.estrelas(minha.nota)}`} />
                    </div>
                  )}
                </div>
              </div>

              <div className="mt-auto flex flex-col gap-2">
                <button
                  type="button"
                  onClick={() => baixar(livro.id)}
                  disabled={baixando === livro.id}
                  className={`${botaoPrimario} w-full`}
                >
                  <DownloadIcon className="h-4 w-4" />
                  {t.baixarPdf}
                </button>
                <button type="button" onClick={() => setAvaliando(livro)} className={`${botaoSecundario} w-full`}>
                  <StarIcon className="h-4 w-4 text-amber-dark" />
                  {minha ? t.editarAvaliacao : t.avaliar}
                </button>
              </div>
            </li>
          );
        })}
      </ul>

      {avaliando && (
        <ModalAvaliacao
          ctx={ctx}
          livro={avaliando}
          atual={avaliacoes[avaliando.id] ?? null}
          onFechar={fecharModal}
          onSalvo={(id, valor, mensagem) => {
            onAvaliacao(id, valor);
            setAvaliando(null);
            setAviso({ tipo: "ok", texto: mensagem });
          }}
        />
      )}
    </section>
  );
}
