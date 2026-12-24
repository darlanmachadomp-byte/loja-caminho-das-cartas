import type { MetadataRoute } from "next";
import { ALL_PRODUCTS } from "@/data/catalog";
import { ARCANOS_BASE, TODOS_ARCANOS, menoresUrl, urlDe } from "@/data/arcanos";
import { ARTIGOS, ARTIGOS_BASE, urlArtigo } from "@/data/artigos";

const BASE_URL = (
  process.env.NEXT_PUBLIC_SITE_URL || "https://www.ocaminhodascartas.com.br"
).replace(/\/$/, "");

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();

  const productUrls: MetadataRoute.Sitemap = ALL_PRODUCTS.map((book) => ({
    url: `${BASE_URL}/produto/${book.id}`,
    lastModified: now,
    changeFrequency: "weekly",
    priority: 0.9,
  }));

  // Seção "significado das cartas": páginas em português e espanhol, ligadas entre si.
  const altIndex = {
    languages: {
      "pt-BR": `${BASE_URL}${ARCANOS_BASE.pt}`,
      es: `${BASE_URL}${ARCANOS_BASE.es}`,
    },
  };
  const arcanosUrls: MetadataRoute.Sitemap = [
    ...(["pt", "es"] as const).map((lang) => ({
      url: `${BASE_URL}${ARCANOS_BASE[lang]}`,
      lastModified: now,
      changeFrequency: "monthly" as const,
      priority: 0.8,
      alternates: altIndex,
    })),
    ...(["pt", "es"] as const).map((lang) => ({
      url: `${BASE_URL}${menoresUrl(lang)}`,
      lastModified: now,
      changeFrequency: "monthly" as const,
      priority: 0.8,
      alternates: { languages: { "pt-BR": `${BASE_URL}${menoresUrl("pt")}`, es: `${BASE_URL}${menoresUrl("es")}` } },
    })),
    ...TODOS_ARCANOS.flatMap((m) =>
      (["pt", "es"] as const).map((lang) => ({
        url: `${BASE_URL}${urlDe(m, lang)}`,
        lastModified: now,
        changeFrequency: "monthly" as const,
        priority: 0.7,
        alternates: {
          languages: {
            "pt-BR": `${BASE_URL}${urlDe(m, "pt")}`,
            es: `${BASE_URL}${urlDe(m, "es")}`,
          },
        },
      }))
    ),
  ];

  return [
    {
      url: `${BASE_URL}/`,
      lastModified: now,
      changeFrequency: "weekly",
      priority: 1.0,
    },
    ...productUrls,
    ...arcanosUrls,
    // Artigos (blog): por enquanto só em português
    {
      url: `${BASE_URL}${ARTIGOS_BASE}`,
      lastModified: now,
      changeFrequency: "weekly" as const,
      priority: 0.7,
    },
    ...ARTIGOS.map((a) => ({
      url: `${BASE_URL}${urlArtigo(a)}`,
      lastModified: new Date(`${a.atualizado}T12:00:00Z`),
      changeFrequency: "monthly" as const,
      priority: 0.8,
      images: [`${BASE_URL}${a.imagem.srcJpg}`],
    })),
    {
      url: `${BASE_URL}/privacidade`,
      lastModified: now,
      changeFrequency: "monthly",
      priority: 0.4,
    },
    {
      url: `${BASE_URL}/termos`,
      lastModified: now,
      changeFrequency: "monthly",
      priority: 0.4,
    },
    {
      url: `${BASE_URL}/atendimento`,
      lastModified: now,
      changeFrequency: "monthly",
      priority: 0.4,
    },
  ];
}
