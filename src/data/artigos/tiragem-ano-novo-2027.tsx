import Link from "next/link";
import { bloco, h2, h3, link, p } from "@/components/artigos/estilos";
import type { Artigo } from "./types";

const JOGO_5_CARTAS: { pos: string; pergunta: string }[] = [
  { pos: "1 • Centro (O tema do seu 2027)", pergunta: "Qual é a energia principal que pede minha atenção neste ano?" },
  { pos: "2 • Esquerda (O que fica em 2026)", pergunta: "O que preciso encerrar ou desapegar para começar leve?" },
  { pos: "3 • Direita (Trabalho e dinheiro)", pergunta: "Qual postura ajuda minha vida profissional e financeira a crescer?" },
  { pos: "4 • Acima (Amor e relações)", pergunta: "O que fortalece meus vínculos afetivos em 2027?" },
  { pos: "5 • Abaixo (Conselho prático)", pergunta: "Qual hábito simples me mantém no eixo quando o ano apertar?" },
];

const RODA_12_CASAS: string[] = [
  "Casa 1 (Janeiro) • Identidade, energia física e como você inicia o ano",
  "Casa 2 (Fevereiro) • Dinheiro, recursos, valor pessoal e gastos",
  "Casa 3 (Março) • Comunicação, estudos, conversas e rotina próxima",
  "Casa 4 (Abril) • Casa, família, raízes e base emocional",
  "Casa 5 (Maio) • Prazer, criatividade, romance e projetos autorais",
  "Casa 6 (Junho) • Trabalho diário, saúde, hábitos e organização",
  "Casa 7 (Julho) • Parcerias, casamento, sócios e acordos importantes",
  "Casa 8 (Agosto) • Transformações, finanças compartilhadas e desapegos",
  "Casa 9 (Setembro) • Viagens, cursos longos, visão de mundo e fé",
  "Casa 10 (Outubro) • Carreira, reconhecimento, metas públicas e conquistas",
  "Casa 11 (Novembro) • Amizades, rede de contatos, comunidade e futuro",
  "Casa 12 (Dezembro) • Fechamento, descanso, intuição e balanço do ano",
];

