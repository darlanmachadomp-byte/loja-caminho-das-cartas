import fs from "fs";
import path from "path";
import type { ArcanoMeta } from "@/data/arcanos";

// Imagem da carta, se ela existir em public/images/arcanos/ com o nome em português
// (ex.: o-louco.webp). Sem o arquivo, a página mostra a carta desenhada só com CSS.
const EXTENSOES = ["webp", "jpg", "jpeg", "png"];

export function imagemArcano(m: ArcanoMeta, mini = false): string | null {
  // "mini" = versão pequena para a grade com as 22 cartas (ex.: o-louco-mini.webp)
  if (mini) {
    const pequena = imagemArquivo(`${m.slugPt}-mini`);
    if (pequena) return pequena;
  }
  return imagemArquivo(m.slugPt);
}

function imagemArquivo(nome: string): string | null {
  for (const ext of EXTENSOES) {
    const arquivo = `${nome}.${ext}`;
    if (fs.existsSync(path.join(process.cwd(), "public", "images", "arcanos", arquivo))) {
      return `/images/arcanos/${arquivo}`;
    }
  }
  return null;
}
