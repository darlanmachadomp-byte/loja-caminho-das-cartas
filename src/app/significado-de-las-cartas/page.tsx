import ArcanosIndex from "@/components/arcanos/ArcanosIndex";
import { metaIndex } from "@/lib/arcanosSeo";

export const metadata = metaIndex("es");

export default function Page() {
  return <ArcanosIndex lang="es" />;
}
