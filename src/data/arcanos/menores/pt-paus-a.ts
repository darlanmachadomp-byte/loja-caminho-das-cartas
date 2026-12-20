import type { ArcanoReflexao, ArcanoTexto } from "../types";

// Textos originais em português (Brasil). Naipe de Paus, Ás ao Sete (cartas 22 a 28).
export const TEXTOS_PT_PAUS_A: Record<number, ArcanoTexto> = {
  22: {
    palavrasChave: ["Inspiração", "Novo projeto", "Energia criativa", "Iniciativa", "Potencial", "Entusiasmo"],
    palavrasInvertida: ["Falta de motivação", "Atrasos", "Ideia sem rumo", "Energia bloqueada"],
    resumo:
      "Ás de Paus é a faísca de um começo: uma ideia cheia de energia, vontade de criar e coragem para tirar um projeto do papel.",
    cena:
      "Uma mão surge de uma nuvem cinzenta no lado direito da carta e segura com firmeza um bastão de madeira viva, de onde brotam folhas verdes. Algumas folhas se soltam e caem no ar, como faíscas. Lá embaixo, uma paisagem tranquila se abre: um rio sinuoso, árvores, colinas verdes e um castelo no alto de um morro distante. A mão que vem do céu indica um presente, uma oportunidade oferecida. O bastão que floresce mostra que a ideia está viva e pronta para crescer, e o castelo ao longe é o objetivo que ela pode alcançar.",
    significado: [
      "Todo Ás é a semente pura do seu naipe, e o naipe de Paus é o do fogo: vontade, criatividade, ação. Por isso o Ás de Paus é um dos começos mais animados do tarô. Ele aparece quando uma ideia acende, quando surge um convite ou quando você sente aquele impulso de criar algo que ainda não existe. É energia nova chegando, e ela quer movimento.",
      "A carta não promete o projeto pronto, e sim o potencial para ele. Como toda faísca, essa empolgação precisa de lenha para virar fogueira: tempo, foco e um primeiro gesto concreto. Se a sua energia andava baixa, o Ás traz de volta o entusiasmo. Aproveite enquanto a chama está alta e dê forma ao que está pedindo para nascer.",
    ],
    invertida:
      "Invertido, o Ás de Paus mostra uma faísca que não pega. A ideia existe, mas falta energia para começar, ou o começo é adiado tantas vezes que a vontade esfria. Também pode indicar entusiasmo espalhado demais: muitos planos ao mesmo tempo e nenhum saindo do lugar. Às vezes é só cansaço, e a chama precisa de descanso antes de voltar. A carta pede que você descubra o que está abafando o seu fogo e escolha uma única ideia para reacender.",
    amor:
      "No amor, o Ás de Paus traz paixão e frio na barriga. Para quem está só, pode anunciar uma atração forte e repentina, daquelas que despertam a vontade de se arriscar. Em uma relação, sopra novo ânimo: desejo renovado, planos a dois, vontade de fazer coisas diferentes juntos. Vale lembrar que fogo novo queima rápido. Para que essa chama dure, ela precisa de cuidado diário, não só de grandes momentos.",
    trabalho:
      "No trabalho, esta é uma das melhores cartas para começar: um projeto próprio, uma proposta, um curso, uma ideia de negócio que finalmente ganha forma. Ela favorece quem cria, empreende e toma a iniciativa. No dinheiro, mostra oportunidades nascendo, mas ainda em estado de semente. O retorno vem com o trabalho, não da noite para o dia. Anote a ideia, faça um primeiro teste e veja como o mercado responde.",
    bemEstar:
      "No bem-estar, o Ás de Paus devolve vitalidade e vontade de viver. É um bom momento para canalizar essa energia em algo que dê prazer, como dançar, criar com as mãos ou começar uma prática nova. Só cuide para não gastar todo o seu fogo de uma vez.",
    conselho:
      "Diga sim à ideia que acendeu em você. Não espere o momento perfeito: dê um primeiro passo concreto enquanto a vontade está quente e alimente essa chama com um pouco de ação todos os dias.",
    simOuNao: {
      resposta: "sim",
      texto:
        "O Ás de Paus responde sim com entusiasmo, sobretudo para começar projetos e seguir uma inspiração. É um sim que pede ação logo.",
    },
  },
  23: {
    palavrasChave: ["Planejamento", "Decisão", "Visão de futuro", "Ambição", "Escolha de caminho"],
    palavrasInvertida: ["Medo do desconhecido", "Indecisão", "Planos que não saem do papel", "Zona de conforto"],
    resumo:
      "Dois de Paus é o momento de olhar o horizonte e decidir: você já tem uma base, agora precisa escolher para onde levar a sua energia.",
    cena:
      "Um homem de manto vermelho e chapéu escuro está no alto das muralhas de um castelo. Na mão direita segura um pequeno globo terrestre; na esquerda, um bastão. Outro bastão está preso à parede ao seu lado. Ele olha para longe, sobre o mar, os campos e as montanhas. Na muralha aparece uma cruz de rosas vermelhas e lírios brancos, símbolo do desejo unido à pureza de intenção. O globo mostra que o mundo está em suas mãos, e o bastão fixo é o que ele já conquistou e precisa decidir se deixa para trás.",
    significado: [
      "O número dois fala de escolha e de dualidade, e no naipe do fogo isso vira uma pergunta prática: o que fazer com a energia que nasceu no Ás? A carta mostra alguém que já tem segurança, um castelo, um lugar, mas sente que o mundo é maior do que aquelas muralhas. É a fase de planejar, imaginar caminhos e pesar possibilidades.",
      "O Dois de Paus aparece quando você está entre ficar no conhecido e partir para algo mais amplo. Não é hora de agir no impulso, nem de ficar parado olhando o horizonte para sempre. É hora de traçar um plano. A carta lembra que visão sem decisão vira apenas sonho, e que o próximo passo depende da sua escolha.",
    ],
    invertida:
      "Invertido, o Dois de Paus mostra alguém que planeja, planeja e não sai do lugar. O medo do desconhecido fala mais alto, e a segurança das muralhas vira prisão. Também pode indicar uma escolha feita sem pensar, ou planos tão vagos que nunca viram ação. Às vezes a pessoa até sabe para onde quer ir, mas espera garantias que não existem. A carta pede coragem para decidir, mesmo sem ter certeza de tudo, e para aceitar que todo caminho tem algum risco.",
    amor:
      "No amor, o Dois de Paus fala de escolhas e de futuro. Em uma relação, pode mostrar o momento de conversar sobre planos: morar junto, mudar de cidade, dar um próximo passo. Para quem está só, indica a dúvida entre seguir como está ou abrir espaço para alguém. Também pode surgir o dilema entre duas pessoas ou entre o amor e outro objetivo. O conselho é olhar com honestidade para o que você quer construir.",
    trabalho:
      "No trabalho, a carta favorece o planejamento de longo prazo: expandir um negócio, buscar clientes em outros lugares, pensar em uma mudança de carreira ou estudar fora. Você tem recursos e experiência, mas precisa decidir como usá-los. No dinheiro, pede estratégia antes de gastar ou investir. Faça as contas, compare opções e defina um objetivo claro. A ambição está certa; o que falta é o mapa.",
    bemEstar:
      "No bem-estar, o Dois de Paus pede atenção à inquietação que surge quando você sente que a vida ficou pequena. Em vez de se cobrar, transforme essa sensação em plano. Escrever objetivos, caminhar pensando no futuro e conversar com alguém de confiança ajudam a acalmar a mente.",
    conselho:
      "Olhe para o horizonte e decida para onde quer ir. Faça um plano simples, com um primeiro passo e um prazo, e não deixe que o conforto de agora tome a decisão no seu lugar.",
    simOuNao: {
      resposta: "talvez",
      texto:
        "O Dois de Paus responde talvez: o resultado depende de uma decisão que ainda é sua. Com planejamento e coragem para escolher, a resposta tende a virar sim.",
    },
  },
  24: {
    palavrasChave: ["Expansão", "Progresso", "Visão ampla", "Primeiros resultados", "Oportunidades", "Confiança"],
    palavrasInvertida: ["Atrasos", "Frustração", "Falta de visão", "Obstáculos no caminho"],
    resumo:
      "Três de Paus mostra seus planos ganhando o mundo: os primeiros resultados chegam e o horizonte se abre para crescer ainda mais.",
    cena:
      "Um homem visto de costas está no alto de um penhasco, com três bastões fincados no chão ao seu redor. Ele segura um deles e observa o mar dourado lá embaixo, onde alguns navios navegam. Veste um manto vermelho e verde, e o céu inteiro tem um tom amarelo, cor do fogo e da consciência. Os navios são os planos que ele já colocou em movimento e que agora seguem viagem. Ele não está mais decidindo, como no Dois: está esperando e acompanhando o que plantou.",
    significado: [
      "O número três é o da expansão: depois da escolha do Dois, algo nasce e começa a crescer. No naipe de Paus, isso significa ver a sua energia ganhar alcance. A carta aparece quando um projeto sai do papel e dá os primeiros sinais de resultado, quando você amplia contatos ou quando percebe que pode chegar mais longe do que imaginava.",
      "O Três de Paus também fala de paciência ativa. Os navios estão no mar, e você não controla o vento, mas pode ficar de olho e se preparar para receber o que vem. É uma carta de visão ampla, de quem pensa grande e enxerga oportunidades onde outros veem distância. O momento pede confiança no que você já colocou em movimento.",
    ],
    invertida:
      "Invertido, o Três de Paus mostra navios que demoram a chegar. Os planos estão em andamento, mas surgem atrasos, imprevistos ou resultados menores do que o esperado. A frustração pode levar a desistir cedo demais. Também pode indicar falta de visão: pensar pequeno, não enxergar além do problema imediato ou não ter planejado o suficiente. A carta pede que você revise o percurso, ajuste o que for preciso e não confunda demora com fracasso.",
    amor:
      "No amor, o Três de Paus fala de uma relação que cresce e olha para a frente. Casais podem fazer planos maiores, como viagens, mudanças ou projetos em comum. Relacionamentos à distância também ficam favorecidos. Para quem está só, a carta convida a ampliar o círculo e conhecer pessoas de lugares diferentes. Às vezes, o amor está esperando você sair do seu porto de sempre.",
    trabalho:
      "No trabalho, esta é uma carta de crescimento: o projeto avança, os primeiros clientes aparecem, surgem parcerias ou oportunidades em outras cidades e até em outros países. Exportar, vender pela internet e ampliar a área de atuação ganham força. No dinheiro, mostra o retorno começando a chegar como fruto de um esforço anterior. Continue investindo no que deu certo e mantenha os olhos abertos para novas rotas.",
    bemEstar:
      "No bem-estar, o Três de Paus convida a respirar com calma enquanto espera os resultados. Ansiedade não faz o navio chegar mais rápido. Celebre os pequenos avanços, olhe para longe de vez em quando, literalmente, e lembre-se de que você já fez a sua parte.",
    conselho:
      "Confie no que você já colocou em movimento e pense maior. Acompanhe os seus projetos com atenção, prepare-se para as oportunidades que vierem e não desista só porque o resultado ainda está a caminho.",
    simOuNao: {
      resposta: "sim",
      texto:
        "O Três de Paus responde sim, principalmente para expansão, viagens e projetos em andamento. Pode levar algum tempo, mas o movimento é favorável.",
    },
  },
  25: {
    palavrasChave: ["Celebração", "Lar", "Harmonia", "Conquista", "Comunidade", "Estabilidade"],
    palavrasInvertida: ["Conflitos em casa", "Instabilidade", "Falta de apoio", "Celebração adiada"],
    resumo:
      "Quatro de Paus é festa e chegada: uma conquista que merece ser celebrada, um lar acolhedor e a alegria de dividir isso com quem você ama.",
    cena:
      "Quatro bastões estão fincados no chão e sustentam uma guirlanda de flores, frutas e fitas, formando uma espécie de portal festivo. Logo atrás, duas mulheres erguem buquês acima da cabeça, como quem comemora. Mais ao fundo, outras pessoas se reúnem perto de um castelo e de uma ponte. O céu amarelo dá à cena um clima de alegria e calor. Os quatro bastões são a estrutura firme que foi construída, a guirlanda é a recompensa e o castelo representa o lar e a segurança. Tudo convida a entrar e festejar.",
    significado: [
      "O número quatro traz estabilidade, como a mesa que fica de pé sobre quatro pernas. No naipe de Paus, essa estabilidade vem cheia de calor: é a energia do fogo encontrando um lugar para morar. A carta aparece quando uma etapa importante se completa e é hora de comemorar. Pode ser uma mudança de casa, um casamento, uma formatura ou um projeto que finalmente se firmou.",
      "O Quatro de Paus também fala de pertencimento. Ele mostra a alegria que se multiplica quando é dividida, o valor da família, dos amigos e da comunidade. É uma pausa merecida no meio da caminhada, um momento para reconhecer o quanto você já construiu antes de seguir em frente. Não é o fim da jornada, mas é um ótimo lugar para respirar.",
    ],
    invertida:
      "Invertido, o Quatro de Paus mostra que a festa não está completa. Pode haver tensões em casa, desencontros na família ou a sensação de não pertencer ao lugar onde se está. Também pode indicar uma conquista que você não se permite comemorar, como se nada fosse suficiente. Em alguns casos, fala de uma celebração adiada ou de planos de mudança que travaram. A carta pede que você cuide das bases e encontre motivos sinceros para agradecer.",
    amor:
      "No amor, o Quatro de Paus é uma das cartas mais felizes. Pode anunciar noivado, casamento, morar junto ou simplesmente uma fase de muita harmonia a dois. Para quem está só, mostra encontros em festas e reuniões entre amigos, e a chance de conhecer alguém num clima leve. Em todos os casos, a carta valoriza o amor que se sente como casa, com segurança e alegria.",
    trabalho:
      "No trabalho, a carta indica uma meta alcançada e um ambiente de cooperação. É hora de reconhecer o esforço da equipe, celebrar o fim de um projeto ou comemorar uma promoção. Também favorece negócios ligados a casa, eventos e hospitalidade. No dinheiro, mostra uma fase estável, com segurança suficiente para aproveitar um pouco sem culpa. Guarde uma parte, mas não se esqueça de festejar.",
    bemEstar:
      "No bem-estar, o Quatro de Paus lembra que alegria também é cuidado. Reunir pessoas queridas, deixar a casa mais acolhedora e comemorar pequenas vitórias fazem bem ao coração. Permita-se descansar sobre o que você já conquistou, sem pensar logo na próxima tarefa.",
    conselho:
      "Pare e comemore. Reconheça o caminho que você percorreu, chame as pessoas que estiveram ao seu lado e transforme a sua casa, ou o seu momento, em um lugar de alegria e acolhimento.",
    simOuNao: {
      resposta: "sim",
      texto:
        "O Quatro de Paus responde sim com alegria, especialmente para perguntas sobre casa, família, relacionamento e conquistas. É um sim que pede comemoração.",
    },
  },
  26: {
    palavrasChave: ["Conflito", "Competição", "Divergência", "Disputa de ideias", "Desafio"],
    palavrasInvertida: ["Evitar conflitos", "Tensão escondida", "Acordo", "Fim de uma briga"],
    resumo:
      "Cinco de Paus fala de disputa e choque de vontades: muitas ideias ao mesmo tempo e o desafio de transformar o conflito em crescimento.",
    cena:
      "Cinco rapazes, cada um com roupas de cores diferentes, erguem bastões e parecem brigar. Mas, olhando bem, ninguém está ferido, e a cena lembra mais um treino, um jogo ou uma discussão acalorada do que uma batalha. Eles estão num terreno aberto, sob um céu azul. Cada bastão aponta para um lado, e é justamente isso que a carta mostra: muitas vontades sem direção comum. As roupas diferentes falam de pontos de vista distintos, todos cheios de energia, nenhum disposto a ceder.",
    significado: [
      "O número cinco é o da instabilidade, o momento em que o equilíbrio do quatro é sacudido. No naipe de Paus, isso vira um choque de energias: opiniões, egos e ambições batendo de frente. A carta aparece em fases de competição, de discussões no trabalho ou em casa, ou quando muitas pessoas querem coisas diferentes ao mesmo tempo.",
      "Apesar do clima tenso, o Cinco de Paus não é uma carta de destruição. Ele mostra um conflito que pode ensinar muito. A disputa obriga cada um a defender o que pensa, testa a sua força e revela o que realmente importa. Também pode apontar para uma confusão interna, com desejos puxando para lados opostos. O desafio é encontrar uma direção, ouvir e escolher onde vale a pena lutar.",
    ],
    invertida:
      "Invertido, o Cinco de Paus pode mostrar duas situações. Na primeira, o conflito está terminando: as partes começam a se entender e a energia volta a ter uma direção comum. Na segunda, a briga está apenas escondida: as pessoas evitam o assunto, engolem o que sentem e a tensão cresce por baixo. A carta pede que você observe qual das duas está acontecendo e tenha coragem de conversar com honestidade, sem precisar vencer.",
    amor:
      "No amor, o Cinco de Paus indica atritos: discussões por pequenas coisas, disputas de poder ou dificuldade de chegar a um acordo. Nem toda briga é sinal de fim; às vezes ela mostra que os dois ainda se importam. Para quem está só, pode falar de competição por alguém ou de confusão sobre o que se quer. O segredo é trocar a vontade de ganhar pela vontade de entender.",
    trabalho:
      "No trabalho, a carta mostra um ambiente competitivo: concorrência forte, colegas disputando espaço, reuniões em que todos falam e ninguém escuta. Pode ser estimulante se a disputa trouxer ideias melhores, e desgastante se virar briga de ego. No dinheiro, pede cuidado com decisões tomadas no calor de uma discussão. Organize as prioridades, defenda a sua posição com clareza e procure pontos em comum.",
    bemEstar:
      "No bem-estar, o Cinco de Paus pede atenção à energia que vai embora em discussões e tensões. Gastar esse fogo com movimento, como esporte, dança ou uma caminhada rápida, ajuda a aliviar a cabeça. Também vale escolher as batalhas: nem tudo precisa da sua resposta.",
    conselho:
      "Antes de entrar na próxima disputa, pergunte se ela vale a sua energia. Ouça os outros lados, diga o que pensa com clareza e procure um objetivo que una as pessoas em vez de separá-las.",
    simOuNao: {
      resposta: "nao",
      texto:
        "O Cinco de Paus tende a responder não, ou pelo menos não agora. Há conflitos e opiniões demais em jogo, e é melhor resolver isso antes de seguir.",
    },
  },
  27: {
    palavrasChave: ["Vitória", "Reconhecimento", "Sucesso", "Autoconfiança", "Liderança"],
    palavrasInvertida: ["Falta de reconhecimento", "Insegurança", "Orgulho excessivo", "Queda após o sucesso"],
    resumo:
      "Seis de Paus é a carta da vitória e do reconhecimento: o esforço aparece, as pessoas notam e você volta para casa de cabeça erguida.",
    cena:
      "Um homem com uma coroa de louros na cabeça cavalga um cavalo branco coberto por um manto verde. Ele segura um bastão enfeitado com outra coroa de louros, e ao seu redor várias pessoas a pé erguem seus próprios bastões, acompanhando o desfile. O céu é azul e limpo. Os louros são o símbolo antigo da vitória, o cavalo branco fala de força e pureza de propósito, e a multidão mostra que a conquista foi vista e celebrada. Ele não venceu sozinho: tem gente ao seu lado.",
    significado: [
      "O número seis traz harmonia depois da turbulência do cinco. No naipe de Paus, isso aparece como vitória: a disputa acabou e alguém saiu na frente. A carta surge quando o seu esforço finalmente é reconhecido, seja uma promoção, um elogio público, um projeto aprovado ou simplesmente a sensação boa de ter superado um desafio difícil.",
      "O Seis de Paus também fala de autoconfiança. É a fase em que você acredita mais em si e os outros percebem isso. Esse brilho inspira quem está por perto e pode colocar você numa posição de liderança. A carta lembra, porém, que o reconhecimento é bom quando nasce do trabalho feito, e que vale a pena agradecer a quem caminhou junto até aqui.",
    ],
    invertida:
      "Invertido, o Seis de Paus mostra um sucesso que não vem ou que ninguém vê. Você se esforça, entrega, e parece que nada é notado. Isso pode gerar insegurança e a sensação de que nada é suficiente. Em outro sentido, a carta pode falar de orgulho em excesso, de quem depende demais dos aplausos ou se deslumbra com uma vitória e esquece de continuar. O convite é reconhecer o próprio valor sem depender só do olhar dos outros.",
    amor:
      "No amor, o Seis de Paus traz confiança e orgulho da relação. Casais vivem uma fase boa, com conquistas a dois e vontade de mostrar ao mundo o que construíram. Para quem está só, a carta indica um momento de autoestima alta, e isso atrai olhares. Pode também mostrar que alguém admira você mais do que você imagina. Deixe esse brilho aparecer, sem precisar provar nada.",
    trabalho:
      "No trabalho, esta é uma excelente carta: reconhecimento, promoção, metas batidas, um projeto que se destaca ou uma vitória diante da concorrência. Seu nome ganha força e as pessoas passam a confiar no seu trabalho. No dinheiro, indica bons resultados e uma recompensa pelo esforço. Aproveite o momento para negociar, mostrar o que você faz e consolidar a sua posição.",
    bemEstar:
      "No bem-estar, o Seis de Paus convida a se alegrar com as próprias conquistas sem culpa. Receber um elogio com um simples obrigado já é um exercício de autoestima. Cuide também de não colocar o seu valor inteiro nas mãos da aprovação alheia.",
    conselho:
      "Assuma as suas vitórias com orgulho e gratidão. Mostre o que você fez, aceite o reconhecimento de coração aberto e use essa confiança para inspirar e levantar quem está ao seu lado.",
    simOuNao: {
      resposta: "sim",
      texto:
        "O Seis de Paus responde sim, com sabor de vitória. É um sinal favorável para provas, entrevistas, competições e projetos que buscam aprovação.",
    },
  },
  28: {
    palavrasChave: ["Defesa", "Coragem", "Perseverança", "Posicionamento", "Desafio", "Firmeza"],
    palavrasInvertida: ["Cansaço de lutar", "Insegurança", "Desistência", "Sobrecarga"],
    resumo:
      "Sete de Paus fala de defender o que é seu: manter a posição com coragem, mesmo quando muita gente parece estar contra você.",
    cena:
      "Um jovem de túnica verde está no alto de uma colina e segura um bastão com as duas mãos, em posição de defesa. Abaixo dele, seis bastões se erguem na sua direção, mas não vemos quem os segura. Repare nos pés: ele usa um calçado diferente em cada um, sinal de que foi pego de surpresa e se levantou às pressas. O terreno alto mostra que ele tem vantagem, e os seis bastões representam as pressões, as críticas e os desafios que chegam de todos os lados.",
    significado: [
      "O número sete fala de avaliação e de prova: depois da vitória do seis, chega o momento de sustentar o que foi conquistado. No naipe de Paus, isso significa defender as suas ideias, o seu espaço e as suas escolhas. A carta aparece quando você precisa se posicionar diante de críticas, concorrência ou pessoas que questionam o seu caminho.",
      "O Sete de Paus é uma carta de coragem. Ela mostra que você está em terreno alto: tem experiência, argumentos e motivos para acreditar no que faz. A luta pode ser cansativa, mas não está perdida. O importante é saber o que vale a pena defender e não se deixar intimidar. Quem acredita no próprio caminho encontra força mesmo sob pressão.",
    ],
    invertida:
      "Invertido, o Sete de Paus mostra o cansaço de quem luta há muito tempo. As pressões parecem grandes demais, a dúvida cresce e surge a vontade de largar tudo ou de ceder só para ter paz. Também pode indicar defesa exagerada: ver ataques onde não há, brigar por tudo e não conseguir ouvir. A carta pede que você escolha as batalhas, peça ajuda quando precisar e lembre por que começou a defender aquilo.",
    amor:
      "No amor, o Sete de Paus pode mostrar a necessidade de proteger a relação de interferências, como opiniões da família, ciúmes ou concorrência. Também fala de defender os próprios limites dentro do relacionamento. Para quem está só, indica firmeza no que você quer e a decisão de não aceitar menos do que merece. Só cuide para que a proteção não vire muralha e afaste quem chega com boas intenções.",
    trabalho:
      "No trabalho, a carta mostra um cenário de competição ou de pressão: colegas que questionam suas ideias, concorrentes chegando, prazos que exigem resistência. Você tem condições de manter a sua posição, desde que confie na sua experiência e se prepare bem. No dinheiro, pede firmeza para proteger o que você construiu, sem ceder a propostas que não fazem sentido. Persistência é a palavra.",
    bemEstar:
      "No bem-estar, o Sete de Paus pede atenção ao desgaste de viver na defensiva. Estar sempre em alerta cansa. Reserve momentos em que você possa baixar a guarda, com pessoas e lugares seguros, e lembre que pedir apoio também é um ato de força.",
    conselho:
      "Fique firme no que você acredita. Escolha com cuidado as batalhas que valem a sua energia, prepare os seus argumentos e não abandone o seu lugar só porque alguém tentou empurrar você.",
    simOuNao: {
      resposta: "sim",
      texto:
        "O Sete de Paus responde sim, mas é um sim que exige esforço. Se você mantiver a posição e não desistir diante das dificuldades, o resultado tende a ser favorável.",
    },
  },
};

