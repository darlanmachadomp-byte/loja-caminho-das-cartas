import type { ComponentType } from "react";

// Um artigo do blog (seção /artigos). O texto fica no componente Corpo,
// renderizado no servidor, para o Google ler tudo no HTML.
export type Artigo = {
  // Idioma do artigo: português (padrão, seção /artigos) ou espanhol (seção /articulos)
  lang?: "pt" | "es";
  slug: string;
  categoria: string;
  // Título da aba e do Google (até ~60 caracteres)
  seoTitulo: string;
  // Título da página (H1)
  titulo: string;
  // Meta description (até ~155 caracteres)
  descricao: string;
  // Linha de apoio abaixo do H1
  resumo: string;
  imagem: { src: string; srcJpg: string; alt: string; largura: number; altura: number };
  publicado: string; // AAAA-MM-DD
  atualizado: string; // AAAA-MM-DD
  minutosLeitura: number;
  // Aviso no fim do artigo (texto padrão da numerologia se ficar vazio)
  aviso?: string;
  palavrasChave: string[];
  sumario: { id: string; titulo: string }[];
  faq: { q: string; a: string }[];
  // E-book indicado no fim do artigo
  produto: { id: string; eyebrow: string; titulo: string; texto: string; botao: string };
  // Order bump no fim do artigo (se ficar vazio, usa o mesmo e-book e texto de "produto")
  orderBump?: { id: string; eyebrow: string; texto: string };
  Corpo: ComponentType;
};

// Versão leve do artigo, para o bloco "últimos artigos" da página inicial.
export type ArtigoResumo = {
  href: string;
  categoria: string;
  titulo: string;
  resumo: string;
  minutosLeitura: number;
  imagem: { src: string; alt: string; largura: number; altura: number };
};
