import type { Metadata } from "next";
import MesaDeTaro, { type CartaMesa } from "@/components/leitura/MesaDeTaro";
import { TODOS_ARCANOS, getReflexao, getTexto, urlDe } from "@/data/arcanos";
import { imagemArcano } from "@/lib/arcanosImagem";

// Mesa de Tarô (MVP, só em português por enquanto).
// Os textos de cada carta vêm das páginas de significado que já estão no site.
export const metadata: Metadata = {
  title: "Mesa de Tarô | O Caminho das Cartas",
  description: "Faça sua leitura de Tarô com as cartas Rider-Waite e guarde suas leituras.",
  // Fica fora do Google enquanto é a primeira versão
  robots: { index: false, follow: false },
};

function montarCartas(): CartaMesa[] {
  return TODOS_ARCANOS.map((m) => {
    const t = getTexto("pt", m.n);
    const r = getReflexao("pt", m.n);
    return {
      n: m.n,
      nome: m.nomePt,
      url: urlDe(m, "pt"),
      imagem: imagemArcano(m),
      mini: imagemArcano(m, true),
      palavras: t.palavrasChave,
      textos: {
        geral: t.significado.join("\n\n"),
        amor: t.amor,
        trabalho: t.trabalho,
        emocoes: t.bemEstar,
        conselho: t.conselho,
        mensagem: r?.mensagem ?? t.conselho,
      },
    };
  });
}

export default function Page() {
  return <MesaDeTaro cartas={montarCartas()} />;
}
