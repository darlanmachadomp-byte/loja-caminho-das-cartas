import type { SupabaseClient, User } from "@supabase/supabase-js";
import type { Lang } from "@/lib/i18n";
import type { TextosConta } from "@/lib/contaTextos";

export type AbaConta = "ebooks" | "perfil" | "acesso" | "preferencias" | "ajuda";

export interface ItemBiblioteca {
  ebookId: string;
  compradoEm: string;
}

export interface MinhaAvaliacao {
  nota: number;
  comentario: string;
}

export interface Perfil {
  nome: string;
  fotoPath: string | null;
  idioma: Lang | null;
}

export type StatusCarta = "ativo" | "pendente" | "saiu" | "nenhum";

export interface EstadoCarta {
  status: StatusCarta;
  temDados: boolean;
}

/** O que toda seção da conta recebe */
export interface ContextoConta {
  lang: Lang;
  t: TextosConta;
  /** Prévia sem banco: tudo funciona na tela, mas nada é salvo */
  demo: boolean;
  supabase: SupabaseClient | null;
  user: User | null;
  token: string | null;
}
