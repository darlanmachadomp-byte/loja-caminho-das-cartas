// Livros de tarô da Amazon (link de afiliado). A ordem aqui é a ordem da página.
// Capa, título, autor e preço vêm da Amazon Creators API (src/lib/amazonCreators.ts).
// Título e autor abaixo só aparecem se a API não responder.
// Para trocar um livro: mude o ASIN (o código depois de /dp/ no link da Amazon).

export const AMAZON_PARTNER_TAG_PADRAO = "darlandeolive-20";
export const LIVROS_BASE = "/livros-recomendados";
export const AVISO_ASSOCIADO = "Como Associado da Amazon, ganho com compras qualificadas.";

export type LivroAmazonBase = {
  asin: string;
  tipo?: "livro" | "baralho";
  titulo: string;
  autor: string;
  /** Por que recomendamos, em uma frase (texto nosso) */
  nota: string;
};

export const LIVROS_AMAZON: LivroAmazonBase[] = [
  {
    asin: "8531522471",
    titulo: "Setenta e Oito Graus de Sabedoria",
    autor: "Rachel Pollack",
    nota: "Um clássico que passa carta por carta pelos 78 arcanos e pelo simbolismo de cada uma.",
  },
  {
    asin: "6587173217",
    titulo: "Tarô: O Guia para Leitura Intuitiva",
    autor: "Stefanie Caponi",
    nota: "Guia moderno e ilustrado para quem está começando a ler as cartas.",
  },
  {
    asin: "8531517540",
    titulo: "A Bíblia do Tarô",
    autor: "Sarah Bartlett",
    nota: "Referência com os significados dos 78 arcanos e muitas tiragens prontas.",
  },
  {
    asin: "6587905404",
    titulo: "Curso Completo de Tarô",
    autor: "Nei Naiff",
    nota: "Curso em lições do tarólogo brasileiro Nei Naiff, com exercícios para praticar.",
  },
  {
    asin: "8563137743",
    titulo: "O Caminho do Tarot",
    autor: "Alejandro Jodorowsky e Marianne Costa",
    nota: "Estudo profundo do Tarô de Marselha, do simbolismo das cartas à leitura.",
  },
  {
    asin: "6555982160",
    titulo: "Manual Prático do Tarô",
    autor: "Cassandra Eason",
    nota: "Introdução prática às cartas, às tiragens e às leituras do dia a dia.",
  },
  {
    asin: "8531521262",
    titulo: "O Tarô de Marselha Revelado",
    autor: "Yoav Ben-Dov",
    nota: "Guia do Marselha com simbolismo, significados e métodos de leitura.",
  },
  {
    asin: "8531520487",
    titulo: "O Livro Completo do Tarô",
    autor: "Anthony Louis",
    nota: "Guia de consulta com os 78 arcanos e referências cruzadas com a Cabala.",
  },
];

// Baralhos de tarô (caixa com cartas e livreto). Mesma lógica dos livros.
export const BARALHOS_AMAZON: LivroAmazonBase[] = [
  {
    asin: "658717325X",
    tipo: "baralho",
    titulo: "Tarô Waite Edição Especial",
    autor: "Arthur Edward Waite e Pamela Colman Smith",
    nota: "O Rider-Waite clássico, com livro ilustrado para a leitura intuitiva.",
  },
  {
    asin: "8531523184",
    tipo: "baralho",
    titulo: "O Tarô Original Waite-Smith 1909",
    autor: "Arthur Edward Waite e Pamela Colman Smith",
    nota: "As 78 cartas com as cores da primeira edição, em caixa com livro.",
  },
  {
    asin: "8531521173",
    tipo: "baralho",
    titulo: "O Tarô de Marselha",
    autor: "Carlos Godo",
    nota: "O Marselha tradicional, em caixa com 78 cartas e livro de apoio.",
  },
  {
    asin: "8537001686",
    tipo: "baralho",
    titulo: "O Tarô Mitológico",
    autor: "Juliet Sharman-Burke e Liz Greene",
    nota: "Os arcanos contados pelos mitos gregos, com livro e cartas.",
  },
  {
    asin: "8531522633",
    tipo: "baralho",
    titulo: "Tarô Arquetípico",
    autor: "André Mantovanni e Cristina Martoni",
    nota: "Baralho de autores brasileiros, com foco nos arquétipos de cada carta.",
  },
  {
    asin: "6557361902",
    tipo: "baralho",
    titulo: "O Tarô Zen de Osho",
    autor: "Osho",
    nota: "Um tarô de autoconhecimento, com imagens e leituras próprias.",
  },
  {
    asin: "8531523249",
    tipo: "baralho",
    titulo: "Tarô Mágico dos Gatos",
    autor: "Catherine Davidson",
    nota: "As cartas do Rider-Waite reimaginadas com gatos, para quem ama os bichanos.",
  },
  {
    asin: "8531523982",
    tipo: "baralho",
    titulo: "Tarô do Jardim da Bruxa",
    autor: "Sasha Graham e Natasa Ilincic",
    nota: "Baralho ilustrado com flores e ervas, em caixa com livro.",
  },
];

export const TODOS_AMAZON: LivroAmazonBase[] = [...LIVROS_AMAZON, ...BARALHOS_AMAZON];

export type CapaLivro = { url: string; largura: number; altura: number };

export type LivroAmazon = LivroAmazonBase & {
  link: string;
  capa?: CapaLivro;
  preco?: string;
  precoAntigo?: string;
  /** Só existe quando a Amazon informa economia real naquele momento */
  descontoPct?: number;
};

export type LivrosAmazonResultado = {
  livros: LivroAmazon[];
  baralhos: LivroAmazon[];
  /** ISO da última leitura na API; vazio quando a API não respondeu */
  atualizadoEm?: string;
};
