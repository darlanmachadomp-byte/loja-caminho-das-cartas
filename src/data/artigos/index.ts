import type { Artigo } from "./types";
import { numerologia2027 } from "./numerologia-2027";

export type { Artigo } from "./types";

export const ARTIGOS_BASE = "/artigos";

// Mais novos primeiro
export const ARTIGOS: Artigo[] = [numerologia2027];

export const urlArtigo = (a: Artigo) => `${ARTIGOS_BASE}/${a.slug}`;

export const findArtigo = (slug: string) => ARTIGOS.find((a) => a.slug === slug);
