import Link from "next/link";
import { bloco, h2, h3, link, p } from "@/components/artigos/estilos";
import type { Artigo } from "./types";

const TIRAGEM_CARTAS: { pos: string; titulo: string; pergunta: string; comoLer: string }[] = [
  {
    pos: "Carta 1",
    titulo: "O que precisa ficar em 2026",
    pergunta: "Qual hábito, padrão ou excesso já cumpriu seu ciclo e não deve ir para o meu painel de 2027?",
    comoLer:
      "Um bom vision board começa pelo que você decide não carregar. Se sair uma carta de peso ou estagnação, como O Enforcado ou Dez de Paus, traduza isso em uma regra simples de corte no seu painel: menos pressa, limites claros ou encerrar pendências antes de abrir novas frentes.",
  },
  {
    pos: "Carta 2",
    titulo: "A energia central do seu 2027",
    pergunta: "Qual postura ou qualidade deve guiar as minhas escolhas neste ano?",
    comoLer:
      "Esta carta define o tema do painel. Em vez de 15 desejos concorrendo entre si, coloque uma palavra-âncora no centro: O Mago pede iniciativa; A Temperança pede ritmo sustentável; A Imperatriz favorece criação, autonomia e cuidado com o dia a dia.",
  },
  {
    pos: "Carta 3",
    titulo: "O ponto de atenção (para não se sabotar)",
    pergunta: "Onde costumo perder o foco ou alimentar ansiedade quando tento cumprir minhas metas?",
    comoLer:
      "Aqui aparece o desvio clássico que faz o painel ser abandonado em março. Cartas como A Lua ou Sete de Copas pedem pés no chão: inclua no seu quadro um lembrete visual de ancoragem, como constância acima da perfeição ou revisar um plano por mês.",
  },
  {
    pos: "Carta 4",
    titulo: "O primeiro passo prático em janeiro",
    pergunta: "Qual atitude simples e concreta tira esse vision board do papel já nas primeiras semanas do ano?",
    comoLer:
      "Sem ação prática, o quadro fica só na estética. Transforme a Carta 4 em uma tarefa visível de curto prazo para janeiro — organizar o orçamento, separar 30 minutos por dia para estudar ou retomar um cuidado básico com a saúde.",
  },
];

