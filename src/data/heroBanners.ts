// Banners do topo da home (v37), no modelo do Darlan (Frames 10, 12 e 13).
// Para cada e-book: a página de dentro que aparece atrás da capa e a cor principal da capa.
// Título, texto, capa e preços vêm do catálogo, então mudam sozinhos se o catálogo mudar.
/** tom: a cor principal da capa (v41). O fundo do banner é a própria capa, desfocada, escurecida nesse tom. */
export type HeroBanner = { id: string; pagina: string; tom: string };

export const HERO_BANNERS: Record<"pt" | "es", HeroBanner[]> = {
  pt: [
    { id: "o-tarot-dos-boemios", pagina: "/images/previews/tarot_boemios_intro.jpg", tom: "#1d3a8a" },
    { id: "a-chave-pictorica-do-tarot", pagina: "/images/previews/chave_pictorica_intro.jpg", tom: "#263382" },
    { id: "o-caminho-fora-do-corpo", pagina: "/images/previews/fora_do_corpo_p1.jpg", tom: "#10758d" },
    { id: "o-caminho-das-maos", pagina: "/images/previews/caminho_maos_p4.jpg", tom: "#172948" },
    { id: "100-tiragens-tarot", pagina: "/images/previews/100_tiragens_p3.jpg", tom: "#281a3b" },
    { id: "o-caminho-dos-numeros", pagina: "/images/previews/caminho_numeros_p3.jpg", tom: "#3e1016" },
  ],
  es: [
    { id: "el-tarot-de-los-bohemios-es", pagina: "/images/previews/es_tarot_bohemios_intro.jpg", tom: "#1d3a8a" },
    { id: "la-clave-pictorica-del-tarot-es", pagina: "/images/previews/es_clave_pictorica_intro.jpg", tom: "#263382" },
    { id: "el-camino-de-las-manos-es", pagina: "/images/previews/es_manos_p3.jpg", tom: "#172947" },
    { id: "el-camino-fuera-del-cuerpo-es", pagina: "/images/previews/es_fuera_del_cuerpo_p1.jpg", tom: "#10758d" },
    { id: "descifrando-78-arcanos-es", pagina: "/images/previews/es_78_arcanos_p3.jpg", tom: "#221735" },
    { id: "100-tiradas-tarot-es", pagina: "/images/previews/es_100_tiradas_p3.jpg", tom: "#261a3a" },
  ],
};
