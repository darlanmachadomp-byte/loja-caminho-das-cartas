import Link from "next/link";
import { bloco, h2, h3, link, p } from "@/components/artigos/estilos";
import type { Artigo } from "./types";

const carta = (slug: string, nome: string) => (
  <Link href={`/significado-das-cartas/${slug}`} className={link}>
    {nome}
  </Link>
);

function Corpo() {
  return (
    <>
      <div id="quando-acaba" className={bloco}>
        <h2 className={h2}>Quando um relacionamento acaba</h2>
        <p className={p}>
          O fim de um namoro ou de um casamento mexe com tudo: a rotina, os planos, a imagem que você tinha do
          futuro. Mesmo quando a decisão foi sua, ou quando você sabia que não estava bom, a sensação de vazio
          costuma aparecer. É comum querer entender o que aconteceu e, principalmente, saber se vai passar.
        </p>
        <p className={p}>
          Muita gente procura o tarô nessa hora. Ele não traz a pessoa de volta nem apaga a dor, mas pode ajudar a
          organizar o que você está sentindo. As cartas funcionam como um espelho: mostram imagens de perda, de
          fim de ciclo e de recomeço que ajudam a dar nome ao que está acontecendo por dentro.
        </p>
      </div>

      <div id="cartas-da-dor" className={bloco}>
        <h2 className={h2}>As cartas que falam da dor do fim</h2>
        <div className="flex flex-col gap-2">
          <h3 className={h3}>Três de Espadas</h3>
          <p className={p}>
            Um coração atravessado por três espadas, debaixo de chuva. É a imagem mais direta da tristeza
            amorosa: decepção, saudade, palavras que machucaram. A carta não diz que a dor é eterna, diz que ela é
            real e precisa ser sentida. Veja {carta("tres-de-espadas", "o significado do Três de Espadas")}.
          </p>
        </div>
        <div className="flex flex-col gap-2">
          <h3 className={h3}>Cinco de Copas</h3>
          <p className={p}>
            Uma figura olha para três copas derramadas e não percebe as duas que continuam de pé atrás dela. É o
            luto pelo que se perdeu, e também um lembrete gentil: nem tudo foi embora. Amizades, projetos e partes
            de você seguem inteiros. Leia mais sobre {carta("cinco-de-copas", "o Cinco de Copas")}.
          </p>
        </div>
        <div className="flex flex-col gap-2">
          <h3 className={h3}>Dez de Espadas</h3>
          <p className={p}>
            Parece a carta mais dura do baralho, mas ela fala do ponto mais baixo de uma situação, aquele a partir
            do qual não dá mais para piorar. No horizonte da imagem, o céu já começa a clarear. Confira{" "}
            {carta("dez-de-espadas", "o significado do Dez de Espadas")}.
          </p>
        </div>
      </div>

      <div id="cartas-do-fim" className={bloco}>
        <h2 className={h2}>As cartas de fim de ciclo</h2>
        <p className={p}>
          Algumas cartas não falam de sofrimento, e sim da transição em si. Quando elas aparecem numa leitura
          sobre o término, costumam indicar que aquele capítulo se fechou de verdade.
        </p>
        <ul className="flex flex-col gap-4">
          <li className={p}>
            <strong className="text-ink">{carta("a-morte", "A Morte")}:</strong> quase nunca é literal. É a carta
            da transformação, do que termina para que outra coisa possa existir. Resistir a ela costuma doer mais
            do que aceitar.
          </li>
          <li className={p}>
            <strong className="text-ink">{carta("a-torre", "A Torre")}:</strong> o fim que chega de repente, como
            uma descoberta ou uma briga que muda tudo. Assusta, mas derruba o que estava construído sobre uma base
            frágil.
          </li>
          <li className={p}>
            <strong className="text-ink">{carta("oito-de-copas", "Oito de Copas")}:</strong> alguém que vai embora
            à noite, deixando as copas para trás. É a decisão consciente de sair de algo que já não preenchia,
            mesmo sem saber o que vem depois.
          </li>
        </ul>
      </div>

      <div id="cartas-do-recomeco" className={bloco}>
        <h2 className={h2}>As cartas do recomeço</h2>
        <p className={p}>
          O tarô também tem imagens de cura. Elas lembram que a fase difícil é uma passagem, não um lugar para
          morar.
        </p>
        <ul className="flex flex-col gap-4">
          <li className={p}>
            <strong className="text-ink">{carta("a-estrela", "A Estrela")}:</strong> a carta que vem depois da
            Torre. Fala de esperança, de calma depois da tempestade e de reencontrar a confiança em si.
          </li>
          <li className={p}>
            <strong className="text-ink">{carta("seis-de-espadas", "Seis de Espadas")}:</strong> um barco
            atravessando para águas mais tranquilas. A travessia ainda está acontecendo, mas a direção é de alívio.
          </li>
          <li className={p}>
            <strong className="text-ink">{carta("as-de-copas", "Ás de Copas")}:</strong> um novo começo emocional.
            Não precisa ser um novo amor: pode ser voltar a sentir alegria, carinho por si mesmo e vontade de viver
            coisas boas.
          </li>
        </ul>
      </div>

      <div id="ele-vai-voltar" className={bloco}>
        <h2 className={h2}>E quando a pergunta é &ldquo;ele vai voltar?&rdquo;</h2>
        <p className={p}>
          É a pergunta mais feita depois de um término, e é compreensível. O problema é que ela coloca toda a sua
          atenção na outra pessoa, que você não controla. Tirar cartas várias vezes sobre isso costuma aumentar a
          ansiedade, porque cada leitura parece dizer uma coisa diferente.
        </p>
        <p className={p}>
          Cartas como o {carta("seis-de-copas", "Seis de Copas")}, que fala de nostalgia e de lembranças, ou{" "}
          {carta("o-julgamento", "O Julgamento")}, que fala de reavaliar o passado, às vezes aparecem nesse tipo de
          leitura. Elas falam mais do que você ainda carrega do que de uma promessa de reencontro. Uma troca que
          ajuda é perguntar sobre você: &ldquo;o que eu preciso entender sobre essa relação?&rdquo; ou &ldquo;o que me
          ajuda a seguir em frente agora?&rdquo;.
        </p>
      </div>

      <div id="tiragem" className={bloco}>
        <h2 className={h2}>Uma tiragem de 3 cartas para depois do término</h2>
        <p className={p}>
          Embaralhe com calma, pensando no que você viveu, e tire três cartas. Leia uma de cada vez e anote o que
          vier à cabeça antes de procurar o significado.
        </p>
        <ol className="flex flex-col gap-4">
          {[
            "O que eu preciso aceitar sobre o fim dessa relação.",
            "O que essa história me ensinou sobre mim.",
            "O que me ajuda a seguir em frente a partir de hoje.",
          ].map((passo, i) => (
            <li key={i} className="flex items-start gap-4">
              <span className="shrink-0 w-8 h-8 rounded-full bg-violet-soft text-violet text-sm font-bold inline-flex items-center justify-center">
                {i + 1}
              </span>
              <span className="text-base sm:text-lg leading-relaxed text-ink pt-0.5">{passo}</span>
            </li>
          ))}
        </ol>
        <p className={p}>
          Se aparecer uma carta pesada na primeira posição, ela mostra o que está sendo difícil de aceitar, não um
          castigo. A terceira carta é a mais prática: pense em uma atitude pequena, que caiba nesta semana, ligada
          a ela.
        </p>
      </div>

      <div id="cuidar-de-voce" className={bloco}>
        <h2 className={h2}>Cuide de você enquanto isso</h2>
        <p className={p}>
          O tarô pode acompanhar o processo, mas o que ajuda a atravessar um término costuma ser simples: dormir,
          comer, estar perto de quem gosta de você, dar tempo ao tempo. Se a tristeza estiver pesada demais por
          muitas semanas, atrapalhando o sono, o trabalho ou a vontade de fazer as coisas, conversar com um
          psicólogo faz muita diferença. Pedir ajuda também é um jeito de seguir em frente.
        </p>
        <p className={p}>
          Quando você quiser olhar para outros lados da vida, como trabalho ou decisões, pode gostar de ler{" "}
          <Link href="/artigos/tarot-para-decisao-dificil" className={link}>
            como usar o tarô numa decisão difícil
          </Link>
          .
        </p>
      </div>
    </>
  );
}

