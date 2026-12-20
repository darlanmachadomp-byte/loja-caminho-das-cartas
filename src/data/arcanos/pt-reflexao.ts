import type { ArcanoReflexao } from "./types";

// Mensagem de aconselhamento e perguntas de autoconhecimento de cada Arcano Maior (português do Brasil).
// Textos originais. Complementam os significados de pt-0.ts, pt-1.ts e pt-2.ts sem repeti-los.
export const REFLEXOES_PT: Record<number, ArcanoReflexao> = {
  0: {
    mensagem:
      "Talvez você esteja na beira de algo novo, esperando ter certeza antes de se mexer. A certeza raramente chega primeiro. Ela costuma aparecer no meio do caminho, depois que os pés já estão andando. Você não precisa largar tudo nem pular de olhos fechados. Precisa só de um gesto pequeno que diga sim à vontade que anda batendo à sua porta. Repare como o corpo fica mais leve quando você imagina esse começo. Escolha hoje um passo que caiba na sua mão e dê esse passo antes de dormir.",
    perguntas: [
      "O que você começaria nesta semana se o medo de errar fosse metade do tamanho?",
      "Que bagagem você carrega por hábito e poderia deixar para trás sem fazer falta?",
      "Quando foi a última vez que você fez algo pela primeira vez, e como se sentiu?",
    ],
  },
  1: {
    mensagem:
      "Pode ser que você esteja esperando uma autorização que não vai chegar de fora. Olhe com carinho para tudo o que já sabe fazer: as conversas que resolve, os problemas que desata, as ideias que surgem quando ninguém está pedindo. Isso não é pouco. É matéria-prima. O que falta, muitas vezes, não é talento, e sim a decisão de colocar a atenção inteira em uma coisa só. Quando você junta vontade e gesto, algo se acende. Escolha uma ideia que mora na sua cabeça há tempo demais e dê a ela uma forma real ainda esta semana.",
    perguntas: [
      "Quais são três habilidades suas que você costuma tratar como se não valessem nada?",
      "Em que projeto a sua energia anda espalhada em vez de concentrada?",
      "Que ideia você repete para si há meses sem nunca transformar em ação?",
    ],
  },
  2: {
    mensagem:
      "É possível que você esteja buscando a resposta em todo mundo, menos em você. Há uma parte sua que já percebeu o que está acontecendo, mas fala baixo, e o barulho do dia cobre essa voz. Ela não grita. Aparece num incômodo sem nome, num sonho que volta, numa frase que fica ecoando. Dar espaço a ela não exige retiro nem ritual complicado. Exige alguns minutos de silêncio de verdade, sem tela e sem pressa. Hoje, antes de perguntar a opinião de alguém, sente com um caderno e escreva o que você sente que já sabe.",
    perguntas: [
      "Que pressentimento você teve recentemente e preferiu ignorar?",
      "Em que momentos do seu dia existe silêncio de verdade, e quanto tempo eles duram?",
      "O que você sabe sobre a sua situação que ainda não contou a ninguém?",
    ],
  },
  3: {
    mensagem:
      "Talvez você esteja regando o jardim de todo mundo e deixando o seu próprio cuidado para depois. Crescer leva tempo e pede nutrição constante, inclusive para quem nutre. Repare no que floresce quando você dá atenção sem cobrança: uma planta, uma receita, um projeto, uma amizade. A mesma gentileza vale para você. Prazer não é recompensa que se ganha depois de tudo resolvido; é parte do que faz as coisas crescerem. Escolha hoje um gesto de cuidado só seu e faça sem pedir licença nem dar explicação.",
    perguntas: [
      "O que você tem nutrido com dedicação e o que tem deixado secar por falta de atenção?",
      "Que pequeno prazer você adia sempre porque parece que ainda não mereceu?",
      "Se a sua vida fosse um jardim hoje, que canto estaria pedindo água primeiro?",
    ],
  },
  4: {
    mensagem:
      "Talvez a vida esteja pedindo mais estrutura do que você tem oferecido. Não a estrutura rígida, que sufoca, mas aquela que segura: horários que você respeita, combinados que cumpre, limites que diz em voz alta. Muita gente confunde firmeza com dureza e acaba sem nenhuma das duas. Firmeza é saber o que é seu e cuidar disso com constância. Quando você organiza o próprio território, sobra mais energia para o que importa. Escolha uma área da sua vida que anda sem dono e defina hoje uma regra simples para ela.",
    perguntas: [
      "Que limite você precisa colocar e vem evitando por medo de desagradar?",
      "Em que área da sua vida você espera que outra pessoa assuma o comando?",
      "Qual regra simples, se seguida por trinta dias, mudaria a sua rotina?",
    ],
  },
  5: {
    mensagem:
      "Pode ser que você esteja vivendo regras que aprendeu cedo e nunca parou para examinar. Algumas são tesouros: valores que sustentam, rituais que acolhem, ensinamentos que atravessaram gerações por um motivo. Outras ficaram pesadas e já não dizem quem você é. Não é preciso jogar tudo fora nem aceitar tudo em silêncio. Vale sentar com cada crença e perguntar de onde ela veio. Buscar quem sabe mais também ajuda, desde que você continue pensando por conta própria. Hoje, escreva uma regra que guia a sua vida e decida, com calma, se ela ainda merece ficar.",
    perguntas: [
      "Que crença da sua família você carrega até hoje sem nunca ter questionado?",
      "Quem mais ensinou você na vida, e o que essa pessoa diria da sua situação atual?",
      "Que ritual simples dá sentido aos seus dias, ou poderia dar?",
    ],
  },
  6: {
    mensagem:
      "É possível que você esteja diante de uma escolha e tentando agradar todos os lados ao mesmo tempo. Só que escolher de verdade sempre inclui deixar algo de fora, e tudo bem. O que pesa não é a decisão em si, é decidir contra o que você valoriza. Quando a escolha conversa com os seus valores, ela pode até dar trabalho, mas não rouba a paz. Antes de pensar no que os outros vão achar, olhe para dentro e descubra o que é inegociável para você. Escreva essa resposta e deixe que ela ilumine o próximo passo.",
    perguntas: [
      "Quais são os três valores que você não aceitaria trair, nem por amor?",
      "Em que escolha atual você está esperando a aprovação de alguém para decidir?",
      "O que você ganha e o que você perde em cada um dos caminhos que tem pela frente?",
    ],
  },
  7: {
    mensagem:
      "Talvez você esteja sentindo puxões em direções opostas: a cabeça quer uma coisa, o coração pede outra, e a agenda empurra para um terceiro lado. Avançar não significa calar uma dessas vozes, e sim fazer todas olharem para o mesmo horizonte. Quando você sabe aonde quer chegar, até os desvios viram parte do percurso. O que trava, muitas vezes, é a falta de um destino claro, não a falta de força. Defina hoje uma meta concreta para os próximos noventa dias e anote o primeiro trecho da estrada que leva até ela.",
    perguntas: [
      "Para onde você quer estar indo daqui a um ano, dito em uma frase só?",
      "Que duas vontades suas estão puxando para lados opostos agora?",
      "O que costuma tirar você do rumo quando um projeto começa a dar certo?",
    ],
  },
  8: {
    mensagem:
      "Pode ser que você esteja tentando vencer uma emoção na marra, apertando os dentes para que ela vá embora. Raiva, medo e aflição não desaparecem quando são empurrados; ficam esperando na porta. A sua força maior aparece quando você se aproxima do que sente com a mesma paciência que teria com um animal assustado. Não para ceder a ele, mas para entender o que ele pede. Ser gentil com você em um dia difícil não é fraqueza; é domínio. Na próxima vez que algo apertar por dentro, respire, dê nome ao que sente e só então escolha como agir.",
    perguntas: [
      "Que emoção você mais tenta esconder dos outros, e o que ela quer dizer?",
      "Em que situação recente a calma teria resolvido mais do que a força?",
      "Como você fala consigo quando erra, e como falaria com alguém querido no mesmo lugar?",
    ],
  },
  9: {
    mensagem:
      "É possível que você esteja sentindo vontade de se recolher e com medo de que isso pareça fuga. Nem todo afastamento é abandono. Às vezes é a única forma de ouvir a própria voz depois de muito tempo respondendo às dos outros. Você não precisa sumir nem ter todas as respostas para voltar. Basta um tempo honesto consigo: uma caminhada sem fone, uma tarde sem compromisso, uma conversa com a sua história. O que você já viveu tem mais sabedoria do que parece. Reserve nesta semana uma hora inteira só para pensar e anote o que aparecer.",
    perguntas: [
      "Que lição importante você aprendeu do jeito difícil e ainda não colocou em prática?",
      "De que barulho você precisaria se afastar para pensar com clareza?",
      "Se você pudesse passar um dia inteiro sem falar com ninguém, o que faria com ele?",
    ],
  },
  10: {
    mensagem:
      "Talvez você esteja tentando segurar um momento que já começou a mudar, ou esperando que uma fase ruim dure para sempre. Nenhuma das duas coisas acontece. A vida gira, e perceber o giro é o que permite agir na hora certa. Olhe para trás e veja quantas vezes algo que parecia o fim virou começo. Você atravessou cada uma dessas voltas, e isso diz muito sobre a sua capacidade de se adaptar. Em vez de perguntar quando tudo vai parar de mudar, pergunte o que esta virada está oferecendo. Anote uma oportunidade que ela trouxe.",
    perguntas: [
      "Que padrão se repete na sua vida a cada poucos anos, e o que ele tenta ensinar?",
      "Que mudança recente você chamou de azar e que pode estar abrindo uma porta?",
      "O que permanece firme em você mesmo quando tudo ao redor se mexe?",
    ],
  },
  11: {
    mensagem:
      "Pode ser que você esteja carregando uma conta que não fechou: uma conversa que ficou pela metade, uma promessa que não cumpriu, um peso que não é seu. Agir com justiça começa por enxergar os fatos sem enfeitar e sem se condenar. Você pode assumir a sua parte e devolver a parte que é do outro. Essa honestidade alivia, mesmo quando incomoda no começo. Decisões tomadas com clareza não precisam de explicação longa; elas se sustentam por conta própria. Escolha hoje uma pendência que anda tirando o seu sossego e dê a ela um passo justo, por menor que seja.",
    perguntas: [
      "Que responsabilidade sua você tem colocado nos ombros de outra pessoa?",
      "Em que situação você está se cobrando mais do que cobraria de qualquer um?",
      "Que decisão você tomaria hoje se só os fatos importassem?",
    ],
  },
  12: {
    mensagem:
      "É possível que você esteja empurrando uma porta que abre para o outro lado. Quanto mais força você faz, mais ela emperra. Esta fase pede pausa, não por derrota, mas porque a solução está fora do ângulo que você vem usando. Parar dá medo e parece tempo perdido. Só que é na espera que a gente enxerga o que a pressa escondia. Experimente virar a pergunta de cabeça para baixo: e se o problema for, na verdade, um convite? Escolha hoje uma situação travada e descreva como ela pareceria aos olhos de outra pessoa.",
    perguntas: [
      "O que você está tentando controlar que talvez precise apenas soltar?",
      "Como alguém que gosta de você descreveria a situação que tanto incomoda?",
      "Que sacrifício você vem fazendo, e ele ainda tem sentido?",
    ],
  },
  13: {
    mensagem:
      "Talvez você esteja sentindo que algo acabou, mesmo sem coragem de dizer isso em voz alta. Uma relação que mudou de forma, um trabalho que já não cabe, uma versão sua que ficou pequena. Fins doem, e é honesto admitir. Mas tentar manter vivo o que já cumpriu o seu papel custa mais caro do que deixar ir. O vazio que fica depois não é castigo; é terreno limpo. Você não precisa saber o que vem a seguir para fechar esta porta com respeito. Escreva uma despedida para o que está terminando e perceba o alívio que aparece.",
    perguntas: [
      "O que na sua vida já terminou por dentro, mas continua de pé por fora?",
      "Que versão antiga de você está pedindo para ser deixada para trás?",
      "Se esse fim abrisse espaço para algo novo, o que você gostaria que nascesse ali?",
    ],
  },
  14: {
    mensagem:
      "Pode ser que você esteja oscilando entre o tudo e o nada: dias de esforço máximo seguidos de dias sem energia nenhuma. O equilíbrio que você procura não mora em nenhum dos extremos, e sim na mistura paciente. Um pouco de trabalho, um pouco de descanso. Um pouco de firmeza, um pouco de ternura. Não tem graça de filme, mas é o que constrói resultados que duram. Você não precisa acertar a medida de primeira; precisa ir ajustando. Observe hoje onde está o seu exagero e troque por uma dose menor, repetida com constância.",
    perguntas: [
      "Em que área da sua vida você anda vivendo no oito ou oitenta?",
      "Que duas partes suas parecem opostas, mas poderiam trabalhar juntas?",
      "Qual pequeno hábito, repetido todos os dias, faria diferença em seis meses?",
    ],
  },
  15: {
    mensagem:
      "Talvez exista algo com mais poder sobre você do que gostaria de admitir: um hábito, um vínculo, uma necessidade de controle, um jeito de se diminuir. Reconhecer isso não é motivo de vergonha. É o primeiro sinal de liberdade, porque ninguém solta uma corrente que finge não ver. Repare também no que esse apego oferece, já que nada prende sem dar algo em troca. Quando você entende a troca, ganha poder de escolha. Comece com um gesto pequeno: identifique o momento do dia em que a corrente aperta e mude só esse momento.",
    perguntas: [
      "O que você faz quase no automático, mesmo sabendo que não faz bem a você?",
      "Que recompensa escondida esse apego oferece em troca da sua liberdade?",
      "Quem você seria se essa corrente não existisse mais?",
    ],
  },
  16: {
    mensagem:
      "Talvez algo que você considerava firme tenha rachado de repente, e o chão ainda esteja balançando. Dói ver cair o que custou tanto a construir. Mas repare: aquilo que desabou com um único golpe já tinha fissuras, e de algum modo você sentia isso. A verdade que veio à tona agora é dura, só que é verdadeira, e dá para construir em cima dela. Você não precisa reerguer tudo hoje. Primeiro, respire e reconheça o que ficou de pé. Faça uma lista do que continua sólido na sua vida e comece por aí.",
    perguntas: [
      "Que sinal de rachadura você percebeu antes e preferiu não olhar?",
      "O que continua de pé em você, mesmo depois do que caiu?",
      "Se fosse reconstruir do zero, o que você faria diferente desta vez?",
    ],
  },
  17: {
    mensagem:
      "É possível que você esteja saindo de um período pesado e ainda sem coragem de acreditar que o pior passou. A esperança, às vezes, chega devagar, como luz que entra por uma fresta. Não ignore essa luz por desconfiança. Você merece descansar, sonhar outra vez e cuidar das próprias feridas com delicadeza. Isso não é ingenuidade; é recomeço. Há uma parte sua que nunca desistiu, mesmo nos dias escuros. Deixe que ela fale agora. Escreva hoje um desejo simples para o seu futuro, sem se julgar, e guarde num lugar onde você possa reler.",
    perguntas: [
      "Que sonho você deixou de lado e ainda acende algo em você quando lembra dele?",
      "O que ajudou você a atravessar o último período difícil?",
      "Que gesto de esperança você poderia oferecer a alguém nesta semana?",
    ],
  },
  18: {
    mensagem:
      "Talvez você esteja vendo monstros onde há sombras, ou ignorando um aviso por medo de exagerar. Nesta fase, as coisas ainda não estão nítidas, e a imaginação costuma preencher as lacunas com os piores cenários. Não brigue com o medo nem obedeça a ele. Converse com ele. Pergunte o que é fato e o que é suposição. A sua intuição é valiosa, mas precisa de um pouco de luz para ser lida direito. Hoje, divida uma folha em duas colunas: de um lado o que você sabe, do outro o que você imagina. Veja o que muda.",
    perguntas: [
      "Que medo anda ocupando mais espaço na sua cabeça do que os fatos justificam?",
      "Sobre que situação você está supondo coisas sem ter perguntado diretamente?",
      "Que sonho ou imagem tem voltado à sua mente, e o que parece querer mostrar?",
    ],
  },
  19: {
    mensagem:
      "Pode ser que você esteja diminuindo as suas conquistas para não parecer demais. Pode parar. Existe uma alegria que não precisa ser explicada nem merecida, só vivida. Quando algo dá certo, celebrar não é vaidade; é gratidão em voz alta. A sua luz não apaga a de ninguém e muitas vezes inspira quem está por perto a acender a própria. Deixe que vejam quem você é, inclusive as partes mais espontâneas, aquelas que você mostrava sem medo quando era criança. Hoje, conte a alguém de confiança uma coisa boa que aconteceu e não peça desculpas por ela.",
    perguntas: [
      "Que conquista recente você ainda não comemorou como merecia?",
      "O que você gostava de fazer quando era criança e deixou de fazer?",
      "Em que lugar ou com quem você se sente mais à vontade para ser quem é?",
    ],
  },
  20: {
    mensagem:
      "É possível que você esteja ouvindo um chamado faz tempo e fingindo não escutar. Pode ser uma vocação esquecida, uma conversa adiada, uma mudança que só você sabe que precisa fazer. Olhar para trás com honestidade ajuda, desde que não vire tribunal. Você fez o melhor que podia com o que sabia antes. Agora sabe mais. Perdoar a sua versão antiga libera a energia que estava presa à culpa. Esse despertar não exige perfeição, só disposição para responder. Escreva hoje, em uma frase, o que a sua vida está pedindo de você e diga sim a uma parte disso.",
    perguntas: [
      "Que chamado você ignora há anos e continua voltando de tempos em tempos?",
      "O que você precisa perdoar em si para seguir com o coração mais leve?",
      "Que passo você sabe que já deveria ter dado, e o que ainda segura você?",
    ],
  },
  21: {
    mensagem:
      "Talvez você esteja chegando ao fim de uma etapa importante e já correndo para a próxima sem parar para reconhecer o caminho. Pare um instante. Olhe para quem você era quando começou e para quem é agora. Houve medo, desvios, dias de dúvida, e mesmo assim você chegou. Essa conclusão merece ser sentida, não apenas riscada da lista. Fechar um ciclo com presença é o que permite começar o próximo com mais inteireza. Hoje, escreva três coisas que essa jornada ensinou a você e celebre cada uma do seu jeito.",
    perguntas: [
      "Que etapa da sua vida se completou recentemente sem que você comemorasse?",
      "Que diferença existe entre quem você era no começo dessa jornada e quem é hoje?",
      "O que você quer levar deste ciclo para o próximo, e o que prefere deixar aqui?",
    ],
  },
};
