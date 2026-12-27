import Link from "next/link";
import { bloco, h2, h3, link, p } from "@/components/artigos/estilos";
import type { Artigo } from "./types";

const ARCANOS_2027: { numero: string; nome: string; slug: string; tema: string }[] = [
  { numero: "I", nome: "O Mago", slug: "o-mago", tema: "Iniciativa, novos começos e colocar habilidades em prática." },
  { numero: "II", nome: "A Sacerdotisa", slug: "a-sacerdotisa", tema: "Intuição, estudo silencioso e observar antes de agir." },
  { numero: "III", nome: "A Imperatriz", slug: "a-imperatriz", tema: "Criação, abundância, cuidado pessoal e projetos florescendo." },
  { numero: "IV", nome: "O Imperador", slug: "o-imperador", tema: "Estrutura, limites claros, organização financeira e liderança." },
  { numero: "V", nome: "O Hierofante", slug: "o-hierofante", tema: "Aprendizado, tradição, ensino, mentoria e valores sólidos." },
  { numero: "VI", nome: "Os Enamorados", slug: "os-enamorados", tema: "Escolhas conscientes, parcerias e alinhamento afetivo." },
  { numero: "VII", nome: "O Carro", slug: "o-carro", tema: "Avanço rápido, viagens, foco e tomada de direção." },
  { numero: "VIII", nome: "A Força", slug: "a-forca", tema: "Coragem serena, autocontrole e constância diante de desafios." },
  { numero: "IX", nome: "O Eremita", slug: "o-eremita", tema: "Pausa estratégica, amadurecimento e respostas internas." },
  { numero: "X", nome: "A Roda da Fortuna", slug: "a-roda-da-fortuna", tema: "Viradas de ciclo, novidades inesperadas e movimento." },
  { numero: "XI", nome: "A Justiça", slug: "a-justica", tema: "Equilíbrio, acordos justos, clareza e colheita do que foi plantado." },
  { numero: "XII", nome: "O Enforcado", slug: "o-enforcado", tema: "Mudança de perspectiva, desacelerar e soltar o controle." },
  { numero: "XIII", nome: "A Morte", slug: "a-morte", tema: "Encerramentos necessários, desapego e renovação profunda." },
  { numero: "XIV", nome: "A Temperança", slug: "a-temperanca", tema: "Cura, paciência, moderação e ritmo sustentável no dia a dia." },
  { numero: "XV", nome: "O Diabo", slug: "o-diabo", tema: "Ambição, desejos intensos e atenção a excessos ou apegos." },
  { numero: "XVI", nome: "A Torre", slug: "a-torre", tema: "Verdades que vêm à tona e quebra de estruturas antigas." },
  { numero: "XVII", nome: "A Estrela", slug: "a-estrela", tema: "Esperança renovada, cura emocional e confiança no caminho." },
  { numero: "XVIII", nome: "A Lua", slug: "a-lua", tema: "Sensibilidade, sonhos e cuidado para não agir por medo." },
  { numero: "XIX", nome: "O Sol", slug: "o-sol", tema: "Clareza, vitalidade, reconhecimento e alegria compartilhada." },
  { numero: "XX", nome: "O Julgamento", slug: "o-julgamento", tema: "Chamado de renovação, acerto de contas e novo propósito." },
  { numero: "XXI", nome: "O Mundo", slug: "o-mundo", tema: "Conclusão bem-sucedida de ciclo, conquistas e expansão." },
  { numero: "0 / XXII", nome: "O Louco", slug: "o-louco", tema: "Salto de fé, leveza, curiosidade e abertura para o novo." },
];

