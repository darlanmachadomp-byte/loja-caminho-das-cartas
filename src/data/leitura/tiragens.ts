// Mesa de Tarô (MVP): áreas da vida e tiragens prontas.
//
// ÁREAS: cada área lê um texto que já existe nas páginas de significado das cartas
// (src/data/arcanos). Para criar uma área nova (ex.: Família, Saúde, Espiritualidade),
// adicione aqui o id e o nome e escreva o texto dessa área para as 78 cartas
// em src/app/leitura/page.tsx (campo "textos").

export type AreaId = "geral" | "amor" | "trabalho" | "emocoes" | "conselho" | "mensagem";

export interface Area {
  id: AreaId;
  nome: string;
}

export const AREAS: Area[] = [
  { id: "geral", nome: "Geral" },
  { id: "amor", nome: "Amor" },
  { id: "trabalho", nome: "Trabalho e dinheiro" },
  { id: "emocoes", nome: "Emoções e bem-estar" },
  { id: "conselho", nome: "Conselho" },
  { id: "mensagem", nome: "Mensagem da carta" },
];

export const nomeArea = (id: AreaId) => AREAS.find((a) => a.id === id)?.nome ?? "Geral";

export interface Posicao {
  rotulo: string;
  area: AreaId;
}

export interface Tiragem {
  id: string;
  nome: string;
  descricao: string;
  /** "linha" = cartas lado a lado; "cruz-celta" = desenho da Cruz Celta */
  desenho: "linha" | "cruz-celta";
  posicoes: Posicao[];
}

export const TIRAGENS_PRONTAS: Tiragem[] = [
  {
    id: "uma-carta",
    nome: "Uma carta",
    descricao: "Uma resposta direta para o seu momento.",
    desenho: "linha",
    posicoes: [{ rotulo: "A carta do momento", area: "conselho" }],
  },
  {
    id: "tres-cartas",
    nome: "Passado, presente e futuro",
    descricao: "Três cartas para ver de onde você vem e para onde vai.",
    desenho: "linha",
    posicoes: [
      { rotulo: "Passado", area: "geral" },
      { rotulo: "Presente", area: "geral" },
      { rotulo: "Futuro", area: "geral" },
    ],
  },
  {
    id: "cruz-celta",
    nome: "Cruz Celta",
    descricao: "Dez cartas para olhar uma situação por inteiro.",
    desenho: "cruz-celta",
    posicoes: [
      { rotulo: "A situação", area: "geral" },
      { rotulo: "O desafio", area: "geral" },
      { rotulo: "A base", area: "geral" },
      { rotulo: "O passado", area: "geral" },
      { rotulo: "O que está acima", area: "geral" },
      { rotulo: "O futuro próximo", area: "geral" },
      { rotulo: "Você", area: "geral" },
      { rotulo: "O ambiente", area: "geral" },
      { rotulo: "Esperanças e medos", area: "geral" },
      { rotulo: "O resultado", area: "conselho" },
    ],
  },
];

export const MAX_CARTAS = 10;

/** Embaralha as 78 cartas e tira as primeiras "quantas" (sem repetir) */
export function tirarCartas(quantas: number, total = 78): number[] {
  const baralho = Array.from({ length: total }, (_, i) => i);
  const sorte = new Uint32Array(total);
  crypto.getRandomValues(sorte);
  for (let i = total - 1; i > 0; i--) {
    const j = sorte[i] % (i + 1);
    [baralho[i], baralho[j]] = [baralho[j], baralho[i]];
  }
  return baralho.slice(0, quantas);
}