function Corpo() {
  return (
    <>
      <div id="antes-de-abrir" className={bloco}>
        <h2 className={h2}>Antes de embaralhar: como perguntar sem ansiedade</h2>
        <p className={p}>
          Na virada do ano, é fácil querer fazer dezenas de perguntas sobre tudo o que vai acontecer em 2027.
          O problema é que perguntas genéricas demais como "meu ano vai ser bom ou ruim?" trazem respostas
          vagas e aumentam a ansiedade.
        </p>
        <p className={p}>
          As melhores leituras de Ano Novo tratam 2027 como um mapa de decisões: em vez de esperar certezas
          fechadas, você pergunta <strong className="text-ink">o que cultivar, o que ajustar e onde agir</strong>.
          Se quiser entender o clima coletivo antes de abrir o baralho, leia também{" "}
          <Link href="/artigos/arcano-regente-2027" className={link}>
            Arcano regente de 2027
          </Link>{" "}
          e{" "}
          <Link href="/artigos/numerologia-2027-ano-universal-11" className={link}>
            Numerologia 2027: Ano Universal 11
          </Link>
          .
        </p>
      </div>

      <div id="jogo-3-cartas" className={bloco}>
        <h2 className={h2}>Jogo 1: Tiragem rápida de 3 cartas para a virada</h2>
        <p className={p}>
          Ideal para quem tem poucos minutos ou está começando no Tarot. Embaralhe pensando em 2027 e abra
          três cartas lado a lado:
        </p>
        <ul className="flex flex-col gap-4">
          {[
            ["Carta 1 — O que encerrar de 2026:", "o aprendizado que já se completou e não precisa ir com você."],
            ["Carta 2 — A palavra-chave de 2027:", "a postura que abre portas e traz clareza ao longo do ano."],
            ["Carta 3 — Primeiro passo em janeiro:", "uma atitude prática para começar o ano em movimento."],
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

      <div id="cruz-5-cartas" className={bloco}>
        <h2 className={h2}>Jogo 2: Cruz de 5 cartas (Amor, Trabalho e Conselho)</h2>
        <p className={p}>
          Este esquema organiza os pilares mais buscados no começo do ano em apenas cinco posições:
        </p>
        <ul className="flex flex-col gap-4">
          {JOGO_5_CARTAS.map((item) => (
            <li
              key={item.pos}
              className="rounded-2xl border border-ink/10 bg-white/80 p-4 sm:p-5 flex flex-col gap-1"
            >
              <h3 className={h3}>{item.pos}</h3>
              <p className="text-base leading-relaxed text-ink/80">{item.pergunta}</p>
            </li>
          ))}
        </ul>
      </div>

      <div id="roda-12-meses" className={bloco}>
        <h2 className={h2}>Jogo 3: A Roda das 12 Casas (previsão mês a mês de 2027)</h2>
        <p className={p}>
          A <strong className="text-ink">Mandala ou Roda das 12 Casas</strong> é o clássico mais completo da
          virada. Você dispõe 12 cartas em círculo (como um relógio, no sentido anti-horário ou horário, como
          preferir padronizar) e tira uma 13ª carta opcional no centro como síntese de 2027. Cada casa
          combina um mês e uma área da vida:
        </p>
        <ul className="grid sm:grid-cols-2 gap-3">
          {RODA_12_CASAS.map((linha) => (
            <li
              key={linha}
              className="rounded-xl border border-ink/10 bg-white/80 px-4 py-3 text-sm sm:text-base text-ink/85"
            >
              {linha}
            </li>
          ))}
        </ul>
      </div>

      <div id="como-registrar" className={bloco}>
        <h2 className={h2}>Como guardar sua leitura para conferir durante o ano</h2>
        <p className={p}>
          Uma tiragem de 12 casas só revela todo o valor quando você anota as cartas no dia da leitura e
          revisita no fim de cada mês. Tire uma foto da mesa, escreva em três linhas o que cada posição
          significou na hora e marque para reler ao longo de 2027.
        </p>
        <p className={p}>
          Se você quiser um diário estruturado para registrar sua Roda de 2027, veja o{" "}
          <Link href="/produto/caderno-de-tiragens" className={link}>
            Caderno de Tiragens
          </Link>{" "}
          (pronto para imprimir ou usar no tablet). E se quiser montar também seu painel visual do ano,
          confira o guia de{" "}
          <Link href="/artigos/vision-board-2027-com-tarot" className={link}>
            Vision Board 2027 com Tarot
          </Link>
          .
        </p>
      </div>
    </>
  );
}

export const tiragemAnoNovo2027: Artigo = {
  slug: "tiragem-ano-novo-2027-tarot",
  categoria: "Tarô",
  seoTitulo: "Tiragem de Ano Novo 2027: 3 jogos de Tarot na virada",
  titulo: "Tiragem de Ano Novo 2027: 3 jogos de Tarot para abrir na virada",
  descricao:
    "Aprenda 3 tiragens prontas de Tarot para o Ano Novo 2027: jogo rápido de 3 cartas, cruz de 5 cartas (amor e trabalho) e a Roda das 12 Casas mês a mês.",
  resumo:
    "Três esquemas práticos com perguntas exatas por posição — da tiragem rápida de 3 cartas até a Roda das 12 Casas para todo o seu 2027.",
  imagem: {
    src: "/images/artigos/tiragem-ano-novo-2027-tarot.webp",
    srcJpg: "/images/artigos/tiragem-ano-novo-2027-tarot.jpg",
    alt: "Arte do Caminho das Cartas para Tiragem Ano Novo 2027: cinco cartas em cruz dentro de uma roda zodiacal dourada com 12 marcas de lua sobre céu estrelado roxo-escuro.",
    largura: 1200,
    altura: 630,
  },
  publicado: "2026-12-27",
  atualizado: "2026-12-27",
  minutosLeitura: 6,
  aviso:
    "O tarô é uma ferramenta de reflexão e autoconhecimento. As leituras não substituem orientação médica, psicológica, jurídica ou financeira.",
  palavrasChave: [
    "tiragem ano novo 2027",
    "tiragem de tarot para 2027",
    "roda astrologica tarot 2027",
    "jogo de tarot virada do ano",
    "tiragem 12 casas tarot",
  ],
  sumario: [
    { id: "antes-de-abrir", titulo: "Como perguntar na virada" },
    { id: "jogo-3-cartas", titulo: "Jogo rápido de 3 cartas" },
    { id: "cruz-5-cartas", titulo: "Cruz de 5 cartas" },
    { id: "roda-12-meses", titulo: "Roda das 12 Casas" },
    { id: "como-registrar", titulo: "Como registrar sua leitura" },
    { id: "perguntas", titulo: "Perguntas frequentes" },
  ],
  faq: [
    {
      q: "Qual o melhor dia para fazer a tiragem de Ano Novo 2027?",
      a: "Você pode abrir entre os últimos dias de dezembro e as primeiras semanas de janeiro. O mais importante não é o horário exato da meia-noite, e sim estar com tempo calmo para anotar as cartas.",
    },
    {
      q: "Preciso usar as 78 cartas na Roda das 12 Casas?",
      a: "Funciona com as 78 cartas ou apenas com os 22 Arcanos Maiores. Os Arcanos Maiores mostram os grandes temas de cada mês; os Menores trazem detalhes práticos da rotina.",
    },
    {
      q: "Posso tirar as 12 cartas mais uma 13ª carta central?",
      a: "Sim. A 13ª carta no centro resume o tema geral do seu 2027 e ajuda a conectar todas as 12 casas em uma leitura única.",
    },
    {
      q: "O que fazer se sair uma carta difícil em algum mês?",
      a: "Leia a carta como um aviso de preparação, não como sentença. Pergunte o que aquela carta pede de cuidado naquele mês específico e anote para acompanhar.",
    },
  ],
  produto: {
    id: "100-tiragens-tarot",
    eyebrow: "Para abrir o baralho o ano todo",
    titulo: "100 esquemas prontos por tema, com perguntas exatas",
    texto:
      "100 Tiragens Prontas de Tarot traz 223 páginas organizadas por Dia a Dia, Autoconhecimento, Amor, Carreira e Decisões — com diagramas de 1 a 7 cartas para nunca travar na mesa.",
    botao: "Conhecer o e-book",
  },
  orderBump: {
    id: "caderno-de-tiragens",
    eyebrow: "Para guardar sua Roda de 2027",
    texto:
      "Diário imprimível (A4/A5 e tablet) com 82 páginas prontas para registrar carta do dia, tiragens completas e revisões mensais.",
  },
  Corpo,
};
