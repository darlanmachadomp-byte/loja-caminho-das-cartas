import Link from "next/link";
import { bloco, h2, h3, link, p } from "@/components/artigos/estilos";
import type { Artigo } from "./types";

const carta = (slug: string, nome: string) => (
  <Link href={`/significado-das-cartas/${slug}`} className={link}>
    {nome}
  </Link>
);

const POSICOES: { titulo: string; texto: string }[] = [
  { titulo: "Você agora", texto: "Como você está chegando a essa decisão: com medo, cansaço, empolgação, pressa." },
  { titulo: "Caminho A", texto: "O clima e a energia da primeira opção." },
  { titulo: "O que o caminho A pede de você", texto: "O esforço, a renúncia ou a atitude que essa escolha exige." },
  { titulo: "Caminho B", texto: "O clima e a energia da segunda opção." },
  { titulo: "O que o caminho B pede de você", texto: "O esforço, a renúncia ou a atitude que essa outra escolha exige." },
];

function Corpo() {
  return (
    <>
      <div id="por-que-trava" className={bloco}>
        <h2 className={h2}>Por que a gente trava diante de uma escolha</h2>
        <p className={p}>
          Aceitar a proposta ou ficar onde está. Mudar de cidade ou esperar mais um pouco. Continuar a relação ou
          seguir sozinho. Decisões assim pesam porque toda escolha deixa algo para trás, e o medo de errar faz a
          gente adiar, pedir mil opiniões e voltar sempre ao mesmo lugar.
        </p>
        <p className={p}>
          O tarô não escolhe por você, e é bom que seja assim. O que ele faz bem é mostrar cada opção por outro
          ângulo, revelar o que você sente sobre elas e trazer à tona o que estava ficando de fora da conta. Muitas
          vezes, depois de uma boa leitura, a decisão já estava mais clara do que parecia.
        </p>
      </div>

      <div id="cartas-da-duvida" className={bloco}>
        <h2 className={h2}>As cartas que mostram a indecisão</h2>
        <div className="flex flex-col gap-2">
          <h3 className={h3}>Dois de Espadas</h3>
          <p className={p}>
            Uma mulher vendada segura duas espadas cruzadas sobre o peito. É a imagem do impasse: evitar olhar para
            a situação para não ter que escolher. A carta pede para tirar a venda e encarar os fatos. Veja{" "}
            {carta("dois-de-espadas", "o significado do Dois de Espadas")}.
          </p>
        </div>
        <div className="flex flex-col gap-2">
          <h3 className={h3}>Sete de Copas</h3>
          <p className={p}>
            Sete taças flutuando nas nuvens, cada uma com uma promessa diferente. Fala de opções demais, fantasias e
            ilusões. Ela convida a separar o que é possível do que é só desejo. Leia sobre{" "}
            {carta("sete-de-copas", "o Sete de Copas")}.
          </p>
        </div>
        <div className="flex flex-col gap-2">
          <h3 className={h3}>Dois de Paus</h3>
          <p className={p}>
            Alguém segura um globo nas mãos e olha o horizonte, planejando. É a fase de pesar possibilidades e
            pensar no futuro antes de partir. Mostra que você tem o poder de escolher. Confira{" "}
            {carta("dois-de-paus", "o Dois de Paus")}.
          </p>
        </div>
      </div>

      <div id="cartas-da-escolha" className={bloco}>
        <h2 className={h2}>As cartas que ajudam a escolher</h2>
        <ul className="flex flex-col gap-4">
          <li className={p}>
            <strong className="text-ink">{carta("os-enamorados", "Os Enamorados")}:</strong> mais do que amor, é a
            carta da escolha. Pede uma decisão alinhada com os seus valores, aquilo que faz sentido para quem você
            é.
          </li>
          <li className={p}>
            <strong className="text-ink">{carta("a-justica", "A Justiça")}:</strong> pesar as consequências com
            honestidade. Cada caminho tem um preço, e ela pede que você olhe para ele sem se enganar.
          </li>
          <li className={p}>
            <strong className="text-ink">{carta("o-carro", "O Carro")}:</strong> decisão tomada, hora de seguir em
            frente com determinação e parar de olhar para trás.
          </li>
        </ul>
      </div>

      <div id="antes-de-tirar" className={bloco}>
        <h2 className={h2}>Antes de tirar as cartas: prepare a pergunta</h2>
        <p className={p}>
          A clareza da leitura depende da clareza da pergunta. Antes de embaralhar, escreva as duas opções com
          nomes simples, como &ldquo;A: aceitar a proposta&rdquo; e &ldquo;B: ficar no emprego atual&rdquo;.
        </p>
        <p className={p}>
          Evite perguntar &ldquo;o que eu devo fazer?&rdquo;, que joga a decisão para as cartas. Prefira &ldquo;o que eu
          preciso saber sobre cada caminho?&rdquo;. Perguntas de sim ou não também costumam ajudar pouco aqui,
          porque escolhas difíceis quase nunca têm um lado totalmente bom e outro totalmente ruim.
        </p>
      </div>

      <div id="tiragem" className={bloco}>
        <h2 className={h2}>A tiragem dos dois caminhos (5 cartas)</h2>
        <p className={p}>
          Coloque a primeira carta no centro. As cartas do caminho A vão à esquerda, uma acima da outra, e as do
          caminho B, à direita.
        </p>
        <ol className="flex flex-col gap-4">
          {POSICOES.map((pos, i) => (
            <li key={pos.titulo} className="flex items-start gap-4">
              <span className="shrink-0 w-8 h-8 rounded-full bg-violet-soft text-violet text-sm font-bold inline-flex items-center justify-center">
                {i + 1}
              </span>
              <span className="text-base sm:text-lg leading-relaxed text-ink/80 pt-0.5">
                <strong className="text-ink">{pos.titulo}:</strong> {pos.texto}
              </span>
            </li>
          ))}
        </ol>
      </div>

      <div id="como-ler" className={bloco}>
        <h2 className={h2}>Como ler o resultado</h2>
        <p className={p}>
          Compare os dois lados, sem procurar um vencedor de imediato. Repare em que caminho as cartas parecem mais
          leves e em qual pedem mais de você. Um caminho exigente não é necessariamente o errado: às vezes é o que
          faz você crescer.
        </p>
        <div className="rounded-3xl bg-card border border-line p-6 sm:p-8 flex flex-col gap-4">
          <span className="text-xs font-bold tracking-[0.16em] uppercase text-gold">Situações comuns</span>
          <p className={p}>
            <strong className="text-ink">As duas opções parecem boas:</strong> as duas podem dar certo. Olhe para a
            primeira carta, a sua: ela mostra o que você precisa agora.
          </p>
          <p className={p}>
            <strong className="text-ink">As duas parecem difíceis:</strong> talvez exista uma terceira opção que você
            ainda não considerou, ou talvez não seja a hora de decidir.
          </p>
          <p className={p}>
            <strong className="text-ink">Você torceu por uma das cartas:</strong> preste atenção nisso. A reação que
            você teve ao ver as cartas diz muito sobre o que você já quer.
          </p>
        </div>
      </div>

      <div id="depois" className={bloco}>
        <h2 className={h2}>Depois da leitura, decida você</h2>
        <p className={p}>
          Use o que as cartas mostraram como mais um elemento na balança, junto com os fatos, as conversas com
          quem você confia e o que você sente. Dar um prazo para si mesmo ajuda a sair do impasse do Dois de
          Espadas. E, se a dúvida for sobre trabalho, leia também{" "}
          <Link href="/artigos/tarot-mudanca-de-emprego" className={link}>
            as cartas do tarô que falam de mudança de emprego
          </Link>
          .
        </p>
      </div>
    </>
  );
}

