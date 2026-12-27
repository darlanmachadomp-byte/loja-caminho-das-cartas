import Link from "next/link";
import { bloco, h2, h3, link, p } from "@/components/artigos/estilos";
import FotoArtigo from "@/components/artigos/FotoArtigo";
import type { Artigo } from "../types";

const EBOOK = "/produto/proteccion-amor-prosperidad-hierbas-es";

const Pasos = ({ pasos }: { pasos: string[] }) => (
  <ol className="flex flex-col gap-4">
    {pasos.map((paso, i) => (
      <li key={i} className="flex items-start gap-4">
        <span className="shrink-0 w-8 h-8 rounded-full bg-violet-soft text-violet text-sm font-bold inline-flex items-center justify-center">
          {i + 1}
        </span>
        <span className="text-base sm:text-lg leading-relaxed text-ink pt-0.5">{paso}</span>
      </li>
    ))}
  </ol>
);

function Corpo() {
  return (
    <>
      <div id="hierbas-de-la-prosperidad" className={bloco}>
        <h2 className={h2}>Las tres hierbas de la prosperidad</h2>
        <p className={p}>
          Cuando se habla de baños para el dinero y el trabajo, casi siempre aparecen las mismas tres plantas: la
          albahaca, el laurel y el romero. Las tres se consiguen en cualquier mercado, son baratas y muchas personas
          las tienen en la cocina o en una maceta. No es casualidad que sean las de la prosperidad: son hierbas de la
          casa, de la mesa, de lo que se cuida todos los días.
        </p>
        <p className={p}>
          Son baños dulces, de los que atraen. Por eso la tradición aconseja hacerlos sobre un terreno limpio: si
          vienes de una mala racha, empieza con un baño de limpieza como{" "}
          <Link href="/articulos/bano-de-ruda" className={link}>
            el de ruda
          </Link>{" "}
          y, el mismo día o al siguiente, haz el de prosperidad.
        </p>
      </div>

      <div id="albahaca" className={bloco}>
        <h2 className={h2}>El baño de albahaca, para abrir caminos</h2>
        <p className={p}>
          La albahaca es la hierba dulce más querida. Se dice que abre caminos y atrae la buena suerte, y por eso se
          elige cuando uno empieza algo: un trabajo, un negocio, una mudanza, una entrevista. En muchas casas hay una
          planta de albahaca en la cocina o junto a la puerta.
        </p>
        <div className="flex flex-col gap-2">
          <h3 className={h3}>Cómo se hace</h3>
          <Pasos
            pasos={[
              "Pon un manojo de albahaca fresca en una olla con unos 2 litros de agua y deja hervir unos 10 minutos.",
              "Apaga el fuego y espera a que el agua quede tibia. Cuela las hojas.",
              "Después de tu ducha, echa el agua del cuello hacia abajo pensando en el camino que quieres abrir.",
            ]}
          />
        </div>
      </div>

      <div id="laurel" className={bloco}>
        <h2 className={h2}>El baño de laurel, para el dinero</h2>
        <FotoArtigo
          nome="banos-de-prosperidad-laurel"
          alt="Hojas de laurel secas de color verde claro sobre una superficie de piedra gris."
        />
        <p className={p}>
          El laurel es la hoja de la victoria y de la abundancia. Es la misma que se guarda en la billetera para que no
          falte el dinero, y en el baño se usa con esa intención: atraer ingresos, cerrar un buen trato, que las
          cuentas cierren. Muchas personas le suman una rama de canela, que da calor y se asocia con la atracción.
        </p>
        <div className="flex flex-col gap-2">
          <h3 className={h3}>Cómo se hace</h3>
          <Pasos
            pasos={[
              "Hierve unas hojas de laurel, frescas o secas, con una rama de canela si quieres, en unos 2 litros de agua durante 10 minutos.",
              "Deja entibiar, cuela y completa con agua fría si hace falta.",
              "Échalo del cuello hacia abajo, despacio, pensando en lo que quieres que llegue.",
            ]}
          />
        </div>
      </div>

      <div id="romero" className={bloco}>
        <h2 className={h2}>El baño de romero, para la prosperidad y el ánimo</h2>
        <FotoArtigo
          nome="banos-de-prosperidad-romero"
          alt="Manos que preparan ramas de romero fresco en una bandeja de madera, junto a dos cuencos con sal, sobre una mesa de mármol negro."
        />
        <p className={p}>
          El romero es una hierba que va y viene: aparece en los baños de limpieza y también en los de prosperidad.
          En este caso se usa por dos cosas que van juntas: la prosperidad y el ánimo, las ganas de seguir adelante
          cuando las cosas cuestan. Es buen baño para los lunes, para el comienzo de mes o para cuando uno
          siente que el trabajo le pesa.
        </p>
        <div className="flex flex-col gap-2">
          <h3 className={h3}>Cómo se hace</h3>
          <Pasos
            pasos={[
              "Hierve un buen puñado de romero fresco en unos 2 litros de agua entre 10 y 15 minutos.",
              "Deja entibiar, cuela las ramas y prueba la temperatura con la mano.",
              "Échalo del cuello hacia abajo y piensa en lo que quieres hacer crecer.",
            ]}
          />
        </div>
      </div>

      <div id="juntas" className={bloco}>
        <h2 className={h2}>¿Se pueden juntar las tres?</h2>
        <p className={p}>
          Sí. Muchas personas preparan un solo baño con albahaca, laurel y romero, un puñado de cada una, sobre todo
          para fechas especiales. Es una de las combinaciones preferidas para el baño dulce de fin de año, el que se
          hace después del amargo. Si quieres hacerlo así, mira{" "}
          <Link href="/articulos/banos-de-ano-nuevo-amargo-y-dulce" className={link}>
            cómo se hacen los baños de Año Nuevo
          </Link>
          .
        </p>
        <p className={p}>
          En cuanto al día, la tradición suele elegir el comienzo: el primer día del mes, un lunes, la luna nueva o
          creciente, o el día en que empieza un trabajo nuevo. Más que la fecha exacta, importa hacerlo con calma y
          sabiendo qué quieres atraer.
        </p>
      </div>

      <div id="cuidados" className={bloco}>
        <h2 className={h2}>Cuidados</h2>
        <ul className="flex flex-col gap-4">
          <li className={p}>
            <strong className="text-ink">No se bebe.</strong> Aunque sean hierbas de cocina, el agua del baño es para
            el cuerpo.
          </li>
          <li className={p}>
            <strong className="text-ink">Prueba primero en la piel.</strong> Moja un pedacito del brazo con el agua
            tibia. Si arde, pica o se pone roja, no lo uses.
          </li>
          <li className={p}>
            <strong className="text-ink">Cuida los ojos.</strong> El agua de romero y de laurel arde si entra en los
            ojos.
          </li>
          <li className={p}>
            <strong className="text-ink">El laurel, lejos de los animales.</strong> Si tienes perros o gatos, guarda
            las hojas donde no las alcancen.
          </li>
        </ul>
      </div>

      <div id="mas-banos" className={bloco}>
        <h2 className={h2}>Los baños de prosperidad y todos los demás</h2>
        <p className={p}>
          La albahaca, el laurel y el romero son el comienzo. Hay más baños para la prosperidad, y también para
          limpiar, para protegerse y para el amor, cada uno con sus hierbas y su momento del año.
        </p>
        <p className={p}>
          Están reunidos en el e-book{" "}
          <Link href={EBOOK} className={link}>
            Protección, amor y prosperidad con hierbas
          </Link>
          , con fotos reales de cada planta, lo que necesitas para cada baño, el paso a paso y las fechas en que se
          hacen con más ganas.
        </p>
      </div>
    </>
  );
}

