import Link from "next/link";
import { bloco, h2, h3, link, p } from "@/components/artigos/estilos";
import type { Artigo } from "./types";

const LIVROS: { href: string; titulo: string; texto: string }[] = [
  {
    href: "/produto/78-arcanos-tarot",
    titulo: "Decifrando os 78 Arcanos na Prática",
    texto: "Fichas de todas as cartas, com luz e sombra e a leitura para amor, trabalho e conselho.",
  },
  {
    href: "/produto/a-chave-pictorica-do-tarot",
    titulo: "A Chave Pictórica do Tarot",
    texto: "O livro de 1910 de A. E. Waite, o mesmo que colocou A Justiça no número XI.",
  },
  {
    href: "/produto/o-tarot-dos-boemios",
    titulo: "O Tarot dos Boêmios",
    texto: "O clássico de Papus, com os Arcanos Maiores do Tarô de Marselha, onde o XI é A Força.",
  },
];

function Corpo() {
  return (
    <>
      <div id="qual-e" className={bloco}>
        <h2 className={h2}>Qual é o arcano regente de 2027?</h2>
        <p className={p}>
          No tarô, a carta de um ano costuma ser encontrada pela soma dos algarismos desse ano. Para 2027, a conta
          é 2 + 0 + 2 + 7 = <strong className="text-ink">11</strong>. Como existem 22 Arcanos Maiores, o 11 não
          precisa ser reduzido: ele já corresponde a uma carta, o arcano de número XI.
        </p>
        <p className={p}>
          O detalhe é que o arcano XI muda conforme o baralho. No{" "}
          <strong className="text-ink">Tarô de Marselha</strong>, o XI é A Força. No{" "}
          <strong className="text-ink">Rider-Waite</strong>, o baralho mais usado hoje e o que usamos nas páginas
          de significado deste site, o XI é A Justiça. Por isso você vai encontrar as duas cartas apontadas como
          regentes de 2027, e as duas leituras estão certas dentro do seu próprio sistema.
        </p>
      </div>

      <div id="forca-ou-justica" className={bloco}>
        <h2 className={h2}>Por que uns dizem A Força e outros A Justiça</h2>
        <p className={p}>
          Na ordem tradicional, a do Tarô de Marselha, A Justiça é o arcano VIII e A Força é o XI. No começo do
          século XX, Arthur Edward Waite trocou as duas de lugar no baralho que criou com a artista Pamela Colman
          Smith. A troca seguiu as correspondências astrológicas da Ordem Hermética da Aurora Dourada (Golden
          Dawn), que ligava A Força ao signo de Leão e A Justiça ao de Libra.
        </p>
        <p className={p}>
          Na prática, a regra é simples: use a carta do baralho com que você trabalha. Se você lê com o Marselha,
          2027 é um ano da Força. Se lê com o Rider-Waite ou com baralhos inspirados nele, é um ano da Justiça.
          Muita gente prefere olhar para as duas, porque elas se completam.
        </p>
      </div>

      <div id="a-forca" className={bloco}>
        <h2 className={h2}>A Força em 2027: coragem com calma</h2>
        <p className={p}>
          A Força mostra uma mulher que segura a boca de um leão sem violência. A carta fala de domínio dos
          instintos pela gentileza, de coragem serena, paciência e autocontrole. Não é a força bruta de quem
          vence no grito, e sim a de quem sabe esperar e conduzir.
        </p>
        <p className={p}>
          Como regente do ano, ela sugere que os desafios de 2027 se resolvem melhor com firmeza tranquila do que
          com impulso. É um ano para cuidar das emoções fortes, como medo, raiva e ansiedade, sem deixar que elas
          tomem as decisões por você. Leia mais sobre{" "}
          <Link href="/significado-das-cartas/a-forca" className={link}>
            o significado da carta A Força
          </Link>
          .
        </p>
      </div>

      <div id="a-justica" className={bloco}>
        <h2 className={h2}>A Justiça em 2027: verdade e escolhas conscientes</h2>
        <p className={p}>
          A Justiça aparece sentada, com uma balança em uma mão e uma espada na outra. Ela fala de equilíbrio,
          verdade, responsabilidade e da ligação entre causa e consequência. É a carta dos acordos, dos
          contratos e das decisões tomadas com a cabeça fria.
        </p>
        <p className={p}>
          Como regente do ano, ela convida a colocar as coisas na balança: rever compromissos, ser honesto sobre o
          que funciona e o que não funciona, e assumir as escolhas. O que for feito com clareza tende a se
          sustentar. Veja{" "}
          <Link href="/significado-das-cartas/a-justica" className={link}>
            o significado completo de A Justiça
          </Link>
          .
        </p>
      </div>

      <div id="a-sacerdotisa" className={bloco}>
        <h2 className={h2}>A Sacerdotisa, a carta escondida no 11</h2>
        <p className={p}>
          Muitos tarólogos também olham para a redução do número do ano: 1 + 1 = 2. O arcano II é{" "}
          <Link href="/significado-das-cartas/a-sacerdotisa" className={link}>
            A Sacerdotisa
          </Link>{" "}
          (chamada de A Papisa no Tarô de Marselha), a carta da intuição, do silêncio e do conhecimento que vem de
          dentro. Ela costuma ser lida como uma carta de apoio, que dá o pano de fundo do ano.
        </p>
        <p className={p}>
          Essa leitura conversa com a numerologia: 2027 soma 11, um número mestre ligado à intuição, e se apoia
          no 2, o número das parcerias. Se quiser entender esse lado, leia{" "}
          <Link href="/artigos/numerologia-2027-ano-universal-11" className={link}>
            o que significa o Ano Universal 11 na numerologia
          </Link>
          .
        </p>
      </div>

      <div id="no-dia-a-dia" className={bloco}>
        <h2 className={h2}>O que o arcano XI pede de você em 2027</h2>
        <div className="flex flex-col gap-2">
          <h3 className={h3}>No amor</h3>
          <p className={p}>
            Relações pedem paciência e conversas honestas. A Força ajuda a lidar com ciúme e insegurança sem
            explodir; A Justiça pede reciprocidade, com o mesmo cuidado indo e voltando.
          </p>
        </div>
        <div className="flex flex-col gap-2">
          <h3 className={h3}>No trabalho e no dinheiro</h3>
          <p className={p}>
            Bom ano para organizar contratos, combinar regras claras e tomar decisões pensadas. Persistência
            calma rende mais do que mudanças bruscas.
          </p>
        </div>
        <div className="flex flex-col gap-2">
          <h3 className={h3}>No autoconhecimento</h3>
          <p className={p}>
            As duas cartas falam de equilíbrio interno: reconhecer seus instintos e suas emoções, e escolher com
            consciência o que fazer com eles. Um diário de leituras ajuda a acompanhar esse processo ao longo do
            ano.
          </p>
        </div>
      </div>

      <div id="carta-pessoal" className={bloco}>
        <h2 className={h2}>Como descobrir a sua carta pessoal de 2027</h2>
        <p className={p}>
          Além da carta que rege o ano para todo mundo, você pode calcular a sua. O método mais usado soma o dia e
          o mês do seu nascimento ao 11 de 2027.
        </p>
        <ol className="flex flex-col gap-4">
          {[
            "Some o dia e o mês do seu nascimento.",
            "Some 11, que é o número de 2027 (2 + 0 + 2 + 7).",
            "Se o total passar de 22, some os algarismos dele. Um total de 22 corresponde a O Louco.",
            "Procure o Arcano Maior com o número que você encontrou.",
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
          <span className="text-xs font-bold tracking-[0.16em] uppercase text-gold">Exemplos</span>
          <p className={p}>
            Quem nasceu em <strong className="text-ink">14 de março</strong> faz 14 + 3 + 11 = 28. Como passou de 22,
            soma 2 + 8 = 10. A carta de 2027 é{" "}
            <Link href="/significado-das-cartas/a-roda-da-fortuna" className={link}>
              A Roda da Fortuna
            </Link>
            .
          </p>
          <p className={p}>
            Quem nasceu em <strong className="text-ink">25 de dezembro</strong> faz 25 + 12 + 11 = 48, e 4 + 8 = 12.
            A carta de 2027 é{" "}
            <Link href="/significado-das-cartas/o-enforcado" className={link}>
              O Enforcado
            </Link>
            .
          </p>
        </div>
        <p className={p}>
          Se o seu resultado for 8 ou 11, lembre da troca entre os baralhos: no Rider-Waite, 8 é A Força e 11 é A
          Justiça; no Marselha, é o contrário.
        </p>
      </div>

      <div id="livros" className={bloco}>
        <h2 className={h2}>Para estudar as cartas de 2027</h2>
        <p className={p}>
          Se você quer ir além do arcano do ano, estes livros da loja ajudam a entender as cartas com calma:
        </p>
        <ul className="flex flex-col gap-4">
          {LIVROS.map((l) => (
            <li key={l.href} className="flex items-start gap-4">
              <span className="shrink-0 mt-2 w-2 h-2 rounded-full bg-amber" aria-hidden="true" />
              <span className="text-base sm:text-lg leading-relaxed text-ink/80">
                <Link href={l.href} className={link}>
                  {l.titulo}
                </Link>
                : {l.texto}
              </span>
            </li>
          ))}
        </ul>
      </div>
    </>
  );
}

export const arcanoRegente2027: Artigo = {
  slug: "arcano-regente-2027",
  categoria: "Tarô",
  seoTitulo: "Arcano regente de 2027: A Força ou A Justiça?",
  titulo: "Arcano regente de 2027: A Força ou A Justiça?",
  descricao:
    "2027 soma 11 e é regido pelo arcano XI. Entenda por que ele é A Força no Marselha e A Justiça no Rider-Waite, e calcule a sua carta pessoal de 2027.",
  resumo:
    "2 + 0 + 2 + 7 = 11, o arcano XI. Veja por que ele muda de nome conforme o baralho, o que cada carta pede de você e como descobrir a sua carta do ano.",
  imagem: {
    src: "/images/artigos/arcano-regente-2027.webp",
    srcJpg: "/images/artigos/arcano-regente-2027.jpg",
    alt: "Arte do Caminho das Cartas para o tarô de 2027: duas cartas com o número XI em dourado sobre um céu estrelado roxo-escuro, uma com o nome A Força, do Tarô de Marselha, e outra com A Justiça, do Rider-Waite, ao lado do título Arcano regente de 2027.",
    largura: 1200,
    altura: 630,
  },
  publicado: "2026-12-20",
  atualizado: "2026-12-20",
  minutosLeitura: 6,
  aviso:
    "O tarô é uma ferramenta de reflexão e autoconhecimento. As leituras não substituem orientação médica, psicológica, jurídica ou financeira.",
  palavrasChave: ["arcano regente 2027", "carta do tarot de 2027", "arcano de 2027", "tarot 2027", "carta pessoal 2027"],
  sumario: [
    { id: "qual-e", titulo: "Qual é o arcano de 2027" },
    { id: "forca-ou-justica", titulo: "A Força ou A Justiça" },
    { id: "a-forca", titulo: "A Força em 2027" },
    { id: "a-justica", titulo: "A Justiça em 2027" },
    { id: "a-sacerdotisa", titulo: "A Sacerdotisa" },
    { id: "no-dia-a-dia", titulo: "Amor, trabalho e autoconhecimento" },
    { id: "carta-pessoal", titulo: "Sua carta pessoal de 2027" },
    { id: "perguntas", titulo: "Perguntas frequentes" },
  ],
  faq: [
    {
      q: "Qual é o arcano regente de 2027?",
      a: "É o arcano XI, porque 2 + 0 + 2 + 7 = 11. No Tarô de Marselha essa carta é A Força; no Rider-Waite, é A Justiça. Muitos tarólogos também consideram A Sacerdotisa (1 + 1 = 2) como carta de apoio do ano.",
    },
    {
      q: "A carta de 2027 é A Justiça?",
      a: "Sim, para quem usa o Rider-Waite ou baralhos baseados nele, onde A Justiça é o arcano XI. No Tarô de Marselha, o XI é A Força.",
    },
    {
      q: "Por que A Força e A Justiça trocam de número?",
      a: "No Tarô de Marselha, A Justiça é o VIII e A Força é o XI. Arthur Edward Waite inverteu as duas no Rider-Waite, seguindo as correspondências astrológicas da Golden Dawn, que ligam A Força a Leão e A Justiça a Libra.",
    },
    {
      q: "Como descobrir a minha carta pessoal de 2027?",
      a: "Some o dia e o mês do seu nascimento com 11. Se o total passar de 22, some os algarismos dele. Exemplo: 14 de março dá 14 + 3 + 11 = 28, e 2 + 8 = 10, A Roda da Fortuna.",
    },
  ],
  produto: {
    id: "78-arcanos-tarot",
    eyebrow: "Para ir mais fundo",
    titulo: "Aprenda o significado das 78 cartas",
    texto:
      "Decifrando os 78 Arcanos na Prática traz todas as cartas do tarô, incluindo A Força, A Justiça e A Sacerdotisa, com palavras-chave, luz e sombra e a leitura para amor, trabalho e conselho.",
    botao: "Conhecer o e-book",
  },
  Corpo,
};
