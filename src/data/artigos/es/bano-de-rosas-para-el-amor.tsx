import Link from "next/link";
import { bloco, h2, h3, link, p } from "@/components/artigos/estilos";
import FotoArtigo from "@/components/artigos/FotoArtigo";
import type { Artigo } from "../types";

const EBOOK = "/produto/proteccion-amor-prosperidad-hierbas-es";

function Corpo() {
  return (
    <>
      <div id="endulzar" className={bloco}>
        <h2 className={h2}>Un baño para endulzar</h2>
        <p className={p}>
          Los baños de amor son los más dulces de todos. Llevan flores, miel y canela, y se hacen para atraer el
          cariño, para que una relación vuelva a tener ternura o para mirarse a uno mismo con más amor. En la
          tradición de las hierbas se los llama baños para endulzar, porque eso es lo que hacen: ponen dulzura donde
          había cansancio o distancia.
        </p>
        <p className={p}>
          Como todos los baños dulces, funciona mejor sobre un terreno limpio. Por eso muchas personas hacen antes un
          baño amargo, como{" "}
          <Link href="/articulos/bano-de-ruda" className={link}>
            el de ruda
          </Link>
          , y al día siguiente el de rosas. Primero se quita lo que pesa y después se llama lo que uno quiere.
        </p>
      </div>

      <div id="ingredientes" className={bloco}>
        <h2 className={h2}>Qué lleva y qué significa cada cosa</h2>
        <FotoArtigo
          nome="bano-de-rosas-petalos"
          alt="Pétalos de rosa rosados flotando en el agua, con una rosa entera abierta en la parte de arriba."
        />
        <ul className="flex flex-col gap-4">
          <li className={p}>
            <strong className="text-ink">Rosas:</strong> son la flor del amor en casi todas las tradiciones. Las
            rojas se usan para la pasión y la pareja, las rosadas para la ternura y el amor propio, y las blancas para
            la paz en una relación. Si puedes, elige rosas sin perfume artificial ni pintura.
          </li>
          <li className={p}>
            <strong className="text-ink">Miel:</strong> es la que endulza. Se dice que vuelve más amables las
            palabras y los encuentros. Basta con una o dos cucharadas.
          </li>
          <li className={p}>
            <strong className="text-ink">Canela:</strong> da calor al baño y se asocia con la atracción. Una rama
            alcanza; en polvo, solo una pizca, porque puede irritar la piel.
          </li>
        </ul>
        <p className={p}>
          Algunas personas suman claveles rojos, que también son flores del amor, o unas hojas de albahaca, que en
          muchas casas se usa para atraer cosas buenas.
        </p>
      </div>

      <div id="paso-a-paso" className={bloco}>
        <h2 className={h2}>Cómo se hace el baño de rosas, miel y canela</h2>
        <FotoArtigo
          nome="bano-de-rosas-miel-y-canela"
          alt="Frasco de vidrio con miel y rodajas de limón sobre una tabla de madera, junto a ramas de canela, anís estrellado y romero."
        />
        <div className="flex flex-col gap-2">
          <h3 className={h3}>Lo que necesitas</h3>
          <p className={p}>
            Los pétalos de tres rosas, una rama de canela, una o dos cucharadas de miel, unos 2 litros de agua, una
            olla y una jarra.
          </p>
        </div>
        <ol className="flex flex-col gap-4">
          {[
            "Hierve el agua con la rama de canela unos 10 minutos y apaga el fuego.",
            "Agrega los pétalos de rosa, tapa la olla y déjalos reposar hasta que el agua quede tibia.",
            "Disuelve la miel en el agua tibia, moviendo con la mano o con una cuchara de madera.",
            "Después de tu ducha de siempre, echa el baño del cuello hacia abajo, despacio, pensando en el amor que quieres recibir o cuidar.",
            "No te enjuagues: sécate con suavidad, sin frotar. Junta los pétalos y devuélvelos a la tierra.",
          ].map((paso, i) => (
            <li key={i} className="flex items-start gap-4">
              <span className="shrink-0 w-8 h-8 rounded-full bg-violet-soft text-violet text-sm font-bold inline-flex items-center justify-center">
                {i + 1}
              </span>
              <span className="text-base sm:text-lg leading-relaxed text-ink pt-0.5">{paso}</span>
            </li>
          ))}
        </ol>
        <p className={p}>
          Si la miel te deja la piel pegajosa, puedes poner menos. Lo importante no es la cantidad, sino hacerlo con
          calma y con la intención clara.
        </p>
      </div>

      <div id="amor-propio" className={bloco}>
        <h2 className={h2}>Para atraer un amor o para quererte más</h2>
        <p className={p}>
          No todo baño de amor es para buscar pareja. Mucha gente lo hace después de un término, cuando quiere volver
          a sentirse bien consigo misma, o en una relación que se enfrió con la rutina. En ese caso, las rosas
          rosadas son las preferidas, y la intención cambia: en lugar de pensar en otra persona, se piensa en uno
          mismo.
        </p>
        <p className={p}>
          La tradición tiene una sola regla aquí: el baño de amor se hace para atraer cariño, no para obligar a nadie.
          Se piensa en lo que uno quiere vivir, no en torcer la voluntad de otra persona.
        </p>
      </div>

      <div id="cuando" className={bloco}>
        <h2 className={h2}>Cuándo hacerlo</h2>
        <p className={p}>
          Muchas personas eligen el viernes, que en varias tradiciones es el día del amor, o la luna creciente, que se
          asocia con lo que crece. También es un baño muy elegido para recibir el año nuevo o el día del cumpleaños,
          como baño dulce después de la limpieza. Si te interesa esa fecha, mira{" "}
          <Link href="/articulos/banos-de-ano-nuevo-amargo-y-dulce" className={link}>
            cómo se hacen los baños de Año Nuevo
          </Link>
          .
        </p>
      </div>

      <div id="cuidados" className={bloco}>
        <h2 className={h2}>Cuidados</h2>
        <ul className="flex flex-col gap-4">
          <li className={p}>
            <strong className="text-ink">La canela puede irritar.</strong> Usa una rama o muy poca canela en polvo, y
            prueba antes el agua en un pedacito de piel del brazo.
          </li>
          <li className={p}>
            <strong className="text-ink">No se bebe.</strong> Aunque lleve miel y flores, el baño es para el cuerpo.
          </li>
          <li className={p}>
            <strong className="text-ink">Agua tibia, nunca caliente.</strong> Pruébala siempre con la mano antes de
            echarla, y cuida que no caiga en los ojos.
          </li>
        </ul>
      </div>

      <div id="mas-banos" className={bloco}>
        <h2 className={h2}>Más baños para el amor y para todo el año</h2>
        <p className={p}>
          El baño de rosas, miel y canela es uno de los baños de amor que se hacen en Latinoamérica. Hay otros, como el
          endulzamiento de miel y canela o el baño de florecimiento, hecho con flores para florecer en el amor, el
          dinero y la salud.
        </p>
        <p className={p}>
          Están reunidos en el e-book{" "}
          <Link href={EBOOK} className={link}>
            Protección, amor y prosperidad con hierbas
          </Link>
          , junto con los baños para limpiar, para la protección y para la prosperidad, con fotos reales de cada
          planta y los cuidados de siempre.
        </p>
      </div>
    </>
  );
}

