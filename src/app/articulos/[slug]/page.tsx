import type { Metadata } from "next";
import { notFound } from "next/navigation";
import ArtigoPagina from "@/components/artigos/ArtigoPagina";
import { SITE_URL } from "@/data/arcanos";
import { ARTIGOS_ES, findArtigoEs, urlArtigo } from "@/data/artigos";

// Artigos em espanhol. São textos próprios, sem versão em português, por isso não têm hreflang.
export const dynamicParams = false;

export function generateStaticParams() {
  return ARTIGOS_ES.map((a) => ({ slug: a.slug }));
}

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const a = findArtigoEs(slug);
  if (!a) return {};
  const url = `${SITE_URL}${urlArtigo(a)}`;
  const imagem = { url: `${SITE_URL}${a.imagem.srcJpg}`, width: a.imagem.largura, height: a.imagem.altura, alt: a.imagem.alt };
  return {
    title: { absolute: a.seoTitulo },
    description: a.descricao,
    keywords: a.palavrasChave,
    alternates: { canonical: url },
    openGraph: {
      type: "article",
      url,
      title: a.titulo,
      description: a.descricao,
      siteName: "O Caminho das Cartas",
      locale: "es_ES",
      publishedTime: a.publicado,
      modifiedTime: a.atualizado,
      images: [imagem],
    },
    twitter: {
      card: "summary_large_image",
      title: a.titulo,
      description: a.descricao,
      images: [imagem],
    },
  };
}

export default async function Page({ params }: Props) {
  const { slug } = await params;
  const a = findArtigoEs(slug);
  if (!a) notFound();
  return <ArtigoPagina artigo={a} />;
}
