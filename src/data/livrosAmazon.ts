// Livros de tarô da Amazon (link de afiliado). A ordem aqui é a ordem da página.
// Capa, título, autor e preço vêm da Amazon Creators API (src/lib/amazonCreators.ts).
// Título e autor abaixo só aparecem se a API não responder.
// Para trocar um livro: mude o ASIN (o código depois de /dp/ no link da Amazon).

export const AMAZON_PARTNER_TAG_PADRAO = "darlandeolive-20";
export const LIVROS_BASE = "/livros-recomendados";
export const AVISO_ASSOCIADO = "Como Associado da Amazon, ganho com compras qualificadas.";

export type LivroAmazonBase = {
  asin: string;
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
    asin: "8531518172",
    titulo: "Tarô Claro e Simples",
    autor: "Josephine Ellershaw",
    nota: "Método direto para aprender a ler e a combinar as cartas na prática.",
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
  /** ISO da última leitura na API; vazio quando a API não respondeu */
  atualizadoEm?: string;
};