export const decisaoDificil: Artigo = {
  slug: "tarot-para-decisao-dificil",
  categoria: "Tarô e decisões",
  seoTitulo: "Tarô para decisão difícil: tiragem para dois caminhos",
  titulo: "Dividido entre dois caminhos? Como usar o tarô numa decisão difícil",
  descricao:
    "As cartas da indecisão e da escolha, como preparar a pergunta e a tiragem dos dois caminhos, com 5 cartas, para olhar cada opção com clareza.",
  resumo:
    "Dois de Espadas, Os Enamorados, A Justiça e a tiragem dos dois caminhos: um passo a passo para usar o tarô como apoio, sem deixar que ele decida por você.",
  imagem: {
    src: "/images/artigos/tarot-para-decisao-dificil.webp",
    srcJpg: "/images/artigos/tarot-para-decisao-dificil.jpg",
    alt: "Cartas do tarô Rider-Waite espalhadas sobre uma mesa clara, com Os Enamorados, O Julgamento e A Justiça à vista.",
    largura: 1200,
    altura: 630,
  },
  publicado: "2026-12-24",
  atualizado: "2026-12-24",
  minutosLeitura: 6,
  aviso:
    "O tarô é uma ferramenta de reflexão e autoconhecimento. As leituras não substituem orientação médica, psicológica, jurídica ou financeira.",
  palavrasChave: [
    "tarot para tomar decisão",
    "tiragem dois caminhos",
    "dois de espadas indecisão",
    "tarot decisão difícil",
    "tarot escolha entre duas opções",
  ],
  sumario: [
    { id: "por-que-trava", titulo: "Por que a gente trava" },
    { id: "cartas-da-duvida", titulo: "Cartas da indecisão" },
    { id: "cartas-da-escolha", titulo: "Cartas da escolha" },
    { id: "antes-de-tirar", titulo: "Como perguntar" },
    { id: "tiragem", titulo: "Tiragem dos dois caminhos" },
    { id: "como-ler", titulo: "Como ler" },
    { id: "perguntas", titulo: "Perguntas frequentes" },
  ],
  faq: [
    {
      q: "Qual carta do tarô representa indecisão?",
      a: "O Dois de Espadas é a carta clássica da indecisão: uma figura vendada que evita escolher. O Sete de Copas (opções demais e ilusões) e o Dois de Paus (planejamento antes de partir) também falam de escolhas.",
    },
    {
      q: "Como fazer uma tiragem de tarô para escolher entre duas opções?",
      a: "Use a tiragem dos dois caminhos: uma carta para você no momento, duas para o caminho A (a energia dele e o que ele pede de você) e duas para o caminho B. Compare os lados sem procurar um vencedor de imediato.",
    },
    {
      q: "O tarô pode decidir por mim?",
      a: "Não. O tarô mostra cada opção por outro ângulo e ajuda a entender o que você sente, mas a decisão é sua. Junte a leitura com os fatos e com conversas com quem você confia.",
    },
    {
      q: "O que significa Os Enamorados numa leitura de decisão?",
      a: "Numa pergunta sobre escolha, Os Enamorados pede uma decisão alinhada com os seus valores. Mais do que amor romântico, a carta fala de escolher o que faz sentido para quem você é.",
    },
  ],
  produto: {
    id: "100-tiragens-tarot",
    eyebrow: "Para abrir o baralho sem travar",
    titulo: "Tiragens prontas para cada tipo de dúvida",
    texto:
      "100 Tiragens Prontas de Tarot reúne esquemas organizados por tema, com um capítulo só de Decisões e perguntas exatas para cada posição.",
    botao: "Conhecer o e-book",
  },
  orderBump: {
    id: "100-tiragens-tarot",
    eyebrow: "Para cada tipo de decisão",
    texto:
      "Cem tiragens organizadas por tema, com capítulos de Decisões, Carreira, Amor e Autoconhecimento, diagramas de 1 a 7 cartas e a pergunta exata de cada posição.",
  },
  Corpo,
};
