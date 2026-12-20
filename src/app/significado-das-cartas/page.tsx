import ArcanosIndex from "@/components/arcanos/ArcanosIndex";
import { metaIndex } from "@/lib/arcanosSeo";

export const metadata = metaIndex("pt");

export default function Page() {
  return <ArcanosIndex lang="pt" />;
}
