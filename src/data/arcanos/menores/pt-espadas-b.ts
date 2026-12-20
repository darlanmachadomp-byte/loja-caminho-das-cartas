import type { ArcanoReflexao, ArcanoTexto } from "../types";

// Textos originais em português (Brasil). Naipe de Espadas, cartas 57 a 63 (Oito ao Rei).
export const TEXTOS_PT_ESPADAS_B: Record<number, ArcanoTexto> = {
  57: {
    palavrasChave: ["Sensação de prisão", "Medo que paralisa", "Pensamento limitante", "Impasse", "Libertação possível"],
    palavrasInvertida: ["Saída à vista", "Clareza nova", "Fim da autossabotagem", "Retomar o poder"],
    resumo:
      "Oito de Espadas fala da prisão que nasce na mente: a sensação de não ter saída quando, na verdade, o caminho está mais livre do que parece.",
    cena:
      "Uma mulher de vestido vermelho está de olhos vendados e com o corpo envolto em faixas, de pé sobre um chão alagado. Oito espadas fincadas na terra formam uma espécie de cerca ao redor dela, mas deixam um espaço aberto à frente. Ao fundo, sobre um rochedo, aparece um castelo sob o céu cinzento. As amarras estão frouxas e os pés estão soltos. A venda mostra que ela não enxerga as opções, a água fala de emoções confusas e o castelo distante lembra a segurança que parece longe, mas está ao alcance.",
    significado: [
      "O Oito de Espadas aparece quando você se sente encurralado, como se qualquer escolha fosse dar errado. No naipe do ar, que governa os pensamentos, essa carta mostra que muitas grades são feitas de ideias repetidas: o medo de decepcionar, a crença de que não é capaz, o hábito de imaginar sempre o pior. O número oito traz movimento e poder pessoal, e aqui esse poder está adormecido, não perdido.",
      "A boa notícia está escondida na própria imagem: nada segura de verdade a mulher, a não ser a venda. A carta convida você a separar fatos de suposições e a perguntar o que realmente impede o próximo passo. Muitas vezes a saída começa com um movimento pequeno, como pedir ajuda, buscar informação ou dizer em voz alta aquilo que você teme.",
    ],
    invertida:
      "Invertido, o Oito de Espadas indica que a venda começa a cair. Você percebe que algumas limitações eram mais mentais do que reais e encontra coragem para sair de uma situação que sufocava. É um momento de alívio e de retomada do próprio poder. Em alguns casos, porém, pode mostrar que o medo voltou com força e que você está resistindo a enxergar a saída. Seja gentil com o seu ritmo, mas não volte para dentro da cerca.",
    amor:
      "No amor, a carta pode mostrar alguém preso a uma relação por medo da solidão ou por culpa, ou alguém que se fecha para novos encontros achando que não merece carinho. Também pode falar de ciúme e de pensamentos que criam histórias sem base. O convite é conversar com franqueza e checar os fatos antes de sofrer pelo que ainda não aconteceu. Você tem mais escolhas do que imagina.",
    trabalho:
      "No trabalho, o Oito de Espadas aparece quando você se sente sem saída num emprego, num projeto ou numa dívida, como se não houvesse alternativa. Antes de decidir que está preso, faça uma lista honesta de opções, mesmo as que parecem pequenas. Um curso, uma conversa com a chefia ou um orçamento mais claro podem abrir brechas. No dinheiro, evite decisões tomadas no pânico.",
    bemEstar:
      "No bem-estar, a carta pede atenção aos pensamentos que giram sem parar. Respirar devagar, escrever o que preocupa e sair um pouco de casa ajudam a afrouxar a sensação de aperto. Conversar com alguém de confiança também lembra que você não precisa encontrar a saída sozinho.",
    conselho:
      "Tire a venda antes de concluir que está preso. Pergunte a si mesmo o que é fato e o que é medo, e dê um passo pequeno na direção do espaço aberto.",
    simOuNao: {
      resposta: "nao",
      texto:
        "Por enquanto, a resposta tende a não, porque o medo está turvando a visão. Quando você enxergar as opções com clareza, a resposta pode mudar.",
    },
  },
  58: {
    palavrasChave: ["Ansiedade", "Noites em claro", "Preocupação excessiva", "Culpa", "Pensamentos repetitivos"],
    palavrasInvertida: ["Alívio", "Pedir ajuda", "Medo perdendo força", "Esperança que volta"],
    resumo:
      "Nove de Espadas fala de ansiedade e noites em claro: preocupações que crescem no escuro e pedem acolhimento, conversa e um olhar mais gentil.",
    cena:
      "Uma pessoa está sentada na cama, no meio da noite, com o rosto escondido entre as mãos. Atrás dela, nove espadas aparecem alinhadas na horizontal contra uma parede totalmente preta. A colcha é decorada com rosas vermelhas e símbolos astrológicos, e a lateral da cama traz um entalhe de uma luta. O fundo escuro mostra a solidão da madrugada, as espadas são os pensamentos que não deixam descansar e as rosas lembram que ainda existe beleza ali, mesmo que agora seja difícil vê-la.",
    significado: [
      "O Nove de Espadas é uma das cartas mais sinceras do tarô sobre a mente cansada. Ele aparece quando as preocupações ocupam espaço demais: você repassa conversas, imagina cenários ruins e acorda já carregando o peso do dia. No naipe do ar, o nove marca o ponto em que o pensamento chega ao limite e começa a se voltar contra quem pensa.",
      "Repare, porém, que as espadas estão na parede e não sobre a pessoa. Muito do sofrimento que a carta mostra vem da antecipação, do que poderia acontecer, e não do que de fato está acontecendo. O convite é trazer esses medos para a luz do dia. Falar com alguém de confiança, escrever o que pesa e separar o que você pode resolver do que não depende de você ajudam a diminuir o tamanho dos fantasmas.",
    ],
    invertida:
      "Invertido, o Nove de Espadas costuma mostrar que o pior momento está passando. Você começa a dormir melhor, encontra alguém para dividir o peso ou percebe que um medo antigo não tinha tanto fundamento. É sinal de esperança voltando aos poucos. Em algumas leituras, pode indicar que a angústia está sendo guardada em segredo e crescendo por isso. Nesse caso, a carta pede que você não carregue tudo sozinho e procure apoio.",
    amor:
      "No amor, a carta fala de inseguranças que tiram o sono: medo de perder alguém, culpa por algo que foi dito, dúvidas que se repetem sem resposta. Antes de tirar conclusões, converse. Muitas vezes a outra pessoa nem imagina o que você está sentindo. Para quem está só, a carta pede cuidado com a autocrítica: você merece carinho também nos dias em que se sente frágil.",
    trabalho:
      "No trabalho, o Nove de Espadas aparece quando a pressão invade a noite: prazos, contas e cobranças que ficam ecoando na cabeça. Coloque no papel tudo o que preocupa e organize por ordem de urgência. Ver o problema com contorno definido costuma assustar menos. No dinheiro, procure informação concreta, como um extrato ou uma conversa com alguém que entende, em vez de alimentar o medo.",
    bemEstar:
      "No bem-estar, a carta pede um cuidado especial com as noites. Criar um ritual tranquilo antes de dormir, deixar as telas de lado e anotar as preocupações ajudam a mente a desacelerar. Se o peso estiver grande, conversar com alguém de confiança ou com um profissional é um gesto de cuidado consigo.",
    conselho:
      "Não enfrente a madrugada sozinho. Dê nome aos seus medos, divida o peso com alguém de confiança e lembre, com paciência, que a noite sempre passa, mesmo quando parece longa demais.",
    simOuNao: {
      resposta: "nao",
      texto:
        "A resposta tende a não, porque a decisão está sendo tomada sob ansiedade. Espere a mente se acalmar antes de escolher.",
    },
  },
  59: {
    palavrasChave: ["Fim de ciclo", "Fundo do poço", "Encerramento", "Aceitação", "Recomeço"],
    palavrasInvertida: ["Recuperação", "Levantar-se", "Resistir ao fim", "Aprendizado"],
    resumo:
      "Dez de Espadas fala de um fim que não dá para adiar: algo se encerra por completo e, justamente por isso, abre espaço para recomeçar.",
    cena:
      "Uma figura está deitada de bruços à beira de um lago, com dez espadas cravadas nas costas e um pano vermelho cobrindo parte do corpo. O céu acima é todo negro, mas no horizonte uma faixa dourada anuncia o amanhecer sobre a água calma e as montanhas distantes. A mão direita da figura faz um gesto que lembra uma bênção. As espadas mostram que não há mais nada a ser atingido, o céu escuro é o fim da noite e a luz no horizonte promete um novo dia.",
    significado: [
      "O Dez de Espadas parece assustador à primeira vista, mas a sua mensagem é mais de libertação do que de tragédia. Ele marca o fim definitivo de uma situação: uma relação, um emprego, uma ilusão ou uma forma de pensar que já tinha se esgotado. No naipe do ar, o dez é o ponto final de um ciclo mental, quando não adianta mais argumentar ou fingir que está tudo bem.",
      "Há um alívio escondido nessa carta: quando se chega ao fundo, o único movimento possível é subir. O amanhecer pintado no horizonte lembra que todo fim prepara um começo. A carta pede que você aceite o encerramento, sinta o que precisa sentir e pare de lutar contra o que já terminou. A energia que ia para resistir pode, agora, ir para reconstruir.",
    ],
    invertida:
      "Invertido, o Dez de Espadas mostra que a recuperação começou. Você está se levantando aos poucos, juntando as lições do que passou e voltando a acreditar em si. É uma fase de cura e de reconstrução. Em outras leituras, pode indicar resistência em aceitar um fim, como alguém que prolonga uma situação que já acabou por medo do vazio. A carta lembra que soltar dói menos do que segurar o que não existe mais.",
    amor:
      "No amor, a carta pode indicar o fim de uma relação ou de uma fase dela, como um ciclo de brigas que finalmente se encerra. Dói, mas também liberta. Para quem está saindo de uma decepção, ela pede tempo para viver o luto sem pressa e sem se culpar. Quando o sol nascer de novo, você vai poder amar com mais clareza sobre o que deseja.",
    trabalho:
      "No trabalho, o Dez de Espadas pode falar de um projeto que não deu certo, de um desligamento ou do fim de uma fase profissional. Em vez de se prender ao que se perdeu, observe o que esse encerramento libera: tempo, energia e espaço para algo mais alinhado com você. No dinheiro, é hora de encarar os números com honestidade e reorganizar a base com calma.",
    bemEstar:
      "No bem-estar, a carta pede descanso depois de um período pesado. Permita-se parar, dormir mais e receber cuidado. Não é preciso ter tudo resolvido agora. Pequenos rituais de recomeço, como arrumar um canto da casa ou caminhar ao amanhecer, ajudam a sentir que um novo dia chegou.",
    conselho:
      "Aceite que esse capítulo terminou e pare de lutar contra o que já passou. Respire, descanse sem culpa e olhe para o horizonte: a luz que você procura já está nascendo.",
    simOuNao: {
      resposta: "nao",
      texto:
        "A resposta é não, porque a situação perguntada chegou ao fim. O sim que você procura provavelmente está no que vem depois.",
    },
  },
  60: {
    palavrasChave: ["Curiosidade", "Mente alerta", "Novas ideias", "Vigilância", "Vontade de aprender"],
    palavrasInvertida: ["Fofoca", "Palavras impensadas", "Desconfiança", "Ideias sem ação"],
    resumo:
      "Pajem de Espadas fala de curiosidade e mente desperta: aprender, observar com atenção e falar a verdade com cuidado e um pouco de humildade.",
    cena:
      "Um jovem está de pé sobre um terreno elevado e irregular, segurando uma espada erguida com as duas mãos. Ele olha para o lado, atento, como quem espera algo surgir. O vento sopra forte: as nuvens se agitam, as árvores se curvam e um bando de pássaros cruza o céu. Ele veste uma túnica roxa e botas vermelhas. A espada levantada mostra uma mente pronta para agir, o vento é o próprio elemento ar em movimento e o olhar de lado fala de vigilância e de curiosidade.",
    significado: [
      "O Pajem de Espadas é o estudante do naipe do ar. Como todo pajem, ele representa o começo de um aprendizado, e aqui esse aprendizado é mental: novas ideias, perguntas que não param, vontade de entender como tudo funciona. Ele pode anunciar notícias, um curso, uma descoberta ou uma conversa que muda a sua forma de ver as coisas. Como pessoa, descreve alguém jovem de espírito, esperto, comunicativo e muito observador.",
      "A carta também pede atenção ao uso das palavras. A mente afiada do pajem pode servir para buscar a verdade ou para julgar rápido demais. O convite é manter a curiosidade acesa e, ao mesmo tempo, ouvir antes de responder. Fazer perguntas, pesquisar e checar as informações vale mais do que defender uma opinião com pressa.",
    ],
    invertida:
      "Invertido, o Pajem de Espadas pode indicar palavras ditas sem pensar, fofocas ou uma curiosidade que invade o espaço dos outros. Também pode mostrar muitas ideias e pouca ação, ou uma desconfiança que faz você ver ameaça onde não existe. Em alguns casos, fala de alguém que usa a inteligência para provocar ou ferir. A carta pede que você escolha bem o que diz e transforme a agitação mental em algo útil.",
    amor:
      "No amor, o Pajem de Espadas favorece conversas sinceras e a vontade de conhecer o outro de verdade, com perguntas e escuta. Pode anunciar uma mensagem ou um encontro que começa pela troca de ideias. Cuidado, porém, com a desconfiança excessiva e com a mania de investigar cada detalhe. Curiosidade aproxima, vigilância constante afasta. Diga o que sente com clareza e gentileza.",
    trabalho:
      "No trabalho, a carta é ótima para estudar, pesquisar, escrever e apresentar ideias novas. Pode indicar um início de carreira, um estágio ou uma área que desperta o seu interesse. Mantenha os olhos abertos para informações importantes e documente tudo. No dinheiro, pesquise bastante antes de decidir e desconfie de promessas fáceis. Fazer perguntas é a sua melhor ferramenta agora.",
    bemEstar:
      "No bem-estar, a carta lembra que uma mente muito acelerada também cansa. Alimente a curiosidade com leituras que fazem bem e reserve momentos sem notícias e sem telas. Caminhar ao ar livre e respirar fundo ajudam a transformar a agitação em clareza.",
    conselho:
      "Seja curioso, faça perguntas e busque a verdade, mas escolha com carinho as palavras que usa. Ouvir com atenção antes de falar vai deixar a sua inteligência ainda mais afiada e generosa.",
    simOuNao: {
      resposta: "talvez",
      texto:
        "A resposta é talvez: ainda faltam informações. Pesquise, observe e faça as perguntas certas antes de decidir.",
    },
  },
  61: {
    palavrasChave: ["Ação rápida", "Determinação", "Ambição", "Franqueza", "Foco no objetivo"],
    palavrasInvertida: ["Impulsividade", "Pressa demais", "Agressividade", "Ideias sem rumo"],
    resumo:
      "Cavaleiro de Espadas fala de ação rápida e determinação: avançar com foco e coragem, sem deixar que a pressa atropele as pessoas no caminho.",
    cena:
      "Um cavaleiro de armadura avança em galope total sobre um cavalo branco, com a espada erguida e a capa vermelha voando para trás. O céu está cheio de nuvens agitadas, as árvores se curvam com o vento e alguns pássaros cruzam o ar. Os arreios do cavalo são decorados com borboletas e pássaros, símbolos do elemento ar. A velocidade mostra uma mente decidida, a espada apontada fala de foco total e o vento forte lembra que esse movimento pode ser intenso demais se não houver direção.",
    significado: [
      "O Cavaleiro de Espadas é pura energia em movimento. Como todo cavaleiro, ele representa a fase de ação de um naipe, e no ar essa ação vem das ideias: ele decide e parte, sem esperar. A carta anuncia um momento de mudanças rápidas, de defender uma causa ou de correr atrás de um objetivo com tudo. Como pessoa, descreve alguém inteligente, direto, corajoso e às vezes impaciente.",
      "A força desse cavaleiro está na clareza do que quer, e o desafio está na velocidade. Quem corre demais pode passar por cima de detalhes importantes e de sentimentos alheios. A carta incentiva você a agir com coragem e a dizer a verdade, desde que olhe para os lados de vez em quando. Ter um plano, mesmo simples, transforma pressa em eficiência.",
    ],
    invertida:
      "Invertido, o Cavaleiro de Espadas mostra uma energia que perdeu o rumo. Pode indicar decisões precipitadas, palavras duras ditas no calor do momento ou a sensação de correr sem chegar a lugar nenhum. Também pode falar de alguém agressivo ou que impõe as próprias ideias sem ouvir. A carta pede que você desacelere, revise os planos com calma e lembre que ter razão não vale mais do que preservar boas relações.",
    amor:
      "No amor, o Cavaleiro de Espadas traz intensidade e franqueza. Pode anunciar alguém que chega de repente e com muita certeza, ou a necessidade de uma conversa direta para resolver o que está pendente. O cuidado é não transformar sinceridade em dureza. Diga o que precisa ser dito, mas com respeito. Relações também precisam de pausas, escuta e tempo para amadurecer.",
    trabalho:
      "No trabalho, a carta favorece iniciativas ousadas, negociações firmes e projetos que exigem rapidez. É um bom momento para defender as suas ideias e assumir a frente. Só não pule etapas importantes: confira os detalhes e ouça a equipe antes de acelerar. No dinheiro, evite compras e investimentos por impulso. A determinação é sua aliada quando vem acompanhada de planejamento.",
    bemEstar:
      "No bem-estar, a carta pede atenção ao ritmo. Muita pressa e muitos pensamentos ao mesmo tempo esgotam. Movimente o corpo para gastar a energia de um jeito saudável e reserve pausas reais ao longo do dia. Respirar antes de reagir também é uma forma de cuidar de si.",
    conselho:
      "Avance com coragem e clareza, mas segure as rédeas. Saiba aonde quer chegar, escolha bem as palavras e lembre que chegar inteiro, e bem acompanhado, importa mais do que chegar primeiro.",
    simOuNao: {
      resposta: "sim",
      texto:
        "A resposta é sim, e provavelmente as coisas vão andar rápido. Só tome cuidado para não agir por impulso.",
    },
  },
  62: {
    palavrasChave: ["Clareza", "Honestidade", "Independência", "Limites saudáveis", "Sabedoria da experiência"],
    palavrasInvertida: ["Frieza", "Crítica excessiva", "Amargura", "Fechar-se demais"],
    resumo:
      "Rainha de Espadas fala de clareza e honestidade: enxergar a verdade sem ilusões, colocar limites com firmeza e usar a experiência a seu favor.",
    cena:
      "Uma rainha está sentada de perfil num trono alto, segurando uma espada erguida na mão direita. A mão esquerda se estende aberta, como se convidasse alguém a falar. A coroa e o trono são decorados com borboletas, uma lua crescente e a cabeça alada de um pequeno anjo. O manto tem nuvens desenhadas e, ao fundo, nuvens se acumulam enquanto um único pássaro voa alto no céu. A espada reta fala de verdade, a mão aberta mostra que ela escuta e o pássaro solitário lembra a visão ampla de quem pensa por conta própria.",
    significado: [
      "A Rainha de Espadas é a maturidade do pensamento. Como toda rainha, ela representa o domínio interno do seu naipe, e no ar isso significa ver as situações com lucidez, sem se deixar enganar por aparências. Ela conhece a dor, aprendeu com ela e transformou essa experiência em sabedoria. Como pessoa, descreve alguém inteligente, independente, justo e direto, que fala a verdade mesmo quando ela não é confortável.",
      "Quando essa carta aparece, você é convidado a confiar no seu discernimento. É hora de separar o que sente do que é fato, de colocar limites claros e de não aceitar menos do que merece. A honestidade da rainha, porém, vem acompanhada de escuta. Ser firme não exige ser frio, e a verdade dita com cuidado costuma ser a que mais transforma.",
    ],
    invertida:
      "Invertida, a Rainha de Espadas pode mostrar uma mente afiada que se tornou dura demais: críticas constantes, frieza ou palavras que ferem. Também pode indicar mágoas antigas que deixaram a pessoa fechada e desconfiada. Em alguns casos, fala de dificuldade em ser honesto consigo, deixando que a opinião dos outros decida por você. A carta pede que você reencontre o equilíbrio entre firmeza e ternura, lembrando que a clareza serve para libertar, e não para afastar quem se importa com você.",
    amor:
      "No amor, a Rainha de Espadas valoriza relações baseadas em respeito e sinceridade. Ela pede que você diga o que precisa e não se contente com meias verdades. Para quem está só, pode mostrar um período de independência que fortalece a autoestima. Em uma relação, convida a conversas maduras. Só cuide para que a proteção não vire uma muralha que impede o carinho de chegar.",
    trabalho:
      "No trabalho, a carta favorece análise, organização, negociação e qualquer função que exija clareza e senso crítico. É um bom momento para tomar decisões com base em fatos e para se posicionar com firmeza. Pode representar uma líder ou mentora exigente e justa. No dinheiro, pede objetividade: revise contratos, leia as letras pequenas, compare propostas e não decida pela emoção do momento.",
    bemEstar:
      "No bem-estar, a carta lembra que limites são uma forma de autocuidado. Dizer não ao que esgota protege a sua energia. Ao mesmo tempo, vale cuidar da tendência a se cobrar demais. Escrever, meditar ou conversar com alguém que escuta sem julgar ajudam a suavizar a mente.",
    conselho:
      "Veja as coisas como elas são, sem ilusões, e diga a sua verdade com clareza e respeito. Coloque limites firmes, mas mantenha a mão aberta para ouvir quem chega de coração sincero.",
    simOuNao: {
      resposta: "sim",
      texto:
        "A resposta é sim, desde que a decisão se baseie em fatos e não em ilusões. Seja honesto consigo antes de seguir.",
    },
  },
  63: {
    palavrasChave: ["Autoridade intelectual", "Justiça", "Lógica", "Ética", "Decisões firmes"],
    palavrasInvertida: ["Autoritarismo", "Manipulação", "Frieza", "Abuso de poder"],
    resumo:
      "Rei de Espadas fala de autoridade, lógica e ética: decidir com clareza e justiça, usando a razão a serviço da verdade e do bem comum.",
    cena:
      "Um rei está sentado de frente num trono de pedra, segurando uma espada erguida e levemente inclinada na mão direita. Ele veste uma túnica azul e um manto roxo, e olha diretamente para quem observa a carta. O encosto do trono é decorado com borboletas, luas crescentes e uma pequena figura alada. Ao fundo, nuvens baixas, algumas árvores e dois pássaros no céu completam a cena. A posição frontal fala de franqueza, a espada mostra o poder de julgar e as borboletas lembram o domínio sobre o mundo das ideias.",
    significado: [
      "O Rei de Espadas é a mente no seu ponto mais maduro e responsável. Como todo rei, ele representa o domínio externo do seu naipe: não apenas pensa com clareza, mas usa esse pensamento para liderar, decidir e estabelecer regras justas. Ele valoriza a ética, a coerência e a palavra cumprida. Como pessoa, descreve alguém racional, culto, objetivo e confiável, que dá bons conselhos e não se deixa levar pela emoção do momento.",
      "Quando essa carta surge, ela pede que você assuma a autoridade sobre as suas decisões. É hora de analisar os fatos, ouvir os lados envolvidos e escolher com base no que é justo, e não no que é mais confortável. A carta também lembra que poder e responsabilidade andam juntos: quem decide precisa ser transparente e coerente com o que defende.",
    ],
    invertida:
      "Invertido, o Rei de Espadas pode indicar o uso da inteligência para controlar ou manipular. Fala de autoritarismo, de regras aplicadas sem humanidade ou de alguém que se esconde atrás da lógica para não lidar com sentimentos. Também pode mostrar indecisão em quem deveria liderar. A carta pede que você reveja como usa o próprio poder e lembre que a razão precisa caminhar ao lado da compaixão para ser, de fato, justa.",
    amor:
      "No amor, o Rei de Espadas pede maturidade e conversas honestas. Pode representar um parceiro racional e leal, que demonstra afeto mais pelos atos do que pelas palavras. Em uma relação, convida a resolver conflitos com diálogo justo e acordos claros. Só cuide para que a lógica não ocupe todo o espaço: sentimentos também merecem ser ouvidos, nomeados e acolhidos com carinho.",
    trabalho:
      "No trabalho, a carta é excelente para cargos de liderança, consultoria, direito, ensino e áreas que exigem análise. Indica decisões estratégicas, contratos e a necessidade de agir com ética. Pode representar um chefe ou um conselheiro experiente. No dinheiro, favorece planejamento sério e orientação especializada. Decida com base em dados, mantenha tudo bem documentado e cumpra o que promete, porque a sua credibilidade é o seu maior patrimônio.",
    bemEstar:
      "No bem-estar, o Rei de Espadas lembra que a mente também precisa de descanso. Pensar demais e controlar tudo cansa. Crie momentos para desligar, conviver com quem você ama e sentir sem analisar. Uma rotina organizada ajuda, desde que deixe espaço para a leveza.",
    conselho:
      "Decida com clareza, ética e justiça. Ouça todos os lados, baseie-se nos fatos e assuma a responsabilidade pelas suas escolhas, sem esquecer que razão e compaixão andam sempre melhor juntas.",
    simOuNao: {
      resposta: "sim",
      texto:
        "A resposta é sim, especialmente se a decisão foi bem pensada e é justa para todos os envolvidos.",
    },
  },
};