// Mensagem de aconselhamento e perguntas de autoconhecimento (português do Brasil). Cartas 22 a 28.
export const REFLEXOES_PT_PAUS_A: Record<number, ArcanoReflexao> = {
  22: {
    mensagem:
      "Existe uma ideia que volta para você nos momentos mais inesperados: no banho, no ônibus, antes de dormir. Ela não aparece por acaso. É o seu fogo pedindo passagem. Muita gente espera se sentir pronta para começar, mas essa sensação costuma chegar depois do primeiro gesto, e não antes. Você não precisa saber como a história termina para escrever a primeira linha. Pegue essa faísca enquanto ela ainda está quente. Hoje, reserve quinze minutos, escreva a ideia numa folha e anote o primeiro passo possível para ela.",
    perguntas: [
      "Que ideia tem voltado à sua cabeça com insistência nas últimas semanas?",
      "O que acende a sua energia, mesmo nos dias mais comuns?",
      "Que desculpa você costuma usar para adiar os seus começos?",
    ],
  },
  23: {
    mensagem:
      "Do alto de onde você está, dá para ver mais longe do que parece. Você construiu uma base, aprendeu muita coisa, ganhou alguma segurança. E justamente por isso sente aquela inquietação de quem sabe que pode ir além. Não é ingratidão com o que já tem. É crescimento pedindo espaço. Sonhar com o horizonte é bonito, mas o horizonte não chega até você sozinho: ele espera uma escolha. Hoje, escreva duas possibilidades que estão na sua cabeça, anote uma vantagem e um medo de cada uma e marque a que faz o seu peito vibrar mais.",
    perguntas: [
      "O que você já conquistou e talvez esteja usando como desculpa para não ir além?",
      "Se pudesse escolher qualquer direção para os próximos dois anos, qual seria?",
      "Que garantia você está esperando antes de decidir, e ela realmente existe?",
    ],
  },
  24: {
    mensagem:
      "Você já fez mais do que costuma reconhecer. Lembra de quando aquele plano era só uma ideia solta? Agora ele está no mar, navegando, mesmo que ainda não tenha chegado ao porto. Essa fase do meio pede um tipo especial de coragem: confiar sem ver o fim. É tentador puxar os barcos de volta ao primeiro vento contrário, mas crescer também é sustentar a espera. Olhe para longe e perceba o quanto o seu mundo já se ampliou. Hoje, faça uma lista de tudo o que você colocou em movimento neste ano e leia em voz alta.",
    perguntas: [
      "Que projeto seu já está em andamento e merece mais confiança da sua parte?",
      "Em que área você tem pensado pequeno, e o que mudaria se pensasse grande?",
      "Como você costuma lidar com a espera entre o esforço e o resultado?",
    ],
  },
  25: {
    mensagem:
      "Quantas vitórias você já deixou passar sem um brinde sequer? A gente se acostuma a pular direto para o próximo objetivo, como se parar fosse perda de tempo. Só que celebrar não é vaidade: é a forma de o coração registrar que o esforço valeu a pena. Sem esse registro, tudo vira obrigação, e o fogo vai se apagando. Olhe para trás e veja o que você ergueu, tijolo por tijolo, e quem segurou a escada com você. Hoje, escolha uma conquista recente, por menor que pareça, e comemore com alguém que você ama.",
    perguntas: [
      "Que conquista sua merecia uma comemoração que nunca aconteceu?",
      "Com quem você se sente realmente em casa, e quando foi a última vez que disse isso a essa pessoa?",
      "O que faz um lugar parecer um lar para você?",
    ],
  },
  26: {
    mensagem:
      "Nem toda discussão é sinal de que algo deu errado. Algumas são o atrito necessário para que uma ideia melhor apareça. O problema começa quando o objetivo deixa de ser resolver e passa a ser vencer. Repare em como o seu corpo fica numa briga: ombros duros, respiração curta, a resposta pronta antes de o outro terminar de falar. Esse é o fogo queimando para o lado errado. Você pode defender o que acredita e, ao mesmo tempo, ouvir de verdade. Na próxima conversa difícil, faça uma pergunta sincera ao outro antes de dar a sua opinião.",
    perguntas: [
      "Em que disputa você está gastando uma energia que poderia ir para outra coisa?",
      "Quando você discute, costuma querer entender ou querer ganhar?",
      "Que conflito interno anda puxando você para dois lados ao mesmo tempo?",
    ],
  },
  27: {
    mensagem:
      "Quando foi a última vez que você aceitou um elogio sem diminuir o que fez? Muita gente responde a um parabéns com um \"foi sorte\" ou um \"não foi nada\", como se brilhar fosse perigoso. Só que esconder as próprias conquistas não deixa ninguém mais humilde: apenas apaga uma luz que poderia inspirar outras pessoas. Você trabalhou para chegar aqui. Pode desfilar, sim, com gratidão por quem caminhou ao seu lado. Hoje, escreva três coisas que você fez bem neste mês e conte uma delas para alguém, sem pedir desculpas.",
    perguntas: [
      "Que conquista sua você costuma minimizar quando alguém comenta?",
      "Quanto do seu valor depende hoje da aprovação dos outros?",
      "Quem esteve ao seu lado nas suas vitórias e merece ouvir um obrigado?",
    ],
  },
  28: {
    mensagem:
      "Defender aquilo em que você acredita pode ser solitário. Às vezes parece que todo mundo tem uma opinião sobre o seu caminho, e cada comentário chega como um bastão vindo de baixo. Repare, porém, onde você está: no alto. Você conhece o terreno, sabe por que escolheu ficar ali e já atravessou coisas difíceis antes. Firmeza não é rigidez; é lembrar das próprias razões quando a pressão aumenta. Nem toda crítica merece resposta. Hoje, escreva em uma frase o que você está defendendo e por que isso importa para você.",
    perguntas: [
      "O que você está defendendo neste momento, e por quê?",
      "Que crítica você tem levado a sério demais, mesmo vinda de quem não conhece o seu caminho?",
      "Em que situação você precisa de ajuda e tem insistido em lutar sem apoio?",
    ],
  },
};