export const banosDeProsperidad: Artigo = {
  lang: "es",
  slug: "banos-de-prosperidad-albahaca-laurel-romero",
  categoria: "Prosperidad",
  seoTitulo: "Baños de prosperidad con albahaca, laurel y romero",
  titulo: "Baños para la prosperidad con albahaca, laurel y romero",
  descricao:
    "Tres baños de hierbas para atraer dinero y buena suerte: albahaca para abrir caminos, laurel para el dinero y romero para el ánimo. Paso a paso y cuidados.",
  resumo:
    "Albahaca para abrir caminos, laurel para el dinero y romero para el ánimo: cómo se prepara cada baño, cómo juntarlos y en qué días se hacen.",
  imagem: {
    src: "/images/articulos/banos-de-prosperidad.webp",
    srcJpg: "/images/articulos/banos-de-prosperidad.jpg",
    alt: "Hojas frescas de albahaca de color verde intenso, vistas de cerca.",
    largura: 1200,
    altura: 630,
  },
  publicado: "2026-12-26",
  atualizado: "2026-12-26",
  minutosLeitura: 5,
  aviso:
    "Los baños de hierbas son una práctica tradicional y espiritual. No reemplazan la atención médica ni psicológica, ni el consejo financiero, y no deben beberse.",
  palavrasChave: [
    "baño de prosperidad",
    "baño de albahaca para la suerte",
    "baño de laurel para el dinero",
    "baño de romero para qué sirve",
    "baños para atraer dinero",
  ],
  sumario: [
    { id: "hierbas-de-la-prosperidad", titulo: "Las tres hierbas" },
    { id: "albahaca", titulo: "Albahaca" },
    { id: "laurel", titulo: "Laurel" },
    { id: "romero", titulo: "Romero" },
    { id: "juntas", titulo: "Las tres juntas" },
    { id: "perguntas", titulo: "Preguntas frecuentes" },
  ],
  faq: [
    {
      q: "¿Qué hierba se usa para atraer el dinero?",
      a: "En la tradición de los baños, las más usadas para la prosperidad son la albahaca, el laurel y el romero. El laurel es el más ligado al dinero, la albahaca a abrir caminos y el romero al ánimo.",
    },
    {
      q: "¿Para qué sirve el baño de romero?",
      a: "Se usa como baño de limpieza y también de prosperidad. En los baños de prosperidad se hace para recuperar el ánimo y las ganas, sobre todo al empezar el mes o un trabajo nuevo.",
    },
    {
      q: "¿Qué día se hace el baño de prosperidad?",
      a: "Suele elegirse un comienzo: el primer día del mes, un lunes, la luna nueva o creciente, o el día en que empieza algo nuevo.",
    },
    {
      q: "¿Se puede hacer el baño de albahaca con albahaca seca?",
      a: "Sí. Con hierbas secas basta con la mitad de la cantidad. Se prepara igual: se hierve, se deja entibiar y se cuela.",
    },
  ],
  produto: {
    id: "proteccion-amor-prosperidad-hierbas-es",
    eyebrow: "Para llamar la prosperidad",
    titulo: "Los baños de prosperidad y mucho más",
    texto:
      "Los baños con albahaca, laurel y romero, junto a los de limpieza, protección y amor, con fotos reales y los cuidados de siempre.",
    botao: "Ver el e-book",
  },
  orderBump: {
    id: "proteccion-amor-prosperidad-hierbas-es",
    eyebrow: "Para que la prosperidad no se quede en un baño",
    texto:
      "Todos los baños de prosperidad, y también los de limpieza, protección y amor, con lo que necesitas, el paso a paso, de dónde viene cada costumbre y las fechas en que se hacen.",
  },
  Corpo,
};