// Mensagem de aconselhamento e perguntas de autoconhecimento (português do Brasil). Cartas 57 a 63.
export const REFLEXOES_PT_ESPADAS_B: Record<number, ArcanoReflexao> = {
  57: {
    mensagem:
      "Você pode estar convencido de que não existe saída, e essa certeza pesa mais do que a própria situação. Olhe de novo, com calma. Quantas dessas grades foram construídas por frases que você repete para si, como \"não vai dar certo\" ou \"não sou capaz\"? Os seus pés estão livres, mesmo que a venda ainda esteja no lugar. Não é preciso resolver tudo de uma vez. Basta tirar um pedaço da venda e enxergar uma única opção nova. Hoje, escreva três alternativas para o seu impasse, mesmo as que parecem improváveis.",
    perguntas: [
      "Que frase sobre você mesmo tem funcionado como uma grade nos últimos tempos?",
      "O que você faria se tivesse certeza de que as amarras estão frouxas?",
      "Quem poderia ajudar você a enxergar uma saída que você ainda não viu?",
    ],
  },
  58: {
    mensagem:
      "A madrugada tem um jeito de fazer tudo parecer maior do que é. Os medos que surgem no escuro falam alto, mas raramente falam a verdade inteira. Você não precisa vencê-los sozinho nem fingir que está tudo bem. Coragem, às vezes, é só admitir que está difícil e deixar alguém chegar perto. Seja tão gentil com você quanto seria com um amigo que não consegue dormir. Antes de deitar esta noite, escreva num papel o que está pesando e escolha uma pessoa de confiança para conversar amanhã.",
    perguntas: [
      "Qual preocupação volta com mais frequência quando você tenta descansar?",
      "Quanto do que você teme já aconteceu de fato, e quanto é antecipação?",
      "Com quem você se sente seguro para falar sobre o que anda pesando?",
    ],
  },
  59: {
    mensagem:
      "Alguma coisa chegou ao fim, e você sabe disso, mesmo que uma parte sua ainda queira lutar. Não há vergonha em reconhecer que acabou. Há, na verdade, uma dignidade enorme em parar de resistir e deixar o capítulo se fechar. O cansaço que você sente é o peso de segurar algo que já não existe. Quando você solta, sobra espaço para respirar e para imaginar o que vem depois. Esta noite, escreva uma carta de despedida para aquilo que terminou, agradecendo o que aprendeu, e guarde-a sem pressa de reler.",
    perguntas: [
      "O que você ainda tenta salvar e que, no fundo, já terminou?",
      "Que lição esse fim deixou que você não teria aprendido de outro jeito?",
      "Como seria o primeiro dia da sua vida depois desse encerramento?",
    ],
  },
  60: {
    mensagem:
      "Existe uma pergunta dentro de você pedindo para ser feita. A sua mente está desperta, curiosa, cheia de vontade de entender, e isso é um presente. Use essa energia a seu favor: leia, observe, pergunte sem medo de parecer que não sabe. Quem aprende de verdade é quem admite que ainda tem muito a descobrir. Só lembre que a mesma mente rápida pode julgar rápido demais. Escute antes de concluir. Hoje, escolha um assunto que desperta a sua curiosidade e dedique vinte minutos a aprender algo novo sobre ele.",
    perguntas: [
      "Que assunto faz os seus olhos brilharem e que você nunca se permitiu estudar?",
      "Em que situação recente você julgou rápido demais e depois mudou de ideia?",
      "Que pergunta você tem medo de fazer porque acha que deveria saber a resposta?",
    ],
  },
  61: {
    mensagem:
      "Há uma força em você pronta para avançar, e ela não quer mais esperar. Isso é bonito: a sua clareza e a sua coragem podem abrir caminhos que pareciam fechados. Mas velocidade sem direção vira desgaste, e franqueza sem cuidado vira ferida. Antes de partir a galope, olhe para quem está ao seu lado e confira se o destino ainda é o que você quer. A determinação rende muito mais quando tem um mapa. Hoje, escreva o seu objetivo numa frase e defina o primeiro passo concreto para alcançá-lo esta semana.",
    perguntas: [
      "Para onde você está correndo, e esse lugar ainda faz sentido para você?",
      "Que conversa você precisa ter com mais franqueza, e como pode tê-la com respeito?",
      "Que detalhe importante você pode estar atropelando por causa da pressa?",
    ],
  },
  62: {
    mensagem:
      "A experiência ensinou você a enxergar além das aparências, e esse olhar é um dos seus maiores tesouros. Confie nele. Você não precisa aceitar meias verdades nem se explicar demais para quem não quer ouvir. Limites ditos com calma protegem a sua paz. Ao mesmo tempo, não deixe que as feridas do passado endureçam o seu coração. A rainha segura a espada, mas mantém a outra mão aberta. Hoje, identifique uma situação em que você tem engolido algo e diga, com clareza e gentileza, o que precisa ser dito.",
    perguntas: [
      "Em que área da sua vida você tem aceitado menos do que merece?",
      "Que mágoa antiga ainda influencia a forma como você confia nas pessoas?",
      "Como você pode dizer uma verdade difícil sem perder a ternura?",
    ],
  },
  63: {
    mensagem:
      "Chegou o momento de assumir a autoria das suas decisões. Você tem discernimento, conhecimento e experiência suficientes para escolher com responsabilidade. Não espere que outra pessoa decida por você nem que a resposta perfeita caia do céu. Reúna os fatos, ouça quem precisa ser ouvido e escolha o que é justo, mesmo que não seja o mais fácil. Liderar a própria vida exige coragem e coerência. E lembre: firmeza combina com gentileza. Hoje, tome aquela decisão que você vem adiando e comunique-a a quem ela envolve.",
    perguntas: [
      "Que decisão importante você tem adiado esperando a certeza absoluta?",
      "Em que situação você usa a lógica para evitar sentir o que precisa ser sentido?",
      "Que valores você quer que guiem as suas escolhas daqui para frente?",
    ],
  },
};
