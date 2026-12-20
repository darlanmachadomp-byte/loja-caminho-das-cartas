import { randomInt } from "crypto";
import { getSupabaseAdmin } from "@/lib/supabase";
import { TODOS_ARCANOS } from "@/data/arcanos";
import { brevoEnviarEmail } from "./brevo";
import { montarEmail, type TipoEmail } from "./email";
import type { Idioma } from "./config";

// Assinantes e envios da carta do dia, guardados no Supabase (tabelas em supabase/carta-do-dia.sql).

export const TABELA_ASSINANTES = "carta_do_dia_assinantes";
export const TABELA_ENVIOS = "carta_do_dia_envios";

export interface Assinante {
  id: string;
  email: string;
  idioma: Idioma;
  nome_completo: string | null;
  primeiro_nome: string | null;
  data_nascimento: string | null;
  status: "pendente" | "ativo" | "saiu";
  token: string;
  ultima_carta: number | null;
  ultimo_envio: string | null;
}

export const COLUNAS = "id,email,idioma,nome_completo,primeiro_nome,data_nascimento,status,token,ultima_carta,ultimo_envio";

export function supabaseConfigurado(): boolean {
  return Boolean(process.env.NEXT_PUBLIC_SUPABASE_URL && process.env.SUPABASE_SERVICE_ROLE_KEY);
}

/** Sorteia uma das 78 cartas (0 a 77), sem repetir a carta do dia anterior */
export function sortearCarta(evitar: number | null): number {
  const total = TODOS_ARCANOS.length; // 78
  let n = randomInt(0, total);
  while (evitar !== null && n === evitar) n = randomInt(0, total);
  return n;
}

export function cartaPorNumero(n: number) {
  return TODOS_ARCANOS.find((m) => m.n === n) ?? TODOS_ARCANOS[0];
}

export type ResultadoEnvio = "enviado" | "ja-enviado" | "erro";

/**
 * Sorteia e manda a carta do dia para um assinante.
 * Antes de mandar, grava o envio do dia (um por pessoa por dia). Se o mesmo envio rodar
 * duas vezes, a segunda para aqui e ninguém recebe e-mail repetido.
 */
export async function enviarCarta(a: Assinante, tipo: TipoEmail, hoje: string): Promise<ResultadoEnvio> {
  const db = getSupabaseAdmin();
  const carta = sortearCarta(a.ultima_carta);

  const reserva = await db.from(TABELA_ENVIOS).insert({ assinante_id: a.id, data: hoje, carta, tipo }).select("id").single();
  if (reserva.error) {
    if (reserva.error.code === "23505") return "ja-enviado";
    console.error("[carta-do-dia] Não deu para gravar o envio:", reserva.error.message);
    return "erro";
  }

  const meta = cartaPorNumero(carta);
  const { assunto, html, texto } = montarEmail({
    lang: a.idioma,
    tipo,
    primeiroNome: a.primeiro_nome || "",
    carta: meta,
    dataIso: hoje,
    token: a.token,
  });

  const envio = await brevoEnviarEmail({
    para: a.email,
    nome: a.nome_completo || undefined,
    assunto,
    html,
    texto,
    tag: tipo,
  });

  if (!envio.ok) {
    console.error(`[carta-do-dia] Brevo recusou o envio (${envio.status}): ${envio.texto.slice(0, 300)}`);
    // Libera o dia para poder tentar de novo
    await db.from(TABELA_ENVIOS).delete().eq("id", reserva.data.id);
    return "erro";
  }

  await db
    .from(TABELA_ASSINANTES)
    .update({ ultima_carta: carta, ultimo_envio: hoje, atualizado_em: new Date().toISOString() })
    .eq("id", a.id);
  return "enviado";
}

/** Separa "Maria da Silva Souza" em primeiro nome e o resto */
export function separarNome(completo: string): { primeiro: string; resto: string } {
  const partes = completo.trim().split(/\s+/);
  const primeiro = partes.shift() || "";
  return { primeiro: primeiro.charAt(0).toUpperCase() + primeiro.slice(1), resto: partes.join(" ") };
}
