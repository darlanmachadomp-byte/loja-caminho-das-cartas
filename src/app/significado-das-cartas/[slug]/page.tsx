import { notFound } from "next/navigation";
import ArcanoPagina from "@/components/arcanos/ArcanoPagina";
import { TODOS_ARCANOS, findArcano, slugDe } from "@/data/arcanos";
import { metaCarta } from "@/lib/arcanosSeo";

export const dynamicParams = false;

export function generateStaticParams() {
  return TODOS_ARCANOS.map((m) => ({ slug: slugDe(m, "pt") }));
}

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props) {
  const { slug } = await params;
  const m = findArcano("pt", slug);
  return m ? metaCarta("pt", m) : {};
}

export default async function Page({ params }: Props) {
  const { slug } = await params;
  const m = findArcano("pt", slug);
  if (!m) notFound();
  return <ArcanoPagina lang="pt" meta={m} />;
}
