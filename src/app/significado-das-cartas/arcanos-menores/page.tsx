import ArcanosMenoresIndex from "@/components/arcanos/ArcanosMenoresIndex";
import { metaMenores } from "@/lib/arcanosSeo";

export const metadata = metaMenores("pt");

export default function Page() {
  return <ArcanosMenoresIndex lang="pt" />;
}
