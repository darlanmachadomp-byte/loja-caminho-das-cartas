import ArcanosMenoresIndex from "@/components/arcanos/ArcanosMenoresIndex";
import { metaMenores } from "@/lib/arcanosSeo";

export const metadata = metaMenores("es");

export default function Page() {
  return <ArcanosMenoresIndex lang="es" />;
}
