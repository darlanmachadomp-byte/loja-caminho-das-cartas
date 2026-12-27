import Link from "next/link";
import { bloco, h2, h3, link, p } from "@/components/artigos/estilos";
import type { Artigo } from "./types";

const POSTURAS_CORTE: { titulo: string; resumo: string; frase: string }[] = [
  {
    titulo: "Pajens (Valetes) — O início e a curiosidade",
    resumo:
      "Mostram aprendizado, notícias chegando, vontade de experimentar algo novo ou uma postura ainda em desenvolvimento.",
    frase: "Pergunte: onde estou começando do zero ou preciso ouvir sem pressa?",
  },
  {
    titulo: "Cavaleiros — O movimento e a entrega",
    resumo:
      "Trazem ação rápida, busca ativa, deslocamento ou intensidade. Cada naipe acelera do seu jeito — uns com foco, outros com pressa.",
    frase: "Pergunte: o que está avançando rápido demais ou esperando iniciativa prática?",
  },
  {
    titulo: "Rainhas — O domínio interno e o cuidado",
    resumo:
      "Representam maturidade emocional, percepção profunda e domínio do elemento de dentro para fora, nutrindo e sustentando o ambiente.",
    frase: "Pergunte: como acolher, nutrir ou usar minha intuição nesta situação?",
  },
  {
    titulo: "Reis — A estrutura e a decisão",
    resumo:
      "Indicam autoridade madura, responsabilidade, visão estratégica e capacidade de sustentar escolhas no mundo externo.",
    frase: "Pergunte: qual decisão firme ou limite claro precisa ser assumido agora?",
  },
];

const NAIPES_CORTE: {
  naipe: string;
  elemento: string;
  cartas: { nome: string; slug: string }[];
  foco: string;
}[] = [
  {
    naipe: "Paus",
    elemento: "Fogo • Iniciativa e energia",
    foco: "Falam de desejo, coragem, projetos criativos e movimento.",
    cartas: [
      { nome: "Pajem de Paus", slug: "pajem-de-paus" },
      { nome: "Cavaleiro de Paus", slug: "cavaleiro-de-paus" },
      { nome: "Rainha de Paus", slug: "rainha-de-paus" },
      { nome: "Rei de Paus", slug: "rei-de-paus" },
    ],
  },
  {
    naipe: "Copas",
    elemento: "Água • Emoção e vínculo",
    foco: "Falam de sentimentos, empatia, romance, escuta e vida interior.",
    cartas: [
      { nome: "Pajem de Copas", slug: "pajem-de-copas" },
      { nome: "Cavaleiro de Copas", slug: "cavaleiro-de-copas" },
      { nome: "Rainha de Copas", slug: "rainha-de-copas" },
      { nome: "Rei de Copas", slug: "rei-de-copas" },
    ],
  },
  {
    naipe: "Espadas",
    elemento: "Ar • Mente e clareza",
    foco: "Falam de comunicação direta, lógica, limites e decisões objetivas.",
    cartas: [
      { nome: "Pajem de Espadas", slug: "pajem-de-espadas" },
      { nome: "Cavaleiro de Espadas", slug: "cavaleiro-de-espadas" },
      { nome: "Rainha de Espadas", slug: "rainha-de-espadas" },
      { nome: "Rei de Espadas", slug: "rei-de-espadas" },
    ],
  },
  {
    naipe: "Ouros",
    elemento: "Terra • Prática e dinheiro",
    foco: "Falam de rotina, trabalho concreto, finanças, saúde e constância.",
    cartas: [
      { nome: "Pajem de Ouros", slug: "pajem-de-ouros" },
      { nome: "Cavaleiro de Ouros", slug: "cavaleiro-de-ouros" },
      { nome: "Rainha de Ouros", slug: "rainha-de-ouros" },
      { nome: "Rei de Ouros", slug: "rei-de-ouros" },
    ],
  },
];

