import type { Artigo, ArtigoResumo } from "./types";
import { cartasDaCorteTarot } from "./cartas-da-corte-tarot";
import { cartaPessoal2027 } from "./carta-pessoal-2027";
import { tiragemAnoNovo2027 } from "./tiragem-ano-novo-2027";
import { previsoes2027AmorTrabalho } from "./previsoes-2027-amor-trabalho";
import { visionBoard2027 } from "./vision-board-2027";
import { numerologia2027 } from "./numerologia-2027";
import { arcanoRegente2027 } from "./arcano-regente-2027";
import { depoisDoTermino } from "./depois-do-termino";
import { ansiedadeComOFuturo } from "./ansiedade-com-o-futuro";
import { mudancaDeEmprego } from "./mudanca-de-emprego";
import { decisaoDificil } from "./decisao-dificil";

export type { Artigo, ArtigoResumo } from "./types";

export const ARTIGOS_BASE = "/artigos";

// Mais novos primeiro
export const ARTIGOS: Artigo[] = [
  cartasDaCorteTarot,
  cartaPessoal2027,
  tiragemAnoNovo2027,
  previsoes2027AmorTrabalho,
  visionBoard2027,
  decisaoDificil,
  mudancaDeEmprego,
  ansiedadeComOFuturo,
  depoisDoTermino,
  arcanoRegente2027,
  numerologia2027,
];

export const urlArtigo = (a: Artigo) => `${ARTIGOS_BASE}/${a.slug}`;

export const findArtigo = (slug: string) => ARTIGOS.find((a) => a.slug === slug);

// Os artigos mais recentes, só com o que o card da página inicial precisa.
export const ultimosArtigos = (quantos = 3): ArtigoResumo[] =>
  [...ARTIGOS]
    .sort((a, b) => b.publicado.localeCompare(a.publicado))
    .slice(0, quantos)
    .map((a) => ({
      href: urlArtigo(a),
      categoria: a.categoria,
      titulo: a.titulo,
      resumo: a.resumo,
      minutosLeitura: a.minutosLeitura,
      imagem: { src: a.imagem.src, alt: a.imagem.alt, largura: a.imagem.largura, altura: a.imagem.altura },
    }));
