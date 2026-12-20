import type { ArcanoReflexao, ArcanoTexto } from "../types";

// Textos originales en español (Latinoamérica). Palo de Espadas, cartas 57 a 63 (Ocho al Rey).
export const TEXTOS_ES_ESPADAS_B: Record<number, ArcanoTexto> = {
  57: {
    palavrasChave: ["Sensación de encierro", "Miedo que paraliza", "Pensamiento limitante", "Bloqueo", "Liberación posible"],
    palavrasInvertida: ["Salida a la vista", "Nueva claridad", "Fin del autosabotaje", "Recuperar el poder"],
    resumo:
      "El Ocho de Espadas habla de la prisión que nace en la mente: sentir que no hay salida cuando el camino está más libre de lo que parece.",
    cena:
      "Una mujer con vestido rojo está de pie sobre un terreno encharcado, con los ojos vendados y el cuerpo envuelto en vendas. Ocho espadas clavadas en la tierra forman una especie de cerco a su alrededor, pero dejan un espacio abierto frente a ella. Al fondo, sobre un peñasco, se ve un castillo bajo un cielo gris. Las ataduras están flojas y sus pies están libres. La venda muestra que no ve sus opciones, el agua habla de emociones revueltas y el castillo lejano recuerda una seguridad que parece distante, pero está a su alcance.",
    significado: [
      "El Ocho de Espadas aparece cuando te sientes acorralado, como si cualquier decisión fuera a salir mal. En el palo del aire, que rige los pensamientos, esta carta muestra que muchas rejas están hechas de ideas repetidas: el miedo a decepcionar, la creencia de que no eres capaz, la costumbre de imaginar siempre lo peor. El número ocho trae movimiento y poder personal, y aquí ese poder está dormido, no perdido.",
      "La buena noticia está escondida en la propia imagen: nada sujeta de verdad a la mujer, salvo la venda. La carta te invita a separar los hechos de las suposiciones y a preguntarte qué te impide realmente dar el siguiente paso. Muchas veces la salida empieza con un gesto pequeño, como pedir ayuda, buscar información o decir en voz alta aquello que temes.",
    ],
    invertida:
      "Invertido, el Ocho de Espadas indica que la venda empieza a caer. Te das cuenta de que algunas limitaciones eran más mentales que reales y encuentras el valor para salir de una situación que te ahogaba. Es un momento de alivio y de recuperar tu propio poder. En algunos casos, sin embargo, puede mostrar que el miedo volvió con fuerza y que te resistes a ver la salida. Sé amable con tu ritmo, pero no vuelvas a meterte en el cerco.",
    amor:
      "En el amor, la carta puede mostrar a alguien atrapado en una relación por miedo a la soledad o por culpa, o a alguien que se cierra a nuevos encuentros porque cree que no merece cariño. También puede hablar de celos y de pensamientos que inventan historias sin fundamento. La invitación es hablar con franqueza y revisar los hechos antes de sufrir por lo que aún no ha pasado. Tienes más opciones de las que imaginas.",
    trabalho:
      "En el trabajo, el Ocho de Espadas aparece cuando te sientes sin salida en un empleo, un proyecto o una deuda, como si no hubiera alternativa. Antes de decidir que estás atrapado, haz una lista honesta de opciones, incluso las que parecen pequeñas. Un curso, una conversación con tu jefe o un presupuesto más claro pueden abrir grietas. En el dinero, evita tomar decisiones en medio del pánico.",
    bemEstar:
      "En el bienestar, la carta pide atención a los pensamientos que dan vueltas sin parar. Respirar despacio, escribir lo que te preocupa y salir un rato de casa ayudan a aflojar la sensación de encierro. Hablar con alguien de confianza también te recuerda que no tienes que encontrar la salida solo.",
    conselho:
      "Quítate la venda antes de concluir que estás atrapado. Pregúntate qué es un hecho y qué es miedo, y da un paso pequeño hacia el espacio abierto que tienes delante.",
    simOuNao: {
      resposta: "nao",
      texto:
        "Por ahora, la respuesta tiende al no, porque el miedo está nublando tu mirada. Cuando veas tus opciones con claridad, la respuesta puede cambiar.",
    },
  },
  58: {
    palavrasChave: ["Ansiedad", "Noches en vela", "Preocupación excesiva", "Culpa", "Pensamientos repetitivos"],
    palavrasInvertida: ["Alivio", "Pedir ayuda", "Miedo que pierde fuerza", "Esperanza que vuelve"],
    resumo:
      "El Nueve de Espadas habla de ansiedad y noches en vela: preocupaciones que crecen en la oscuridad y piden contención, diálogo y una mirada más amable.",
    cena:
      "Una persona está sentada en la cama en plena noche, con el rostro escondido entre las manos. Detrás de ella, nueve espadas aparecen alineadas en horizontal sobre una pared completamente negra. La colcha está decorada con rosas rojas y símbolos astrológicos, y el costado de la cama lleva tallada una escena de combate. El fondo oscuro muestra la soledad de la madrugada, las espadas son los pensamientos que no dejan descansar y las rosas recuerdan que todavía hay belleza ahí, aunque ahora cueste verla.",
    significado: [
      "El Nueve de Espadas es una de las cartas más sinceras del tarot sobre la mente cansada. Aparece cuando las preocupaciones ocupan demasiado espacio: repasas conversaciones, imaginas escenarios malos y te despiertas cargando ya el peso del día. En el palo del aire, el nueve marca el punto en que el pensamiento llega a su límite y empieza a volverse contra quien piensa.",
      "Fíjate, sin embargo, en que las espadas están en la pared y no sobre la persona. Gran parte del sufrimiento que muestra la carta viene de anticipar lo que podría pasar, no de lo que está pasando de verdad. La invitación es sacar esos miedos a la luz del día. Hablar con alguien de confianza, escribir lo que pesa y separar lo que puedes resolver de lo que no depende de ti ayudan a achicar a los fantasmas.",
    ],
    invertida:
      "Invertido, el Nueve de Espadas suele mostrar que el peor momento está pasando. Empiezas a dormir mejor, encuentras a alguien con quien compartir la carga o descubres que un miedo antiguo no tenía tanto fundamento. Es una señal de esperanza que regresa poco a poco. En algunas lecturas, puede indicar que la angustia se está guardando en secreto y por eso crece. En ese caso, la carta te pide que no cargues todo solo y busques apoyo.",
    amor:
      "En el amor, la carta habla de inseguridades que quitan el sueño: miedo a perder a alguien, culpa por algo que se dijo, dudas que se repiten sin respuesta. Antes de sacar conclusiones, conversa. Muchas veces la otra persona ni se imagina lo que estás sintiendo. Si estás sin pareja, la carta pide cuidado con la autocrítica: mereces cariño también en los días en que te sientes frágil.",
    trabalho:
      "En el trabajo, el Nueve de Espadas aparece cuando la presión invade la noche: plazos, cuentas y exigencias que siguen resonando en tu cabeza. Pon por escrito todo lo que te preocupa y ordénalo según su urgencia. Ver el problema con contornos definidos suele asustar menos. En el dinero, busca información concreta, como un estado de cuenta o una charla con alguien que sepa, en lugar de alimentar el miedo.",
    bemEstar:
      "En el bienestar, la carta pide un cuidado especial con las noches. Crear un ritual tranquilo antes de dormir, dejar las pantallas a un lado y anotar las preocupaciones ayudan a que la mente baje el ritmo. Si el peso es grande, hablar con alguien de confianza o con un profesional es un gesto de cuidado hacia ti.",
    conselho:
      "No enfrentes la madrugada solo. Ponles nombre a tus miedos, comparte el peso con alguien de confianza y recuerda, con paciencia, que la noche siempre pasa, aunque parezca demasiado larga.",
    simOuNao: {
      resposta: "nao",
      texto:
        "La respuesta tiende al no, porque estás decidiendo desde la ansiedad. Espera a que tu mente se calme antes de elegir.",
    },
  },
  59: {
    palavrasChave: ["Fin de ciclo", "Tocar fondo", "Cierre", "Aceptación", "Nuevo comienzo"],
    palavrasInvertida: ["Recuperación", "Volver a levantarse", "Resistirse al final", "Aprendizaje"],
    resumo:
      "El Diez de Espadas habla de un final que ya no se puede aplazar: algo se cierra por completo y, justamente por eso, deja espacio para empezar de nuevo.",
    cena:
      "Una figura yace boca abajo a la orilla de un lago, con diez espadas clavadas en la espalda y una tela roja que cubre parte de su cuerpo. El cielo de arriba es completamente negro, pero en el horizonte una franja dorada anuncia el amanecer sobre el agua en calma y las montañas lejanas. La mano derecha de la figura hace un gesto que recuerda una bendición. Las espadas muestran que ya no queda nada por herir, el cielo oscuro es el final de la noche y la luz del horizonte promete un nuevo día.",
    significado: [
      "El Diez de Espadas asusta a primera vista, pero su mensaje tiene más de liberación que de tragedia. Marca el final definitivo de una situación: una relación, un empleo, una ilusión o una forma de pensar que ya se había agotado. En el palo del aire, el diez es el punto final de un ciclo mental, cuando ya no sirve discutir ni fingir que todo está bien.",
      "Hay un alivio escondido en esta carta: cuando se toca fondo, el único movimiento posible es subir. El amanecer pintado en el horizonte recuerda que todo final prepara un comienzo. La carta te pide aceptar el cierre, sentir lo que necesites sentir y dejar de pelear contra lo que ya terminó. La energía que gastabas en resistir puede ahora ir a reconstruir.",
    ],
    invertida:
      "Invertido, el Diez de Espadas muestra que la recuperación ya empezó. Te estás levantando poco a poco, reuniendo las lecciones de lo vivido y volviendo a creer en ti. Es una etapa de sanación y reconstrucción. En otras lecturas, puede indicar resistencia a aceptar un final, como quien estira una situación que ya terminó por miedo al vacío. La carta recuerda que soltar duele menos que aferrarse a lo que ya no existe.",
    amor:
      "En el amor, la carta puede indicar el final de una relación o de una etapa dentro de ella, como un ciclo de peleas que por fin se cierra. Duele, pero también libera. Si estás saliendo de una decepción, te pide tiempo para vivir el duelo sin prisa y sin culparte. Cuando vuelva a salir el sol, podrás amar con más claridad sobre lo que deseas.",
    trabalho:
      "En el trabajo, el Diez de Espadas puede hablar de un proyecto que no funcionó, de una salida de la empresa o del final de una etapa profesional. En lugar de quedarte en lo que se perdió, observa lo que este cierre libera: tiempo, energía y espacio para algo más alineado contigo. En el dinero, es momento de mirar los números con honestidad y reorganizar la base con calma.",
    bemEstar:
      "En el bienestar, la carta pide descanso después de un periodo pesado. Permítete parar, dormir más y recibir cuidados. No necesitas tenerlo todo resuelto ahora. Pequeños rituales de comienzo, como ordenar un rincón de la casa o caminar al amanecer, ayudan a sentir que llegó un nuevo día.",
    conselho:
      "Acepta que este capítulo terminó y deja de luchar contra lo que ya pasó hace tiempo. Respira, descansa sin culpa y mira el horizonte: la luz que buscas ya está naciendo.",
    simOuNao: {
      resposta: "nao",
      texto:
        "La respuesta es no, porque la situación por la que preguntas llegó a su fin. El sí que buscas probablemente está en lo que viene después.",
    },
  },
  60: {
    palavrasChave: ["Curiosidad", "Mente alerta", "Ideas nuevas", "Vigilancia", "Ganas de aprender"],
    palavrasInvertida: ["Chismes", "Palabras impulsivas", "Desconfianza", "Ideas sin acción"],
    resumo:
      "La Sota de Espadas habla de curiosidad y mente despierta: aprender, observar con atención y decir la verdad con cuidado y algo de humildad.",
    cena:
      "Un joven está de pie sobre un terreno alto e irregular, sosteniendo una espada levantada con ambas manos. Mira hacia un lado, atento, como quien espera que algo aparezca. El viento sopla fuerte: las nubes se agitan, los árboles se doblan y una bandada de pájaros cruza el cielo. Viste una túnica morada y botas rojas. La espada en alto muestra una mente lista para actuar, el viento es el propio elemento aire en movimiento y la mirada de reojo habla de vigilancia y curiosidad.",
    significado: [
      "La Sota de Espadas es la estudiante del palo del aire. Como toda sota, representa el comienzo de un aprendizaje, y aquí ese aprendizaje es mental: ideas nuevas, preguntas que no paran, ganas de entender cómo funciona todo. Puede anunciar noticias, un curso, un descubrimiento o una conversación que cambia tu forma de ver las cosas. Como persona, describe a alguien de espíritu joven, despierto, comunicativo y muy observador.",
      "La carta también pide atención al uso de las palabras. La mente afilada de la sota puede servir para buscar la verdad o para juzgar demasiado rápido. La invitación es mantener viva la curiosidad y, al mismo tiempo, escuchar antes de responder. Hacer preguntas, investigar y verificar la información vale más que defender una opinión con prisa.",
    ],
    invertida:
      "Invertida, la Sota de Espadas puede señalar palabras dichas sin pensar, chismes o una curiosidad que invade el espacio de los demás. También puede mostrar muchas ideas y poca acción, o una desconfianza que te hace ver amenazas donde no las hay. En algunos casos, habla de alguien que usa la inteligencia para provocar o herir. La carta te pide elegir bien lo que dices y convertir la inquietud mental en algo útil.",
    amor:
      "En el amor, la Sota de Espadas favorece las conversaciones sinceras y las ganas de conocer de verdad a la otra persona, con preguntas y escucha. Puede anunciar un mensaje o un encuentro que empieza por el intercambio de ideas. Cuidado, eso sí, con la desconfianza excesiva y con la manía de investigar cada detalle. La curiosidad acerca, la vigilancia constante aleja. Di lo que sientes con claridad y amabilidad.",
    trabalho:
      "En el trabajo, la carta es excelente para estudiar, investigar, escribir y presentar ideas nuevas. Puede indicar un inicio de carrera, una pasantía o un área que despierta tu interés. Mantén los ojos abiertos ante información importante y deja todo por escrito. En el dinero, investiga bastante antes de decidir y desconfía de las promesas fáciles. Hacer preguntas es tu mejor herramienta ahora.",
    bemEstar:
      "En el bienestar, la carta recuerda que una mente muy acelerada también cansa. Alimenta tu curiosidad con lecturas que te hagan bien y reserva momentos sin noticias y sin pantallas. Caminar al aire libre y respirar hondo ayudan a convertir la inquietud en claridad.",
    conselho:
      "Sé curioso, haz preguntas y busca la verdad, pero elige con cariño las palabras que usas. Escuchar con atención antes de hablar volverá tu inteligencia todavía más afilada y generosa.",
    simOuNao: {
      resposta: "talvez",
      texto:
        "La respuesta es quizás: todavía falta información. Investiga, observa y haz las preguntas correctas antes de decidir.",
    },
  },
  61: {
    palavrasChave: ["Acción rápida", "Determinación", "Ambición", "Franqueza", "Enfoque en la meta"],
    palavrasInvertida: ["Impulsividad", "Demasiada prisa", "Agresividad", "Ideas sin rumbo"],
    resumo:
      "El Caballero de Espadas habla de acción rápida y determinación: avanzar con foco y valentía sin que la prisa atropelle a nadie en el camino.",
    cena:
      "Un caballero con armadura avanza a todo galope sobre un caballo blanco, con la espada en alto y la capa roja ondeando hacia atrás. El cielo está lleno de nubes agitadas, los árboles se doblan con el viento y algunos pájaros cruzan el aire. Los arreos del caballo están decorados con mariposas y pájaros, símbolos del elemento aire. La velocidad muestra una mente decidida, la espada apuntando al frente habla de enfoque total y el viento fuerte recuerda que este impulso puede ser excesivo si no tiene dirección.",
    significado: [
      "El Caballero de Espadas es pura energía en movimiento. Como todo caballero, representa la fase de acción de su palo, y en el aire esa acción nace de las ideas: decide y parte sin esperar. La carta anuncia un momento de cambios rápidos, de defender una causa o de perseguir una meta con todo. Como persona, describe a alguien inteligente, directo, valiente y a veces impaciente.",
      "La fuerza de este caballero está en tener claro lo que quiere, y el desafío está en la velocidad. Quien corre demasiado puede pasar por alto detalles importantes y sentimientos ajenos. La carta te anima a actuar con valentía y a decir la verdad, siempre que mires a los costados de vez en cuando. Tener un plan, aunque sea sencillo, convierte la prisa en eficacia.",
    ],
    invertida:
      "Invertido, el Caballero de Espadas muestra una energía que perdió el rumbo. Puede indicar decisiones precipitadas, palabras duras dichas en el calor del momento o la sensación de correr sin llegar a ninguna parte. También puede hablar de alguien agresivo o que impone sus ideas sin escuchar. La carta te pide bajar la velocidad, revisar tus planes con calma y recordar que tener razón no vale más que cuidar las buenas relaciones.",
    amor:
      "En el amor, el Caballero de Espadas trae intensidad y franqueza. Puede anunciar a alguien que llega de repente y con mucha seguridad, o la necesidad de una conversación directa para resolver lo pendiente. El cuidado está en no convertir la sinceridad en dureza. Di lo que hay que decir, pero con respeto. Las relaciones también necesitan pausas, escucha y tiempo para madurar.",
    trabalho:
      "En el trabajo, la carta favorece las iniciativas audaces, las negociaciones firmes y los proyectos que exigen rapidez. Es un buen momento para defender tus ideas y ponerte al frente. Solo no te saltes etapas importantes: revisa los detalles y escucha al equipo antes de acelerar. En el dinero, evita compras e inversiones por impulso. La determinación es tu aliada cuando va acompañada de planificación.",
    bemEstar:
      "En el bienestar, la carta pide atención a tu ritmo. Mucha prisa y demasiados pensamientos a la vez agotan. Mueve el cuerpo para gastar la energía de forma saludable y reserva pausas reales a lo largo del día. Respirar antes de reaccionar también es una forma de cuidarte.",
    conselho:
      "Avanza con valentía y claridad, pero sostén las riendas. Ten claro a dónde quieres llegar, elige bien tus palabras y recuerda que llegar entero, y bien acompañado, importa más que llegar primero.",
    simOuNao: {
      resposta: "sim",
      texto:
        "La respuesta es sí, y probablemente las cosas avancen rápido. Solo ten cuidado de no actuar por impulso.",
    },
  },
  62: {
    palavrasChave: ["Claridad", "Honestidad", "Independencia", "Límites sanos", "Sabiduría de la experiencia"],
    palavrasInvertida: ["Frialdad", "Crítica excesiva", "Amargura", "Encerrarse demasiado"],
    resumo:
      "La Reina de Espadas habla de claridad y honestidad: ver la verdad sin ilusiones, poner límites con firmeza y usar la experiencia a tu favor.",
    cena:
      "Una reina está sentada de perfil en un trono alto, con una espada levantada en la mano derecha. La mano izquierda se extiende abierta, como si invitara a alguien a hablar. La corona y el trono están decorados con mariposas, una luna creciente y la cabeza alada de un pequeño ángel. Su manto lleva nubes dibujadas y, al fondo, las nubes se acumulan mientras un solo pájaro vuela alto en el cielo. La espada recta habla de verdad, la mano abierta muestra que escucha y el pájaro solitario recuerda la mirada amplia de quien piensa por sí misma.",
    significado: [
      "La Reina de Espadas es la madurez del pensamiento. Como toda reina, representa el dominio interior de su palo, y en el aire eso significa ver las situaciones con lucidez, sin dejarse engañar por las apariencias. Conoce el dolor, aprendió de él y convirtió esa experiencia en sabiduría. Como persona, describe a alguien inteligente, independiente, justo y directo, que dice la verdad aunque no sea cómoda.",
      "Cuando aparece esta carta, se te invita a confiar en tu criterio. Es momento de separar lo que sientes de lo que es un hecho, de poner límites claros y de no aceptar menos de lo que mereces. La honestidad de la reina, sin embargo, viene acompañada de escucha. Ser firme no exige ser frío, y la verdad dicha con cuidado suele ser la que más transforma.",
    ],
    invertida:
      "Invertida, la Reina de Espadas puede mostrar una mente afilada que se volvió demasiado dura: críticas constantes, frialdad o palabras que hieren. También puede señalar heridas antiguas que dejaron a la persona cerrada y desconfiada. En algunos casos, habla de la dificultad para ser honesto contigo, dejando que la opinión ajena decida por ti. La carta te pide recuperar el equilibrio entre firmeza y ternura, recordando que la claridad sirve para liberar y no para alejar a quien te quiere.",
    amor:
      "En el amor, la Reina de Espadas valora las relaciones basadas en el respeto y la sinceridad. Te pide decir lo que necesitas y no conformarte con medias verdades. Si estás sin pareja, puede mostrar un periodo de independencia que fortalece tu autoestima. En una relación, invita a conversaciones maduras. Solo cuida que la protección no se convierta en una muralla que impida que el cariño llegue.",
    trabalho:
      "En el trabajo, la carta favorece el análisis, la organización, la negociación y cualquier función que exija claridad y sentido crítico. Es un buen momento para decidir con base en hechos y posicionarte con firmeza. Puede representar a una líder o mentora exigente y justa. En el dinero, pide objetividad: revisa contratos, lee la letra pequeña, compara propuestas y no decidas por la emoción del momento.",
    bemEstar:
      "En el bienestar, la carta recuerda que los límites son una forma de autocuidado. Decir no a lo que te agota protege tu energía. Al mismo tiempo, conviene cuidar la tendencia a exigirte demasiado. Escribir, meditar o hablar con alguien que escucha sin juzgar ayudan a suavizar la mente.",
    conselho:
      "Mira las cosas como son, sin ilusiones, y di tu verdad con claridad y respeto. Pon límites firmes, pero mantén la mano abierta para escuchar a quien llega con el corazón sincero.",
    simOuNao: {
      resposta: "sim",
      texto:
        "La respuesta es sí, siempre que la decisión se base en hechos y no en ilusiones. Sé honesto contigo antes de seguir.",
    },
  },
  63: {
    palavrasChave: ["Autoridad intelectual", "Justicia", "Lógica", "Ética", "Decisiones firmes"],
    palavrasInvertida: ["Autoritarismo", "Manipulación", "Frialdad", "Abuso de poder"],
    resumo:
      "El Rey de Espadas habla de autoridad, lógica y ética: decidir con claridad y justicia, poniendo la razón al servicio de la verdad y del bien común.",
    cena:
      "Un rey está sentado de frente en un trono de piedra, con una espada levantada y algo inclinada en la mano derecha. Viste una túnica azul y un manto morado, y mira directamente a quien observa la carta. El respaldo del trono está decorado con mariposas, lunas crecientes y una pequeña figura alada. Al fondo, nubes bajas, algunos árboles y dos pájaros en el cielo completan la escena. La postura frontal habla de franqueza, la espada muestra el poder de juzgar y las mariposas recuerdan el dominio sobre el mundo de las ideas.",
    significado: [
      "El Rey de Espadas es la mente en su punto más maduro y responsable. Como todo rey, representa el dominio exterior de su palo: no solo piensa con claridad, sino que usa ese pensamiento para liderar, decidir y establecer reglas justas. Valora la ética, la coherencia y la palabra cumplida. Como persona, describe a alguien racional, culto, objetivo y confiable, que da buenos consejos y no se deja llevar por la emoción del momento.",
      "Cuando aparece esta carta, te pide asumir la autoridad sobre tus decisiones. Es momento de analizar los hechos, escuchar a las partes involucradas y elegir con base en lo que es justo, y no en lo que resulta más cómodo. La carta también recuerda que el poder y la responsabilidad van de la mano: quien decide necesita ser transparente y coherente con lo que defiende.",
    ],
    invertida:
      "Invertido, el Rey de Espadas puede indicar el uso de la inteligencia para controlar o manipular. Habla de autoritarismo, de reglas aplicadas sin humanidad o de alguien que se esconde detrás de la lógica para no lidiar con los sentimientos. También puede mostrar indecisión en quien debería liderar. La carta te pide revisar cómo usas tu propio poder y recordar que la razón necesita caminar junto a la compasión para ser, de verdad, justa.",
    amor:
      "En el amor, el Rey de Espadas pide madurez y conversaciones honestas. Puede representar a una pareja racional y leal, que demuestra su afecto más con actos que con palabras. En una relación, invita a resolver los conflictos con un diálogo justo y acuerdos claros. Solo cuida que la lógica no ocupe todo el espacio: los sentimientos también merecen ser escuchados, nombrados y recibidos con cariño.",
    trabalho:
      "En el trabajo, la carta es excelente para cargos de liderazgo, consultoría, derecho, docencia y áreas que exigen análisis. Indica decisiones estratégicas, contratos y la necesidad de actuar con ética. Puede representar a un jefe o a un consejero con experiencia. En el dinero, favorece la planificación seria y la orientación especializada. Decide con base en datos, deja todo bien documentado y cumple lo que prometes, porque tu credibilidad es tu mayor patrimonio.",
    bemEstar:
      "En el bienestar, el Rey de Espadas recuerda que la mente también necesita descanso. Pensar demasiado y querer controlarlo todo cansa. Crea momentos para desconectarte, compartir con quienes amas y sentir sin analizar. Una rutina ordenada ayuda, siempre que deje espacio para la ligereza.",
    conselho:
      "Decide con claridad, ética y justicia. Escucha a todas las partes, apóyate en los hechos y asume la responsabilidad de tus elecciones, sin olvidar que la razón y la compasión siempre funcionan mejor juntas.",
    simOuNao: {
      resposta: "sim",
      texto:
        "La respuesta es sí, sobre todo si la decisión fue bien pensada y es justa para todas las personas involucradas.",
    },
  },
};

