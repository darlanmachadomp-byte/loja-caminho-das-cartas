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
      <div id="vontade-de-mudar" className={bloco}>
        <h2 className={h2}>Quando a vontade de mudar de emprego aparece</h2>
        <p className={p}>
          Às vezes é o cansaço que não passa nem nas férias. Às vezes é a sensação de que você parou de crescer, um
          chefe difícil, um salário que não acompanha a vida ou uma proposta nova que mexeu com você. A virada do
          ano, quando a gente faz balanço e planos, costuma deixar essa dúvida ainda mais forte.
        </p>
        <p className={p}>
          Ficar ou ir é uma decisão que envolve dinheiro, segurança e identidade, e por isso dá medo. O tarô não
          decide por você, mas ajuda a entender o que está pesando de cada lado. As cartas abaixo são as que mais
          aparecem quando o assunto é trabalho e mudança.
        </p>
      </div>

      <div id="cartas-de-saida" className={bloco}>
        <h2 className={h2}>As cartas que falam de sair</h2>
        <div className="flex flex-col gap-2">
          <h3 className={h3}>Oito de Copas</h3>
          <p className={p}>
            Uma pessoa vira as costas para oito copas bem arrumadas e segue em direção às montanhas. É a carta de
            quem tem estabilidade, mas sente que aquilo não preenche mais. Ela fala de buscar sentido, mesmo
            deixando algo conhecido para trás. Veja {carta("oito-de-copas", "o significado do Oito de Copas")}.
          </p>
        </div>
        <div className="flex flex-col gap-2">
          <h3 className={h3}>Seis de Espadas</h3>
          <p className={p}>
            Um barco atravessando para a outra margem, com águas mais calmas à frente. Indica uma transição que já
            está em curso, a passagem de uma fase turbulenta para outra mais tranquila. Leia sobre{" "}
            {carta("seis-de-espadas", "o Seis de Espadas")}.
          </p>
        </div>
        <div className="flex flex-col gap-2">
          <h3 className={h3}>Quatro de Copas</h3>
          <p className={p}>
            Alguém de braços cruzados, sem ver a copa que uma mão oferece. Fala de tédio e desânimo, mas também de
            oportunidades que passam despercebidas. Antes de sair, vale perguntar se existe algo que você ainda
            não enxergou onde está. Confira {carta("quatro-de-copas", "o Quatro de Copas")}.
          </p>
        </div>
      </div>

      <div id="cartas-de-novo" className={bloco}>
        <h2 className={h2}>As cartas de novos caminhos</h2>
        <ul className="flex flex-col gap-4">
          <li className={p}>
            <strong className="text-ink">{carta("tres-de-paus", "Três de Paus")}:</strong> alguém olhando para o
            mar, vendo os barcos chegarem. É expansão, visão de longo prazo e planos que começam a se concretizar.
          </li>
          <li className={p}>
            <strong className="text-ink">{carta("as-de-ouros", "Ás de Ouros")}:</strong> uma oportunidade concreta,
            como uma proposta, um projeto ou um começo com base sólida. Ela pede que a ideia vire algo prático.
          </li>
          <li className={p}>
            <strong className="text-ink">{carta("a-roda-da-fortuna", "A Roda da Fortuna")}:</strong> mudança de ciclo
            e movimento. As circunstâncias estão girando, e é hora de se posicionar diante disso.
          </li>
        </ul>
      </div>

      <div id="cartas-de-calma" className={bloco}>
        <h2 className={h2}>As cartas que pedem calma antes de pedir demissão</h2>
        <p className={p}>
          Nem toda leitura sobre trabalho aponta para a saída. Algumas cartas sugerem amadurecer a ideia antes de
          agir.
        </p>
        <ul className="flex flex-col gap-4">
          <li className={p}>
            <strong className="text-ink">{carta("oito-de-ouros", "Oito de Ouros")}:</strong> dedicação e
            aprendizado. Pode indicar que ainda há o que desenvolver onde você está, ou que é hora de estudar e se
            preparar para o próximo passo.
          </li>
          <li className={p}>
            <strong className="text-ink">{carta("quatro-de-ouros", "Quatro de Ouros")}:</strong> apego à
            segurança. Mostra o medo de perder o que já conquistou e convida a olhar se esse medo está protegendo
            você ou travando você.
          </li>
          <li className={p}>
            <strong className="text-ink">{carta("o-eremita", "O Eremita")}:</strong> recolhimento e reflexão. Antes
            de decidir, entenda o que você realmente procura num trabalho.
          </li>
        </ul>
      </div>

      <div id="tiragem" className={bloco}>
        <h2 className={h2}>Uma tiragem de 3 cartas para a sua carreira</h2>
        <p className={p}>
          Pense no seu trabalho atual enquanto embaralha. Depois tire três cartas:
        </p>
        <ol className="flex flex-col gap-4">
          {[
            "O que esse trabalho me oferece hoje.",
            "O que está me faltando nele.",
            "Qual é o próximo passo prático que eu posso dar.",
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
          Se a dúvida for entre duas opções bem definidas, como ficar ou aceitar uma proposta, uma tiragem de dois
          caminhos funciona melhor. Explicamos como fazer em{" "}
          <Link href="/artigos/tarot-para-decisao-dificil" className={link}>
            como usar o tarô numa decisão difícil
          </Link>
          .
        </p>
      </div>

      <div id="pe-no-chao" className={bloco}>
        <h2 className={h2}>Pé no chão: o tarô e o lado prático</h2>
        <p className={p}>
          As cartas ajudam a ouvir o que você sente, mas uma mudança de emprego também tem um lado concreto. Olhe
          para as suas contas, converse com pessoas da área que te interessa e pense com calma no momento de fazer
          a transição. Cartas de mudança não pedem que você saia amanhã: elas mostram uma direção, e o caminho até
          lá pode ser construído aos poucos.
        </p>
        <p className={p}>
          Uma boa prática é repetir a tiragem depois de algumas semanas e comparar. Se as mesmas cartas e os
          mesmos temas voltarem, a mensagem está ficando mais clara.
        </p>
      </div>
    </>
  );
}