function Corpo() {
  return (
    <>
      <div id="o-que-e" className={bloco}>
        <h2 className={h2}>O que é um vision board (e por que tantos falham)</h2>
        <p className={p}>
          Um <strong className="text-ink">vision board</strong> (ou painel de visualização) é uma colagem
          visual com imagens, símbolos e palavras-chave que representam o que você quer construir em um
          período. Ele pode ficar na tela de bloqueio do celular, no fundo do computador ou impresso perto da
          sua mesa.
        </p>
        <p className={p}>
          O problema é que muita gente monta o painel como uma vitrine de cobrança: cola metas grandes
          demais, escolhe fotos pela estética dos outros e esquece de perguntar o que cabe na rotina real. Em
          poucas semanas, olhar para o quadro passa a dar culpa em vez de direção.
        </p>
        <p className={p}>
          Quando você usa o tarô e a numerologia antes de escolher as imagens, o processo inverte: primeiro
          vem a clareza sobre o seu momento; depois entram as fotos que traduzem essa escolha.
        </p>
      </div>

      <div id="clima-2027" className={bloco}>
        <h2 className={h2}>O clima de 2027: Ano Universal 11 e Arcano Regente</h2>
        <p className={p}>
          Em 2027, a soma dos algarismos dá <strong className="text-ink">11</strong> (2 + 0 + 2 + 7 = 11).
          Na numerologia, o 11 é um número mestre ligado à intuição prática, lucidez e alinhamento entre o
          que você sente e o que coloca em prática no cotidiano.
        </p>
        <p className={p}>
          No tarô, esse mesmo número dialoga com as duas tradições do arcano XI:{" "}
          <Link href="/significado-das-cartas/a-forca" className={link}>
            A Força
          </Link>{" "}
          (no Tarô de Marselha) e{" "}
          <Link href="/significado-das-cartas/a-justica" className={link}>
            A Justiça
          </Link>{" "}
          (no Rider-Waite) — domínio emocional de um lado, decisões conscientes e colheita do outro. Vale
          conferir os dois guias completos antes de fechar suas metas do ano:
        </p>
        <ul className="flex flex-col gap-3">
          <li className="flex items-start gap-4">
            <span className="shrink-0 mt-2 w-2 h-2 rounded-full bg-amber" aria-hidden="true" />
            <span className="text-base sm:text-lg leading-relaxed text-ink/80">
              <Link href="/artigos/numerologia-2027-ano-universal-11" className={link}>
                Numerologia 2027: o que significa o Ano Universal 11
              </Link>{" "}
              (com cálculo passo a passo do seu Ano Pessoal).
            </span>
          </li>
          <li className="flex items-start gap-4">
            <span className="shrink-0 mt-2 w-2 h-2 rounded-full bg-amber" aria-hidden="true" />
            <span className="text-base sm:text-lg leading-relaxed text-ink/80">
              <Link href="/artigos/arcano-regente-2027" className={link}>
                Arcano regente de 2027: A Força ou A Justiça?
              </Link>{" "}
              (incluindo como calcular sua carta pessoal de 2027).
            </span>
          </li>
        </ul>
      </div>

      <div id="tiragem" className={bloco}>
        <h2 className={h2}>Tiragem de 4 cartas para montar seu vision board 2027</h2>
        <p className={p}>
          Separe 15 minutos em silêncio, embaralhe seu baralho (pode usar os 22 Arcanos Maiores ou todas as
          78 cartas) e abra <strong className="text-ink">4 posições</strong> em linha ou em quadrado:
        </p>
        <ul className="flex flex-col gap-5">
          {TIRAGEM_CARTAS.map((c) => (
            <li
              key={c.pos}
              className="rounded-2xl border border-ink/10 bg-white/80 p-5 sm:p-6 flex flex-col gap-2"
            >
              <span className="text-xs font-bold uppercase tracking-widest text-gold">{c.pos}</span>
              <h3 className={h3}>{c.titulo}</h3>
              <p className="text-sm sm:text-base font-semibold text-ink/90">{c.pergunta}</p>
              <p className="text-base leading-relaxed text-ink/80">{c.comoLer}</p>
            </li>
          ))}
        </ul>
        <p className={p}>
          Se quiser revisar significados rápidos de qualquer carta que aparecer no seu jogo — como{" "}
          <Link href="/significado-das-cartas/o-mago" className={link}>
            O Mago
          </Link>
          ,{" "}
          <Link href="/significado-das-cartas/a-temperanca" className={link}>
            A Temperança
          </Link>
          ,{" "}
          <Link href="/significado-das-cartas/a-estrela" className={link}>
            A Estrela
          </Link>{" "}
          ou{" "}
          <Link href="/significado-das-cartas/o-sol" className={link}>
            O Sol
          </Link>{" "}
          — consulte gratuitamente o nosso{" "}
          <Link href="/significado-das-cartas" className={link}>
            guia de significado das cartas
          </Link>
          .
        </p>
      </div>

      <div id="como-montar" className={bloco}>
        <h2 className={h2}>Como transformar a leitura em um painel funcional</h2>
        <p className={p}>
          Com as 4 cartas anotadas, monte seu vision board em quatro passos simples:
        </p>
        <ul className="flex flex-col gap-4">
          {[
            [
              "1. Escolha 1 palavra-âncora.",
              "Resuma a Carta 2 em uma única palavra para ficar no topo do painel — como Clareza, Constância, Autonomia ou Leveza.",
            ],
            [
              "2. Selecione de 4 a 6 imagens reais.",
              "Em vez de lotar a tela, escolha uma imagem para cada área que realmente importa agora (trabalho, rotina/saúde, relações e projeto pessoal).",
            ],
            [
              "3. Escreva o lembrete da Carta 4.",
              "Coloque em um canto discreto do quadro o primeiro passo concreto de janeiro, para lembrar o que precisa ser feito esta semana.",
            ],
            [
              "4. Deixe em um lugar visível.",
              "Use como papel de parede do celular ou imprima em tamanho A5 para guardar junto ao seu diário de leituras.",
            ],
          ].map(([titulo, texto]) => (
            <li key={titulo} className="flex items-start gap-4">
              <span className="shrink-0 mt-2 w-2 h-2 rounded-full bg-amber" aria-hidden="true" />
              <span className="text-base sm:text-lg leading-relaxed text-ink/80">
                <strong className="text-ink">{titulo}</strong> {texto}
              </span>
            </li>
          ))}
        </ul>
      </div>

      <div id="acompanhar" className={bloco}>
        <h2 className={h2}>Como acompanhar sua evolução ao longo de 2027</h2>
        <p className={p}>
          Um vision board ganha força quando você revisita suas anotações a cada virada de mês ou de lua
          para ver o que avançou e o que pede ajuste. Se quiser manter esse hábito organizado durante o ano
          inteiro, estes guias da loja ajudam na prática:
        </p>
        <ul className="flex flex-col gap-4">
          <li className="flex items-start gap-4">
            <span className="shrink-0 mt-2 w-2 h-2 rounded-full bg-amber" aria-hidden="true" />
            <span className="text-base sm:text-lg leading-relaxed text-ink/80">
              <Link href="/produto/caderno-de-tiragens" className={link}>
                Caderno de Tiragens
              </Link>
              : diário imprimível (A4/A5 e tablet) para registrar sua leitura de Ano Novo, carta do dia e
              revisões mensais.
            </span>
          </li>
          <li className="flex items-start gap-4">
            <span className="shrink-0 mt-2 w-2 h-2 rounded-full bg-amber" aria-hidden="true" />
            <span className="text-base sm:text-lg leading-relaxed text-ink/80">
              <Link href="/produto/100-tiragens-tarot" className={link}>
                100 Tiragens Prontas de Tarot
              </Link>
              : esquemas prontos de 1 a 7 cartas para autoconhecimento, carreira, amor e decisões ao longo
              de 2027.
            </span>
          </li>
          <li className="flex items-start gap-4">
            <span className="shrink-0 mt-2 w-2 h-2 rounded-full bg-amber" aria-hidden="true" />
            <span className="text-base sm:text-lg leading-relaxed text-ink/80">
              <Link href="/produto/o-caminho-dos-numeros" className={link}>
                O Caminho dos Números
              </Link>
              : guia prático para calcular seu Ano Pessoal, Mês Pessoal e os ciclos de 9 anos.
            </span>
          </li>
        </ul>
      </div>
    </>
  );
}

