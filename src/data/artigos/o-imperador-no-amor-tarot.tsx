import Link from "next/link";
import { bloco, h2, h3, link, p } from "@/components/artigos/estilos";
import type { Artigo } from "./types";

const carta = (slug: string, nome: string) => (
  <Link href={`/significado-das-cartas/${slug}`} className={link}>
    {nome}
  </Link>
);

const CENARIOS_AMOR: { titulo: string; resumo: string; dica: string }[] = [
  {
    titulo: "Para quem está solteiro",
    resumo:
      "Indica atração por alguém maduro, decidido e com vida mais estruturada — ou um momento seu em que você não aceita mais meias palavras nem jogos confusos.",
    dica: "Observe se a pessoa demonstra constância nos pequenos combinados antes de se envolver.",
  },
  {
    titulo: "Novo interesse ou ficante",
    resumo:
      "A pessoa leva a sério o que está construindo ou gosta de avançar no próprio ritmo, observando se há compatibilidade prática antes de prometer algo maior.",
    dica: "Não confunda postura reservada com falta de interesse: olhe para a regularidade do contato.",
  },
  {
    titulo: "Em um relacionamento",
    resumo:
      "Fala de base sólida, compromisso, proteção e planos concretos a dois (como organizar rotina, finanças ou morar junto). O alerta é não transformar cuidado em rigidez.",
    dica: "Dividam decisões sem que um tente controlar o ritmo ou as escolhas do outro.",
  },
  {
    titulo: "Após afastamento ou silêncio",
    resumo:
      "Costuma mostrar orgulho, autodefesa ou alguém mantendo os próprios limites firmes para não ceder no impulso. Se houver volta, ela tende a vir por iniciativa objetiva.",
    dica: "Veja o contexto: se o silêncio virou regra, vale ler também sobre encerramento de ciclos.",
  },
];

const COMBINACOES: { par: string; leitura: string; href: string; nomeLink: string }[] = [
  {
    par: "O Imperador + A Imperatriz",
    leitura:
      "Complemento clássico de casal: firmeza e proteção encontram carinho, desejo e construção conjunta. Excelente sinal de vínculo que amadurece com afeto.",
    href: "/significado-das-cartas/a-imperatriz",
    nomeLink: "A Imperatriz",
  },
  {
    par: "O Imperador + Dois de Copas",
    leitura:
      "A postura reservada se abre para troca verdadeira e reciprocidade. Mostra alguém disposto a assumir o sentimento com responsabilidade.",
    href: "/significado-das-cartas/dois-de-copas",
    nomeLink: "Dois de Copas",
  },
  {
    par: "O Imperador + Os Enamorados",
    leitura:
      "Decisão firme de escolher a relação e assumir compromisso claro, deixando a dúvida ou os caminhos paralelos para trás.",
    href: "/significado-das-cartas/os-enamorados",
    nomeLink: "Os Enamorados",
  },
  {
    par: "O Imperador + O Hierofante",
    leitura:
      "Compromisso formal, valores compartilhados, namoro assumido para a família ou passo mais sério no relacionamento.",
    href: "/significado-das-cartas/o-hierofante",
    nomeLink: "O Hierofante",
  },
  {
    par: "O Imperador + Cavaleiro de Ouros",
    leitura:
      "Avanço lento, porém constante e confiável. Pouco drama e muita consistência no dia a dia — perfeito para quem busca estabilidade real.",
    href: "/significado-das-cartas/cavaleiro-de-ouros",
    nomeLink: "Cavaleiro de Ouros",
  },
];

