import Link from "next/link";
import { bloco, h2, h3, link, p } from "@/components/artigos/estilos";
import type { Artigo } from "./types";

// Significado de cada Ano Pessoal, com o tom do ano 11/2.
const ANOS_PESSOAIS: { n: string; nome: string; texto: string }[] = [
  {
    n: "1",
    nome: "Recomeço",
    texto:
      "É o início de um novo ciclo de nove anos. Bom momento para tirar um plano do papel. Com o 2 de fundo, os começos rendem mais quando você tem alguém com quem contar.",
  },
  {
    n: "2",
    nome: "Parcerias e paciência",
    texto:
      "Seu ano pessoal combina com o ano universal, então a sensibilidade fica em dobro. Escute mais, negocie com calma e cuide dos seus limites para não absorver o humor de todo mundo.",
  },
  {
    n: "3",
    nome: "Expressão",
    texto:
      "Ano de falar, criar e se mostrar. A inspiração do 11 pode virar texto, arte, aula ou conteúdo. Só tome cuidado para não espalhar a energia em projetos demais.",
  },
  {
    n: "4",
    nome: "Base e trabalho",
    texto:
      "Pede rotina, organização e constância. É um ano para construir devagar e bem feito, de preferência dividindo tarefas em vez de carregar tudo sozinho.",
  },
  {
    n: "5",
    nome: "Mudança",
    texto:
      "Vem uma vontade forte de liberdade e de novidade. Viagens, mudanças e recomeços ganham força. Converse com quem será afetado antes de uma decisão grande.",
  },
  {
    n: "6",
    nome: "Lar e afeto",
    texto:
      "Família, casa, amor e responsabilidades ficam em primeiro plano. Ano de cuidar das relações com diplomacia, sem esquecer de cuidar de você também.",
  },
  {
    n: "7",
    nome: "Introspecção",
    texto:
      "É o ano pessoal que mais conversa com o 11. Ótimo para estudar, meditar, aprofundar o tarô ou a numerologia e passar mais tempo em silêncio.",
  },
  {
    n: "8",
    nome: "Conquistas",
    texto:
      "Carreira, dinheiro e metas materiais pedem atenção. Em 2027, os resultados tendem a vir com sócios e aliados, então vale deixar os acordos bem claros.",
  },
  {
    n: "9",
    nome: "Encerramento",
    texto:
      "Fim de um ciclo de nove anos. Momento de concluir, desapegar e agradecer, abrindo espaço para o Ano Pessoal 1 que vem em 2028.",
  },
];

