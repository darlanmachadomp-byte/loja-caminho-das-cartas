import type { ArcanoReflexao, ArcanoTexto } from "../types";

// Textos originais em português (Brasil). Naipe de Paus, do Oito ao Rei (cartas 29 a 35).
export const TEXTOS_PT_PAUS_B: Record<number, ArcanoTexto> = {
  29: {
    palavrasChave: ["Velocidade", "Movimento", "Notícias", "Impulso", "Viagem"],
    palavrasInvertida: ["Atrasos", "Pressa demais", "Energia travada", "Desencontros"],
    resumo:
      "O Oito de Paus fala de velocidade e notícias: as coisas destravam, os planos ganham ritmo e a vida pede que você acompanhe o movimento.",
    cena:
      "Oito bastões atravessam o céu em diagonal, todos na mesma direção, como flechas prestes a tocar o chão. Não há ninguém na cena. Embaixo, um rio corre entre colinas verdes e, ao longe, aparece uma casa no alto de um morro. Os bastões ainda brotam folhas, sinal de que a energia está viva. A ausência de pessoas mostra que o movimento já foi lançado e segue sozinho. O céu limpo indica caminho livre, e o rio lembra que tudo flui quando nada bloqueia a passagem.",
    significado: [
      "No naipe de Paus, que é o fogo da vontade e da ação, o Oito marca o momento em que a energia acumulada finalmente dispara. Depois de esforço, espera e preparação, as coisas começam a andar sozinhas. Respostas chegam, mensagens aparecem, convites surgem de uma vez. É uma carta de ritmo acelerado, que costuma anunciar fases em que muita coisa acontece em poucos dias.",
      "Ela também fala de foco. Os oito bastões voam alinhados, sem se cruzar, e isso diz muito: velocidade só ajuda quando a direção está clara. O momento favorece decisões rápidas, viagens, conversas que estavam adiadas e projetos que precisam de um empurrão final. A carta pede que você esteja pronto para receber o que vem, sem se perder no meio de tanta coisa ao mesmo tempo.",
    ],
    invertida:
      "Invertido, o Oito de Paus mostra o movimento emperrado. Pode ser um atraso que irrita, uma resposta que não chega ou um plano que parecia certo e, de repente, para. Outra leitura é a pressa: fazer tudo correndo, responder sem pensar e acabar errando o alvo. Em alguns casos, aponta mensagens mal interpretadas e desencontros. A carta pede paciência com o tempo das coisas e atenção ao que você comunica, para que a energia volte a fluir na direção certa.",
    amor:
      "No amor, o Oito de Paus traz conversas animadas, mensagens que chegam do nada e uma atração que cresce depressa. Para quem está só, pode ser alguém que aparece e muda o clima da semana. Em uma relação, sugere reaproximação, uma viagem a dois ou a retomada de planos que estavam parados. Só vale cuidar para que a empolgação não pule etapas importantes do conhecimento mútuo.",
    trabalho:
      "No trabalho, a carta anuncia agilidade: propostas que se confirmam, prazos que andam, retornos de clientes e oportunidades que exigem resposta rápida. É um bom momento para enviar currículos, fechar negócios e lançar o que estava pronto. No dinheiro, pode indicar entradas inesperadas, mas também gastos feitos no impulso. Mantenha uma lista simples de prioridades para não se perder no volume de tarefas.",
    bemEstar:
      "No bem-estar, o Oito de Paus lembra que muita agitação cansa a mente. Aproveite a energia boa, mas reserve pequenas pausas ao longo do dia para respirar e organizar os pensamentos. Desligar as notificações por um tempo também ajuda a manter a calma no meio da correria.",
    conselho:
      "Aproveite o embalo. Responda o que precisa ser respondido, mova o que está pronto e mantenha o olhar no alvo. A velocidade é sua aliada enquanto você souber para onde quer ir.",
    simOuNao: {
      resposta: "sim",
      texto:
        "O Oito de Paus responde sim, e com rapidez. As coisas tendem a se resolver logo, desde que você esteja pronto para agir quando a resposta chegar.",
    },
  },
  30: {
    palavrasChave: ["Resiliência", "Persistência", "Última etapa", "Proteção", "Coragem"],
    palavrasInvertida: ["Exaustão", "Desconfiança excessiva", "Vontade de desistir", "Defesa rígida"],
    resumo:
      "O Nove de Paus fala de resiliência: você já enfrentou muito, está cansado, mas a reta final está perto. Proteja o que construiu e siga.",
    cena:
      "Um homem com uma faixa na cabeça segura um bastão com firmeza e olha de lado, desconfiado, como quem espera um novo ataque. Atrás dele, oito bastões estão fincados no chão em fileira, formando uma espécie de cerca. Ao fundo, colinas verdes sob um céu claro. A faixa mostra que ele já foi ferido em batalhas anteriores. A cerca representa tudo o que ele defendeu até aqui, e o olhar atento revela alguém marcado pela experiência, mas ainda de pé.",
    significado: [
      "O Nove é o número que vem logo antes do fim de um ciclo, e no naipe de Paus ele mostra a força de quem já gastou muita energia e continua firme. Você lutou por um projeto, uma relação ou um sonho, e as marcas dessa luta aparecem. Mesmo assim, a carta diz que desistir agora seria deixar escapar algo muito próximo de se realizar.",
      "Ela fala da coragem silenciosa, aquela que não faz alarde, mas não se dobra. Também lembra que a experiência ensina: você sabe onde estão os pontos fracos e consegue se preparar melhor. O cuidado é não transformar a prudência em desconfiança de tudo e de todos. Guarde a energia para o que realmente importa e confie no quanto você já aguentou.",
    ],
    invertida:
      "Invertido, o Nove de Paus mostra alguém no limite. O cansaço fala mais alto e a vontade de largar tudo aparece com força. Pode indicar também uma postura defensiva demais, em que qualquer aproximação parece ameaça e a pessoa se fecha até para quem quer ajudar. A carta pede que você reconheça o esgotamento, aceite apoio e reveja se todas as batalhas que está travando ainda valem o esforço. Descansar agora não é derrota.",
    amor:
      "No amor, o Nove de Paus pode mostrar alguém que se machucou no passado e ficou com o coração em guarda. Para quem está só, pede abertura aos poucos, sem baixar todas as defesas de uma vez. Em uma relação, fala de um casal que atravessou fases difíceis e continua junto. Vale conversar sobre as feridas antigas para que elas não decidam pelo presente.",
    trabalho:
      "No trabalho, a carta descreve a reta final de um projeto cansativo, uma fase de pressão ou a defesa de uma posição conquistada com esforço. O recado é seguir mais um pouco, porque o resultado está perto. No dinheiro, pede cautela e proteção do que você já tem, como uma reserva para imprevistos. Evite decisões grandes no auge do cansaço.",
    bemEstar:
      "No bem-estar, o Nove de Paus pede que você respeite o próprio cansaço. Força também é saber parar para recuperar o fôlego. Durma bem, peça ajuda quando precisar e escolha uma atividade que acalme a mente, como uma caminhada leve ou alguns minutos de silêncio.",
    conselho:
      "Você já chegou mais longe do que imaginava. Cuide das suas feridas, proteja o que conquistou e dê mais um passo. A linha de chegada está mais perto do que o cansaço deixa ver.",
    simOuNao: {
      resposta: "sim",
      texto:
        "O Nove de Paus responde sim, mas um sim que pede persistência. O resultado vem para quem não desiste na última etapa.",
    },
  },
  31: {
    palavrasChave: ["Sobrecarga", "Responsabilidade", "Esforço", "Fim de ciclo", "Compromisso"],
    palavrasInvertida: ["Alívio", "Delegar", "Soltar o peso", "Esgotamento"],
    resumo:
      "O Dez de Paus fala de sobrecarga: você carrega mais do que precisa. A meta está perto, mas a carta pede para dividir o peso e rever escolhas.",
    cena:
      "Um homem caminha curvado, abraçando dez bastões pesados que tapam quase todo o seu rosto. Ele segue por um campo arado em direção a uma casa e a algumas árvores que aparecem ao longe. Não há ninguém para ajudar. Os bastões juntos mostram responsabilidades acumuladas, e o rosto escondido revela que ele já não enxerga o caminho direito. A casa ao fundo é o destino, perto, mas ainda exigindo esforço. O campo arado lembra que houve muito trabalho até chegar ali.",
    significado: [
      "O Dez fecha o ciclo dos números, e no naipe de Paus mostra o que acontece quando a energia do fogo vira só obrigação. O que começou como entusiasmo, lá no Ás, foi se transformando em tarefas, promessas e compromissos. Agora tudo pesa. A carta fala de quem assume demais, seja por senso de dever, por medo de decepcionar ou por achar que ninguém fará tão bem.",
      "Ela também traz uma boa notícia: o destino está à vista. Você está perto de concluir algo importante. A pergunta que a carta faz é se precisa mesmo carregar tudo sozinho. Muitas vezes, parte do peso pode ser dividida, adiada ou simplesmente largada. Terminar bem um ciclo inclui escolher o que vale a pena levar para o próximo.",
    ],
    invertida:
      "Invertido, o Dez de Paus pode mostrar duas saídas. A primeira é o alívio: você finalmente percebe que não precisa carregar tudo e começa a delegar, dizer não e soltar o que não é seu. A segunda é o esgotamento: o peso ficou tão grande que tudo desaba de uma vez. A carta pede que você escolha a primeira opção antes que a segunda escolha por você. Soltar não é fracassar, é se preservar.",
    amor:
      "No amor, o Dez de Paus mostra uma relação em que uma pessoa sente que segura tudo sozinha: a casa, as decisões, o cuidado. Isso desgasta. Para quem está só, pode indicar que a rotina pesada não deixa espaço para conhecer alguém. A carta pede conversas sinceras sobre divisão de tarefas e um tempo a dois que não seja só obrigação.",
    trabalho:
      "No trabalho, a carta é clássica de excesso: muitas demandas, prazos apertados e a sensação de que tudo depende de você. A entrega final está perto, mas a forma como você trabalha precisa mudar. Organize prioridades, delegue o que puder e negocie prazos com antecedência. No dinheiro, pede atenção a dívidas e compromissos que se acumularam e merecem um plano.",
    bemEstar:
      "No bem-estar, o Dez de Paus lembra que o corpo e a mente sentem o peso que você carrega. Faça pausas reais, sem culpa. Liste o que está ocupando sua cabeça e veja o que pode sair dela. Descansar faz parte do trabalho bem feito.",
    conselho:
      "Pare e olhe para o que está nos seus braços. Escolha o que só você pode carregar e entregue o resto. Chegar ao fim do caminho inteiro vale mais do que chegar com tudo, mas sem forças.",
    simOuNao: {
      resposta: "nao",
      texto:
        "O Dez de Paus tende ao não, principalmente se a pergunta envolve assumir mais um compromisso. Primeiro alivie a carga, depois avalie de novo.",
    },
  },
  32: {
    palavrasChave: ["Entusiasmo", "Descoberta", "Curiosidade", "Novas ideias", "Mensagem"],
    palavrasInvertida: ["Imaturidade", "Ideias soltas", "Falta de foco", "Notícias atrasadas"],
    resumo:
      "O Pajem de Paus fala de entusiasmo e descoberta: uma ideia nova acende a sua vontade e pede para ser explorada com curiosidade e coragem.",
    cena:
      "Um jovem está de pé em um deserto, segurando um bastão alto com as duas mãos e observando a ponta, de onde brotam folhas. Ele usa uma túnica amarela estampada com salamandras, botas e um chapéu com uma pena vermelha. Ao fundo, três montes em forma de pirâmide se erguem sob um céu claro. A salamandra é o símbolo do fogo, ligada à transformação. O olhar atento mostra fascínio pelo novo, e o deserto sugere um território ainda não explorado.",
    significado: [
      "Os Pajens são as cartas do aprendizado, e o Pajem de Paus é o estudante do fogo: alguém que descobre uma paixão e quer saber tudo sobre ela. Quando aparece, a carta costuma indicar o início de um interesse, uma ideia criativa, um curso ou um projeto que ainda está no papel, mas já faz o coração acelerar.",
      "Ele também pode representar uma pessoa jovem, animada e cheia de energia, ou a sua própria parte curiosa, que não tem medo de perguntar e de testar. Tradicionalmente, a carta traz notícias e mensagens estimulantes. O convite é deixar a curiosidade guiar o próximo passo, sem exigir de si a experiência de quem já domina o assunto. Todo mestre começou como aprendiz.",
    ],
    invertida:
      "Invertido, o Pajem de Paus mostra o entusiasmo que não se sustenta. Ideias surgem o tempo todo, mas nenhuma sai do lugar. Pode indicar impaciência, vontade de pular etapas ou de abandonar algo assim que fica difícil. Às vezes, aponta notícias que demoram ou planos que dependem de alguém ainda imaturo. A carta pede que você escolha uma ideia e dê a ela tempo suficiente para crescer, mesmo quando a novidade passar.",
    amor:
      "No amor, o Pajem de Paus traz flerte, mensagens divertidas e a emoção do começo. Para quem está só, pode indicar alguém espontâneo e aventureiro chegando. Em uma relação, sugere renovar a chama com novidades: um passeio diferente, um hobby a dois, uma surpresa. Vale lembrar que o início é empolgante, mas o vínculo cresce com constância, atenção e presença no dia a dia.",
    trabalho:
      "No trabalho, a carta favorece aprender algo novo, começar um curso, propor uma ideia criativa ou testar um projeto paralelo. Também pode trazer a notícia de uma oportunidade. É um ótimo momento para quem está mudando de área. No dinheiro, pede pés no chão: invista em conhecimento antes de investir alto em algo que você ainda está descobrindo. Comece pequeno e aprenda com cada teste.",
    bemEstar:
      "No bem-estar, o Pajem de Paus convida a reacender a alegria com atividades que despertam curiosidade: aprender algo só por prazer, dançar, desenhar ou explorar um lugar novo da cidade. Brincar, sem compromisso com resultado, também é uma forma de cuidar de si.",
    conselho:
      "Siga a faísca. Pesquise, pergunte e experimente sem medo de parecer iniciante. A curiosidade é a porta de entrada para tudo o que você ainda vai dominar. Dê o primeiro passo ainda nesta semana.",
    simOuNao: {
      resposta: "sim",
      texto:
        "O Pajem de Paus responde sim, especialmente para começos, estudos e ideias novas. É um sim animado, que pede dedicação para dar frutos.",
    },
  },
  33: {
    palavrasChave: ["Ação", "Aventura", "Paixão", "Ousadia", "Mudança"],
    palavrasInvertida: ["Impulsividade", "Pressa", "Inconstância", "Planos interrompidos"],
    resumo:
      "O Cavaleiro de Paus fala de ação e ousadia: chegou a hora de ir atrás do que você quer, com paixão, mas sem atropelar o caminho.",
    cena:
      "Um cavaleiro de armadura monta um cavalo alaranjado que se ergue sobre as patas traseiras, cheio de energia. Ele segura um bastão com folhas e veste uma túnica amarela com salamandras, a mesma do Pajem. Do elmo saem plumas vermelhas que parecem chamas. Ao fundo, o deserto e os montes em forma de pirâmide. O cavalo empinado mostra força e pressa, as plumas reforçam o fogo do naipe, e o deserto indica que ele está atravessando territórios novos, em plena viagem.",
    significado: [
      "Os Cavaleiros representam o movimento de cada naipe, e o Cavaleiro de Paus é o fogo em ação: rápido, apaixonado e destemido. Quando aparece, mostra que é hora de sair do planejamento e partir para a prática. Pode anunciar uma mudança, uma viagem, um novo projeto ou uma decisão tomada com coragem.",
      "Como pessoa, ele descreve alguém carismático, aventureiro e cheio de energia, que inspira os outros, mas nem sempre termina o que começa. A carta traz essa dupla mensagem: a ousadia abre portas, mas a pressa pode fazer você tropeçar. O fogo dele é ótimo para iniciar. Para que a chama não se apague no meio do caminho, junte ao entusiasmo um pouco de direção e o compromisso de concluir o que começou.",
    ],
    invertida:
      "Invertido, o Cavaleiro de Paus mostra energia sem rumo. Decisões impulsivas, brigas por impaciência e projetos largados no meio são sinais comuns. Também pode indicar atrasos em viagens e planos, ou uma pessoa que promete muito e some. A carta pede que você observe se está agindo por vontade real ou só pela necessidade de fugir do tédio, e que desacelere antes de decidir. Respirar fundo antes do próximo passo pode evitar arrependimentos.",
    amor:
      "No amor, o Cavaleiro de Paus traz paixão intensa, conquista e muita química. Para quem está só, pode anunciar alguém envolvente e aventureiro, que chega rápido. Em uma relação, pede mais aventura e espontaneidade. O cuidado é com a inconstância: o fogo forte do começo precisa de atenção para virar um laço duradouro. Observe se as atitudes acompanham as palavras.",
    trabalho:
      "No trabalho, a carta favorece iniciativas ousadas: lançar um produto, mudar de emprego, assumir um desafio ou viajar a trabalho. Sua energia contagia equipes e clientes. O risco é começar várias frentes e não concluir nenhuma. No dinheiro, cuidado com compras por impulso e apostas arriscadas. Coragem e planejamento juntos rendem mais do que só velocidade. Escolha uma meta principal e concentre nela o seu fogo.",
    bemEstar:
      "No bem-estar, o Cavaleiro de Paus pede que você gaste a energia acumulada de forma saudável, como dançar, correr ou fazer algo que mexa o corpo. Também lembra de equilibrar a agitação com momentos de calma, para não acabar irritado ou esgotado.",
    conselho:
      "Vá em frente com coragem, mas segure as rédeas. Defina para onde quer ir antes de acelerar e termine o que começar. A paixão é o seu combustível, a direção é o seu mapa.",
    simOuNao: {
      resposta: "sim",
      texto:
        "O Cavaleiro de Paus responde sim, um sim rápido e cheio de energia. Só tome cuidado para não agir antes de pensar.",
    },
  },
  34: {
    palavrasChave: ["Confiança", "Carisma", "Independência", "Calor humano", "Determinação"],
    palavrasInvertida: ["Insegurança", "Ciúme", "Controle", "Esgotamento"],
    resumo:
      "A Rainha de Paus fala de confiança e brilho próprio: assumir quem você é, com calor humano, coragem e a certeza de que merece seu lugar.",
    cena:
      "Uma rainha de vestido amarelo está sentada em um trono decorado com leões e girassóis. Na mão direita ela segura um bastão com folhas e, na esquerda, um girassol. Aos seus pés, um gato preto olha para frente. Ao fundo, montes em forma de pirâmide sob um céu claro. Os leões falam de força e coragem, ligados ao fogo. O girassol representa alegria e vitalidade, sempre voltado para a luz. O gato preto mostra intuição e uma independência que não tem medo do próprio mistério.",
    significado: [
      "As Rainhas mostram a maturidade de cada naipe voltada para dentro e para as relações. A Rainha de Paus é o fogo que aquece e inspira: segura de si, criativa, generosa e capaz de cuidar de muitas coisas sem perder a própria identidade. Quando aparece, convida você a ocupar seu espaço com confiança e a mostrar seus talentos sem pedir desculpas.",
      "Como pessoa, ela descreve alguém magnético, alegre e independente, que encoraja os outros e tem opinião própria. A carta lembra que brilhar não tira a luz de ninguém. Também fala de liderança pelo exemplo e da força de uma pessoa que conhece seu valor. É hora de confiar na sua presença e no que você tem a oferecer, sem esperar a aprovação de ninguém.",
    ],
    invertida:
      "Invertida, a Rainha de Paus mostra o fogo fora do lugar. Pode ser insegurança, quando a pessoa duvida do próprio valor e se apaga para caber nos outros. Ou o oposto: ciúme, necessidade de controle e uma intensidade que sufoca. Também pode indicar alguém que cuida de tudo e de todos até se esgotar. A carta pede que você reencontre seu centro e cuide da sua própria chama antes de tentar acender a dos outros.",
    amor:
      "No amor, a Rainha de Paus traz atração, autoestima e uma presença que encanta. Para quem está só, é um ótimo momento para se mostrar com naturalidade, porque a sua confiança atrai. Em uma relação, fala de parceria calorosa, em que cada um mantém sua individualidade. Também pode representar uma pessoa apaixonada, leal e muito direta no que sente, que valoriza quem admira e respeita.",
    trabalho:
      "No trabalho, a carta favorece quem lidera, empreende, cria ou lida com público. Sua capacidade de motivar e organizar está em alta. É hora de assumir projetos com visibilidade e defender suas ideias. No dinheiro, indica boa gestão e iniciativa para gerar renda com seus talentos. Só cuide para não abraçar tarefas demais ao mesmo tempo e saiba dizer não quando preciso.",
    bemEstar:
      "No bem-estar, a Rainha de Paus pede que você trate a si mesmo com o mesmo carinho que oferece aos outros. Faça algo que te deixe orgulhoso de quem é, como cuidar da aparência por prazer, tomar sol ou passar um tempo em boa companhia.",
    conselho:
      "Confie no seu brilho. Fale com segurança, mostre o que sabe fazer e não diminua a sua luz para deixar ninguém confortável. Quem está bem consigo aquece todo o ambiente.",
    simOuNao: {
      resposta: "sim",
      texto:
        "A Rainha de Paus responde sim, especialmente quando a pergunta depende da sua iniciativa e confiança. O resultado favorece quem age com segurança.",
    },
  },
  35: {
    palavrasChave: ["Liderança", "Visão", "Empreendedorismo", "Honra", "Inspiração"],
    palavrasInvertida: ["Autoritarismo", "Impaciência", "Arrogância", "Promessas vazias"],
    resumo:
      "O Rei de Paus fala de liderança e visão: transformar ideias em realidade, inspirar pessoas e assumir a responsabilidade pelo próprio caminho.",
    cena:
      "Um rei de manto vermelho e laranja está sentado em um trono decorado com leões e salamandras, algumas mordendo a própria cauda. Ele segura um bastão florido e olha para o lado, como quem já enxerga o que vem adiante. Aos seus pés, uma pequena salamandra viva. A coroa tem pontas que lembram chamas. Os leões trazem a força do fogo. A salamandra que morde a cauda é um símbolo de continuidade e de energia que se renova, e o olhar de perfil mostra visão de futuro.",
    significado: [
      "Os Reis mostram o domínio de cada naipe voltado para o mundo. O Rei de Paus é o fogo maduro: alguém que já aprendeu a usar a própria energia com propósito. Ele não age só por impulso, como o Cavaleiro. Ele enxerga longe, planeja e conduz. Quando aparece, a carta diz que você tem capacidade de liderar um projeto, uma equipe ou a sua própria vida com coragem.",
      "Como pessoa, descreve um líder carismático, empreendedor e honesto, que inspira pela visão e assume riscos calculados. A carta também fala de integridade: cumprir o que promete e servir de exemplo. É um convite para você assumir o comando das suas escolhas e transformar paixão em algo que dure, para você e para quem está ao seu redor.",
    ],
    invertida:
      "Invertido, o Rei de Paus mostra a liderança que perdeu o equilíbrio. Pode surgir autoritarismo, impaciência com quem pensa diferente ou arrogância de quem acha que sempre tem razão. Também pode indicar promessas grandes que não se cumprem ou alguém que exige muito e oferece pouco. A carta pede humildade, escuta e coerência entre o que você diz e o que faz. Uma liderança forte também sabe recuar quando erra.",
    amor:
      "No amor, o Rei de Paus traz uma presença forte, protetora e apaixonada. Para quem está só, pode indicar alguém seguro, que sabe o que quer e toma a iniciativa. Em uma relação, pede honestidade e planos em comum. O cuidado é não querer conduzir tudo sozinho: amor também é dividir decisões, ouvir o outro e respeitar o ritmo de cada um.",
    trabalho:
      "No trabalho, esta é uma das cartas mais favoráveis para quem quer empreender, liderar ou crescer na carreira. Sua visão e sua capacidade de motivar pessoas estão em destaque. É hora de assumir responsabilidades e tomar decisões estratégicas. No dinheiro, indica bons resultados quando você combina ousadia e planejamento de longo prazo. Cerque-se de pessoas competentes e confie nelas de verdade.",
    bemEstar:
      "No bem-estar, o Rei de Paus lembra que até os líderes precisam recarregar. Reserve tempo para atividades que alimentam seu propósito e sua alegria, longe das cobranças. Delegar também é uma forma de cuidar da própria energia e de abrir espaço para descansar.",
    conselho:
      "Assuma o comando com generosidade. Tenha uma visão clara, comunique com honestidade e faça o que promete. Liderar bem é acender nos outros a mesma chama que move você, todos os dias.",
    simOuNao: {
      resposta: "sim",
      texto:
        "O Rei de Paus responde sim, um sim firme para quem está disposto a liderar e assumir responsabilidade pelo resultado.",
    },
  },
};