function Corpo() {
  return (
    <>
      <div id="sentimentos" className={bloco}>
        <h2 className={h2}>O que O Imperador revela sobre sentimentos</h2>
        <p className={p}>
          Quando {carta("o-imperador", "O Imperador")} aparece numa leitura sobre sentimentos, muita gente acha que
          a carta significa frieza ou falta de amor. Na prática, quase sempre é o contrário: trata-se de um
          sentimento <strong className="text-ink">sério, contido e protetor</strong>, de alguém que sente, mas
          prefere manter o controle antes de se expor.
        </p>
        <p className={p}>
          Regido por Áries e sentado num trono de pedra em armadura, O Imperador não costuma fazer declarações
          exageradas nem promessas no calor da hora. Ele mostra o que sente pelas{" "}
          <strong className="text-ink">atitudes concretas</strong>: estar presente quando você precisa, cumprir o
          que combina, resolver problemas práticos e oferecer segurança.
        </p>
        <p className={p}>
          Se a pergunta for sobre atitudes imediatas, a carta pede paciência com o ritmo dessa pessoa — e atenção
          para observar se existe cuidado real por trás da postura séria, ou apenas teimosia e fechamento emocional.
        </p>
      </div>

      <div id="situacoes" className={bloco}>
        <h2 className={h2}>O Imperador no amor em cada fase da relação</h2>
        <p className={p}>
          O mesmo Arcano IV muda de tom conforme o momento afetivo. Veja como ler O Imperador de acordo com a
          sua situação atual:
        </p>
        <ul className="grid sm:grid-cols-2 gap-4">
          {CENARIOS_AMOR.map((item) => (
            <li
              key={item.titulo}
              className="rounded-2xl border border-ink/10 bg-white/80 p-5 flex flex-col gap-2"
            >
              <h3 className={h3}>{item.titulo}</h3>
              <p className="text-base leading-relaxed text-ink/80">{item.resumo}</p>
              <p className="text-sm font-semibold text-gold">{item.dica}</p>
            </li>
          ))}
        </ul>
        <p className={p}>
          Se você está tentando entender um distanciamento recente ou uma ruptura, vale conferir também o guia{" "}
          <Link href="/artigos/tarot-depois-do-termino" className={link}>
            Depois de um término: o que o tarô mostra sobre fim e recomeço
          </Link>
          .
        </p>
      </div>

      <div id="luz-e-sombra" className={bloco}>
        <h2 className={h2}>Como diferenciar firmeza saudável de controle excessivo</h2>
        <p className={p}>
          Todo Arcano Maior carrega um lado luminoso e um ponto de alerta. No amor, a linha entre proteção e
          autoritarismo aparece rápido nas atitudes do dia a dia:
        </p>
        <ul className="flex flex-col gap-4">
          {[
            [
              "Na luz — Presença e palavra cumprida.",
              "A pessoa assume o que sente sem joguinhos, respeita seus limites, oferece estabilidade e sustenta o combinado nos dias comuns, não só no entusiasmo inicial.",
            ],
            [
              "Na sombra — Rigidez e medo de vulnerabilidade.",
              "Pode indicar orgulho alto, dificuldade de pedir desculpas, necessidade de ter sempre a última palavra ou ciúme disfarçado de cuidado.",
            ],
            [
              "Quando fala de você na tiragem.",
              "O Imperador também pode ser um conselho direto: estabeleça limites claros sobre o que você aceita em uma relação e pare de aceitar migalhas emocionais.",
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

      <div id="combinacoes" className={bloco}>
        <h2 className={h2}>Combinações de O Imperador no amor</h2>
        <p className={p}>
          Como O Imperador costuma guardar o que sente, as cartas vizinhas mostram se aquela estrutura vem
          acompanhada de afeto, diálogo ou bloqueio:
        </p>
        <ul className="flex flex-col gap-4">
          {COMBINACOES.map((item) => (
            <li
              key={item.par}
              className="rounded-2xl border border-ink/10 bg-white/80 p-5 flex flex-col gap-2"
            >
              <h3 className={h3}>{item.par}</h3>
              <p className="text-base leading-relaxed text-ink/80">
                {item.leitura}{" "}
                <Link href={item.href} className={link}>
                  Ver significado de {item.nomeLink}
                </Link>
                .
              </p>
            </li>
          ))}
        </ul>
      </div>

      <div id="tiragem" className={bloco}>
        <h2 className={h2}>Tiragem rápida de 3 cartas para ler O Imperador sem dúvida</h2>
        <p className={p}>
          Se O Imperador saiu hoje e deixou você sem saber se a pessoa gosta de verdade ou se está apenas
          fechada, abra mais 3 cartas simples sobre a mesma situação:
        </p>
        <ol className="flex flex-col gap-3">
          {[
            "Carta 1 — O que essa pessoa sente além da postura séria?",
            "Carta 2 — O que trava uma aproximação mais aberta agora?",
            "Carta 3 — Qual atitude sua mantém o seu limite sem fechar a conversa?",
          ].map((passo, idx) => (
            <li key={passo} className="flex items-start gap-4">
              <span className="shrink-0 inline-flex items-center justify-center w-7 h-7 rounded-full bg-ink text-white text-sm font-bold">
                {idx + 1}
              </span>
              <span className="text-base sm:text-lg leading-relaxed text-ink pt-0.5">{passo}</span>
            </li>
          ))}
        </ol>
        <p className={p}>
          Quer conhecer mais tiragens prontas para a vida afetiva? Veja o e-book{" "}
          <Link href="/produto/tarot-do-amor" className={link}>
            Tarô do Amor
          </Link>{" "}
          ou consulte as fichas completas das 78 cartas em{" "}
          <Link href="/produto/78-arcanos-tarot" className={link}>
            Decifrando os 78 Arcanos na Prática
          </Link>
          .
        </p>
      </div>
    </>
  );
}

export const oImperadorNoAmorTarot: Artigo = {
  slug: "o-imperador-no-amor-tarot",
  categoria: "Tarô",
  seoTitulo: "O Imperador no amor: sentimentos, atitudes e próximo passo",
  titulo: "O Imperador no amor: o que essa carta revela sobre sentimentos e atitudes",
  descricao:
    "Saiu O Imperador no amor? Entenda o que a carta revela sobre sentimentos, atitudes, pessoa fechada, relacionamento sério e tiragem de 3 cartas.",
  resumo:
    "O que O Imperador revela quando aparece numa leitura afetiva: sentimento contido, proteção, limite claro e como diferenciar firmeza de frieza.",
  imagem: {
    src: "/images/artigos/o-imperador-no-amor-tarot.webp",
    srcJpg: "/images/artigos/o-imperador-no-amor-tarot.jpg",
    alt: "Arte do Caminho das Cartas para O Imperador no Amor: carta IV O Imperador em traços dourados dentro de órbitas celestes sobre céu índigo estrelado.",
    largura: 1200,
    altura: 630,
  },
  publicado: "2026-12-28",
  atualizado: "2026-12-28",
  minutosLeitura: 6,
  aviso:
    "O tarô é uma ferramenta de reflexão e autoconhecimento. As leituras não substituem orientação médica, psicológica, jurídica ou financeira.",
  palavrasChave: [
    "o imperador no amor",
    "imperador tarot amor",
    "o imperador sentimentos",
    "o imperador",
    "o imperador atitudes tarot",
  ],
  sumario: [
    { id: "sentimentos", titulo: "O que ele sente" },
    { id: "situacoes", titulo: "Em cada fase" },
    { id: "luz-e-sombra", titulo: "Firmeza ou controle?" },
    { id: "combinacoes", titulo: "Combinações no amor" },
    { id: "tiragem", titulo: "Tiragem de 3 cartas" },
    { id: "perguntas", titulo: "Perguntas frequentes" },
  ],
  faq: [
    {
      q: "O Imperador significa que a pessoa gosta de mim?",
      a: "Sim, costuma apontar sentimento sério, protetor e estável, mas de alguém reservado que demonstra mais por atitudes e presença constante do que por grandes declarações.",
    },
    {
      q: "O que O Imperador revela sobre atitudes no amor?",
      a: "Indica postura firme, planejamento e responsabilidade: se a pessoa decidir se aproximar ou assumir algo, tende a agir de forma direta e consistente.",
    },
    {
      q: "O Imperador no amor pode indicar frieza ou controle?",
      a: "Quando aparece cercado por cartas tensas ou invertido, pode apontar orgulho, teimosia, medo de se vulnerabilizar ou tentativa de controlar o ritmo da relação.",
    },
    {
      q: "Qual a diferença entre O Imperador e A Imperatriz no amor?",
      a: "A Imperatriz expressa carinho, acolhimento e afeto visível; O Imperador expressa proteção, compromisso concreto e estrutura para o vínculo se sustentar.",
    },
  ],
  produto: {
    id: "tarot-do-amor",
    eyebrow: "Para perguntas do coração",
    titulo: "Tiragens prontas para ler sentimentos sem ansiedade",
    texto:
      "Tarô do Amor reúne esquemas práticos de 3 e 5 cartas para quem está solteiro, vivendo um novo interesse, tentando entender um afastamento ou buscando clareza na relação.",
    botao: "Conhecer o e-book",
  },
  orderBump: {
    id: "78-arcanos-tarot",
    eyebrow: "Todas as 78 cartas na prática",
    texto:
      "Decifrando os 78 Arcanos na Prática traz fichas diretas de O Imperador e de todas as outras cartas do baralho para amor, trabalho, conselho e combinações na mesa.",
  },
  Corpo,
};
