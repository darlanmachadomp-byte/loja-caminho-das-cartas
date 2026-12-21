/**
 * v51: amostra de 10% de cada e-book (primeiras páginas do PDF, em imagem).
 * Arquivos em /public/images/amostra/<id>/p01.webp ... (900 px de largura).
 * Só imagens das páginas da amostra; o PDF completo continua privado.
 */
export const AMOSTRAS: Record<string, { paginas: number; total: number }> = {
  "100-tiragens-tarot": { paginas: 23, total: 223 },
  "78-arcanos-tarot": { paginas: 18, total: 173 },
  "tarot-do-amor": { paginas: 10, total: 91 },
  "cristais-do-caminho": { paginas: 6, total: 58 },
  "caderno-de-tiragens": { paginas: 9, total: 82 },
  "o-caminho-fora-do-corpo": { paginas: 5, total: 47 },
  "a-chave-pictorica-do-tarot": { paginas: 16, total: 154 },
  "o-tarot-dos-boemios": { paginas: 31, total: 309 },
  "os-misterios-da-mao": { paginas: 18, total: 182 },
  "a-linguagem-da-mao": { paginas: 14, total: 143 },
  "100-tiradas-tarot-es": { paginas: 23, total: 223 },
  "descifrando-78-arcanos-es": { paginas: 18, total: 173 },
  "el-camino-de-las-manos-es": { paginas: 4, total: 34 },
  "cristales-del-camino-es": { paginas: 6, total: 58 },
  "el-camino-fuera-del-cuerpo-es": { paginas: 5, total: 47 },
  "cuaderno-de-tiradas-es": { paginas: 9, total: 82 },
  "la-clave-pictorica-del-tarot-es": { paginas: 16, total: 155 },
  "el-tarot-de-los-bohemios-es": { paginas: 32, total: 312 },
};

export function paginasDaAmostra(id: string): string[] {
  const a = AMOSTRAS[id];
  if (!a) return [];
  return Array.from({ length: a.paginas }, (_, i) => `/images/amostra/${id}/p${String(i + 1).padStart(2, "0")}.webp`);
}