export const visionBoard2027: Artigo = {
  slug: "vision-board-2027-com-tarot",
  categoria: "Tarô",
  seoTitulo: "Vision Board 2027 com Tarot: 4 cartas para suas metas",
  titulo: "Vision Board 2027 com Tarot: como montar seu painel de metas com clareza",
  descricao:
    "Aprenda o que é vision board e use uma tiragem de 4 cartas do tarot + numerologia de 2027 (Ano 11) para montar suas metas do ano com clareza e sem ansiedade.",
  resumo:
    "O que é vision board, como alinhar o painel ao Ano Universal 11 e uma tiragem prática de 4 cartas para tirar suas metas de 2027 do papel.",
  imagem: {
    src: "/images/artigos/vision-board-2027-com-tarot.webp",
    srcJpg: "/images/artigos/vision-board-2027-com-tarot.jpg",
    alt: "Arte do Caminho das Cartas para Vision Board 2027 com Tarot: quatro cartas numeradas de 1 a 4 (Encerrar, Energia, Atenção, Passo) dentro de órbitas douradas sobre céu estrelado roxo-escuro.",
    largura: 1200,
    altura: 630,
  },
  publicado: "2026-12-27",
  atualizado: "2026-12-27",
  minutosLeitura: 6,
  aviso:
    "O tarô é uma ferramenta de reflexão e autoconhecimento. As leituras não substituem orientação médica, psicológica, jurídica ou financeira.",
  palavrasChave: [
    "vision board 2027",
    "vision board com tarot",
    "metas para 2027",
    "tiragem de tarot ano novo",
    "numerologia 2027 ano 11",
  ],
  sumario: [
    { id: "o-que-e", titulo: "O que é um vision board" },
    { id: "clima-2027", titulo: "O clima de 2027" },
    { id: "tiragem", titulo: "Tiragem de 4 cartas" },
    { id: "como-montar", titulo: "Como montar o painel" },
    { id: "acompanhar", titulo: "Acompanhar em 2027" },
    { id: "perguntas", titulo: "Perguntas frequentes" },
  ],
  faq: [
    {
      q: "O que é um vision board?",
      a: "É um painel visual — digital (para celular ou computador) ou impresso — com imagens, símbolos e palavras-chave que representam os objetivos e o estilo de vida que você quer cultivar no ano.",
    },
    {
      q: "Como usar o tarot para montar um vision board de 2027?",
      a: "Em vez de escolher metas no impulso, faça uma tiragem simples de 4 cartas: o que deixar em 2026, a energia central de 2027, o ponto de atenção para não se sabotar e o primeiro passo prático em janeiro.",
    },
    {
      q: "Posso fazer o vision board usando só os 22 Arcanos Maiores?",
      a: "Sim. Os 22 Arcanos Maiores funcionam muito bem para visões gerais de ano e temas centrais. Se preferir incluir detalhes de rotina e ações práticas, use o baralho completo de 78 cartas.",
    },
    {
      q: "Quando vale a pena revisar o vision board ao longo do ano?",
      a: "Uma revisão rápida no início de cada mês (ou a cada troca de estação) ajuda a ajustar prioridades sem transformar o painel em cobrança.",
    },
  ],
  produto: {
    id: "caderno-de-tiragens",
    eyebrow: "Para acompanhar o seu ano",
    titulo: "Registre suas leituras de 2027 em um só lugar",
    texto:
      "O Caderno de Tiragens traz páginas prontas e imprimíveis (A4/A5 e tablet) para carta do dia, tiragens de 3 cartas, jogos completos e revisões mensais — ideal para acompanhar seu Vision Board 2027.",
    botao: "Conhecer o caderno",
  },
  orderBump: {
    id: "o-caminho-dos-numeros",
    eyebrow: "Complete seu planejamento de 2027",
    texto:
      "Aprenda a calcular seu Ano Pessoal, Mês Pessoal e os números mestres (11, 22 e 33) em 44 páginas ilustradas com ficha pronta para imprimir.",
  },
  Corpo,
};