export const mudancaDeEmprego: Artigo = {
  slug: "tarot-mudanca-de-emprego",
  categoria: "Tarô e trabalho",
  seoTitulo: "Mudar de emprego: as cartas do tarô para essa decisão",
  titulo: "Pensando em mudar de emprego? As cartas do tarô que falam de trabalho e mudança",
  descricao:
    "As cartas do tarô que falam de sair, de novos caminhos e de calma antes de pedir demissão, com uma tiragem de 3 cartas para a sua carreira.",
  resumo:
    "Oito de Copas, Seis de Espadas, Ás de Ouros e as outras cartas que aparecem quando a dúvida é ficar ou ir, com uma tiragem simples para pensar no próximo passo.",
  imagem: {
    src: "/images/artigos/tarot-mudanca-de-emprego.webp",
    srcJpg: "/images/artigos/tarot-mudanca-de-emprego.jpg",
    alt: "Cartas de tarô com desenhos em preto e branco e toques de arco-íris espalhadas sobre uma mesa branca, entre elas o Ás de Copas.",
    largura: 1200,
    altura: 630,
  },
  publicado: "2026-12-24",
  atualizado: "2026-12-24",
  minutosLeitura: 6,
  aviso:
    "O tarô é uma ferramenta de reflexão e autoconhecimento. As leituras não substituem orientação médica, psicológica, jurídica ou financeira.",
  palavrasChave: [
    "tarot mudança de emprego",
    "cartas do tarot para trabalho",
    "tarot pedir demissão",
    "tarot carreira",
    "tiragem de tarot para trabalho",
  ],
  sumario: [
    { id: "vontade-de-mudar", titulo: "A vontade de mudar" },
    { id: "cartas-de-saida", titulo: "Cartas de saída" },
    { id: "cartas-de-novo", titulo: "Novos caminhos" },
    { id: "cartas-de-calma", titulo: "Cartas que pedem calma" },
    { id: "tiragem", titulo: "Tiragem de 3 cartas" },
    { id: "pe-no-chao", titulo: "O lado prático" },
    { id: "perguntas", titulo: "Perguntas frequentes" },
  ],
  faq: [
    {
      q: "Qual carta do tarô indica mudança de emprego?",
      a: "O Oito de Copas (deixar o que não preenche), o Seis de Espadas (transição para uma fase mais tranquila), o Ás de Ouros (nova oportunidade concreta) e A Roda da Fortuna (mudança de ciclo) são as mais associadas à mudança no trabalho.",
    },
    {
      q: "Quais cartas pedem para esperar antes de sair do emprego?",
      a: "O Oito de Ouros sugere que ainda há o que aprender ou preparar, o Quatro de Ouros mostra apego à segurança e O Eremita pede reflexão antes de agir.",
    },
    {
      q: "Posso usar o tarô para decidir se peço demissão?",
      a: "O tarô ajuda a entender o que você sente e o que está pesando em cada lado, mas a decisão é sua. Junte a leitura com o lado prático, como as contas e o planejamento da transição.",
    },
    {
      q: "Qual a melhor tiragem para dúvidas de trabalho?",
      a: "Uma tiragem de 3 cartas funciona bem: o que o trabalho oferece hoje, o que está faltando e o próximo passo prático. Para escolher entre duas opções, use uma tiragem de dois caminhos.",
    },
  ],
  produto: {
    id: "78-arcanos-tarot",
    eyebrow: "Para ler as cartas de trabalho",
    titulo: "O significado das 78 cartas para trabalho e dinheiro",
    texto:
      "Decifrando os 78 Arcanos na Prática traz todas as cartas com palavras-chave diretas para amor, trabalho, dinheiro e conselho.",
    botao: "Conhecer o e-book",
  },
  orderBump: {
    id: "78-arcanos-tarot",
    eyebrow: "Para interpretar sem travar",
    texto:
      "Todas as 78 cartas, incluindo as de trabalho citadas aqui, com palavras-chave diretas para amor, trabalho, dinheiro e conselho. Consulta rápida no celular enquanto você lê a mesa.",
  },
  Corpo,
};
