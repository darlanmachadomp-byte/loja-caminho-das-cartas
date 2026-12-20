import type { ArcanoReflexao, ArcanoTexto } from "../types";

// Textos originales en español (Latinoamérica). Palo de Bastos, del Ocho al Rey (cartas 29 a 35).
export const TEXTOS_ES_PAUS_B: Record<number, ArcanoTexto> = {
  29: {
    palavrasChave: ["Velocidad", "Movimiento", "Noticias", "Impulso", "Viaje"],
    palavrasInvertida: ["Retrasos", "Demasiada prisa", "Energía estancada", "Malentendidos"],
    resumo:
      "El Ocho de Bastos habla de velocidad y noticias: todo se destraba, los planes toman ritmo y la vida te pide seguir el movimiento.",
    cena:
      "Ocho bastones cruzan el cielo en diagonal, todos en la misma dirección, como flechas a punto de tocar tierra. No hay nadie en la escena. Abajo, un río corre entre colinas verdes y, a lo lejos, se ve una casa en lo alto de una loma. Los bastones todavía echan hojas, señal de que la energía sigue viva. La ausencia de personas muestra que el movimiento ya fue lanzado y avanza por sí solo. El cielo despejado indica camino libre, y el río recuerda que todo fluye cuando nada lo bloquea.",
    significado: [
      "En el palo de Bastos, que es el fuego de la voluntad y la acción, el Ocho marca el instante en que la energía acumulada por fin se dispara. Después del esfuerzo, la espera y la preparación, las cosas empiezan a moverse solas. Llegan respuestas, aparecen mensajes, surgen invitaciones de golpe. Es una carta de ritmo acelerado, que suele anunciar etapas en las que pasa mucho en pocos días.",
      "También habla de enfoque. Los ocho bastones vuelan alineados, sin cruzarse, y eso dice mucho: la velocidad solo ayuda cuando la dirección está clara. El momento favorece las decisiones rápidas, los viajes, las conversaciones que estaban pendientes y los proyectos que necesitan un último empujón. La carta te pide estar listo para recibir lo que llega, sin perderte entre tantas cosas a la vez.",
    ],
    invertida:
      "Invertido, el Ocho de Bastos muestra el movimiento atascado. Puede ser un retraso que molesta, una respuesta que no llega o un plan que parecía seguro y de pronto se detiene. Otra lectura es la prisa: hacerlo todo corriendo, contestar sin pensar y terminar fallando el blanco. A veces señala mensajes mal interpretados y desencuentros. La carta pide paciencia con los tiempos de la vida y cuidado con lo que comunicas, para que la energía vuelva a fluir en la dirección correcta.",
    amor:
      "En el amor, el Ocho de Bastos trae conversaciones animadas, mensajes que llegan de la nada y una atracción que crece rápido. Si estás sin pareja, puede ser alguien que aparece y cambia el ánimo de tu semana. En una relación, sugiere un reencuentro, un viaje juntos o retomar planes que estaban detenidos. Solo cuida que el entusiasmo no salte etapas importantes para conocerse de verdad.",
    trabalho:
      "En el trabajo, la carta anuncia agilidad: propuestas que se confirman, plazos que avanzan, respuestas de clientes y oportunidades que piden reacción rápida. Es buen momento para enviar tu currículum, cerrar acuerdos y lanzar lo que ya estaba listo. En el dinero, puede indicar ingresos inesperados, pero también gastos impulsivos. Lleva una lista sencilla de prioridades para no perderte entre tantas tareas.",
    bemEstar:
      "En el bienestar, el Ocho de Bastos recuerda que tanta agitación cansa la mente. Aprovecha la buena energía, pero date pequeñas pausas durante el día para respirar y ordenar tus pensamientos. Apagar las notificaciones un rato también ayuda a mantener la calma en medio del ajetreo.",
    conselho:
      "Aprovecha el impulso. Responde lo que hay que responder, mueve lo que ya está listo y no pierdas de vista el objetivo. La velocidad es tu aliada mientras sepas hacia dónde quieres ir.",
    simOuNao: {
      resposta: "sim",
      texto:
        "El Ocho de Bastos responde que sí, y pronto. Las cosas tienden a resolverse rápido, siempre que estés listo para actuar cuando llegue la respuesta.",
    },
  },
  30: {
    palavrasChave: ["Resiliencia", "Perseverancia", "Última etapa", "Protección", "Valentía"],
    palavrasInvertida: ["Agotamiento", "Desconfianza excesiva", "Ganas de rendirse", "Defensa rígida"],
    resumo:
      "El Nueve de Bastos habla de resiliencia: has enfrentado mucho y estás cansado, pero la recta final está cerca. Cuida lo que construiste y sigue.",
    cena:
      "Un hombre con una venda en la cabeza sostiene un bastón con firmeza y mira de reojo, receloso, como quien espera un nuevo ataque. Detrás de él, ocho bastones clavados en el suelo forman una hilera, como una cerca. Al fondo, colinas verdes bajo un cielo claro. La venda muestra que ya salió herido de batallas anteriores. La cerca representa todo lo que defendió hasta aquí, y la mirada atenta revela a alguien marcado por la experiencia, pero todavía de pie.",
    significado: [
      "El Nueve es el número que llega justo antes del cierre de un ciclo, y en el palo de Bastos muestra la fuerza de quien ya gastó mucha energía y sigue firme. Has luchado por un proyecto, una relación o un sueño, y las marcas de esa lucha se notan. Aun así, la carta dice que rendirte ahora sería dejar escapar algo que está muy cerca de cumplirse.",
      "Habla del valor silencioso, el que no hace ruido pero no se dobla. También recuerda que la experiencia enseña: ya sabes dónde están los puntos débiles y puedes prepararte mejor. El cuidado está en no convertir la prudencia en desconfianza hacia todo y hacia todos. Guarda tu energía para lo que de verdad importa y confía en todo lo que ya resististe.",
    ],
    invertida:
      "Invertido, el Nueve de Bastos muestra a alguien al límite. El cansancio pesa más y las ganas de soltarlo todo aparecen con fuerza. También puede señalar una actitud demasiado defensiva, en la que cualquier acercamiento parece una amenaza y te cierras incluso ante quien quiere ayudar. La carta pide que reconozcas el agotamiento, aceptes apoyo y revises si todas las batallas que estás dando todavía valen el esfuerzo. Descansar ahora no es una derrota.",
    amor:
      "En el amor, el Nueve de Bastos puede mostrar a alguien que salió lastimado en el pasado y quedó con el corazón en guardia. Si estás sin pareja, pide abrirte poco a poco, sin bajar todas las defensas de golpe. En una relación, habla de una pareja que atravesó etapas difíciles y sigue unida. Conviene hablar de las heridas antiguas para que no decidan por el presente.",
    trabalho:
      "En el trabajo, la carta describe la recta final de un proyecto agotador, una etapa de presión o la defensa de un lugar que te costó mucho ganar. El mensaje es aguantar un poco más, porque el resultado está cerca. En el dinero, pide cautela y proteger lo que ya tienes, por ejemplo con un fondo para imprevistos. Evita decisiones grandes en el punto más alto del cansancio.",
    bemEstar:
      "En el bienestar, el Nueve de Bastos te pide respetar tu propio cansancio. La fuerza también consiste en saber detenerse para recuperar el aliento. Duerme bien, pide ayuda cuando la necesites y elige algo que calme la mente, como una caminata tranquila o unos minutos de silencio.",
    conselho:
      "Ya llegaste más lejos de lo que imaginabas. Cuida tus heridas, protege lo que conquistaste y da un paso más. La meta está más cerca de lo que el cansancio te deja ver.",
    simOuNao: {
      resposta: "sim",
      texto:
        "El Nueve de Bastos responde que sí, pero es un sí que pide perseverancia. El resultado llega para quien no se rinde en la última etapa.",
    },
  },
  31: {
    palavrasChave: ["Sobrecarga", "Responsabilidad", "Esfuerzo", "Fin de ciclo", "Compromiso"],
    palavrasInvertida: ["Alivio", "Delegar", "Soltar el peso", "Agotamiento"],
    resumo:
      "El Diez de Bastos habla de sobrecarga: llevas más de lo necesario. La meta está cerca, pero la carta pide repartir el peso y revisar tus decisiones.",
    cena:
      "Un hombre camina encorvado, abrazando diez bastones pesados que le tapan casi toda la cara. Avanza por un campo arado hacia una casa y unos árboles que se ven a lo lejos. No hay nadie que lo ayude. Los bastones juntos muestran responsabilidades acumuladas, y el rostro oculto revela que ya no ve bien el camino. La casa del fondo es el destino, cercano, pero todavía exige esfuerzo. El campo arado recuerda que hubo mucho trabajo para llegar hasta allí.",
    significado: [
      "El Diez cierra el ciclo de los números, y en el palo de Bastos muestra lo que pasa cuando la energía del fuego se vuelve pura obligación. Lo que empezó como entusiasmo, allá en el As, se fue transformando en tareas, promesas y compromisos. Ahora todo pesa. La carta habla de quien asume demasiado, ya sea por sentido del deber, por miedo a decepcionar o por creer que nadie lo hará tan bien.",
      "También trae una buena noticia: el destino está a la vista. Estás cerca de terminar algo importante. La pregunta que hace la carta es si de verdad necesitas cargarlo todo solo. Muchas veces, parte del peso se puede repartir, posponer o simplemente soltar. Cerrar bien un ciclo incluye elegir qué vale la pena llevar al siguiente.",
    ],
    invertida:
      "Invertido, el Diez de Bastos puede mostrar dos salidas. La primera es el alivio: por fin te das cuenta de que no tienes que cargarlo todo y empiezas a delegar, a decir que no y a soltar lo que no te corresponde. La segunda es el agotamiento: el peso creció tanto que todo se derrumba de una vez. La carta te pide elegir la primera opción antes de que la segunda elija por ti. Soltar no es fracasar, es cuidarte.",
    amor:
      "En el amor, el Diez de Bastos muestra una relación en la que una persona siente que sostiene todo sola: la casa, las decisiones, el cuidado. Eso desgasta. Si estás sin pareja, puede indicar que una rutina pesada no deja espacio para conocer a alguien. La carta pide conversaciones sinceras sobre cómo se reparten las tareas y un tiempo juntos que no sea solo obligación.",
    trabalho:
      "En el trabajo, es la carta clásica del exceso: muchas demandas, plazos ajustados y la sensación de que todo depende de ti. La entrega final está cerca, pero tu forma de trabajar necesita cambiar. Ordena prioridades, delega lo que puedas y negocia los plazos con tiempo. En el dinero, pide atención a deudas y compromisos que se acumularon y merecen un plan.",
    bemEstar:
      "En el bienestar, el Diez de Bastos recuerda que el cuerpo y la mente sienten el peso que cargas. Haz pausas de verdad, sin culpa. Anota lo que ocupa tu cabeza y mira qué puede salir de ahí. Descansar también es parte de un trabajo bien hecho.",
    conselho:
      "Detente y mira lo que llevas en los brazos. Elige lo que solo tú puedes cargar y entrega el resto. Llegar entero al final del camino vale más que llegar con todo, pero sin fuerzas.",
    simOuNao: {
      resposta: "nao",
      texto:
        "El Diez de Bastos tiende al no, sobre todo si la pregunta implica asumir un compromiso más. Primero aligera la carga y luego vuelve a evaluar.",
    },
  },
  32: {
    palavrasChave: ["Entusiasmo", "Descubrimiento", "Curiosidad", "Ideas nuevas", "Mensaje"],
    palavrasInvertida: ["Inmadurez", "Ideas sueltas", "Falta de enfoque", "Noticias demoradas"],
    resumo:
      "La Sota de Bastos habla de entusiasmo y descubrimiento: una idea nueva enciende tus ganas y pide ser explorada con curiosidad y valentía.",
    cena:
      "Un joven está de pie en un desierto, sostiene un bastón alto con las dos manos y observa la punta, de donde brotan hojas. Lleva una túnica amarilla estampada con salamandras, botas y un sombrero con una pluma roja. Al fondo, tres montes en forma de pirámide se elevan bajo un cielo claro. La salamandra es el símbolo del fuego, ligada a la transformación. La mirada atenta muestra fascinación por lo nuevo, y el desierto sugiere un territorio todavía por explorar.",
    significado: [
      "Las Sotas son las cartas del aprendizaje, y la Sota de Bastos es la estudiante del fuego: alguien que descubre una pasión y quiere saberlo todo sobre ella. Cuando aparece, suele indicar el comienzo de un interés, una idea creativa, un curso o un proyecto que todavía está en papel, pero que ya te acelera el corazón. Es esa energía fresca que aparece cuando algo te entusiasma de verdad.",
      "También puede representar a una persona joven, animada y llena de energía, o tu propia parte curiosa, la que no teme preguntar ni probar. Tradicionalmente, la carta trae noticias y mensajes estimulantes. La invitación es dejar que la curiosidad guíe el siguiente paso, sin exigirte la experiencia de quien ya domina el tema. Todo maestro empezó siendo aprendiz.",
    ],
    invertida:
      "Invertida, la Sota de Bastos muestra un entusiasmo que no se sostiene. Las ideas surgen todo el tiempo, pero ninguna avanza. Puede indicar impaciencia, ganas de saltarse etapas o de abandonar algo apenas se pone difícil. A veces señala noticias que tardan o planes que dependen de alguien todavía inmaduro. La carta te pide elegir una sola idea y darle el tiempo suficiente para crecer, aunque la novedad ya haya pasado.",
    amor:
      "En el amor, la Sota de Bastos trae coqueteo, mensajes divertidos y la emoción de los comienzos. Si estás sin pareja, puede indicar que se acerca alguien espontáneo y aventurero. En una relación, sugiere renovar la llama con novedades: un paseo distinto, un pasatiempo compartido, una sorpresa. Recuerda que el inicio emociona, pero el vínculo crece con constancia, atención y presencia en lo cotidiano.",
    trabalho:
      "En el trabajo, la carta favorece aprender algo nuevo, empezar un curso, proponer una idea creativa o probar un proyecto paralelo. También puede traer la noticia de una oportunidad. Es un gran momento si estás cambiando de área. En el dinero, pide los pies en la tierra: invierte en conocimiento antes de apostar fuerte por algo que todavía estás descubriendo. Empieza en pequeño y aprende de cada prueba.",
    bemEstar:
      "En el bienestar, la Sota de Bastos te invita a reavivar la alegría con actividades que despierten tu curiosidad: aprender algo solo por gusto, bailar, dibujar o explorar un rincón nuevo de tu ciudad. Jugar, sin presión por el resultado, también es una forma de cuidarte.",
    conselho:
      "Sigue la chispa. Investiga, pregunta y experimenta sin miedo a parecer principiante. La curiosidad es la puerta de entrada a todo lo que todavía vas a dominar. Da el primer paso esta misma semana.",
    simOuNao: {
      resposta: "sim",
      texto:
        "La Sota de Bastos responde que sí, sobre todo para comienzos, estudios e ideas nuevas. Es un sí entusiasta, que pide dedicación para dar frutos.",
    },
  },
  33: {
    palavrasChave: ["Acción", "Aventura", "Pasión", "Audacia", "Cambio"],
    palavrasInvertida: ["Impulsividad", "Prisa", "Inconstancia", "Planes interrumpidos"],
    resumo:
      "El Caballero de Bastos habla de acción y audacia: llegó la hora de ir tras lo que quieres, con pasión, pero sin atropellar el camino.",
    cena:
      "Un caballero con armadura monta un caballo anaranjado que se alza sobre las patas traseras, lleno de energía. Sostiene un bastón con hojas y viste una túnica amarilla con salamandras, la misma de la Sota. De su casco salen plumas rojas que parecen llamas. Al fondo, el desierto y los montes en forma de pirámide. El caballo encabritado muestra fuerza y prisa, las plumas refuerzan el fuego del palo, y el desierto indica que está cruzando territorios nuevos, en pleno viaje.",
    significado: [
      "Los Caballeros representan el movimiento de cada palo, y el Caballero de Bastos es el fuego en acción: rápido, apasionado y sin miedo. Cuando aparece, muestra que es hora de dejar la planificación y pasar a la práctica. Puede anunciar un cambio, un viaje, un proyecto nuevo o una decisión tomada con valentía.",
      "Como persona, describe a alguien carismático, aventurero y lleno de energía, que inspira a los demás, pero no siempre termina lo que empieza. La carta trae ese doble mensaje: la audacia abre puertas, pero la prisa puede hacerte tropezar. Su fuego es ideal para iniciar. Para que la llama no se apague a mitad de camino, suma al entusiasmo un poco de dirección y el compromiso de terminar lo que empezaste.",
    ],
    invertida:
      "Invertido, el Caballero de Bastos muestra energía sin rumbo. Decisiones impulsivas, peleas por impaciencia y proyectos abandonados a la mitad son señales frecuentes. También puede indicar retrasos en viajes y planes, o una persona que promete mucho y desaparece. La carta te pide observar si actúas por un deseo real o solo por la necesidad de escapar del aburrimiento, y bajar el ritmo antes de decidir. Respirar hondo antes del siguiente paso puede evitarte arrepentimientos.",
    amor:
      "En el amor, el Caballero de Bastos trae pasión intensa, conquista y mucha química. Si estás sin pareja, puede anunciar a alguien cautivador y aventurero que llega rápido. En una relación, pide más aventura y espontaneidad. El cuidado está en la inconstancia: el fuego fuerte del inicio necesita atención para convertirse en un lazo duradero. Observa si los actos acompañan a las palabras.",
    trabalho:
      "En el trabajo, la carta favorece las iniciativas audaces: lanzar un producto, cambiar de empleo, asumir un reto o viajar por trabajo. Tu energía contagia a equipos y clientes. El riesgo es abrir varios frentes y no cerrar ninguno. En el dinero, cuidado con las compras impulsivas y las apuestas arriesgadas. Valentía y planificación juntas rinden más que la pura velocidad. Elige una meta principal y concentra en ella tu fuego.",
    bemEstar:
      "En el bienestar, el Caballero de Bastos te pide descargar la energía acumulada de forma sana, como bailar, correr o hacer algo que mueva el cuerpo. También recuerda equilibrar la agitación con momentos de calma, para no terminar irritado o agotado.",
    conselho:
      "Avanza con valentía, pero sujeta las riendas. Define hacia dónde quieres ir antes de acelerar y termina lo que empieces. La pasión es tu combustible y la dirección es tu mapa.",
    simOuNao: {
      resposta: "sim",
      texto:
        "El Caballero de Bastos responde que sí, un sí rápido y lleno de energía. Solo cuida de no actuar antes de pensar.",
    },
  },
  34: {
    palavrasChave: ["Confianza", "Carisma", "Independencia", "Calidez", "Determinación"],
    palavrasInvertida: ["Inseguridad", "Celos", "Control", "Agotamiento"],
    resumo:
      "La Reina de Bastos habla de confianza y brillo propio: asumir quién eres, con calidez, valentía y la certeza de que mereces tu lugar.",
    cena:
      "Una reina con vestido amarillo está sentada en un trono decorado con leones y girasoles. En la mano derecha sostiene un bastón con hojas y, en la izquierda, un girasol. A sus pies, un gato negro mira al frente. Al fondo, montes en forma de pirámide bajo un cielo claro. Los leones hablan de fuerza y valentía, ligados al fuego. El girasol representa alegría y vitalidad, siempre orientado hacia la luz. El gato negro muestra intuición y una independencia que no le teme a su propio misterio.",
    significado: [
      "Las Reinas muestran la madurez de cada palo dirigida hacia adentro y hacia los vínculos. La Reina de Bastos es el fuego que abriga e inspira: segura de sí, creativa, generosa y capaz de atender muchas cosas sin perder su identidad. Cuando aparece, te invita a ocupar tu espacio con confianza y a mostrar tus talentos sin pedir disculpas.",
      "Como persona, describe a alguien magnético, alegre e independiente, que anima a los demás y tiene opinión propia. La carta recuerda que brillar no le quita luz a nadie. También habla de liderar con el ejemplo y de la fuerza de quien conoce su valor. Es momento de confiar en tu presencia y en lo que tienes para ofrecer, sin esperar la aprobación de nadie.",
    ],
    invertida:
      "Invertida, la Reina de Bastos muestra el fuego fuera de lugar. Puede ser inseguridad, cuando dudas de tu propio valor y te apagas para encajar con los demás. O lo contrario: celos, necesidad de control y una intensidad que asfixia. También puede indicar a alguien que cuida de todo y de todos hasta agotarse. La carta te pide reencontrar tu centro y cuidar tu propia llama antes de intentar encender la de otros.",
    amor:
      "En el amor, la Reina de Bastos trae atracción, autoestima y una presencia que encanta. Si estás sin pareja, es un gran momento para mostrarte con naturalidad, porque tu seguridad atrae. En una relación, habla de una pareja cálida, en la que cada uno conserva su individualidad. También puede representar a una persona apasionada, leal y muy directa con lo que siente, que valora a quien admira y respeta.",
    trabalho:
      "En el trabajo, la carta favorece a quien lidera, emprende, crea o trata con el público. Tu capacidad de motivar y organizar está en alza. Es hora de asumir proyectos visibles y defender tus ideas. En el dinero, indica buena gestión e iniciativa para generar ingresos con tus talentos. Solo cuida de no abarcar demasiadas tareas a la vez y aprende a decir que no cuando haga falta.",
    bemEstar:
      "En el bienestar, la Reina de Bastos te pide tratarte con el mismo cariño que das a los demás. Haz algo que te haga sentir orgullo de quien eres, como arreglarte por gusto, tomar un poco de sol o pasar tiempo en buena compañía.",
    conselho:
      "Confía en tu brillo. Habla con seguridad, muestra lo que sabes hacer y no reduzcas tu luz para que otros se sientan cómodos. Quien está bien consigo mismo calienta todo el ambiente.",
    simOuNao: {
      resposta: "sim",
      texto:
        "La Reina de Bastos responde que sí, sobre todo cuando la pregunta depende de tu iniciativa y tu confianza. El resultado favorece a quien actúa con seguridad.",
    },
  },
  35: {
    palavrasChave: ["Liderazgo", "Visión", "Emprendimiento", "Honor", "Inspiración"],
    palavrasInvertida: ["Autoritarismo", "Impaciencia", "Arrogancia", "Promesas vacías"],
    resumo:
      "El Rey de Bastos habla de liderazgo y visión: convertir ideas en realidad, inspirar a otros y hacerte cargo de tu propio camino.",
    cena:
      "Un rey con manto rojo y naranja está sentado en un trono decorado con leones y salamandras, algunas mordiéndose la cola. Sostiene un bastón florecido y mira hacia un lado, como quien ya ve lo que viene. A sus pies, una pequeña salamandra viva. Su corona tiene puntas que recuerdan llamas. Los leones traen la fuerza del fuego. La salamandra que se muerde la cola es un símbolo de continuidad y de energía que se renueva, y la mirada de perfil muestra visión de futuro.",
    significado: [
      "Los Reyes muestran el dominio de cada palo dirigido hacia el mundo. El Rey de Bastos es el fuego maduro: alguien que ya aprendió a usar su energía con propósito. No actúa solo por impulso, como el Caballero. Mira lejos, planifica y conduce. Cuando aparece, la carta dice que tienes la capacidad de liderar un proyecto, un equipo o tu propia vida con valentía.",
      "Como persona, describe a un líder carismático, emprendedor y honesto, que inspira con su visión y asume riesgos calculados. La carta también habla de integridad: cumplir lo que prometes y servir de ejemplo. Es una invitación a tomar el mando de tus decisiones y convertir la pasión en algo que perdure, para ti y para quienes te rodean.",
    ],
    invertida:
      "Invertido, el Rey de Bastos muestra un liderazgo que perdió el equilibrio. Puede aparecer autoritarismo, impaciencia con quien piensa distinto o la arrogancia de creer que siempre tienes la razón. También puede indicar grandes promesas que no se cumplen o a alguien que exige mucho y da poco. La carta pide humildad, escucha y coherencia entre lo que dices y lo que haces. Un liderazgo fuerte también sabe retroceder cuando se equivoca.",
    amor:
      "En el amor, el Rey de Bastos trae una presencia fuerte, protectora y apasionada. Si estás sin pareja, puede indicar a alguien seguro, que sabe lo que quiere y toma la iniciativa. En una relación, pide honestidad y planes en común. El cuidado está en no querer dirigirlo todo: el amor también es compartir decisiones, escuchar al otro y respetar el ritmo de cada uno.",
    trabalho:
      "En el trabajo, es una de las cartas más favorables para emprender, liderar o crecer en tu carrera. Tu visión y tu capacidad de motivar a las personas están en primer plano. Es hora de asumir responsabilidades y tomar decisiones estratégicas. En el dinero, indica buenos resultados cuando combinas audacia y planificación a largo plazo. Rodéate de gente competente y confía de verdad en ella.",
    bemEstar:
      "En el bienestar, el Rey de Bastos recuerda que incluso quienes lideran necesitan recargarse. Reserva tiempo para actividades que alimenten tu propósito y tu alegría, lejos de las exigencias. Delegar también es una forma de cuidar tu energía y de abrir espacio para descansar.",
    conselho:
      "Toma el mando con generosidad. Ten una visión clara, comunica con honestidad y cumple lo que prometes. Liderar bien es encender en los demás la misma llama que te mueve a ti, cada día.",
    simOuNao: {
      resposta: "sim",
      texto:
        "El Rey de Bastos responde que sí, un sí firme para quien está dispuesto a liderar y hacerse responsable del resultado.",
    },
  },
};

