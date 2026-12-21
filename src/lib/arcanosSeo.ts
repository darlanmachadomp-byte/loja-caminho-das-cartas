import type { Metadata } from "next";
import {
  ARCANOS_BASE,
  ARCANOS_UI,
  SITE_URL,
  aliasesDe,
  getTexto,
  menoresUrl,
  nomeDe,
  urlDe,
  type ArcanoLang,
  type ArcanoMeta,
} from "@/data/arcanos";

import { imagemArcano } from "@/lib/arcanosImagem";

const LOCALE = { pt: "pt_BR", es: "es_ES" } as const;

// Metadados da página índice (com as versões em português e espanhol ligadas).
export function metaIndex(lang: ArcanoLang): Metadata {
  const ui = ARCANOS_UI[lang];
  const url = `${SITE_URL}${ARCANOS_BASE[lang]}`;
  return {
    title: { absolute: ui.indexSeoTitulo },
    description: ui.indexDescricao,
    alternates: {
      canonical: url,
      languages: {
        "pt-BR": `${SITE_URL}${ARCANOS_BASE.pt}`,
        es: `${SITE_URL}${ARCANOS_BASE.es}`,
        "x-default": `${SITE_URL}${ARCANOS_BASE.pt}`,
      },
    },
    openGraph: {
      type: "website",
      url,
      title: ui.indexSeoTitulo,
      description: ui.indexDescricao,
      siteName: "O Caminho das Cartas",
      locale: LOCALE[lang],
    },
  };
}

// Metadados da página dos Arcanos Menores.
export function metaMenores(lang: ArcanoLang): Metadata {
  const ui = ARCANOS_UI[lang].menores;
  const url = `${SITE_URL}${menoresUrl(lang)}`;
  return {
    title: { absolute: ui.indexSeoTitulo },
    description: ui.indexDescricao,
    alternates: {
      canonical: url,
      languages: {
        "pt-BR": `${SITE_URL}${menoresUrl("pt")}`,
        es: `${SITE_URL}${menoresUrl("es")}`,
        "x-default": `${SITE_URL}${menoresUrl("pt")}`,
      },
    },
    openGraph: {
      type: "website",
      url,
      title: ui.indexSeoTitulo,
      description: ui.indexDescricao,
      siteName: "O Caminho das Cartas",
      locale: LOCALE[lang],
    },
  };
}

// Metadados da página de uma carta.
export function metaCarta(lang: ArcanoLang, m: ArcanoMeta): Metadata {
  const ui = ARCANOS_UI[lang];
  const tx = getTexto(lang, m.n);
  const titulo =
    m.tipo === "menor"
      ? ui.menores.tituloSeo(nomeDe(m, lang), aliasesDe(m, lang))
      : ui.tituloSeo(nomeDe(m, lang), m.romano);
  const url = `${SITE_URL}${urlDe(m, lang)}`;
  const img = imagemArcano(m);
  return {
    title: { absolute: titulo },
    description: tx.resumo,
    alternates: {
      canonical: url,
      languages: {
        "pt-BR": `${SITE_URL}${urlDe(m, "pt")}`,
        es: `${SITE_URL}${urlDe(m, "es")}`,
        "x-default": `${SITE_URL}${urlDe(m, "pt")}`,
      },
    },
    openGraph: {
      type: "article",
      url,
      title: titulo,
      description: tx.resumo,
      siteName: "O Caminho das Cartas",
      locale: LOCALE[lang],
      ...(img ? { images: [{ url: `${SITE_URL}${img}`, alt: ui.altCarta(nomeDe(m, lang)) }] } : {}),
    },
  };
}
