import Storefront from "@/components/Storefront";
import { ultimosArtigos } from "@/data/artigos";
import { livrosAmazon } from "@/lib/amazonCreators";

// Os livros da Amazon são lidos no servidor e renovados a cada hora
export const revalidate = 3600;

export default async function HomePage() {
  const livros = await livrosAmazon();
  return <Storefront artigos={ultimosArtigos(3)} artigosEs={ultimosArtigos(3, "es")} livros={livros} />;
}
