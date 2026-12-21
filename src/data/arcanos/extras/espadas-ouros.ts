import type { CombinacoesCarta } from "../types";

// Combinações originais das cartas de Espadas e Ouros (50 a 77), em português (Brasil) e espanhol neutro.
export const COMBINACOES_ESPADAS_OUROS: Record<number, CombinacoesCarta> = {
  50: {
    pt: [
      { com: 11, texto: "Uma verdade vem à tona e pede uma decisão justa. É hora de olhar os fatos sem paixão e escolher, assinar ou julgar com a cabeça fria. No amor, uma conversa franca acerta as contas e mostra quem está sendo honesto." },
      { com: 1, texto: "A ideia certa encontra as ferramentas para sair do papel. Você tem clareza e também a habilidade de colocar o plano em prática. Bom momento para apresentar um projeto, negociar ou se expressar com convicção, inclusive numa paquera." },
      { com: 64, texto: "Uma ideia nova com potencial concreto de retorno. O pensamento claro encontra uma oportunidade real de dinheiro, trabalho ou estabilidade. Vale anotar o plano, fazer as contas e dar o primeiro passo enquanto a porta está aberta." },
    ],
    es: [
      { com: 11, texto: "Una verdad sale a la luz y pide una decisión justa. Es momento de mirar los hechos sin pasión y elegir, firmar o juzgar con la cabeza fría. En el amor, una conversación franca pone las cuentas claras y muestra quién está siendo honesto." },
      { com: 1, texto: "La idea correcta encuentra las herramientas para salir del papel. Tienes claridad y también la habilidad de llevar el plan a la práctica. Buen momento para presentar un proyecto, negociar o expresarte con convicción, incluso en un coqueteo." },
      { com: 64, texto: "Una idea nueva con potencial concreto de retorno. El pensamiento claro se encuentra con una oportunidad real de dinero, trabajo o estabilidad. Conviene anotar el plan, hacer las cuentas y dar el primer paso mientras la puerta está abierta." },
    ],
  },
  51: {
    pt: [
      { com: 2, texto: "A resposta já existe dentro de você, mas está guardada. A dúvida pede silêncio e escuta, não pressa. Antes de escolher, observe seus sonhos, os sinais e o que você sente. No amor, algo ainda não foi revelado, e convém esperar." },
      { com: 6, texto: "Uma escolha afetiva que você vem adiando chega ao limite. Duas pessoas, dois caminhos ou dois desejos pedem decisão. Ficar em cima do muro cansa todo mundo. Escute o coração, mas tire a venda e encare as consequências." },
      { com: 57, texto: "Indecisão que vira paralisia. Você sente que não tem saída, mas boa parte da prisão está no medo de errar. Liste as opções no papel, peça uma opinião de fora e lembre que não escolher também é uma escolha." },
    ],
    es: [
      { com: 2, texto: "La respuesta ya existe dentro de ti, pero está guardada. La duda pide silencio y escucha, no prisa. Antes de elegir, observa tus sueños, las señales y lo que sientes. En el amor, algo todavía no se ha revelado y conviene esperar." },
      { com: 6, texto: "Una elección afectiva que vienes posponiendo llega a su límite. Dos personas, dos caminos o dos deseos piden una decisión. Quedarse en medio agota a todos. Escucha al corazón, pero quítate la venda y mira las consecuencias de frente." },
      { com: 57, texto: "Indecisión que se convierte en parálisis. Sientes que no hay salida, pero buena parte de la prisión está en el miedo a equivocarte. Escribe las opciones, pide una opinión externa y recuerda que no elegir también es una elección." },
    ],
  },
  52: {
    pt: [
      { com: 16, texto: "Uma revelação dolorosa derruba algo que parecia firme. Pode ser o fim abrupto de uma relação, uma traição descoberta ou uma verdade que muda tudo. Dói, mas tira você de uma estrutura que já não se sustentava." },
      { com: 40, texto: "Tristeza dobrada: a ferida e o luto por ela. Você ainda olha para o que se perdeu e esquece o que ficou de pé. Permita-se chorar, mas, aos poucos, vire o rosto para as taças que continuam cheias." },
      { com: 6, texto: "No amor, um triângulo ou uma escolha que machuca alguém. Pode falar de ciúme, de uma terceira pessoa ou de uma decisão que deixa o coração dividido. A saída começa com honestidade, mesmo quando a verdade é difícil." },
    ],
    es: [
      { com: 16, texto: "Una revelación dolorosa derrumba algo que parecía firme. Puede ser el final abrupto de una relación, una traición descubierta o una verdad que lo cambia todo. Duele, pero te saca de una estructura que ya no se sostenía." },
      { com: 40, texto: "Tristeza doble: la herida y el duelo por ella. Todavía miras lo que se perdió y olvidas lo que sigue en pie. Permítete llorar, pero poco a poco gira la cabeza hacia las copas que siguen llenas." },
      { com: 6, texto: "En el amor, un triángulo o una elección que lastima a alguien. Puede hablar de celos, de una tercera persona o de una decisión que deja el corazón dividido. La salida empieza con honestidad, aunque la verdad sea difícil." },
    ],
  },
  53: {
    pt: [
      { com: 9, texto: "Pausa profunda e voluntária. Afastar-se do barulho é o caminho para recuperar a lucidez. Um retiro, um fim de semana sem celular ou simplesmente mais tempo a sós ajudam a ouvir o que você realmente pensa." },
      { com: 12, texto: "Tudo parece parado, e não adianta forçar. O momento é de espera consciente, não de ação. Use o intervalo para descansar, rever prioridades e enxergar a situação por outro ângulo. A resposta vem quando você solta o controle." },
      { com: 39, texto: "Recolhimento que pode virar apatia. Descansar é bom, mas cuidado para não recusar convites e oportunidades só por cansaço ou tédio. No amor, um dos dois pode estar distante. Pergunte o que falta antes de se fechar de vez." },
    ],
    es: [
      { com: 9, texto: "Pausa profunda y voluntaria. Alejarte del ruido es el camino para recuperar la lucidez. Un retiro, un fin de semana sin celular o simplemente más tiempo a solas te ayudan a escuchar lo que de verdad piensas." },
      { com: 12, texto: "Todo parece detenido y no sirve de nada forzar. Es momento de espera consciente, no de acción. Usa la pausa para descansar, revisar prioridades y ver la situación desde otro ángulo. La respuesta llega cuando sueltas el control." },
      { com: 39, texto: "Recogimiento que puede volverse apatía. Descansar está bien, pero cuida de no rechazar invitaciones y oportunidades solo por cansancio o aburrimiento. En el amor, uno de los dos puede estar distante. Pregunta qué falta antes de cerrarte del todo." },
    ],
  },
  54: {
    pt: [
      { com: 15, texto: "Uma disputa em que vale tudo para ganhar. Manipulação, orgulho ou vingança podem estar no jogo. Pergunte se essa vitória compensa o que custa. No amor, alerta para jogos de poder e discussões que só alimentam o ego." },
      { com: 11, texto: "Um conflito que pede para ser resolvido de forma justa, não na base da esperteza. Se alguém levou vantagem, a balança tende a se ajustar. Busque acordos claros, guarde registros e evite atalhos que possam virar arrependimento." },
      { com: 56, texto: "Desconfie de quem sai da briga sorrindo demais. Há estratégia, segredos ou alguém agindo pelas costas. Proteja suas informações, confira o que foi combinado e não entre em jogos em que você seja a única pessoa honesta." },
    ],
    es: [
      { com: 15, texto: "Una disputa en la que todo vale para ganar. Manipulación, orgullo o venganza pueden estar en juego. Pregúntate si esa victoria compensa lo que cuesta. En el amor, alerta ante juegos de poder y discusiones que solo alimentan el ego." },
      { com: 11, texto: "Un conflicto que pide resolverse de forma justa, no a base de astucia. Si alguien sacó ventaja, la balanza tiende a equilibrarse. Busca acuerdos claros, guarda registros y evita atajos que puedan convertirse en arrepentimiento." },
      { com: 56, texto: "Desconfía de quien sale de la pelea sonriendo demasiado. Hay estrategia, secretos o alguien actuando a tus espaldas. Protege tu información, revisa lo acordado y no entres en juegos donde seas la única persona honesta." },
    ],
  },
  55: {
    pt: [
      { com: 7, texto: "Uma mudança decidida para longe do que fazia mal. Viagem, mudança de casa ou de emprego ganham direção e ritmo. Você já sabe para onde vai. Siga com firmeza e não olhe tanto para trás." },
      { com: 43, texto: "Partir em silêncio, deixando para trás o que já não alimenta. Pode ser uma relação, um lugar ou uma fase da vida. Há tristeza na despedida, mas também alívio. O que vem depois tende a ser mais calmo." },
      { com: 17, texto: "Depois de águas turbulentas, a travessia leva a um lugar de esperança. A fase difícil está ficando para trás e a fé volta aos poucos. Permita-se descansar e sonhar de novo com o que deseja construir." },
    ],
    es: [
      { com: 7, texto: "Un cambio decidido para alejarte de lo que te hacía daño. Un viaje, una mudanza o un cambio de trabajo ganan dirección y ritmo. Ya sabes adónde vas. Sigue con firmeza y no mires tanto hacia atrás." },
      { com: 43, texto: "Partir en silencio, dejando atrás lo que ya no te nutre. Puede ser una relación, un lugar o una etapa de la vida. Hay tristeza en la despedida, pero también alivio. Lo que viene después suele ser más tranquilo." },
      { com: 17, texto: "Después de aguas turbulentas, la travesía lleva a un lugar de esperanza. La etapa difícil va quedando atrás y la fe regresa poco a poco. Permítete descansar y volver a soñar con lo que deseas construir." },
    ],
  },
  56: {
    pt: [
      { com: 18, texto: "Nem tudo é o que parece. Há informações escondidas, meias verdades ou ilusões alimentadas pelo medo. Antes de agir, confirme os fatos. No amor, pode indicar segredos ou uma insegurança que distorce o que está acontecendo." },
      { com: 1, texto: "Inteligência e jogo de cintura, para o bem ou para o mal. Pode ser uma estratégia brilhante ou alguém muito bom em convencer e manipular. Use sua esperteza com ética e desconfie de promessas fáceis demais." },
      { com: 54, texto: "Vitória obtida por caminhos tortos. Alguém leva o que não é seu, ou você sente vontade de ganhar a qualquer custo. Cuidado com mentiras e acordos por baixo do pano: o preço costuma aparecer depois." },
    ],
    es: [
      { com: 18, texto: "No todo es lo que parece. Hay información oculta, medias verdades o ilusiones alimentadas por el miedo. Antes de actuar, confirma los hechos. En el amor, puede indicar secretos o una inseguridad que distorsiona lo que está pasando." },
      { com: 1, texto: "Inteligencia y astucia, para bien o para mal. Puede ser una estrategia brillante o alguien muy hábil para convencer y manipular. Usa tu ingenio con ética y desconfía de las promesas demasiado fáciles." },
      { com: 54, texto: "Victoria obtenida por caminos torcidos. Alguien se lleva lo que no es suyo, o sientes ganas de ganar a cualquier costo. Cuidado con las mentiras y los acuerdos por debajo de la mesa: el precio suele aparecer después." },
    ],
  },
  57: {
    pt: [
      { com: 15, texto: "Uma prisão que parece vir de fora, mas se sustenta por dentro. Dependência, medo ou um padrão repetido mantêm você no mesmo lugar. Reconhecer a amarra é o primeiro passo para se soltar. As correntes estão mais frouxas do que parecem." },
      { com: 12, texto: "Sensação de estar de mãos atadas, sem poder fazer nada. A combinação sugere mudar a forma de olhar em vez de lutar contra a situação. Quando você aceita o limite e muda a perspectiva, uma saída que estava invisível aparece." },
      { com: 58, texto: "Pensamentos que giram e aprisionam. A preocupação cresce à noite e transforma hipóteses em certezas. Fale com alguém de confiança, escreva o que sente e separe o que é fato do que é medo. Se a angústia pesar, procure apoio." },
    ],
    es: [
      { com: 15, texto: "Una prisión que parece venir de afuera, pero se sostiene desde adentro. Una dependencia, el miedo o un patrón repetido te mantienen en el mismo lugar. Reconocer la atadura es el primer paso para soltarte. Las cadenas están más flojas de lo que parecen." },
      { com: 12, texto: "Sensación de tener las manos atadas, sin poder hacer nada. La combinación sugiere cambiar la mirada en lugar de luchar contra la situación. Cuando aceptas el límite y cambias de perspectiva, aparece una salida que estaba invisible." },
      { com: 58, texto: "Pensamientos que dan vueltas y aprisionan. La preocupación crece de noche y convierte suposiciones en certezas. Habla con alguien de confianza, escribe lo que sientes y separa los hechos del miedo. Si la angustia pesa, busca apoyo." },
    ],
  },
  58: {
    pt: [
      { com: 18, texto: "Medos que crescem no escuro. A imaginação aumenta problemas que talvez nem existam, e a noite fica longa. Tente não tomar decisões nessa hora. De dia, com mais clareza, confira o que é real e o que é só receio." },
      { com: 17, texto: "Depois de noites de preocupação, a esperança volta a brilhar. A fase de angústia pode estar perto do fim, e um pouco de calma já é possível. Cuide de si, confie no processo e deixe a luz entrar aos poucos." },
      { com: 52, texto: "Uma mágoa que não sai da cabeça. A ferida emocional continua sendo revivida em pensamentos repetidos. Para aliviar, vale conversar sobre o que aconteceu, chorar se precisar e parar de se culpar por algo que não dependia só de você." },
    ],
    es: [
      { com: 18, texto: "Miedos que crecen en la oscuridad. La imaginación agranda problemas que quizá ni existen, y la noche se hace larga. Intenta no tomar decisiones a esas horas. De día, con más claridad, revisa qué es real y qué es solo temor." },
      { com: 17, texto: "Después de noches de preocupación, la esperanza vuelve a brillar. La etapa de angustia puede estar cerca del final, y ya es posible un poco de calma. Cuídate, confía en el proceso y deja que la luz entre poco a poco." },
      { com: 52, texto: "Un dolor emocional que no sale de la cabeza. La herida se revive una y otra vez en pensamientos repetidos. Para aliviarla, conviene hablar de lo que pasó, llorar si hace falta y dejar de culparte por algo que no dependía solo de ti." },
    ],
  },
  59: {
    pt: [
      { com: 13, texto: "Um fim que não tem volta, e talvez isso seja bom. Uma fase, um projeto ou uma relação chegam ao ponto final. Aceitar o encerramento abre espaço para recomeçar. Não insista em reanimar o que já cumpriu seu ciclo." },
      { com: 19, texto: "O pior já passou e o dia começa a clarear. Depois de uma derrota ou de uma fase exaustiva, surgem sinais de recuperação e alegria. Levante devagar, aproveite o apoio de quem gosta de você e olhe para frente." },
      { com: 58, texto: "A preocupação chega ao ponto máximo e tudo parece perdido. É a hora mais escura, e justamente por isso não é hora de decidir nada drástico. Busque apoio, descanse e lembre que o fundo do poço também é ponto de virada." },
    ],
    es: [
      { com: 13, texto: "Un final sin vuelta atrás, y quizá eso sea bueno. Una etapa, un proyecto o una relación llegan a su punto final. Aceptar el cierre abre espacio para empezar de nuevo. No insistas en revivir lo que ya cumplió su ciclo." },
      { com: 19, texto: "Lo peor ya pasó y el día empieza a aclarar. Después de una derrota o de una etapa agotadora, aparecen señales de recuperación y alegría. Levántate despacio, aprovecha el apoyo de quien te quiere y mira hacia adelante." },
      { com: 58, texto: "La preocupación llega a su punto máximo y todo parece perdido. Es la hora más oscura, y justamente por eso no es momento de decisiones drásticas. Busca apoyo, descansa y recuerda que tocar fondo también es un punto de giro." },
    ],
  },
  60: {
    pt: [
      { com: 2, texto: "Curiosidade e intuição trabalhando juntas. Você percebe detalhes que outras pessoas não notam e sente quando algo não bate. Ótimo para estudar, investigar ou pesquisar. Só guarde para si o que ainda não foi confirmado." },
      { com: 1, texto: "Uma mente jovem e rápida que aprende com facilidade. Bom momento para cursos, novas habilidades e comunicação. Pode indicar notícias ou mensagens importantes. Fale com clareza, mas pense duas vezes antes de responder no impulso." },
      { com: 50, texto: "Uma notícia ou ideia nova chega e pede atenção. Pode ser uma mensagem que esclarece uma dúvida antiga ou o início de um projeto intelectual. Anote, pergunte, busque os detalhes. No amor, uma conversa sincera pode começar algo." },
    ],
    es: [
      { com: 2, texto: "Curiosidad e intuición trabajando juntas. Percibes detalles que otros no notan y sientes cuando algo no encaja. Excelente para estudiar, investigar o averiguar. Solo guarda para ti lo que todavía no está confirmado." },
      { com: 1, texto: "Una mente joven y rápida que aprende con facilidad. Buen momento para cursos, nuevas habilidades y comunicación. Puede anunciar noticias o mensajes importantes. Habla con claridad, pero piénsalo dos veces antes de responder por impulso." },
      { com: 50, texto: "Llega una noticia o una idea nueva que pide atención. Puede ser un mensaje que aclara una duda antigua o el inicio de un proyecto intelectual. Anota, pregunta, busca los detalles. En el amor, una conversación sincera puede iniciar algo." },
    ],
  },
  61: {
    pt: [
      { com: 7, texto: "Velocidade total rumo a um objetivo. A determinação é enorme e as coisas andam rápido. Ótimo para resolver pendências e tomar a frente. Só não atropele as pessoas no caminho nem ignore sinais de que é preciso frear." },
      { com: 16, texto: "Mudanças repentinas e palavras que caem como raio. Uma decisão impulsiva ou uma discussão acalorada pode derrubar o que estava de pé. Se puder, respire antes de falar. Se a mudança já veio, aja com rapidez e foco." },
      { com: 54, texto: "Discussões, competição e vontade de ter razão a qualquer custo. A pressa e a agressividade podem render brigas desnecessárias. Pergunte se vale a pena entrar nessa batalha. No amor, evite mensagens enviadas de cabeça quente." },
    ],
    es: [
      { com: 7, texto: "Velocidad total hacia un objetivo. La determinación es enorme y las cosas avanzan rápido. Excelente para resolver pendientes y tomar la delantera. Solo no atropelles a las personas en el camino ni ignores las señales de que hay que frenar." },
      { com: 16, texto: "Cambios repentinos y palabras que caen como un rayo. Una decisión impulsiva o una discusión acalorada pueden derribar lo que seguía en pie. Si puedes, respira antes de hablar. Si el cambio ya llegó, actúa con rapidez y enfoque." },
      { com: 54, texto: "Discusiones, competencia y ganas de tener la razón a cualquier costo. La prisa y la agresividad pueden traer peleas innecesarias. Pregúntate si vale la pena entrar en esa batalla. En el amor, evita los mensajes enviados con la cabeza caliente." },
    ],
  },
  62: {
    pt: [
      { com: 11, texto: "Discernimento afiado e senso de justiça. Uma pessoa, talvez você, analisa tudo com imparcialidade e não se deixa enganar. Ótimo para negociações, contratos e conversas difíceis. Firmeza não precisa ser frieza." },
      { com: 2, texto: "Inteligência e intuição no mesmo lugar. Você sabe ler pessoas e situações com precisão, sem precisar de muitas palavras. Confie no que percebe. No amor, pede independência e uma relação em que sua voz seja ouvida." },
      { com: 63, texto: "Um casal ou uma parceria movida pela razão. Há respeito intelectual, conversas profundas e decisões tomadas em conjunto. Pode faltar um pouco de calor emocional. No trabalho, indica uma dupla eficiente e exigente." },
    ],
    es: [
      { com: 11, texto: "Discernimiento afilado y sentido de la justicia. Una persona, quizá tú, analiza todo con imparcialidad y no se deja engañar. Excelente para negociaciones, contratos y conversaciones difíciles. La firmeza no tiene por qué ser frialdad." },
      { com: 2, texto: "Inteligencia e intuición en el mismo lugar. Sabes leer a las personas y las situaciones con precisión, sin necesidad de muchas palabras. Confía en lo que percibes. En el amor, pide independencia y una relación en la que tu voz sea escuchada." },
      { com: 63, texto: "Una pareja o una alianza guiada por la razón. Hay respeto intelectual, conversaciones profundas y decisiones tomadas en conjunto. Puede faltar un poco de calidez emocional. En el trabajo, indica un dúo eficiente y exigente." },
    ],
  },
  63: {
    pt: [
      { com: 4, texto: "Autoridade, lógica e comando. Alguém com poder de decisão, como um chefe, um advogado ou uma figura de autoridade, entra em cena. Para você, pede liderança firme, planejamento e regras claras. Evite a rigidez excessiva." },
      { com: 11, texto: "Questões legais, contratos ou decisões formais. A situação pede imparcialidade, documentos em ordem e o conselho de quem entende do assunto. A verdade tende a prevalecer quando os fatos são apresentados com clareza." },
      { com: 77, texto: "Mente estratégica e poder material juntos. Ótima combinação para negócios, investimentos bem pensados e liderança profissional. Pode indicar um sócio ou mentor experiente. Decida com a cabeça e construa com paciência." },
    ],
    es: [
      { com: 4, texto: "Autoridad, lógica y mando. Alguien con poder de decisión, como un jefe, un abogado o una figura de autoridad, entra en escena. Para ti, pide liderazgo firme, planificación y reglas claras. Evita la rigidez excesiva." },
      { com: 11, texto: "Asuntos legales, contratos o decisiones formales. La situación pide imparcialidad, documentos en orden y el consejo de quien entiende del tema. La verdad tiende a prevalecer cuando los hechos se presentan con claridad." },
      { com: 77, texto: "Mente estratégica y poder material juntos. Excelente combinación para negocios, inversiones bien pensadas y liderazgo profesional. Puede indicar un socio o mentor con experiencia. Decide con la cabeza y construye con paciencia." },
    ],
  },
  64: {
    pt: [
      { com: 10, texto: "Uma oportunidade de dinheiro ou trabalho aparece no momento certo. A sorte gira a seu favor, mas pede que você aproveite enquanto dura. Pode ser uma proposta, uma promoção ou um novo começo financeiro. Fique de olho nas portas que se abrem." },
      { com: 3, texto: "Fertilidade em todos os sentidos: projetos que crescem, prosperidade e conforto. Um bom momento para plantar algo que você deseja colher com calma. No amor, segurança e carinho que se traduzem em cuidado concreto." },
      { com: 1, texto: "Talento e recurso no mesmo lugar. Você tem a ideia e os meios para transformá-la em algo rentável. Ótimo para abrir um negócio, lançar um produto ou começar um trabalho por conta própria. Mãos à obra." },
    ],
    es: [
      { com: 10, texto: "Una oportunidad de dinero o trabajo aparece en el momento justo. La suerte gira a tu favor, pero pide que la aproveches mientras dura. Puede ser una propuesta, un ascenso o un nuevo comienzo financiero. Presta atención a las puertas que se abren." },
      { com: 3, texto: "Fertilidad en todos los sentidos: proyectos que crecen, prosperidad y comodidad. Buen momento para sembrar algo que deseas cosechar con calma. En el amor, seguridad y cariño que se traducen en cuidados concretos." },
      { com: 1, texto: "Talento y recursos en el mismo lugar. Tienes la idea y los medios para convertirla en algo rentable. Excelente para abrir un negocio, lanzar un producto o empezar a trabajar por tu cuenta. Manos a la obra." },
    ],
  },
  65: {
    pt: [
      { com: 14, texto: "Equilíbrio entre muitas tarefas, contas e compromissos. A combinação pede moderação e um ritmo possível. Distribua energia e dinheiro com calma, sem exageros. Flexibilidade é a chave para não deixar nenhuma bola cair." },
      { com: 10, texto: "Altos e baixos financeiros e mudanças de cenário. O que entra hoje pode sair amanhã, então adaptação é essencial. Tenha uma reserva, acompanhe os gastos e aproveite os ciclos bons para se preparar para os mais apertados." },
      { com: 71, texto: "Muitos trabalhos ao mesmo tempo, com dedicação e esforço. A combinação fala de freelas, horas extras ou mais de uma fonte de renda. Funciona, desde que você organize prioridades e preserve suas horas de descanso." },
    ],
    es: [
      { com: 14, texto: "Equilibrio entre muchas tareas, cuentas y compromisos. La combinación pide moderación y un ritmo posible. Distribuye tu energía y tu dinero con calma, sin excesos. La flexibilidad es la clave para que ninguna pelota caiga." },
      { com: 10, texto: "Altibajos económicos y cambios de escenario. Lo que entra hoy puede salir mañana, así que adaptarse es esencial. Ten una reserva, sigue de cerca tus gastos y aprovecha los ciclos buenos para prepararte para los más ajustados." },
      { com: 71, texto: "Muchos trabajos al mismo tiempo, con dedicación y esfuerzo. La combinación habla de trabajos extra, horas adicionales o más de una fuente de ingresos. Funciona, siempre que organices prioridades y protejas tus horas de descanso." },
    ],
  },
  66: {
    pt: [
      { com: 5, texto: "Aprendizado com quem sabe, tradição e trabalho em equipe. Bom para cursos, mentoria, certificações ou projetos dentro de instituições. Seguir um método testado ajuda muito agora. No amor, compromisso construído com base em valores comuns." },
      { com: 1, texto: "Habilidade técnica reconhecida. Seu talento é visto e valorizado por outras pessoas, e um projeto ganha forma pelas suas mãos. Excelente para apresentar um portfólio, fechar parcerias ou mostrar do que você é capaz." },
      { com: 71, texto: "Dedicação que vira excelência. O esforço contínuo e o trabalho em equipe levam a um resultado de qualidade. Ótimo para quem está construindo carreira, aprimorando um ofício ou montando algo junto com outras pessoas." },
    ],
    es: [
      { com: 5, texto: "Aprendizaje con quien sabe, tradición y trabajo en equipo. Buena para cursos, mentorías, certificaciones o proyectos dentro de instituciones. Seguir un método probado ayuda mucho ahora. En el amor, un compromiso construido sobre valores compartidos." },
      { com: 1, texto: "Habilidad técnica reconocida. Tu talento es visto y valorado por otras personas, y un proyecto toma forma gracias a tus manos. Excelente para presentar un portafolio, cerrar alianzas o mostrar de lo que eres capaz." },
      { com: 71, texto: "Dedicación que se convierte en excelencia. El esfuerzo constante y el trabajo en equipo llevan a un resultado de calidad. Excelente para quien está construyendo una carrera, perfeccionando un oficio o armando algo junto a otras personas." },
    ],
  },
  67: {
    pt: [
      { com: 15, texto: "Apego excessivo ao dinheiro, às posses ou a uma pessoa. O medo de perder faz você segurar demais e acaba aprisionando. Pergunte o que essa segurança está custando. No amor, ciúme e controle sufocam a relação." },
      { com: 4, texto: "Controle, estrutura e segurança material. Bom para organizar as finanças, criar regras e proteger o que você conquistou. O desafio é não transformar prudência em rigidez nem tratar pessoas como patrimônio." },
      { com: 68, texto: "Medo de escassez que gera ainda mais escassez. Segurar tudo por receio de perder pode afastar oportunidades e pessoas. Reveja o orçamento com realismo, mas lembre que pedir ou aceitar ajuda também faz parte da prosperidade." },
    ],
    es: [
      { com: 15, texto: "Apego excesivo al dinero, a las posesiones o a una persona. El miedo a perder hace que sujetes demasiado y termina aprisionándote. Pregúntate cuánto te está costando esa seguridad. En el amor, los celos y el control asfixian la relación." },
      { com: 4, texto: "Control, estructura y seguridad material. Buen momento para ordenar las finanzas, crear reglas y proteger lo que conquistaste. El reto es no convertir la prudencia en rigidez ni tratar a las personas como patrimonio." },
      { com: 68, texto: "Miedo a la escasez que genera aún más escasez. Retenerlo todo por temor a perder puede alejar oportunidades y personas. Revisa tu presupuesto con realismo, pero recuerda que pedir o aceptar ayuda también forma parte de la prosperidad." },
    ],
  },
  68: {
    pt: [
      { com: 16, texto: "Uma perda material repentina ou um momento de aperto inesperado. Pode ser uma demissão, uma conta surpresa ou uma estrutura que cai. O choque é real, mas é hora de buscar ajuda prática e reorganizar a base com calma." },
      { com: 17, texto: "Esperança em meio à dificuldade. Mesmo em um momento de aperto, há uma luz acesa e motivos para acreditar. A ajuda pode estar mais perto do que parece. Não se feche: peça, aceite e mantenha a fé no recomeço." },
      { com: 69, texto: "Do aperto à ajuda. Uma fase difícil encontra apoio, seja de uma pessoa generosa, de uma instituição ou de uma rede de amigos. Aceitar ajuda não é fraqueza. Quando puder, retribua e mantenha a roda girando." },
    ],
    es: [
      { com: 16, texto: "Una pérdida material repentina o un momento de apuro inesperado. Puede ser un despido, una cuenta sorpresa o una estructura que se cae. El golpe es real, pero es hora de buscar ayuda práctica y reorganizar la base con calma." },
      { com: 17, texto: "Esperanza en medio de la dificultad. Incluso en un momento de apuro, hay una luz encendida y razones para creer. La ayuda puede estar más cerca de lo que parece. No te cierres: pide, acepta y mantén la fe en el nuevo comienzo." },
      { com: 69, texto: "Del apuro a la ayuda. Una etapa difícil encuentra apoyo, ya sea de una persona generosa, de una institución o de una red de amigos. Aceptar ayuda no es debilidad. Cuando puedas, devuelve el gesto y mantén la rueda girando." },
    ],
  },
  69: {
    pt: [
      { com: 11, texto: "Troca justa e equilibrada. O que é dado e recebido está na medida certa. Ótimo para acordos, pagamentos, divisão de bens ou ajuda mútua. Se a balança estiver pesando para um só lado, é hora de conversar." },
      { com: 68, texto: "Quem precisa encontra quem pode ajudar. Pode ser você recebendo apoio em um momento difícil ou estendendo a mão para alguém. A combinação lembra que a generosidade circula e que ninguém precisa enfrentar o aperto por conta própria." },
      { com: 14, texto: "Generosidade com medida. Ajudar é bonito, mas sem se esvaziar. A combinação pede equilíbrio entre dar e guardar, entre apoiar e respeitar seus próprios limites. No amor, uma relação em que os dois cuidam e são cuidados." },
    ],
    es: [
      { com: 11, texto: "Intercambio justo y equilibrado. Lo que se da y se recibe está en la medida correcta. Excelente para acuerdos, pagos, reparto de bienes o ayuda mutua. Si la balanza se inclina hacia un solo lado, es hora de conversar." },
      { com: 68, texto: "Quien necesita encuentra a quien puede ayudar. Puedes ser tú quien recibe apoyo en un momento difícil o quien le tiende la mano a alguien. La combinación recuerda que la generosidad circula y que nadie tiene que atravesar el apuro por su cuenta." },
      { com: 14, texto: "Generosidad con medida. Ayudar es hermoso, pero sin vaciarte. La combinación pide equilibrio entre dar y guardar, entre apoyar y respetar tus propios límites. En el amor, una relación en la que ambos cuidan y son cuidados." },
    ],
  },
  70: {
    pt: [
      { com: 12, texto: "Espera paciente pelo resultado. O que você plantou ainda está crescendo, e não adianta apressar. Use esse tempo para avaliar o que funciona e o que pode ser ajustado. A colheita pede um pouco mais de confiança." },
      { com: 10, texto: "Um ciclo de investimento que começa a dar sinais. Depois de meses de esforço, a situação pode virar a seu favor. Avalie o que já rendeu, corte o que não dá retorno e prepare-se para a próxima fase." },
      { com: 3, texto: "Crescimento lento, mas fértil. O cuidado constante com um projeto, um negócio ou uma relação começa a mostrar frutos. Regue, adube e tenha paciência: a abundância costuma recompensar quem cuida todos os dias." },
    ],
    es: [
      { com: 12, texto: "Espera paciente por el resultado. Lo que sembraste todavía está creciendo y no sirve de nada apurarlo. Usa este tiempo para evaluar qué funciona y qué se puede ajustar. La cosecha pide un poco más de confianza." },
      { com: 10, texto: "Un ciclo de inversión que empieza a dar señales. Después de meses de esfuerzo, la situación puede girar a tu favor. Evalúa lo que ya rindió, recorta lo que no da retorno y prepárate para la siguiente etapa." },
      { com: 3, texto: "Crecimiento lento, pero fértil. El cuidado constante de un proyecto, un negocio o una relación empieza a dar frutos. Riega, abona y ten paciencia: la abundancia suele premiar a quien cuida todos los días." },
    ],
  },
  71: {
    pt: [
      { com: 9, texto: "Trabalho silencioso e profundo. Você se dedica a aperfeiçoar um ofício longe dos holofotes, com foco e disciplina. Ótimo para estudar, especializar-se ou produzir com calma. A maestria nasce dessas horas solitárias." },
      { com: 1, texto: "Habilidade que se transforma em resultado. Você tem talento e vontade de praticar até dominar. Bom momento para aprender uma nova ferramenta, lançar um serviço ou aprimorar o portfólio. A prática diária faz diferença." },
      { com: 66, texto: "Do aprendizado ao reconhecimento. O esforço de aperfeiçoar seu trabalho começa a ser notado por colegas, clientes ou superiores. Continue caprichando nos detalhes, pois a qualidade abre portas e gera novas parcerias." },
    ],
    es: [
      { com: 9, texto: "Trabajo silencioso y profundo. Te dedicas a perfeccionar un oficio lejos de los reflectores, con enfoque y disciplina. Excelente para estudiar, especializarte o producir con calma. La maestría nace de esas horas a solas." },
      { com: 1, texto: "Habilidad que se convierte en resultado. Tienes talento y ganas de practicar hasta dominarlo. Buen momento para aprender una nueva herramienta, lanzar un servicio o mejorar tu portafolio. La práctica diaria marca la diferencia." },
      { com: 66, texto: "Del aprendizaje al reconocimiento. El esfuerzo por perfeccionar tu trabajo empieza a ser notado por colegas, clientes o superiores. Sigue cuidando los detalles, porque la calidad abre puertas y genera nuevas alianzas." },
    ],
  },
  72: {
    pt: [
      { com: 3, texto: "Abundância, conforto e o prazer de aproveitar o que foi conquistado. Uma fase bonita para cuidar de si, da casa e do jardim. No amor, autoestima em alta e relações que somam, sem dependência." },
      { com: 21, texto: "Realização plena e independência conquistada. Um objetivo de longo prazo se completa e você pode desfrutar com tranquilidade. Momento de celebrar, viajar ou simplesmente reconhecer o quanto você caminhou até aqui." },
      { com: 44, texto: "Satisfação material e emocional ao mesmo tempo. Os desejos ganham forma e a vida tem gosto bom. Combinação de prosperidade e contentamento. Aproveite, agradeça e compartilhe com quem esteve ao seu lado no caminho." },
    ],
    es: [
      { com: 3, texto: "Abundancia, comodidad y el placer de disfrutar lo conquistado. Una etapa hermosa para cuidarte, cuidar tu casa y tu jardín. En el amor, autoestima en alto y relaciones que suman, sin dependencia." },
      { com: 21, texto: "Realización plena e independencia conquistada. Un objetivo de largo plazo se completa y puedes disfrutarlo con tranquilidad. Es momento de celebrar, viajar o simplemente reconocer cuánto has caminado hasta aquí." },
      { com: 44, texto: "Satisfacción material y emocional al mismo tiempo. Los deseos toman forma y la vida tiene buen sabor. Combinación de prosperidad y contento. Disfruta, agradece y comparte con quienes estuvieron a tu lado en el camino." },
    ],
  },
  73: {
    pt: [
      { com: 4, texto: "Estrutura sólida e patrimônio duradouro. Bom para imóveis, heranças, empresas familiares e planejamento de longo prazo. A combinação pede organização e responsabilidade para que o que foi construído permaneça para as próximas gerações." },
      { com: 45, texto: "Família feliz e segura em todos os sentidos. Há estabilidade financeira e harmonia afetiva ao mesmo tempo. Pode falar de casamento, casa nova ou reunião familiar. Um retrato de bem-estar construído em conjunto." },
      { com: 5, texto: "Tradição, valores e compromisso formal. Pode indicar casamento, cerimônias familiares ou a continuidade de um legado. A combinação valoriza raízes, costumes da família e decisões que respeitam o que veio antes." },
    ],
    es: [
      { com: 4, texto: "Estructura sólida y patrimonio duradero. Buena para bienes raíces, herencias, empresas familiares y planificación a largo plazo. La combinación pide orden y responsabilidad para que lo construido permanezca para las próximas generaciones." },
      { com: 45, texto: "Una familia feliz y segura en todos los sentidos. Hay estabilidad económica y armonía afectiva al mismo tiempo. Puede hablar de matrimonio, casa nueva o reunión familiar. Un retrato de bienestar construido en conjunto." },
      { com: 5, texto: "Tradición, valores y compromiso formal. Puede indicar matrimonio, ceremonias familiares o la continuidad de un legado. La combinación valora las raíces, las costumbres de la familia y las decisiones que respetan lo que vino antes." },
    ],
  },
  74: {
    pt: [
      { com: 1, texto: "Primeiros passos de um projeto concreto. Você está aprendendo e já tem as ferramentas certas nas mãos. Ótimo para começar um curso, um estágio ou um negócio pequeno. Estude, teste e não tenha medo de errar no início." },
      { com: 64, texto: "Uma oportunidade prática chega com cara de começo. Pode ser uma proposta de emprego, uma bolsa de estudos ou uma chance de ganhar dinheiro com algo que você gosta. Agarre com responsabilidade e foco." },
      { com: 0, texto: "Curiosidade e coragem para começar algo do zero. Você topa aprender sem saber exatamente aonde vai chegar. Bom para mudanças de carreira, viagens de estudo e novos hobbies. Mantenha os pés no chão enquanto explora." },
    ],
    es: [
      { com: 1, texto: "Primeros pasos de un proyecto concreto. Estás aprendiendo y ya tienes las herramientas correctas en las manos. Excelente para empezar un curso, unas prácticas o un negocio pequeño. Estudia, prueba y no tengas miedo de equivocarte al principio." },
      { com: 64, texto: "Una oportunidad práctica llega con aire de comienzo. Puede ser una oferta de empleo, una beca o la posibilidad de ganar dinero con algo que te gusta. Tómala con responsabilidad y enfoque." },
      { com: 0, texto: "Curiosidad y valor para empezar algo desde cero. Te animas a aprender sin saber exactamente adónde vas a llegar. Buena para cambios de carrera, viajes de estudio y nuevos pasatiempos. Mantén los pies en la tierra mientras exploras." },
    ],
  },
  75: {
    pt: [
      { com: 7, texto: "Avanço constante e determinado. Diferente da pressa, aqui o progresso é firme e seguro. Bom para metas financeiras, mudanças planejadas ou projetos de longo prazo. Mantenha o ritmo e não abandone o plano na metade." },
      { com: 70, texto: "Paciência e persistência dobradas. O resultado demora, mas o trabalho consistente está construindo algo real. Evite trocar de estratégia a cada semana. Acompanhe os números, ajuste o necessário e siga em frente." },
      { com: 4, texto: "Responsabilidade, método e confiabilidade. Uma pessoa séria e que cumpre o que promete, talvez você, assume o controle. Bom para cargos de confiança, gestão e planejamento. No amor, estabilidade e compromisso sem grandes surpresas." },
    ],
    es: [
      { com: 7, texto: "Avance constante y decidido. A diferencia de la prisa, aquí el progreso es firme y seguro. Bueno para metas financieras, mudanzas planificadas o proyectos de largo plazo. Mantén el ritmo y no abandones el plan a mitad de camino." },
      { com: 70, texto: "Paciencia y persistencia por partida doble. El resultado tarda, pero el trabajo constante está construyendo algo real. Evita cambiar de estrategia cada semana. Sigue los números, ajusta lo necesario y continúa adelante." },
      { com: 4, texto: "Responsabilidad, método y confiabilidad. Una persona seria y que cumple lo que promete, quizá tú, asume el control. Bueno para cargos de confianza, gestión y planificación. En el amor, estabilidad y compromiso sin grandes sorpresas." },
    ],
  },
  76: {
    pt: [
      { com: 3, texto: "Cuidado, abundância e generosidade em dobro. A combinação fala de alguém que nutre a casa, a família e os projetos com afeto e senso prático. No amor, acolhimento, conforto e uma relação que faz crescer." },
      { com: 77, texto: "Um casal ou uma parceria próspera e estável. Há confiança, segurança financeira e objetivos comuns. Bom para casar, comprar uma casa ou abrir um negócio a dois. Dividir responsabilidades fortalece a união." },
      { com: 72, texto: "Independência financeira com os pés no chão. Você cuida bem do que tem e sabe aproveitar sem desperdiçar. Momento de conforto, autonomia e prazer nas coisas simples. Invista em si e na sua casa." },
    ],
    es: [
      { com: 3, texto: "Cuidado, abundancia y generosidad por partida doble. La combinación habla de alguien que nutre la casa, la familia y los proyectos con afecto y sentido práctico. En el amor, acogida, comodidad y una relación que hace crecer." },
      { com: 77, texto: "Una pareja o una alianza próspera y estable. Hay confianza, seguridad económica y objetivos en común. Buena para casarse, comprar una casa o abrir un negocio de a dos. Compartir responsabilidades fortalece la unión." },
      { com: 72, texto: "Independencia económica con los pies en la tierra. Cuidas bien lo que tienes y sabes disfrutar sin desperdiciar. Momento de comodidad, autonomía y placer en las cosas simples. Invierte en ti y en tu hogar." },
    ],
  },
  77: {
    pt: [
      { com: 4, texto: "Poder, estabilidade e domínio material. Uma liderança sólida, capaz de construir e proteger patrimônio. Ótimo para negócios, cargos de chefia e decisões de longo prazo. Use a autoridade com generosidade, não só com controle." },
      { com: 76, texto: "Prosperidade construída em parceria. Duas pessoas maduras, práticas e leais unem forças em casa ou nos negócios. Há conforto, segurança e responsabilidade compartilhada. No amor, uma relação estável que olha para o futuro." },
      { com: 73, texto: "Riqueza que dura e se transmite. O sucesso pessoal se transforma em legado para a família ou para a comunidade. Bom para planejar heranças, investir em imóveis e consolidar o que levou anos para ser construído." },
    ],
    es: [
      { com: 4, texto: "Poder, estabilidad y dominio material. Un liderazgo sólido, capaz de construir y proteger un patrimonio. Excelente para negocios, puestos de mando y decisiones de largo plazo. Usa la autoridad con generosidad, no solo con control." },
      { com: 76, texto: "Prosperidad construida en pareja. Dos personas maduras, prácticas y leales unen fuerzas en casa o en los negocios. Hay comodidad, seguridad y responsabilidad compartida. En el amor, una relación estable que mira hacia el futuro." },
      { com: 73, texto: "Riqueza que perdura y se transmite. El éxito personal se transforma en legado para la familia o la comunidad. Bueno para planificar herencias, invertir en bienes raíces y consolidar lo que llevó años construir." },
    ],
  },
};