function Corpo() {
  return (
    <>
      <div id="por-que-travam" className={bloco}>
        <h2 className={h2}>Por que as 16 Cartas da Corte costumam travar a leitura</h2>
        <p className={p}>
          Muita gente aprende bem os Arcanos Maiores e os números de Ás a 10, mas trava quando vira um{" "}
          <strong className="text-ink">Pajem, Cavaleiro, Rainha ou Rei</strong>. A dúvida quase sempre é a
          mesma: <em>"essa carta está falando de uma pessoa específica, de mim ou de uma situação?"</em>
        </p>
        <p className={p}>
          O segredo para parar de decorar 16 textos diferentes é usar uma fórmula simples:{" "}
          <strong className="text-ink">Postura (quem/como age) + Elemento do Naipe (sobre o quê)</strong>.
          Quando você junta as duas partes, o significado aparece na hora.
        </p>
      </div>

      <div id="as-4-posturas" className={bloco}>
        <h2 className={h2}>Passo 1: entenda as 4 posturas da Corte</h2>
        <ul className="grid sm:grid-cols-2 gap-4">
          {POSTURAS_CORTE.map((item) => (
            <li
              key={item.titulo}
              className="rounded-2xl border border-ink/10 bg-white/80 p-5 flex flex-col gap-2"
            >
              <h3 className={h3}>{item.titulo}</h3>
              <p className="text-base leading-relaxed text-ink/80">{item.resumo}</p>
              <p className="text-sm font-semibold text-gold">{item.frase}</p>
            </li>
          ))}
        </ul>
      </div>

      <div id="cruzando-com-naipes" className={bloco}>
        <h2 className={h2}>Passo 2: junte a postura ao naipe (todas as 16 cartas)</h2>
        <p className={p}>
          Agora cruze o papel (Pajem, Cavaleiro, Rainha ou Rei) com o assunto do naipe. Veja exemplos diretos:
          a{" "}
          <Link href="/significado-das-cartas/rainha-de-ouros" className={link}>
            Rainha de Ouros
          </Link>{" "}
          une cuidado e segurança prática (finanças, casa, conforto); a{" "}
          <Link href="/significado-das-cartas/rainha-de-paus" className={link}>
            Rainha de Paus
          </Link>{" "}
          mostra magnetismo, autonomia e entusiasmo; já o{" "}
          <Link href="/significado-das-cartas/cavaleiro-de-espadas" className={link}>
            Cavaleiro de Espadas
          </Link>{" "}
          fala de raciocínio veloz, conversa direta e urgência mental.
        </p>
        <div className="grid sm:grid-cols-2 gap-4">
          {NAIPES_CORTE.map((n) => (
            <div
              key={n.naipe}
              className="rounded-2xl border border-ink/10 bg-white/80 p-5 flex flex-col gap-2.5"
            >
              <span className="text-xs font-bold uppercase tracking-widest text-gold">{n.elemento}</span>
              <h3 className={h3}>Corte de {n.naipe}</h3>
              <p className="text-sm leading-relaxed text-ink/80">{n.foco}</p>
              <ul className="flex flex-wrap gap-x-4 gap-y-1.5 pt-1">
                {n.cartas.map((c) => (
                  <li key={c.slug} className="text-sm">
                    <Link href={`/significado-das-cartas/${c.slug}`} className={link}>
                      {c.nome}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>

      <div id="pessoa-ou-conselho" className={bloco}>
        <h2 className={h2}>Pessoa real, postura sua ou energia da situação?</h2>
        <p className={p}>
          Na prática da mesa, três sinais rápidos resolvem essa dúvida sem chute:
        </p>
        <ul className="flex flex-col gap-4">
          {[
            [
              "Olhe a pergunta feita.",
              "Se você perguntou sobre o comportamento de alguém, a carta costuma descrever a postura daquela pessoa agora. Se perguntou 'o que devo fazer?', ela é um conselho direto para você.",
            ],
            [
              "Observe a posição na tiragem.",
              "Na posição de 'obstáculo' ou 'conselho', a Corte quase sempre indica uma atitude que precisa ser adotada ou ajustada, não necessariamente terceiros.",
            ],
            [
              "Veja as cartas vizinhas.",
              "Cercada de cartas de diálogo ou encontro (como Dois ou Três de Copas), ganha força a presença de alguém específico na cena.",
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
          Quer revisar todas as 56 cartas dos naipes? Acesse o nosso guia completo de{" "}
          <Link href="/significado-das-cartas/arcanos-menores" className={link}>
            Arcanos Menores
          </Link>{" "}
          ou veja também o artigo sobre{" "}
          <Link href="/artigos/tarot-para-decisao-dificil" className={link}>
            Tarot para tomar decisão difícil
          </Link>
          .
        </p>
      </div>
    </>
  );
}

export const cartasDaCorteTarot: Artigo = {
  slug: "cartas-da-corte-tarot-como-ler",
  categoria: "Tarô",
  seoTitulo: "Cartas da Corte no Tarot: como ler Pajens, Cavaleiros, Rainhas e Reis",
  titulo: "Cartas da Corte no Tarot: como ler Pajens, Cavaleiros, Rainhas e Reis sem travar",
  descricao:
    "Aprenda a fórmula simples para ler todas as 16 Cartas da Corte no Tarot (Rainha de Ouros, Rainha de Paus, Cavaleiro de Espadas e mais) sem decorar textos.",
  resumo:
    "Pare de travar quando sair um Pajem, Cavaleiro, Rainha ou Rei: veja a regra de Postura + Naipe e os links para todas as 16 cartas.",
  imagem: {
    src: "/images/artigos/cartas-da-corte-tarot-como-ler.webp",
    srcJpg: "/images/artigos/cartas-da-corte-tarot-como-ler.jpg",
    alt: "Arte do Caminho das Cartas para Cartas da Corte no Tarot: quatro cartas douradas representando Pajem, Cavaleiro, Rainha e Rei dentro de órbitas celestes.",
    largura: 1200,
    altura: 630,
  },
  publicado: "2026-12-27",
  atualizado: "2026-12-27",
  minutosLeitura: 6,
  aviso:
    "O tarô é uma ferramenta de reflexão e autoconhecimento. As leituras não substituem orientação médica, psicológica, jurídica ou financeira.",
  palavrasChave: [
    "cartas da corte tarot",
    "rainha de ouros",
    "rainha de paus",
    "cavaleiro de espadas tarot",
    "como ler pajem cavaleiro rainha rei tarot",
  ],
  sumario: [
    { id: "por-que-travam", titulo: "Por que a Corte trava" },
    { id: "as-4-posturas", titulo: "As 4 posturas" },
    { id: "cruzando-com-naipes", titulo: "As 16 cartas por naipe" },
    { id: "pessoa-ou-conselho", titulo: "Pessoa ou conselho?" },
    { id: "perguntas", titulo: "Perguntas frequentes" },
  ],
  faq: [
    {
      q: "As Cartas da Corte sempre representam pessoas no Tarot?",
      a: "Não. Elas podem mostrar uma pessoa envolvida na situação, um traço de comportamento seu naquele momento ou o conselho de qual postura adotar.",
    },
    {
      q: "Qual a diferença entre Rainha de Paus e Rainha de Ouros?",
      a: "A Rainha de Paus (Fogo) expressa confiança, magnetismo, criatividade e iniciativa; a Rainha de Ouros (Terra) expressa cuidado prático, estabilidade material, conforto e constância.",
    },
    {
      q: "Como ler o Cavaleiro de Espadas em uma tiragem?",
      a: "O Cavaleiro de Espadas une movimento rápido com o elemento Ar: indica clareza mental, conversa franca, decisões rápidas ou necessidade de frear a impulsividade antes de falar.",
    },
    {
      q: "Preciso decorar o gênero das figuras da Corte?",
      a: "Não. Reis e Rainhas falam de papéis e formas de maturidade (comando externo x domínio interno), independentemente do gênero de quem consulta.",
    },
  ],
  produto: {
    id: "78-arcanos-tarot",
    eyebrow: "Todas as 78 cartas na prática",
    titulo: "Domine os Arcanos Maiores, Menores e toda a Corte",
    texto:
      "Decifrando os 78 Arcanos na Prática traz fichas diretas de todas as 16 Cartas da Corte com palavras-chave, luz e sombra e leitura prática para amor, trabalho, dinheiro e conselho.",
    botao: "Conhecer o e-book",
  },
  orderBump: {
    id: "100-tiragens-tarot",
    eyebrow: "Esquemas prontos para a mesa",
    texto:
      "Cem tiragens organizadas por tema (Amor, Trabalho, Decisões e Autoconhecimento) com perguntas exatas para nunca travar na interpretação.",
  },
  Corpo,
};
