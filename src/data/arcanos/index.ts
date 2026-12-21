// Seção "Significado das cartas" (v26): dados e textos de interface em PT e ES.
// Cada idioma tem a sua própria URL, para o Google indexar as duas versões:
//   PT: /significado-das-cartas/o-louco
//   ES: /significado-de-las-cartas/el-loco
import { ARCANOS_META } from "./meta";
import type { ArcanoLang, ArcanoMeta, ArcanoReflexao, ArcanoTexto, SimNao } from "./types";
import { TEXTOS_PT_0 } from "./pt-0";
import { TEXTOS_PT_1 } from "./pt-1";
import { TEXTOS_PT_2 } from "./pt-2";
import { TEXTOS_ES_0 } from "./es-0";
import { TEXTOS_ES_1 } from "./es-1";
import { TEXTOS_ES_2 } from "./es-2";
import { REFLEXOES_PT } from "./pt-reflexao";
import { REFLEXOES_ES } from "./es-reflexao";
import { MENORES_META } from "./menores/meta";
import { TEXTOS_PT_PAUS_A, REFLEXOES_PT_PAUS_A } from "./menores/pt-paus-a";
import { TEXTOS_ES_PAUS_A, REFLEXOES_ES_PAUS_A } from "./menores/es-paus-a";
import { TEXTOS_PT_PAUS_B, REFLEXOES_PT_PAUS_B } from "./menores/pt-paus-b";
import { TEXTOS_ES_PAUS_B, REFLEXOES_ES_PAUS_B } from "./menores/es-paus-b";
import { TEXTOS_PT_COPAS_A, REFLEXOES_PT_COPAS_A } from "./menores/pt-copas-a";
import { TEXTOS_ES_COPAS_A, REFLEXOES_ES_COPAS_A } from "./menores/es-copas-a";
import { TEXTOS_PT_COPAS_B, REFLEXOES_PT_COPAS_B } from "./menores/pt-copas-b";
import { TEXTOS_ES_COPAS_B, REFLEXOES_ES_COPAS_B } from "./menores/es-copas-b";
import { TEXTOS_PT_ESPADAS_A, REFLEXOES_PT_ESPADAS_A } from "./menores/pt-espadas-a";
import { TEXTOS_ES_ESPADAS_A, REFLEXOES_ES_ESPADAS_A } from "./menores/es-espadas-a";
import { TEXTOS_PT_ESPADAS_B, REFLEXOES_PT_ESPADAS_B } from "./menores/pt-espadas-b";
import { TEXTOS_ES_ESPADAS_B, REFLEXOES_ES_ESPADAS_B } from "./menores/es-espadas-b";
import { TEXTOS_PT_OUROS_A, REFLEXOES_PT_OUROS_A } from "./menores/pt-ouros-a";
import { TEXTOS_ES_OUROS_A, REFLEXOES_ES_OUROS_A } from "./menores/es-ouros-a";
import { TEXTOS_PT_OUROS_B, REFLEXOES_PT_OUROS_B } from "./menores/pt-ouros-b";
import { TEXTOS_ES_OUROS_B, REFLEXOES_ES_OUROS_B } from "./menores/es-ouros-b";
import { COMBINACOES_MAIORES, ARCANO_PESSOAL } from "./extras/maiores";
import { COMBINACOES_PAUS_COPAS } from "./extras/paus-copas";
import { COMBINACOES_ESPADAS_OUROS } from "./extras/espadas-ouros";
import type { Combinacao } from "./types";

export { ARCANOS_META, MENORES_META };

/** As 78 cartas, na ordem do Tarot: 22 Arcanos Maiores e depois os 56 Menores */
export const TODOS_ARCANOS: ArcanoMeta[] = [...ARCANOS_META, ...MENORES_META];
export type { ArcanoLang, ArcanoMeta, ArcanoReflexao, ArcanoTexto, SimNao, Combinacao };

export const SITE_URL = (
  process.env.NEXT_PUBLIC_SITE_URL || "https://www.ocaminhodascartas.com.br"
).replace(/\/$/, "");