export const REFLEXOES_PT_PAUS_B: Record<number, ArcanoReflexao> = {
  29: {
    mensagem:
      "Tudo parece acontecer ao mesmo tempo, e isso pode assustar um pouco. Repare, porém, que boa parte do que chega agora é resposta ao que você plantou antes. A vida não está atropelando você, está devolvendo o seu próprio movimento. O segredo é não tentar agarrar tudo. Alguns bastões são para você pegar no ar, outros podem passar direto. Saber a diferença é o que mantém a calma no meio da correria. Antes de dormir hoje, escreva as três coisas que mais importam nesta semana e deixe o resto esperar.",
    perguntas: [
      "Que resposta ou notícia você está esperando, e o que faria no dia seguinte se ela chegasse?",
      "Em que área da sua vida você está correndo sem saber exatamente para onde?",
      "O que você poderia deixar passar sem prejuízo para dar conta do que é essencial?",
    ],
  },
  30: {
    mensagem:
      "Você carrega marcas de batalhas que pouca gente viu. Quem olha de fora nem imagina o quanto custou chegar até aqui. Esse cansaço é real, e merece respeito. Ao mesmo tempo, perceba o tamanho do que você já sustentou. Não é pouco. Ficar de guarda o tempo todo, porém, também gasta energia. Nem toda pessoa que se aproxima é ameaça, e nem toda luta precisa ser sua. Hoje, escolha uma pessoa de confiança e conte a ela, com sinceridade, como você está se sentindo de verdade.",
    perguntas: [
      "Que batalha você está travando há tanto tempo que esqueceu de perguntar se ainda vale a pena?",
      "Quem já ofereceu ajuda e você recusou por achar que precisava aguentar sozinho?",
      "O que você aprendeu com as feridas do passado que hoje protege o que você ama?",
    ],
  },
  31: {
    mensagem:
      "Seus braços estão cheios, e é provável que você nem lembre quando aceitou cada um desses pesos. Alguns vieram por amor, outros por medo de dizer não, outros por hábito. Ser responsável é bonito, mas carregar o que não é seu também tem um preço, e quem paga é a sua alegria. Você não precisa provar nada a ninguém se arrastando até o fim. Sente com papel e caneta, liste tudo o que está sob sua responsabilidade e risque pelo menos uma coisa que pode delegar ou largar.",
    perguntas: [
      "Qual responsabilidade você assumiu por medo de decepcionar alguém?",
      "O que aconteceria de verdade se você pedisse ajuda com uma das suas tarefas?",
      "Se pudesse levar só três compromissos para o próximo ano, quais escolheria?",
    ],
  },
  32: {
    mensagem:
      "Existe uma faísca acesa em você, uma curiosidade que volta sempre que você pensa naquele assunto, naquele curso, naquela ideia meio maluca. Não espere ser especialista para começar. O olhar de quem está aprendendo enxerga coisas que os experientes já não veem mais. Errar faz parte da descoberta, e ninguém espera perfeição de um aprendiz. Permita-se ser iniciante sem vergonha. Ainda hoje, reserve vinte minutos para pesquisar sobre essa ideia e anote o primeiro passo prático que você poderia dar.",
    perguntas: [
      "Que assunto faz seus olhos brilharem, mesmo que você nunca tenha estudado a fundo?",
      "O que você deixou de experimentar só por medo de parecer iniciante?",
      "Que ideia antiga ainda volta à sua cabeça pedindo uma chance?",
    ],
  },
  33: {
    mensagem:
      "A vontade de partir está forte, e isso é um presente. Coragem como a sua abre caminhos que muita gente nem tenta. Só que o fogo, sem direção, queima rápido demais. Antes de montar no cavalo e sair a galope, pergunte para onde você quer chegar e se essa escolha vem do desejo ou da pressa de escapar de algo. A resposta não precisa apagar o seu impulso, só dar a ele um rumo. Defina hoje um destino claro para a sua energia e escreva o primeiro passo em uma frase.",
    perguntas: [
      "Do que você está correndo atrás, e do que talvez esteja fugindo?",
      "Quantos projetos você começou com empolgação no último ano e quantos concluiu?",
      "Como seria agir com a mesma coragem, mas com um pouco mais de paciência?",
    ],
  },
  34: {
    mensagem:
      "Há uma luz em você que talvez você ainda esconda para não incomodar ninguém. Pode ser um talento, uma opinião, uma alegria que você guarda para si. Esta carta lembra que o seu brilho não diminui ninguém. Pelo contrário, ele dá coragem a quem está por perto. Ser forte e caloroso ao mesmo tempo é possível, e você já faz isso mais do que imagina. Hoje, compartilhe algo que você faz bem com alguém, sem diminuir o que fez com frases como \"não foi nada\".",
    perguntas: [
      "Em que situações você diminui a sua presença para caber no espaço dos outros?",
      "Quais qualidades as pessoas próximas veem em você e você ainda não reconhece?",
      "O que mudaria na sua semana se você agisse como alguém que confia em si?",
    ],
  },
  35: {
    mensagem:
      "Você tem uma visão, mesmo que ainda não tenha dito em voz alta. Sabe para onde quer ir e, no fundo, sente que é capaz de conduzir o caminho. Liderar não é mandar, é inspirar com o exemplo e assumir a responsabilidade pelas próprias escolhas. As pessoas seguem quem é coerente, não quem é perfeito. Talvez seja hora de parar de esperar que alguém dê a direção e tomar a frente. Escreva hoje, em poucas linhas, a visão que você tem para os próximos doze meses e guarde onde possa ver.",
    perguntas: [
      "Em que área da sua vida você está esperando alguém tomar uma decisão que é sua?",
      "Que promessa você fez a si mesmo e ainda não cumpriu?",
      "Como você gostaria que as pessoas descrevessem a sua forma de liderar?",
    ],
  },
};
