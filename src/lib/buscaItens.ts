// Lista leve para os campos de busca (cabeçalho e páginas de Arcanos):
// e-books, combo e as 78 cartas, no idioma da página.
// Usa só nomes e endereços (meta.ts), sem os textos das cartas, para não pesar o site.
import { getCatalogByLang, getComboByLang } from "@/data/catalog";
import { ARCANOS_META } from "@/data/arcanos/meta";
import { MENORES_META } from "@/data/arcanos/menores/meta";

export type ItemBusca = { nome: string; url: string; grupo: string; extra?: string };
type Lang = "pt" | "es";

const BASE = { pt: "/significado-das-cartas", es: "/significado-de-las-cartas" };
const GRUPO = {
  pt: { ebook: "E-book", maior: "Arcano Maior", naipe: { paus: "Paus", copas: "Copas", espadas: "Espadas", ouros: "Ouros" } },
  es: { ebook: "E-book", maior: "Arcano Mayor", naipe: { paus: "Bastos", copas: "Copas", espadas: "Espadas", ouros: "Oros" } },
};

export function itensCartas(lang: Lang): ItemBusca[] {
  const g = GRUPO[lang];
  return [...ARCANOS_META, ...MENORES_META].map((m) => ({
    nome: lang === "es" ? m.nomeEs : m.nomePt,
    url: `${BASE[lang]}/${lang === "es" ? m.slugEs : m.slugPt}`,
    grupo: m.tipo === "menor" && m.naipe ? g.naipe[m.naipe] : g.maior,
  }));
}

export function itensLoja(lang: Lang): ItemBusca[] {
  const produtos = [...getCatalogByLang(lang), getComboByLang(lang)].map((p) => ({
    nome: p.titulo,
    url: `/produto/${p.id}`,
    grupo: p.id === getComboByLang(lang).id ? "Combo" : GRUPO[lang].ebook,
    extra: p.subtitulo,
  }));
  return [...produtos, ...itensCartas(lang)];
}
