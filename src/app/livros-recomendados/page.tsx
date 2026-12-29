import type { Metadata } from "next";
import Link from "next/link";
import ArcanosShell from "@/components/arcanos/ArcanosShell";
import { SITE_URL } from "@/data/arcanos";
import { AVISO_ASSOCIADO, LIVROS_BASE } from "@/data/livrosAmazon";
import { livrosAmazon } from "@/lib/amazonCreators";
import LivroAmazonCard, { avisoPrecos } from "@/components/livros/LivroAmazonCard";

export const revalidate = 3600;

const TITULO = "Livros e Baralhos de Tarô Recomendados";
const DESCRICAO =
  "Os livros e baralhos de tarô que indicamos para aprender, aprofundar a leitura e jogar, do Rider-Waite ao Tarô de Marselha.";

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
              <span className="text-ink">Livros e baralhos</span>
            </nav>
            <div className="flex flex-col gap-4 max-w-3xl">
              <span className="text-xs font-bold tracking-[0.16em] uppercase text-gold">Na Amazon</span>
              <h1 className="font-display font-bold text-4xl sm:text-5xl leading-[1.05] text-ink">{TITULO}</h1>
              <p className="text-lg sm:text-xl leading-relaxed text-muted">{DESCRICAO}</p>
            </div>
            <p className="text-sm leading-relaxed text-muted max-w-3xl">
              {AVISO_ASSOCIADO} Os links abrem a página do produto na Amazon, e o preço para você é o mesmo.
            </p>
          </div>
        </section>

        {([
          ["livros", "Livros de tarô", dados.livros],
          ["baralhos", "Baralhos de tarô", dados.baralhos],
        ] as const).map(([id, titulo, itens], i) => (
          <section key={id} id={id} aria-labelledby={`${id}-titulo`} className={i > 0 ? "border-t border-line" : ""}>
            <div className="max-w-6xl mx-auto px-4 sm:px-8 py-12 sm:py-16 flex flex-col gap-8">
              <h2 id={`${id}-titulo`} className="font-display font-bold text-2xl sm:text-3xl leading-tight text-ink">
                {titulo}
              </h2>
              <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-6">
                {itens.map((l) => (
                  <LivroAmazonCard key={l.asin} livro={l} mostrarNota />
                ))}
              </div>
            </div>
          </section>
        ))}
        {aviso && (
          <p className="max-w-6xl mx-auto px-4 sm:px-8 pb-12 text-xs leading-relaxed text-muted">{aviso}</p>
        )}
      </main>
    </ArcanosShell>
  );
}
