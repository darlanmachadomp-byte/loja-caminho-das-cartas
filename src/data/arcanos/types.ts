// Tipos da seção "Significado das cartas" (Arcanos Maiores, PT e ES).
// Os textos de cada idioma ficam em pt-*.ts e es-*.ts; nomes, números e slugs em meta.ts.

export type ArcanoLang = "pt" | "es";

export interface ArcanoMeta {
  /** Número da carta no tarô Rider-Waite-Smith (0 a 21) */
  n: number;
  /** Algarismo romano mostrado na carta ("0" para O Louco) */
  romano: string;
  nomePt: string;
  nomeEs: string;
  slugPt: string;
  slugEs: string;
  /** Correspondência astrológica tradicional (Golden Dawn) */
  astroPt: string;
  astroEs: string;
  /** "maior" (0 a 21) ou "menor" (22 a 77). Sem o campo, é Arcano Maior. */
  tipo?: "maior" | "menor";
  /** Naipe do Arcano Menor */
  naipe?: "paus" | "copas" | "espadas" | "ouros";
  /** Posição no naipe: 1 = Ás, 2 a 10, 11 = Pajem, 12 = Cavaleiro, 13 = Rainha, 14 = Rei */
  posicao?: number;
  /** Nome do arquivo original no Wikimedia Commons (Arcanos Menores) */
  commons?: string;
  /** Produto mais ligado à carta, além do guia dos 78 Arcanos (opcional) */
  produtoPt?: string;
  produtoEs?: string;
}

export type SimNao = "sim" | "nao" | "talvez";

/** Parte de aconselhamento e autoconhecimento da página (pedido do Darlan: não só o significado "cru"). */
export interface ArcanoReflexao {
  /** A mensagem da carta para quem lê: inspiradora, em segunda pessoa, como um conselho de amigo (70 a 100 palavras) */
  mensagem: string;
  /** Exatamente 3 perguntas de autoconhecimento, curtas, para responder por escrito */
  perguntas: string[];
}

/** Texto original de uma carta em um idioma. Os campos têm o mesmo nome nos dois idiomas. */
export interface ArcanoTexto {
  /** 4 a 6 palavras-chave da carta na posição normal */
  palavrasChave: string[];
  /** 3 a 5 palavras-chave da carta invertida */
  palavrasInvertida: string[];
  /** 1 ou 2 frases (até ~155 caracteres): a ideia central. Vira também a meta description. */
  resumo: string;
  /** A cena da carta no Rider-Waite e o que os símbolos dizem (70 a 100 palavras) */
  cena: string;
  /** Significado na posição normal, em 2 parágrafos (120 a 160 palavras no total) */
  significado: string[];
  /** Significado invertida (70 a 100 palavras) */
  invertida: string;
  /** No amor e nos relacionamentos (60 a 90 palavras) */
  amor: string;
  /** No trabalho e no dinheiro (60 a 90 palavras) */
  trabalho: string;
  /** Bem-estar emocional e autocuidado, sem falar de doença ou diagnóstico (40 a 60 palavras) */
  bemEstar: string;
  /** A carta como conselho (30 a 50 palavras) */
  conselho: string;
  simOuNao: {
    resposta: SimNao;
    /** Por que a resposta é essa, em 1 ou 2 frases */
    texto: string;
  };
}

/** Uma combinação da carta com outra (v-SEO dez/2026). "com" é o número (n) da outra carta, de 0 a 77. */
export interface Combinacao {
  com: number;
  /** O que as duas cartas dizem juntas, 30 a 45 palavras */
  texto: string;
}

/** As combinações de uma carta nos dois idiomas, com as mesmas cartas parceiras e na mesma ordem */
export interface CombinacoesCarta {
  pt: Combinacao[];
  es: Combinacao[];
}
