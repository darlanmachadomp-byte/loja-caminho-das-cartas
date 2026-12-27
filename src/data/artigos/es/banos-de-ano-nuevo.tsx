import Link from "next/link";
import { bloco, h2, h3, link, p } from "@/components/artigos/estilos";
import FotoArtigo from "@/components/artigos/FotoArtigo";
import type { Artigo } from "../types";

const EBOOK = "/produto/proteccion-amor-prosperidad-hierbas-es";

function Corpo() {
  return (
    <>
      <div id="por-que" className={bloco}>
        <h2 className={h2}>Por qué se hacen dos baños para recibir el año</h2>
        <p className={p}>
          En los últimos días de diciembre, los puestos de hierbas de los mercados se llenan de atados verdes. La
          gente los compra para algo que se repite en muchas casas latinoamericanas: bañarse con hierbas antes de la
          medianoche del 31, para despedir el año que termina y recibir el que empieza con otra energía.
        </p>
        <p className={p}>
          La costumbre tiene un orden que casi nunca cambia. Primero va un baño amargo, que limpia y se lleva lo
          pesado. Después va un baño dulce, que atrae lo que uno quiere para el año nuevo. Las abuelas lo resumen en
          una frase: primero se limpia y después se endulza. Hacer solo el amargo es como barrer la casa y dejarla
          vacía; hacer solo el dulce es como poner flores sobre la mesa sin haberla limpiado.
        </p>
      </div>

      <div id="bano-amargo" className={bloco}>
        <h2 className={h2}>El baño amargo: para soltar el año que se va</h2>
        <FotoArtigo
          nome="banos-de-ano-nuevo-eucalipto"
          alt="Ramas de eucalipto colgadas una al lado de la otra sobre un fondo oscuro."
        />
        <p className={p}>
          Las hierbas amargas son las de olor fuerte: ruda, romero, laurel, eucalipto y ortiga. Son las que se usan
          cuando uno siente que carga con demasiado, y el último día del año es el momento en que más gente lo
          siente. Con este baño se deja atrás lo que pesó: las peleas, los cansancios, lo que no salió como se
          esperaba.
        </p>
        <div className="flex flex-col gap-2">
          <h3 className={h3}>Lo que necesitas</h3>
          <p className={p}>
            Un puñado de cada hierba amarga que consigas (no hace falta tener las cinco), unos 3 litros de agua, una
            olla y una jarra. Si usas hierbas secas, con la mitad alcanza.
          </p>
        </div>
        <div className="flex flex-col gap-2">
          <h3 className={h3}>Cómo se hace</h3>
          <p className={p}>
            Pon las hierbas a hervir entre 10 y 15 minutos, apaga el fuego y deja que el agua quede tibia. Cuélala y
            agrégale agua fría si todavía está caliente. Después de tu ducha de siempre, échala sobre el cuerpo
            despacio, de la cabeza hacia los pies, con los ojos bien cerrados. Mientras el agua baja, piensa en lo que
            quieres que se vaya con el año.
          </p>
          <p className={p}>
            Es de los pocos baños que se echan por la cabeza, y tiene su lógica: el agua arrastra hacia abajo lo que
            uno quiere sacarse de encima. Si prefieres no mojarte el pelo, hazlo del cuello hacia abajo, que es como
            se hacen casi todos los demás baños.
          </p>
        </div>
      </div>

      <div id="bano-dulce" className={bloco}>
        <h2 className={h2}>El baño dulce: para llamar lo que quieres</h2>
        <FotoArtigo
          nome="banos-de-ano-nuevo-manzanilla"
          alt="Flores de manzanilla blancas con el centro amarillo, muy juntas, iluminadas por el sol."
        />
        <p className={p}>
          Las hierbas dulces son las que perfuman: albahaca, hierbabuena, menta, manzanilla, toronjil, hinojo y
          canela. Con ellas se llena el lugar que dejó libre el baño amargo. Es el baño de los deseos, el que se hace
          pensando en el trabajo que uno quiere, en el amor, en la salud de la familia o en un año más tranquilo.
        </p>
        <div className="flex flex-col gap-2">
          <h3 className={h3}>Lo que necesitas</h3>
          <p className={p}>
            Un puñado de las hierbas dulces que tengas a mano, una rama de canela si quieres, unos 3 litros de agua y
            la jarra limpia.
          </p>
        </div>
        <div className="flex flex-col gap-2">
          <h3 className={h3}>Cómo se hace</h3>
          <p className={p}>
            Se prepara igual que el amargo: hervir, dejar entibiar y colar. La diferencia está en la dirección. El
            baño dulce se echa de los pies hacia la cabeza, o del cuello hacia abajo si no quieres mojarte el pelo,
            como quien hace subir lo bueno. Es buen momento para decir en voz alta lo que quieres para el año que
            empieza. Al terminar, sécate con suavidad, sin frotar.
          </p>
        </div>
      </div>

      <div id="cuando" className={bloco}>
        <h2 className={h2}>Cuándo hacerlos el 31 de diciembre</h2>
        <p className={p}>
          La tradición pide que los dos baños queden hechos antes de la medianoche. Mucha gente los deja para la
          tarde, antes de vestirse para la cena, y así recibe el año ya bañada y con la ropa nueva. Lo importante es
          hacerlos el mismo día y en orden: primero el amargo y, enseguida, el dulce.
        </p>
        <p className={p}>
          Para que no te agarre el apuro, compra las hierbas el 30 o la mañana del 31, cuando los puestos todavía
          tienen de todo. Las puedes hervir las dos ollas a la vez y dejarlas entibiando mientras te duchas.
        </p>
        <p className={p}>
          Si te gusta la idea de empezar limpiando, vale la pena conocer también{" "}
          <Link href="/articulos/bano-de-ruda" className={link}>
            el baño de ruda
          </Link>
          , la hierba amarga más usada de todas, y{" "}
          <Link href="/articulos/banos-de-prosperidad-albahaca-laurel-romero" className={link}>
            los baños para la prosperidad
          </Link>
          , que muchas personas eligen como baño dulce para el año nuevo.
        </p>
      </div>

      <div id="cuidados" className={bloco}>
        <h2 className={h2}>Los cuidados que enseñan las abuelas</h2>
        <p className={p}>
          Quien enseña a usar las hierbas también enseña a respetarlas. Estos cuidados valen para los dos baños:
        </p>
        <ul className="flex flex-col gap-4">
          <li className={p}>
            <strong className="text-ink">Los baños no se beben.</strong> Son para el cuerpo. El Instituto Nacional de
            Salud del Perú advierte que tomar estos preparados puede causar intoxicación y diarrea.
          </li>
          <li className={p}>
            <strong className="text-ink">Si estás embarazada, deja la ruda fuera.</strong> Por tradición se la usó
            como abortiva. Además, la ruda reacciona con el sol, así que después del baño evita el sol por unas horas.
          </li>
          <li className={p}>
            <strong className="text-ink">Prueba primero en un pedacito de piel.</strong> Moja una zona pequeña del
            brazo y espera un rato. Si arde, pica o se pone roja, no lo uses.
          </li>
          <li className={p}>
            <strong className="text-ink">Cuida los ojos y la temperatura.</strong> Echa el agua tibia, nunca caliente,
            sobre todo si el baño es para un niño.
          </li>
          <li className={p}>
            <strong className="text-ink">Guarda las hierbas lejos de los animales.</strong> La ruda, el laurel y el
            eucalipto pueden hacerles mal a perros y gatos si los muerden.
          </li>
        </ul>
      </div>

      <div id="todo-el-ano" className={bloco}>
        <h2 className={h2}>Para seguir con las hierbas todo el año</h2>
        <p className={p}>
          La noche de Año Nuevo es la más conocida, pero no es la única fecha de los baños. Hay baños para
          protegerse de la envidia, para el amor, para llamar la prosperidad, y fechas como el cumpleaños o el
          primero de agosto en que se hacen con más ganas.
        </p>
        <p className={p}>
          Todo eso está reunido en el e-book{" "}
          <Link href={EBOOK} className={link}>
            Protección, amor y prosperidad con hierbas
          </Link>
          , con fotografías reales de cada planta, lo que necesitas para cada baño, cómo se hace y los cuidados de
          siempre.
        </p>
      </div>
    </>
  );
}

