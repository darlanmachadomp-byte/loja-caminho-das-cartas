import type { ArcanoReflexao, ArcanoTexto } from "../types";

// Textos originales en español (Latinoamérica). Copas, del Ocho al Rey (cartas 43 a 49).
export const TEXTOS_ES_COPAS_B: Record<number, ArcanoTexto> = {
  43: {
    palavrasChave: ["Partida", "Búsqueda de sentido", "Desapego", "Valentía emocional", "Giro interior"],
    palavrasInvertida: ["Miedo a irse", "Apego a lo que se vació", "Huida sin rumbo", "Indecisión"],
    resumo:
      "El Ocho de Copas habla de irse con valentía: dejar lo que ya no nutre el alma, aunque no sepas qué viene, para buscar algo más verdadero.",
    cena:
      "Bajo una luna que parece eclipsada, una figura con capa roja y un bastón en la mano sube por un sendero de piedras hacia las montañas, de espaldas a quien mira la carta. En primer plano quedan ocho copas apiladas, cinco abajo y tres arriba, con un hueco visible entre ellas. A un lado corre agua poco profunda. Las copas enteras muestran que nada se rompió y, aun así, algo falta: el hueco es ese vacío. La luna habla de la noche interior, y el bastón, de la decisión de seguir buscando sentido.",
    significado: [
      "El número ocho trae movimiento después de la estabilidad, y en Copas ese movimiento es emocional. La carta aparece cuando algo que construiste con cariño, ya sea una relación, un trabajo, un hábito o un papel, sigue en pie, pero dejó de nutrirte. En la escena no hay pelea ni tragedia. Solo existe la percepción honesta de que quedarse costaría más que partir.",
      "Es una carta de madurez. Reconoce todo lo que invertiste y, aun así, te invita a dar la vuelta para buscar algo más fiel a la persona en la que te estás convirtiendo. Irse aquí no siempre significa marcharse físicamente: puede ser cambiar de actitud, cerrar un ciclo interno o dejar de insistir en lo que no responde. El camino se vuelve solitario por un tiempo, y está bien.",
    ],
    invertida:
      "Invertido, el Ocho de Copas suele mostrar a alguien que sabe que necesita irse, pero sigue parado frente a las copas. El miedo al vacío, la culpa o el apego al tiempo invertido le atan los pies. En otros casos señala lo contrario: partidas repetidas, escapar cada vez que la conversación se pone difícil, sin enfrentar nunca lo que molesta. La carta te pide distinguir entre desapego y huida, y elegir con conciencia, no por impulso ni por inercia.",
    amor:
      "En el amor, el Ocho de Copas habla de reconocer cuando una relación quedó vacía, aunque no haya un gran motivo para terminar. Puede indicar un distanciamiento, una pausa o la decisión de dejar de mendigar atención. Si estás sin pareja, sugiere soltar el recuerdo de alguien que no va a volver. En una pareja que quiere seguir, pide una conversación sincera sobre lo que dejó de alimentar a los dos.",
    trabalho:
      "En el trabajo, la carta aparece cuando el empleo paga las cuentas, pero ya no tiene sentido para ti. Puede anunciar un cambio de área, una renuncia bien planeada o el abandono de un proyecto que consumió energía sin dar frutos. Antes de irte, arma un fondo de reserva y define el siguiente paso posible. En el dinero, sugiere revisar gastos que solo existen por costumbre y llevar tus recursos hacia lo que importa ahora.",
    bemEstar:
      "En el bienestar, el Ocho de Copas pide respeto por el cansancio emocional. Alejarte de ambientes y conversaciones que te agotan también es autocuidado. Regálate momentos de soledad elegida, como una caminata al final del día o unas páginas de diario, para escuchar lo que de verdad estás buscando.",
    conselho:
      "Agradece lo que construiste y permítete partir cuando el alma lo pide. No necesitas tener el destino resuelto para dar el primer paso: basta la honestidad de admitir que ese ya no es tu lugar.",
    simOuNao: {
      resposta: "nao",
      texto:
        "El Ocho de Copas tiende a responder que no cuando preguntas si debes insistir en la situación actual. Es un no que abre camino, porque la respuesta verdadera está en lo que vas a buscar más adelante.",
    },
  },
  44: {
    palavrasChave: ["Satisfacción", "Deseo cumplido", "Gratitud", "Placer", "Contento"],
    palavrasInvertida: ["Vanidad", "Satisfacción vacía", "Excesos", "Deseos de apariencia"],
    resumo:
      "El Nueve de Copas es la carta del deseo cumplido: alegría, gratitud y un corazón satisfecho. Una invitación a celebrar lo que ya lograste.",
    cena:
      "Un hombre robusto está sentado en un banco de madera, con los brazos cruzados y una sonrisa de satisfacción. Lleva un gorro rojo y ropa clara. Detrás de él, nueve copas doradas forman un arco sobre una mesa cubierta con un paño azul, como trofeos en exhibición. El fondo amarillo le da a la escena un aire de fiesta y luz. Los brazos cruzados hablan de seguridad y de alguien que se siente completo. Las copas alineadas muestran deseos cumplidos, y el paño azul recuerda que esa abundancia nace del mundo emocional.",
    significado: [
      "El nueve es el número que antecede a la conclusión, el punto en que casi todo ya se cumplió. En Copas, eso se traduce en plenitud emocional. Se la conoce como la carta de los deseos: cuando aparece, muestra que algo que querías mucho está a tu alcance o ya llegó. Es un momento para cosechar, disfrutar y sentir orgullo del camino recorrido.",
      "También te invita a mirar con gratitud lo que ya existe en tu vida, en lugar de correr hacia la próxima meta. La satisfacción de esta carta es sencilla: una buena comida, un logro celebrado, una noche tranquila. El cuidado está en no confundir felicidad con acumulación. El personaje está contento, pero la alegría más duradera suele ser la que se comparte con alguien.",
    ],
    invertida:
      "Invertido, el Nueve de Copas muestra una satisfacción que no llena. Puede que hayas conseguido lo que querías y, aun así, sientas que falta algo, porque el deseo tenía más de apariencia que de verdad. También puede señalar excesos, vanidad o la búsqueda de placer como forma de no mirar hacia adentro. La carta te pide revisar tus deseos y preguntarte cuáles nacen de verdad del corazón. A veces lo que falta no es tener más, sino sentir de verdad lo que ya tienes en las manos.",
    amor:
      "En el amor, el Nueve de Copas es una señal muy positiva. Si estás en una relación, habla de armonía, placer y satisfacción mutua. Si estás sin pareja, puede anunciar un encuentro que corresponde a lo que deseas, o el descubrimiento de que estás bien en tu propia compañía. Solo cuida que las ganas de ser admirado no ocupen el lugar del intercambio verdadero.",
    trabalho:
      "En el trabajo, la carta indica reconocimiento, metas alcanzadas, elogios merecidos y una sensación de deber cumplido. Puede ser un ascenso, un cliente importante o un proyecto que por fin salió bien. En el dinero, muestra comodidad y estabilidad, con espacio para pequeños lujos. Disfruta, pero guarda una parte de lo que entró, porque la abundancia dura más cuando se cuida y se reparte con sabiduría.",
    bemEstar:
      "En el bienestar, el Nueve de Copas te invita a disfrutar sin culpa lo que te hace bien: un descanso merecido, una comida preparada con cariño, una tarde libre. También recuerda que el placer sano es el que te deja más entero, y no más cansado al día siguiente.",
    conselho:
      "Celebra lo que lograste y agradece a la vida en voz alta. Disfruta sin prisa, comparte la alegría con quienes caminaron a tu lado y revisa si tus deseos siguen siendo realmente tuyos.",
    simOuNao: {
      resposta: "sim",
      texto:
        "El Nueve de Copas es uno de los síes más fuertes del tarot. Indica que el deseo detrás de tu pregunta tiene grandes posibilidades de cumplirse.",
    },
  },
  45: {
    palavrasChave: ["Armonía familiar", "Felicidad duradera", "Hogar", "Amor compartido", "Plenitud"],
    palavrasInvertida: ["Conflictos en casa", "Expectativas idealizadas", "Distancia afectiva", "Felicidad de fachada"],
    resumo:
      "El Diez de Copas habla de felicidad compartida: hogar, familia y lazos que nutren. Es la plenitud emocional que nace de pertenecer y cuidar.",
    cena:
      "Una pareja abrazada levanta los brazos hacia el cielo, donde un arcoíris sostiene diez copas en fila. A su lado, dos niños bailan tomados de la mano. Al fondo hay una casa pequeña sobre una colina, árboles verdes y un río que corre tranquilo. El arcoíris es la promesa cumplida después de la lluvia. El gesto de la pareja es de gratitud, los niños son la alegría espontánea y la casa representa el hogar construido con cariño, alimentado por las aguas serenas del río.",
    significado: [
      "El diez completa el ciclo de cada palo, y en Copas esa conclusión es la más feliz posible: el amor que se convierte en hogar, en pertenencia, en paz. Mientras el Nueve habla de satisfacción personal, el Diez habla de una felicidad que se comparte. La carta muestra vínculos que sostienen, una familia de sangre o elegida, donde hay espacio para ser quien eres.",
      "Cuando aparece, anuncia reconciliaciones, celebraciones familiares, una casa nueva o simplemente la sensación de estar en el lugar correcto, con las personas correctas. También recuerda que esa armonía se construye día a día, con presencia y cuidado. No se trata de una vida perfecta, sino de lazos lo bastante fuertes para atravesar las lluvias y ver el arcoíris después.",
    ],
    invertida:
      "Invertido, el Diez de Copas señala tensiones dentro de casa, distancia entre personas que se quieren o la sensación de no pertenecer. Puede mostrar una familia que mantiene la apariencia de felicidad mientras evita conversaciones importantes. También revela expectativas idealizadas, como esperar un hogar de comercial de televisión y frustrarse con la vida real. La carta pide diálogo honesto y paciencia con las imperfecciones de cada quien. Una familia feliz no es la que nunca discute, sino la que sabe reencontrarse después.",
    amor:
      "En el amor, el Diez de Copas es la imagen del compromiso feliz: matrimonio, vivir juntos, planes de familia o una etapa de mucha complicidad. Si estás sin pareja, sugiere una relación con futuro, basada en valores parecidos. La carta recuerda que un amor así también incluye amigos, familia y vida en comunidad, y no solo a la pareja encerrada en sí misma.",
    trabalho:
      "En el trabajo, la carta habla de un ambiente acogedor, un equipo unido y una sensación de pertenencia. Puede indicar un negocio familiar que prospera o un empleo que respeta tu vida personal. En el dinero, muestra la estabilidad suficiente para cuidar a quienes amas, comprar o arreglar la casa y planear con calma. Aquí el éxito se mide en calidad de vida y en tiempo libre para quienes importan.",
    bemEstar:
      "En el bienestar, el Diez de Copas recuerda que pertenecer hace bien. Pasar tiempo con quienes amas, reír juntos, cocinar para alguien o retomar una amistad antigua alimenta el corazón. Cuida también tu rincón en casa, para que sea un lugar de descanso de verdad.",
    conselho:
      "Valora a las personas que hacen de tu vida un hogar. Está presente de verdad, di lo que sientes y cuida los lazos con pequeños gestos diarios, porque así es como la felicidad se sostiene.",
    simOuNao: {
      resposta: "sim",
      texto:
        "Sí. El Diez de Copas indica un desenlace feliz, sobre todo en preguntas de amor, familia y hogar.",
    },
  },
  46: {
    palavrasChave: ["Sensibilidad", "Mensaje afectivo", "Intuición", "Creatividad", "Apertura a lo nuevo"],
    palavrasInvertida: ["Inmadurez emocional", "Fantasía excesiva", "Bloqueo creativo", "Susceptibilidad"],
    resumo:
      "La Sota de Copas trae un mensaje del corazón: sensibilidad, intuición y sorpresas afectivas. Una invitación a mirar el mundo con curiosidad y ternura.",
    cena:
      "Un joven con una túnica azul estampada de flores está de pie a la orilla del mar, con olas suaves detrás de él. Lleva un sombrero con un largo pañuelo que cae sobre el hombro. En la mano sostiene una copa dorada de la que asoma un pez, como si quisiera conversar. El joven mira al pez con curiosidad, sin ningún miedo. El pez es la intuición que surge del inconsciente de forma inesperada, el mar es el mundo emocional y las flores hablan de delicadeza e imaginación.",
    significado: [
      "Las Sotas son las aprendices del tarot, y la de Copas es la estudiante de las emociones. Llega como mensajera: una invitación, una noticia afectiva, una idea creativa que aparece de la nada. También puede representar a una persona joven o de alma joven, sensible, soñadora y cariñosa, o mostrar esa misma actitud despertando en ti.",
      "La carta pide apertura a lo sutil. Un sueño que te marca, un presentimiento, las ganas de escribir, pintar o bailar pueden ser mensajes de tu vida interior. El joven no juzga al pez en la copa, se maravilla. Esa es la invitación: recibir lo inesperado con ligereza y dejar que tu niño interior participe en tus decisiones, sin perder los pies en la tierra. Quien se permite aprender de lo que siente crece más rápido.",
    ],
    invertida:
      "Invertida, la Sota de Copas puede mostrar inmadurez emocional: reacciones exageradas, susceptibilidad, dificultad para escuchar una crítica sin sentirse herido. También apunta a fantasías que alejan de la realidad, como idealizar a alguien que apenas conoces. En otros momentos indica bloqueo creativo o miedo a mostrar la propia sensibilidad. La carta te pide acoger lo que sientes sin dejarte llevar por cada ola que pasa. Sentir mucho no es un defecto, siempre que aprendas a ponerle nombre a lo que sientes.",
    amor:
      "En el amor, la Sota de Copas anuncia gestos románticos, mensajes cariñosos y el comienzo de un interés. Puede ser una declaración tímida, una invitación inesperada o un coqueteo que te deja el corazón liviano. En una relación, trae de vuelta el encanto y la ternura de los primeros días. Solo vale recordar que el inicio es hermoso, pero el amor madura con el tiempo.",
    trabalho:
      "En el trabajo, la carta favorece las actividades creativas, los estudios nuevos y las propuestas que llegan por caminos inesperados. Es un buen momento para presentar una idea diferente o empezar un curso ligado a lo que amas. En el dinero, pide atención para no gastar por impulso emocional. Puede surgir una pequeña oportunidad, así que evalúala con calma antes de decir que sí, y recuerda que las grandes carreras también empiezan con pasos tímidos.",
    bemEstar:
      "En el bienestar, la Sota de Copas te invita a jugar y crear sin compromiso: dibujar, escuchar música, anotar tus sueños al despertar. Permitirte sentir, llorar o reír sin motivo también es autocuidado, porque la emoción acogida fluye mejor y pesa menos.",
    conselho:
      "Escucha los pequeños mensajes del corazón y no te avergüences de tu sensibilidad. Deja que la curiosidad te guíe, pero revisa si el sueño conversa con la realidad antes de lanzarte de cabeza.",
    simOuNao: {
      resposta: "sim",
      texto:
        "Sí, con ligereza. La Sota de Copas indica buenas noticias y comienzos afectivos, todavía pequeños y en desarrollo.",
    },
  },
  47: {
    palavrasChave: ["Romanticismo", "Propuesta", "Idealismo", "Encanto", "Seguir el corazón"],
    palavrasInvertida: ["Promesas vacías", "Ilusión", "Celos", "Inestabilidad emocional"],
    resumo:
      "El Caballero de Copas es el mensajero del amor: propuestas, romanticismo y el valor de seguir al corazón sin despegar los pies de la tierra.",
    cena:
      "Un caballero con armadura avanza despacio sobre un caballo blanco, sosteniendo una copa al frente, como quien ofrece un regalo. Su yelmo y sus botas tienen pequeñas alas, que recuerdan a Hermes, el mensajero de los dioses. Su túnica lleva peces rojos. Delante corre un arroyo, y al fondo hay árboles y colinas. El caballo tranquilo muestra que no tiene prisa y viene en paz. La copa es la ofrenda emocional, las alas hablan de imaginación y el arroyo es el sentimiento que está a punto de cruzar.",
    significado: [
      "Los Caballeros son la energía en movimiento, y el de Copas se mueve guiado por el corazón. Aparece trayendo propuestas, invitaciones y noticias ligadas al afecto o a la creatividad. Como persona, puede ser alguien romántico, encantador y amable, que habla de sentimientos con facilidad. Como actitud, muestra el momento de actuar a partir de lo que sientes, y no solo de lo que conviene.",
      "La carta valora el idealismo, el arte, la poesía y la disposición a ofrecer lo mejor de ti. Su desafío es el equilibrio: soñar sin perder el contacto con la realidad. El caballo camina despacio, recordando que no toda emoción tiene que convertirse en una decisión inmediata. Cuando unes sensibilidad y constancia, las ofrendas del corazón llegan enteras a su destino.",
    ],
    invertida:
      "Invertido, el Caballero de Copas puede indicar promesas que no se cumplen, coqueteos sin compromiso o alguien que cambia de humor como quien cambia de camisa. También revela la tendencia a vivir en fantasías, esperando un amor de película e ignorando las señales reales. Pueden aparecer celos y drama. La carta te pide observar las acciones, y no solo las palabras, y ser honesto sobre lo que de verdad sientes. Un sentimiento verdadero resiste la prueba del tiempo.",
    amor:
      "En el amor, el Caballero de Copas es una de las cartas más románticas de la baraja. Puede anunciar una propuesta de noviazgo o de matrimonio, una declaración o la llegada de alguien encantador. En una relación, trae gestos de cariño y ganas de sorprender. Disfruta el encanto, pero observa si las palabras bonitas vienen acompañadas de presencia y cuidado en el día a día.",
    trabalho:
      "En el trabajo, la carta favorece propuestas, invitaciones y actividades creativas, sobre todo en las artes, la atención al público y las áreas de cuidado. Puede surgir una oferta que le guste a tu corazón. Antes de aceptar, lee los detalles con atención, porque el entusiasmo puede esconder puntos débiles. En el dinero, pide cautela con los gastos impulsados por la emoción y con las promesas demasiado fáciles. Un acuerdo claro protege tu creatividad.",
    bemEstar:
      "En el bienestar, el Caballero de Copas sugiere actividades que unen belleza y calma, como un paseo cerca del agua, música o arte. También pide atención a los cambios de humor. Observa lo que sientes antes de reaccionar y dale tiempo a tus emociones para que se asienten.",
    conselho:
      "Sigue a tu corazón, pero lleva a la razón contigo en el viaje. Ofrece lo mejor de ti con sinceridad, cumple lo que prometes y confirma que el sueño que persigues tiene suelo firme donde pisar.",
    simOuNao: {
      resposta: "sim",
      texto:
        "Sí. El Caballero de Copas trae una respuesta favorable, sobre todo en temas de amor, invitaciones y propuestas, siempre que haya sinceridad de ambos lados.",
    },
  },
  48: {
    palavrasChave: ["Empatía", "Intuición", "Contención", "Sensibilidad madura", "Cuidado"],
    palavrasInvertida: ["Dependencia emocional", "Sobrecarga afectiva", "Falta de límites", "Olvido de sí"],
    resumo:
      "La Reina de Copas es la fuerza de la empatía y la intuición: acoger con el corazón abierto, sin perderte en los sentimientos de los demás.",
    cena:
      "Una reina está sentada en un trono a la orilla del mar, con los pies casi tocando el agua y piedritas de colores en la arena. El trono está decorado con pequeñas ondinas, espíritus del agua, y tiene una concha en lo alto. Ella sostiene una copa dorada, cerrada y llena de detalles, con asas en forma de ángeles, y la observa con atención profunda. La copa cerrada habla del inconsciente y de los misterios que solo alcanza la intuición. El mar y las ondinas muestran que vive en armonía con las emociones, sin ahogarse en ellas.",
    significado: [
      "Las Reinas expresan el dominio interior de su palo, y la de Copas es la maestra del mundo emocional. Siente con profundidad, comprende sin que nadie tenga que explicarle y acoge con calma. Como persona, puede representar a alguien empático, intuitivo y cariñoso, que sabe escuchar. Como actitud, te invita a confiar en lo que sientes y a cuidar con presencia.",
      "La carta muestra que la sensibilidad es una fuerza cuando viene acompañada de equilibrio. La reina está junto al mar, pero sentada en tierra firme: toca las emociones sin dejar que la arrastren. Es un buen momento para escuchar tu intuición, ofrecer apoyo a quien lo necesita y también recibir cuidado. La compasión verdadera te incluye en la lista de personas que merecen cariño, atención y descanso.",
    ],
    invertida:
      "Invertida, la Reina de Copas señala el exceso de entrega: absorber el dolor de todos, decir que sí cuando querías decir que no, olvidarte de ti por cuidar a los demás. Puede indicar dependencia emocional, cambios bruscos de humor o la dificultad de separar lo que es tuyo de lo que es del otro. La carta pide límites amorosos y un regreso a tu propio centro antes de seguir acogiendo. Tú también puedes ser quien recibe consuelo, y no solo quien lo da.",
    amor:
      "En el amor, la Reina de Copas habla de cariño, escucha y entrega sincera. En una relación, muestra una etapa de complicidad y cuidado mutuo. Si estás sin pareja, puede representar a alguien sensible que se acerca o una maduración emocional que prepara el terreno para un amor sano. Recuerda que amar bien empieza por saber lo que sientes y lo que necesitas.",
    trabalho:
      "En el trabajo, la carta favorece las profesiones de cuidado, escucha y creatividad, como la educación, la atención al público, las terapias y las artes. Muestra que tu sensibilidad es un diferencial: percibes el clima de un equipo y lo que un cliente no dice. En el dinero, pide decisiones tomadas con calma e intuición, sin prestar ni gastar solo para complacer a alguien. Cuidar a los demás no puede significar descuidar tus finanzas.",
    bemEstar:
      "En el bienestar, la Reina de Copas te invita a cuidarte con la misma ternura que ofreces a los demás. Un baño largo, un rato cerca del agua o una charla con alguien que te contiene pueden devolverte el equilibrio. Protege tu energía con límites amables.",
    conselho:
      "Confía en tu intuición y acoge lo que sientes sin prisa por resolverlo. Ofrece cuidado, pero mantén los pies en tierra firme, porque tu corazón también necesita ser escuchado con la misma ternura.",
    simOuNao: {
      resposta: "sim",
      texto:
        "Sí, sobre todo en temas afectivos. La Reina de Copas indica una respuesta favorable cuando actúas con sensibilidad y honestidad.",
    },
  },
  49: {
    palavrasChave: ["Equilibrio emocional", "Madurez", "Sabiduría", "Generosidad", "Serenidad"],
    palavrasInvertida: ["Emociones reprimidas", "Manipulación", "Frialdad", "Inestabilidad de humor"],
    resumo:
      "El Rey de Copas es la madurez emocional: sentirlo todo y mantener la calma, uniendo corazón y razón para actuar con sabiduría y generosidad.",
    cena:
      "Un rey está sentado en un trono de piedra que parece flotar sobre un mar agitado. En la mano derecha sostiene una copa y, en la izquierda, un cetro corto. Un amuleto con forma de pez cuelga de su cuello, y viste de azul bajo un manto amarillo. A la izquierda navega un barco; a la derecha, un pez salta entre las olas. El mar revuelto representa las emociones intensas, y el trono firme muestra que no se deja arrastrar por ellas. El pez y el barco unen el mundo interior y el mundo práctico.",
    significado: [
      "Los Reyes traen el dominio exterior del palo, la capacidad de liderar desde esa energía. El Rey de Copas lidera con el corazón, pero sin perder la cabeza. Como persona, puede ser alguien maduro, diplomático, acogedor y confiable, que calma a los demás solo con su presencia. Como actitud, muestra que es hora de tratar las emociones con sabiduría.",
      "La carta no habla de ausencia de sentimientos, sino de equilibrio. Las olas están ahí, fuertes, y el rey sigue sereno. Eso viene de la experiencia, de haber atravesado tormentas y aprendido de ellas. Cuando aparece, te invita a responder en lugar de reaccionar, a escuchar antes de decidir y a poner tu sensibilidad al servicio de algo más grande, como tu familia, un equipo o un propósito.",
    ],
    invertida:
      "Invertido, el Rey de Copas puede mostrar emociones guardadas hasta que explotan, alguien que parece tranquilo por fuera pero vive en turbulencia por dentro. También puede indicar manipulación emocional, chantaje afectivo o frialdad usada como escudo. En otros casos revela a una persona que intenta controlarlo todo para no sentir. La carta pide honestidad con lo que sientes y valor para expresarlo de forma sana. Mostrar vulnerabilidad no le resta fuerza a nadie.",
    amor:
      "En el amor, el Rey de Copas habla de una pareja madura, leal y cariñosa, o de una relación que encuentra estabilidad emocional. Indica conversaciones sinceras, apoyo mutuo y la capacidad de atravesar crisis sin perder el respeto. Si estás sin pareja, puede anunciar a alguien que ofrece seguridad afectiva. También te invita a ser esa presencia tranquila en la vida de quienes amas.",
    trabalho:
      "En el trabajo, la carta favorece el liderazgo amable, la mediación de conflictos y las áreas ligadas al cuidado, la orientación y las artes. Eres la persona que mantiene la calma cuando todos se agitan. En el dinero, muestra decisiones equilibradas, sin impulsos ni avaricia, y generosidad con responsabilidad. Es un buen momento para negociar con diplomacia y orientar a quien está empezando.",
    bemEstar:
      "En el bienestar, el Rey de Copas te pide sentir tus emociones sin dejar que te dominen. Respirar hondo antes de responder, escribir lo que te molesta y buscar conversaciones que te contengan ayudan a mantener el equilibrio interior en los días agitados.",
    conselho:
      "Sé un puerto seguro, empezando por ti. Acoge lo que sientes, respira antes de actuar y usa tu experiencia para cuidar con firmeza y amabilidad, sin esconder el corazón detrás de la calma.",
    simOuNao: {
      resposta: "sim",
      texto:
        "Sí. El Rey de Copas indica un resultado favorable, sobre todo cuando la situación se maneja con madurez, paciencia y diálogo.",
    },
  },
};

