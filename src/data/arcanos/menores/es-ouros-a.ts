import type { ArcanoReflexao, ArcanoTexto } from "../types";

// Textos originales en español (Latinoamérica). Palo de Oros, del As al Siete (cartas 64 a 70).
export const TEXTOS_ES_OUROS_A: Record<number, ArcanoTexto> = {
  64: {
    palavrasChave: ["Oportunidad concreta", "Prosperidad", "Semilla", "Estabilidad", "Nuevo comienzo material"],
    palavrasInvertida: ["Oportunidad perdida", "Inseguridad económica", "Planes sin base", "Codicia"],
    resumo:
      "El As de Oros trae una oportunidad concreta: una semilla de prosperidad en el trabajo, el dinero o el hogar que pide tierra firme y cuidado.",
    cena:
      "Una mano sale de una nube luminosa a la izquierda y ofrece una gran moneda dorada con una estrella de cinco puntas. Abajo hay un jardín bien cuidado, lleno de lirios blancos, y un sendero que lleva a un arco de follaje. Del otro lado del arco se ven montañas a lo lejos. La mano que sale de la nube indica que la oportunidad llega como un regalo. El jardín es lo que ya está cultivado, y el arco es el paso hacia el mundo: el regalo solo da frutos si lo cruzas y lo pones en uso.",
    significado: [
      "El As es el número uno, la semilla de todo lo que representa el palo de Oros: trabajo, dinero, cuerpo, hogar y todo lo que se puede tocar. Cuando aparece en una lectura, muestra una posibilidad real que llega a tu alcance, como una propuesta, un ingreso extra, un espacio nuevo o la idea de un negocio. No es un sueño lejano: es algo que ya puedes sostener con las dos manos.",
      "Pero una semilla no se convierte en árbol por sí sola. La carta recuerda que la prosperidad se construye con paciencia, constancia y gestos sencillos repetidos cada día. Favorece a quien planifica, ordena y cuida lo que recibe. Si estás pensando en empezar algo práctico, es una buena señal: la tierra está fértil, y lo que importa ahora es sembrar con atención.",
    ],
    invertida:
      "Invertido, el As de Oros puede mostrar una oportunidad que se escapa por falta de preparación o por descuido. A veces la ocasión aparece, pero la persona la pospone, duda o no tiene la estructura para aprovecharla. También puede señalar ansiedad por el dinero, gastos que se salen de control o un plan bonito que todavía no tiene base. La carta pide volver a lo básico: ordenar las cuentas, revisar prioridades y cuidar primero lo que sostiene todo lo demás.",
    amor:
      "En el amor, el As de Oros habla de relaciones que necesitan suelo firme. Si estás sin pareja, puede traer el encuentro con alguien estable, presente y de actitudes claras, más que de grandes promesas. En una relación, sugiere un paso concreto: vivir juntos, planear el hogar, organizar la vida en común. Aquí el cariño se expresa en gestos prácticos, como cuidar, estar cerca y cumplir lo que se dice.",
    trabalho:
      "En el trabajo y el dinero, es una de las cartas más alentadoras de la baraja. Puede anunciar un puesto, un cliente nuevo, un aumento o la posibilidad de sacar un proyecto del papel. La invitación es tomarte en serio esa puerta abierta: entender bien la propuesta, hacer cuentas realistas y dar el primer paso con cuidado. Un comienzo modesto y bien armado suele rendir más que uno grandioso y apresurado.",
    bemEstar:
      "En el bienestar, el As de Oros invita a volver al cuerpo y al presente. Comer con calma, dormir mejor, caminar descalzo sobre el pasto u ordenar un rincón de la casa son maneras sencillas de sentir seguridad. Cuando lo básico está cuidado, la mente encuentra más calma.",
    conselho:
      "Recibe la oportunidad con las manos abiertas y los pies en la tierra. Elige una acción práctica para empezar hoy y cuídala cada día, sin prisa por cosechar, como quien cuida un jardín.",
    simOuNao: {
      resposta: "sim",
      texto:
        "El As de Oros responde que sí, sobre todo en temas de trabajo, dinero y proyectos prácticos. Es un sí que crece con dedicación.",
    },
  },
  65: {
    palavrasChave: ["Equilibrio", "Adaptación", "Flexibilidad", "Prioridades", "Capacidad de maniobra"],
    palavrasInvertida: ["Sobrecarga", "Desorden", "Cuentas ajustadas", "Malabares agotadores"],
    resumo:
      "El Dos de Oros habla de equilibrio en movimiento: manejar tareas, cuentas y cambios con ligereza, flexibilidad y prioridades claras.",
    cena:
      "Un joven con un sombrero rojo muy alto parece bailar mientras equilibra dos monedas doradas, una en cada mano. Las monedas están unidas por una cinta verde que forma el símbolo del infinito, como un ocho acostado. Detrás de él, el mar está agitado y dos barcos suben y bajan sobre olas enormes. La cinta muestra que todo está conectado y en flujo constante. El mar revuelto recuerda que la vida rara vez se queda quieta, y el paso de baile muestra que se puede atravesar la agitación sin perder el ritmo.",
    significado: [
      "El número dos trae la idea de elección y de dualidad. En el palo de Oros, se manifiesta como el arte de manejar dos cosas a la vez: trabajo y casa, cuentas y deseos, un empleo y un proyecto paralelo. La carta muestra una etapa movida, en la que necesitas adaptarte sin parar y encontrar tu ritmo en medio de los cambios.",
      "La buena noticia es que el joven de la escena no está desesperado: baila. La carta sugiere que tienes más capacidad de maniobra de la que imaginas, siempre que sepas qué es prioridad. Aquí el equilibrio no significa que todo esté quieto y perfecto, sino seguir en movimiento, ajustando el peso de cada cosa según lo pida el día. La ligereza y el buen humor ayudan mucho en ese trayecto.",
    ],
    invertida:
      "Invertido, el Dos de Oros muestra que los malabares pasaron el límite. Hay demasiados compromisos, plazos que se acumulan, cuentas que no cuadran y la sensación de que una moneda va a caer en cualquier momento. Puede haber desorden o dificultad para decir que no. La carta pide una pausa honesta: anotar todo lo que está en juego, elegir lo que de verdad importa y soltar lo que no necesita estar en tus manos ahora.",
    amor:
      "En el amor, el Dos de Oros habla de equilibrar la relación con el resto de la vida. Puede mostrar a una pareja con rutinas apuradas, intentando encajar el tiempo juntos entre el trabajo y las obligaciones. La carta pide ligereza y acuerdos claros, para que nadie se sienta en segundo plano. Si estás sin pareja, puede señalar dudas entre dos personas o entre comprometerte y conservar tu libertad.",
    trabalho:
      "En el trabajo, la carta describe una etapa con varios frentes a la vez: proyectos paralelos, cambios de función o una agenda llena. Puedes con todo, siempre que te organices y sepas dónde poner tu energía primero. En el dinero, pide atención a lo que entra y lo que sale: seguir las cuentas de cerca, armar un ahorro poco a poco y evitar nuevos compromisos mientras el presupuesto esté ajustado.",
    bemEstar:
      "En el bienestar, el Dos de Oros recuerda que hasta quien tiene mucha capacidad de maniobra necesita pausas. Mueve el cuerpo, respira hondo entre una tarea y otra y reserva momentos sin obligaciones. Descansar también es una forma de mantener el equilibrio.",
    conselho:
      "Elige tus prioridades y deja que lo demás encuentre su lugar. Sé flexible, pero no intentes sostenerlo todo al mismo tiempo: el equilibrio también consiste en saber qué puede esperar.",
    simOuNao: {
      resposta: "talvez",
      texto:
        "El Dos de Oros responde tal vez. La situación todavía está en movimiento, y la respuesta depende de cómo organices tus prioridades.",
    },
  },
  66: {
    palavrasChave: ["Trabajo en equipo", "Competencia", "Colaboración", "Aprendizaje", "Reconocimiento"],
    palavrasInvertida: ["Falta de cooperación", "Trabajo descuidado", "Poca valoración", "Ego en el camino"],
    resumo:
      "El Tres de Oros celebra el trabajo en equipo: cuando cada persona aporta lo que sabe, el resultado gana calidad y reconocimiento.",
    cena:
      "Dentro de una catedral de piedra, un artesano con delantal está de pie sobre un banco, trabajando en un arco. Justo debajo, dos personas lo observan: un monje con capucha y un hombre con una capa estampada, que sostiene los planos de la obra. En lo alto del arco, tres monedas están talladas en la piedra formando un triángulo. El artesano representa la habilidad práctica, el monje el propósito y el hombre de los planos la planificación. Juntos muestran que una obra duradera nace cuando se encuentran talento, idea y sentido.",
    significado: [
      "El número tres habla de crecimiento y de creación compartida. En el palo de Oros, aparece como el primer resultado visible de un esfuerzo: algo empieza a tomar forma porque hay personas trabajando juntas. La carta muestra una etapa en la que tu talento se nota, en la que aprendes de otros y en la que el intercambio hace que el trabajo mejore.",
      "Valora el esmero y el oficio bien hecho. No importa si tu papel es pequeño o grande: cada parte cuenta. La carta también recuerda que pedir orientación, escuchar críticas y respetar lo que cada uno sabe no le resta valor a nadie. Al contrario, así es como un proyecto pasa del boceto a algo sólido, que da orgullo mostrar. Si estás estudiando o especializándote, confirma que vas por buen camino.",
    ],
    invertida:
      "Invertido, el Tres de Oros señala problemas de cooperación. Puede haber gente tirando hacia lados distintos, falta de comunicación, plazos que no se cumplen o un trabajo entregado sin cuidado. También puede mostrar la sensación de no ser valorado, o el orgullo que impide a alguien aceptar ayuda y opiniones. La carta pide alinear expectativas, repartir responsabilidades con claridad y volver a cuidar la calidad de lo que se hace.",
    amor:
      "En el amor, el Tres de Oros muestra una relación construida entre dos. Es la pareja que planea en conjunto, reparte tareas y trata la convivencia como un proyecto común. Si estás sin pareja, puede indicar un encuentro en espacios de estudio, de trabajo o de actividades en grupo. La carta recuerda que el amor también es una alianza práctica: escuchar, ponerse de acuerdo y hacer tu parte.",
    trabalho:
      "En el trabajo, esta carta es muy favorable. Indica reconocimiento por tu competencia, buenas alianzas, proyectos colectivos exitosos y oportunidades de aprender de personas con más experiencia. Es un gran momento para cursos, especializaciones y para mostrar lo que sabes hacer. En el dinero, sugiere ingresos ligados a tu esfuerzo y a la calidad de tu trabajo, no a la suerte, que crecen de forma gradual y segura.",
    bemEstar:
      "En el bienestar, el Tres de Oros recuerda que nadie tiene que poder con todo a solas. Hablar con alguien de confianza, pedir apoyo y participar en actividades grupales puede traer alivio. Sentirte parte de algo más grande también es una forma de cuidarte.",
    conselho:
      "Valora lo que sabes hacer y ábrete a aprender de los demás. Haz tu parte con esmero, pide opiniones cuando lo necesites y recuerda que las obras hermosas rara vez las hace una sola persona.",
    simOuNao: {
      resposta: "sim",
      texto:
        "El Tres de Oros responde que sí, sobre todo cuando la pregunta tiene que ver con trabajo, estudio o alianzas. El resultado llega con dedicación y colaboración.",
    },
  },
  67: {
    palavrasChave: ["Seguridad", "Control", "Ahorro", "Apego", "Protección"],
    palavrasInvertida: ["Avaricia", "Miedo a perder", "Rigidez", "Gastos sin control", "Desapego necesario"],
    resumo:
      "El Cuatro de Oros habla de seguridad y control: proteger lo tuyo es sano, pero aferrarte demasiado puede cerrarte puertas.",
    cena:
      "Un hombre con corona está sentado sobre un bloque de piedra, con una ciudad a sus espaldas. Abraza una moneda dorada contra el pecho, equilibra otra sobre la cabeza y sujeta dos más bajo los pies. Viste ropas rojas y un manto oscuro. Su postura cerrada muestra a alguien que protege lo que ha conseguido con mucho cuidado, quizás demasiado. La ciudad del fondo representa la vida y los intercambios que ocurren afuera, de los que él parece apartado mientras vigila sus monedas.",
    significado: [
      "El número cuatro trae estructura, base y estabilidad, como las cuatro paredes de una casa. En el palo de Oros, muestra a alguien que logró reunir recursos y ahora quiere protegerlos. Cuando aparece en una lectura, puede indicar un buen momento para ahorrar, ordenar tus finanzas y crear un respaldo que te dé tranquilidad.",
      "Pero la carta tiene dos caras. La misma mano que protege también puede apretar de más. El Cuatro de Oros pregunta si el cuidado de lo tuyo se volvió miedo a perder, y si ese miedo te impide vivir, compartir o invertir en ti. La seguridad es importante, pero la vida también necesita circular: el dinero, el afecto y las ideas crecen cuando encuentran movimiento. El reto es hallar la medida entre guardar y permitirte disfrutar.",
    ],
    invertida:
      "Invertido, el Cuatro de Oros puede señalar dos caminos. En uno, el apego se vuelve todavía más fuerte: avaricia, desconfianza y dificultad para soltar cosas, personas o situaciones. En el otro ocurre lo contrario, con gastos sin control y la sensación de que el dinero se escurre entre los dedos. También puede mostrar el inicio de un desapego sano, cuando notas que no necesitas controlarlo todo para sentir seguridad. La carta pide equilibrio entre proteger y confiar.",
    amor:
      "En el amor, el Cuatro de Oros puede mostrar celos, posesividad o miedo a entregarse. A veces alguien se cierra para no salir lastimado y termina dejando al otro afuera. En una relación, la carta pide cambiar el control por la confianza y hablar de las inseguridades. Si estás sin pareja, puede indicar un corazón todavía demasiado protegido como para dejar que alguien se acerque.",
    trabalho:
      "En el trabajo y el dinero, la carta favorece la prudencia: ordenar el presupuesto, recortar gastos innecesarios y construir un ahorro. Es un buen momento para consolidar lo que ya tienes, no para grandes riesgos. El cuidado está en no exagerar la rigidez: rechazar todo cambio, guardarte información o dejar de invertir en tu propio crecimiento puede limitar tu camino más de lo que te protege.",
    bemEstar:
      "En el bienestar, el Cuatro de Oros invita a notar dónde estás tenso, en el cuerpo y en la mente. Hombros duros y mandíbula apretada a veces cuentan la historia del control. Respirar despacio, estirarte y soltar poco a poco lo que pesa trae alivio.",
    conselho:
      "Protege lo que es importante para ti, pero no cierres las manos con tanta fuerza. Guarda con sabiduría y deja un poco más de espacio para compartir, aprender y dejar que la vida circule.",
    simOuNao: {
      resposta: "talvez",
      texto:
        "El Cuatro de Oros responde tal vez. La situación puede mantenerse estable, pero avanza poco mientras haya miedo a soltar o a arriesgar.",
    },
  },
  68: {
    palavrasChave: ["Dificultad", "Escasez", "Sensación de exclusión", "Etapa de apuro", "Pedir ayuda"],
    palavrasInvertida: ["Recuperación", "Ayuda que llega", "Fin de una etapa dura", "Reconstrucción"],
    resumo:
      "El Cinco de Oros habla de una etapa de apuro y de sentirse fuera. La carta recuerda que el apoyo suele estar más cerca de lo que parece.",
    cena:
      "Dos personas caminan sobre la nieve en una noche oscura y helada. Una de ellas usa muletas, lleva vendajes y una campana colgada al cuello. La otra se encoge dentro de un chal, con los pies descalzos. Pasan frente a una ventana de iglesia iluminada, con cinco monedas dibujadas en el vitral. La nieve habla de un periodo difícil, y la ropa gastada muestra necesidad. La ventana encendida es el detalle más importante: hay refugio justo ahí, pero las dos siguen con la cabeza baja, sin notarlo.",
    significado: [
      "El número cinco rompe la estabilidad del cuatro y trae un desafío. En el palo de Oros, aparece como una etapa de pérdidas o de apuro: dinero escaso, un trabajo que terminó, un cambio forzado o la sensación de haber quedado afuera. Cuando sale en una lectura, la carta reconoce que el momento es duro y no te pide que finjas que todo está bien.",
      "Al mismo tiempo, muestra que la dificultad puede estrechar la mirada. Quien está pasando frío a veces no ve la puerta abierta que tiene al lado. El Cinco de Oros invita a levantar la vista, buscar apoyo y aceptar ayuda sin vergüenza. Esta etapa es pasajera, y atravesarla en compañía suele ser mucho más llevadero que atravesarla a solas.",
    ],
    invertida:
      "Invertido, el Cinco de Oros trae una señal de alivio. Lo peor puede estar quedando atrás: aparece una ayuda, se resuelve una cuenta, surge un trabajo nuevo o por fin aceptas el apoyo que venías rechazando. Es una etapa de reconstrucción, todavía frágil, que pide paciencia y cuidado. En algunos casos, la carta muestra a alguien tan acostumbrado a la carencia que le cuesta creer que las cosas pueden mejorar.",
    amor:
      "En el amor, el Cinco de Oros puede mostrar soledad, distancia o una pareja que atraviesa un periodo difícil, muchas veces por problemas prácticos. La carta pide unión: cruzar la tormenta lado a lado, en lugar de que cada uno sufra en silencio. Si estás sin pareja, puede señalar la sensación de no ser visto. Vale la pena recordar que tu valor no depende del momento que estás viviendo.",
    trabalho:
      "En el trabajo y el dinero, la carta indica apuro: ingresos que bajan, inestabilidad o una pérdida inesperada. Es momento de mirar los números con valentía, recortar lo que no es esencial y buscar orientación, ya sea de alguien de confianza, de un profesional o de servicios de apoyo. Pedir ayuda no es fracasar. Muchas veces es el paso que abre la siguiente puerta.",
    bemEstar:
      "En el bienestar, el Cinco de Oros pide amabilidad contigo. En etapas difíciles es común exigirse demasiado o aislarse. Busca calor humano: una conversación sincera, una comida con alguien querido, un lugar acogedor. Cuidar lo básico, como el descanso y la alimentación, ya es un acto de valentía.",
    conselho:
      "Levanta la mirada y busca la ventana encendida. Acepta la mano tendida, pide ayuda sin vergüenza y recuerda que este invierno, por largo que parezca, también va a pasar, como todos los demás.",
    simOuNao: {
      resposta: "nao",
      texto:
        "El Cinco de Oros responde que no, por ahora. Las condiciones todavía son difíciles, y conviene buscar apoyo y reordenar la base antes de seguir.",
    },
  },
  69: {
    palavrasChave: ["Generosidad", "Intercambio justo", "Ayuda", "Dar y recibir", "Gratitud"],
    palavrasInvertida: ["Desequilibrio", "Ayuda con condiciones", "Deudas", "Dependencia", "Dar de más"],
    resumo:
      "El Seis de Oros habla de generosidad e intercambio justo: dar y recibir con equilibrio, ayudar sin humillar y aceptar apoyo sin perder dignidad.",
    cena:
      "Un hombre bien vestido, con manto rojo, sostiene una balanza equilibrada en una mano y, con la otra, entrega monedas a una persona arrodillada. A su lado, otra persona también de rodillas espera su turno con las manos extendidas. Seis monedas doradas flotan en lo alto y al fondo se ve una ciudad. La balanza es el símbolo central: habla de justicia, de medida y de dar en la proporción adecuada. La escena muestra que la prosperidad cobra sentido cuando circula, pero también plantea la pregunta de quién decide cuánto recibe cada uno.",
    significado: [
      "El número seis trae armonía después del desafío del cinco. En el palo de Oros, aparece como el regreso del equilibrio material: el recurso que faltaba empieza a circular otra vez. La carta puede mostrarte dando o recibiendo ayuda, un pago que llega, un préstamo que se resuelve o una oportunidad que alguien te ofrece.",
      "Habla de la generosidad que no humilla y de la gratitud que no empequeñece. Dar hace bien, y recibir también es parte de la vida. La clave es mantener la balanza justa: no dar más de lo que puedes, no aceptar ayuda que viene con ataduras y recordar que, en algún momento, todos ocupamos los dos lados de la escena. Quien alguna vez estuvo de rodillas suele ofrecer con más delicadeza.",
    ],
    invertida:
      "Invertido, el Seis de Oros muestra que la balanza se inclinó. Puede haber alguien que solo da y se agota, o alguien que solo recibe y se acomoda. También puede señalar ayuda ofrecida con segundas intenciones, deudas que se vuelven una carga o relaciones en las que uno controla al otro a través del dinero. La carta pide revisar los acuerdos, poner límites sanos y buscar intercambios en los que nadie tenga que sentirse menos.",
    amor:
      "En el amor, el Seis de Oros habla de reciprocidad. Una relación sana es aquella en la que los dos ofrecen atención, cariño y esfuerzo, cada uno a su manera. La carta puede mostrar un momento de mucha generosidad en la pareja. También pide atención a los desequilibrios: cuando solo uno cuida, cede o paga, el afecto empieza a pesar. Si estás sin pareja, recuerda que mereces a alguien que también ofrezca.",
    trabalho:
      "En el trabajo y el dinero, la carta es positiva. Puede indicar un pago justo, un bono, el apoyo de alguien influyente o la oportunidad de ayudar a otras personas con lo que has logrado. También favorece saldar cuentas y cumplir acuerdos. Usa tus recursos con conciencia: aportar es hermoso, siempre que mantengas tu propia base en orden. Los intercambios claros fortalecen la confianza.",
    bemEstar:
      "En el bienestar, el Seis de Oros pregunta cómo está tu equilibrio entre cuidar y dejarte cuidar. Si solo das, guarda algo para ti. Si te cuesta pedir, prueba aceptar un gesto de cariño sin justificarte. Recibir también nutre y fortalece.",
    conselho:
      "Da con el corazón abierto y recibe con dignidad. Mantén la balanza justa, ofrece lo que puedas sin vaciarte y recuerda que la gratitud y la generosidad siempre caminan por el mismo sendero.",
    simOuNao: {
      resposta: "sim",
      texto:
        "El Seis de Oros responde que sí, sobre todo cuando la pregunta tiene que ver con ayuda, apoyo o dinero. El resultado es favorable si hay equilibrio en el intercambio.",
    },
  },
  70: {
    palavrasChave: ["Paciencia", "Evaluación", "Largo plazo", "Perseverancia", "Cosecha en camino"],
    palavrasInvertida: ["Impaciencia", "Esfuerzo sin fruto", "Frustración", "Abandono prematuro"],
    resumo:
      "El Siete de Oros habla de paciencia y evaluación: el esfuerzo ya está sembrado, y ahora toca observar, ajustar y esperar que la cosecha madure.",
    cena:
      "Un joven agricultor se apoya en su azada y mira una planta cargada con seis monedas doradas. Una séptima moneda está en el suelo, cerca de sus pies. Viste ropa sencilla y tiene una expresión pensativa, quizás cansada. Al fondo se ven colinas tranquilas. La planta muestra el fruto de un trabajo largo que todavía está creciendo. La azada en reposo indica una pausa para evaluar: ¿valió la pena? ¿Qué falta? La moneda aparte puede ser la decisión sobre dónde poner el próximo esfuerzo.",
    significado: [
      "El número siete trae reflexión y evaluación. En el palo de Oros, muestra el momento en que te detienes, miras lo que has construido y te preguntas si vas por buen camino. Puede ser un proyecto, un negocio, un estudio o un ahorro: algo que exigió tiempo y dedicación y empieza a mostrar señales de crecimiento, pero todavía no está listo para cosecharse.",
      "La carta pide paciencia. Los resultados concretos rara vez aparecen de un día para otro, y la tierra tiene sus propios tiempos. Al mismo tiempo, invita a una evaluación honesta: lo que está funcionando merece continuar, y lo que no, se puede ajustar. Detenerse a pensar no es rendirse. Es cuidar la siembra con más inteligencia y con más cariño.",
    ],
    invertida:
      "Invertido, el Siete de Oros habla de impaciencia y frustración. Pueden aparecer ganas de abandonar porque los resultados tardan, o la sensación de haber puesto mucho esfuerzo en algo que rinde poco. A veces la carta indica que es hora de cambiar de estrategia. Otras, que solo falta más tiempo. El reto es distinguir una cosa de la otra con calma, sin decidir en el punto máximo del cansancio y sin compararte con el ritmo de los demás.",
    amor:
      "En el amor, el Siete de Oros habla de relaciones que necesitan tiempo para madurar. Puede mostrar a una pareja evaluando lo que ha construido y lo que desea para el futuro. Si estás conociendo a alguien, sugiere ir con calma y observar si los actos acompañan a las palabras. Si la relación parece estancada, la carta pregunta si todavía hay ganas, de los dos lados, de seguir cultivándola.",
    trabalho:
      "En el trabajo y el dinero, la carta muestra esfuerzos a largo plazo: una carrera en construcción, un negocio que todavía está creciendo, un ahorro que se forma poco a poco. Es un buen momento para revisar metas, analizar números y decidir dónde vale la pena poner más energía. Evita cambiarlo todo por impaciencia ante cada pequeña frustración. La constancia con ajustes inteligentes suele dar resultados más sólidos que empezar de cero una y otra vez.",
    bemEstar:
      "En el bienestar, el Siete de Oros invita a respetar tu propio ritmo. Los cambios de hábito tardan en notarse, y está bien. Haz pausas, celebra los pequeños avances y cambia la exigencia por curiosidad. Tú también eres una siembra que crece poco a poco.",
    conselho:
      "Dale tiempo al tiempo, pero no te quedes solo esperando. Evalúa con honestidad lo que sembraste, cuida lo que está creciendo y cambia lo que no funciona, sin prisa y sin rendirte.",
    simOuNao: {
      resposta: "talvez",
      texto:
        "El Siete de Oros responde tal vez, o todavía no. El resultado se está formando y depende de tu paciencia y de algunos ajustes en el camino.",
    },
  },
};

