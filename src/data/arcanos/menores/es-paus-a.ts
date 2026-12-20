import type { ArcanoReflexao, ArcanoTexto } from "../types";

// Textos originales en español (Latinoamérica). Palo de Bastos, del As al Siete (cartas 22 a 28).
export const TEXTOS_ES_PAUS_A: Record<number, ArcanoTexto> = {
  22: {
    palavrasChave: ["Inspiración", "Nuevo proyecto", "Energía creativa", "Iniciativa", "Potencial", "Entusiasmo"],
    palavrasInvertida: ["Falta de motivación", "Retrasos", "Idea sin rumbo", "Energía bloqueada"],
    resumo:
      "As de Bastos: la chispa de un comienzo. Una idea llena de energía, ganas de crear y valor para sacar un proyecto adelante.",
    cena:
      "Una mano sale de una nube gris en el lado derecho de la carta y sostiene un bastón de madera viva del que brotan hojas verdes. Algunas hojas se desprenden y caen por el aire como chispas. Abajo se extiende un paisaje sereno: un río que serpentea, árboles, colinas verdes y un castillo en lo alto de una loma lejana. La mano que llega del cielo indica un regalo, una oportunidad que se ofrece. El bastón que florece muestra que la idea está viva y lista para crecer, y el castillo a lo lejos es la meta que puede alcanzar.",
    significado: [
      "Cada As es la semilla pura de su palo, y el palo de Bastos es el del fuego: voluntad, creatividad, acción. Por eso el As de Bastos es uno de los comienzos más animados del tarot. Aparece cuando se enciende una idea, cuando llega una invitación o cuando sientes ese impulso de crear algo que todavía no existe. Es energía nueva que llega, y quiere movimiento.",
      "La carta no promete el proyecto terminado, sino el potencial para lograrlo. Como toda chispa, este entusiasmo necesita leña para convertirse en hoguera: tiempo, enfoque y un primer gesto concreto. Si tu energía andaba baja, el As te devuelve las ganas. Aprovecha mientras la llama está alta y dale forma a lo que pide nacer.",
    ],
    invertida:
      "Invertido, el As de Bastos muestra una chispa que no prende. La idea existe, pero falta energía para empezar, o el comienzo se pospone tantas veces que las ganas se enfrían. También puede señalar un entusiasmo demasiado disperso: muchos planes a la vez y ninguno avanza. A veces es simple cansancio, y la llama necesita descanso antes de volver. La carta te pide descubrir qué está sofocando tu fuego y elegir una sola idea para reavivarlo.",
    amor:
      "En el amor, el As de Bastos trae pasión y mariposas en el estómago. Si estás sin pareja, puede anunciar una atracción fuerte y repentina, de esas que despiertan las ganas de arriesgarse. En una relación, sopla un aire nuevo: deseo renovado, planes juntos, ganas de hacer cosas distintas. Recuerda que el fuego nuevo arde rápido. Para que esta llama dure, necesita cuidado diario y no solo grandes momentos.",
    trabalho:
      "En el trabajo, es una de las mejores cartas para empezar: un proyecto propio, una propuesta, un curso, una idea de negocio que por fin toma forma. Favorece a quien crea, emprende y toma la iniciativa. En el dinero, muestra oportunidades que nacen, aunque todavía son semillas. El resultado llega con trabajo, no de un día para otro. Anota la idea, haz una primera prueba y observa cómo responde el mercado.",
    bemEstar:
      "En el bienestar, el As de Bastos devuelve vitalidad y ganas de vivir. Es un buen momento para canalizar esa energía en algo que te dé placer, como bailar, crear con las manos o empezar una práctica nueva. Solo cuida de no gastar todo tu fuego de una vez.",
    conselho:
      "Dile que sí a la idea que se encendió en ti. No esperes el momento perfecto: da un primer paso concreto mientras las ganas están calientes y alimenta esa llama con un poco de acción cada día.",
    simOuNao: {
      resposta: "sim",
      texto:
        "El As de Bastos responde que sí con entusiasmo, sobre todo para empezar proyectos y seguir una inspiración. Es un sí que pide actuar pronto.",
    },
  },
  23: {
    palavrasChave: ["Planificación", "Decisión", "Visión de futuro", "Ambición", "Elegir el camino"],
    palavrasInvertida: ["Miedo a lo desconocido", "Indecisión", "Planes que no avanzan", "Zona de confort"],
    resumo:
      "Dos de Bastos: el momento de mirar el horizonte y decidir. Ya tienes una base; ahora toca elegir hacia dónde llevar tu energía.",
    cena:
      "Un hombre con manto rojo y sombrero oscuro está en lo alto de las murallas de un castillo. En la mano derecha sostiene un globo terráqueo y en la izquierda, un bastón. Otro bastón está sujeto a la pared a su lado. Mira lejos, sobre el mar, los campos y las montañas. En el muro se ve una cruz de rosas rojas y lirios blancos, símbolo del deseo unido a la pureza de intención. El globo muestra que el mundo está en sus manos, y el bastón fijo es lo que ya conquistó y debe decidir si deja atrás.",
    significado: [
      "El número dos habla de elección y de dualidad, y en el palo del fuego eso se convierte en una pregunta práctica: ¿qué hacer con la energía que nació en el As? La carta muestra a alguien que ya tiene seguridad, un castillo, un lugar, pero siente que el mundo es más grande que esas murallas. Es la etapa de planear, imaginar caminos y sopesar posibilidades.",
      "El Dos de Bastos aparece cuando estás entre quedarte en lo conocido y partir hacia algo más amplio. No es momento de actuar por impulso ni de quedarte mirando el horizonte para siempre. Es momento de trazar un plan. La carta recuerda que la visión sin decisión se queda en sueño, y que el próximo paso depende de tu elección.",
    ],
    invertida:
      "Invertido, el Dos de Bastos muestra a alguien que planea y planea sin moverse de su sitio. El miedo a lo desconocido habla más fuerte, y la seguridad de las murallas se vuelve una prisión. También puede señalar una elección hecha sin pensar o planes tan vagos que nunca se convierten en acción. A veces sabes a dónde quieres ir, pero esperas garantías que no existen. La carta pide valor para decidir sin tenerlo todo resuelto y aceptar que todo camino tiene algún riesgo.",
    amor:
      "En el amor, el Dos de Bastos habla de elecciones y de futuro. En una relación, puede mostrar el momento de conversar sobre planes: vivir juntos, cambiar de ciudad, dar el siguiente paso. Si estás sin pareja, indica la duda entre seguir como estás o abrir espacio a alguien. También puede aparecer el dilema entre dos personas o entre el amor y otra meta. El consejo es mirar con honestidad qué quieres construir.",
    trabalho:
      "En el trabajo, la carta favorece la planificación a largo plazo: expandir un negocio, buscar clientes en otros lugares, pensar en un cambio de carrera o estudiar en el extranjero. Tienes recursos y experiencia, pero necesitas decidir cómo usarlos. En el dinero, pide estrategia antes de gastar o invertir. Haz cuentas, compara opciones y define una meta clara. La ambición está bien; lo que falta es el mapa.",
    bemEstar:
      "En el bienestar, el Dos de Bastos pide atención a la inquietud que aparece cuando sientes que la vida se quedó pequeña. En lugar de exigirte, convierte esa sensación en un plan. Escribir metas, caminar pensando en el futuro y hablar con alguien de confianza ayudan a calmar la mente.",
    conselho:
      "Mira el horizonte y decide hacia dónde quieres ir. Haz un plan sencillo, con un primer paso y una fecha, y no dejes que la comodidad de hoy tome la decisión por ti.",
    simOuNao: {
      resposta: "talvez",
      texto:
        "El Dos de Bastos responde tal vez: el resultado depende de una decisión que todavía es tuya. Con planificación y valor para elegir, la respuesta tiende a ser sí.",
    },
  },
  24: {
    palavrasChave: ["Expansión", "Progreso", "Visión amplia", "Primeros resultados", "Oportunidades", "Confianza"],
    palavrasInvertida: ["Retrasos", "Frustración", "Falta de visión", "Obstáculos en el camino"],
    resumo:
      "Tres de Bastos: tus planes salen al mundo. Llegan los primeros resultados y el horizonte se abre para crecer todavía más.",
    cena:
      "Un hombre, visto de espaldas, está en lo alto de un acantilado con tres bastones clavados en la tierra a su alrededor. Sostiene uno de ellos y contempla el mar dorado que se extiende abajo, donde navegan algunos barcos. Viste un manto rojo y verde, y todo el cielo tiene un tono amarillo, color del fuego y de la conciencia. Los barcos son los planes que ya puso en marcha y que ahora siguen su viaje. Ya no está decidiendo, como en el Dos: está esperando y acompañando lo que sembró.",
    significado: [
      "El número tres es el de la expansión: después de la elección del Dos, algo nace y empieza a crecer. En el palo de Bastos, eso significa ver cómo tu energía gana alcance. La carta aparece cuando un proyecto sale del papel y da las primeras señales de resultado, cuando amplías tus contactos o cuando descubres que puedes llegar más lejos de lo que imaginabas.",
      "El Tres de Bastos también habla de paciencia activa. Los barcos están en el mar y no controlas el viento, pero puedes mantenerte alerta y prepararte para recibir lo que viene. Es una carta de visión amplia, de quien piensa en grande y ve oportunidades donde otros solo ven distancia. El momento pide confianza en lo que ya pusiste en movimiento.",
    ],
    invertida:
      "Invertido, el Tres de Bastos muestra barcos que tardan en llegar. Los planes avanzan, pero aparecen retrasos, imprevistos o resultados menores de lo esperado. La frustración puede empujarte a rendirte demasiado pronto. También puede señalar falta de visión: pensar en pequeño, no ver más allá del problema inmediato o no haber planeado lo suficiente. La carta pide revisar la ruta con calma, ajustar lo necesario y no confundir demora con fracaso.",
    amor:
      "En el amor, el Tres de Bastos habla de una relación que crece y mira hacia adelante. Las parejas pueden hacer planes más grandes, como viajes, mudanzas o proyectos en común. Las relaciones a distancia también se ven favorecidas. Si estás sin pareja, la carta te invita a ampliar tu círculo y conocer gente de lugares distintos. A veces el amor te espera fuera de tu puerto de siempre.",
    trabalho:
      "En el trabajo, es una carta de crecimiento: el proyecto avanza, aparecen los primeros clientes, surgen alianzas u oportunidades en otras ciudades e incluso en otros países. Exportar, vender por internet y ampliar tu campo de acción ganan fuerza. En el dinero, muestra que empiezan a llegar los frutos de un esfuerzo anterior. Sigue invirtiendo en lo que funcionó y mantén los ojos abiertos a nuevas rutas.",
    bemEstar:
      "En el bienestar, el Tres de Bastos te invita a respirar con calma mientras esperas resultados. La ansiedad no hace que el barco llegue antes. Celebra los pequeños avances, mira a lo lejos de vez en cuando, literalmente, y recuerda que ya hiciste tu parte.",
    conselho:
      "Confía en lo que ya pusiste en marcha y piensa en grande. Acompaña tus proyectos con atención, prepárate para las oportunidades que lleguen y no te rindas solo porque el resultado todavía está en camino.",
    simOuNao: {
      resposta: "sim",
      texto:
        "El Tres de Bastos responde que sí, sobre todo en temas de expansión, viajes y proyectos en curso. Puede tomar algo de tiempo, pero el movimiento es favorable.",
    },
  },
  25: {
    palavrasChave: ["Celebración", "Hogar", "Armonía", "Logro", "Comunidad", "Estabilidad"],
    palavrasInvertida: ["Conflictos en casa", "Inestabilidad", "Falta de apoyo", "Celebración aplazada"],
    resumo:
      "Cuatro de Bastos: fiesta y llegada. Un logro que merece celebrarse, un hogar acogedor y la alegría de compartirlo con quienes amas.",
    cena:
      "Cuatro bastones clavados en el suelo sostienen una guirnalda de flores, frutas y cintas, y forman una especie de portal festivo. Justo detrás, dos mujeres alzan ramos de flores sobre la cabeza, como quien celebra. Más al fondo, otras personas se reúnen cerca de un castillo y de un puente. El cielo amarillo le da a la escena un aire de alegría y calidez. Los cuatro bastones son la estructura firme que se construyó, la guirnalda es la recompensa y el castillo representa el hogar y la seguridad. Todo invita a entrar y festejar.",
    significado: [
      "El número cuatro trae estabilidad, como la mesa que se sostiene sobre cuatro patas. En el palo de Bastos, esa estabilidad llega llena de calor: es la energía del fuego que encuentra un lugar donde vivir. La carta aparece cuando se completa una etapa importante y es hora de celebrar. Puede ser una mudanza, una boda, una graduación o un proyecto que por fin se consolidó.",
      "El Cuatro de Bastos también habla de pertenencia. Muestra la alegría que se multiplica al compartirse, el valor de la familia, de los amigos y de la comunidad. Es una pausa merecida en medio del camino, un momento para reconocer todo lo que ya construiste antes de seguir. No es el final del viaje, pero sí un gran lugar para tomar aire.",
    ],
    invertida:
      "Invertido, el Cuatro de Bastos muestra que la fiesta no está completa. Puede haber tensiones en casa, desencuentros familiares o la sensación de no pertenecer al lugar donde estás. También puede señalar un logro que no te permites celebrar, como si nada fuera suficiente. En algunos casos, habla de una celebración aplazada o de planes de mudanza que se estancaron. La carta te pide cuidar las bases y encontrar motivos sinceros para agradecer.",
    amor:
      "En el amor, el Cuatro de Bastos es una de las cartas más felices. Puede anunciar compromiso, boda, vivir juntos o simplemente una etapa de mucha armonía en pareja. Si estás sin pareja, muestra encuentros en fiestas y reuniones con amigos, y la oportunidad de conocer a alguien en un ambiente relajado. En todos los casos, la carta valora el amor que se siente como hogar, con seguridad y alegría.",
    trabalho:
      "En el trabajo, la carta indica una meta alcanzada y un ambiente de cooperación. Es momento de reconocer el esfuerzo del equipo, celebrar el cierre de un proyecto o festejar un ascenso. También favorece los negocios relacionados con el hogar, los eventos y la hospitalidad. En el dinero, muestra una etapa estable, con la seguridad suficiente para disfrutar un poco sin culpa. Ahorra una parte, pero no olvides celebrar.",
    bemEstar:
      "En el bienestar, el Cuatro de Bastos recuerda que la alegría también es cuidado. Reunir a personas queridas, hacer tu casa más acogedora y celebrar pequeñas victorias le hacen bien al corazón. Permítete descansar sobre lo que ya lograste, sin pensar enseguida en la siguiente tarea.",
    conselho:
      "Detente y celebra. Reconoce el camino que recorriste, llama a las personas que estuvieron a tu lado y convierte tu casa, o tu momento, en un lugar de alegría y acogida.",
    simOuNao: {
      resposta: "sim",
      texto:
        "El Cuatro de Bastos responde que sí con alegría, sobre todo en preguntas sobre hogar, familia, pareja y logros. Es un sí que pide celebración.",
    },
  },
  26: {
    palavrasChave: ["Conflicto", "Competencia", "Desacuerdo", "Choque de ideas", "Desafío"],
    palavrasInvertida: ["Evitar conflictos", "Tensión oculta", "Acuerdo", "Fin de una pelea"],
    resumo:
      "Cinco de Bastos: disputa y choque de voluntades. Muchas ideas a la vez y el reto de convertir el conflicto en crecimiento.",
    cena:
      "Cinco muchachos, cada uno vestido de un color distinto, levantan bastones y parecen pelear. Pero si miras con atención, nadie está herido, y la escena recuerda más a un entrenamiento, un juego o una discusión acalorada que a una batalla. Están en un terreno abierto, bajo un cielo azul. Cada bastón apunta hacia un lado, y eso es justamente lo que la carta muestra: muchas voluntades sin una dirección común. Las ropas distintas hablan de puntos de vista diferentes, todos llenos de energía y ninguno dispuesto a ceder.",
    significado: [
      "El número cinco es el de la inestabilidad, el momento en que se sacude el equilibrio del cuatro. En el palo de Bastos, eso se convierte en un choque de energías: opiniones, egos y ambiciones que se enfrentan. La carta aparece en etapas de competencia, de discusiones en el trabajo o en casa, o cuando muchas personas quieren cosas distintas al mismo tiempo.",
      "Pese al ambiente tenso, el Cinco de Bastos no es una carta de destrucción. Muestra un conflicto que puede enseñar mucho. La disputa obliga a cada quien a defender lo que piensa, pone a prueba tu fuerza y revela lo que de verdad importa. También puede señalar una confusión interna, con deseos que tiran hacia lados opuestos. El reto es encontrar una dirección, escuchar y elegir dónde vale la pena luchar.",
    ],
    invertida:
      "Invertido, el Cinco de Bastos puede mostrar dos situaciones. En la primera, el conflicto está terminando: las partes empiezan a entenderse y la energía vuelve a tener una dirección común. En la segunda, la pelea solo está escondida: la gente evita el tema, se traga lo que siente y la tensión crece por debajo. La carta te pide observar cuál de las dos está ocurriendo y tener el valor de hablar con honestidad, sin necesidad de ganar.",
    amor:
      "En el amor, el Cinco de Bastos indica roces: discusiones por pequeñeces, luchas de poder o dificultad para llegar a acuerdos. No toda pelea es señal de final; a veces muestra que a los dos todavía les importa. Si estás sin pareja, puede hablar de competencia por alguien o de confusión sobre lo que quieres. El secreto es cambiar las ganas de ganar por las ganas de entender.",
    trabalho:
      "En el trabajo, la carta muestra un ambiente competitivo: rivales fuertes, colegas que se disputan el espacio, reuniones donde todos hablan y nadie escucha. Puede ser estimulante si la disputa trae mejores ideas, y agotador si se vuelve una pelea de egos. En el dinero, pide cuidado con las decisiones tomadas en el calor de una discusión. Ordena tus prioridades, defiende tu postura con claridad y busca puntos en común.",
    bemEstar:
      "En el bienestar, el Cinco de Bastos pide atención a la energía que se va en discusiones y tensiones. Descargar ese fuego en movimiento, como deporte, baile o una caminata rápida, ayuda a despejar la mente. También conviene elegir tus batallas: no todo necesita tu respuesta.",
    conselho:
      "Antes de entrar en la próxima disputa, pregúntate si vale tu energía. Escucha los otros lados, di lo que piensas con claridad y busca una meta que una a las personas en lugar de separarlas.",
    simOuNao: {
      resposta: "nao",
      texto:
        "El Cinco de Bastos tiende a responder que no, o al menos no por ahora. Hay demasiados conflictos y opiniones en juego, y conviene resolverlos antes de seguir.",
    },
  },
  27: {
    palavrasChave: ["Victoria", "Reconocimiento", "Éxito", "Confianza en ti", "Liderazgo"],
    palavrasInvertida: ["Falta de reconocimiento", "Inseguridad", "Orgullo excesivo", "Caída tras el éxito"],
    resumo:
      "Seis de Bastos: la carta de la victoria y el reconocimiento. Tu esfuerzo se nota, la gente lo ve y vuelves a casa con la frente en alto.",
    cena:
      "Un hombre con una corona de laurel en la cabeza monta un caballo blanco cubierto por un manto verde. Sostiene un bastón adornado con otra corona de laurel, y a su alrededor varias personas a pie levantan sus propios bastones y acompañan el desfile. El cielo es azul y despejado. El laurel es el antiguo símbolo de la victoria, el caballo blanco habla de fuerza y pureza de propósito, y la multitud muestra que el logro fue visto y celebrado. No ganó solo: hay gente a su lado.",
    significado: [
      "El número seis trae armonía después de la turbulencia del cinco. En el palo de Bastos, eso aparece como victoria: la disputa terminó y alguien salió adelante. La carta surge cuando por fin se reconoce tu esfuerzo, ya sea con un ascenso, un elogio público, un proyecto aprobado o simplemente la sensación de haber superado un reto difícil.",
      "El Seis de Bastos también habla de confianza en ti. Es la etapa en la que crees más en ti y los demás lo perciben. Ese brillo inspira a quienes te rodean y puede ponerte en un lugar de liderazgo. La carta recuerda, eso sí, que el reconocimiento vale cuando nace del trabajo hecho, y que conviene agradecer a quienes caminaron contigo hasta aquí.",
    ],
    invertida:
      "Invertido, el Seis de Bastos muestra un éxito que no llega o que nadie ve. Te esfuerzas, cumples, y parece que nadie lo nota. Eso puede generar inseguridad y la sensación de que nada es suficiente. En otro sentido, la carta puede hablar de orgullo excesivo, de quien depende demasiado de los aplausos o se deslumbra con una victoria y olvida seguir avanzando. La invitación es reconocer tu propio valor sin depender solo de la mirada ajena.",
    amor:
      "En el amor, el Seis de Bastos trae confianza y orgullo por la relación. Las parejas viven una buena etapa, con logros compartidos y ganas de mostrarle al mundo lo que construyeron. Si estás sin pareja, la carta indica un momento de autoestima alta, y eso atrae miradas. También puede mostrar que alguien te admira más de lo que imaginas. Deja que ese brillo se vea, sin necesidad de demostrar nada.",
    trabalho:
      "En el trabajo, es una carta excelente: reconocimiento, ascenso, metas cumplidas, un proyecto que destaca o una victoria frente a la competencia. Tu nombre gana fuerza y la gente empieza a confiar en tu trabajo. En el dinero, indica buenos resultados y una recompensa por el esfuerzo. Aprovecha el momento para negociar, mostrar lo que haces y consolidar tu posición.",
    bemEstar:
      "En el bienestar, el Seis de Bastos te invita a alegrarte por tus logros sin culpa. Recibir un elogio con un simple gracias ya es un ejercicio de autoestima. Cuida también de no poner todo tu valor en manos de la aprobación ajena.",
    conselho:
      "Asume tus victorias con orgullo y gratitud. Muestra lo que hiciste, acepta el reconocimiento con el corazón abierto y usa esa confianza para inspirar y levantar a quienes están a tu lado.",
    simOuNao: {
      resposta: "sim",
      texto:
        "El Seis de Bastos responde que sí, con sabor a victoria. Es una señal favorable para exámenes, entrevistas, competencias y proyectos que buscan aprobación.",
    },
  },
  28: {
    palavrasChave: ["Defensa", "Valor", "Perseverancia", "Tomar posición", "Desafío", "Firmeza"],
    palavrasInvertida: ["Cansancio de luchar", "Inseguridad", "Rendición", "Sobrecarga"],
    resumo:
      "Siete de Bastos: defender lo que es tuyo. Mantener tu posición con valor, incluso cuando parece que mucha gente está en tu contra.",
    cena:
      "Un joven de túnica verde está en lo alto de una colina y sostiene un bastón con ambas manos, en posición de defensa. Debajo de él, seis bastones se alzan en su dirección, pero no vemos quién los sostiene. Fíjate en sus pies: lleva un calzado distinto en cada uno, señal de que lo tomaron por sorpresa y se levantó a toda prisa. El terreno alto muestra que tiene ventaja, y los seis bastones representan las presiones, las críticas y los desafíos que llegan desde todos lados.",
    significado: [
      "El número siete habla de evaluación y de prueba: después de la victoria del seis, llega el momento de sostener lo conquistado. En el palo de Bastos, eso significa defender tus ideas, tu espacio y tus decisiones. La carta aparece cuando necesitas tomar posición con firmeza frente a críticas, competencia o personas que cuestionan tu camino.",
      "El Siete de Bastos es una carta de valor. Muestra que estás en terreno alto: tienes experiencia, argumentos y motivos para creer en lo que haces. La lucha puede cansar, pero no está perdida. Lo importante es saber qué vale la pena defender y no dejarte intimidar. Quien cree en su propio camino encuentra fuerza incluso bajo presión. No necesitas responder a todo, solo cuidar lo esencial.",
    ],
    invertida:
      "Invertido, el Siete de Bastos muestra el cansancio de quien lleva mucho tiempo luchando. Las presiones parecen demasiado grandes, la duda crece y aparecen las ganas de dejarlo todo o de ceder solo para tener paz. También puede señalar una defensa exagerada: ver ataques donde no los hay, pelear por todo y no poder escuchar. La carta te pide elegir tus batallas, pedir ayuda cuando la necesites y recordar por qué empezaste a defender aquello.",
    amor:
      "En el amor, el Siete de Bastos puede mostrar la necesidad de proteger la relación de interferencias, como opiniones de la familia, celos o competencia. También habla de defender tus propios límites dentro de la pareja. Si estás sin pareja, indica firmeza en lo que quieres y la decisión de no aceptar menos de lo que mereces. Solo cuida que la protección no se vuelva una muralla que aleje a quien llega con buenas intenciones.",
    trabalho:
      "En el trabajo, la carta muestra un escenario de competencia o de presión: colegas que cuestionan tus ideas, competidores que llegan, plazos que exigen resistencia. Puedes mantener tu posición si confías en tu experiencia y te preparas bien. En el dinero, pide firmeza para proteger lo que construiste, sin ceder a propuestas que no tienen sentido. La palabra clave es perseverancia.",
    bemEstar:
      "En el bienestar, el Siete de Bastos pide atención al desgaste de vivir a la defensiva. Estar siempre en alerta cansa. Reserva momentos en los que puedas bajar la guardia, con personas y lugares seguros, y recuerda que pedir apoyo también es un acto de fuerza.",
    conselho:
      "Mantente firme en lo que crees, aunque haya ruido a tu alrededor. Elige con cuidado las batallas que valen tu energía, prepara tus argumentos y no abandones tu lugar solo porque alguien intentó empujarte.",
    simOuNao: {
      resposta: "sim",
      texto:
        "El Siete de Bastos responde que sí, pero es un sí que exige esfuerzo. Si mantienes tu posición y no te rindes ante las dificultades, el resultado tiende a ser favorable.",
    },
  },
};