// Mensaje de la carta y preguntas de autoconocimiento (cartas 43 a 49).
export const REFLEXOES_ES_COPAS_B: Record<number, ArcanoReflexao> = {
  43: {
    mensagem:
      "Hay lugares donde sigues solo porque alguna vez fuiste feliz ahí. Reconocerlo duele, pero también libera. Alejarte de algo que se vació no borra el amor que pusiste en ello: simplemente te devuelve la posibilidad de encontrar lo que falta. No necesitas el mapa del próximo destino. La luna alumbra poco, pero alumbra lo suficiente para el siguiente paso. Hoy, escribe en un papel lo que todavía sostienes por costumbre y elige una cosa pequeña de esa lista para soltar antes de que termine la semana.",
    perguntas: [
      "¿Qué sigue en pie en tu vida, pero ya no te alimenta?",
      "¿A qué te da miedo renunciar por todo el tiempo que ya invertiste?",
      "Si salieras a buscar sentido, ¿qué te gustaría encontrar en el camino?",
    ],
  },
  44: {
    mensagem:
      "Detente un momento y mira a tu alrededor. Mucho de lo que alguna vez pediste ya está aquí, y quizás ni siquiera lo celebraste. La mente tiene la costumbre de saltar directo a la siguiente meta, como si la alegría siempre fuera para mañana. Pero el contento vive en el ahora, en las cosas que ya salieron bien. Disfrutar no es egoísmo, es reconocer tu propio camino. Esta noche, antes de dormir, anota tres deseos que ya se cumplieron en tu vida y permítete sonreír por cada uno.",
    perguntas: [
      "¿Qué deseo tuyo ya se cumplió y todavía no lo has celebrado?",
      "¿Cuáles de tus deseos actuales nacen del corazón y cuáles de las ganas de ser visto?",
      "¿Qué te hace sentir satisfecho de verdad, sin necesitar nada más?",
    ],
  },
  45: {
    mensagem:
      "Un hogar no es solo una dirección. Es el lugar, o son las personas, donde puedes bajar la guardia y ser recibido tal como eres. A veces las prisas por cumplir con todo te hacen olvidar estar presente para quienes convierten tu vida en casa. La felicidad de esta carta no depende de la perfección: crece en gestos simples, como un café juntos, un mensaje cariñoso, una risa en la mesa. Elige hoy a alguien que sea casa para ti y dile, con todas sus letras, cuánto te importa.",
    perguntas: [
      "¿Con quién sientes que puedes ser tú sin miedo?",
      "¿Qué conversación pendiente traería más paz a tu casa?",
      "¿Cómo sería un día común al que llamarías feliz?",
    ],
  },
  46: {
    mensagem:
      "Hay en ti una parte curiosa y sensible que se maravilla con poco y siente mucho. El mundo adulto enseña a esconderla, a parecer fuerte, a no mostrar demasiado. Pero es justamente esa parte la que percibe los mensajes sutiles: el sueño que vuelve, la idea tonta que puede convertirse en arte, el cariño que pide ser dicho. Deja que esa voz hable un poco más alto. Hoy, haz algo solo por el placer de crear, como dibujar, cantar o escribir una nota, sin preocuparte por si quedó bien.",
    perguntas: [
      "¿Qué parte de tu sensibilidad sueles esconder de los demás?",
      "¿Qué sueño o presentimiento reciente podría estar trayéndote un mensaje?",
      "¿Qué te encantaba hacer de niño y terminaste dejando de lado?",
    ],
  },
  47: {
    mensagem:
      "Tu corazón sabe hacia dónde quiere ir, y eso es hermoso. Seguir lo que sientes le da a la vida un color que ningún plan consigue darle. Aun así, el caballo de esta carta avanza despacio, y en eso hay sabiduría. Antes de entregar tu copa a alguien o a algún proyecto, observa si eso también camina en tu dirección. Romanticismo y realidad pueden ir juntos cuando prestas atención a las acciones, y no solo a las promesas. Elige hoy un gesto de cariño sincero y ofrécelo a alguien sin esperar nada a cambio.",
    perguntas: [
      "¿Qué sueño estás persiguiendo, y qué señales reales muestran que es posible?",
      "¿Te sueles enamorar de las personas o de la idea que te haces de ellas?",
      "¿Qué promesa te hiciste a ti mismo y todavía no has cumplido?",
    ],
  },
  48: {
    mensagem:
      "Tienes el don de percibir lo que otros sienten incluso antes de que lo digan. Ese don es valioso, pero agota cuando cargas cada dolor como si fuera tuyo. Empatía no es absorber, es acompañar. Quien se sienta a la orilla del mar puede admirar las olas sin que lo arrastren. Tu mundo interior merece la misma escucha generosa que ofreces a todos. Regálate hoy quince minutos de silencio solo para ti y pregúntale a tu corazón, con sinceridad: ¿qué necesito ahora?",
    perguntas: [
      "¿De quién son las emociones que vienes cargando estos días?",
      "¿En qué situación necesitarías decir que no para seguir cuidándote bien?",
      "¿Cuándo fue la última vez que dejaste que alguien te cuidara?",
    ],
  },
  49: {
    mensagem:
      "La calma no es falta de sentimiento. Es el resultado de haber aprendido a escuchar tus propias olas sin dejar que decidan todo. Ya atravesaste tormentas y saliste de ellas con más sabiduría de la que imaginas. Usa esa experiencia a tu favor: cuando algo te mueva por dentro, haz una pausa antes de responder, porque en esa pausa vive la elección entre reaccionar y actuar. Y no escondas lo que sientes detrás de una postura firme, ya que la fuerza verdadera incluye la vulnerabilidad. En la próxima conversación difícil, respira tres veces antes de hablar.",
    perguntas: [
      "¿Qué emoción sueles guardar para parecer fuerte?",
      "¿En qué situación reciente reaccionaste cuando podrías haber elegido responder?",
      "¿Quién conoces que maneja bien sus emociones, y qué puedes aprender de esa persona?",
    ],
  },
};