export const REFLEXOES_ES_PAUS_B: Record<number, ArcanoReflexao> = {
  29: {
    mensagem:
      "Todo parece pasar al mismo tiempo, y eso puede asustar un poco. Mira con calma: buena parte de lo que llega ahora es la respuesta a lo que sembraste antes. La vida no te está atropellando, te está devolviendo tu propio movimiento. El secreto es no intentar atraparlo todo. Algunos bastones son para tomarlos en el aire y otros pueden pasar de largo. Saber cuál es cuál te da calma en medio del torbellino. Esta noche, antes de dormir, anota las tres cosas que más importan esta semana y deja que el resto espere.",
    perguntas: [
      "¿Qué respuesta o noticia estás esperando, y qué harías al día siguiente si llegara?",
      "¿En qué área de tu vida estás corriendo sin saber bien hacia dónde?",
      "¿Qué podrías dejar pasar sin perder nada para ocuparte de lo esencial?",
    ],
  },
  30: {
    mensagem:
      "Llevas marcas de batallas que poca gente vio. Desde afuera nadie imagina lo que te costó llegar hasta aquí. Ese cansancio es real y merece respeto. Al mismo tiempo, mira el tamaño de todo lo que ya sostuviste. No es poco. Estar en guardia todo el tiempo, sin embargo, también consume energía. No toda persona que se acerca es una amenaza, y no toda pelea tiene que ser tuya. Hoy, elige a alguien de confianza y cuéntale con sinceridad cómo te sientes de verdad.",
    perguntas: [
      "¿Qué batalla llevas tanto tiempo librando que olvidaste preguntarte si todavía vale la pena?",
      "¿Quién te ofreció ayuda y la rechazaste por creer que debías aguantar solo?",
      "¿Qué aprendiste de tus heridas pasadas que hoy protege lo que amas?",
    ],
  },
  31: {
    mensagem:
      "Tienes los brazos llenos, y es probable que ni recuerdes cuándo aceptaste cada uno de esos pesos. Algunos llegaron por amor, otros por miedo a decir que no, otros por pura costumbre. Ser responsable es valioso, pero cargar lo que no te toca también tiene un precio, y lo paga tu alegría. No necesitas demostrarle nada a nadie arrastrándote hasta el final. Siéntate con papel y lápiz, haz una lista de todo lo que está a tu cargo y tacha al menos una cosa que puedas delegar o soltar.",
    perguntas: [
      "¿Qué responsabilidad asumiste por miedo a decepcionar a alguien?",
      "¿Qué pasaría de verdad si pidieras ayuda con una de tus tareas?",
      "Si solo pudieras llevar tres compromisos al próximo año, ¿cuáles elegirías?",
    ],
  },
  32: {
    mensagem:
      "Hay una chispa encendida en ti, una curiosidad que vuelve cada vez que piensas en ese tema, ese curso, esa idea un poco loca. No esperes ser experto para empezar. La mirada de quien aprende descubre cosas que los expertos ya dejaron de ver. Equivocarse es parte del descubrimiento, y nadie espera perfección de un aprendiz. Date permiso para ser principiante sin vergüenza. Hoy mismo, reserva veinte minutos para investigar sobre esa idea y anota el primer paso práctico que podrías dar.",
    perguntas: [
      "¿Qué tema hace que te brillen los ojos, aunque nunca lo hayas estudiado a fondo?",
      "¿Qué dejaste de probar solo por miedo a parecer principiante?",
      "¿Qué idea antigua sigue volviendo a tu cabeza pidiendo una oportunidad?",
    ],
  },
  33: {
    mensagem:
      "Las ganas de partir están fuertes, y eso es un regalo. Una valentía como la tuya abre caminos que mucha gente ni siquiera intenta. Pero el fuego sin dirección se consume demasiado rápido. Antes de montar y salir al galope, pregúntate a dónde quieres llegar y si esta decisión nace del deseo o de la prisa por escapar de algo. La respuesta no tiene que apagar tu impulso, solo darle un rumbo. Define hoy un destino claro para tu energía y escribe el primer paso en una sola frase.",
    perguntas: [
      "¿Detrás de qué estás corriendo, y de qué podrías estar huyendo?",
      "¿Cuántos proyectos empezaste con entusiasmo el último año y cuántos terminaste?",
      "¿Cómo sería actuar con la misma valentía, pero con un poco más de paciencia?",
    ],
  },
  34: {
    mensagem:
      "Hay una luz en ti que quizás todavía escondes para no incomodar a nadie. Puede ser un talento, una opinión, una alegría que guardas para ti. Esta carta te recuerda que tu brillo no le quita nada a nadie. Al contrario, les da valor a quienes están cerca. Ser fuerte y cálido al mismo tiempo es posible, y ya lo haces más de lo que crees. Hoy, comparte con alguien algo que haces bien, sin restarle valor con frases como \"no fue nada\".",
    perguntas: [
      "¿En qué situaciones achicas tu presencia para caber en el espacio de los demás?",
      "¿Qué cualidades ven en ti las personas cercanas que tú todavía no reconoces?",
      "¿Qué cambiaría en tu semana si actuaras como alguien que confía en sí mismo?",
    ],
  },
  35: {
    mensagem:
      "Tienes una visión, aunque todavía no la hayas dicho en voz alta. Sabes hacia dónde quieres ir y, en el fondo, sientes que eres capaz de guiar el camino. Liderar no es mandar, es inspirar con el ejemplo y hacerte cargo de tus propias decisiones. La gente sigue a quien es coherente, no a quien es perfecto. Tal vez sea hora de dejar de esperar que alguien marque el rumbo y dar un paso al frente. Escribe hoy, en pocas líneas, tu visión para los próximos doce meses y déjala donde puedas verla.",
    perguntas: [
      "¿En qué área de tu vida esperas que alguien tome una decisión que te corresponde a ti?",
      "¿Qué promesa te hiciste y todavía no cumpliste?",
      "¿Cómo te gustaría que la gente describiera tu manera de liderar?",
    ],
  },
};