export const ARCANOS_BASE: Record<ArcanoLang, string> = {
  pt: "/significado-das-cartas",
  es: "/significado-de-las-cartas",
};

/** Data de publicação da seção (usada nos dados estruturados) */
export const ARCANOS_PUBLICADO = "2026-12-18";
/** Data de publicação das páginas dos Arcanos Menores */
export const MENORES_PUBLICADO = "2026-12-19";

const TEXTOS: Record<ArcanoLang, Record<number, ArcanoTexto>> = {
  pt: { ...TEXTOS_PT_0, ...TEXTOS_PT_1, ...TEXTOS_PT_2, ...TEXTOS_PT_PAUS_A, ...TEXTOS_PT_PAUS_B, ...TEXTOS_PT_COPAS_A, ...TEXTOS_PT_COPAS_B, ...TEXTOS_PT_ESPADAS_A, ...TEXTOS_PT_ESPADAS_B, ...TEXTOS_PT_OUROS_A, ...TEXTOS_PT_OUROS_B },
  es: { ...TEXTOS_ES_0, ...TEXTOS_ES_1, ...TEXTOS_ES_2, ...TEXTOS_ES_PAUS_A, ...TEXTOS_ES_PAUS_B, ...TEXTOS_ES_COPAS_A, ...TEXTOS_ES_COPAS_B, ...TEXTOS_ES_ESPADAS_A, ...TEXTOS_ES_ESPADAS_B, ...TEXTOS_ES_OUROS_A, ...TEXTOS_ES_OUROS_B },
};

const REFLEXOES: Record<ArcanoLang, Record<number, ArcanoReflexao>> = {
  pt: { ...REFLEXOES_PT, ...REFLEXOES_PT_PAUS_A, ...REFLEXOES_PT_PAUS_B, ...REFLEXOES_PT_COPAS_A, ...REFLEXOES_PT_COPAS_B, ...REFLEXOES_PT_ESPADAS_A, ...REFLEXOES_PT_ESPADAS_B, ...REFLEXOES_PT_OUROS_A, ...REFLEXOES_PT_OUROS_B },
  es: { ...REFLEXOES_ES, ...REFLEXOES_ES_PAUS_A, ...REFLEXOES_ES_PAUS_B, ...REFLEXOES_ES_COPAS_A, ...REFLEXOES_ES_COPAS_B, ...REFLEXOES_ES_ESPADAS_A, ...REFLEXOES_ES_ESPADAS_B, ...REFLEXOES_ES_OUROS_A, ...REFLEXOES_ES_OUROS_B },
};

export const nomeDe = (m: ArcanoMeta, lang: ArcanoLang) => (lang === "es" ? m.nomeEs : m.nomePt);
export const slugDe = (m: ArcanoMeta, lang: ArcanoLang) => (lang === "es" ? m.slugEs : m.slugPt);
export const astroDe = (m: ArcanoMeta, lang: ArcanoLang) => (lang === "es" ? m.astroEs : m.astroPt);
export const urlDe = (m: ArcanoMeta, lang: ArcanoLang) => `${ARCANOS_BASE[lang]}/${slugDe(m, lang)}`;
export const ehMenor = (m: ArcanoMeta) => m.tipo === "menor";
/** Página dos Arcanos Menores: /significado-das-cartas/arcanos-menores e /significado-de-las-cartas/arcanos-menores */
export const MENORES_SLUG = "arcanos-menores";
export const menoresUrl = (lang: ArcanoLang) => `${ARCANOS_BASE[lang]}/${MENORES_SLUG}`;
export type Naipe = NonNullable<ArcanoMeta["naipe"]>;
export const NAIPES: Naipe[] = ["paus", "copas", "espadas", "ouros"];
export const cartasDoNaipe = (naipe: Naipe) => MENORES_META.filter((m) => m.naipe === naipe);
export const outroIdioma = (lang: ArcanoLang): ArcanoLang => (lang === "es" ? "pt" : "es");

export function getTexto(lang: ArcanoLang, n: number): ArcanoTexto {
  return TEXTOS[lang][n];
}

export function getReflexao(lang: ArcanoLang, n: number): ArcanoReflexao {
  return REFLEXOES[lang][n];
}