function Corpo() {
  return (
    <>
      <div id="diferenca" className={bloco}>
        <h2 className={h2}>Arcano coletivo de 2027 x Carta Pessoal de 2027</h2>
        <p className={p}>
          Todo ano tem um arcano regente coletivo: em 2027, a soma 2 + 0 + 2 + 7 dá{" "}
          <strong className="text-ink">11</strong>, trazendo o clima do{" "}
          <Link href="/artigos/arcano-regente-2027" className={link}>
            Arcano XI (A Força ou A Justiça)
          </Link>{" "}
          para todo mundo. Mas duas pessoas não vivem o mesmo ano do mesmo jeito — e é aí que entra a sua{" "}
          <strong className="text-ink">Carta Pessoal de 2027</strong>.
        </p>
        <p className={p}>
          Enquanto o arcano regente mostra o cenário geral do ano, a carta pessoal aponta qual aprendizado,
          postura e foco vão conversar mais diretamente com a sua vida entre janeiro e dezembro de 2027.
        </p>
      </div>

      <div id="como-calcular" className={bloco}>
        <h2 className={h2}>Como calcular sua Carta Pessoal de 2027 passo a passo</h2>
        <p className={p}>
          O cálculo tradicional usa o dia e o mês do seu nascimento somados ao número de 2027 (11):
        </p>
        <ol className="flex flex-col gap-3">
          {[
            "Anote o dia e o mês em que você nasceu (ex.: 14 de março → 14 e 3).",
            "Some esse dia + mês + 11 (que é a soma de 2 + 0 + 2 + 7).",
            "Se o resultado ficar entre 1 e 22, essa já é a sua Carta Pessoal de 2027.",
            "Se passar de 22, some os algarismos do resultado até ficar entre 1 e 22.",
          ].map((passo, idx) => (
            <li key={passo} className="flex items-start gap-4">
              <span className="shrink-0 mt-0.5 w-6 h-6 rounded-full bg-amber/20 text-gold text-xs font-bold flex items-center justify-center">
                {idx + 1}
              </span>
              <span className="text-base sm:text-lg leading-relaxed text-ink/80">{passo}</span>
            </li>
          ))}
        </ol>

        <div className="rounded-2xl border border-ink/10 bg-white/80 p-5 sm:p-6 flex flex-col gap-3">
          <h3 className={h3}>Dois exemplos rápidos para não errar a conta</h3>
          <p className="text-base leading-relaxed text-ink/80">
            <strong className="text-ink">Exemplo 1 — Nascido em 14 de março:</strong> 14 + 3 + 11 ={" "}
            <strong className="text-ink">28</strong>. Como 28 passa de 22, somamos 2 + 8 ={" "}
            <strong className="text-ink">10 (A Roda da Fortuna)</strong>.
          </p>
          <p className="text-base leading-relaxed text-ink/80">
            <strong className="text-ink">Exemplo 2 — Nascido em 09 de maio:</strong> 9 + 5 + 11 ={" "}
            <strong className="text-ink">25</strong>. Somando 2 + 5 ={" "}
            <strong className="text-ink">7 (O Carro)</strong>.
          </p>
          <p className="text-sm text-ink/70">
            E se o resultado der exatamente 22? Muitos tarólogos leem como{" "}
            <Link href="/significado-das-cartas/o-louco" className={link}>
              O Louco (0/XXII)
            </Link>
            ; outros reduzem 2 + 2 = 4 (
            <Link href="/significado-das-cartas/o-imperador" className={link}>
              O Imperador
            </Link>
            ). Vale olhar os dois.
          </p>
        </div>

        <p className={p}>
          Quer comparar sua carta do Tarot com o seu número do ano na numerologia? Veja também o guia{" "}
          <Link href="/artigos/numerologia-2027-ano-universal-11" className={link}>
            Numerologia 2027: Ano Universal 11 e Ano Pessoal
          </Link>
          .
        </p>
      </div>

      <div id="significado-22" className={bloco}>
        <h2 className={h2}>O que cada uma das 22 cartas pede em 2027</h2>
        <p className={p}>
          Encontre o número do seu resultado na lista abaixo e clique no nome da carta para abrir o guia
          completo com amor, trabalho, conselho e perguntas práticas:
        </p>
        <ul className="grid sm:grid-cols-2 gap-4">
          {ARCANOS_2027.map((a) => (
            <li
              key={a.slug}
              className="rounded-2xl border border-ink/10 bg-white/80 p-4 flex flex-col gap-1.5"
            >
              <span className="text-xs font-bold uppercase tracking-widest text-gold">
                Arcano {a.numero}
              </span>
              <Link href={`/significado-das-cartas/${a.slug}`} className={link}>
                {a.nome}
              </Link>
              <p className="text-sm leading-relaxed text-ink/80">{a.tema}</p>
            </li>
          ))}
        </ul>
      </div>

      <div id="como-usar" className={bloco}>
        <h2 className={h2}>Como usar sua Carta Pessoal na prática durante 2027</h2>
        <ul className="flex flex-col gap-4">
          {[
            [
              "Combine com a carta do mês.",
              "No início de cada mês, tire 1 carta do baralho e observe como ela conversa com o tema da sua Carta Pessoal de 2027.",
            ],
            [
              "Leve para o seu Vision Board.",
              "Se a sua carta pessoal for O Imperador ou A Imperatriz, dê espaço no painel de metas para aquilo que essa carta pede.",
            ],
            [
              "Anote decisões importantes.",
              "Antes de mudar de trabalho ou fechar um acordo, releia o conselho da sua carta do ano para manter a coerência.",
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
        <p className={p}>
          Para montar seu próprio ritual de virada de ano, veja também:{" "}
          <Link href="/artigos/vision-board-2027-com-tarot" className={link}>
            Vision Board 2027 com Tarot
          </Link>{" "}
          e{" "}
          <Link href="/artigos/tiragem-ano-novo-2027-tarot" className={link}>
            Tiragem de Ano Novo 2027
          </Link>
          .
        </p>
      </div>
    </>
  );
}

export const cartaPessoal2027: Artigo = {
  slug: "carta-pessoal-2027-como-calcular",
  categoria: "Tarô",
  seoTitulo: "Carta Pessoal de 2027 no Tarot: como calcular a sua",
  titulo: "Carta Pessoal de 2027 no Tarot: como calcular e ler as 22 cartas",
  descricao:
    "Aprenda a calcular sua Carta Pessoal de 2027 no Tarot pela data de nascimento, veja exemplos prontos e descubra o significado dos 22 Arcanos Maiores para o seu ano.",
  resumo:
    "Além do Arcano Regente coletivo, você tem uma carta própria para 2027. Veja a conta simples pela sua data de nascimento e o resumo dos 22 Arcanos.",
  imagem: {
    src: "/images/artigos/carta-pessoal-2027-como-calcular.webp",
    srcJpg: "/images/artigos/carta-pessoal-2027-como-calcular.jpg",
    alt: "Arte do Caminho das Cartas para Carta Pessoal de 2027: três cartas douradas de Tarot sobre órbitas celestes com selo 2027 em céu estrelado roxo-escuro.",
    largura: 1200,
    altura: 630,
  },
  publicado: "2026-12-27",
  atualizado: "2026-12-27",
  minutosLeitura: 7,
  aviso:
    "O tarô é uma ferramenta de reflexão e autoconhecimento. As leituras não substituem orientação médica, psicológica, jurídica ou financeira.",
  palavrasChave: [
    "carta pessoal 2027",
    "como calcular arcano pessoal 2027",
    "minha carta do tarot 2027",
    "arcano do ano 2027 data de nascimento",
    "previsão tarot 2027",
  ],
  sumario: [
    { id: "diferenca", titulo: "Coletivo x Carta Pessoal" },
    { id: "como-calcular", titulo: "Como calcular em 4 passos" },
    { id: "significado-22", titulo: "Os 22 Arcanos em 2027" },
    { id: "como-usar", titulo: "Como usar na prática" },
    { id: "perguntas", titulo: "Perguntas frequentes" },
  ],
  faq: [
    {
      q: "Como calcular minha Carta Pessoal de 2027 no Tarot?",
      a: "Some o dia e o mês do seu nascimento com 11 (2 + 0 + 2 + 7). Se o total passar de 22, some os algarismos dele até ficar entre 1 e 22. Exemplo: 14 de março dá 14 + 3 + 11 = 28, e 2 + 8 = 10 (A Roda da Fortuna).",
    },
    {
      q: "Quando começa a valer a Carta Pessoal de 2027?",
      a: "No método mais comum para previsões anuais, ela vale de 1º de janeiro a 31 de dezembro de 2027. Algumas tradições iniciam a contagem no dia do aniversário.",
    },
    {
      q: "A Carta Pessoal substitui o Arcano Regente de 2027?",
      a: "Não, elas se somam. O Arcano XI (A Força ou A Justiça) mostra o clima coletivo do ano, enquanto a sua Carta Pessoal mostra como esse cenário conversa com o seu momento individual.",
    },
    {
      q: "E se a minha soma der exatamente 22?",
      a: "Você pode ler tanto como O Louco (Arcano 0/XXII, ciclo de abertura e novidade) quanto reduzir 2 + 2 = 4 (O Imperador, organização e base prática).",
    },
  ],
  produto: {
    id: "78-arcanos-tarot",
    eyebrow: "Para dominar todas as cartas",
    titulo: "Guia direto dos 22 Arcanos Maiores e 56 Menores",
    texto:
      "Decifrando os 78 Arcanos na Prática traz palavras-chave, luz e sombra e interpretações claras para amor, trabalho, dinheiro e conselho — perfeito para acompanhar sua Carta Pessoal em 2027.",
    botao: "Conhecer o e-book",
  },
  orderBump: {
    id: "o-caminho-dos-numeros",
    eyebrow: "Cruze Tarot e Numerologia em 2027",
    texto:
      "Aprenda a calcular seus 5 números centrais, os números mestres (11, 22 e 33) e o seu Ano e Mês Pessoal em 44 páginas ilustradas.",
  },
  Corpo,
};
