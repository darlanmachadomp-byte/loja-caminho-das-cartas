"use client";

import Link from "next/link";
import { AVISO_ASSOCIADO, LIVROS_BASE, type LivrosAmazonResultado } from "@/data/livrosAmazon";
import LivroAmazonCard, { avisoPrecos } from "@/components/livros/LivroAmazonCard";
import { ControlesVitrine, Vitrine, useModoVitrine } from "@/components/Vitrine";

// Bloco da página inicial: livros e baralhos da Amazon com os cards da coleção.
// No carrossel entram todos; na grade, os 8 primeiros. Os que têm desconto naquele momento vêm primeiro.
export default function LivrosAmazonSecao({ dados }: { dados?: LivrosAmazonResultado }) {
  const [modo, setModo] = useModoVitrine();
  if (!dados || (!dados.livros.length && !dados.baralhos.length)) return null;
  const todos = [...dados.livros, ...dados.baralhos].sort((a, b) => Number(!!b.descontoPct) - Number(!!a.descontoPct));
  const itens = modo === "grade" ? todos.slice(0, 8) : todos;
  const aviso = avisoPrecos(dados.atualizadoEm);

  return (
    <section id="livros" aria-labelledby="livros-titulo" className="bg-parch/60 border-y border-line">
      <div className="max-w-6xl mx-auto px-4 sm:px-8 py-16 sm:py-24 flex flex-col gap-8">
        <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6">
          <div className="flex flex-col gap-4 max-w-2xl">
            <span className="text-xs font-bold tracking-[0.16em] uppercase text-violet">Na Amazon</span>
            <h2 id="livros-titulo" className="font-display font-bold text-3xl sm:text-4xl leading-tight text-ink">
              Livros e baralhos recomendados
            </h2>
            <p className="text-base leading-relaxed text-muted">
              Os livros e baralhos de tarô que indicamos para estudar e jogar, com entrega pela Amazon.
            </p>
          </div>
          <div className="flex flex-wrap lg:flex-nowrap items-center gap-4 lg:shrink-0">
            <Link
              href={LIVROS_BASE}
              className="inline-flex items-center gap-2 h-10 px-4 rounded-full border border-line bg-card text-sm font-semibold text-ink hover:border-violet hover:text-violet transition-colors"
            >
              Ver todos
              <span aria-hidden="true">→</span>
            </Link>
            <ControlesVitrine modo={modo} onModo={setModo} trilhoId="trilho-livros" rotulo="os livros" />
          </div>
        </div>

        <Vitrine modo={modo} id="trilho-livros">
          {itens.map((l) => (
            <LivroAmazonCard key={l.asin} livro={l} />
          ))}
        </Vitrine>

        <div className="flex flex-col gap-1 text-xs leading-relaxed text-muted">
          <p>{AVISO_ASSOCIADO}</p>
          {aviso && <p>{aviso}</p>}
        </div>
      </div>
    </section>
  );
}
