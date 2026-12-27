// Dados de exemplo para a prévia da Vercel, onde a loja não tem as chaves do Supabase.
// No site no ar isso nunca aparece.
import type { EstadoCarta, ItemBiblioteca, MinhaAvaliacao, Perfil } from "./tipos";

export const DEMO_EMAIL = "cliente@exemplo.com";

export const DEMO_BIBLIOTECA: ItemBiblioteca[] = [
  { ebookId: "100-tiragens-tarot", compradoEm: "2026-12-20T14:12:00Z" },
  { ebookId: "78-arcanos-tarot", compradoEm: "2026-12-12T10:40:00Z" },
  { ebookId: "o-caminho-dos-numeros", compradoEm: "2026-12-02T21:05:00Z" },
];

export const DEMO_BIBLIOTECA_ES: ItemBiblioteca[] = [
  { ebookId: "100-tiradas-tarot-es", compradoEm: "2026-12-20T14:12:00Z" },
  { ebookId: "descifrando-78-arcanos-es", compradoEm: "2026-12-12T10:40:00Z" },
  { ebookId: "el-camino-de-los-numeros-es", compradoEm: "2026-12-02T21:05:00Z" },
];

export const DEMO_AVALIACOES: Record<string, MinhaAvaliacao> = {
  "78-arcanos-tarot": { nota: 5, comentario: "Exemplo de avaliação já feita." },
  "descifrando-78-arcanos-es": { nota: 5, comentario: "Ejemplo de calificación ya hecha." },
};

export const DEMO_PERFIL: Perfil = { nome: "Ana Souza", fotoPath: null, idioma: null };

export const DEMO_CARTA: EstadoCarta = { status: "nenhum", temDados: false };
