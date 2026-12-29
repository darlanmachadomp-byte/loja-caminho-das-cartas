import type { Metadata } from "next";
import Link from "next/link";
import ArcanosShell from "@/components/arcanos/ArcanosShell";
import { SITE_URL } from "@/data/arcanos";
import { AVISO_ASSOCIADO, LIVROS_BASE } from "@/data/livrosAmazon";
import { livrosAmazon } from "@/lib/amazonCreators";
import LivroAmazonCard, { avisoPrecos } from "@/components/livros/LivroAmazonCard";

export const revalidate = 3600;

const TITULO = "Livros de Tarô Recomendados";
const DESCRICAO =
  "Os livros de tarô que indicamos para aprender e aprofundar a leitura das cartas, do Rider-Waite ao Tarô de Marselha.";

export const metadata: Metadata = {
  title: { absolute: `${TITULO} | O Caminho das Cartas` },
  description: DESCRICAO,
  alternates: { canonical: `${SITE_URL}${LIVROS_BASE}` },
  openGraph: {
    type: "website",
    url: `${SITE_URL}${LIVROS_BASE}`,
    title: TITULO,
    description: DESCRICAO,
    siteName: "O Caminho das Cartas",
    locale: "pt_BR",
  },
};

export default async function Page() {
  const dados = await livrosAmazon();
  const aviso = avisoPrecos(dados.atualizadoEm);

  return (
    <ArcanosShell lang="pt" altHref="/">
      <main className="flex-1">
        <section className="border-b border-line">
          <div className="max-w-6xl mx-auto px-4 sm:px-8 pt-8 pb-12 sm:pb-16 flex flex-col gap-8">
            <nav aria-label="breadcrumb" className="flex flex-wrap items-center gap-2 text-sm text-muted">
              <Link href="/" className="hover:text-ink transition-colors">Início</Link>
              <span aria-hidden="true">/</span>
              <span className="text-ink">Livros recomendados</span>
            </nav>
            <div className="flex flex-col gap-4 max-w-3xl">
              <span className="text-xs font-bold tracking-[0.16em] uppercase text-gold">Livros de tarô</span>
              <h1 className="font-display font-bold text-4xl sm:text-5xl leading-[1.05] text-ink">{TITULO}</h1>
              <p className="text-lg sm:text-xl leading-relaxed text-muted">{DESCRICAO}</p>
            </div>
            <p className="text-sm leading-relaxed text-muted max-w-3xl">
              {AVISO_ASSOCIADO} Os links abrem a página do livro na Amazon, e o preço para você é o mesmo.
            </p>
          </div>
        </section>

        <section>
          <div className="max-w-6xl mx-auto px-4 sm:px-8 py-12 sm:py-16 flex flex-col gap-8">
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-6">
              {dados.livros.map((l) => (
                <LivroAmazonCard key={l.asin} livro={l} mostrarNota />
              ))}
            </div>
            {aviso && <p className="text-xs leading-relaxed text-muted">{aviso}</p>}
          </div>
        </section>
      </main>
    </ArcanosShell>
  );
}