function Corpo() {
  return (
    <>
      <div id="por-que-11" className={bloco}>
        <h2 className={h2}>Por que 2027 é um ano 11 na numerologia</h2>
        <p className={p}>
          Na numerologia pitagórica, o número de um ano é a soma dos seus algarismos. Para 2027, a conta fica
          assim: 2 + 0 + 2 + 7 = 11. Normalmente o resultado seria reduzido a um único dígito, mas o 11 é um dos{" "}
          <strong className="text-ink">números mestres</strong>, junto com o 22 e o 33. Muitos numerólogos
          preferem não reduzir esses números, porque consideram que eles carregam uma vibração mais intensa.
        </p>
        <p className={p}>
          Por isso você vai ver 2027 descrito de duas formas. Parte das escolas reduz o 11 para 1 + 1 = 2 e chama
          2027 de Ano Universal 2. Outra parte mantém o 11. A forma mais comum de juntar as duas leituras é
          escrever <strong className="text-ink">11/2</strong>: o 11 dá o tom do ano e o 2 é a base prática do
          dia a dia.
        </p>
        <p className={p}>
          O último ano que somou 11 foi 2018, e antes dele, 2009. Depois de 2027, isso só volta a acontecer em
          2036.
        </p>
      </div>

      <div id="energia-do-11" className={bloco}>
        <h2 className={h2}>O que significa a energia do 11 em 2027</h2>
        <p className={p}>
          O 11 é o primeiro número mestre e costuma ser ligado à intuição, à inspiração e à espiritualidade. Na
          tradição numerológica, ele aparece como uma espécie de antena: capta o que ainda não foi dito, percebe
          o clima de um lugar e transforma sensações em ideias. Em um ano 11, a tendência é ficarmos mais
          sensíveis, mais atentos aos sinais e mais interessados em temas como autoconhecimento, fé e propósito.
        </p>
        <p className={p}>
          Essa sensibilidade também tem um lado difícil. Quando está desequilibrado, o 11 é associado a
          ansiedade, nervosismo, idealismo demais e dificuldade de colocar os pés no chão. Por isso, 2027 pede
          equilíbrio: confiar no que você sente, mas checar os fatos antes de agir.
        </p>
        <p className={p}>
          Para quem também estuda tarô, o arcano de número XI é{" "}
          <Link href="/significado-das-cartas/a-justica" className={link}>
            A Justiça
          </Link>{" "}
          na ordem do Rider-Waite (no Tarô de Marselha, o XI é A Força). Já o 2, a base do ano, corresponde a{" "}
          <Link href="/significado-das-cartas/a-sacerdotisa" className={link}>
            A Sacerdotisa
          </Link>
          , a carta da intuição e do saber silencioso, o que conversa muito bem com o clima de 2027.
        </p>
      </div>

      <div id="o-2-por-tras" className={bloco}>
        <h2 className={h2}>O 2 por trás do 11: parcerias e cooperação</h2>
        <p className={p}>
          Se o 11 é a inspiração, o 2 é o jeito de viver isso na prática. O número 2 fala de parceria,
          diplomacia, escuta e paciência. É o número das relações: casamento, amizade, sociedade, equipe. Em um
          ano com essa base, conquistas solitárias tendem a dar mais trabalho, enquanto acordos, alianças e
          projetos a dois ganham força.
        </p>
        <p className={p}>
          Na prática, 2027 favorece quem sabe ouvir, negociar e esperar o tempo certo das coisas. Também é um
          ano em que as emoções ficam mais à flor da pele, então conversas francas e limites claros ajudam a
          manter as relações saudáveis.
        </p>
      </div>

      <div id="na-pratica" className={bloco}>
        <h2 className={h2}>Como a energia de 2027 aparece na sua vida</h2>
        <div className="flex flex-col gap-2">
          <h3 className={h3}>No amor e nas relações</h3>
          <p className={p}>
            É um ano de aproximação. Bom para fortalecer vínculos, resolver mal-entendidos e assumir
            compromissos. Quem está sozinho tende a valorizar mais a afinidade do que a pressa.
          </p>
        </div>
        <div className="flex flex-col gap-2">
          <h3 className={h3}>No trabalho e no dinheiro</h3>
          <p className={p}>
            Parcerias, sociedades e trabalho em equipe ficam em destaque. Ideias criativas aparecem com
            facilidade, mas precisam de organização e de gente de confiança para sair do papel.
          </p>
        </div>
        <div className="flex flex-col gap-2">
          <h3 className={h3}>Na espiritualidade</h3>
          <p className={p}>
            O 11 convida a olhar para dentro. Meditação, oração, leitura de tarô, estudo de numerologia ou
            qualquer prática que ajude você a se ouvir ganham um sentido especial neste ano.
          </p>
        </div>
      </div>

      <div id="calcular-ano-pessoal" className={bloco}>
        <h2 className={h2}>Como calcular o seu Ano Pessoal 2027</h2>
        <p className={p}>
          O Ano Universal vale para todo mundo. O Ano Pessoal mostra como essa energia chega para você, e é
          calculado com o dia e o mês do seu nascimento somados ao ano atual. O ano em que você nasceu não entra
          na conta.
        </p>
        <ol className="flex flex-col gap-4">
          {[
            "Some os algarismos do dia em que você nasceu.",
            "Some os algarismos do mês em que você nasceu.",
            "Some os algarismos de 2027: 2 + 0 + 2 + 7 = 11.",
            "Junte tudo e reduza até chegar a um número de 1 a 9.",
          ].map((passo, i) => (
            <li key={i} className="flex items-start gap-4">
              <span className="shrink-0 w-8 h-8 rounded-full bg-violet-soft text-violet text-sm font-bold inline-flex items-center justify-center">
                {i + 1}
              </span>
              <span className="text-base sm:text-lg leading-relaxed text-ink pt-0.5">{passo}</span>
            </li>
          ))}
        </ol>
        <div className="rounded-3xl bg-card border border-line p-6 sm:p-8 flex flex-col gap-4">
          <span className="text-xs font-bold tracking-[0.16em] uppercase text-gold">Exemplo</span>
          <p className={p}>
            Quem nasceu em <strong className="text-ink">14 de março</strong> faz: 1 + 4 (dia) + 3 (mês) + 2 + 0 +
            2 + 7 (ano) = 19. Depois, 1 + 9 = 10 e 1 + 0 = 1.{" "}
            <strong className="text-ink">Ano Pessoal 1</strong> em 2027.
          </p>
          <p className={p}>
            Quem nasceu em <strong className="text-ink">9 de setembro</strong> faz: 9 + 9 + 2 + 0 + 2 + 7 = 29, e
            2 + 9 = 11. Aqui depende da escola: quem reduz tudo lê como Ano Pessoal 2, e quem mantém os números
            mestres lê como Ano Pessoal 11.
          </p>
        </div>
        <p className={p}>
          No método mais usado no Brasil, o Ano Pessoal vale de 1º de janeiro a 31 de dezembro. Algumas linhas
          da numerologia preferem contar a partir do seu aniversário. As duas formas existem; o importante é
          escolher uma e usar sempre a mesma.
        </p>
      </div>

      <div id="cada-ano-pessoal" className={bloco}>
        <h2 className={h2}>Ano Pessoal 2027: o que cada número pede</h2>
        <p className={p}>
          O Ano Pessoal segue um ciclo de nove anos. Veja o tema de cada número e como ele se mistura com o clima
          11/2 de 2027.
        </p>
        <ul className="flex flex-col gap-4">
          {ANOS_PESSOAIS.map((a) => (
            <li key={a.n} className="rounded-3xl bg-card border border-line p-6 flex items-start gap-4">
              <span
                className="shrink-0 w-12 h-12 rounded-full bg-ink text-amber font-display font-bold text-xl inline-flex items-center justify-center"
                aria-hidden="true"
              >
                {a.n}
              </span>
              <div className="flex flex-col gap-1 min-w-0">
                <h3 className={h3}>
                  Ano Pessoal {a.n}: {a.nome}
                </h3>
                <p className="text-base leading-relaxed text-ink/80">{a.texto}</p>
              </div>
            </li>
          ))}
        </ul>
        <p className={p}>
          <strong className="text-ink">E quem chegou em 11 ou 22?</strong> Para quem mantém os números mestres,
          o Ano Pessoal 11 é de intuição e inspiração no máximo, com a sensibilidade ainda mais alta que a média
          do ano. O Ano Pessoal 22 é de projetos grandes e concretos, aqueles feitos para durar. Quem reduz esses
          números vive um Ano 2 ou um Ano 4 com esse brilho extra.
        </p>
      </div>

      <div id="dicas" className={bloco}>
        <h2 className={h2}>Dicas para viver bem o ano 11</h2>
        <ul className="flex flex-col gap-4">
          {[
            ["Anote suas intuições.", "Um caderno simples ajuda a separar o que é intuição do que é ansiedade, e a perceber o que se confirma com o tempo."],
            ["Crie pausas na rotina.", "Silêncio, meditação ou uma caminhada sem celular ajudam a sensibilidade do 11 a trabalhar a seu favor."],
            ["Escolha bem suas parcerias.", "O 2 favorece alianças, então vale investir em pessoas com quem você divide valores, não só interesses."],
            ["Converse antes de decidir.", "Em um ano de emoções intensas, ouvir o outro lado evita decisões por impulso."],
            ["Estude algo que alimente sua espiritualidade.", "Numerologia, tarô, astrologia ou a prática que fizer sentido para você."],
          ].map(([titulo, texto]) => (
            <li key={titulo} className="flex items-start gap-4">
              <span className="shrink-0 mt-2 w-2 h-2 rounded-full bg-amber" aria-hidden="true" />
              <span className="text-base sm:text-lg leading-relaxed text-ink/80">
                <strong className="text-ink">{titulo}</strong> {texto}
              </span>
            </li>
          ))}
        </ul>
        <p className={p}>
          Se você quer ir além do Ano Pessoal e entender o seu mapa inteiro, o e-book{" "}
          <Link href="/produto/o-caminho-dos-numeros" className={link}>
            O Caminho dos Números
          </Link>{" "}
          ensina o passo a passo, incluindo os números mestres e os ciclos de nove anos.
        </p>
      </div>
    </>
  );
}

