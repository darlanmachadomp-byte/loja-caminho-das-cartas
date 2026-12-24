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
      <div id="vontade-de-saber" className={bloco}>
        <h2 className={h2}>A vontade de saber o que vem pela frente</h2>
        <p className={p}>
          Vai dar certo? E se eu perder o emprego? E se a relação não for para frente? Quando a cabeça entra nesse
          ciclo de perguntas, a vontade é encontrar uma resposta definitiva que acalme tudo. Muita gente recorre ao
          tarô justamente nesses momentos.
        </p>
        <p className={p}>
          O cuidado é que a ansiedade pede certeza, e o tarô não entrega certezas. Ele mostra imagens e tendências
          que ajudam a pensar. Usado com calma, ajuda a separar o medo do que está realmente acontecendo. Usado no
          impulso, tirando carta atrás de carta até aparecer a resposta que você quer, costuma alimentar ainda mais
          a preocupação.
        </p>
      </div>

      <div id="cartas-da-ansiedade" className={bloco}>
        <h2 className={h2}>As cartas que mostram a mente preocupada</h2>
        <div className="flex flex-col gap-2">
          <h3 className={h3}>Nove de Espadas</h3>
          <p className={p}>
            Alguém sentado na cama no meio da noite, com o rosto entre as mãos. É a carta das preocupações que
            tiram o sono e do medo que cresce no escuro. Repare que as espadas estão ao fundo, sem ferir a
            pessoa: muitas vezes o que machuca é o pensamento sobre o problema, maior que o problema em si. Leia{" "}
            {carta("nove-de-espadas", "o significado do Nove de Espadas")}.
          </p>
        </div>
        <div className="flex flex-col gap-2">
          <h3 className={h3}>Oito de Espadas</h3>
          <p className={p}>
            Uma mulher vendada, cercada de espadas, mas com espaço para sair. A carta fala da sensação de estar
            presa, quando na verdade há mais saídas do que parece. Ela convida a questionar as crenças que
            paralisam. Veja {carta("oito-de-espadas", "o Oito de Espadas")}.
          </p>
        </div>
        <div className="flex flex-col gap-2">
          <h3 className={h3}>A Lua</h3>
          <p className={p}>
            O caminho iluminado só pela lua, com sombras dos dois lados. É a carta da incerteza e da imaginação que
            completa o que não se vê com medos. Ela pede paciência: nem tudo precisa ser decidido enquanto a luz
            ainda está fraca. Confira {carta("a-lua", "o significado de A Lua")}.
          </p>
        </div>
      </div>

      <div id="cartas-da-calma" className={bloco}>
        <h2 className={h2}>As cartas que trazem calma</h2>
        <ul className="flex flex-col gap-4">
          <li className={p}>
            <strong className="text-ink">{carta("quatro-de-espadas", "Quatro de Espadas")}:</strong> um cavaleiro
            descansando. Lembra que pausa também é ação: dormir, desacelerar e recuperar as forças antes de
            resolver qualquer coisa.
          </li>
          <li className={p}>
            <strong className="text-ink">{carta("a-temperanca", "A Temperança")}:</strong> um anjo misturando a
            água entre duas taças, sem pressa. Fala de equilíbrio, de ritmo e de fazer uma coisa de cada vez.
          </li>
          <li className={p}>
            <strong className="text-ink">{carta("a-estrela", "A Estrela")}:</strong> esperança serena, a confiança
            de que as coisas podem melhorar. Uma boa carta para meditar quando o futuro parece só ameaça.
          </li>
        </ul>
      </div>

      <div id="como-perguntar" className={bloco}>
        <h2 className={h2}>Perguntas que acalmam e perguntas que pioram</h2>
        <p className={p}>
          A forma da pergunta muda a leitura. Perguntas fechadas sobre o futuro (&ldquo;vai dar errado?&rdquo;)
          tendem a deixar você esperando um veredito. Perguntas abertas sobre o presente devolvem a atenção para o
          que está ao seu alcance.
        </p>
        <div className="rounded-3xl bg-card border border-line p-6 sm:p-8 flex flex-col gap-4">
          <span className="text-xs font-bold tracking-[0.16em] uppercase text-gold">Troque assim</span>
          <p className={p}>
            Em vez de &ldquo;vou conseguir?&rdquo;, pergunte &ldquo;o que me ajuda a me preparar?&rdquo;.
          </p>
          <p className={p}>
            Em vez de &ldquo;o que vai acontecer comigo?&rdquo;, pergunte &ldquo;o que está nas minhas mãos hoje?&rdquo;.
          </p>
          <p className={p}>
            Em vez de &ldquo;por que isso sempre dá errado?&rdquo;, pergunte &ldquo;o que eu posso fazer diferente
            desta vez?&rdquo;.
          </p>
        </div>
        <p className={p}>
          Uma regra que ajuda muito: uma leitura por assunto. Tire as cartas, anote e só volte ao tema depois de
          alguns dias. Repetir a mesma pergunta no mesmo dia só embaralha a resposta.
        </p>
      </div>

      <div id="tiragem" className={bloco}>
        <h2 className={h2}>Uma tiragem de 3 cartas para dias de ansiedade</h2>
        <p className={p}>
          Antes de embaralhar, respire fundo algumas vezes. Depois tire três cartas, uma para cada posição:
        </p>
        <ol className="flex flex-col gap-4">
          {["O que está me preocupando de verdade.", "O que é real nessa preocupação, e o que é medo.", "O que está nas minhas mãos fazer agora."].map(
            (passo, i) => (
              <li key={i} className="flex items-start gap-4">
                <span className="shrink-0 w-8 h-8 rounded-full bg-violet-soft text-violet text-sm font-bold inline-flex items-center justify-center">
                  {i + 1}
                </span>
                <span className="text-base sm:text-lg leading-relaxed text-ink pt-0.5">{passo}</span>
              </li>
            )
          )}
        </ol>
        <p className={p}>
          A terceira carta é a que mais importa. Transforme a mensagem dela em um passo pequeno e concreto, como
          organizar uma conta, mandar uma mensagem ou simplesmente dormir mais cedo hoje.
        </p>
      </div>

      <div id="escrever" className={bloco}>
        <h2 className={h2}>Escrever ajuda a ver com clareza</h2>
        <p className={p}>
          Anotar as leituras num caderno tira os pensamentos de dentro da cabeça e coloca no papel, onde dá para
          olhar para eles com mais distância. Com o tempo, você percebe padrões: as cartas que se repetem, os
          medos que voltam e quantas preocupações nunca chegaram a acontecer. Esse registro costuma acalmar mais
          do que qualquer resposta isolada.
        </p>
      </div>

      <div id="apoio" className={bloco}>
        <h2 className={h2}>Quando procurar ajuda</h2>
        <p className={p}>
          A ansiedade faz parte da vida, mas às vezes passa do ponto. Se ela está atrapalhando o sono, o trabalho, a
          alimentação ou as relações, ou se vem em crises fortes, procure um psicólogo ou um médico. O tarô pode
          ser um apoio para a reflexão, nunca um substituto para esse cuidado.
        </p>
        <p className={p}>
          Se você estiver em sofrimento e precisar conversar com alguém agora, o CVV (Centro de Valorização da
          Vida) atende de graça, 24 horas, pelo telefone 188.
        </p>
        <p className={p}>
          Se a sua preocupação é uma escolha que precisa ser feita, leia também{" "}
          <Link href="/artigos/tarot-para-decisao-dificil" className={link}>
            como usar o tarô numa decisão difícil
          </Link>
          .
        </p>
      </div>
    </>
  );
}

