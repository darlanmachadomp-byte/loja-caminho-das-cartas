import Storefront from "@/components/Storefront";
import { ultimosArtigos } from "@/data/artigos";

export default function HomePage() {
  return <Storefront artigos={ultimosArtigos(3)} />;
}