export const banosDeAnoNuevo: Artigo = {
  lang: "es",
  slug: "banos-de-ano-nuevo-amargo-y-dulce",
  categoria: "Año Nuevo",
  seoTitulo: "Baños de Año Nuevo: el baño amargo y el dulce, paso a paso",
  titulo: "Baños de Año Nuevo: el amargo para soltar y el dulce para atraer",
  descricao:
    "Cómo hacer los dos baños de hierbas de fin de año: el amargo con ruda, romero y laurel, y el dulce con albahaca y manzanilla. Paso a paso y cuidados.",
  resumo:
    "Primero se limpia y después se endulza: qué hierbas lleva cada baño, en qué dirección se echa el agua y cómo dejarlos hechos antes de la medianoche del 31.",
  imagem: {
    src: "/images/articulos/banos-de-ano-nuevo.webp",
    srcJpg: "/images/articulos/banos-de-ano-nuevo.jpg",
    alt: "Plantas de albahaca, romero y otras hierbas frescas en macetas en un puesto de mercado.",
    largura: 1200,
    altura: 630,
  },
  publicado: "2026-12-26",
  atualizado: "2026-12-26",
  minutosLeitura: 6,
  aviso:
    "Los baños de hierbas son una práctica tradicional y espiritual. No reemplazan la atención médica ni psicológica, y no deben beberse.",
  palavrasChave: [
    "baños de año nuevo",
    "baño amargo y dulce fin de año",
    "baño de hierbas amargas",
    "baño de hierbas dulces",
    "baños para el 31 de diciembre",
  ],
  sumario: [
    { id: "por-que", titulo: "Por qué dos baños" },
    { id: "bano-amargo", titulo: "El baño amargo" },
    { id: "bano-dulce", titulo: "El baño dulce" },
    { id: "cuando", titulo: "Cuándo hacerlos" },
    { id: "cuidados", titulo: "Cuidados" },
    { id: "perguntas", titulo: "Preguntas frecuentes" },
  ],
  faq: [
    {
      q: "¿Qué hierbas lleva el baño amargo de fin de año?",
      a: "Lo más común es ruda, romero, laurel, eucalipto y ortiga. No hace falta tenerlas todas: con dos o tres hierbas amargas ya se puede hacer.",
    },
    {
      q: "¿Qué se hace primero, el baño amargo o el dulce?",
      a: "Primero el amargo, para limpiar y soltar lo que pesó en el año. Enseguida el dulce, para atraer lo que quieres para el año nuevo. La tradición dice que un baño de limpieza nunca se deja solo.",
    },
    {
      q: "¿A qué hora se hacen los baños de Año Nuevo?",
      a: "Antes de la medianoche del 31 de diciembre. Mucha gente los hace por la tarde, antes de vestirse para la cena, uno detrás del otro.",
    },
    {
      q: "¿Hay que enjuagarse después del baño de hierbas?",
      a: "Por tradición no. El baño de hierbas se hace después de la ducha de siempre, con la piel limpia, y al final uno se seca con suavidad o deja que el agua se seque sola.",
    },
  ],
  produto: {
    id: "proteccion-amor-prosperidad-hierbas-es",
    eyebrow: "Los baños de todo el año",
    titulo: "Todos los baños de hierbas en un solo libro",
    texto:
      "Los baños de hierbas de Latinoamérica reunidos según lo que hace cada uno, con fotos reales de cada planta y los cuidados de siempre.",
    botao: "Ver el e-book",
  },
  orderBump: {
    id: "proteccion-amor-prosperidad-hierbas-es",
    eyebrow: "Después del 31, sigue con las hierbas",
    texto:
      "Los baños para limpiar, proteger, atraer el amor y llamar la prosperidad, con lo que necesitas para cada uno, el paso a paso y las fechas en que se hacen: Año Nuevo, tu cumpleaños y el primero de agosto.",
  },
  Corpo,
};