// Mensaje de la carta y preguntas de autoconocimiento (español, Latinoamérica). Cartas 22 a 28.
export const REFLEXOES_ES_PAUS_A: Record<number, ArcanoReflexao> = {
  22: {
    mensagem:
      "Hay una idea que vuelve a ti en los momentos más inesperados: en la ducha, en el autobús, justo antes de dormir. No aparece por casualidad. Es tu fuego pidiendo paso. Mucha gente espera sentirse lista para empezar, pero esa sensación suele llegar después del primer gesto, no antes. No necesitas saber cómo termina la historia para escribir la primera línea. Toma esa chispa mientras todavía está caliente. Hoy, reserva quince minutos, escribe la idea en una hoja y anota el primer paso posible para hacerla realidad.",
    perguntas: [
      "¿Qué idea ha vuelto a tu mente con insistencia en las últimas semanas?",
      "¿Qué enciende tu energía, incluso en los días más comunes?",
      "¿Qué excusa sueles usar para posponer tus comienzos?",
    ],
  },
  23: {
    mensagem:
      "Desde donde estás se ve más lejos de lo que crees. Construiste una base, aprendiste mucho, ganaste cierta seguridad. Y justo por eso sientes esa inquietud de quien sabe que puede ir más allá. No es ingratitud con lo que tienes. Es el crecimiento pidiendo espacio. Soñar con el horizonte es hermoso, pero el horizonte no viene hasta ti por su cuenta: espera una elección. Hoy, escribe dos posibilidades que tienes en mente, anota una ventaja y un miedo de cada una, y marca la que más hace vibrar tu pecho.",
    perguntas: [
      "¿Qué has logrado que quizás estés usando como excusa para no ir más allá?",
      "Si pudieras elegir cualquier dirección para los próximos dos años, ¿cuál sería?",
      "¿Qué garantía esperas antes de decidir, y existe de verdad?",
    ],
  },
  24: {
    mensagem:
      "Has hecho más de lo que sueles reconocer. ¿Recuerdas cuando ese plan era solo una idea suelta? Ahora está en el mar, navegando, aunque todavía no haya llegado a puerto. Esta etapa intermedia pide un tipo especial de valor: confiar sin ver el final. Es tentador traer los barcos de vuelta al primer viento en contra, pero crecer también es sostener la espera. Mira a lo lejos y nota cuánto se ha ampliado tu mundo. Hoy, haz una lista de todo lo que pusiste en marcha este año y léela en voz alta.",
    perguntas: [
      "¿Qué proyecto tuyo ya está en marcha y merece más confianza de tu parte?",
      "¿En qué área has pensado en pequeño, y qué cambiaría si pensaras en grande?",
      "¿Cómo sueles vivir la espera entre el esfuerzo y el resultado?",
    ],
  },
  25: {
    mensagem:
      "¿Cuántas victorias dejaste pasar sin un solo brindis? Nos acostumbramos a saltar directo a la siguiente meta, como si detenerse fuera perder el tiempo. Pero celebrar no es vanidad: es la manera en que el corazón registra que el esfuerzo valió la pena. Sin ese registro, todo se vuelve obligación y el fuego se va apagando. Mira atrás y observa lo que levantaste, ladrillo a ladrillo, y quién sostuvo la escalera contigo. Hoy, elige un logro reciente, por pequeño que parezca, y celébralo con alguien que quieres.",
    perguntas: [
      "¿Qué logro tuyo merecía una celebración que nunca llegó?",
      "¿Con quién te sientes realmente en casa, y cuándo fue la última vez que se lo dijiste?",
      "¿Qué hace que un lugar se sienta como hogar para ti?",
    ],
  },
  26: {
    mensagem:
      "No toda discusión es señal de que algo salió mal. Algunas son el roce necesario para que aparezca una idea mejor. El problema empieza cuando el objetivo deja de ser resolver y pasa a ser ganar. Observa cómo se pone tu cuerpo en una pelea: hombros tensos, respiración corta, la respuesta lista antes de que el otro termine de hablar. Ese es el fuego ardiendo hacia el lado equivocado. Puedes defender lo que crees y, al mismo tiempo, escuchar de verdad. En tu próxima conversación difícil, haz una pregunta sincera antes de dar tu opinión.",
    perguntas: [
      "¿En qué disputa estás gastando una energía que podría ir a otra parte?",
      "Cuando discutes, ¿sueles querer entender o querer ganar?",
      "¿Qué conflicto interno te está tirando hacia dos lados a la vez?",
    ],
  },
  27: {
    mensagem:
      "¿Cuándo fue la última vez que aceptaste un elogio sin restarle valor a lo que hiciste? Mucha gente responde a una felicitación con un \"fue suerte\" o un \"no fue nada\", como si brillar fuera peligroso. Pero esconder tus logros no te hace más humilde: solo apaga una luz que podría inspirar a otras personas. Trabajaste para llegar hasta aquí. Puedes desfilar, sí, con gratitud por quienes caminaron a tu lado. Hoy, escribe tres cosas que hiciste bien este mes y cuéntale una de ellas a alguien, sin pedir disculpas.",
    perguntas: [
      "¿Qué logro tuyo sueles minimizar cuando alguien lo menciona?",
      "¿Cuánto de tu valor depende hoy de la aprobación de los demás?",
      "¿Quién estuvo a tu lado en tus victorias y merece escuchar un gracias?",
    ],
  },
  28: {
    mensagem:
      "Defender aquello en lo que crees puede ser solitario. A veces parece que todo el mundo tiene una opinión sobre tu camino, y cada comentario llega como un bastón que sube desde abajo. Pero fíjate dónde estás: en lo alto. Conoces el terreno, sabes por qué elegiste quedarte ahí y ya atravesaste cosas difíciles antes. Firmeza no es rigidez; es recordar tus propias razones cuando la presión aumenta. No toda crítica merece respuesta. Hoy, escribe en una frase lo que estás defendiendo y por qué es importante para ti.",
    perguntas: [
      "¿Qué estás defendiendo en este momento, y por qué?",
      "¿Qué crítica te has tomado demasiado en serio, aunque venga de alguien que no conoce tu camino?",
      "¿En qué situación necesitas ayuda y sigues insistiendo en luchar sin apoyo?",
    ],
  },
};