export const numerologia2027: Artigo = {
  slug: "numerologia-2027-ano-universal-11",
  categoria: "Numerologia",
  seoTitulo: "Numerologia 2027: Ano Universal 11 e seu Ano Pessoal",
  titulo: "Numerologia 2027: o que significa o Ano Universal 11",
  descricao:
    "2027 soma 11, um número mestre. Entenda a energia do ano 11/2, aprenda a calcular seu Ano Pessoal 2027 com exemplo e veja o que cada número pede.",
  resumo:
    "2 + 0 + 2 + 7 = 11. Entenda por que 2027 é um ano de número mestre, o que ele pede de você e como descobrir o seu Ano Pessoal.",
  imagem: {
    src: "/images/artigos/numerologia-2027-ano-universal-11.webp",
    srcJpg: "/images/artigos/numerologia-2027-ano-universal-11.jpg",
    alt: "Arte do Caminho das Cartas para a numerologia de 2027: o número 11 em dourado, cercado por órbitas, sobre um céu estrelado roxo-escuro, ao lado do título Ano Universal 11 e da conta 2 + 0 + 2 + 7 = 11.",
    largura: 1200,
    altura: 630,
  },
  publicado: "2026-12-20",
  atualizado: "2026-12-20",
  minutosLeitura: 7,
  palavrasChave: ["numerologia 2027", "ano universal 11", "ano pessoal 2027", "número mestre 11", "2027 ano 11"],
  sumario: [
    { id: "por-que-11", titulo: "Por que 2027 é um ano 11" },
    { id: "energia-do-11", titulo: "A energia do 11" },
    { id: "o-2-por-tras", titulo: "O 2 por trás do 11" },
    { id: "na-pratica", titulo: "Amor, trabalho e espiritualidade" },
    { id: "calcular-ano-pessoal", titulo: "Como calcular seu Ano Pessoal" },
    { id: "cada-ano-pessoal", titulo: "Cada Ano Pessoal" },
    { id: "dicas", titulo: "Dicas para o ano 11" },
    { id: "perguntas", titulo: "Perguntas frequentes" },
  ],
  faq: [
    {
      q: "2027 é ano 11 ou ano 2 na numerologia?",
      a: "A soma de 2027 dá 11 (2 + 0 + 2 + 7), que é um número mestre. Parte dos numerólogos reduz o 11 para 2 e chama 2027 de Ano Universal 2; outra parte mantém o 11. Por isso é comum ver a forma 11/2: o 11 dá o tom do ano e o 2 é a base prática.",
    },
    {
      q: "Como calcular o meu Ano Pessoal 2027?",
      a: "Some os algarismos do dia e do mês do seu nascimento com os de 2027 (2 + 0 + 2 + 7) e reduza o total até chegar a um número de 1 a 9. Exemplo: quem nasceu em 14 de março faz 1 + 4 + 3 + 2 + 0 + 2 + 7 = 19, depois 1 + 9 = 10 e 1 + 0 = 1, Ano Pessoal 1.",
    },
    {
      q: "Quando começa o Ano Pessoal 2027?",
      a: "No método mais usado no Brasil, o Ano Pessoal vale de 1º de janeiro a 31 de dezembro de 2027. Algumas linhas da numerologia contam a partir do aniversário.",
    },
    {
      q: "Existe Ano Pessoal 11?",
      a: "Depende da escola. Quem reduz todos os números lê um total 11 como Ano Pessoal 2. Quem mantém os números mestres lê como Ano Pessoal 11, um ano de intuição e inspiração muito fortes.",
    },
    {
      q: "Quais outros anos somaram 11?",
      a: "Os anos mais recentes que somaram 11 foram 2009 e 2018. Depois de 2027, o próximo será 2036.",
    },
  ],
  produto: {
    id: "o-caminho-dos-numeros",
    eyebrow: "Para ir mais fundo",
    titulo: "Aprenda a fazer o seu mapa numerológico",
    texto:
      "O Caminho dos Números ensina a calcular seus 5 números centrais, ler os números mestres 11, 22 e 33 e acompanhar os ciclos de 9 anos com Ano, Mês e Dia Pessoal. São 44 páginas ilustradas, com exemplos passo a passo e ficha para imprimir.",
    botao: "Conhecer o e-book",
  },
  Corpo,
};
