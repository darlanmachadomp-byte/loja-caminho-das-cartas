import { notFound } from "next/navigation";
import ArcanoPagina from "@/components/arcanos/ArcanoPagina";
import { TODOS_ARCANOS, findArcano, slugDe } from "@/data/arcanos";
import { metaCarta } from "@/lib/arcanosSeo";

export const dynamicParams = false;

export function generateStaticParams() {
  return TODOS_ARCANOS.map((m) => ({ slug: slugDe(m, "es") }));
}

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props) {
  const { slug } = await params;
  const m = findArcano("es", slug);
  return m ? metaCarta("es", m) : {};
}

export default async function Page({ params }: Props) {
  const { slug } = await params;
  const m = findArcano("es", slug);
  if (!m) notFound();
  return <ArcanoPagina lang="es" meta={m} />;
}
