import type { Metadata } from "next";
import { notFound } from "next/navigation";
import ArtigoPagina from "@/components/artigos/ArtigoPagina";
import { SITE_URL } from "@/data/arcanos";
import { ARTIGOS, findArtigo, urlArtigo } from "@/data/artigos";

export const dynamicParams = false;

export function generateStaticParams() {
  return ARTIGOS.map((a) => ({ slug: a.slug }));
}

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const a = findArtigo(slug);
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
      locale: "pt_BR",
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
  const a = findArtigo(slug);
  if (!a) notFound();
  return <ArtigoPagina artigo={a} />;
}
