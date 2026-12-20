import type { ArcanoMeta } from "./types";

// Ordem e numeração do tarô Rider-Waite-Smith (a mesma do e-book dos 78 Arcanos):
// A Força é a VIII e A Justiça é a XI.
// Correspondências astrológicas pela tradição da Golden Dawn.
export const ARCANOS_META: ArcanoMeta[] = [
  { n: 0, romano: "0", nomePt: "O Louco", nomeEs: "El Loco", slugPt: "o-louco", slugEs: "el-loco", astroPt: "Ar · Urano", astroEs: "Aire · Urano" },
  { n: 1, romano: "I", nomePt: "O Mago", nomeEs: "El Mago", slugPt: "o-mago", slugEs: "el-mago", astroPt: "Mercúrio", astroEs: "Mercurio" },
  { n: 2, romano: "II", nomePt: "A Sacerdotisa", nomeEs: "La Sacerdotisa", slugPt: "a-sacerdotisa", slugEs: "la-sacerdotisa", astroPt: "Lua", astroEs: "Luna" },
  { n: 3, romano: "III", nomePt: "A Imperatriz", nomeEs: "La Emperatriz", slugPt: "a-imperatriz", slugEs: "la-emperatriz", astroPt: "Vênus", astroEs: "Venus" },
  { n: 4, romano: "IV", nomePt: "O Imperador", nomeEs: "El Emperador", slugPt: "o-imperador", slugEs: "el-emperador", astroPt: "Áries", astroEs: "Aries" },
  { n: 5, romano: "V", nomePt: "O Hierofante", nomeEs: "El Hierofante", slugPt: "o-hierofante", slugEs: "el-hierofante", astroPt: "Touro", astroEs: "Tauro" },
  { n: 6, romano: "VI", nomePt: "Os Enamorados", nomeEs: "Los Enamorados", slugPt: "os-enamorados", slugEs: "los-enamorados", astroPt: "Gêmeos", astroEs: "Géminis", produtoPt: "tarot-do-amor" },
  { n: 7, romano: "VII", nomePt: "O Carro", nomeEs: "El Carro", slugPt: "o-carro", slugEs: "el-carro", astroPt: "Câncer", astroEs: "Cáncer" },
  { n: 8, romano: "VIII", nomePt: "A Força", nomeEs: "La Fuerza", slugPt: "a-forca", slugEs: "la-fuerza", astroPt: "Leão", astroEs: "Leo" },
  { n: 9, romano: "IX", nomePt: "O Eremita", nomeEs: "El Ermitaño", slugPt: "o-eremita", slugEs: "el-ermitano", astroPt: "Virgem", astroEs: "Virgo" },
  { n: 10, romano: "X", nomePt: "A Roda da Fortuna", nomeEs: "La Rueda de la Fortuna", slugPt: "a-roda-da-fortuna", slugEs: "la-rueda-de-la-fortuna", astroPt: "Júpiter", astroEs: "Júpiter" },
  { n: 11, romano: "XI", nomePt: "A Justiça", nomeEs: "La Justicia", slugPt: "a-justica", slugEs: "la-justicia", astroPt: "Libra", astroEs: "Libra" },
  { n: 12, romano: "XII", nomePt: "O Enforcado", nomeEs: "El Colgado", slugPt: "o-enforcado", slugEs: "el-colgado", astroPt: "Água · Netuno", astroEs: "Agua · Neptuno" },
  { n: 13, romano: "XIII", nomePt: "A Morte", nomeEs: "La Muerte", slugPt: "a-morte", slugEs: "la-muerte", astroPt: "Escorpião", astroEs: "Escorpio" },
  { n: 14, romano: "XIV", nomePt: "A Temperança", nomeEs: "La Templanza", slugPt: "a-temperanca", slugEs: "la-templanza", astroPt: "Sagitário", astroEs: "Sagitario" },
  { n: 15, romano: "XV", nomePt: "O Diabo", nomeEs: "El Diablo", slugPt: "o-diabo", slugEs: "el-diablo", astroPt: "Capricórnio", astroEs: "Capricornio" },
  { n: 16, romano: "XVI", nomePt: "A Torre", nomeEs: "La Torre", slugPt: "a-torre", slugEs: "la-torre", astroPt: "Marte", astroEs: "Marte" },
  { n: 17, romano: "XVII", nomePt: "A Estrela", nomeEs: "La Estrella", slugPt: "a-estrela", slugEs: "la-estrella", astroPt: "Aquário", astroEs: "Acuario" },
  { n: 18, romano: "XVIII", nomePt: "A Lua", nomeEs: "La Luna", slugPt: "a-lua", slugEs: "la-luna", astroPt: "Peixes", astroEs: "Piscis" },
  { n: 19, romano: "XIX", nomePt: "O Sol", nomeEs: "El Sol", slugPt: "o-sol", slugEs: "el-sol", astroPt: "Sol", astroEs: "Sol" },
  { n: 20, romano: "XX", nomePt: "O Julgamento", nomeEs: "El Juicio", slugPt: "o-julgamento", slugEs: "el-juicio", astroPt: "Fogo · Plutão", astroEs: "Fuego · Plutón" },
  { n: 21, romano: "XXI", nomePt: "O Mundo", nomeEs: "El Mundo", slugPt: "o-mundo", slugEs: "el-mundo", astroPt: "Saturno", astroEs: "Saturno" },
];
