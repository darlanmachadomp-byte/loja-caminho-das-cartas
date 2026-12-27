import Link from "next/link";
import { bloco, h2, h3, link, p } from "@/components/artigos/estilos";
import FotoArtigo from "@/components/artigos/FotoArtigo";
import type { Artigo } from "../types";

const EBOOK = "/produto/proteccion-amor-prosperidad-hierbas-es";

function Corpo() {
  return (
    <>
      <div id="la-ruda" className={bloco}>
        <h2 className={h2}>La ruda, la hierba que nunca falta</h2>
        <p className={p}>
          Pocas plantas están en tantas casas como la ruda. Se la reconoce enseguida por sus hojitas de un verde
          azulado, sus flores amarillas y, sobre todo, por su olor: fuerte, casi áspero, imposible de confundir. Hay
          quien la tiene en una maceta junto a la puerta, quien lleva una ramita en la cartera y quien la hierve para
          bañarse cuando siente que las cosas se le vienen encima.
        </p>
        <p className={p}>
          En la tradición de los baños, la ruda es la reina de las hierbas amargas, las que sirven para limpiar. Se
          dice que aleja las malas energías, la envidia y el mal de ojo, y por eso es la primera que se busca cuando
          alguien siente que lo miran con mala cara o que lleva días cargado sin saber por qué.
        </p>
      </div>

      <div id="para-que-sirve" className={bloco}>
        <h2 className={h2}>Para qué sirve el baño de ruda</h2>
        <p className={p}>
          Quienes lo hacen desde siempre lo usan en momentos muy concretos: después de una discusión fuerte, de una
          visita que dejó un mal sabor, de una mala racha que no termina o cuando hay que empezar algo nuevo y uno
          quiere llegar liviano. También es parte de la limpieza de fin de año, como primer paso antes del{" "}
          <Link href="/articulos/banos-de-ano-nuevo-amargo-y-dulce" className={link}>
            baño dulce de Año Nuevo
          </Link>
          .
        </p>
        <p className={p}>
          Es un baño de protección: no promete cambiar la vida de un día para otro, pero muchas personas lo sienten
          como una forma de cerrar una etapa y de cuidarse. Lo que más importa, dicen las abuelas, es la intención con
          que se hace.
        </p>
      </div>

      <div id="como-se-prepara" className={bloco}>
        <h2 className={h2}>Cómo se prepara, paso a paso</h2>
        <div className="flex flex-col gap-2">
          <h3 className={h3}>Lo que necesitas</h3>
          <p className={p}>
            Un buen puñado de ruda fresca (o la mitad si es seca), unos 2 litros de agua, una olla y una jarra. Si
            quieres un baño más completo, puedes sumar unas ramas de romero o de albahaca, que acompañan bien a la ruda.
          </p>
        </div>
        <ol className="flex flex-col gap-4">
          {[
            "Pon la ruda en la olla con el agua y déjala hervir entre 10 y 15 minutos.",
            "Apaga el fuego, tapa la olla y espera a que el agua quede tibia.",
            "Cuela las hojas y, si hace falta, completa con agua fría hasta que la temperatura sea agradable al tacto.",
            "Date tu ducha de siempre. Al final, con la piel limpia, echa el agua de ruda del cuello hacia abajo, despacio.",
            "Mientras el agua corre, piensa en lo que quieres alejar de ti. Puedes decirlo en voz alta o rezar a tu manera.",
            "Sécate con suavidad, sin frotar, y devuelve las hojas coladas a la tierra, al pie de una planta.",
          ].map((paso, i) => (
            <li key={i} className="flex items-start gap-4">
              <span className="shrink-0 w-8 h-8 rounded-full bg-violet-soft text-violet text-sm font-bold inline-flex items-center justify-center">
                {i + 1}
              </span>
              <span className="text-base sm:text-lg leading-relaxed text-ink pt-0.5">{paso}</span>
            </li>
          ))}
        </ol>
      </div>

      <div id="ruda-y-sal" className={bloco}>
        <h2 className={h2}>La ruda con sal gruesa</h2>
        <FotoArtigo
          nome="bano-de-ruda-sal-gruesa"
          alt="Cuenco de madera lleno de sal gruesa con una pala de madera, junto a unas ramas verdes."
        />
        <p className={p}>
          Hay quien suma un puñado de sal gruesa al agua de ruda para una limpieza más fuerte, en esos momentos en
          que la envidia o el mal de ojo parecen no soltar. La sal se disuelve en el agua caliente, antes de que
          entibie, y el baño se hace igual.
        </p>
        <p className={p}>
          Pero la tradición avisa: la sal se lleva todo, hasta lo bueno. Por eso, después de un baño de ruda con sal,
          se hace un baño dulce, el mismo día o al siguiente. Puede ser con albahaca, con manzanilla o con{" "}
          <Link href="/articulos/bano-de-rosas-miel-y-canela-para-el-amor" className={link}>
            rosas, miel y canela
          </Link>
          . Primero se limpia y después se endulza.
        </p>
      </div>

      <div id="cuando" className={bloco}>
        <h2 className={h2}>Cuándo hacerlo y cada cuánto</h2>
        <p className={p}>
          No hay un día obligatorio. Muchas personas lo hacen un martes o un viernes, otras en luna menguante, que se
          asocia con soltar, y otras simplemente el día en que lo necesitan. Lo que sí se recomienda es no hacerlo
          todos los días: la ruda es una hierba fuerte, y con una vez cada tanto, cuando hace falta, alcanza.
        </p>
        <p className={p}>
          Elige un momento sin apuro, de noche si puedes, porque después del baño de ruda conviene no exponerse al
          sol durante unas horas.
        </p>
      </div>

      <div id="cuidados" className={bloco}>
        <h2 className={h2}>Los cuidados con la ruda</h2>
        <p className={p}>
          La ruda se respeta. Las mismas personas que la usan desde siempre enseñan estos cuidados:
        </p>
        <ul className="flex flex-col gap-4">
          <li className={p}>
            <strong className="text-ink">No es para embarazadas.</strong> Por tradición se la usó como abortiva. Si
            estás embarazada o crees que podrías estarlo, deja la ruda fuera de todo, también de los baños.
          </li>
          <li className={p}>
            <strong className="text-ink">Reacciona con el sol.</strong> La ruda puede manchar o irritar la piel si
            después te da el sol. Evita el sol por unas horas después del baño.
          </li>
          <li className={p}>
            <strong className="text-ink">No se bebe.</strong> El baño es para el cuerpo, nunca para tomar.
          </li>
          <li className={p}>
            <strong className="text-ink">Prueba primero en un pedacito de piel.</strong> Si arde, pica o se pone roja,
            no lo uses. Y cuida que el agua no caiga en los ojos.
          </li>
          <li className={p}>
            <strong className="text-ink">Lejos de perros y gatos.</strong> Si tienes la planta en casa, déjala donde
            los animales no puedan morderla.
          </li>
        </ul>
      </div>

      <div id="mas-alla" className={bloco}>
        <h2 className={h2}>La ruda más allá del baño</h2>
        <p className={p}>
          La ruda no se queda en el baño. Está la maceta en la puerta de entrada, el humo de hierbas que recorre la
          casa y la caña con ruda que se toma el primero de agosto en el noreste argentino y en el Paraguay. Son
          gestos pequeños que se repiten de generación en generación.
        </p>
        <p className={p}>
          Esas costumbres, con los baños de protección, de amor y de prosperidad, están reunidas en el e-book{" "}
          <Link href={EBOOK} className={link}>
            Protección, amor y prosperidad con hierbas
          </Link>
          , con fotos reales de cada planta, el paso a paso de cada baño y de dónde viene cada costumbre.
        </p>
      </div>
    </>
  );
}