export const depoisDoTermino: Artigo = {
  slug: "tarot-depois-do-termino",
  categoria: "Tarô e amor",
  seoTitulo: "Tarô depois de um término: cartas de fim e recomeço",
  titulo: "Depois de um término: o que o tarô mostra sobre fim e recomeço",
  descricao:
    "Passando por um término? Veja as cartas do tarô que falam de dor, fim de ciclo e recomeço, e uma tiragem de 3 cartas para seguir em frente.",
  resumo:
    "As cartas que falam da dor, as que marcam o fim de um ciclo e as que anunciam um recomeço, com uma tiragem simples para organizar o que você está sentindo.",
  imagem: {
    src: "/images/artigos/tarot-depois-do-termino.webp",
    srcJpg: "/images/artigos/tarot-depois-do-termino.jpg",
    alt: "Mão sobre uma mesa de madeira à luz de velas, com um baralho de tarô aberto em leque e uma única carta virada para cima.",
    largura: 1200,
    altura: 630,
  },
  publicado: "2026-12-24",
  atualizado: "2026-12-24",
  minutosLeitura: 6,
  aviso:
    "O tarô é uma ferramenta de reflexão e autoconhecimento. As leituras não substituem orientação médica, psicológica, jurídica ou financeira.",
  palavrasChave: [
    "tarot término de relacionamento",
    "cartas do tarot fim de relacionamento",
    "tarot recomeço",
    "tarot ele vai voltar",
    "tiragem depois do término",
  ],
  sumario: [
    { id: "quando-acaba", titulo: "Quando acaba" },
    { id: "cartas-da-dor", titulo: "Cartas da dor" },
    { id: "cartas-do-fim", titulo: "Fim de ciclo" },
    { id: "cartas-do-recomeco", titulo: "Recomeço" },
    { id: "ele-vai-voltar", titulo: "Ele vai voltar?" },
    { id: "tiragem", titulo: "Tiragem de 3 cartas" },
    { id: "perguntas", titulo: "Perguntas frequentes" },
  ],
  faq: [
    {
      q: "Qual carta do tarô indica fim de relacionamento?",
      a: "As mais ligadas ao fim são A Morte (transformação e encerramento de ciclo), A Torre (ruptura repentina), o Oito de Copas (ir embora de algo que não preenche) e o Três de Espadas (a dor da separação). O sentido sempre depende da pergunta e das cartas ao redor.",
    },
    {
      q: "A carta A Morte significa que o relacionamento acabou?",
      a: "Ela fala de transformação e de algo que termina para dar lugar a outra coisa. Numa leitura de amor, pode indicar o fim da relação ou o fim de uma fase dentro dela. Quase nunca tem sentido literal.",
    },
    {
      q: "O tarô pode dizer se ele vai voltar?",
      a: "O tarô mostra tendências e sentimentos do momento, mas não controla a decisão de outra pessoa. Perguntas sobre você, como o que precisa entender ou o que ajuda a seguir em frente, costumam trazer leituras mais claras e menos ansiedade.",
    },
    {
      q: "Quais cartas falam de recomeço depois de um término?",
      a: "A Estrela (esperança e cura), o Seis de Espadas (travessia para águas mais calmas) e o Ás de Copas (um novo começo emocional) são as mais lembradas.",
    },
  ],
  produto: {
    id: "tarot-do-amor",
    eyebrow: "Para as perguntas do coração",
    titulo: "Tiragens prontas para a vida amorosa",
    texto:
      "Tarô do Amor traz jogos prontos para afastamentos, relacionamentos em dúvida e decisões afetivas, com perguntas claras para não cair na ansiedade.",
    botao: "Conhecer o e-book",
  },
  orderBump: {
    id: "tarot-do-amor",
    eyebrow: "Para ler o coração com calma",
    texto:
      "Jogos prontos para afastamentos, relacionamentos em dúvida e decisões afetivas, com leituras de 3 e 5 cartas e dicas para formular perguntas sem cair na ansiedade.",
  },
  Corpo,
};