// Mensaje de la carta y preguntas de autoconocimiento (español, Latinoamérica). Cartas 57 a 63.
export const REFLEXOES_ES_ESPADAS_B: Record<number, ArcanoReflexao> = {
  57: {
    mensagem:
      "Puede que estés convencido de que no hay salida, y esa certeza pesa más que la situación misma. Vuelve a mirar, con calma. ¿Cuántas de esas rejas se construyeron con frases que te repites, como \"no va a funcionar\" o \"no soy capaz\"? Tus pies están libres, aunque la venda siga puesta. No hace falta resolverlo todo de una vez. Basta con correr un poco la venda y ver una sola opción nueva. Hoy, escribe tres alternativas para tu bloqueo, incluso las que parezcan poco probables.",
    perguntas: [
      "¿Qué frase sobre ti ha funcionado como una reja en los últimos tiempos?",
      "¿Qué harías si supieras con certeza que las ataduras están flojas?",
      "¿Quién podría ayudarte a ver una salida que todavía no has visto?",
    ],
  },
  58: {
    mensagem:
      "La madrugada tiene una manera de hacer que todo parezca más grande de lo que es. Los miedos que aparecen en la oscuridad hablan fuerte, pero casi nunca dicen la verdad completa. No tienes que vencerlos solo ni fingir que todo está bien. A veces, valentía es simplemente admitir que está difícil y dejar que alguien se acerque. Trátate con la misma ternura que tendrías con un amigo que no puede dormir. Antes de acostarte esta noche, escribe en un papel lo que te pesa y elige a una persona de confianza para hablar mañana.",
    perguntas: [
      "¿Qué preocupación vuelve con más frecuencia cuando intentas descansar?",
      "¿Cuánto de lo que temes ya pasó de verdad, y cuánto es anticipación?",
      "¿Con quién te sientes seguro para hablar de lo que te está pesando?",
    ],
  },
  59: {
    mensagem:
      "Algo llegó a su fin, y lo sabes, aunque una parte de ti todavía quiera seguir peleando. No hay vergüenza en reconocer que terminó. Hay, en realidad, una enorme dignidad en dejar de resistir y permitir que el capítulo se cierre. El cansancio que sientes es el peso de sostener algo que ya no existe. Cuando sueltas, queda espacio para respirar y para imaginar lo que viene. Esta noche, escribe una carta de despedida a aquello que terminó, agradeciendo lo que aprendiste, y guárdala sin prisa por volver a leerla.",
    perguntas: [
      "¿Qué sigues intentando salvar que, en el fondo, ya terminó?",
      "¿Qué lección te dejó este final que no habrías aprendido de otra manera?",
      "¿Cómo sería el primer día de tu vida después de este cierre?",
    ],
  },
  60: {
    mensagem:
      "Hay una pregunta dentro de ti que pide ser formulada. Tu mente está despierta, curiosa, con ganas de entender, y eso es un regalo. Usa esa energía a tu favor: lee, observa, pregunta sin miedo a parecer que no sabes. Quien aprende de verdad es quien admite que todavía tiene mucho por descubrir. Solo recuerda que esa misma mente rápida puede juzgar demasiado pronto. Escucha antes de concluir. Hoy, elige un tema que despierte tu curiosidad y dedica veinte minutos a aprender algo nuevo sobre él.",
    perguntas: [
      "¿Qué tema te hace brillar los ojos y nunca te has permitido estudiar?",
      "¿En qué situación reciente juzgaste demasiado rápido y luego cambiaste de opinión?",
      "¿Qué pregunta te da miedo hacer porque crees que ya deberías saber la respuesta?",
    ],
  },
  61: {
    mensagem:
      "Hay una fuerza en ti lista para avanzar, y ya no quiere esperar. Eso es valioso: tu claridad y tu valentía pueden abrir caminos que parecían cerrados. Pero la velocidad sin dirección se vuelve desgaste, y la franqueza sin cuidado se vuelve herida. Antes de salir al galope, mira a quienes están a tu lado y confirma que el destino sigue siendo el que quieres. La determinación rinde mucho más cuando tiene un mapa. Hoy, escribe tu meta en una frase y define el primer paso concreto para alcanzarla esta semana.",
    perguntas: [
      "¿Hacia dónde estás corriendo, y ese lugar todavía tiene sentido para ti?",
      "¿Qué conversación necesitas tener con más franqueza, y cómo puedes hacerlo con respeto?",
      "¿Qué detalle importante podrías estar atropellando por culpa de la prisa?",
    ],
  },
  62: {
    mensagem:
      "La experiencia te enseñó a ver más allá de las apariencias, y esa mirada es uno de tus mayores tesoros. Confía en ella. No tienes que aceptar medias verdades ni dar demasiadas explicaciones a quien no quiere escuchar. Los límites dichos con calma protegen tu paz. Al mismo tiempo, no dejes que las heridas del pasado endurezcan tu corazón. La reina sostiene la espada, pero mantiene la otra mano abierta. Hoy, identifica una situación en la que te has estado callando algo y di, con claridad y amabilidad, lo que necesita decirse.",
    perguntas: [
      "¿En qué área de tu vida has aceptado menos de lo que mereces?",
      "¿Qué herida antigua todavía influye en la forma en que confías en los demás?",
      "¿Cómo puedes decir una verdad difícil sin perder la ternura?",
    ],
  },
  63: {
    mensagem:
      "Llegó el momento de asumir la autoría de tus decisiones. Tienes criterio, conocimiento y experiencia suficientes para elegir con responsabilidad. No esperes que otra persona decida por ti ni que la respuesta perfecta caiga del cielo. Reúne los hechos, escucha a quien necesita ser escuchado y elige lo que es justo, aunque no sea lo más fácil. Liderar tu propia vida exige valentía y coherencia. Y recuerda: la firmeza combina bien con la amabilidad. Hoy, toma esa decisión que vienes postergando y comunícala a quienes involucra.",
    perguntas: [
      "¿Qué decisión importante has postergado esperando una certeza absoluta?",
      "¿En qué situación usas la lógica para evitar sentir lo que necesitas sentir?",
      "¿Qué valores quieres que guíen tus elecciones de ahora en adelante?",
    ],
  },
};