export const ansiedadeComOFuturo: Artigo = {
  slug: "tarot-e-ansiedade-com-o-futuro",
  categoria: "Tarô e autoconhecimento",
  seoTitulo: "Ansiedade com o futuro: o que o tarô pode fazer por você",
  titulo: "Ansiedade com o futuro: como usar o tarô para acalmar, e não para alimentar o medo",
  descricao:
    "As cartas do tarô que mostram a mente preocupada, as que trazem calma, perguntas que ajudam e uma tiragem de 3 cartas para dias de ansiedade.",
  resumo:
    "Por que tirar carta atrás de carta piora a preocupação, quais arcanos falam de medo e de calma, e como fazer uma leitura que devolve o foco para o que está nas suas mãos.",
  imagem: {
    src: "/images/artigos/tarot-e-ansiedade-com-o-futuro.webp",
    srcJpg: "/images/artigos/tarot-e-ansiedade-com-o-futuro.jpg",
    alt: "Baralho de tarô com o verso vermelho sobre uma mesa de madeira, ao lado de dois cristais de quartzo e uma vela acesa, em luz suave.",
    largura: 1200,
    altura: 630,
  },
  publicado: "2026-12-24",
  atualizado: "2026-12-24",
  minutosLeitura: 6,
  aviso:
    "O tarô é uma ferramenta de reflexão e autoconhecimento. As leituras não substituem orientação médica, psicológica, jurídica ou financeira.",
  palavrasChave: [
    "tarot ansiedade",
    "ansiedade com o futuro",
    "nove de espadas ansiedade",
    "cartas do tarot para ansiedade",
    "tiragem para ansiedade",
  ],
  sumario: [
    { id: "vontade-de-saber", titulo: "A vontade de saber" },
    { id: "cartas-da-ansiedade", titulo: "Cartas da preocupação" },
    { id: "cartas-da-calma", titulo: "Cartas da calma" },
    { id: "como-perguntar", titulo: "Como perguntar" },
    { id: "tiragem", titulo: "Tiragem de 3 cartas" },
    { id: "apoio", titulo: "Quando procurar ajuda" },
    { id: "perguntas", titulo: "Perguntas frequentes" },
  ],
  faq: [
    {
      q: "Qual carta do tarô representa a ansiedade?",
      a: "A mais conhecida é o Nove de Espadas, que mostra alguém acordado à noite, tomado por preocupações. O Oito de Espadas (sensação de estar presa) e A Lua (incerteza e medo do desconhecido) também falam desse estado.",
    },
    {
      q: "Tirar tarô quando estou ansioso é uma boa ideia?",
      a: "Pode ser, se a leitura for calma e com perguntas abertas sobre o presente. Repetir a mesma pergunta várias vezes no mesmo dia costuma aumentar a ansiedade. Uma leitura por assunto, anotada, funciona melhor.",
    },
    {
      q: "Quais cartas do tarô trazem calma?",
      a: "O Quatro de Espadas (descanso), A Temperança (equilíbrio e paciência) e A Estrela (esperança) são as mais associadas à calma e à recuperação.",
    },
    {
      q: "O tarô substitui terapia para ansiedade?",
      a: "Não. O tarô é uma ferramenta de reflexão. Se a ansiedade atrapalha o sono, o trabalho ou as relações, procure um psicólogo ou um médico.",
    },
  ],
  produto: {
    id: "caderno-de-tiragens",
    eyebrow: "Para registrar suas leituras",
    titulo: "Um caderno para as suas tiragens",
    texto:
      "O Caderno de Tiragens tem fichas para a carta do dia e para tiragens de 3 cartas, com espaço para a pergunta, a síntese e uma revisão depois.",
    botao: "Conhecer o caderno",
  },
  orderBump: {
    id: "caderno-de-tiragens",
    eyebrow: "Para tirar a preocupação da cabeça",
    texto:
      "Fichas prontas para anotar a carta do dia e tiragens de 3 cartas, com campos para pergunta, cartas, síntese e revisão posterior. Ajuda a ver o que se repete e a não tirar cartas no impulso.",
  },
  Corpo,
};
