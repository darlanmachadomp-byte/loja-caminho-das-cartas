import type { ArcanoTexto } from "./types";

// Textos originales en español (Latinoamérica). Cartas 1 a 10.
export const TEXTOS_ES_1: Record<number, ArcanoTexto> = {
  1: {
    palavrasChave: ["Iniciativa", "Habilidad", "Concentración", "Poder personal", "Manifestación"],
    palavrasInvertida: ["Manipulación", "Talento desperdiciado", "Inseguridad", "Promesas vacías"],
    resumo:
      "El Mago habla de iniciativa y talento: ya tienes las herramientas que necesitas, y el momento pide usarlas con foco para convertir ideas en hechos.",
    cena:
      "Un joven de túnica blanca y manto rojo está de pie frente a una mesa. Con la mano derecha levanta una varita hacia el cielo y con la izquierda señala la tierra. Sobre su cabeza flota el símbolo del infinito y en su cintura una serpiente se muerde la cola. En la mesa están los cuatro elementos del tarot: copa, espada, oro y basto. Alrededor crecen rosas y lirios. El gesto de sus manos resume la carta: lo que viene de arriba se hace real aquí abajo, a través de la acción.",
    significado: [
      "El Mago es la carta número uno, el momento en que la idea se convierte en movimiento. Cuando aparece en una lectura, indica que tienes a mano todo lo que necesitas para empezar: conocimientos, recursos y la capacidad de comunicar lo que quieres. No es una carta de espera, sino de iniciativa.",
      "Su planeta es Mercurio, ligado a la palabra, la mente rápida y los acuerdos. Por eso la carta favorece conversaciones, presentaciones, negociaciones y cualquier proyecto que dependa de tu habilidad. El secreto está en la concentración: los cuatro objetos de la mesa sirven de poco si intentas usarlos todos a la vez. Elige una meta y pon tu energía en ella. Lo que empieces ahora con una intención clara tiene buenas condiciones para avanzar.",
    ],
    invertida:
      "Invertido, El Mago muestra talento que no encuentra salida o que se usa de forma poco honesta. Puede hablar de inseguridad: sabes hacer algo, pero no confías en ti y lo dejas para después. También puede señalar a alguien que habla muy bien, promete mucho y entrega poco, a veces tú mismo. La carta pide revisar intenciones y bajar las ideas a la tierra con pasos concretos, sin trucos ni atajos.",
    amor:
      "En el amor, El Mago trae seducción y buena comunicación. Si estás sin pareja, es un buen momento para tomar la iniciativa: escribir, invitar, mostrarte como eres. En una relación, pide hablar claro y proponer algo nuevo en lugar de esperar que el otro adivine. Ojo con el encanto que solo busca impresionar: el vínculo crece con palabras que luego se cumplen.",
    trabalho:
      "En el trabajo, la carta favorece a quien quiere mostrar lo que sabe: una entrevista, una presentación, un lanzamiento o un negocio propio. Tus habilidades están en primer plano y la gente lo nota. En el dinero, indica que puedes generar ingresos con tu talento si lo organizas bien. Ten cuidado con los acuerdos de palabra: deja todo por escrito y revisa los detalles.",
    bemEstar:
      "En el bienestar, El Mago recuerda que tienes más recursos de los que crees para cuidarte. Elige un hábito pequeño y concreto, como dormir a la misma hora o caminar unos minutos, y sostenlo. También invita a ordenar la mente: escribir tus ideas ayuda a bajar el ruido.",
    conselho:
      "Usa lo que ya tienes. No esperes más recursos ni el momento ideal: define una meta clara, concentra tu energía en ella y da el primer paso con confianza en tus habilidades.",
    simOuNao: {
      resposta: "sim",
      texto:
        "El Mago responde que sí, especialmente si la pregunta depende de tu esfuerzo o de tu iniciativa. El resultado está en tus manos.",
    },
  },
  2: {
    palavrasChave: ["Intuición", "Silencio", "Misterio", "Sabiduría interior", "Paciencia"],
    palavrasInvertida: ["Desconexión interior", "Secretos", "Dudas", "Ignorar la intuición"],
    resumo:
      "La Sacerdotisa habla de intuición y silencio: no todo se resuelve con prisa, y a veces la respuesta llega cuando dejas de buscarla afuera.",
    cena:
      "Una mujer de manto azul está sentada entre dos columnas, una negra con la letra B y otra blanca con la letra J. Detrás de ella cuelga un velo adornado con granadas que deja ver un poco de agua. Lleva una corona con forma de luna, una cruz en el pecho y una luna creciente a sus pies. En su regazo sostiene un pergamino medio oculto con la palabra TORA. Las columnas hablan de opuestos, el velo de lo que aún no se revela y el pergamino de un saber que no se entrega a la primera.",
    significado: [
      "La Sacerdotisa es la carta número dos y representa el conocimiento que no viene de los libros, sino de adentro. Cuando aparece en una lectura, pide que bajes el ritmo y prestes atención a lo que sientes, a los sueños, a las corazonadas y a los detalles que otros pasan por alto.",
      "Regida por la Luna, la carta habla de ciclos y de cosas que maduran en silencio. Puede indicar que todavía falta información, que hay algo escondido o que no es el momento de actuar, sino de observar. No significa quedarse quieto por miedo, sino esperar con calma hasta que lo importante se muestre. Confía en lo que ya intuyes, aunque no puedas explicarlo del todo. Las respuestas llegan a su tiempo.",
    ],
    invertida:
      "Invertida, La Sacerdotisa sugiere que te alejaste de tu voz interior. Puedes estar buscando respuestas en todos lados menos en ti, o tomando decisiones solo para complacer a otros. También puede señalar secretos que pesan, información que alguien guarda o tu propia dificultad para mostrar lo que sientes. La carta pide un silencio honesto: un rato a solas, sin pantallas ni opiniones ajenas, para volver a escucharte. Tu intuición sigue ahí, solo necesita espacio.",
    amor:
      "En el amor, La Sacerdotisa trae una atracción profunda y algo misteriosa. Si estás sin pareja, puede indicar a alguien que te interesa pero que todavía no se muestra del todo, o un sentimiento que guardas sin decir. En una relación, pide conexión más allá de las palabras y respeto por los espacios de cada uno. Si algo no te cierra, escucha tu intuición antes de pedir explicaciones.",
    trabalho:
      "En el trabajo, la carta favorece la investigación, el estudio y las tareas que exigen discreción. Es un momento para observar antes de opinar y para no revelar tus planes antes de tiempo. Puede indicar que hay información que todavía no llegó a tus manos. En el dinero, aconseja prudencia: evita decisiones grandes hasta tener todos los datos y desconfía de las ofertas poco claras.",
    bemEstar:
      "En el bienestar, La Sacerdotisa invita al descanso y al recogimiento. Momentos de silencio, meditación, escribir un diario o anotar tus sueños pueden ayudarte a ordenar emociones. También recuerda respetar tu ritmo y no forzarte a estar siempre disponible para los demás.",
    conselho:
      "Haz una pausa y escucha. Antes de decidir, date tiempo para sentir lo que de verdad quieres. La respuesta que buscas puede estar más cerca de lo que crees, dentro de ti.",
    simOuNao: {
      resposta: "talvez",
      texto:
        "La Sacerdotisa responde que tal vez: todavía falta información o no es el momento de saberlo. Espera un poco y escucha tu intuición.",
    },
  },
  3: {
    palavrasChave: ["Abundancia", "Fertilidad", "Creatividad", "Cuidado", "Placer"],
    palavrasInvertida: ["Descuido de sí", "Bloqueo creativo", "Dependencia", "Exceso"],
    resumo:
      "La Emperatriz habla de abundancia y creatividad: lo que cuidas con cariño florece, y es momento de disfrutar, crear y dejar que las cosas crezcan.",
    cena:
      "Una mujer está sentada en un trono lleno de cojines, en medio de la naturaleza. Lleva una corona de doce estrellas, un vestido estampado con granadas y un cetro en la mano. A su lado, un escudo con forma de corazón muestra el símbolo de Venus. A sus pies crece un campo de trigo y detrás hay un bosque y un arroyo que cae en cascada. Todo en la escena habla de fertilidad y de vida que se renueva: la tierra produce, el agua fluye y ella disfruta de lo que cuida.",
    significado: [
      "La Emperatriz es la carta número tres y representa la fuerza que hace crecer las cosas. Cuando aparece en una lectura, anuncia una etapa fértil: proyectos que avanzan, ideas que toman forma, relaciones que se vuelven más cálidas. Es la energía del cuidado, de nutrir lo que importa con tiempo y constancia.",
      "Regida por Venus, la carta también habla de belleza, placer y conexión con el cuerpo. Recuerda que disfrutar no es un premio que se gana al final, sino parte del camino. Puede indicar maternidad o paternidad, en sentido literal o simbólico, como dar vida a un proyecto creativo. Su mensaje central es que la abundancia nace de cuidar y de permitir que las cosas sigan su ritmo natural.",
    ],
    invertida:
      "Invertida, La Emperatriz muestra que el cuidado se desequilibró. Puede ser que estés atendiendo a todos menos a ti, o que dependas demasiado de otros para sentirte bien. También puede hablar de bloqueo creativo, la sensación de que nada florece por más que lo intentes. Otra lectura es el exceso: una comodidad que se vuelve estancamiento. La carta pide volver a lo básico, a tu cuerpo, a lo que te inspira y a límites sanos.",
    amor:
      "En el amor, La Emperatriz es una de las cartas más cariñosas del tarot. Si estás sin pareja, aumenta tu magnetismo y favorece encuentros donde te sientes a gusto contigo. En una relación, trae ternura, sensualidad y ganas de construir algo juntos, a veces incluso un hogar o una familia. Solo pide cuidado para que el amor no se vuelva control ni sobreprotección.",
    trabalho:
      "En el trabajo, la carta favorece lo creativo y todo lo que crece con el tiempo: proyectos propios, emprendimientos, áreas como el diseño, el arte, el cuidado o la alimentación. Los resultados aparecen si cultivas con paciencia. En el dinero, indica prosperidad y comodidad, pero también recuerda no gastarlo todo en placeres del momento. Invierte una parte en lo que seguirá dando frutos.",
    bemEstar:
      "En el bienestar, La Emperatriz invita a reconectar con el cuerpo y los sentidos: una comida rica preparada con calma, tiempo en la naturaleza, un baño largo o una tarde sin culpa. Cuidarte con cariño no es egoísmo, es lo que te permite cuidar de lo demás.",
    conselho:
      "Cuida lo que quieres ver crecer. Dale tiempo, atención y cariño, y no olvides incluirte en esa lista. Disfruta el proceso: la abundancia también se construye con placer. Lo que nace con amor echa raíces fuertes.",
    simOuNao: {
      resposta: "sim",
      texto:
        "La Emperatriz responde que sí, sobre todo en temas de amor, creatividad y proyectos que necesitan crecer. Es un sí que llega a su ritmo.",
    },
  },
  4: {
    palavrasChave: ["Estructura", "Autoridad", "Estabilidad", "Disciplina", "Liderazgo"],
    palavrasInvertida: ["Rigidez", "Autoritarismo", "Falta de límites", "Desorden"],
    resumo:
      "El Emperador habla de orden y liderazgo: es momento de poner límites claros, organizar tus planes y asumir con firmeza lo que depende de ti.",
    cena:
      "Un hombre mayor, de barba blanca, está sentado en un trono de piedra decorado con cuatro cabezas de carnero. Bajo el manto rojo se ve una armadura. En la mano derecha sostiene un cetro con forma de ankh y en la izquierda un orbe dorado. Detrás se levantan montañas áridas y, al pie, corre un río pequeño. Los carneros remiten a Aries, la energía de la iniciativa. La piedra, la armadura y las montañas hablan de solidez: lo que se construye con disciplina resiste el tiempo.",
    significado: [
      "El Emperador es la carta número cuatro y representa la estructura que sostiene la vida. Cuando aparece en una lectura, pide orden, reglas claras y decisiones firmes. Es la energía de quien asume responsabilidades, establece límites y protege lo que construyó. Puede hablar de ti en el papel de líder o de una figura de autoridad que influye en tu situación.",
      "Después de la abundancia de La Emperatriz, llega el momento de organizar. La carta recuerda que la libertad también necesita un marco: un horario, un presupuesto, un plan con etapas. No se trata de ser duro, sino de ser confiable. Con constancia y claridad, lo que hoy parece una idea suelta puede volverse algo estable y duradero. La autoridad que propone es la de quien da el ejemplo.",
    ],
    invertida:
      "Invertido, El Emperador muestra un problema con el poder o con el orden. Puede ser rigidez: reglas que ya no sirven, control excesivo, dificultad para escuchar otras opiniones. También puede señalar a una figura autoritaria que te limita, en la familia o en el trabajo. En el otro extremo, habla de falta de estructura: desorden, promesas sin cumplir, decisiones que nadie toma. La carta pide encontrar un punto firme pero flexible.",
    amor:
      "En el amor, El Emperador trae estabilidad y compromiso. Si estás sin pareja, puede anunciar a alguien maduro, protector y con las cosas claras. En una relación, favorece los acuerdos, los planes concretos y la sensación de seguridad. El cuidado está en no confundir protección con control: una relación sana tiene reglas acordadas entre los dos, no impuestas por uno solo.",
    trabalho:
      "En el trabajo, la carta es excelente para asumir un cargo de liderazgo, organizar un equipo o poner en orden un negocio. Favorece procesos, contratos, metas medibles y relaciones con jefes o instituciones. En el dinero, pide disciplina: un presupuesto claro, control de gastos y planificación a largo plazo. Es una carta de construcción lenta, pero segura. Los resultados llegan con método.",
    bemEstar:
      "En el bienestar, El Emperador sugiere crear una rutina que te dé estabilidad: horarios para descansar, comer y moverte. Tener una estructura simple ayuda a bajar la ansiedad del día a día. También pide límites con lo que te desgasta, sin exigirte de más.",
    conselho:
      "Pon orden y asume el mando de tu vida. Define reglas claras, cumple lo que prometes y protege lo que construiste. La firmeza bien usada te da libertad, no te la quita.",
    simOuNao: {
      resposta: "sim",
      texto:
        "El Emperador responde que sí cuando la pregunta depende de planificación, esfuerzo y constancia. Es un sí firme que exige compromiso.",
    },
  },
  5: {
    palavrasChave: ["Tradición", "Enseñanza", "Espiritualidad", "Instituciones", "Valores compartidos"],
    palavrasInvertida: ["Rebeldía", "Dogmatismo", "Romper normas", "Cuestionar creencias"],
    resumo:
      "El Hierofante habla de tradición y aprendizaje: buscar guía en quien sabe más, seguir valores firmes y encontrar sentido en lo que compartes con otros.",
    cena:
      "Una figura religiosa está sentada entre dos columnas grises. Lleva una triple corona y un manto rojo, y levanta la mano derecha en un gesto de bendición. Con la izquierda sostiene un báculo con una triple cruz. A sus pies hay dos llaves cruzadas y, frente a él, dos monjes arrodillados escuchan. Las llaves representan el acceso a un conocimiento que se transmite de maestro a alumno. Los monjes muestran que este saber se recibe en comunidad, dentro de una tradición.",
    significado: [
      "El Hierofante es la carta número cinco y representa la sabiduría que se transmite de generación en generación. Cuando aparece en una lectura, habla de enseñanzas, reglas, rituales y grupos que comparten una misma forma de ver la vida. Puede ser una escuela, una religión, una familia o cualquier institución que te da pertenencia. Lo importante es que esas reglas te ayuden a crecer.",
      "La carta también señala la figura del maestro o mentor: alguien con experiencia que puede orientarte. Puede pedir que busques ese consejo o que tú ocupes ese lugar para otros. En muchos casos, indica que lo más seguro ahora es seguir el camino probado, respetar los pasos y aprender antes de innovar. Su mensaje es que la tradición, bien entendida, ofrece raíces y no cadenas.",
    ],
    invertida:
      "Invertido, El Hierofante pone en duda las reglas. Puede indicar que una norma, una creencia o una institución ya no tiene sentido para ti y que necesitas encontrar tu propio camino. Esa rebeldía puede ser sana si nace de la reflexión. También puede señalar lo contrario: un grupo o una persona que impone verdades sin dejar espacio para preguntas. La carta pide revisar en qué crees por convicción y en qué solo por costumbre.",
    amor:
      "En el amor, El Hierofante favorece las relaciones serias y los compromisos formales, como un noviazgo oficial, una boda o conocer a la familia. Si estás sin pareja, puede indicar un encuentro a través de amigos, del trabajo o de un grupo con valores parecidos. En una relación, pide hablar de lo que cada uno considera importante. Compartir valores le da al vínculo bases sólidas.",
    trabalho:
      "En el trabajo, la carta favorece los estudios, las certificaciones, las empresas grandes y los entornos con normas claras. Es un buen momento para aprender de alguien con más experiencia o para enseñar lo que ya dominas. Puede pedir seguir los procedimientos en lugar de improvisar. En el dinero, aconseja opciones conocidas y seguras, y buscar asesoría profesional antes de decisiones importantes.",
    bemEstar:
      "En el bienestar, El Hierofante invita a buscar prácticas que te den sentido y pertenencia: una rutina espiritual, un grupo de apoyo, una clase con otras personas. También sugiere apoyarte en alguien de confianza. Los pequeños rituales diarios pueden traer calma y conexión.",
    conselho:
      "Busca orientación en quien tiene experiencia y respeta los pasos del proceso. Aprende de la tradición, quédate con lo que tiene sentido para ti y comparte lo que sabes con los demás.",
    simOuNao: {
      resposta: "sim",
      texto:
        "El Hierofante responde que sí cuando sigues el camino tradicional y das los pasos correctos. Si buscas un atajo, la respuesta se vuelve más incierta.",
    },
  },
  6: {
    palavrasChave: ["Amor", "Elección", "Unión", "Valores", "Armonía"],
    palavrasInvertida: ["Indecisión", "Desequilibrio", "Conflicto de valores", "Desencuentro"],
    resumo:
      "Los Enamorados hablan de amor y de elecciones: unir corazón y valores para decidir con sinceridad qué camino, persona o propuesta quieres de verdad.",
    cena:
      "Un hombre y una mujer desnudos están de pie, uno frente al otro, bajo un ángel de alas abiertas que los bendice desde las nubes. Detrás del ángel brilla un sol grande. Junto a la mujer hay un árbol con frutos y una serpiente enroscada, y junto al hombre, un árbol con hojas de fuego. Al fondo se ve una montaña. La desnudez habla de sinceridad, sin máscaras. Los árboles recuerdan que toda unión implica elegir, y el ángel muestra que la mejor elección une deseo y conciencia.",
    significado: [
      "Los Enamorados es la carta número seis y, aunque su nombre remite al romance, su tema central es la elección. Cuando aparece en una lectura, muestra un momento en que necesitas decidir algo importante, en el amor o en otra área, y esa decisión dice mucho de quién eres y de lo que valoras. No se trata solo de con quién estar, sino de cómo quieres vivir.",
      "Regida por Géminis, la carta habla de dualidad, diálogo y encuentro. Puede anunciar una relación significativa, una sociedad o un vínculo en el que hay armonía y atracción. También pide coherencia: elegir lo que está alineado con tus valores, no solo lo que parece más cómodo o lo que otros esperan. Cuando corazón y razón van juntos, la decisión se siente clara y en paz.",
    ],
    invertida:
      "Invertida, la carta de Los Enamorados muestra desequilibrio en una relación o en una decisión. Puede haber indecisión, miedo a elegir y perder algo, o la tendencia a dejar que otros decidan por ti. También puede señalar una relación donde uno da más que el otro, o valores que ya no coinciden. La carta pide honestidad contigo: qué quieres de verdad y qué estás sosteniendo solo por costumbre o por miedo.",
    amor:
      "En el amor, Los Enamorados es una de las cartas más favorables. Si estás sin pareja, puede anunciar una atracción fuerte y recíproca, o la necesidad de elegir entre dos personas o caminos. En una relación, trae complicidad, diálogo y un nuevo nivel de compromiso. También pregunta si los dos quieren lo mismo: el amor se fortalece cuando hay valores en común.",
    trabalho:
      "En el trabajo, la carta habla de sociedades, alianzas y decisiones de carrera. Puede anunciar una propuesta que te obliga a elegir entre dos caminos, o una colaboración con alguien con quien te entiendes bien. Elige lo que coincide con tus valores, no solo con el sueldo. En el dinero, pide decisiones conscientes y acuerdos claros con socios o con tu pareja.",
    bemEstar:
      "En el bienestar, Los Enamorados invita a buscar armonía entre lo que piensas, sientes y haces. Rodearte de vínculos que te hacen bien y alejarte de los que te desgastan es una forma de cuidarte. También recuerda tratarte con el mismo cariño que das a los demás.",
    conselho:
      "Elige con el corazón, pero también con tus valores. Antes de decidir, pregúntate qué opción te deja en paz contigo. Una elección sincera vale más que una elección cómoda. Y cuando elijas, comprométete de verdad.",
    simOuNao: {
      resposta: "sim",
      texto:
        "La carta de Los Enamorados responde que sí, sobre todo en temas de amor y alianzas. Si hay dos caminos, el sí es para el que coincide con tus valores.",
    },
  },
  7: {
    palavrasChave: ["Determinación", "Victoria", "Avance", "Autocontrol", "Dirección"],
    palavrasInvertida: ["Falta de rumbo", "Impulsividad", "Estancamiento", "Fuerzas en conflicto"],
    resumo:
      "El Carro habla de determinación y avance: con foco y control de tus emociones, puedes llevar tus planes adelante y superar los obstáculos del camino.",
    cena:
      "Un joven con armadura va de pie en un carro de piedra, bajo un dosel lleno de estrellas. Lleva una corona con una estrella y lunas crecientes en los hombros, y en la mano sostiene una varita. Frente al carro descansan dos esfinges, una negra y otra blanca, que miran hacia lados distintos. El conductor no tiene riendas. Detrás quedan un río y una ciudad amurallada. Las esfinges son fuerzas opuestas, y la ausencia de riendas muestra que las guía con la voluntad, no con la fuerza.",
    significado: [
      "El Carro es la carta número siete y representa el movimiento decidido hacia una meta. Cuando aparece en una lectura, anuncia avances, logros y la capacidad de superar obstáculos. Puede hablar de un viaje, una mudanza, un proyecto que despega o una competencia que se gana con esfuerzo. Es la carta de quien ya decidió y ahora se pone en marcha, sin esperar que el camino se despeje solo.",
      "Regida por Cáncer, la carta muestra que la armadura protege un mundo emocional intenso. El verdadero triunfo de El Carro es interno: lograr que las emociones, los miedos y los deseos opuestos vayan en la misma dirección. No pide fuerza bruta, sino foco, disciplina y confianza en ti. Cuando sabes a dónde vas, encuentras la manera de llegar.",
    ],
    invertida:
      "Invertido, El Carro muestra un avance que se traba. Puede haber falta de rumbo, metas poco claras o la sensación de que cada parte de ti tira hacia un lado distinto. También puede indicar impulsividad: querer ganar a cualquier costo, avanzar sin escuchar o forzar situaciones. La carta pide detenerte, revisar el mapa y recuperar el control antes de volver a acelerar. A veces, el mejor avance empieza con una pausa bien usada.",
    amor:
      "En el amor, El Carro trae movimiento. Si estás sin pareja, favorece tomar la iniciativa y salir a conocer gente, quizás en un viaje o en un lugar nuevo. En una relación, puede indicar un paso adelante, como irse a vivir juntos, o la necesidad de que ambos vayan en la misma dirección. Cuidado con querer controlarlo todo: el amor avanza mejor cuando los dos conducen.",
    trabalho:
      "En el trabajo, la carta es excelente para metas ambiciosas, ascensos, competencias y proyectos con plazos. Tu determinación se nota y abre puertas. Puede indicar también viajes de trabajo o traslados. En el dinero, muestra progreso gracias al esfuerzo, siempre que mantengas el foco y no te dispersen los gastos impulsivos. Define tu objetivo y avanza con constancia. Cada pequeño logro te acerca a la meta.",
    bemEstar:
      "En el bienestar, El Carro invita a canalizar la energía en movimiento: una caminata, un deporte o cualquier actividad que te ayude a soltar tensiones. También pide atención a las emociones que cargas bajo la armadura. Avanzar está bien, pero también necesitas pausas para recargar.",
    conselho:
      "Define a dónde quieres llegar y mantén el rumbo. Ordena tus emociones, no dejes que la duda o la prisa tomen el control, y avanza con firmeza. La victoria llega con foco y constancia.",
    simOuNao: {
      resposta: "sim",
      texto:
        "El Carro responde que sí, con fuerza, cuando la meta depende de tu determinación. Es un sí que exige foco y acción.",
    },
  },
  8: {
    palavrasChave: ["Coraje", "Paciencia", "Compasión", "Fuerza interior", "Autodominio"],
    palavrasInvertida: ["Inseguridad", "Impaciencia", "Emociones desbordadas", "Duda de sí"],
    resumo:
      "La Fuerza habla de coraje sereno: dominar los impulsos con paciencia y compasión, sabiendo que la verdadera fuerza es suave y nace de adentro.",
    cena:
      "Una mujer vestida de blanco, con una guirnalda de flores en la cabeza y en la cintura, sujeta con delicadeza la boca de un león. El animal no se resiste: baja la cabeza y parece tranquilo. Sobre ella flota el símbolo del infinito, el mismo que aparece en El Mago. Al fondo hay un cielo amarillo y una montaña azul. El león representa los instintos y las emociones intensas. La mujer no lo vence con golpes, sino con calma y cariño, y esa es la lección de la carta.",
    significado: [
      "La Fuerza es la carta número ocho en el tarot Rider-Waite y habla de un poder que no necesita gritar. Cuando aparece en una lectura, muestra que tienes la capacidad de enfrentar una situación difícil con paciencia, firmeza y el corazón abierto. Es el coraje de quien mantiene la calma cuando todo invita a reaccionar.",
      "Regida por Leo, la carta habla de orgullo, pasión y autoestima, pero en su versión más madura. Pide que aprendas a convivir con tus emociones intensas sin dejar que te dominen y sin reprimirlas. También puede indicar que la mejor forma de tratar a alguien difícil es con empatía y no con confrontación. La verdadera fuerza está en el autodominio y en una confianza tranquila en ti.",
    ],
    invertida:
      "Invertida, La Fuerza muestra que la confianza en ti está débil o que las emociones tomaron el control. Puede haber inseguridad, miedo a no estar a la altura o la sensación de no tener energía para seguir. También puede señalar reacciones impulsivas, enojo o impaciencia que complican las cosas. La carta pide tratarte con más compasión y recordar que la fuerza vuelve cuando dejas de pelear contigo. Un paso pequeño, dado con calma, ya es una muestra de fuerza.",
    amor:
      "En el amor, La Fuerza trae pasión y ternura al mismo tiempo. Si estás sin pareja, tu seguridad tranquila resulta atractiva y favorece vínculos auténticos. En una relación, pide paciencia para atravesar momentos difíciles y escuchar antes de reaccionar. También puede indicar que el amor ayuda a sanar viejas heridas emocionales, siempre que haya respeto y cariño mutuo. La conquista llega con constancia, no con presión.",
    trabalho:
      "En el trabajo, la carta favorece la perseverancia y el liderazgo amable. Puede indicar un desafío que se supera con calma, una negociación delicada o un equipo que necesita a alguien que calme los ánimos. Tu constancia termina siendo reconocida. En el dinero, pide control de los impulsos: evita las compras por emoción y ten paciencia con los resultados. No hace falta imponerte para que te respeten.",
    bemEstar:
      "En el bienestar, La Fuerza invita a tratarte con amabilidad, como tratarías a alguien que quieres. La respiración consciente, el yoga o un momento para procesar lo que sientes pueden ayudarte. No necesitas ser fuerte todo el tiempo: reconocer tu cansancio también es un acto de coraje.",
    conselho:
      "Enfrenta la situación con calma y corazón. No necesitas imponerte ni forzar nada: la paciencia, la empatía y la confianza en ti son más poderosas que cualquier enfrentamiento. La suavidad también es poder.",
    simOuNao: {
      resposta: "sim",
      texto:
        "La Fuerza responde que sí, aunque el resultado pide paciencia. Es un sí que se alcanza con constancia y con calma, no con presión.",
    },
  },
  9: {
    palavrasChave: ["Introspección", "Soledad elegida", "Búsqueda", "Sabiduría", "Prudencia"],
    palavrasInvertida: ["Aislamiento", "Soledad no deseada", "Desconexión", "Evitar el mundo"],
    resumo:
      "El Ermitaño habla de introspección: alejarte un poco del ruido para encontrar respuestas propias y avanzar a tu ritmo, guiado por tu propia luz.",
    cena:
      "Un anciano de barba blanca, cubierto con un manto gris y capucha, está de pie en la cima de una montaña nevada. En la mano derecha levanta un farol con una estrella de seis puntas en su interior y con la izquierda se apoya en un bastón. Mira hacia abajo, como iluminando el camino. La montaña muestra que llegó lejos, el farol es la sabiduría que encontró y el bastón, la paciencia de quien camina despacio. Su luz también sirve para guiar a otros.",
    significado: [
      "El Ermitaño es la carta número nueve y representa el momento de mirar hacia adentro. Cuando aparece en una lectura, pide pausa, reflexión y algo de distancia del ruido exterior. No es un castigo ni una señal de tristeza, sino una invitación a escucharte y a entender qué quieres realmente antes de dar el siguiente paso.",
      "Regida por Virgo, la carta habla de análisis, prudencia y búsqueda de sentido. Puede indicar un periodo de estudio, de autoconocimiento o de alejamiento elegido de ciertas personas o situaciones. También puede representar a un mentor sabio que aparece en tu vida, o a ti cumpliendo ese papel para alguien más. Avanzar despacio, con conciencia, también es avanzar. La luz que buscas no está lejos: la llevas contigo.",
    ],
    invertida:
      "Invertido, El Ermitaño puede hablar de un aislamiento que ya no ayuda. Lo que empezó como un tiempo para ti puede haberse convertido en soledad no deseada o en una forma de evitar el mundo. También puede indicar lo contrario: miedo a estar contigo, buscar compañía todo el tiempo para no pensar. La carta pide equilibrio: cuidar tu espacio interior sin cerrar la puerta a los demás. Un mensaje o una conversación sincera pueden ser el primer paso para volver.",
    amor:
      "En el amor, El Ermitaño pide tiempo. Si estás sin pareja, puede indicar un periodo para conocerte mejor antes de abrirte a alguien, y eso está bien. En una relación, sugiere respetar los espacios individuales o hablar con calma sobre lo que cada uno necesita. A veces muestra a una persona reservada, que se toma su tiempo para mostrar lo que siente.",
    trabalho:
      "En el trabajo, la carta favorece la investigación, la planificación y el trabajo individual o especializado. Es un buen momento para estudiar, perfeccionar una habilidad o repensar tu carrera con calma. Puede indicar que necesitas alejarte de la presión para tomar una buena decisión. En el dinero, aconseja prudencia, gastos moderados y evitar decisiones apresuradas. El consejo de alguien con experiencia puede ser valioso.",
    bemEstar:
      "En el bienestar, El Ermitaño invita a buscar momentos de silencio: caminatas a solas, meditación, lectura o tiempo sin redes sociales. Estar contigo puede ser reparador. También puedes retomar una actividad tranquila que te gusta, como escribir o dibujar. Solo recuerda mantener el contacto con las personas que te hacen bien.",
    conselho:
      "Haz una pausa y busca tus propias respuestas. Aléjate un poco del ruido, escucha tu voz interior y avanza a tu ritmo. La claridad llega cuando te das tiempo para pensar.",
    simOuNao: {
      resposta: "talvez",
      texto:
        "El Ermitaño responde que tal vez: la respuesta todavía necesita tiempo y reflexión. Antes de decidir, conviene pensar con calma.",
    },
  },
  10: {
    palavrasChave: ["Cambio", "Ciclos", "Destino", "Oportunidad", "Movimiento"],
    palavrasInvertida: ["Resistencia al cambio", "Mala racha", "Ciclos repetidos", "Falta de control"],
    resumo:
      "La Rueda de la Fortuna habla de ciclos y cambios: la vida gira, llegan oportunidades nuevas y conviene fluir con el movimiento en vez de resistirlo.",
    cena:
      "Una gran rueda flota entre las nubes. En ella se leen letras que forman palabras como TARO y el nombre divino en hebreo, junto a símbolos de la alquimia. Una serpiente desciende por un lado y una figura con cabeza de chacal sube por el otro. En lo alto, una esfinge sostiene una espada. En las cuatro esquinas, un ángel, un águila, un toro y un león alados leen libros. La serpiente y el chacal muestran que todo baja y sube, la esfinge representa el equilibrio y las cuatro figuras, lo que permanece estable mientras todo cambia.",
    significado: [
      "La Rueda de la Fortuna es la carta número diez y representa los ciclos de la vida. Cuando aparece en una lectura, anuncia un giro: algo cambia, a veces de forma inesperada, y abre una nueva etapa. Suele traer buenas noticias, oportunidades y la sensación de que las cosas empiezan a moverse después de un tiempo de espera.",
      "Regida por Júpiter, el planeta de la expansión y la suerte, la carta tiene un tono favorable. Pero también recuerda que nada es permanente: lo que sube puede bajar y lo que baja vuelve a subir. Por eso pide aprovechar los buenos momentos sin apegarte y atravesar los difíciles sabiendo que pasarán. No todo depende de ti, pero sí la forma en que respondes a cada vuelta.",
    ],
    invertida:
      "Invertida, La Rueda de la Fortuna puede indicar una racha difícil, retrasos o cambios que no esperabas. También habla de resistencia: aferrarte a algo que ya terminó o repetir los mismos patrones una y otra vez. La carta recuerda que la rueda sigue girando y que este momento también pasará. Pregúntate qué puedes aprender de la situación y qué hábito te conviene cambiar para cortar el ciclo. Lo que hoy pesa no define todo lo que vendrá.",
    amor:
      "En el amor, La Rueda de la Fortuna trae movimiento y sorpresas. Si estás sin pareja, puede anunciar un encuentro inesperado, de esos que parecen cosa del destino. En una relación, indica una nueva etapa, un cambio que renueva el vínculo o la necesidad de adaptarse juntos. También puede traer de vuelta a alguien del pasado: piensa bien si es un nuevo comienzo o un ciclo repetido.",
    trabalho:
      "En el trabajo, la carta anuncia cambios y oportunidades: una propuesta nueva, un giro en la empresa o una puerta que se abre cuando menos lo esperas. Es momento de estar atento y moverte rápido. En el dinero, puede indicar una mejora o una entrada inesperada, pero recuerda que la fortuna gira: ahorra en los buenos momentos para estar tranquilo en los más flojos.",
    bemEstar:
      "En el bienestar, La Rueda de la Fortuna invita a aceptar que las emociones también tienen ciclos. Hay días con más energía y otros con menos, y está bien. Cambiar algo de tu rutina, aunque sea pequeño, puede renovar tu ánimo y darte una nueva perspectiva.",
    conselho:
      "Fluye con el cambio en lugar de resistirlo. Aprovecha las oportunidades que aparecen, prepárate para los giros y recuerda que ningún momento, bueno o malo, dura para siempre. Cada vuelta trae algo para aprender.",
    simOuNao: {
      resposta: "sim",
      texto:
        "La Rueda de la Fortuna responde que sí, sobre todo si buscas un cambio o una oportunidad. Es un sí que puede llegar de forma inesperada.",
    },
  },
};