const COMBINACOES = { ...COMBINACOES_MAIORES, ...COMBINACOES_PAUS_COPAS, ...COMBINACOES_ESPADAS_OUROS };

/** Combinações da carta com outras (dez/2026): 5 nos Arcanos Maiores, 3 nos Menores */
export function getCombinacoes(lang: ArcanoLang, n: number): Combinacao[] {
  return COMBINACOES[n]?.[lang] ?? [];
}

/** A carta como arcano pessoal ou de nascimento (só Arcanos Maiores) */
export function getArcanoPessoal(lang: ArcanoLang, n: number): string | undefined {
  return ARCANO_PESSOAL[n]?.[lang];
}

/** Outros nomes da carta, como as pessoas buscam (Pajem = Page ou Valete; Sota = Paje) */
export function aliasesDe(m: ArcanoMeta, lang: ArcanoLang): string[] {
  if (m.tipo !== "menor" || m.posicao !== 11) return [];
  if (lang === "es") return [m.nomeEs.replace(/^Sota/, "Paje")];
  return [m.nomePt.replace(/^Pajem/, "Page"), m.nomePt.replace(/^Pajem/, "Valete")];
}

/** Data da última revisão das páginas das cartas (dados estruturados) */
export const ARCANOS_REVISADO = "2026-12-21";

export function findArcano(lang: ArcanoLang, slug: string): ArcanoMeta | undefined {
  return TODOS_ARCANOS.find((m) => slugDe(m, lang) === slug);
}

/** Produtos ligados à seção (ids do catálogo) */
export function produtosDe(m: ArcanoMeta | null, lang: ArcanoLang) {
  if (lang === "es") {
    return { principal: "descifrando-78-arcanos-es", diario: m?.produtoEs || "cuaderno-de-tiradas-es" };
  }
  return { principal: "78-arcanos-tarot", diario: m?.produtoPt || "caderno-de-tiragens" };
}

