import type { CombinacoesCarta } from "../types";

// Combinações originais para os naipes de Paus (22-35) e Copas (36-49).
// Cada carta tem 3 combinações, com as mesmas parceiras e na mesma ordem em pt e es.
export const COMBINACOES_PAUS_COPAS: Record<number, CombinacoesCarta> = {
  // Ás de Paus
  22: {
    pt: [
      { com: 1, texto: "Uma ideia ganha corpo e você já tem as ferramentas para colocá-la em prática. É o momento de começar aquele projeto, curso ou negócio sem esperar o cenário perfeito. No amor, mostra iniciativa: quem der o primeiro passo dita o ritmo." },
      { com: 19, texto: "Energia alta, entusiasmo e vontade de aparecer. A combinação favorece lançamentos, apresentações e tudo que precisa de coragem e visibilidade. No amor, traz uma paixão leve e alegre, daquelas que deixam o dia mais bonito e a conversa mais fácil." },
      { com: 36, texto: "Desejo e sentimento começam juntos. Pode ser uma atração forte que já vem com carinho verdadeiro, ou um projeto feito com paixão e com o coração. Os dois Ases somados falam de um começo duplo, cheio de vida e de abertura." },
    ],
    es: [
      { com: 1, texto: "Una idea toma forma y ya tienes las herramientas para ponerla en práctica. Es el momento de empezar ese proyecto, curso o negocio sin esperar el escenario perfecto. En el amor, muestra iniciativa: quien dé el primer paso marca el ritmo." },
      { com: 19, texto: "Energía alta, entusiasmo y ganas de mostrarte. La combinación favorece lanzamientos, presentaciones y todo lo que pide valor y visibilidad. En el amor, trae una pasión ligera y alegre, de esas que hacen el día más bonito y la conversación más fácil." },
      { com: 36, texto: "Deseo y sentimiento empiezan juntos. Puede ser una atracción fuerte que ya llega con cariño verdadero, o un proyecto hecho con pasión y con el corazón. Los dos Ases juntos hablan de un comienzo doble, lleno de vida y de apertura." },
    ],
  },
  // Dois de Paus
  23: {
    pt: [
      { com: 21, texto: "Você está olhando para horizontes maiores, talvez outra cidade, outro país ou um mercado mais amplo. A dupla indica que o plano tem fôlego para ir longe, desde que você saia da janela e decida qual caminho seguir primeiro." },
      { com: 4, texto: "Planejamento com autoridade. Aqui a visão de futuro encontra estrutura, regras e controle, o que ajuda a transformar uma ideia ousada em estratégia de verdade. Vale definir metas, prazos e quem decide o quê antes de avançar." },
      { com: 24, texto: "Do planejamento à expansão. Primeiro você escolhe a direção, depois vê os primeiros resultados chegando de longe. A sequência é ótima para negócios, viagens e mudanças, e no amor pode indicar uma relação que cresce mesmo com distância." },
    ],
    es: [
      { com: 21, texto: "Estás mirando horizontes más grandes, tal vez otra ciudad, otro país o un mercado más amplio. La dupla indica que el plan tiene aliento para llegar lejos, siempre que salgas de la ventana y decidas qué camino seguir primero." },
      { com: 4, texto: "Planificación con autoridad. Aquí la visión de futuro se une a la estructura, las reglas y el control, lo que ayuda a convertir una idea audaz en una estrategia real. Conviene definir metas, plazos y quién decide qué antes de avanzar." },
      { com: 24, texto: "De la planificación a la expansión. Primero eliges la dirección y después ves llegar los primeros resultados desde lejos. La secuencia es muy buena para negocios, viajes y mudanzas, y en el amor puede indicar una relación que crece incluso a distancia." },
    ],
  },
  // Três de Paus
  24: {
    pt: [
      { com: 7, texto: "Expansão em movimento. O que você plantou começa a render e agora pede ação firme para ganhar território. Favorece viagens, mudanças de cidade e negócios que atravessam fronteiras. Mantenha o foco no rumo escolhido e não disperse energia." },
      { com: 29, texto: "Notícias chegando depressa. A espera dá lugar a respostas, mensagens e propostas que aceleram tudo. É comum aparecer quando alguém de longe entra em contato ou quando uma viagem se confirma. Prepare-se para agir rápido." },
      { com: 17, texto: "Olhar para o futuro com esperança e com plano. Você enxerga possibilidades reais e sente que vale a pena apostar nelas. Para quem espera uma oportunidade fora da zona de conforto, a dupla sugere confiança no tempo das coisas e preparo constante." },
    ],
    es: [
      { com: 7, texto: "Expansión en movimiento. Lo que sembraste empieza a dar frutos y ahora pide una acción firme para ganar terreno. Favorece viajes, cambios de ciudad y negocios que cruzan fronteras. Mantén el foco en el rumbo elegido y no disperses tu energía." },
      { com: 29, texto: "Noticias que llegan deprisa. La espera da paso a respuestas, mensajes y propuestas que lo aceleran todo. Suele aparecer cuando alguien de lejos se pone en contacto o cuando se confirma un viaje. Prepárate para actuar rápido." },
      { com: 17, texto: "Mirar al futuro con esperanza y con un plan. Ves posibilidades reales y sientes que vale la pena apostar por ellas. Para quien espera una oportunidad fuera de su zona de confort, la dupla sugiere confianza en los tiempos y preparación constante." },
    ],
  },
  // Quatro de Paus
  25: {
    pt: [
      { com: 6, texto: "Uma das duplas mais procuradas por quem pensa em casamento ou noivado. Indica escolha afetiva feita com alegria e celebrada com as pessoas queridas. Também pode falar de morar junto ou de oficializar uma relação que já está firme." },
      { com: 5, texto: "Celebração com tradição. A combinação lembra cerimônias, rituais de família, formaturas e festas que marcam uma etapa importante. No amor, aponta para o desejo de dar um passo reconhecido por todos, com bênção, compromisso e convite." },
      { com: 45, texto: "Lar em festa. Fala de harmonia em casa, família reunida e a sensação de pertencer a um lugar. Pode indicar uma casa nova, uma comemoração em família ou um período de paz doméstica depois de muito esforço." },
    ],
    es: [
      { com: 6, texto: "Una de las duplas más buscadas por quien piensa en boda o compromiso. Indica una elección afectiva hecha con alegría y celebrada con la gente querida. También puede hablar de vivir juntos o de formalizar una relación que ya está firme." },
      { com: 5, texto: "Celebración con tradición. La combinación recuerda ceremonias, rituales familiares, graduaciones y fiestas que marcan una etapa importante. En el amor, apunta al deseo de dar un paso reconocido por todos, con bendición, compromiso e invitación." },
      { com: 45, texto: "Hogar en fiesta. Habla de armonía en casa, familia reunida y la sensación de pertenecer a un lugar. Puede indicar una casa nueva, una celebración familiar o una etapa de paz doméstica después de mucho esfuerzo." },
    ],
  },
  // Cinco de Paus
  26: {
    pt: [
      { com: 16, texto: "A disputa sai do controle. Pequenas divergências viram um conflito aberto, e algo que parecia estável pode ruir. Antes de entrar na briga, vale perguntar o que realmente está em jogo e se dá para conversar sem gritar." },
      { com: 28, texto: "Competição acirrada. Muita gente disputando o mesmo espaço e você precisando defender sua posição. A dupla é comum em ambientes de trabalho tensos. Firmeza ajuda, mas escolha bem as batalhas para não gastar energia com o que não importa." },
      { com: 8, texto: "Conflito que pede calma. Em vez de responder à provocação no mesmo tom, a combinação sugere usar paciência e firmeza tranquila. Quem consegue manter a serenidade no meio da confusão acaba conduzindo a situação com mais clareza." },
    ],
    es: [
      { com: 16, texto: "La disputa se sale de control. Pequeñas diferencias se convierten en un conflicto abierto, y algo que parecía estable puede venirse abajo. Antes de entrar en la pelea, conviene preguntarte qué está en juego de verdad y si se puede hablar sin gritar." },
      { com: 28, texto: "Competencia intensa. Mucha gente disputa el mismo espacio y te toca defender tu posición. La dupla es común en ambientes de trabajo tensos. La firmeza ayuda, pero elige bien tus batallas para no gastar energía en lo que no importa." },
      { com: 8, texto: "Un conflicto que pide calma. En lugar de responder a la provocación en el mismo tono, la combinación sugiere usar paciencia y una firmeza tranquila. Quien logra mantener la serenidad en medio del lío termina guiando la situación con más claridad." },
    ],
  },
  // Seis de Paus
  27: {
    pt: [
      { com: 7, texto: "Vitória conquistada com esforço. Fala de superar obstáculos, seguir em frente e receber reconhecimento pelo caminho. É uma dupla de avanço, promoção e metas batidas. No amor, mostra alguém decidido que sabe o que quer." },
      { com: 19, texto: "Brilho e reconhecimento público. Seu trabalho fica visível e as pessoas notam o que você faz de melhor. Ótima combinação para lançamentos, provas e entrevistas. Aproveite a fase para mostrar resultados sem falsa modéstia, mas também sem arrogância." },
      { com: 35, texto: "Liderança reconhecida. A dupla aparece quando alguém assume o comando e inspira o grupo pelo exemplo. Pode ser você ganhando um cargo de chefia ou um líder que apoia seu crescimento. Use essa influência com generosidade." },
    ],
    es: [
      { com: 7, texto: "Victoria ganada con esfuerzo. Habla de superar obstáculos, seguir adelante y recibir reconocimiento en el camino. Es una dupla de avance, ascenso y metas cumplidas. En el amor, muestra a alguien decidido que sabe lo que quiere." },
      { com: 19, texto: "Brillo y reconocimiento público. Tu trabajo se vuelve visible y la gente nota lo que haces mejor. Es una gran combinación para lanzamientos, exámenes y entrevistas. Aprovecha la etapa para mostrar resultados sin falsa modestia, pero también sin arrogancia." },
      { com: 35, texto: "Liderazgo reconocido. La dupla aparece cuando alguien toma el mando e inspira al grupo con el ejemplo. Puede ser que asumas un puesto de jefatura o que un líder apoye tu crecimiento. Usa esa influencia con generosidad." },
    ],
  },
  // Sete de Paus
  28: {
    pt: [
      { com: 8, texto: "Coragem para sustentar aquilo em que você acredita. Mesmo sob pressão, a combinação mostra força interior suficiente para não recuar. O segredo é defender sua posição com convicção e calma, sem transformar cada crítica em ataque pessoal." },
      { com: 30, texto: "Resistência no limite. Você já lutou bastante e ainda precisa guardar a posição por mais um tempo. A dupla pede atenção ao cansaço e às defesas exageradas. Proteja o que importa, mas aceite ajuda quando ela aparecer." },
      { com: 4, texto: "Defesa com estrutura. Para manter seu espaço, não basta reagir: é preciso ter regras claras, limites e organização. A combinação favorece quem negocia contratos, protege um negócio ou precisa impor respeito sem perder o controle." },
    ],
    es: [
      { com: 8, texto: "Valor para sostener aquello en lo que crees. Incluso bajo presión, la combinación muestra fuerza interior suficiente para no retroceder. El secreto es defender tu posición con convicción y calma, sin convertir cada crítica en un ataque personal." },
      { com: 30, texto: "Resistencia al límite. Ya luchaste bastante y todavía necesitas sostener tu posición un tiempo más. La dupla pide atención al cansancio y a las defensas exageradas. Protege lo que importa, pero acepta ayuda cuando llegue." },
      { com: 4, texto: "Defensa con estructura. Para mantener tu espacio no basta con reaccionar: hacen falta reglas claras, límites y organización. La combinación favorece a quien negocia contratos, protege un negocio o necesita imponer respeto sin perder el control." },
    ],
  },
  // Oito de Paus
  29: {
    pt: [
      { com: 10, texto: "Tudo acontece de uma vez. Mudanças rápidas, reviravoltas e oportunidades que surgem de repente pedem resposta imediata. A dupla mostra um ciclo girando depressa, e quem estiver atento consegue aproveitar o embalo." },
      { com: 33, texto: "Velocidade em dobro. Viagens marcadas de última hora, mudanças de endereço e decisões tomadas no impulso. No amor, pode indicar uma paixão que começa rápida e intensa. Vale curtir o movimento sem pular etapas importantes." },
      { com: 55, texto: "Uma das combinações clássicas de viagem. Indica deslocamento, mudança de cidade ou a saída de uma situação difícil rumo a águas mais calmas. As coisas andam rápido, e a transição pode ser mais leve do que você imagina." },
    ],
    es: [
      { com: 10, texto: "Todo sucede a la vez. Cambios rápidos, giros inesperados y oportunidades que surgen de repente piden una respuesta inmediata. La dupla muestra un ciclo que gira deprisa, y quien esté atento puede aprovechar el impulso." },
      { com: 33, texto: "Velocidad al doble. Viajes de último momento, cambios de domicilio y decisiones tomadas por impulso. En el amor, puede indicar una pasión que empieza rápida e intensa. Vale la pena disfrutar el movimiento sin saltarte etapas importantes." },
      { com: 55, texto: "Una de las combinaciones clásicas de viaje. Indica traslado, cambio de ciudad o la salida de una situación difícil hacia aguas más tranquilas. Las cosas avanzan rápido, y la transición puede ser más ligera de lo que imaginas." },
    ],
  },
  // Nove de Paus
  30: {
    pt: [
      { com: 8, texto: "Persistência que vem de dentro. Mesmo com cansaço, você encontra força para continuar e não desistir no último trecho. A dupla valoriza a coragem silenciosa de quem já passou por muito e ainda assim mantém o coração firme." },
      { com: 9, texto: "Hora de se recolher para recuperar energia. Depois de tanto se defender, a combinação sugere um tempo a sós para refletir sobre o que vale manter. Afastar-se um pouco não é fraqueza: é estratégia para voltar com mais clareza." },
      { com: 31, texto: "Peso acumulado. Você segura responsabilidades demais e insiste em carregar tudo sem ajuda. A dupla é um alerta para delegar, dizer não e soltar o que já não é seu. Assim sobra energia para terminar o que realmente importa." },
    ],
    es: [
      { com: 8, texto: "Una persistencia que nace de adentro. Aun con cansancio, encuentras fuerza para continuar y no rendirte en el último tramo. La dupla reconoce la valentía silenciosa de quien ya pasó por mucho y aun así mantiene el corazón firme." },
      { com: 9, texto: "Momento de recogerte para recuperar energía. Después de tanto defenderte, la combinación sugiere un tiempo a solas para reflexionar sobre lo que vale la pena mantener. Alejarte un poco no es debilidad: es estrategia para volver con más claridad." },
      { com: 31, texto: "Peso acumulado. Sostienes demasiadas responsabilidades e insistes en cargar con todo sin ayuda. La dupla es una alerta para delegar, decir que no y soltar lo que ya no te corresponde. Así te queda energía para terminar lo que de verdad importa." },
    ],
  },
  // Dez de Paus
  31: {
    pt: [
      { com: 15, texto: "Sobrecarga que vira prisão. Trabalho em excesso, cobranças e a sensação de que não dá para parar. A combinação convida você a perceber se é obrigação real ou um hábito de controle que está tirando sua liberdade." },
      { com: 14, texto: "Equilíbrio para aliviar o peso. Em vez de carregar tudo de uma vez, a dupla sugere dosar tarefas, alternar esforço e descanso e encontrar um ritmo sustentável. Nem tudo precisa ser resolvido hoje, e tudo bem." },
      { com: 53, texto: "Do esforço ao descanso. Depois de uma fase pesada, a combinação pede uma pausa de verdade, sem culpa. Férias, um fim de semana desligado ou simplesmente dormir mais podem fazer toda a diferença para recomeçar com clareza." },
    ],
    es: [
      { com: 15, texto: "Una sobrecarga que se vuelve prisión. Exceso de trabajo, exigencias y la sensación de que no puedes parar. La combinación te invita a ver si es una obligación real o un hábito de control que te está quitando libertad." },
      { com: 14, texto: "Equilibrio para aliviar el peso. En lugar de cargar con todo a la vez, la dupla sugiere dosificar las tareas, alternar esfuerzo y descanso y encontrar un ritmo sostenible. No todo tiene que resolverse hoy, y está bien." },
      { com: 53, texto: "Del esfuerzo al descanso. Después de una etapa pesada, la combinación pide una pausa de verdad, sin culpa. Unas vacaciones, un fin de semana desconectado o simplemente dormir más pueden marcar la diferencia para empezar de nuevo con claridad." },
    ],
  },
  // Pajem de Paus
  32: {
    pt: [
      { com: 0, texto: "Curiosidade e espírito aventureiro somados. A combinação fala de experimentar algo novo sem saber exatamente onde vai dar: um curso, uma viagem, um hobby. Vale seguir o entusiasmo, só não esqueça de olhar onde pisa." },
      { com: 22, texto: "Notícia animadora sobre um começo. Pode ser uma proposta, um convite ou o sinal verde para tirar um projeto do papel. A dupla traz faísca criativa e pede que você responda logo, enquanto a empolgação está viva." },
      { com: 17, texto: "Inspiração renovada. Depois de um período sem rumo, surge uma ideia que reacende a vontade de criar e de acreditar. A combinação favorece artistas, estudantes e quem está recomeçando. Trate esse entusiasmo com carinho e dê a ele tempo para crescer." },
    ],
    es: [
      { com: 0, texto: "Curiosidad y espíritu aventurero sumados. La combinación habla de probar algo nuevo sin saber muy bien adónde llevará: un curso, un viaje, un pasatiempo. Vale la pena seguir el entusiasmo, solo no olvides mirar dónde pisas." },
      { com: 22, texto: "Una noticia animadora sobre un comienzo. Puede ser una propuesta, una invitación o la luz verde para poner en marcha un proyecto. La dupla trae una chispa creativa y te pide responder pronto, mientras el entusiasmo sigue vivo." },
      { com: 17, texto: "Inspiración renovada. Después de una etapa sin rumbo, surge una idea que vuelve a encender las ganas de crear y de creer. La combinación favorece a artistas, estudiantes y a quien está empezando de nuevo. Cuida ese entusiasmo y dale tiempo para crecer." },
    ],
  },
  // Cavaleiro de Paus
  33: {
    pt: [
      { com: 7, texto: "Movimento acelerado e com direção. A dupla fala de mudanças, viagens e conquistas que pedem coragem para partir. É ótima para quem quer mudar de emprego ou de cidade, desde que a pressa não atropele o planejamento." },
      { com: 29, texto: "Chegadas rápidas. Alguém aparece de repente, uma resposta vem antes do esperado ou uma viagem acontece quase sem aviso. No amor, indica alguém que chega com intensidade. Observe se o ritmo combina com o seu antes de embarcar." },
      { com: 6, texto: "Paixão que chega com tudo. A combinação fala de atração forte, conquista e uma escolha afetiva feita no calor do momento. Pode ser o início de algo bonito. Vale apenas conferir se existe vontade de ficar, além do desejo de conquistar." },
    ],
    es: [
      { com: 7, texto: "Movimiento acelerado y con dirección. La dupla habla de cambios, viajes y logros que piden valor para partir. Es muy buena para quien quiere cambiar de trabajo o de ciudad, siempre que la prisa no atropelle la planificación." },
      { com: 29, texto: "Llegadas rápidas. Alguien aparece de repente, una respuesta llega antes de lo esperado o un viaje se da casi sin aviso. En el amor, indica a alguien que llega con intensidad. Observa si su ritmo coincide con el tuyo antes de subirte." },
      { com: 6, texto: "Una pasión que llega con todo. La combinación habla de atracción fuerte, conquista y una elección afectiva hecha en el calor del momento. Puede ser el inicio de algo bonito. Solo conviene ver si hay ganas de quedarse, además del deseo de conquistar." },
    ],
  },
  // Rainha de Paus
  34: {
    pt: [
      { com: 8, texto: "Confiança em estado puro. As duas cartas mostram alguém seguro, magnético e capaz de lidar com situações difíceis sem perder o charme. Se a dupla representa você, é hora de ocupar seu espaço com autoestima e generosidade." },
      { com: 3, texto: "Criatividade e abundância. A combinação fala de alguém que faz as coisas florescerem ao redor: projetos, casa, relações. No amor, mostra sedução natural e calor humano. Também favorece quem empreende com algo feito à mão ou com arte." },
      { com: 35, texto: "Um casal de fogo. A dupla descreve uma relação intensa, com dois temperamentos fortes, muita paixão e vontade de construir juntos. Funciona bem quando há espaço para os dois brilharem e mal quando vira disputa de poder." },
    ],
    es: [
      { com: 8, texto: "Confianza en estado puro. Las dos cartas muestran a alguien seguro, magnético y capaz de manejar situaciones difíciles sin perder el encanto. Si la dupla te representa, es momento de ocupar tu espacio con autoestima y generosidad." },
      { com: 3, texto: "Creatividad y abundancia. La combinación habla de alguien que hace florecer todo a su alrededor: proyectos, hogar, relaciones. En el amor, muestra seducción natural y calidez humana. También favorece a quien emprende con algo hecho a mano o con arte." },
      { com: 35, texto: "Una pareja de fuego. La combinación describe una relación intensa, con dos temperamentos fuertes, mucha pasión y ganas de construir juntos. Funciona bien cuando hay espacio para que ambos brillen, y mal cuando se vuelve una lucha de poder." },
    ],
  },
  // Rei de Paus
  35: {
    pt: [
      { com: 4, texto: "Liderança firme e visão de longo prazo. A combinação aparece para quem está à frente de um negócio, de uma equipe ou de uma decisão importante. Pede pulso, ética e coragem para assumir as consequências das próprias escolhas." },
      { com: 34, texto: "Parceria poderosa. No amor, mostra um casal que se admira, se apoia e compartilha planos ambiciosos. No trabalho, uma sociedade entre pessoas com iniciativa e carisma. O desafio é dividir o protagonismo sem competir." },
      { com: 19, texto: "Sucesso com generosidade. A dupla fala de alguém que conquista espaço e usa sua posição para iluminar quem está ao redor. Excelente para carreira, empreendimentos e projetos que dependem de carisma, otimismo e presença." },
    ],
    es: [
      { com: 4, texto: "Liderazgo firme y visión a largo plazo. La combinación aparece para quien está al frente de un negocio, de un equipo o de una decisión importante. Pide carácter, ética y valor para asumir las consecuencias de tus propias elecciones." },
      { com: 34, texto: "Una alianza poderosa. En el amor, muestra una pareja que se admira, se apoya y comparte planes ambiciosos. En el trabajo, una sociedad entre personas con iniciativa y carisma. El desafío es compartir el protagonismo sin competir." },
      { com: 19, texto: "Éxito con generosidad. La dupla habla de alguien que gana espacio y usa su posición para iluminar a quienes lo rodean. Excelente para la carrera, los emprendimientos y los proyectos que dependen de carisma, optimismo y presencia." },
    ],
  },
  // Ás de Copas
  36: {
    pt: [
      { com: 6, texto: "Uma das combinações mais bonitas para o amor. Fala de um sentimento novo e verdadeiro, com escolha consciente de se abrir para alguém. Para quem já tem par, pode indicar uma fase de renovação e mais intimidade." },
      { com: 37, texto: "Conexão afetiva nascendo. Um encontro em que os dois sentem a mesma coisa, com reciprocidade e afeto sincero. Também vale para amizades e parcerias de trabalho que começam com uma sintonia rara e natural." },
      { com: 3, texto: "Fertilidade em sentido amplo. A combinação fala de algo que nasce do afeto e cresce com cuidado: um projeto, uma família, uma casa cheia de vida. É uma dupla de acolhimento, carinho e abundância emocional." },
    ],
    es: [
      { com: 6, texto: "Una de las combinaciones más bonitas para el amor. Habla de un sentimiento nuevo y verdadero, con la decisión consciente de abrirte a alguien. Para quien ya tiene pareja, puede indicar una etapa de renovación y más intimidad." },
      { com: 37, texto: "Una conexión afectiva que nace. Un encuentro en el que ambos sienten lo mismo, con reciprocidad y cariño sincero. También vale para amistades y alianzas de trabajo que empiezan con una sintonía rara y natural." },
      { com: 3, texto: "Fertilidad en sentido amplio. La combinación habla de algo que nace del afecto y crece con cuidado: un proyecto, una familia, un hogar lleno de vida. Es una dupla de acogida, cariño y abundancia emocional." },
    ],
  },
  // Dois de Copas
  37: {
    pt: [
      { com: 6, texto: "Talvez a combinação mais buscada por quem pergunta sobre um relacionamento. Mostra afinidade, atração mútua e a decisão de escolher um ao outro. Indica uma união com base em respeito, diálogo e vontade dos dois lados." },
      { com: 25, texto: "Compromisso no horizonte. A dupla fala de um casal que decide oficializar, seja com noivado, casamento ou a mudança para a mesma casa. Também pode indicar uma parceria de negócios celebrada com alegria." },
      { com: 14, texto: "Equilíbrio entre dar e receber. A combinação mostra uma relação madura, em que os dois sabem ceder e cuidar um do outro. Também sugere reconciliação tranquila depois de um desentendimento, com paciência e boa conversa." },
    ],
    es: [
      { com: 6, texto: "Quizá la combinación más buscada por quien pregunta por una relación. Muestra afinidad, atracción mutua y la decisión de elegirse el uno al otro. Indica una unión basada en el respeto, el diálogo y las ganas de ambas partes." },
      { com: 25, texto: "Compromiso en el horizonte. La dupla habla de una pareja que decide formalizar, ya sea con un compromiso, una boda o la mudanza a la misma casa. También puede indicar una sociedad de negocios celebrada con alegría." },
      { com: 14, texto: "Equilibrio entre dar y recibir. La combinación muestra una relación madura, en la que ambos saben ceder y cuidarse mutuamente. También sugiere una reconciliación tranquila después de un desacuerdo, con paciencia y buena conversación." },
    ],
  },
  // Três de Copas
  38: {
    pt: [
      { com: 19, texto: "Alegria compartilhada. Festas, reencontros com amigos e boas notícias para comemorar em grupo. A dupla traz leveza e lembra que a vida fica melhor com quem gosta de você por perto. Ótima para eventos e celebrações." },
      { com: 25, texto: "Celebração em grande estilo. A combinação aparece em casamentos, formaturas, inaugurações e festas de família. Fala de comunidade, gratidão e momentos que ficam na memória. Se há algo a comemorar, não deixe passar." },
      { com: 15, texto: "Diversão que passa do ponto. A dupla alerta para excessos em festas, gastos impulsivos ou amizades que puxam para baixo. No amor, pode apontar uma terceira pessoa ou um triângulo. Aproveite, mas mantenha os limites claros." },
    ],
    es: [
      { com: 19, texto: "Alegría compartida. Fiestas, reencuentros con amigos y buenas noticias para celebrar en grupo. La dupla trae ligereza y recuerda que la vida es mejor con quienes te quieren cerca. Muy buena para eventos y celebraciones." },
      { com: 25, texto: "Celebración a lo grande. La combinación aparece en bodas, graduaciones, inauguraciones y fiestas familiares. Habla de comunidad, gratitud y momentos que quedan en la memoria. Si hay algo que celebrar, no lo dejes pasar." },
      { com: 15, texto: "Diversión que se pasa de la raya. La dupla alerta sobre excesos en fiestas, gastos impulsivos o amistades que te arrastran hacia abajo. En el amor, puede señalar a una tercera persona o un triángulo. Disfruta, pero mantén los límites claros." },
    ],
  },
  // Quatro de Copas
  39: {
    pt: [
      { com: 12, texto: "Estagnação emocional. Nada parece empolgar e a vida fica em suspenso, à espera de que algo mude sozinho. A combinação sugere olhar a situação por outro ângulo, porque a saída pode estar justamente naquilo que você vem ignorando." },
      { com: 36, texto: "Uma oportunidade afetiva que quase passa despercebida. Enquanto você olha para o que falta, alguém ou algo novo está sendo oferecido. A dupla pede atenção ao presente e disposição para dizer sim ao que chega de coração aberto." },
      { com: 9, texto: "Introspecção profunda. Você se afasta das pessoas para entender o que realmente quer. A combinação mostra que esse recolhimento pode ser valioso, desde que não vire isolamento. Escute o que sente por dentro e depois volte a se abrir." },
    ],
    es: [
      { com: 12, texto: "Estancamiento emocional. Nada parece entusiasmarte y la vida queda en pausa, a la espera de que algo cambie solo. La combinación sugiere mirar la situación desde otro ángulo, porque la salida puede estar justo en aquello que vienes ignorando." },
      { com: 36, texto: "Una oportunidad afectiva que casi pasa desapercibida. Mientras miras lo que falta, alguien o algo nuevo se te está ofreciendo. La dupla pide atención al presente y disposición para decir que sí a lo que llega con el corazón abierto." },
      { com: 9, texto: "Introspección profunda. Te alejas de la gente para entender lo que de verdad quieres. La combinación muestra que ese recogimiento puede ser valioso, siempre que no se convierta en aislamiento. Escucha lo que sientes por dentro y luego vuelve a abrirte." },
    ],
  },
  // Cinco de Copas
  40: {
    pt: [
      { com: 13, texto: "Luto por algo que terminou. Pode ser uma relação, um emprego ou uma fase da vida. A dupla reconhece a tristeza, mas lembra que o fim abre espaço para outra história. Chorar o que se foi faz parte de seguir em frente." },
      { com: 52, texto: "Coração partido. A combinação aparece em términos, decepções e mágoas que doem de verdade. Não é hora de fingir que está tudo bem. Dê tempo ao sentimento, busque apoio em quem você confia e não decida nada no calor da dor." },
      { com: 17, texto: "Esperança depois da perda. Mesmo com tristeza, você começa a enxergar uma luz e a perceber o que ainda permanece. A dupla convida a cuidar das feridas com gentileza e a acreditar, aos poucos, em novos começos." },
    ],
    es: [
      { com: 13, texto: "Duelo por algo que terminó. Puede ser una relación, un trabajo o una etapa de la vida. La dupla reconoce la tristeza, pero recuerda que el final abre espacio para otra historia. Llorar lo que se fue es parte de seguir adelante." },
      { com: 52, texto: "Corazón roto. La combinación aparece en rupturas, decepciones y heridas que duelen de verdad. No es momento de fingir que todo está bien. Dale tiempo al sentimiento, busca apoyo en quienes confías y no decidas nada en el calor del dolor." },
      { com: 17, texto: "Esperanza después de la pérdida. Aun con tristeza, empiezas a ver una luz y a darte cuenta de lo que todavía permanece. La dupla invita a cuidar las heridas con amabilidad y a creer, poco a poco, en nuevos comienzos." },
    ],
  },
  // Seis de Copas
  41: {
    pt: [
      { com: 20, texto: "Volta do passado. Esta é a dupla clássica de quem pergunta sobre um ex. Pode indicar reaproximação, uma nova chance ou uma conversa para encerrar o que ficou pendente. Avalie com honestidade se o retorno faz sentido hoje." },
      { com: 6, texto: "Amor com raízes antigas. Pode ser uma amizade de infância que vira algo mais, um romance que nasce da nostalgia ou um casal que revive o início da relação. A combinação fala de ternura, inocência e afeto sincero." },
      { com: 18, texto: "Nostalgia que confunde. Lembranças voltam com força e podem pintar o passado mais bonito do que foi. A dupla pede cuidado com idealizações e com mensagens de antigos amores. Separe saudade de vontade real de retomar." },
    ],
    es: [
      { com: 20, texto: "Regreso del pasado. Es la dupla clásica de quien pregunta por un ex. Puede indicar un reencuentro, una nueva oportunidad o una conversación para cerrar lo que quedó pendiente. Evalúa con honestidad si el regreso tiene sentido hoy." },
      { com: 6, texto: "Amor con raíces antiguas. Puede ser una amistad de la infancia que se convierte en algo más, un romance que nace de la nostalgia o una pareja que revive el inicio de la relación. La combinación habla de ternura, inocencia y cariño sincero." },
      { com: 18, texto: "Una nostalgia que confunde. Los recuerdos vuelven con fuerza y pueden pintar el pasado más bonito de lo que fue. La dupla pide cuidado con las idealizaciones y con los mensajes de antiguos amores. Separa la añoranza de las ganas reales de retomar." },
    ],
  },
  // Sete de Copas
  42: {
    pt: [
      { com: 18, texto: "Ilusão em dose dupla. Muitas opções, pouca clareza e a tendência de enxergar o que se deseja, não o que é. A combinação pede pés no chão, perguntas diretas e cautela antes de apostar tudo em uma promessa bonita." },
      { com: 6, texto: "Dúvida entre caminhos afetivos. Pode ser a escolha entre duas pessoas ou entre ficar e partir. A dupla mostra que a fantasia está pesando mais que os fatos. Antes de decidir, observe atitudes, não apenas sentimentos e promessas." },
      { com: 51, texto: "Indecisão travada. São tantas possibilidades que você prefere não escolher nenhuma. A combinação sugere eliminar opções, buscar informação concreta e aceitar que nenhuma decisão é perfeita. Não decidir também é uma escolha." },
    ],
    es: [
      { com: 18, texto: "Ilusión en dosis doble. Muchas opciones, poca claridad y la tendencia a ver lo que se desea y no lo que es. La combinación pide los pies en la tierra, preguntas directas y cautela antes de apostarlo todo a una promesa bonita." },
      { com: 6, texto: "Duda entre caminos afectivos. Puede ser la elección entre dos personas o entre quedarte y partir. La dupla muestra que la fantasía pesa más que los hechos. Antes de decidir, observa actitudes, no solo sentimientos y promesas." },
      { com: 51, texto: "Indecisión que paraliza. Hay tantas posibilidades que prefieres no elegir ninguna. La combinación sugiere descartar opciones, buscar información concreta y aceptar que ninguna decisión es perfecta. No decidir también es una elección." },
    ],
  },
  // Oito de Copas
  43: {
    pt: [
      { com: 9, texto: "Partida em busca de sentido. Você deixa para trás algo que já não preenche, mesmo sem saber exatamente o que vem depois. A dupla fala de uma caminhada interior, de silêncio e de escolhas guiadas pela própria verdade." },
      { com: 13, texto: "Encerramento consciente. A combinação mostra o momento de sair de uma relação, um trabalho ou uma rotina que perdeu o sentido. Dói, mas é uma escolha madura. O ciclo fecha para que algo mais verdadeiro possa começar." },
      { com: 55, texto: "Ir embora para ficar melhor. A dupla é comum em mudanças de cidade, fim de relacionamento ou troca de emprego. Indica uma transição que exige coragem, mas que pode levar para um lugar mais tranquilo e coerente com quem você é." },
    ],
    es: [
      { com: 9, texto: "Una partida en busca de sentido. Dejas atrás algo que ya no te llena, aunque no sepas bien qué viene después. La dupla habla de un camino interior, de silencio y de elecciones guiadas por tu propia verdad." },
      { com: 13, texto: "Un cierre consciente. La combinación muestra el momento de salir de una relación, un trabajo o una rutina que perdió su sentido. Duele, pero es una elección madura. El ciclo se cierra para que algo más verdadero pueda comenzar." },
      { com: 55, texto: "Irse para estar mejor. La dupla es común en cambios de ciudad, fin de relación o cambio de trabajo. Indica una transición que exige valor, pero que puede llevarte a un lugar más tranquilo y coherente con quien eres." },
    ],
  },
  // Nove de Copas
  44: {
    pt: [
      { com: 19, texto: "Satisfação plena. A combinação fala de alegria, gratidão e a sensação de que as coisas estão dando certo. Excelente sinal em perguntas de sim ou não, e no amor mostra prazer em estar junto e leveza no dia a dia." },
      { com: 10, texto: "Um desejo que encontra o momento certo. A dupla indica uma virada favorável, daquelas em que a sorte parece colaborar. Bom período para pedir, propor e arriscar, lembrando que oportunidades também precisam de ação para render." },
      { com: 45, texto: "Felicidade pessoal e familiar ao mesmo tempo. A combinação une o desejo realizado individualmente com a harmonia em casa. Para quem pergunta sobre amor, aponta uma relação estável, afetuosa e com planos de vida em comum." },
    ],
    es: [
      { com: 19, texto: "Satisfacción plena. La combinación habla de alegría, gratitud y la sensación de que las cosas van bien. Es una señal muy favorable en preguntas de sí o no, y en el amor muestra placer de estar juntos y ligereza en el día a día." },
      { com: 10, texto: "Un deseo que encuentra su momento. La dupla indica un giro favorable, de esos en los que la suerte parece ayudar. Es un buen periodo para pedir, proponer y arriesgar, recordando que las oportunidades también necesitan acción para dar fruto." },
      { com: 45, texto: "Felicidad personal y familiar al mismo tiempo. La combinación une el deseo cumplido en lo individual con la armonía en casa. Para quien pregunta por el amor, apunta a una relación estable, afectuosa y con planes de vida en común." },
    ],
  },
  // Dez de Copas
  45: {
    pt: [
      { com: 19, texto: "Uma das duplas mais felizes do tarot. Fala de família em harmonia, amor correspondido e alegria verdadeira dentro de casa. Para quem sonha com uma vida a dois tranquila e luminosa, é um retrato muito positivo." },
      { com: 25, texto: "Casa em festa e coração em paz. A combinação aparece em casamentos, chás de casa nova e reuniões de família que celebram uma conquista. Mostra estabilidade emocional construída a dois e compartilhada com quem se ama." },
      { com: 73, texto: "Realização afetiva e material. A dupla mostra uma família que tem amor e também segurança, com patrimônio, tradição e planos de longo prazo. Favorece temas como compra de casa, herança de valores e união duradoura." },
    ],
    es: [
      { com: 19, texto: "Una de las duplas más felices del tarot. Habla de una familia en armonía, amor correspondido y alegría verdadera dentro de casa. Para quien sueña con una vida en pareja tranquila y luminosa, es un retrato muy positivo." },
      { com: 25, texto: "Casa en fiesta y corazón en paz. La combinación aparece en bodas, inauguraciones de casa nueva y reuniones familiares que celebran un logro. Muestra una estabilidad emocional construida en pareja y compartida con la gente querida." },
      { com: 73, texto: "Realización afectiva y material. La dupla muestra una familia que tiene amor y también seguridad, con patrimonio, tradición y planes a largo plazo. Favorece temas como la compra de una casa, la herencia de valores y una unión duradera." },
    ],
  },
  // Pajem de Copas
  46: {
    pt: [
      { com: 2, texto: "Intuição falando alto. Sonhos marcantes, pressentimentos e mensagens que tocam o coração merecem atenção. A combinação favorece estudos espirituais, arte e qualquer atividade em que a sensibilidade seja a principal ferramenta." },
      { com: 36, texto: "Uma mensagem de afeto. Pode ser uma declaração, um convite carinhoso ou o começo tímido de um sentimento. A dupla traz doçura e novidade emocional. Responda com sinceridade, mesmo que a vulnerabilidade assuste um pouco." },
      { com: 47, texto: "Romance em etapas. Primeiro um sinal, um olhar ou uma mensagem, depois o convite e a aproximação. A dupla fala de paquera, encantamento e gestos românticos. Deixe a história se desenrolar sem pressa de definir tudo." },
    ],
    es: [
      { com: 2, texto: "La intuición habla fuerte. Sueños intensos, presentimientos y mensajes que tocan el corazón merecen atención. La combinación favorece los estudios espirituales, el arte y cualquier actividad en la que la sensibilidad sea la herramienta principal." },
      { com: 36, texto: "Un mensaje de afecto. Puede ser una declaración, una invitación cariñosa o el comienzo tímido de un sentimiento. La dupla trae dulzura y novedad emocional. Responde con sinceridad, aunque la vulnerabilidad asuste un poco." },
      { com: 47, texto: "Un romance por etapas. Primero una señal, una mirada o un mensaje, después la invitación y el acercamiento. La dupla habla de coqueteo, encanto y gestos románticos. Deja que la historia se desarrolle sin prisa por definirlo todo." },
    ],
  },
  // Cavaleiro de Copas
  47: {
    pt: [
      { com: 6, texto: "Proposta romântica. A combinação aparece quando alguém se declara, faz um convite especial ou pede para assumir a relação. Fala de encanto e de escolha afetiva. Ouça o coração, mas observe também se as atitudes acompanham as palavras." },
      { com: 37, texto: "Aproximação cheia de carinho. A dupla mostra alguém que chega com delicadeza e encontra reciprocidade. É um bom sinal para primeiros encontros, reconciliações e conversas em que os dois finalmente dizem o que sentem." },
      { com: 18, texto: "Charme que pode enganar. A combinação fala de alguém muito romântico, mas com intenções pouco claras, ou de uma paixão alimentada mais por fantasia do que por fatos. Vá com calma e confira se o encanto se sustenta no dia a dia." },
    ],
    es: [
      { com: 6, texto: "Una propuesta romántica. La combinación aparece cuando alguien se declara, hace una invitación especial o pide formalizar la relación. Habla de encanto y de elección afectiva. Escucha al corazón, pero observa también si los actos acompañan a las palabras." },
      { com: 37, texto: "Un acercamiento lleno de cariño. La dupla muestra a alguien que llega con delicadeza y encuentra reciprocidad. Es una buena señal para primeras citas, reconciliaciones y conversaciones en las que ambos por fin dicen lo que sienten." },
      { com: 18, texto: "Un encanto que puede engañar. La combinación habla de alguien muy romántico, pero con intenciones poco claras, o de una pasión alimentada más por la fantasía que por los hechos. Ve con calma y comprueba si el encanto se sostiene en el día a día." },
    ],
  },
  // Rainha de Copas
  48: {
    pt: [
      { com: 2, texto: "Sensibilidade e intuição no auge. As duas cartas descrevem alguém que percebe o que os outros sentem antes mesmo de ouvir. É uma ótima dupla para quem trabalha com cuidado, escuta ou espiritualidade. Confie no que você sente." },
      { com: 49, texto: "Um casal emocionalmente maduro. A combinação mostra duas pessoas que sabem acolher, ouvir e apoiar uma à outra. Fala de um relacionamento sereno, com afeto profundo e equilíbrio entre sensibilidade e estabilidade." },
      { com: 3, texto: "Afeto que nutre. A dupla fala de acolhimento, maternidade no sentido amplo e uma presença que faz os outros se sentirem em casa. Favorece família, relações afetuosas e projetos criativos feitos com o coração." },
    ],
    es: [
      { com: 2, texto: "Sensibilidad e intuición en su punto máximo. Las dos cartas describen a alguien que percibe lo que los demás sienten incluso antes de escucharlo. Es una gran dupla para quien trabaja con el cuidado, la escucha o la espiritualidad. Confía en lo que sientes." },
      { com: 49, texto: "Una pareja emocionalmente madura. La combinación muestra a dos personas que saben acoger, escuchar y apoyarse mutuamente. Habla de una relación serena, con afecto profundo y equilibrio entre sensibilidad y estabilidad." },
      { com: 3, texto: "Un afecto que nutre. La dupla habla de acogida, maternidad en sentido amplio y una presencia que hace que los demás se sientan en casa. Favorece a la familia, las relaciones afectuosas y los proyectos creativos hechos con el corazón." },
    ],
  },
  // Rei de Copas
  49: {
    pt: [
      { com: 48, texto: "Lar emocionalmente seguro. As duas cartas juntas lembram uma família guiada por pessoas que sabem cuidar sem sufocar. No amor, indicam um compromisso sólido, com conversa franca, respeito mútuo e muito carinho no dia a dia." },
      { com: 4, texto: "Coração e razão no comando. A combinação mostra alguém que lidera com firmeza sem perder a empatia. No trabalho, uma liderança justa e humana. No amor, uma pessoa protetora, responsável e disposta a construir algo duradouro." },
      { com: 14, texto: "Calma diante das emoções. A dupla fala de equilíbrio, paciência e habilidade para mediar conflitos sem se deixar levar pelo calor do momento. Ótima para conversas difíceis, reconciliações e decisões que pedem serenidade." },
    ],
    es: [
      { com: 48, texto: "Un hogar emocionalmente seguro. Las dos cartas juntas recuerdan a una familia guiada por personas que saben cuidar sin asfixiar. En el amor, indican un compromiso sólido, con conversación franca, respeto mutuo y mucho cariño en el día a día." },
      { com: 4, texto: "Corazón y razón al mando. La combinación muestra a alguien que lidera con firmeza sin perder la empatía. En el trabajo, un liderazgo justo y humano. En el amor, una persona protectora, responsable y dispuesta a construir algo duradero." },
      { com: 14, texto: "Calma ante las emociones. La dupla habla de equilibrio, paciencia y habilidad para mediar en conflictos sin dejarse llevar por el calor del momento. Muy buena para conversaciones difíciles, reconciliaciones y decisiones que piden serenidad." },
    ],
  },
};