export const banoDeRuda: Artigo = {
  lang: "es",
  slug: "bano-de-ruda",
  categoria: "Protección",
  seoTitulo: "Baño de ruda: para qué sirve, cómo se prepara y cuidados",
  titulo: "Baño de ruda: para qué sirve y cómo se prepara paso a paso",
  descricao:
    "El baño de ruda es el más conocido para alejar las malas energías y la envidia. Aprende a prepararlo, con sal gruesa o sin ella, y los cuidados de siempre.",
  resumo:
    "La hierba amarga más usada para alejar la envidia y el mal de ojo: cómo se hierve, cómo se echa, la versión con sal gruesa y los cuidados que nunca hay que olvidar.",
  imagem: {
    src: "/images/articulos/bano-de-ruda.webp",
    srcJpg: "/images/articulos/bano-de-ruda.jpg",
    alt: "Planta de ruda con sus pequeñas flores amarillas y hojas de color verde azulado, sobre un fondo oscuro.",
    largura: 1200,
    altura: 630,
  },
  publicado: "2026-12-26",
  atualizado: "2026-12-26",
  minutosLeitura: 6,
  aviso:
    "Los baños de hierbas son una práctica tradicional y espiritual. No reemplazan la atención médica ni psicológica, y no deben beberse.",
  palavrasChave: [
    "baño de ruda",
    "baño de ruda para qué sirve",
    "cómo hacer un baño de ruda",
    "baño de ruda y sal gruesa",
    "ruda para la envidia",
  ],
  sumario: [
    { id: "la-ruda", titulo: "La ruda" },
    { id: "para-que-sirve", titulo: "Para qué sirve" },
    { id: "como-se-prepara", titulo: "Paso a paso" },
    { id: "ruda-y-sal", titulo: "Con sal gruesa" },
    { id: "cuidados", titulo: "Cuidados" },
    { id: "perguntas", titulo: "Preguntas frecuentes" },
  ],
  faq: [
    {
      q: "¿Para qué sirve el baño de ruda?",
      a: "En la tradición de los baños de hierbas, la ruda se usa para alejar las malas energías, la envidia y el mal de ojo. Muchas personas lo hacen después de una mala racha, de una discusión o antes de empezar algo nuevo.",
    },
    {
      q: "¿Se puede hacer el baño de ruda con ruda seca?",
      a: "Sí. Con ruda seca basta con la mitad de la cantidad, porque concentra más el aroma. Se prepara igual: se hierve entre 10 y 15 minutos y se deja entibiar.",
    },
    {
      q: "¿Cada cuánto se puede hacer el baño de ruda?",
      a: "No conviene hacerlo todos los días, porque la ruda es una hierba fuerte. Lo habitual es hacerlo cuando se siente la necesidad y, después, terminar con un baño dulce.",
    },
    {
      q: "¿Las embarazadas pueden hacer el baño de ruda?",
      a: "No. Por tradición la ruda se usó como abortiva, así que si estás embarazada o crees que podrías estarlo, lo mejor es dejarla fuera de todo, también de los baños.",
    },
  ],
  produto: {
    id: "proteccion-amor-prosperidad-hierbas-es",
    eyebrow: "Para protegerte a ti y a tu casa",
    titulo: "Los baños de protección y mucho más",
    texto:
      "La ruda, el sahumerio, la caña con ruda y los baños para limpiar, atraer el amor y la prosperidad, con fotos reales y los cuidados de siempre.",
    botao: "Ver el e-book",
  },
  orderBump: {
    id: "proteccion-amor-prosperidad-hierbas-es",
    eyebrow: "Después de limpiar, endulza",
    texto:
      "El baño de ruda es solo el comienzo. En el e-book están los baños para limpiar, los de protección para ti y para tu casa, y los dulces que se hacen después: amor, prosperidad y las fechas de cada uno.",
  },
  Corpo,
};