// Mensaje de la carta y preguntas de autoconocimiento (cartas 64 a 70).
export const REFLEXOES_ES_OUROS_A: Record<number, ArcanoReflexao> = {
  64: {
    mensagem:
      "Hay una puerta abierta frente a ti, aunque parezca demasiado pequeña para tomarla en serio. Las grandes cosechas empiezan con semillas que caben en la palma de la mano. No necesitas tenerlo todo resuelto para aceptar lo que la vida te ofrece ahora. Necesitas mirar con atención, reconocer el valor de lo que llegó y decidir cuidarlo. Fíjate en las oportunidades sencillas que has pasado por alto porque parecían comunes. Hoy, anota una posibilidad concreta que está a tu alcance y escribe el primer paso que darás antes del viernes.",
    perguntas: [
      "¿Qué oportunidad apareció hace poco y todavía no te has tomado en serio?",
      "¿Qué necesitarías ordenar en tu vida para recibir algo nuevo con seguridad?",
      "¿Qué pequeña semilla sembrada hoy te gustaría ver crecida dentro de un año?",
    ],
  },
  65: {
    mensagem:
      "Has estado sosteniendo muchas cosas a la vez, y lo has hecho mejor de lo que reconoces. Aun así, nadie tiene que cargar el mundo entero con una sonrisa en la cara. El equilibrio no es perfección: es saber cuándo acelerar, cuándo frenar y cuándo dejar algo en el suelo por un tiempo. Observa qué te ha estado quitando energía sin devolverte nada. Algunas pelotas pueden caer sin que nada se rompa. Antes de dormir, escribe todo lo que tienes en las manos y tacha una tarea que puede esperar hasta la próxima semana.",
    perguntas: [
      "¿Qué compromisos mantienes por obligación y cuáles por elección real?",
      "¿En qué área de tu vida sientes que siempre vas corriendo detrás?",
      "¿Qué pasaría de verdad si pospusieras una de tus tareas de esta semana?",
    ],
  },
  66: {
    mensagem:
      "Tienes un talento que merece tomarse en serio, empezando por ti. Mucha gente esconde lo que sabe hacer por miedo a parecer presumida, o evita pedir ayuda porque cree que es señal de debilidad. La carta muestra otro camino: ofrecer lo mejor de ti y, al mismo tiempo, abrir espacio para lo que saben los demás. Nadie construye una catedral a solas. Piensa en alguien que podría sumar a lo que estás creando. Envíale hoy un mensaje a esa persona y pídele una opinión sincera sobre tu trabajo.",
    perguntas: [
      "¿Qué habilidad tuya elogian los demás y tú sueles restarle importancia?",
      "¿De quién podrías aprender algo importante en este momento de tu vida?",
      "¿En qué proyecto intentas hacerlo todo a solas cuando podrías compartirlo?",
    ],
  },
  67: {
    mensagem:
      "Cuidar lo que has construido es una señal de madurez, y no tiene nada de malo. El problema empieza cuando el miedo a perder ocupa tanto espacio que no queda lugar para vivir. Fíjate si estás guardando demasiado: dinero, sentimientos, opiniones, incluso tu propia alegría, esperando un día más seguro que nunca llega. La seguridad verdadera también nace de confiar en tu capacidad de volver a empezar. Esta semana, elige algo que vienes sujetando por miedo y suéltalo un poco: regala un objeto que no usas o di algo que te guardaste.",
    perguntas: [
      "¿Qué es lo que más miedo te da perder, y qué te hace evitar ese miedo?",
      "¿En qué situaciones prefieres controlarlo todo antes que confiar en los demás?",
      "¿Qué objeto, hábito o resentimiento guardas desde hace demasiado tiempo sin necesitarlo?",
    ],
  },
  68: {
    mensagem:
      "Cuando la vida aprieta, es fácil creer que estás completamente a solas. La carta conoce ese frío y no te va a decir que es imaginario. Pero sí te recuerda algo: hay una luz encendida más cerca de lo que parece. Puede ser una amistad que te preguntaría cómo estás si se lo permitieras, un servicio de apoyo, alguien que ya recorrió el mismo camino. Aceptar ayuda no te hace menos. Hoy, elige a una persona de confianza y cuéntale con sinceridad una parte de lo que te pesa.",
    perguntas: [
      "¿Qué ayuda tienes disponible ahora mismo y todavía no has aceptado?",
      "¿Qué le dirías a alguien querido que estuviera viviendo lo mismo que tú?",
      "¿Qué pequeña cosa todavía te da consuelo, incluso en los días más difíciles?",
    ],
  },
  69: {
    mensagem:
      "Observa por un momento de qué lado de la balanza has estado viviendo. Hay quienes pasan la vida dando y sienten vergüenza de necesitar. Otros temen dar y quedarse sin nada. La verdad es que todos, en algún momento, extendemos la mano para pedir y para ofrecer. La generosidad se vuelve más ligera cuando no viene acompañada de reclamos, y la ayuda recibida pesa menos cuando llega sin culpa. Hoy, haz un gesto generoso sin esperar nada a cambio y, si alguien te ofrece algo, simplemente agradece.",
    perguntas: [
      "¿Te sientes más a gusto dando o recibiendo, y por qué?",
      "¿En qué relación de tu vida el intercambio está desequilibrado?",
      "¿Quién te ayudó en un momento difícil, y cómo podrías agradecérselo hoy?",
    ],
  },
  70: {
    mensagem:
      "Has sembrado mucho, y es normal sentir cansancio cuando la cosecha tarda. Antes de concluir que nada funcionó, mira con atención lo que ya brotó. Algunos logros son silenciosos: un aprendizaje, una rutina más firme, una confianza que antes no existía. La prisa suele ver solo lo que falta. Evaluar con calma ayuda a separar lo que merece más cuidado de lo que puedes dejar atrás. Hoy, haz una lista de tres avances de los últimos meses, aunque sean pequeños, y elige un ajuste sencillo para hacer mañana.",
    perguntas: [
      "¿Qué resultado estás esperando y cuánto tiempo le has dado realmente para llegar?",
      "¿Qué avance silencioso has logrado y todavía no celebraste?",
      "¿Qué en tu vida merece más paciencia, y qué merece un cambio de rumbo?",
    ],
  },
};