export const ARCANOS_UI = {
  pt: {
    inicio: "Início",
    secao: "Significado dos Arcanos Maiores",
    arcanosMaiores: "Arcanos Maiores",
    arcano: (romano: string) => `Arcano Maior ${romano}`,
    h1Carta: (nome: string) => `${nome} no Tarot`,
    tituloSeo: (nome: string, romano: string) => `${nome} (${romano}) no Tarot: significado, amor, sim ou não e invertida`,
    nestaPagina: "Nesta página",
    ancoras: {
      mensagem: "Mensagem",
      significado: "Significado",
      invertida: "Invertida",
      amor: "Amor",
      trabalho: "Trabalho",
      conselho: "Conselho",
      simOuNao: "Sim ou não",
      arcanoPessoal: "Arcano pessoal",
      combinacoes: "Combinações",
      reflexao: "Para refletir",
    },
    tambemChamada: (nomes: string[]) => `Também chamada de ${nomes.join(" ou ")}.`,
    hArcanoPessoal: (nome: string) => `${nome} como arcano pessoal ou de nascimento`,
    comoCalcular:
      "Para descobrir o seu arcano pessoal, some todos os algarismos da sua data de nascimento. Se o total passar de 22, some os algarismos dele de novo. Exemplo: 14/03/1990 dá 1 + 4 + 0 + 3 + 1 + 9 + 9 + 0 = 27, e 2 + 7 = 9, O Eremita. Um total de 22 corresponde a O Louco. No Tarot Rider-Waite, o 8 é A Força e o 11 é A Justiça.",
    comoCalcularRotulo: "Como calcular",
    hCombinacoes: (nome: string) => `Cartas que combinam com ${nome}`,
    combinacoesIntro: (nome: string) =>
      `Numa leitura, nenhuma carta fala sozinha. Estas são as cartas que mais aparecem ao lado de ${nome} e o que elas dizem juntas.`,
    par: (a: string, b: string) => `${a} e ${b}`,
    verCarta: (nome: string) => `Ver o significado de ${nome}`,
    faqAmor: (nome: string) => `O que ${nome} significa no amor?`,
    resumoRapido: "Resumo rápido",
    palavrasChave: "Palavras-chave",
    invertidaRotulo: "Invertida",
    simOuNaoRotulo: "Sim ou não",
    correspondencia: "Correspondência",
    mensagemEyebrow: "A mensagem da carta",
    mensagemTitulo: (nome: string) => `O que ${nome} quer te dizer`,
    hSignificado: (nome: string) => `O que significa ${nome} no Tarot`,
    hCena: "A cena e os símbolos",
    hInvertida: (nome: string) => `${nome} na posição invertida`,
    hAmor: (nome: string) => `${nome} no amor`,
    hTrabalho: (nome: string) => `${nome} no trabalho e no dinheiro`,
    hBemEstar: (nome: string) => `${nome} no bem-estar`,
    hConselho: (nome: string) => `${nome} como conselho`,
    hSimOuNao: (nome: string) => `${nome}: sim ou não?`,
    simNao: { sim: "Sim", nao: "Não", talvez: "Depende" } as Record<SimNao, string>,
    reflexaoEyebrow: "Para refletir",
    reflexaoTitulo: "Perguntas para se conhecer melhor",
    reflexaoIntro:
      "Separe alguns minutos, pegue um papel e responda com calma. Escrever é o que transforma uma carta em autoconhecimento: quando você relê as respostas semanas depois, percebe o caminho que fez.",
    diarioPonte: (titulo: string) =>
      `Para guardar estas respostas e as suas próximas leituras, o ${titulo} tem páginas prontas para anotar a pergunta, as cartas que saíram e o que aconteceu depois.`,
    amorPonte: (titulo: string) =>
      `Se a sua pergunta é sobre o coração, o ${titulo} traz tiragens prontas para sentimentos, reencontros e decisões a dois.`,
    principalEyebrow: "Para ir além desta carta",
    principalTitulo: "Aprenda a ler as 78 cartas sem decorar",
    principalPonte: (nome: string) =>
      `${nome} é uma das 78 cartas do Tarot. Quando ela aparece ao lado de outras, a leitura ganha outro sentido. O guia mostra cada carta com a cena, a luz e a sombra, e o que ela diz no amor, no trabalho e como conselho.`,
    verEbook: "Conhecer o e-book",
    verCaderno: "Conhecer o caderno",
    deAntigo: "De",
    porAgora: "por",
    aviso:
      "O Tarot é uma ferramenta de reflexão e autoconhecimento. As leituras não substituem orientação médica, psicológica, jurídica ou financeira.",
    faqTitulo: "Perguntas frequentes",
    faqQ1: (nome: string) => `O que significa ${nome} no Tarot?`,
    faqQ2: (nome: string) => `${nome} é sim ou não?`,
    faqQ3: (nome: string) => `Qual é o número e a correspondência de ${nome}?`,
    faqA3: (nome: string, romano: string, astro: string) =>
      `${nome} é o Arcano Maior ${romano} do Tarot Rider-Waite-Smith. Na tradição astrológica do Tarot, ela se liga a ${astro.replace(" · ", " e ")}.`,
    anterior: "Carta anterior",
    proxima: "Próxima carta",
    todasCartas: "Todos os Arcanos Maiores",
    todasCartasSub: "Escolha outra carta para ler o significado.",
    // Página índice
    indexTitulo: "Significado dos Arcanos Maiores",
    indexSeoTitulo: "Significado dos Arcanos Maiores do Tarot: as 22 cartas",
    indexDescricao:
      "O significado dos 22 Arcanos Maiores do Tarot, um a um: a mensagem de cada carta, invertida, no amor, no trabalho, como conselho e perguntas para se conhecer melhor.",
    indexSub:
      "Os 22 Arcanos Maiores, um a um: o que cada carta diz, como ela fala com o seu momento e perguntas para você se conhecer melhor.",
    indexIntro: [
      "Os Arcanos Maiores são as 22 cartas que contam a grande história do Tarot. Elas começam com O Louco, que dá o primeiro passo sem saber o que vem pela frente, e terminam com O Mundo, quando um ciclo se completa. No meio do caminho estão os encontros que todo mundo vive: aprender, amar, perder, recomeçar, ter coragem e encontrar sentido.",
      "Quando uma dessas cartas aparece numa leitura, ela costuma apontar para um tema importante da sua vida, e não só para o dia a dia. Por isso vale ler cada uma com calma, como quem conversa consigo. Escolha uma carta abaixo para ver o que ela significa e o que ela pode estar te dizendo agora.",
    ],
    verSignificado: "Ver significado",
    altCarta: (nome: string) => `Carta ${nome} do Tarot Rider-Waite`,
    indexPonte:
      "Aqui você encontra os 22 Arcanos Maiores. O Tarot tem 78 cartas, e numa leitura elas aparecem juntas. O guia mostra cada uma das 78 com a cena, a luz e a sombra, e o que ela diz no amor, no trabalho e como conselho.",
    // Arcanos Menores (v33)
    menores: {
      secao: "Significado dos Arcanos Menores",
      nav: "Arcanos Menores",
      arcano: (naipe: string) => `Arcano Menor · Naipe de ${naipe}`,
      tituloSeo: (nome: string, alias: string[] = []) =>
        `${nome}${alias.length ? ` (${alias.map((a) => a.split(" ")[0]).join(", ")})` : ""} no Tarot: significado, amor, sim ou não e invertida`,
      elementoRotulo: "Elemento",
      faqQ3: (nome: string) => `Qual é o naipe e o elemento de ${nome}?`,
      faqA3: (nome: string, naipe: string, elemento: string) =>
        `${nome} é uma carta do naipe de ${naipe}, nos Arcanos Menores do Tarot Rider-Waite-Smith. O naipe de ${naipe} se liga ao elemento ${elemento}.`,
      todasCartas: (naipe: string) => `Todas as cartas de ${naipe}`,
      todasCartasSub: "Escolha outra carta do naipe ou veja todos os Arcanos Menores.",
      verTodos: "Ver todos os Arcanos Menores",
      naipes: { paus: "Paus", copas: "Copas", espadas: "Espadas", ouros: "Ouros" },
      naipeTitulo: (naipe: string) => `Naipe de ${naipe}`,
      naipeTema: {
        paus: "Fogo · energia, vontade, criatividade e projetos",
        copas: "Água · emoções, amor, relações e intuição",
        espadas: "Ar · pensamento, verdade, decisões e conflitos",
        ouros: "Terra · trabalho, dinheiro, corpo e resultados",
      },
      naipeIntro: {
        paus: "As cartas de Paus falam do fogo que move você: a vontade de começar, a coragem de defender uma ideia e o cansaço de quem carrega coisa demais. Elas aparecem quando o assunto é ação, criatividade e propósito.",
        copas: "As cartas de Copas falam do que você sente: amores, amizades, saudade, alegria e as escolhas do coração. Elas aparecem quando o assunto é emoção, vínculo e intuição.",
        espadas: "As cartas de Espadas falam da mente: as decisões difíceis, as conversas que precisam acontecer e os pensamentos que tiram o sono. Elas mostram a verdade com clareza, e sempre apontam uma saída.",
        ouros: "As cartas de Ouros falam do chão onde você pisa: trabalho, dinheiro, casa, corpo e o resultado do esforço de cada dia. Elas aparecem quando o assunto é segurança, paciência e construção.",
      },
      indexTitulo: "Significado dos Arcanos Menores",
      indexSeoTitulo: "Significado dos Arcanos Menores do Tarot: as 56 cartas",
      indexDescricao:
        "O significado dos 56 Arcanos Menores do Tarot, naipe por naipe: Paus, Copas, Espadas e Ouros. A mensagem de cada carta, invertida, no amor, no trabalho e como conselho.",
      indexSub:
        "Os 56 Arcanos Menores, naipe por naipe: o que cada carta diz sobre o seu dia a dia e perguntas para você se conhecer melhor.",
      indexIntro: [
        "Os Arcanos Menores são as 56 cartas que falam do dia a dia. Se os Arcanos Maiores contam os grandes temas da vida, os Menores mostram como esses temas aparecem nas conversas, no trabalho, nos afetos e nas pequenas decisões de cada semana.",
        "Eles se dividem em quatro naipes, cada um ligado a um elemento: Paus ao fogo, Copas à água, Espadas ao ar e Ouros à terra. Cada naipe vai do Ás ao Dez e tem quatro figuras da corte: Pajem, Cavaleiro, Rainha e Rei. Escolha uma carta abaixo para ler o que ela significa e o que pode estar te dizendo agora.",
      ],
      indexPonte:
        "Aqui você encontra os 56 Arcanos Menores. Numa leitura, eles aparecem ao lado dos 22 Arcanos Maiores. O guia mostra cada uma das 78 cartas com a cena, a luz e a sombra, e o que ela diz no amor, no trabalho e como conselho.",
      verMaiores: "Ver os 22 Arcanos Maiores",
      ponteDoMaiores: "O Tarot tem mais 56 cartas, os Arcanos Menores, que falam do dia a dia: trabalho, afetos, decisões e dinheiro.",
    },
  },
  es: {
    inicio: "Inicio",
    secao: "Significado de los Arcanos Mayores",
    arcanosMaiores: "Arcanos Mayores",
    arcano: (romano: string) => `Arcano Mayor ${romano}`,
    h1Carta: (nome: string) => `${nome} en el Tarot`,
    tituloSeo: (nome: string, romano: string) => `${nome} (${romano}) en el Tarot: significado, amor, sí o no e invertida`,
    nestaPagina: "En esta página",
    ancoras: {
      mensagem: "Mensaje",
      significado: "Significado",
      invertida: "Invertida",
      amor: "Amor",
      trabalho: "Trabajo",
      conselho: "Consejo",
      simOuNao: "Sí o no",
      arcanoPessoal: "Arcano personal",
      combinacoes: "Combinaciones",
      reflexao: "Para reflexionar",
    },
    tambemChamada: (nomes: string[]) => `También llamada ${nomes.join(" o ")}.`,
    hArcanoPessoal: (nome: string) => `${nome} como arcano personal o de nacimiento`,
    comoCalcular:
      "Para descubrir tu arcano personal, suma todos los dígitos de tu fecha de nacimiento. Si el total pasa de 22, vuelve a sumar sus dígitos. Ejemplo: 14/03/1990 da 1 + 4 + 0 + 3 + 1 + 9 + 9 + 0 = 27, y 2 + 7 = 9, El Ermitaño. Un total de 22 corresponde a El Loco. En el Tarot Rider-Waite, el 8 es La Fuerza y el 11 es La Justicia.",
    comoCalcularRotulo: "Cómo calcularlo",
    hCombinacoes: (nome: string) => `Cartas que combinan con ${nome}`,
    combinacoesIntro: (nome: string) =>
      `En una lectura, ninguna carta habla sola. Estas son las cartas que más aparecen junto a ${nome} y lo que dicen juntas.`,
    par: (a: string, b: string) => `${a} y ${b}`,
    verCarta: (nome: string) => `Ver el significado de ${nome}`,
    faqAmor: (nome: string) => `¿Qué significa ${nome} en el amor?`,
    resumoRapido: "Resumen rápido",
    palavrasChave: "Palabras clave",
    invertidaRotulo: "Invertida",
    simOuNaoRotulo: "Sí o no",
    correspondencia: "Correspondencia",
    mensagemEyebrow: "El mensaje de la carta",
    mensagemTitulo: (nome: string) => `Lo que ${nome} quiere decirte`,
    hSignificado: (nome: string) => `Qué significa ${nome} en el Tarot`,
    hCena: "La escena y los símbolos",
    hInvertida: (nome: string) => `${nome} en posición invertida`,
    hAmor: (nome: string) => `${nome} en el amor`,
    hTrabalho: (nome: string) => `${nome} en el trabajo y el dinero`,
    hBemEstar: (nome: string) => `${nome} en el bienestar`,
    hConselho: (nome: string) => `${nome} como consejo`,
    hSimOuNao: (nome: string) => `${nome}: ¿sí o no?`,
    simNao: { sim: "Sí", nao: "No", talvez: "Depende" } as Record<SimNao, string>,
    reflexaoEyebrow: "Para reflexionar",
    reflexaoTitulo: "Preguntas para conocerte mejor",
    reflexaoIntro:
      "Tómate unos minutos, busca un papel y responde con calma. Escribir es lo que convierte una carta en autoconocimiento: cuando relees tus respuestas semanas después, ves el camino que recorriste.",
    diarioPonte: (titulo: string) =>
      `Para guardar estas respuestas y tus próximas lecturas, el ${titulo} tiene páginas listas para anotar la pregunta, las cartas que salieron y lo que pasó después.`,
    amorPonte: (titulo: string) =>
      `Si tu pregunta es sobre el corazón, ${titulo} trae tiradas listas para sentimientos, reencuentros y decisiones en pareja.`,
    principalEyebrow: "Para ir más allá de esta carta",
    principalTitulo: "Aprende a leer las 78 cartas sin memorizar",
    principalPonte: (nome: string) =>
      `${nome} es una de las 78 cartas del Tarot. Cuando aparece junto a otras, la lectura cambia de sentido. La guía muestra cada carta con su escena, su luz y su sombra, y lo que dice en el amor, el trabajo y como consejo.`,
    verEbook: "Conocer el e-book",
    verCaderno: "Conocer el cuaderno",
    deAntigo: "Antes",
    porAgora: "ahora",
    aviso:
      "El Tarot es una herramienta de reflexión y autoconocimiento. Las lecturas no reemplazan la orientación médica, psicológica, legal o financiera.",
    faqTitulo: "Preguntas frecuentes",
    faqQ1: (nome: string) => `¿Qué significa ${nome} en el Tarot?`,
    faqQ2: (nome: string) => `¿${nome} es sí o no?`,
    faqQ3: (nome: string) => `¿Cuál es el número y la correspondencia de ${nome}?`,
    faqA3: (nome: string, romano: string, astro: string) =>
      `${nome} es el Arcano Mayor ${romano} del Tarot Rider-Waite-Smith. En la tradición astrológica del Tarot, se relaciona con ${astro.replace(" · ", " y ")}.`,
    anterior: "Carta anterior",
    proxima: "Carta siguiente",
    todasCartas: "Todos los Arcanos Mayores",
    todasCartasSub: "Elige otra carta para leer su significado.",
    indexTitulo: "Significado de los Arcanos Mayores",
    indexSeoTitulo: "Significado de los Arcanos Mayores del Tarot: las 22 cartas",
    indexDescricao:
      "El significado de los 22 Arcanos Mayores del Tarot, uno por uno: el mensaje de cada carta, invertida, en el amor, el trabajo, como consejo y preguntas para conocerte mejor.",
    indexSub:
      "Los 22 Arcanos Mayores, uno por uno: lo que dice cada carta, cómo habla de tu momento y preguntas para conocerte mejor.",
    indexIntro: [
      "Los Arcanos Mayores son las 22 cartas que cuentan la gran historia del Tarot. Empiezan con El Loco, que da el primer paso sin saber qué viene, y terminan con El Mundo, cuando un ciclo se completa. En el camino están los encuentros que todos vivimos: aprender, amar, perder, empezar de nuevo, tener valor y encontrar sentido.",
      "Cuando una de estas cartas aparece en una lectura, suele señalar un tema importante de tu vida, y no solo del día a día. Por eso vale la pena leer cada una con calma, como quien conversa consigo. Elige una carta para ver qué significa y qué puede estar diciéndote ahora.",
    ],
    verSignificado: "Ver significado",
    altCarta: (nome: string) => `Carta ${nome} del Tarot Rider-Waite`,
    indexPonte:
      "Aquí encuentras los 22 Arcanos Mayores. El Tarot tiene 78 cartas, y en una lectura aparecen juntas. La guía muestra cada una de las 78 con su escena, su luz y su sombra, y lo que dice en el amor, el trabajo y como consejo.",
    // Arcanos Menores (v33)
    menores: {
      secao: "Significado de los Arcanos Menores",
      nav: "Arcanos Menores",
      arcano: (naipe: string) => `Arcano Menor · Palo de ${naipe}`,
      tituloSeo: (nome: string, alias: string[] = []) =>
        `${nome}${alias.length ? ` (${alias.map((a) => a.split(" ")[0]).join(", ")})` : ""} en el Tarot: significado, amor, sí o no e invertida`,
      elementoRotulo: "Elemento",
      faqQ3: (nome: string) => `¿Cuál es el palo y el elemento de ${nome}?`,
      faqA3: (nome: string, naipe: string, elemento: string) =>
        `${nome} es una carta del palo de ${naipe}, en los Arcanos Menores del Tarot Rider-Waite-Smith. El palo de ${naipe} se relaciona con el elemento ${elemento}.`,
      todasCartas: (naipe: string) => `Todas las cartas de ${naipe}`,
      todasCartasSub: "Elige otra carta del palo o mira todos los Arcanos Menores.",
      verTodos: "Ver todos los Arcanos Menores",
      naipes: { paus: "Bastos", copas: "Copas", espadas: "Espadas", ouros: "Oros" },
      naipeTitulo: (naipe: string) => `Palo de ${naipe}`,
      naipeTema: {
        paus: "Fuego · energía, voluntad, creatividad y proyectos",
        copas: "Agua · emociones, amor, relaciones e intuición",
        espadas: "Aire · pensamiento, verdad, decisiones y conflictos",
        ouros: "Tierra · trabajo, dinero, cuerpo y resultados",
      },
      naipeIntro: {
        paus: "Las cartas de Bastos hablan del fuego que te mueve: las ganas de empezar, el valor de defender una idea y el cansancio de quien carga demasiado. Aparecen cuando el tema es la acción, la creatividad y el propósito.",
        copas: "Las cartas de Copas hablan de lo que sientes: amores, amistades, nostalgia, alegría y las decisiones del corazón. Aparecen cuando el tema es la emoción, los vínculos y la intuición.",
        espadas: "Las cartas de Espadas hablan de la mente: las decisiones difíciles, las conversaciones pendientes y los pensamientos que quitan el sueño. Muestran la verdad con claridad, y siempre señalan una salida.",
        ouros: "Las cartas de Oros hablan del suelo que pisas: trabajo, dinero, hogar, cuerpo y el fruto del esfuerzo de cada día. Aparecen cuando el tema es la seguridad, la paciencia y la construcción.",
      },
      indexTitulo: "Significado de los Arcanos Menores",
      indexSeoTitulo: "Significado de los Arcanos Menores del Tarot: las 56 cartas",
      indexDescricao:
        "El significado de los 56 Arcanos Menores del Tarot, palo por palo: Bastos, Copas, Espadas y Oros. El mensaje de cada carta, invertida, en el amor, el trabajo y como consejo.",
      indexSub:
        "Los 56 Arcanos Menores, palo por palo: lo que dice cada carta sobre tu día a día y preguntas para conocerte mejor.",
      indexIntro: [
        "Los Arcanos Menores son las 56 cartas que hablan del día a día. Si los Arcanos Mayores cuentan los grandes temas de la vida, los Menores muestran cómo esos temas aparecen en las conversaciones, el trabajo, los afectos y las pequeñas decisiones de cada semana.",
        "Se dividen en cuatro palos, cada uno ligado a un elemento: Bastos al fuego, Copas al agua, Espadas al aire y Oros a la tierra. Cada palo va del As al Diez y tiene cuatro figuras de la corte: Sota, Caballero, Reina y Rey. Elige una carta para leer qué significa y qué puede estar diciéndote ahora.",
      ],
      indexPonte:
        "Aquí encuentras los 56 Arcanos Menores. En una lectura aparecen junto a los 22 Arcanos Mayores. La guía muestra cada una de las 78 cartas con su escena, su luz y su sombra, y lo que dice en el amor, el trabajo y como consejo.",
      verMaiores: "Ver los 22 Arcanos Mayores",
      ponteDoMaiores: "El Tarot tiene 56 cartas más, los Arcanos Menores, que hablan del día a día: trabajo, afectos, decisiones y dinero.",
    },
  },
};
