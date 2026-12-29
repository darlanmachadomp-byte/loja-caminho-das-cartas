import Link from "next/link";
import { AVISO_ASSOCIADO, LIVROS_BASE, type LivrosAmazonResultado } from "@/data/livrosAmazon";
import LivroAmazonCard, { avisoPrecos } from "@/components/livros/LivroAmazonCard";

// Bloco da página inicial: 4 livros da Amazon com os cards da coleção.
// Os que têm desconto naquele momento vêm primeiro.
export default function LivrosAmazonSecao({ dados }: { dados?: LivrosAmazonResultado }) {
  if (!dados?.livros.length) return null;
  const livros = [...dados.livros].sort((a, b) => Number(!!b.descontoPct) - Number(!!a.descontoPct)).slice(0, 4);
  const aviso = avisoPrecos(dados.atualizadoEm);

  return (
    <section id="livros" aria-labelledby="livros-titulo" className="bg-parch/60 border-y border-line">
      <div className="max-w-6xl mx-auto px-4 sm:px-8 py-16 sm:py-24 flex flex-col gap-8">
        <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-6">
          <div className="flex flex-col gap-4 max-w-2xl">
            <span className="text-xs font-bold tracking-[0.16em] uppercase text-violet">Livros de tarô</span>
            <h2 id="livros-titulo" className="font-display font-bold text-3xl sm:text-4xl leading-tight text-ink">
              Livros recomendados
            </h2>
            <p className="text-base leading-relaxed text-muted">
              Os livros de tarô que indicamos para estudar, com entrega pela Amazon.
            </p>
          </div>
          <Link
            href={LIVROS_BASE}
            className="self-start sm:self-auto inline-flex items-center gap-2 h-12 px-6 rounded-full border border-line bg-card text-sm font-semibold text-ink hover:border-violet hover:text-violet transition-colors"
          >
            Ver todos os livros
            <span aria-hidden="true">→</span>
          </Link>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-6">
          {livros.map((l) => (
            <LivroAmazonCard key={l.asin} livro={l} />
          ))}
        </div>

        <div className="flex flex-col gap-1 text-xs leading-relaxed text-muted">
          <p>{AVISO_ASSOCIADO}</p>
          {aviso && <p>{aviso}</p>}
        </div>
      </div>
    </section>
  );
}
