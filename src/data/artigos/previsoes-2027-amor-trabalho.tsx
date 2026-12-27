import Link from "next/link";
import { bloco, h2, h3, link, p } from "@/components/artigos/estilos";
import type { Artigo } from "./types";

function Corpo() {
  return (
    <>
      <div id="clima-geral" className={bloco}>
        <h2 className={h2}>A energia de 2027 na prática: Ano XI e Ano Universal 11/2</h2>
        <p className={p}>
          Quando olhamos para 2027 pelo Tarot e pela Numerologia, dois sinais conversam entre si: a soma 2 +
          0 + 2 + 7 dá <strong className="text-ink">11</strong>, ligando o ano ao{" "}
          <Link href="/artigos/arcano-regente-2027" className={link}>
            Arcano XI (A Força no Marselha / A Justiça no Rider-Waite)
          </Link>{" "}
          e ao{" "}
          <Link href="/artigos/numerologia-2027-ano-universal-11" className={link}>
            Ano Universal 11/2
          </Link>
          .
        </p>
        <p className={p}>
          Na vida real, isso aponta para um ano que recompensa <strong className="text-ink">clareza, acordos honestos e constância emocional</strong>.
          Promessas vazias e decisões no impulso tendem a cobrar preço rápido; escolhas alinhadas com o que
          você realmente sustenta no dia a dia ganham força.
        </p>
      </div>

      <div id="amor-2027" className={bloco}>
        <h2 className={h2}>Tarot para o Amor em 2027: solteiros e relacionamentos</h2>
        <p className={p}>
          Com a influência do 2 por trás do 11 e do equilíbrio de{" "}
          <Link href="/significado-das-cartas/a-justica" className={link}>
            A Justiça
          </Link>
          , 2027 coloca um holofote sobre <strong className="text-ink">reciprocidade</strong>:
        </p>
        <ul className="flex flex-col gap-4">
          {[
            [
              "Para quem está solteiro(a):",
              "o ano favorece conexões mais maduras e conversas francas desde o início. Menos joguinhos e mais clareza sobre o que cada pessoa busca.",
            ],
            [
              "Para quem já está em um relacionamento:",
              "hora de revisar combinados da rotina, dividir responsabilidades com justiça e cuidar da escuta antes de discussões acumularem.",
            ],
            [
              "Para quem está saindo de um término:",
              "a energia de A Força ajuda a recuperar o próprio eixo emocional sem pressa de preencher espaço.",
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

      <div id="trabalho-dinheiro" className={bloco}>
        <h2 className={h2}>Trabalho, carreira e dinheiro em 2027</h2>
        <p className={p}>
          No trabalho, a combinação entre{" "}
          <Link href="/significado-das-cartas/a-forca" className={link}>
            A Força
          </Link>{" "}
          (disciplina sem brutalidade) e o 2 da cooperação favorece <strong className="text-ink">parcerias, contratos bem escritos e construção de longo prazo</strong>.
        </p>
        <p className={p}>
          Se você pensa em transição de carreira, empreender ou organizar finanças, 2027 pede planejamento
          escrito: revisar números, formalizar acordos com sócios ou clientes e evitar metas financeiras
          baseadas apenas em empolgação de janeiro. Para decisões profissionais, vale conferir também{" "}
          <Link href="/artigos/tarot-mudanca-de-emprego" className={link}>
            Tarot e mudança de emprego
          </Link>
          .
        </p>
      </div>

      <div id="tiragem-4-areas" className={bloco}>
        <h2 className={h2}>Tiragem rápida: seu 2027 em 4 cartas</h2>
        <p className={p}>
          Para traduzir essa previsão coletiva para a sua realidade, tire 4 cartas do seu baralho com as
          perguntas abaixo:
        </p>
        <ul className="grid sm:grid-cols-2 gap-4">
          {[
            ["1 • Amor e relações", "O que traz equilíbrio e verdade para a minha vida afetiva em 2027?"],
            ["2 • Trabalho e dinheiro", "Onde minha energia profissional rende mais resultado este ano?"],
            ["3 • Saúde e rotina", "Qual hábito sustenta minha mente e meu corpo com constância?"],
            ["4 • Conselho do ano", "Qual atitude evita desgastes e alinha minhas escolhas em 2027?"],
          ].map(([titulo, pergunta]) => (
            <li
              key={titulo}
              className="rounded-2xl border border-ink/10 bg-white/80 p-5 flex flex-col gap-1.5"
            >
              <h3 className={h3}>{titulo}</h3>
              <p className="text-base leading-relaxed text-ink/80">{pergunta}</p>
            </li>
          ))}
        </ul>
        <p className={p}>
          Quer calcular também a sua carta individual pela data de nascimento? Leia:{" "}
          <Link href="/artigos/carta-pessoal-2027-como-calcular" className={link}>
            Carta Pessoal de 2027: como calcular a sua
          </Link>
          .
        </p>
      </div>
    </>
  );
}

export const previsoes2027AmorTrabalho: Artigo = {
  slug: "previsoes-2027-amor-trabalho-tarot",
  categoria: "Tarô",
  seoTitulo: "Previsões Tarot 2027: Amor, Trabalho e Dinheiro no Ano XI",
  titulo: "Previsões do Tarot para 2027: Amor, Trabalho e Dinheiro no Ano XI",
  descricao:
    "Veja o que o Tarot e o Ano Universal 11/2 indicam para amor, relacionamentos, trabalho e dinheiro em 2027, mais uma tiragem prática de 4 cartas para o seu ano.",
  resumo:
    "Como a energia de A Força, A Justiça e do número 11/2 influencia relacionamentos, carreira e dinheiro em 2027 — com tiragem pronta de 4 cartas.",
  imagem: {
    src: "/images/artigos/previsoes-2027-amor-trabalho-tarot.webp",
    srcJpg: "/images/artigos/previsoes-2027-amor-trabalho-tarot.jpg",
    alt: "Arte do Caminho das Cartas para Previsões 2027 Amor e Trabalho: três emblemas dourados em cartas de pergaminho (coração, pentáculo e balança com sol) dentro de órbitas celestes.",
    largura: 1200,
    altura: 630,
  },
  publicado: "2026-12-27",
  atualizado: "2026-12-27",
  minutosLeitura: 6,
  aviso:
    "O tarô é uma ferramenta de reflexão e autoconhecimento. As leituras não substituem orientação médica, psicológica, jurídica ou financeira.",
  palavrasChave: [
    "previsões tarot 2027",
    "tarot amor 2027",
    "tarot trabalho dinheiro 2027",
    "ano 11 amor e trabalho",
    "o que esperar de 2027 tarot",
  ],
  sumario: [
    { id: "clima-geral", titulo: "O clima do Ano XI e 11/2" },
    { id: "amor-2027", titulo: "Amor e relacionamentos" },
    { id: "trabalho-dinheiro", titulo: "Trabalho e dinheiro" },
    { id: "tiragem-4-areas", titulo: "Tiragem de 4 cartas" },
    { id: "perguntas", titulo: "Perguntas frequentes" },
  ],
  faq: [
    {
      q: "Como será 2027 no amor segundo o Tarot?",
      a: "Sob a regência do Arcano XI (A Força / A Justiça) e do Ano 11/2, 2027 favorece relacionamentos baseados em reciprocidade, acordos honestos e maturidade emocional, reduzindo espaço para relações ambíguas.",
    },
    {
      q: "2027 é um bom ano para mudar de emprego ou empreender?",
      a: "É favorável para movimentos planejados, parcerias claras e acordos bem estruturados. Evite decisões por impulso em janeiro e teste seus planos com base concreta.",
    },
    {
      q: "Como descobrir minha previsão individual para 2027?",
      a: "Além do clima coletivo do Ano XI, calcule sua Carta Pessoal somando dia e mês do nascimento com 11 e faça uma tiragem de 4 áreas (amor, trabalho, rotina e conselho).",
    },
  ],
  produto: {
    id: "tarot-do-amor",
    eyebrow: "Para ler relacionamentos sem ansiedade",
    titulo: "Tiragens prontas para a vida real do coração",
    texto:
      "Tarô do Amor reúne 91 páginas com esquemas práticos para solteiros, novo interesse, relacionamento sério, afastamento e reciprocidade — sem alimentar insegurança.",
    botao: "Conhecer o e-book",
  },
  orderBump: {
    id: "combo-2-ebooks-caderno",
    eyebrow: "Leve o kit completo com 25% OFF",
    texto:
      "100 Tiragens Prontas + Decifrando os 78 Arcanos + Caderno de Tiragens imprimível por R$ 54,90 para acompanhar todo o seu 2027.",
  },
  Corpo,
};
