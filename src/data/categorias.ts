import type { EbookItem } from "@/data/catalog";

/**
 * v48: as cinco categorias da loja, na ordem e com as cores do Figma (Frame 20).
 * Imagens em /public/images/categorias, recortadas do próprio frame (650x280, 2x).
 */
export interface CategoriaVisual {
  id: EbookItem["categoria"];
  imagem: string;
  seloFundo: string;
  seloTexto: string;
}

export const CATEGORIAS: CategoriaVisual[] = [
  { id: "Tarot", imagem: "/images/categorias/tarot.webp", seloFundo: "#1E376D", seloTexto: "#FFFFFF" },
  { id: "Astrologia", imagem: "/images/categorias/astrologia.webp", seloFundo: "#FFFFFF", seloTexto: "#1E376D" },
  { id: "Quiromancia", imagem: "/images/categorias/quiromancia.webp", seloFundo: "#005345", seloTexto: "#FFFFFF" },
  { id: "Numerologia", imagem: "/images/categorias/numerologia.webp", seloFundo: "#8755DB", seloTexto: "#FFFFFF" },
  { id: "Espiritualidade", imagem: "/images/categorias/espiritualidade.webp", seloFundo: "#A270AC", seloTexto: "#FFFFFF" },
];

export function ordemCategoria(cat: string): number {
  const i = CATEGORIAS.findIndex((c) => c.id === cat);
  return i === -1 ? CATEGORIAS.length : i;
}