export const banoDeRosasParaElAmor: Artigo = {
  lang: "es",
  slug: "bano-de-rosas-miel-y-canela-para-el-amor",
  categoria: "Amor",
  seoTitulo: "Baño de rosas, miel y canela para el amor: cómo se hace",
  titulo: "Baño de rosas, miel y canela para el amor: cómo se hace",
  descricao:
    "El baño dulce para atraer el amor o quererte más: qué significa cada rosa, cómo se prepara con miel y canela paso a paso y cuándo hacerlo.",
  resumo:
    "El baño dulce que se hace para atraer cariño, devolver la ternura a una relación o quererse más: qué lleva, qué significa cada cosa y cómo se prepara.",
  imagem: {
    src: "/images/articulos/bano-de-rosas-para-el-amor.webp",
    srcJpg: "/images/articulos/bano-de-rosas-para-el-amor.jpg",
    alt: "Cuenco de bronce con agua, rosas rosadas y anaranjadas y pétalos claros flotando.",
    largura: 1200,
    altura: 630,
  },
  publicado: "2026-12-27",
  atualizado: "2026-12-27",
  minutosLeitura: 5,
  aviso:
    "Los baños de hierbas son una práctica tradicional y espiritual. No reemplazan la atención médica ni psicológica, y no deben beberse.",
  palavrasChave: [
    "baño de rosas para el amor",
    "baño de miel y canela",
    "baño para atraer el amor",
    "baño de amor propio",
    "endulzamiento con miel",
  ],
  sumario: [
    { id: "endulzar", titulo: "Un baño para endulzar" },
    { id: "ingredientes", titulo: "Qué lleva" },
    { id: "paso-a-paso", titulo: "Paso a paso" },
    { id: "amor-propio", titulo: "Amor propio" },
    { id: "cuando", titulo: "Cuándo hacerlo" },
    { id: "perguntas", titulo: "Preguntas frecuentes" },
  ],
  faq: [
    {
      q: "¿Qué color de rosas se usa en el baño para el amor?",
      a: "Por tradición, las rojas se usan para la pasión y la pareja, las rosadas para la ternura y el amor propio, y las blancas para la paz en una relación.",
    },
    {
      q: "¿Hay que enjuagarse después del baño de miel y canela?",
      a: "La tradición dice que no. El baño se hace después de la ducha y uno se seca con suavidad. Si la miel te deja la piel pegajosa, puedes usar menos cantidad.",
    },
    {
      q: "¿Qué día es mejor para el baño de amor?",
      a: "Muchas personas eligen el viernes o la luna creciente. También es muy elegido como baño dulce para Año Nuevo o para el cumpleaños.",
    },
    {
      q: "¿El baño de rosas sirve para el amor propio?",
      a: "Sí. Mucha gente lo hace para sentirse bien consigo misma, sobre todo con rosas rosadas, pensando en uno mismo en lugar de en otra persona.",
    },
  ],
  produto: {
    id: "proteccion-amor-prosperidad-hierbas-es",
    eyebrow: "Para las cosas del corazón",
    titulo: "Los baños de amor y mucho más",
    texto:
      "Los baños de amor con rosas, miel y canela, junto a los de limpieza, protección y prosperidad, con fotos reales y los cuidados de siempre.",
    botao: "Ver el e-book",
  },
  orderBump: {
    id: "proteccion-amor-prosperidad-hierbas-es",
    eyebrow: "Para endulzar todo el año",
    texto:
      "Los baños de amor y todos los demás: para limpiar antes de endulzar, para protegerte y para llamar la prosperidad, con lo que necesitas, el paso a paso y las fechas en que se hacen.",
  },
  Corpo,
};
