"use client";

import { useEffect, useRef, useState } from "react";
import type { EbookItem } from "@/data/catalog";
import { CloseIcon } from "@/components/Icons";
import { EstrelasEscolha } from "./Estrelas";
import MensagemAviso from "./MensagemAviso";
import { botaoPrimario, botaoTexto, campo, rotulo, subtitulo, type Aviso } from "./estilos";
import type { ContextoConta, MinhaAvaliacao } from "./tipos";

const LIMITE = 1000;

// Janela "Avaliar este e-book". Cantos: janela com raio 32 e respiro 24 (40 e 32 no sm),
// então campos e botões encostados ficam com raio 8.
export default function ModalAvaliacao({
  ctx,
  livro,
  atual,
  onFechar,
  onSalvo,
}: {
  ctx: ContextoConta;
  livro: EbookItem;
  atual: MinhaAvaliacao | null;
  onFechar: () => void;
  onSalvo: (ebookId: string, valor: MinhaAvaliacao | null, mensagem: string) => void;
}) {
  const { t } = ctx;
  const [nota, setNota] = useState(atual?.nota ?? 0);
  const [comentario, setComentario] = useState(atual?.comentario ?? "");
  const [aviso, setAviso] = useState<Aviso>(null);
  const [ocupado, setOcupado] = useState(false);
  const caixa = useRef<HTMLDivElement>(null);

  // Esc fecha, o foco começa dentro da janela e a página de trás não rola
  useEffect(() => {
    const anterior = document.activeElement as HTMLElement | null;
    caixa.current?.querySelector<HTMLElement>("[role=radio]")?.focus();
    const tecla = (e: KeyboardEvent) => e.key === "Escape" && onFechar();
    document.addEventListener("keydown", tecla);
    const overflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", tecla);
      document.body.style.overflow = overflow;
      anterior?.focus();
    };
  }, [onFechar]);

  async function salvar(e: React.FormEvent) {
    e.preventDefault();
    if (nota < 1) {
      setAviso({ tipo: "erro", texto: t.escolhaNota });
      return;
    }
    const valor = { nota, comentario: comentario.trim().slice(0, LIMITE) };
    if (ctx.demo) {
      onSalvo(livro.id, valor, t.avaliacaoSalva);
      return;
    }
    if (!ctx.supabase || !ctx.user) return;
    setOcupado(true);
    setAviso(null);
    const r = atual
      ? await ctx.supabase
          .from("avaliacoes")
          .update({ nota: valor.nota, comentario: valor.comentario || null, atualizado_em: new Date().toISOString() })
          .eq("user_id", ctx.user.id)
          .eq("ebook_id", livro.id)
      : await ctx.supabase
          .from("avaliacoes")
          .insert({ user_id: ctx.user.id, ebook_id: livro.id, nota: valor.nota, comentario: valor.comentario || null });
    setOcupado(false);
    if (r.error) {
      setAviso({ tipo: "erro", texto: t.erroAvaliacao });
      return;
    }
    onSalvo(livro.id, valor, t.avaliacaoSalva);
  }

  async function excluir() {
    if (ctx.demo) {
      onSalvo(livro.id, null, t.avaliacaoExcluida);
      return;
    }
    if (!ctx.supabase || !ctx.user) return;
    setOcupado(true);
    const r = await ctx.supabase.from("avaliacoes").delete().eq("user_id", ctx.user.id).eq("ebook_id", livro.id);
    setOcupado(false);
    if (r.error) {
      setAviso({ tipo: "erro", texto: t.erroAvaliacao });
      return;
    }
    onSalvo(livro.id, null, t.avaliacaoExcluida);
  }

  return (
    <div
      className="fixed inset-0 z-50 flex items-end justify-center bg-ink-deep/60 p-4 sm:items-center"
      onMouseDown={(e) => e.target === e.currentTarget && onFechar()}
    >
      <div
        ref={caixa}
        role="dialog"
        aria-modal="true"
        aria-labelledby="avaliar-titulo"
        className="max-h-[calc(100vh-32px)] w-full max-w-lg overflow-y-auto rounded-[32px] bg-card p-6 shadow-book sm:rounded-[40px] sm:p-8"
      >
        <form onSubmit={salvar} className="flex flex-col gap-8">
          <div className="flex items-start gap-4">
            <img
              src={livro.capa}
              alt={t.capaDe(livro.titulo)}
              className="w-16 shrink-0 aspect-[1/1.414] rounded-lg object-cover shadow-soft"
            />
            <div className="flex flex-1 flex-col gap-2">
              <h2 id="avaliar-titulo" className="font-display text-xl font-bold leading-tight text-ink">
                {t.avaliarTitulo}
              </h2>
              <p className="text-sm font-semibold text-ink">{livro.titulo}</p>
              <p className={subtitulo}>{t.avaliarSub}</p>
            </div>
            <button
              type="button"
              onClick={onFechar}
              aria-label={t.fechar}
              className="-mr-2 -mt-2 flex h-12 w-12 shrink-0 items-center justify-center rounded-lg text-muted hover:bg-paper hover:text-ink"
            >
              <CloseIcon className="h-5 w-5" />
            </button>
          </div>

          <div className="flex flex-col gap-2">
            <span className={rotulo}>{t.notaLabel}</span>
            <div className="-ml-2 flex flex-wrap items-center gap-x-4 gap-y-2">
              <EstrelasEscolha nota={nota} onChange={setNota} rotuloGrupo={t.notaLabel} rotuloEstrela={t.estrelas} />
              {nota > 0 && <span className="text-sm font-semibold text-muted">{t.notaNomes[nota]}</span>}
            </div>
          </div>

          <div className="flex flex-col gap-2">
            <label htmlFor="avaliar-comentario" className={rotulo}>
              {t.comentarioLabel}
            </label>
            <textarea
              id="avaliar-comentario"
              value={comentario}
              maxLength={LIMITE}
              rows={4}
              onChange={(e) => setComentario(e.target.value)}
              placeholder={t.comentarioPlaceholder}
              className={`${campo} h-auto min-h-[120px] resize-y py-3 leading-relaxed`}
            />
            <div className="flex items-start justify-between gap-4 text-xs text-muted">
              <span>{t.avisoPublico}</span>
              <span className="shrink-0 tabular-nums">
                {comentario.length}/{LIMITE}
              </span>
            </div>
          </div>

          <MensagemAviso aviso={aviso} />

          <div className="flex flex-col-reverse gap-2 sm:flex-row sm:items-center sm:justify-between">
            {atual ? (
              <button type="button" onClick={excluir} disabled={ocupado} className={`${botaoTexto} sm:-ml-4`}>
                {t.excluirAvaliacao}
              </button>
            ) : (
              <button type="button" onClick={onFechar} className={`${botaoTexto} sm:-ml-4`}>
                {t.cancelar}
              </button>
            )}
            <button type="submit" disabled={ocupado} className={botaoPrimario}>
              {ocupado ? t.salvando : atual ? t.salvarAvaliacao : t.enviarAvaliacao}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
