export type ProductLang = "pt" | "es";
export type ProductCurrency = "brl" | "usd";

export interface PreviewPage {
  title: string;
  subtitle: string;
  /** Caminho da imagem em /public/images/previews/... (opcional) */
  image?: string;
  /** Usado quando a imagem real da página ainda não foi adicionada */
  sampleLines?: string[];
}

export interface ProductReview {
  autor: string;
  perfil?: string;
  nota: number;
  data: string;
  texto: string;
  verificado: boolean;
}

export interface EbookItem {
  id: string;
  lang: ProductLang;
  titulo: string;
  subtitulo: string;
  /** v48: as cinco categorias da loja (Figma). O combo entra em Tarot. */
  categoria: "Tarot" | "Astrologia" | "Quiromancia" | "Numerologia" | "Espiritualidade";
  badge: string;
  currency: ProductCurrency;
  precoCents: number; // Em centavos (BRL: 1990 = R$ 19,90 | USD: 700 = US$ 7.00)
  precoAntigoCents: number;
  paginas: string;
  capa: string;
  hasOwnTypography: boolean;
  capaLinha1?: string;
  capaLinha2?: string;
  destaqueHero: boolean;
  resumo: string;
  descricaoCompleta: string[];
  topicos: string[];
  fichaTecnica: {
    formato: string;
    idioma: string;
    acesso: string;
    dispositivos: string;
  };
  previewPages: PreviewPage[];
  avaliacoes: ProductReview[];
  relatedIds: string[];
  /** Nome exato do PDF dentro do bucket privado "ebooks" no Supabase Storage */
  storagePath?: string;
  /** Para combos: lista de IDs de e-books liberados juntos na biblioteca do cliente */
  comboGrants?: string[];
}

/* ==========================================================================
   CATÁLOGO EM PORTUGUÊS (exibido exclusivamente quando o site está em PT)
   ========================================================================== */
export const CATALOGO_PT: EbookItem[] = [
  {
    id: "100-tiragens-tarot",
    lang: "pt",
    currency: "brl",
    titulo: "100 Tiragens Prontas de Tarot",
    subtitulo: "Esquemas práticos para abrir o baralho sem travar",
    categoria: "Tarot",
    badge: "Mais Vendido",
    precoCents: 1990,
    precoAntigoCents: 2700,
    paginas: "223 páginas ilustradas",
    capa: "/images/cover_100_tiragens.jpg",
    hasOwnTypography: true,
    destaqueHero: true,
    resumo:
      "Cem modelos de tiragens organizados por tema — amor, trabalho, dinheiro, decisões e autoconhecimento — para ler com clareza em minutos.",
    descricaoCompleta: [
      "Você já abriu o baralho e ficou sem saber exatamente qual pergunta fazer ou como posicionar as cartas na mesa? O guia 100 Tiragens Prontas de Tarot foi desenhado para eliminar esse bloqueio de uma vez por todas.",
      "São 223 páginas com diagramas limpos, índice clicável por categoria e explicação posição por posição para leituras rápidas do dia a dia, relacionamentos, carreira, finanças e autoconhecimento profundo.",
      "Com diagramação minimalista pensada tanto para leitura confortável no celular quanto para impressão, você consulta a tiragem ideal em segundos e faz leituras muito mais seguras para si ou para outras pessoas.",
    ],
    topicos: [
      "100 tiragens organizadas por tema com índice clicável interativo",
      "Diagramas visuais de 1, 3, 5 e 7 cartas com perguntas exatas por posição",
      "Capítulos dedicados a Dia a Dia, Autoconhecimento, Amor, Carreira e Decisões",
      "PDF minimalista e claro, otimizado para celular, tablet e impressão",
    ],
    fichaTecnica: {
      formato: "PDF Digital Ilustrado (223 páginas)",
      idioma: "Português (Brasil)",
      acesso: "Imediato e vitalício em Minha Conta",
      dispositivos: "Celular, tablet, computador ou impresso",
    },
    previewPages: [
      {
        title: "Índice por Categorias",
        subtitle: "Navegação rápida clicável para ir direto ao tema da leitura",
        image: "/images/previews/100_tiragens_p1.jpg",
      },
      {
        title: "Capítulo I — Dia a Dia",
        subtitle: "Tiragens rápidas para clareza imediata na rotina",
        image: "/images/previews/100_tiragens_p2.jpg",
      },
      {
        title: "Tiragem 07 — Posição por Posição",
        subtitle: "Diagrama visual + perguntas exatas de cada carta",
        image: "/images/previews/100_tiragens_p3.jpg",
      },
      {
        title: "Capítulo II — Autoconhecimento",
        subtitle: "Leituras estruturadas para mente, emoção e ação",
        image: "/images/previews/100_tiragens_p4.jpg",
      },
    ],
    avaliacoes: [
      {
        autor: "Michele Santiago",
        perfil: "Tradutora & Editora",
        nota: 5,
        data: "Dezembro de 2026",
        texto:
          "O material vai me ajudar demais nos meus estudos, sendo minimalista e claro, ajuda muito a leitura!",
        verificado: true,
      },
      {
        autor: "Camila Ferreira",
        perfil: "Estudante de Tarot",
        nota: 5,
        data: "Novembro de 2026",
        texto:
          "Eu sempre travava na hora de montar a pergunta certa. O índice clicável no celular salva muito na hora de abrir as cartas.",
        verificado: true,
      },
      {
        autor: "Renata Oliveira",
        perfil: "Taróloga iniciante",
        nota: 5,
        data: "Novembro de 2026",
        texto:
          "Layout super limpo, sem poluição visual. Uso quase todo dia para treinar leituras de 3 e 5 cartas.",
        verificado: true,
      },
    ],
    relatedIds: ["78-arcanos-tarot", "o-caminho-dos-numeros", "tarot-do-amor"],
    storagePath: "100-tiragens-prontas-de-tarot.pdf",
  },
  {
    id: "o-caminho-dos-numeros",
    lang: "pt",
    currency: "brl",
    titulo: "O Caminho dos Números",
    subtitulo: "Guia Completo de Numerologia",
    categoria: "Numerologia",
    badge: "Lançamento",
    precoCents: 1990,
    precoAntigoCents: 2700,
    paginas: "44 páginas ilustradas",
    capa: "/images/cover_caminho_numeros.jpg",
    hasOwnTypography: true,
    destaqueHero: true,
    resumo:
      "Domine a Numerologia Pitagórica e a Caldeia em um único guia visual: 5 números centrais, Números Mestres, ciclos de 9 anos, Grade 3×3 e ficha imprimível.",
    descricaoCompleta: [
      "O Caminho dos Números reúne em 44 páginas ilustradas os dois grandes sistemas da numerologia — Pitagórico (L. Dow Balliett) e Caldeu (Cheiro) — explicados em linguagem clara, prática e sem fatalismo.",
      "Você aprende passo a passo a calcular seus 5 Números Centrais (Caminho de Vida, Dia de Nascimento, Destino, Alma e Personalidade), ler Números Mestres (11, 22 e 33), compostos caldeus (10 a 52), Ciclos Pessoais de 9 anos e a Grade de Nascimento 3×3 com Flechas.",
      "O livro inclui ainda tabela de compatibilidade, ponte direta com Tarô, Cristais, Cores e Música, 2 leituras reais comentadas, plano de estudo de 7 dias e ficha de mapa numerológico pronta para imprimir.",
    ],
    topicos: [
      "Sistemas Pitagórico (1–9) e Caldeu de Cheiro (1–8) lado a lado com tabelas de referência",
      "Arquétipos completos de 1 a 9 (luz, sombra, planeta, arcano e cristal) + Mestres 11, 22 e 33",
      "Ciclos Pessoais de 9 anos, Grade de Nascimento 3×3, Flechas e tabela de compatibilidade",
      "2 exemplos completos passo a passo, resumo em 1 página e ficha de mapa para imprimir",
    ],
    fichaTecnica: {
      formato: "PDF Digital Ilustrado (44 páginas)",
      idioma: "Português (Brasil)",
      acesso: "Imediato e vitalício em Minha Conta",
      dispositivos: "Celular, tablet, computador ou impresso",
    },
    previewPages: [
      {
        title: "Índice Interativo",
        subtitle: "Navegação clicável pelos sistemas Pitagórico, Caldeu, Ciclos e Grade",
        image: "/images/previews/caminho_numeros_p1.jpg",
      },
      {
        title: "O Mapa dos Dois Sistemas",
        subtitle: "Pitagórico e Caldeu explicados lado a lado em um único relance",
        image: "/images/previews/caminho_numeros_p2.jpg",
      },
      {
        title: "Número 1 — O Pioneiro",
        subtitle: "Arquétipo na luz, na sombra, planeta, arcano, cristal e reflexão",
        image: "/images/previews/caminho_numeros_p3.jpg",
      },
      {
        title: "Ciclos Pessoais: 9 Anos",
        subtitle: "Relógio de 9 anos + cálculo de Ano, Mês e Dia Pessoal",
        image: "/images/previews/caminho_numeros_p4.jpg",
      },
    ],
    avaliacoes: [
      {
        autor: "Carla Mendonça",
        perfil: "Estudante de Tarot e Numerologia",
        nota: 5,
        data: "Dezembro de 2026",
        texto:
          "Nunca tinha visto um guia que explicasse Pitagórico e Caldeu juntos de forma tão visual. Fiz meu mapa inteiro na primeira noite!",
        verificado: true,
      },
      {
        autor: "Vanessa Ribeiro",
        perfil: "Leitora do Caminho das Cartas",
        nota: 5,
        data: "Dezembro de 2026",
        texto:
          "A página de resumo e a ficha para imprimir valem ouro. Já estou usando para cruzar com minhas tiragens de Tarot.",
        verificado: true,
      },
    ],
    relatedIds: ["o-caminho-das-maos", "100-tiragens-tarot", "78-arcanos-tarot"],
    storagePath: "o-caminho-dos-numeros.pdf",
  },
  {
    id: "o-caminho-das-maos",
    lang: "pt",
    currency: "brl",
    titulo: "O Caminho das Mãos",
    subtitulo: "Guia Completo de Quiromancia",
    categoria: "Quiromancia",
    badge: "Lançamento PT-BR",
    precoCents: 1990,
    precoAntigoCents: 2700,
    paginas: "43 páginas ilustradas",
    capa: "/images/cover_caminho_maos.jpg",
    hasOwnTypography: true,
    destaqueHero: true,
    resumo:
      "Aprenda a ler qualquer mão do zero com mapa visual completo, 4 elementos, linhas principais, 9 montes, sinais especiais e ficha de leitura imprimível.",
    descricaoCompleta: [
      "O Caminho das Mãos reúne em 43 páginas ilustradas um método visual e direto para você observar uma palma e saber exatamente por onde começar a leitura, sem textos confusos nem misticismo exagerado.",
      "Você aprende desde os 4 formatos de mão (Terra, Ar, Fogo e Água) e a leitura dos dedos até as 5 grandes linhas — Vida, Cabeça, Coração, Destino e Sol —, os 9 montes da palma e os sinais especiais que mudam a interpretação.",
      "O guia ainda traz 3 estudos de caso completos, um plano prático de 7 dias para treinar o olhar e uma ficha de leitura pronta para imprimir e usar nas suas análises.",
    ],
    topicos: [
      "O Mapa Completo da Mão com linhas e montes em um único relance",
      "Linhas da Vida, Cabeça, Coração, Destino e Sol explicadas passo a passo",
      "Os 4 elementos, leitura dos dedos, 9 montes e sinais especiais da palma",
      "Plano prático de 7 dias, 3 leituras comentadas e ficha imprimível",
    ],
    fichaTecnica: {
      formato: "PDF Digital Ilustrado (43 páginas)",
      idioma: "Português (Brasil)",
      acesso: "Imediato e vitalício em Minha Conta",
      dispositivos: "Celular, tablet, computador ou impresso",
    },
    previewPages: [
      {
        title: "Índice Completo",
        subtitle: "Estrutura passo a passo com índice clicável",
        image: "/images/previews/caminho_maos_p1.jpg",
      },
      {
        title: "O Mapa da Mão",
        subtitle: "Todas as linhas e montes reunidos em um único diagrama",
        image: "/images/previews/caminho_maos_p2.jpg",
      },
      {
        title: "Os Dedos — Detalhes da Leitura",
        subtitle: "Proporções, falanges e o que cada dedo revela",
        image: "/images/previews/caminho_maos_p3.jpg",
      },
      {
        title: "Linha do Sol e Sinais",
        subtitle: "Ilustrações reais e guia prático de interpretação",
        image: "/images/previews/caminho_maos_p4.jpg",
      },
    ],
    avaliacoes: [
      {
        autor: "Juliana Costa",
        perfil: "Leitora do Caminho das Cartas",
        nota: 5,
        data: "Dezembro de 2026",
        texto:
          "Nunca tinha estudado quiromancia e consegui identificar todas as minhas linhas na primeira leitura. O mapa da página 7 é perfeito!",
        verificado: true,
      },
      {
        autor: "Beatriz Almeida",
        perfil: "Terapeuta holística",
        nota: 5,
        data: "Dezembro de 2026",
        texto:
          "Direto ao ponto e lindíssimo visualmente. Imprimi a ficha de leitura no final para usar nos meus atendimentos.",
        verificado: true,
      },
    ],
    relatedIds: ["o-caminho-dos-numeros", "100-tiragens-tarot", "cristais-do-caminho"],
    storagePath: "o-caminho-das-maos-pt-1edicao.pdf",
  },
  {
    id: "78-arcanos-tarot",
    lang: "pt",
    currency: "brl",
    titulo: "Decifrando os 78 Arcanos na Prática",
    subtitulo: "Significados claros dos Arcanos Maiores e Menores",
    categoria: "Tarot",
    badge: "Essencial",
    precoCents: 1990,
    precoAntigoCents: 2700,
    paginas: "173 páginas ilustradas",
    capa: "/images/cover_78_arcanos.jpg",
    hasOwnTypography: true,
    destaqueHero: true,
    resumo:
      "Consulta rápida e direta de todas as 78 cartas do Tarot para interpretar amor, trabalho, conselho e energia do momento sem decoreba.",
    descricaoCompleta: [
      "Decorar o significado das 78 cartas do Tarot sem entender como aplicá-las em situações reais é o que mais atrasa quem está estudando. Decifrando os 78 Arcanos na Prática resolve isso com fichas objetivas para cada carta.",
      "Em 173 páginas organizadas de forma limpa e escaneável, você encontra os 22 Arcanos Maiores e os 56 Arcanos Menores separados por naipe, com palavras-chave, luz e sombra, leitura para amor, trabalho e conselho prático.",
      "É o companheiro perfeito para deixar aberto no celular ao lado do seu baralho — especialmente quando combinado com o guia 100 Tiragens Prontas de Tarot.",
    ],
    topicos: [
      "Todos os 22 Arcanos Maiores e 56 Arcanos Menores explicados sem enrolação",
      "Palavras-chave diretas para amor, trabalho, dinheiro e conselho",
      "Como interpretar cartas vizinhas e conectar a história da tiragem",
      "Consulta ultrarrápida no celular enquanto você lê a mesa",
    ],
    fichaTecnica: {
      formato: "PDF Digital Ilustrado (173 páginas)",
      idioma: "Português (Brasil)",
      acesso: "Imediato e vitalício em Minha Conta",
      dispositivos: "Celular, tablet, computador ou impresso",
    },
    previewPages: [
      {
        title: "Os 22 Arcanos Maiores",
        subtitle: "Jornada completa do Louco ao Mundo com leitura prática",
        sampleLines: [
          "Palavras-chave essenciais e energia central da carta",
          "Interpretação direta para Amor, Carreira e Finanças",
          "Conselho prático e ponto de atenção da leitura",
        ],
      },
      {
        title: "Naipes de Paus e Copas",
        subtitle: "Ação, criatividade, emoções e vínculos afetivos",
        sampleLines: [
          "Do Ás ao Dez + Cartas da Corte (Pajem, Cavaleiro, Rainha e Rei)",
          "Diferença clara entre cada número na evolução da história",
          "Exemplos reais de como a carta aparece em tiragens",
        ],
      },
      {
        title: "Naipes de Espadas e Ouros",
        subtitle: "Decisões mentais, clareza, trabalho e prosperidade",
        sampleLines: [
          "Como ler cartas desafiadoras sem gerar medo ou ansiedade",
          "Leitura objetiva para escolhas profissionais e materiais",
          "Combinações frequentes com Arcanos Maiores",
        ],
      },
      {
        title: "Conexão Entre Cartas",
        subtitle: "Método simples para ler a frase completa da mesa",
        sampleLines: [
          "Passo a passo para ligar 3 cartas em uma resposta fluida",
          "Como identificar bloqueios e conselhos na mesma jogada",
          "Checklist de revisão rápida para qualquer tiragem",
        ],
      },
    ],
    avaliacoes: [
      {
        autor: "Michele Santiago",
        perfil: "Tradutora & Editora",
        nota: 5,
        data: "Dezembro de 2026",
        texto:
          "O material vai me ajudar demais nos meus estudos, sendo minimalista e claro, ajuda muito a leitura!",
        verificado: true,
      },
      {
        autor: "Larissa Mendes",
        perfil: "Estudante de Tarot",
        nota: 5,
        data: "Novembro de 2026",
        texto:
          "Finalmente entendi os Arcanos Menores sem precisar ficar decorando página gigante. Super objetivo.",
        verificado: true,
      },
    ],
    relatedIds: ["100-tiragens-tarot", "tarot-do-amor", "caderno-de-tiragens"],
    storagePath: "decifrando-os-78-arcanos-na-pratica.pdf",
  },
  {
    id: "tarot-do-amor",
    lang: "pt",
    currency: "brl",
    titulo: "Tarô do Amor",
    subtitulo: "Tiragens Prontas para a Vida Real do Coração",
    categoria: "Tarot",
    badge: "Favorito",
    precoCents: 1990,
    precoAntigoCents: 2700,
    paginas: "Guia ilustrado de tiragens afetivas",
    capa: "/images/cover_tarot_amor.jpg",
    hasOwnTypography: true,
    destaqueHero: false,
    resumo:
      "Tiragens específicas para sentimentos, reencontros, reciprocidade, ciclos repetitivos e decisões afetivas com pés no chão.",
    descricaoCompleta: [
      "Leituras amorosas são as mais procuradas no Tarot — e também as que mais despertam ansiedade quando a pergunta não é bem feita. O Tarô do Amor traz tiragens maduras e claras para você enxergar a realidade afetiva sem ilusões.",
      "Reúne esquemas prontos para quem está solteiro, vivendo um novo interesse, em um relacionamento sério ou tentando entender um afastamento, sempre com foco em clareza emocional e próximos passos.",
      "Ideal tanto para suas próprias leituras quanto para atender clientes que buscam respostas diretas sobre sentimentos, reciprocidade e futuro do vínculo.",
    ],
    topicos: [
      "Jogos prontos para solteiros, casais, afastamentos e relacionamentos em dúvida",
      "Como formular perguntas amorosas com clareza sem cair em ansiedade",
      "Leituras de 3 e 5 cartas para entender intenções, sentimentos e próximos passos",
      "PDF ilustrado de consulta rápida para celular e impressão",
    ],
    fichaTecnica: {
      formato: "PDF Digital Ilustrado",
      idioma: "Português (Brasil)",
      acesso: "Imediato e vitalício em Minha Conta",
      dispositivos: "Celular, tablet, computador ou impresso",
    },
    previewPages: [
      {
        title: "O Que Essa Pessoa Sente?",
        subtitle: "Tiragem de 3 cartas para clareza emocional real",
        sampleLines: [
          "Posição 1: O que a pessoa sente de verdade hoje",
          "Posição 2: O que ela demonstra (e o que esconde)",
          "Posição 3: Tendência real para as próximas semanas",
        ],
      },
      {
        title: "Reciprocidade & Futuro",
        subtitle: "Mapa afetivo de 5 cartas para casais e vínculos",
        sampleLines: [
          "Equilíbrio entre o que você entrega e o que recebe",
          "Ponto forte do relacionamento e obstáculo atual",
          "Conselho prático para destravar a conexão",
        ],
      },
      {
        title: "Ciclos & Reencontros",
        subtitle: "Tiragens para encerrar dúvidas sobre o passado",
        sampleLines: [
          "Ainda existe caminho aberto ou o ciclo se fechou?",
          "Lição principal que essa história trouxe para você",
          "Como abrir espaço para um novo capítulo afetivo",
        ],
      },
      {
        title: "Amor Próprio & Novo Amor",
        subtitle: "Jogos para quem busca um relacionamento saudável",
        sampleLines: [
          "Qual energia você está atraindo neste momento",
          "Bloqueio inconsciente que vale observar",
          "Atitude prática para atrair conexões alinhadas",
        ],
      },
    ],
    avaliacoes: [
      {
        autor: "Fernanda Rocha",
        perfil: "Taróloga",
        nota: 5,
        data: "Dezembro de 2026",
        texto:
          "90% das minhas consultas são sobre amor e esse guia já virou meu favorito de mesa. As perguntas são super inteligentes.",
        verificado: true,
      },
      {
        autor: "Mariana Souza",
        perfil: "Leitora",
        nota: 5,
        data: "Novembro de 2026",
        texto:
          "Me ajudou a fazer leituras muito mais maduras e claras para mim mesma, sem ficar presa em ansiedade.",
        verificado: true,
      },
    ],
    relatedIds: ["100-tiragens-tarot", "78-arcanos-tarot", "cristais-do-caminho"],
    storagePath: "taro-do-amor.pdf",
  },
  {
    id: "cristais-do-caminho",
    lang: "pt",
    currency: "brl",
    titulo: "Cristais do Caminho",
    subtitulo: "O Guia das 22 Pedras da Mesa de Tarô",
    categoria: "Tarot",
    badge: "Prático",
    precoCents: 1990,
    precoAntigoCents: 2700,
    paginas: "Guia visual de 22 pedras",
    capa: "/images/cover_cristais.jpg",
    hasOwnTypography: true,
    destaqueHero: false,
    resumo:
      "Descubra como escolher, limpar e posicionar 22 pedras naturais na sua mesa de leitura para foco, proteção e clareza intuitiva.",
    descricaoCompleta: [
      "Cristais do Caminho foi criado para quem ama usar pedras naturais junto ao baralho, mas quer um guia objetivo — sem listas intermináveis de pedras impossíveis de encontrar.",
      "Você conhece em detalhes as 22 pedras essenciais ligadas aos Arcanos e à mesa de leitura: para que cada uma serve, quais podem ou não ir na água e no sol, e como combiná-las de acordo com o objetivo da sua tiragem.",
      "Em poucos minutos você monta um espaço de consulta mais focado, protegido e visualmente harmonioso.",
    ],
    topicos: [
      "Perfil prático de 22 cristais ligados à mesa de Tarot e intuição",
      "Guia seguro de limpeza e energização (o que pode e não pode ir na água/sol)",
      "Combinações prontas de cristais por tema: amor, foco, proteção e prosperidade",
      "Como posicionar as pedras ao redor do baralho e do pano de leitura",
    ],
    fichaTecnica: {
      formato: "PDF Digital Ilustrado",
      idioma: "Português (Brasil)",
      acesso: "Imediato e vitalício em Minha Conta",
      dispositivos: "Celular, tablet, computador ou impresso",
    },
    previewPages: [
      {
        title: "As 22 Pedras da Mesa",
        subtitle: "Correspondência prática com a energia dos Arcanos",
        sampleLines: [
          "Ametista, Quartzo Transparente, Citrino, Turmalina Negra e mais",
          "Função principal de cada cristal na hora da leitura",
          "Como escolher suas 3 primeiras pedras sem gastar muito",
        ],
      },
      {
        title: "Limpeza & Cuidados Seguros",
        subtitle: "Tabela rápida para não danificar suas pedras",
        sampleLines: [
          "Quais pedras podem ir na água e quais nunca devem molhar",
          "Limpeza com selenita, defumação e luz lunar",
          "Rotina simples de manutenção semanal da mesa",
        ],
      },
      {
        title: "Combinações por Objetivo",
        subtitle: "Tríades prontas para foco, amor e proteção",
        sampleLines: [
          "Trio de clareza mental para leituras longas",
          "Trio de proteção energética para atendimentos",
          "Trio de abertura intuitiva para estudos diários",
        ],
      },
      {
        title: "Montando Sua Mesa",
        subtitle: "Posicionamento prático ao redor do baralho",
        sampleLines: [
          "Onde colocar cada cristal sem atrapalhar a abertura das cartas",
          "Ritual rápido de 2 minutos antes de embaralhar",
          "Checklist visual para preparar seu espaço",
        ],
      },
    ],
    avaliacoes: [
      {
        autor: "Patrícia Lima",
        perfil: "Estudante de Tarot e Cristais",
        nota: 5,
        data: "Novembro de 2026",
        texto:
          "Adorei a parte de cuidados seguros — eu quase estraguei minha selenita na água antes de ler esse guia!",
        verificado: true,
      },
    ],
    relatedIds: ["o-caminho-das-maos", "o-caminho-dos-numeros", "100-tiragens-tarot"],
    storagePath: "cristais-do-caminho.pdf",
  },
  {
    id: "caderno-de-tiragens",
    lang: "pt",
    currency: "brl",
    titulo: "Caderno de Tiragens",
    subtitulo: "Diário de Leituras de Tarot",
    categoria: "Tarot",
    badge: "Imprimível",
    precoCents: 1990,
    precoAntigoCents: 2700,
    paginas: "Diário estruturado em PDF",
    capa: "/images/cover_caderno.jpg",
    hasOwnTypography: true,
    capaLinha1: "Caderno de",
    capaLinha2: "TIRAGENS",
    destaqueHero: false,
    resumo:
      "Registre suas jogadas, acompanhe padrões que se repetem e acelere sua evolução no Tarot com fichas limpas prontas para imprimir ou usar no tablet.",
    descricaoCompleta: [
      "Quem anota suas tiragens evolui duas vezes mais rápido no Tarot — porque passa a enxergar quais cartas se repetem e como as previsões se confirmam na prática.",
      "O Caderno de Tiragens traz fichas limpas, elegantes e pensadas para impressão econômica em casa ou encadernação, além de funcionar perfeitamente em tablets com caneta (GoodNotes, Notability, Samsung Notes).",
      "Você pode imprimir quantas páginas quiser, sempre que precisar renovar o seu diário de estudos.",
    ],
    topicos: [
      "Fichas estruturadas para carta do dia, tiragens de 3 cartas e jogos completos",
      "Campos dedicados a data, pergunta, cartas sorteadas, síntese e revisão posterior",
      "Diagramação limpa pensada para impressão econômica em A4 ou A5",
      "Compatível com aplicativos de anotação no iPad e tablet",
    ],
    fichaTecnica: {
      formato: "PDF Imprimível (uso ilimitado)",
      idioma: "Português (Brasil)",
      acesso: "Imediato e vitalício em Minha Conta",
      dispositivos: "Impressão A4/A5 ou tablet com caneta",
    },
    previewPages: [
      {
        title: "Ficha — Carta do Dia",
        subtitle: "Registro rápido matinal + revisão no fim do dia",
        sampleLines: [
          "Espaço para data, carta sorteada e palavra-chave",
          "Primeira impressão intuitiva ao abrir a carta",
          "Como a carta se manifestou na prática ao longo do dia",
        ],
      },
      {
        title: "Ficha — Tiragem de 3 Cartas",
        subtitle: "Estrutura limpa para consultas rápidas",
        sampleLines: [
          "Campo para a pergunta exata feita ao baralho",
          "3 blocos visuais para anotar cada posição",
          "Síntese final e conselho principal da mesa",
        ],
      },
      {
        title: "Ficha — Jogo Completo",
        subtitle: "Página inteira para tiragens de 5 a 7 cartas",
        sampleLines: [
          "Diagrama livre para desenhar o formato da tiragem",
          "Anotação detalhada posição por posição",
          "Espaço de acompanhamento para revisar depois de 30 dias",
        ],
      },
      {
        title: "Rastreador de Cartas Repetidas",
        subtitle: "Descubra seus padrões e cartas mais frequentes",
        sampleLines: [
          "Quadro mensal para marcar os Arcanos que mais aparecem",
          "Espaço de reflexões de fechamento do mês",
          "Design minimalista que economiza tinta na impressão",
        ],
      },
    ],
    avaliacoes: [
      {
        autor: "Aline Duarte",
        perfil: "Estudante de Tarot",
        nota: 5,
        data: "Dezembro de 2026",
        texto:
          "Imprimi 40 folhas e encadernei na gráfica do bairro — ficou lindo e super prático para acompanhar minha evolução.",
        verificado: true,
      },
    ],
    relatedIds: ["100-tiragens-tarot", "78-arcanos-tarot", "o-caminho-dos-numeros"],
    storagePath: "caderno-de-tiragens.pdf",
  },
  {
    id: "os-caminhos-da-astrologia",
    lang: "pt",
    currency: "brl",
    titulo: "Os Caminhos da Astrologia",
    subtitulo: "Introdução à Astrologia",
    categoria: "Astrologia",
    badge: "Lançamento",
    precoCents: 1990,
    precoAntigoCents: 2700,
    paginas: "44 páginas ilustradas",
    capa: "/images/cover_caminhos_astrologia.jpg",
    hasOwnTypography: true,
    destaqueHero: false,
    resumo:
      "O céu como espelho de clareza, tempo e escolha: aprenda a ler signos, planetas, casas e aspectos e faça a leitura do seu próprio mapa natal com uma fórmula simples.",
    descricaoCompleta: [
      "Os Caminhos da Astrologia é uma introdução prática em 44 páginas ilustradas. Você parte do seu próprio mapa natal (data, hora exata e cidade de nascimento) e aprende a ler o céu com uma lógica simples: o planeta diz o quê, o signo diz como, a casa diz onde e o aspecto mostra como eles conversam.",
      "O guia percorre os fundamentos (elementos, polaridades e modalidades), os 12 signos, os planetas dos luminares às oitavas superiores, as 12 casas, os aspectos principais, o trio Sol, Lua e Ascendente, as dignidades, os ângulos, os Nodos Lunares e Quíron.",
      "Na parte prática você encontra trânsitos e ciclos da Lua, sinastria, a ponte com tarô, cristais e numerologia, uma primeira leitura em 7 passos, um plano de estudo em 7 dias, duas leituras de exemplo, uma ficha de mapa natal para imprimir e um resumo em uma página.",
      "Os astros inclinam, mas não obrigam: a astrologia aqui é uma ferramenta de autoconhecimento e não substitui ajuda médica, psicológica ou jurídica.",
    ],
    topicos: [
      "A fórmula da leitura: planeta (o quê), signo (como), casa (onde) e aspecto (como conversam)",
      "Os 12 signos, os planetas e as 12 casas explicados com clareza",
      "Trio essencial Sol, Lua e Ascendente, aspectos, Nodos Lunares e Quíron",
      "Sua primeira leitura em 7 passos, plano de estudo em 7 dias e duas leituras de exemplo",
      "Ficha de mapa natal para imprimir e resumo em uma página",
    ],
    fichaTecnica: {
      formato: "PDF Digital Ilustrado (44 páginas)",
      idioma: "Português (Brasil)",
      acesso: "Imediato e vitalício em Minha Conta",
      dispositivos: "Celular, tablet, computador ou impresso",
    },
    previewPages: [
      {
        title: "Índice",
        subtitle: "Fundamentos, signos, planetas, casas, aspectos e prática",
        image: "/images/previews/caminhos_astrologia_p1.jpg",
      },
      {
        title: "O mapa do céu",
        subtitle: "Como o mapa natal é montado e o que cada parte mostra",
        image: "/images/previews/caminhos_astrologia_p2.jpg",
      },
      {
        title: "Áries e Touro",
        subtitle: "Os 12 signos, dois por página, com leitura prática",
        image: "/images/previews/caminhos_astrologia_p3.jpg",
      },
      {
        title: "Sua primeira leitura em 7 passos",
        subtitle: "Um roteiro simples para ler o seu próprio mapa",
        image: "/images/previews/caminhos_astrologia_p4.jpg",
      },
    ],
    avaliacoes: [],
    relatedIds: [
      "o-caminho-dos-numeros",
      "100-tiragens-tarot",
      "cristais-do-caminho",
    ],
    storagePath: "os-caminhos-da-astrologia.pdf",
  },
  {
    id: "o-caminho-fora-do-corpo",
    lang: "pt",
    currency: "brl",
    titulo: "O Caminho Fora do Corpo",
    subtitulo: "Guia prático de projeção astral",
    categoria: "Espiritualidade",
    badge: "Lançamento",
    precoCents: 1990,
    precoAntigoCents: 2700,
    paginas: "47 páginas ilustradas",
    capa: "/images/cover_fora_do_corpo.jpg",
    hasOwnTypography: true,
    destaqueHero: false,
    resumo:
      "Aprenda a sair do corpo com consciência, vencer o medo, não dormir no meio do caminho e lembrar de tudo ao acordar, com sete técnicas passo a passo e um plano de 30 dias.",
    descricaoCompleta: [
      "O Caminho Fora do Corpo nasceu das dúvidas reais de quem pratica: gente que saiu do corpo uma vez e nunca mais conseguiu, gente que dorme toda vez que tenta, gente que trava no medo ou esquece tudo ao acordar. Cada capítulo responde a uma dessas dificuldades.",
      "O guia explica o que é a projeção astral e como ela se diferencia do sonho lúcido e da paralisia do sono, mostra como preparar a noite, o corpo e a mente, e ensina a atravessar as vibrações e a paralisia com calma.",
      "Na parte prática você encontra sete técnicas de saída passo a passo, do acordar e voltar a deitar ao sonho lúcido, o que fazer depois que saiu, como lembrar da experiência, um plano de 30 dias, as perguntas mais comuns dos grupos, um diário de projeção para imprimir e um glossário.",
      "É uma prática de autoconhecimento feita com o corpo descansado e a mente lúcida, sem nenhuma substância, e não substitui acompanhamento médico ou psicológico.",
    ],
    topicos: [
      "O que é projeção astral e como diferenciar de sonho lúcido e paralisia do sono",
      "Como preparar a noite e atravessar as vibrações sem medo",
      "Sete técnicas de saída passo a passo, para iniciantes e intermediários",
      "Como não dormir no meio do caminho e lembrar de tudo ao acordar",
      "Plano de 30 dias, perguntas dos grupos e diário de projeção para imprimir",
    ],
    fichaTecnica: {
      formato: "PDF Digital Ilustrado (47 páginas)",
      idioma: "Português (Brasil)",
      acesso: "Imediato e vitalício em Minha Conta",
      dispositivos: "Celular, tablet, computador ou impresso",
    },
    previewPages: [
      {
        title: "O que é projeção astral",
        subtitle: "A experiência explicada sem mistério, com as diferenças para o sonho",
        image: "/images/previews/fora_do_corpo_p1.jpg",
      },
      {
        title: "Vibrações e paralisia do sono",
        subtitle: "O que você pode sentir e o que fazer na hora",
        image: "/images/previews/fora_do_corpo_p2.jpg",
      },
      {
        title: "Acordar e voltar a deitar",
        subtitle: "Sete técnicas de saída, cada uma passo a passo",
        image: "/images/previews/fora_do_corpo_p3.jpg",
      },
      {
        title: "Plano de 30 dias",
        subtitle: "Uma rotina leve que respeita o seu sono",
        image: "/images/previews/fora_do_corpo_p4.jpg",
      },
    ],
    avaliacoes: [],
    relatedIds: ["os-caminhos-da-astrologia", "cristais-do-caminho", "o-caminho-dos-numeros"],
    storagePath: "o-caminho-fora-do-corpo.pdf",
  },
  {
    id: "a-chave-pictorica-do-tarot",
    lang: "pt",
    currency: "brl",
    titulo: "A Chave Pictórica do Tarot",
    subtitulo: "O clássico de Arthur Edward Waite, com as ilustrações de Pamela Colman Smith",
    categoria: "Tarot",
    badge: "Lançamento",
    precoCents: 1990,
    precoAntigoCents: 2700,
    paginas: "154 páginas ilustradas",
    capa: "/images/cover_chave_pictorica.jpg",
    hasOwnTypography: true,
    destaqueHero: false,
    resumo:
      "O texto clássico de 1910 de Arthur Edward Waite, traduzido e reeditado pela O Caminho das Cartas, com as ilustrações originais de Pamela Colman Smith.",
    descricaoCompleta: [
      "A Chave Pictórica do Tarot é o livro que Arthur Edward Waite escreveu em 1910 para acompanhar o baralho desenhado por Pamela Colman Smith, o mesmo baralho que até hoje é a base da maioria das leituras de Tarot.",
      "Nesta edição da O Caminho das Cartas, o texto foi traduzido para o português e diagramado para ler com conforto no celular, no tablet ou impresso, com as ilustrações originais de cada carta ao lado do texto.",
      "O livro passa pela história e pelos símbolos do Tarot, descreve os 22 Arcanos Maiores e os 56 Arcanos Menores com seus significados divinatórios e termina com os métodos de leitura do próprio Waite, como a Cruz Celta.",
      "É a fonte de onde saíram muitos dos significados usados até hoje, para quem quer conhecer o Tarot pelas palavras de quem criou o baralho.",
    ],
    topicos: [
      "O texto completo de Waite traduzido para o português",
      "As 78 cartas com as ilustrações originais de Pamela Colman Smith",
      "A história e os símbolos do Tarot, contados pelo próprio autor",
      "Os significados divinatórios dos Arcanos Maiores e Menores",
      "O método da Cruz Celta e outros métodos de leitura do livro",
    ],
    fichaTecnica: {
      formato: "PDF Digital Ilustrado (154 páginas)",
      idioma: "Português (Brasil)",
      acesso: "Imediato e vitalício em Minha Conta",
      dispositivos: "Celular, tablet, computador ou impresso",
    },
    previewPages: [
      {
        title: "Sumário",
        subtitle: "O livro inteiro, em três partes, do véu dos símbolos aos métodos de leitura",
        image: "/images/previews/chave_pictorica_p1.jpg",
      },
      {
        title: "O Mago",
        subtitle: "Cada Arcano Maior com a ilustração original e o texto de Waite",
        image: "/images/previews/chave_pictorica_p2.jpg",
      },
      {
        title: "A Cruz Celta",
        subtitle: "O método de leitura do próprio Waite, com o diagrama das posições",
        image: "/images/previews/chave_pictorica_p3.jpg",
      },
      {
        title: "Arcanos Menores",
        subtitle: "As cartas da corte e os números, com os significados divinatórios",
        image: "/images/previews/chave_pictorica_p4.jpg",
      },
    ],
    avaliacoes: [],
    relatedIds: ["78-arcanos-tarot", "100-tiragens-tarot", "caderno-de-tiragens"],
    storagePath: "a-chave-pictorica-do-tarot.pdf",
  },
  {
    id: "o-tarot-dos-boemios",
    lang: "pt",
    currency: "brl",
    titulo: "O Tarot dos Boêmios",
    subtitulo: "O clássico de Papus, com os Arcanos Maiores do Tarot de Marselha",
    categoria: "Tarot",
    badge: "Lançamento",
    precoCents: 1990,
    precoAntigoCents: 2700,
    paginas: "309 páginas ilustradas",
    capa: "/images/cover_tarot_boemios.jpg",
    hasOwnTypography: true,
    destaqueHero: false,
    resumo:
      "O tratado de 1889 de Papus, traduzido na íntegra e reeditado pela O Caminho das Cartas, com os 22 Arcanos Maiores do Tarot de Marselha de Nicolas Conver (1760).",
    descricaoCompleta: [
      "O Tarot dos Boêmios é o livro que Papus publicou em Paris em 1889. Médico e um dos nomes centrais do esoterismo francês, ele quis mostrar que o Tarot inteiro, dos 22 Arcanos Maiores às 56 cartas dos Menores, segue uma só lei, a do nome sagrado Iod-Hé-Vau-Hé.",
      "Nesta edição da O Caminho das Cartas, o texto foi traduzido na íntegra a partir do original francês, conferido com a tradução inglesa de A. P. Morton, e diagramado para ler com conforto no celular, no tablet ou impresso.",
      "O livro passa pela chave geral do Tarot, pelo simbolismo de cada um dos 22 Arcanos Maiores, ilustrados com as cartas do Tarot de Marselha de Nicolas Conver, e pelas aplicações: o Tarot astronômico, o iniciático, o cabalístico e o Tarot divinatório em sete lições.",
      "É o primeiro grande tratado moderno sobre o Tarot e a base de boa parte do que se escreveu depois sobre o Tarot de Marselha, com as figuras e os diagramas originais de Papus.",
    ],
    topicos: [
      "O texto completo de Papus traduzido para o português",
      "Os 22 Arcanos Maiores do Tarot de Marselha de Nicolas Conver (1760)",
      "A chave dos Arcanos Maiores e Menores pela lei do Iod-Hé-Vau-Hé",
      "O simbolismo de cada arcano, carta por carta",
      "O Tarot divinatório em sete lições, com as figuras das tiragens",
    ],
    fichaTecnica: {
      formato: "PDF Digital Ilustrado (309 páginas)",
      idioma: "Português (Brasil)",
      acesso: "Imediato e vitalício em Minha Conta",
      dispositivos: "Celular, tablet, computador ou impresso",
    },
    previewPages: [
      {
        title: "Sumário",
        subtitle: "O livro inteiro, em três partes, da chave geral às aplicações do Tarot",
        image: "/images/previews/tarot_boemios_p1.jpg",
      },
      {
        title: "O Mago",
        subtitle: "Cada Arcano Maior com a carta de Marselha de Nicolas Conver e o texto de Papus",
        image: "/images/previews/tarot_boemios_p2.jpg",
      },
      {
        title: "Os 22 Arcanos Maiores",
        subtitle: "O Tarot de Marselha de 1760, reunido numa só página",
        image: "/images/previews/tarot_boemios_p3.jpg",
      },
      {
        title: "O Tarot Divinatório",
        subtitle: "As figuras das tiragens, explicadas lição por lição",
        image: "/images/previews/tarot_boemios_p4.jpg",
      },
    ],
    avaliacoes: [],
    relatedIds: ["a-chave-pictorica-do-tarot", "78-arcanos-tarot", "caderno-de-tiragens"],
    storagePath: "o-Tarot-dos-boemios-papus-o-caminho-das-cartas.pdf",
  },
  {
    id: "os-misterios-da-mao",
    lang: "pt",
    currency: "brl",
    titulo: "Os Mistérios da Mão",
    subtitulo: "O clássico de Desbarrolles, com as gravuras originais de 1859",
    categoria: "Quiromancia",
    badge: "Lançamento",
    precoCents: 1990,
    precoAntigoCents: 2700,
    paginas: "182 páginas ilustradas",
    capa: "/images/cover_misterios_mao.jpg",
    hasOwnTypography: true,
    destaqueHero: false,
    resumo:
      "O tratado de 1859 de Adolphe Desbarrolles, o pai da quiromancia moderna, em edição condensada da O Caminho das Cartas, com as gravuras originais.",
    descricaoCompleta: [
      "Os Mistérios da Mão é o livro que fez de Adolphe Desbarrolles o quiromante mais famoso de Paris. Publicado em 1859, ele juntou pela primeira vez a leitura do caráter pela forma da mão e dos dedos com a velha arte dos montes e das linhas, e virou a base da quiromancia moderna.",
      "Nesta edição condensada da O Caminho das Cartas, os capítulos práticos foram traduzidos do francês na íntegra: o polegar, os dedos, os tipos de mão, os montes, as linhas, os sinais, os temperamentos e a maneira de aplicar o método numa leitura.",
      "As gravuras são as da edição original de 1859, limpas e reproduzidas página a página, com as palavras em francês traduzidas nas legendas.",
      "Um clássico para quem quer ir às fontes da quiromancia, diagramado para ler com conforto no celular, no tablet ou impresso.",
    ],
    topicos: [
      "Os capítulos práticos de Desbarrolles traduzidos para o português",
      "As gravuras originais de 1859, com as legendas traduzidas",
      "Quirognomonia: o polegar, os dedos, os tipos de mão e os nós",
      "Quiromancia: os montes, as linhas e os sinais",
      "Os temperamentos, os sete pecados capitais e como aplicar o método",
    ],
    fichaTecnica: {
      formato: "PDF Digital Ilustrado (182 páginas)",
      idioma: "Português (Brasil)",
      acesso: "Imediato e vitalício em Minha Conta",
      dispositivos: "Celular, tablet, computador ou impresso",
    },
    previewPages: [
      {
        title: "Sumário",
        subtitle: "Do Prefácio ao Epílogo, a quirognomonia e a quiromancia de Desbarrolles",
        image: "/images/previews/misterios_mao_p1.jpg",
      },
      {
        title: "O mapa da mão de 1859",
        subtitle: "A gravura dos montes e das três linhas principais, com as legendas traduzidas",
        image: "/images/previews/misterios_mao_p2.jpg",
      },
      {
        title: "A mão pontuda",
        subtitle: "Cada tipo de mão e de dedo com a gravura original",
        image: "/images/previews/misterios_mao_p3.jpg",
      },
      {
        title: "A mão feliz",
        subtitle: "As linhas e os sinais explicados sobre as mãos desenhadas por Desbarrolles",
        image: "/images/previews/misterios_mao_p4.jpg",
      },
    ],
    avaliacoes: [],
    relatedIds: ["a-linguagem-da-mao", "o-caminho-das-maos"],
    storagePath: "os-misterios-da-mao-desbarrolles-o-caminho-das-cartas.pdf",
  },
  {
    id: "a-linguagem-da-mao",
    lang: "pt",
    currency: "brl",
    titulo: "A Linguagem da Mão",
    subtitulo: "O clássico de Cheiro, com as pranchas da edição de 1898",
    categoria: "Quiromancia",
    badge: "Lançamento",
    precoCents: 1990,
    precoAntigoCents: 2700,
    paginas: "143 páginas ilustradas",
    capa: "/images/cover_linguagem_mao.jpg",
    hasOwnTypography: true,
    destaqueHero: false,
    resumo:
      "O manual prático de Cheiro, o quiromante mais famoso do mundo na virada do século XX, em edição condensada da O Caminho das Cartas, com as pranchas originais.",
    descricaoCompleta: [
      "A Linguagem da Mão é o livro de maior sucesso de Cheiro, que leu as mãos de atores, escritores e políticos em Londres, Paris e Nova York. Publicado pela primeira vez em 1894, é até hoje um dos manuais de quiromancia mais conhecidos.",
      "Nesta edição condensada da O Caminho das Cartas, feita a partir da edição inglesa de 1898, a parte prática foi traduzida na íntegra: as formas das mãos e dos dedos, o polegar, as unhas, os montes, as linhas, os sinais e o sistema dos sete para calcular o tempo.",
      "As pranchas são as da edição de 1898, com os sete tipos de mão desenhados por Theo Doré e as palavras em inglês traduzidas nas legendas. No fim, uma galeria com as impressões das mãos de oito pessoas célebres, como Sarah Bernhardt e Mark Twain.",
      "Um clássico claro e direto, diagramado para ler com conforto no celular, no tablet ou impresso.",
    ],
    topicos: [
      "A parte prática de Cheiro traduzida para o português",
      "As pranchas de 1898, com os sete tipos de mão de Theo Doré",
      "Quirognomonia: as formas das mãos, o polegar, as unhas e os montes",
      "Quiromancia: as linhas, os sinais e o sistema dos sete",
      "Galeria com as mãos de Sarah Bernhardt, Mark Twain e outras celebridades",
    ],
    fichaTecnica: {
      formato: "PDF Digital Ilustrado (143 páginas)",
      idioma: "Português (Brasil)",
      acesso: "Imediato e vitalício em Minha Conta",
      dispositivos: "Celular, tablet, computador ou impresso",
    },
    previewPages: [
      {
        title: "Sumário",
        subtitle: "As duas partes do livro, da quirognomonia à quiromancia",
        image: "/images/previews/linguagem_mao_p1.jpg",
      },
      {
        title: "O mapa das linhas",
        subtitle: "As sete linhas principais e as sete menores, com os nomes em português",
        image: "/images/previews/linguagem_mao_p2.jpg",
      },
      {
        title: "A mão cônica",
        subtitle: "Os sete tipos de mão com os desenhos de Theo Doré",
        image: "/images/previews/linguagem_mao_p3.jpg",
      },
      {
        title: "Mãos famosas",
        subtitle: "A mão direita de Sir Arthur Sullivan, uma das oito impressões da galeria",
        image: "/images/previews/linguagem_mao_p4.jpg",
      },
    ],
    avaliacoes: [],
    relatedIds: ["os-misterios-da-mao", "o-caminho-das-maos"],
    storagePath: "a-linguagem-da-mao-cheiro-o-caminho-das-cartas.pdf",
  },
];

/* ==========================================================================
   CATÁLOGO EM ESPANHOL (exibido exclusivamente quando o site está em ES)
   ========================================================================== */
export const CATALOGO_ES: EbookItem[] = [
  {
    id: "100-tiradas-tarot-es",
    lang: "es",
    currency: "usd",
    titulo: "100 Tiradas de Tarot Listas para Usar",
    subtitulo: "Esquemas prácticos para abrir el mazo sin bloquearte",
    categoria: "Tarot",
    badge: "Más Vendido",
    precoCents: 700,
    precoAntigoCents: 1400,
    paginas: "223 páginas ilustradas",
    capa: "/images/cover_es_100_tiradas.jpg",
    hasOwnTypography: true,
    destaqueHero: true,
    resumo:
      "Cien tiradas listas organizadas por tema — día a día, amor, trabajo, dinero, decisiones y autoconocimiento — con diagramas visuales y preguntas exactas por posición.",
    descricaoCompleta: [
      "¿Alguna vez abriste el mazo y no supiste exactamente qué preguntar ni cómo disponer las cartas sobre la mesa? 100 Tiradas de Tarot Listas para Usar fue creado para eliminar ese bloqueo desde la primera lectura.",
      "Son 223 páginas ilustradas en español con índice interactivo por categoría, diagramas limpios de 1 a 7 cartas y la explicación posición por posición para lecturas diarias, amorosas, profesionales y espirituales.",
      "Su diseño minimalista está pensado tanto para consultar en el celular junto al mazo como para imprimir en casa y armar tu propia carpeta de estudio.",
    ],
    topicos: [
      "100 tiradas organizadas por categoría con índice interactivo clicable",
      "Diagramas visuales claros con preguntas exactas para cada carta",
      "Capítulos de Día a Día, Autoconocimiento, Amor, Trabajo, Dinero y Decisiones",
      "PDF en español optimizado para celular, tablet e impresión",
    ],
    fichaTecnica: {
      formato: "PDF Digital Ilustrado (223 páginas)",
      idioma: "Español",
      acesso: "Inmediato y de por vida en Mi Cuenta",
      dispositivos: "Celular, tablet, computadora o impreso",
    },
    previewPages: [
      {
        title: "Índice por Categorías",
        subtitle: "Navegación rápida clicable para ir directo al tema de tu lectura",
        image: "/images/previews/es_100_tiradas_p1.jpg",
      },
      {
        title: "Tirada 01 — Carta del Día",
        subtitle: "Lectura rápida de enfoque diario en 2 minutos",
        image: "/images/previews/es_100_tiradas_p2.jpg",
      },
      {
        title: "Mañana, Tarde y Noche",
        subtitle: "Diagrama visual de 3 cartas con preguntas clave",
        image: "/images/previews/es_100_tiradas_p3.jpg",
      },
      {
        title: "El Templo de Afrodita",
        subtitle: "Tirada afectiva completa para entender vínculos y sentimientos",
        image: "/images/previews/es_100_tiradas_p4.jpg",
      },
    ],
    avaliacoes: [
      {
        autor: "Sofía Morales",
        perfil: "Estudiante de Tarot",
        nota: 5,
        data: "Diciembre de 2026",
        texto:
          "Me encantó lo limpio que es el diseño. El índice en el celular me permite encontrar la tirada exacta en segundos.",
        verificado: true,
      },
      {
        autor: "Valeria Herrera",
        perfil: "Tarotista",
        nota: 5,
        data: "Diciembre de 2026",
        texto:
          "Las preguntas de cada posición son súper claras y profundas. Ya lo uso en casi todas mis consultas.",
        verificado: true,
      },
    ],
    relatedIds: [
      "descifrando-78-arcanos-es",
      "cristales-del-camino-es",
      "el-camino-de-los-numeros-es",
    ],
    storagePath: "100-tiradas-de-tarot-listas-para-usar.pdf",
  },
  {
    id: "descifrando-78-arcanos-es",
    lang: "es",
    currency: "usd",
    titulo: "Descifrando los 78 Arcanos en la Práctica",
    subtitulo: "Guía práctica de los Arcanos Mayores y Menores (Rider-Waite-Smith)",
    categoria: "Tarot",
    badge: "Esencial",
    precoCents: 700,
    precoAntigoCents: 1400,
    paginas: "173 páginas ilustradas",
    capa: "/images/cover_es_78_arcanos.jpg",
    hasOwnTypography: true,
    destaqueHero: true,
    resumo:
      "Consulta clara y directa de las 78 cartas del Tarot Rider-Waite-Smith en español: luz, sombra, amor, trabajo, dinero y consejo práctico sin memorizar de más.",
    descricaoCompleta: [
      "Memorizar el significado de las 78 cartas sin saber cómo bajarlo a la vida real es lo que más frena al estudiante de Tarot. Descifrando los 78 Arcanos en la Práctica resuelve eso con fichas claras y ordenadas para cada arcano.",
      "En 173 páginas ilustradas en español encontrarás los 22 Arcanos Mayores y los 56 Arcanos Menores separados por palo, con palabras clave, desarrollo en las áreas de la vida (amor, carrera, finanzas) y consejo directo.",
      "Es el manual ideal para tener abierto en el celular al lado de tu mazo Rider-Waite-Smith — especialmente combinado con 100 Tiradas de Tarot Listas para Usar.",
    ],
    topicos: [
      "Los 22 Arcanos Mayores y 56 Arcanos Menores explicados en español claro",
      "Lectura práctica por área: Amor, Trabajo, Dinero y Consejo de la carta",
      "Ilustraciones clásicas Rider-Waite-Smith 1910 en cada ficha",
      "Consulta rápida desde el celular o impreso sobre tu mesa de lectura",
    ],
    fichaTecnica: {
      formato: "PDF Digital Ilustrado (173 páginas)",
      idioma: "Español",
      acesso: "Inmediato y de por vida en Mi Cuenta",
      dispositivos: "Celular, tablet, computadora o impreso",
    },
    previewPages: [
      {
        title: "Índice — 22 Arcanos Mayores",
        subtitle: "Acceso rápido a cada carta de El Loco a El Mundo",
        image: "/images/previews/es_78_arcanos_p1.jpg",
      },
      {
        title: "Capítulo I — Arcanos Mayores",
        subtitle: "Estructura clara para entender el viaje del Tarot",
        image: "/images/previews/es_78_arcanos_p2.jpg",
      },
      {
        title: "Arcano 0 — El Loco",
        subtitle: "Ficha ilustrada con palabras clave, luz y sombra",
        image: "/images/previews/es_78_arcanos_p3.jpg",
      },
      {
        title: "Desarrollo en las Áreas de la Vida",
        subtitle: "Interpretación aplicada a amor, trabajo, dinero y consejo",
        image: "/images/previews/es_78_arcanos_p4.jpg",
      },
    ],
    avaliacoes: [
      {
        autor: "Lucía Fernández",
        perfil: "Estudiante de Tarot",
        nota: 5,
        data: "Diciembre de 2026",
        texto:
          "Por fin entendí los Arcanos Menores sin tener que leer textos eternos. Directo al grano y hermoso visualmente.",
        verificado: true,
      },
      {
        autor: "Gabriela Rojas",
        perfil: "Lectora",
        nota: 5,
        data: "Diciembre de 2026",
        texto:
          "Me encanta que traiga el significado separado por amor, trabajo y consejo. Lo consulto en el teléfono en cada tirada.",
        verificado: true,
      },
    ],
    relatedIds: [
      "100-tiradas-tarot-es",
      "cristales-del-camino-es",
      "el-camino-de-las-manos-es",
    ],
    storagePath: "descifrando-los-78-arcanos-en-la-practica.pdf",
  },
  {
    id: "el-camino-de-las-manos-es",
    lang: "es",
    currency: "usd",
    titulo: "El Camino de las Manos",
    subtitulo: "Guía Completa de Quiromancia",
    categoria: "Quiromancia",
    badge: "Lanzamiento",
    precoCents: 700,
    precoAntigoCents: 1400,
    paginas: "34 páginas ilustradas",
    capa: "/images/cover_es_manos.jpg",
    hasOwnTypography: true,
    destaqueHero: true,
    resumo:
      "Aprende a leer cualquier mano desde cero con el mapa visual completo, los 4 tipos de mano, dedos, líneas principales, los 9 montes, señales especiales y ficha imprimible.",
    descricaoCompleta: [
      "El Camino de las Manos reúne en 34 páginas ilustradas en español un método visual y directo para observar una palma y saber exactamente por dónde empezar la lectura.",
      "Recorrerás paso a paso los 4 tipos de mano (Tierra, Aire, Fuego y Agua), la proporción de los dedos, las grandes líneas de la palma (Vida, Cabeza, Corazón, Destino y Sol), los 9 montes y las señales especiales.",
      "Incluye ejemplos prácticos, plan de estudio y una ficha de lectura lista para imprimir y practicar desde el primer día.",
    ],
    topicos: [
      "El Mapa de la Mano con todas las líneas y montes de un solo vistazo",
      "Los Cuatro Tipos de Mano (Tierra, Aire, Fuego y Agua) y lectura de los dedos",
      "Líneas principales, los Nueve Montes y señales especiales explicados con claridad",
      "PDF en español ilustrado, ideal para celular, tablet o impresión",
    ],
    fichaTecnica: {
      formato: "PDF Digital Ilustrado (34 páginas)",
      idioma: "Español",
      acesso: "Inmediato y de por vida en Mi Cuenta",
      dispositivos: "Celular, tablet, computadora o impreso",
    },
    previewPages: [
      {
        title: "Índice Completo",
        subtitle: "Recorrido estructurado con navegación rápida",
        image: "/images/previews/es_manos_p1.jpg",
      },
      {
        title: "El Mapa de la Mano",
        subtitle: "Todas las líneas y montes reunidos en un diagrama limpio",
        image: "/images/previews/es_manos_p2.jpg",
      },
      {
        title: "Los Cuatro Tipos de Mano",
        subtitle: "Tierra, Aire, Fuego y Agua explicados visualmente",
        image: "/images/previews/es_manos_p3.jpg",
      },
      {
        title: "Los Nueve Montes",
        subtitle: "Qué revela cada relieve de la palma en la práctica",
        image: "/images/previews/es_manos_p4.jpg",
      },
    ],
    avaliacoes: [
      {
        autor: "Andrea Castillo",
        perfil: "Lectora",
        nota: 5,
        data: "Diciembre de 2026",
        texto:
          "Nunca había estudiado quiromancia y pude identificar todas mis líneas en la primera tarde. El mapa visual es increíble.",
        verificado: true,
      },
    ],
    relatedIds: [
      "el-camino-de-los-numeros-es",
      "100-tiradas-tarot-es",
      "cristales-del-camino-es",
    ],
    storagePath: "el-camino-de-las-manos-es.pdf",
  },
  {
    id: "el-camino-de-los-numeros-es",
    lang: "es",
    currency: "usd",
    titulo: "El Camino de los Números",
    subtitulo: "Guía Completa de Numerología",
    categoria: "Numerologia",
    badge: "Nuevo",
    precoCents: 700,
    precoAntigoCents: 1400,
    paginas: "44 páginas ilustradas",
    capa: "/images/cover_es_numeros.jpg",
    hasOwnTypography: true,
    destaqueHero: true,
    resumo:
      "Domina la Numerología Pitagórica y la Caldea en una sola guía visual en español: 5 números centrales, Maestros 11/22/33, ciclos de 9 años, cuadrícula 3×3 y hoja imprimible.",
    descricaoCompleta: [
      "El Camino de los Números une en 44 páginas ilustradas en español los dos grandes sistemas de la numerología — Pitagórico y Caldeo de Cheiro — explicados de forma clara, práctica y sin fatalismos.",
      "Aprenderás a calcular tus 5 Números Centrales (Camino de Vida, Día de Nacimiento, Destino, Alma y Personalidad), los Números Maestros (11, 22 y 33), compuestos caldeos (10 al 52), Ciclos Personales de 9 años y la Cuadrícula 3×3 con Flechas.",
      "Además incluye tabla de compatibilidad, puente directo con Tarot, Cristales, Colores y Música, 2 lecturas de ejemplo completas y ficha de mapa numerológico lista para imprimir.",
    ],
    topicos: [
      "Sistemas Pitagórico (1–9) y Caldeo (1–8) lado a lado con sus tablas alfabéticas",
      "Arquetipos del 1 al 9 (luz, sombra, planeta, arcano y cristal) + Maestros 11, 22 y 33",
      "Ciclos Personales de 9 años, Cuadrícula 3×3, Flechas y tabla de compatibilidad",
      "2 ejemplos paso a paso, resumen en 1 página y hoja de mapa para imprimir",
    ],
    fichaTecnica: {
      formato: "PDF Digital Ilustrado (44 páginas)",
      idioma: "Español",
      acesso: "Inmediato y de por vida en Mi Cuenta",
      dispositivos: "Celular, tablet, computadora o impreso",
    },
    previewPages: [
      {
        title: "Índice Interactivo",
        subtitle: "Navegación rápida por ambos sistemas, ciclos y cuadrícula",
        image: "/images/previews/es_numeros_p1.jpg",
      },
      {
        title: "El Mapa de los Dos Sistemas",
        subtitle: "Pitagórico y Caldeo comparados de un solo vistazo",
        image: "/images/previews/es_numeros_p2.jpg",
      },
      {
        title: "Número 1 — El Pionero",
        subtitle: "Luz, sombra, planeta regente, arcano afín y cristal",
        image: "/images/previews/es_numeros_p3.jpg",
      },
      {
        title: "Ciclos Personales: 9 Años",
        subtitle: "Reloj de 9 años y cálculo de Año, Mes y Día Personal",
        image: "/images/previews/es_numeros_p4.jpg",
      },
    ],
    avaliacoes: [
      {
        autor: "Mariana Delgado",
        perfil: "Terapeuta holística",
        nota: 5,
        data: "Diciembre de 2026",
        texto:
          "Clarísimo y completísimo. Poder cruzar Pitagórico y Caldeo en el mismo manual y tener la hoja para imprimir es un lujo.",
        verificado: true,
      },
    ],
    relatedIds: [
      "el-camino-de-las-manos-es",
      "100-tiradas-tarot-es",
      "descifrando-78-arcanos-es",
    ],
    storagePath: "el-camino-de-los-numeros.pdf",
  },
  {
    id: "cristales-del-camino-es",
    lang: "es",
    currency: "usd",
    titulo: "Cristales del Camino",
    subtitulo: "La Guía de las 22 Piedras de la Mesa de Tarot",
    categoria: "Tarot",
    badge: "Práctico",
    precoCents: 700,
    precoAntigoCents: 1400,
    paginas: "58 páginas ilustradas",
    capa: "/images/cover_es_cristales.jpg",
    hasOwnTypography: true,
    destaqueHero: false,
    resumo:
      "Conoce las 22 piedras esenciales para tu mesa de Tarot con fotografías reales, arcano afín, ritual rápido antes de barajar y guía segura de limpieza y cuidados.",
    descricaoCompleta: [
      "Cristales del Camino reúne en 58 páginas ilustradas con fotografías reales las 22 piedras más útiles para acompañar tu mazo de Tarot, sin listas interminables imposibles de conseguir.",
      "Cada piedra cuenta con ficha visual completa: propósito en la mesa, arcano mayor afín, ritual rápido de activación, combinaciones por objetivo y cuidados seguros (qué piedras pueden o no ir al agua y al sol).",
      "En pocos minutos aprenderás a armar una mesa de lectura más protegida, enfocada y armónica.",
    ],
    topicos: [
      "Fichas con fotografías reales de las 22 piedras de la mesa de Tarot",
      "Arcano afín, ritual rápido de 2 minutos y cómo armar tu mesa paso a paso",
      "Guía segura de limpieza energética (agua, sol, selenita y sahumerio)",
      "Combinaciones listas para intuición, enfoque, amor y protección",
    ],
    fichaTecnica: {
      formato: "PDF Digital Ilustrado (58 páginas)",
      idioma: "Español",
      acesso: "Inmediato y de por vida en Mi Cuenta",
      dispositivos: "Celular, tablet, computadora o impreso",
    },
    previewPages: [
      {
        title: "Lo que vas a encontrar",
        subtitle: "Cómo usar las 22 piedras junto a tu mazo de Tarot",
        image: "/images/previews/es_cristales_p1.jpg",
      },
      {
        title: "Armando la Mesa",
        subtitle: "Posicionamiento práctico alrededor del tapete y el mazo",
        image: "/images/previews/es_cristales_p2.jpg",
      },
      {
        title: "Aventurina Verde",
        subtitle: "Fotografía real, arcano afín, ritual y cuidados seguros",
        image: "/images/previews/es_cristales_p3.jpg",
      },
      {
        title: "Amatista",
        subtitle: "Claridad intuitiva, enfoque mental y protección en la lectura",
        image: "/images/previews/es_cristales_p4.jpg",
      },
    ],
    avaliacoes: [
      {
        autor: "Paula Navarro",
        perfil: "Estudiante de Tarot",
        nota: 5,
        data: "Diciembre de 2026",
        texto:
          "Las fotos reales y la tabla de cuidados seguros son geniales. Me ayudó a armar mi mesa de Tarot sin gastar de más.",
        verificado: true,
      },
    ],
    relatedIds: [
      "100-tiradas-tarot-es",
      "descifrando-78-arcanos-es",
      "el-camino-de-las-manos-es",
    ],
    storagePath: "cristales-del-camino.pdf",
  },
  {
    id: "los-caminos-de-la-astrologia-es",
    lang: "es",
    currency: "usd",
    titulo: "Los Caminos de la Astrología",
    subtitulo: "Introducción a la Astrología",
    categoria: "Astrologia",
    badge: "Lanzamiento",
    precoCents: 700,
    precoAntigoCents: 1400,
    paginas: "44 páginas ilustradas",
    capa: "/images/cover_es_astrologia.jpg",
    hasOwnTypography: true,
    destaqueHero: false,
    resumo:
      "El cielo como espejo de claridad, tiempo y elección: aprende a leer signos, planetas, casas y aspectos y haz la lectura de tu propia carta natal con una fórmula simple.",
    descricaoCompleta: [
      "Los Caminos de la Astrología es una introducción práctica en 44 páginas ilustradas. Partes de tu propia carta natal (fecha, hora exacta y ciudad de nacimiento) y aprendes a leer el cielo con una lógica simple: el planeta dice qué, el signo dice cómo, la casa dice dónde y el aspecto muestra cómo conversan.",
      "La guía recorre los fundamentos (elementos, polaridades y modalidades), los 12 signos, los planetas desde las luminarias hasta las octavas superiores, las 12 casas, los aspectos principales, el trío Sol, Luna y Ascendente, las dignidades, los ángulos, los Nodos Lunares y Quirón.",
      "En la parte práctica encuentras tránsitos y ciclos de la Luna, sinastría, el puente con tarot, cristales y numerología, una primera lectura en 7 pasos, un plan de estudio de 7 días, dos lecturas de ejemplo, una ficha de carta natal para imprimir y un resumen en una página.",
      "Los astros inclinan, pero no obligan: aquí la astrología es una herramienta de autoconocimiento y no sustituye la ayuda médica, psicológica o legal.",
    ],
    topicos: [
      "La fórmula de lectura: planeta (qué), signo (cómo), casa (dónde) y aspecto (cómo conversan)",
      "Los 12 signos, los planetas y las 12 casas explicados con claridad",
      "Trío esencial Sol, Luna y Ascendente, aspectos, Nodos Lunares y Quirón",
      "Tu primera lectura en 7 pasos, plan de estudio de 7 días y dos lecturas de ejemplo",
      "Ficha de carta natal para imprimir y resumen en una página",
    ],
    fichaTecnica: {
      formato: "PDF Digital Ilustrado (44 páginas)",
      idioma: "Español",
      acesso: "Inmediato y de por vida en Mi Cuenta",
      dispositivos: "Celular, tablet, computadora o impreso",
    },
    previewPages: [
      {
        title: "Índice",
        subtitle: "Fundamentos, signos, planetas, casas, aspectos y práctica",
        image: "/images/previews/es_astrologia_p1.jpg",
      },
      {
        title: "El mapa del cielo",
        subtitle: "Cómo se arma la carta natal y qué muestra cada parte",
        image: "/images/previews/es_astrologia_p2.jpg",
      },
      {
        title: "Aries y Tauro",
        subtitle: "Los 12 signos, dos por página, con lectura práctica",
        image: "/images/previews/es_astrologia_p3.jpg",
      },
      {
        title: "Tu primera lectura en 7 pasos",
        subtitle: "Una guía simple para leer tu propia carta",
        image: "/images/previews/es_astrologia_p4.jpg",
      },
    ],
    avaliacoes: [],
    relatedIds: [
      "el-camino-de-los-numeros-es",
      "100-tiradas-tarot-es",
      "cristales-del-camino-es",
    ],
    storagePath: "los-caminos-de-la-astrologia.pdf",
  },
  {
    id: "el-camino-fuera-del-cuerpo-es",
    lang: "es",
    currency: "usd",
    titulo: "El Camino Fuera del Cuerpo",
    subtitulo: "Guía práctica de proyección astral",
    categoria: "Espiritualidade",
    badge: "Lanzamiento",
    precoCents: 700,
    precoAntigoCents: 1400,
    paginas: "47 páginas ilustradas",
    capa: "/images/cover_es_fuera_del_cuerpo.jpg",
    hasOwnTypography: true,
    destaqueHero: false,
    resumo:
      "Aprende a salir del cuerpo con conciencia, vencer el miedo, no dormirte a mitad del camino y recordar todo al despertar, con siete técnicas paso a paso y un plan de 30 días.",
    descricaoCompleta: [
      "El Camino Fuera del Cuerpo nació de las dudas reales de quien practica: personas que salieron del cuerpo una vez y nunca más lo lograron, personas que se duermen cada vez que lo intentan, personas que se frenan por el miedo u olvidan todo al despertar. Cada capítulo responde a una de esas dificultades.",
      "La guía explica qué es la proyección astral y en qué se diferencia del sueño lúcido y de la parálisis del sueño, muestra cómo preparar la noche, el cuerpo y la mente, y enseña a atravesar las vibraciones y la parálisis con calma.",
      "En la parte práctica encuentras siete técnicas de salida paso a paso, desde despertar y volver a acostarse hasta el sueño lúcido, qué hacer después de salir, cómo recordar la experiencia, un plan de 30 días, las preguntas más comunes de los grupos, un diario de proyección para imprimir y un glosario.",
      "Es una práctica de autoconocimiento que se hace con el cuerpo descansado y la mente lúcida, sin ninguna sustancia, y no sustituye el acompañamiento médico ni psicológico.",
    ],
    topicos: [
      "Qué es la proyección astral y cómo distinguirla del sueño lúcido y la parálisis del sueño",
      "Cómo preparar la noche y atravesar las vibraciones sin miedo",
      "Siete técnicas de salida paso a paso, para principiantes e intermedios",
      "Cómo no dormirte a mitad del camino y recordar todo al despertar",
      "Plan de 30 días, preguntas de los grupos y diario de proyección para imprimir",
    ],
    fichaTecnica: {
      formato: "PDF Digital Ilustrado (47 páginas)",
      idioma: "Español",
      acesso: "Inmediato y de por vida en Mi Cuenta",
      dispositivos: "Celular, tablet, computadora o impreso",
    },
    previewPages: [
      {
        title: "Qué es la proyección astral",
        subtitle: "La experiencia explicada sin misterio, con sus diferencias con el sueño",
        image: "/images/previews/es_fuera_del_cuerpo_p1.jpg",
      },
      {
        title: "Vibraciones y parálisis del sueño",
        subtitle: "Lo que puedes sentir y qué hacer en el momento",
        image: "/images/previews/es_fuera_del_cuerpo_p2.jpg",
      },
      {
        title: "Despertar y volver a acostarse",
        subtitle: "Siete técnicas de salida, cada una paso a paso",
        image: "/images/previews/es_fuera_del_cuerpo_p3.jpg",
      },
      {
        title: "Plan de 30 días",
        subtitle: "Una rutina ligera que respeta tu sueño",
        image: "/images/previews/es_fuera_del_cuerpo_p4.jpg",
      },
    ],
    avaliacoes: [],
    relatedIds: [
      "los-caminos-de-la-astrologia-es",
      "cristales-del-camino-es",
      "el-camino-de-los-numeros-es",
    ],
    storagePath: "el-camino-fuera-del-cuerpo.pdf",
  },
  {
    id: "cuaderno-de-tiradas-es",
    lang: "es",
    currency: "usd",
    titulo: "Cuaderno de Tiradas",
    subtitulo: "Diario de lecturas de tarot para imprimir",
    categoria: "Tarot",
    badge: "Imprimible",
    precoCents: 700,
    precoAntigoCents: 1400,
    paginas: "82 páginas para imprimir",
    capa: "/images/cover_es_cuaderno.jpg",
    hasOwnTypography: true,
    destaqueHero: false,
    resumo:
      "Registra tus preguntas, las cartas que salieron, la fase de la luna y lo que pasó después, con fichas limpias listas para imprimir o usar en la tablet.",
    descricaoCompleta: [
      "Quien anota sus tiradas aprende más rápido, porque empieza a ver qué cartas se repiten y cómo se confirman las lecturas en la vida real.",
      "El Cuaderno de Tiradas trae 20 lecturas completas. Cada una tiene una página de apertura con fecha, día de la semana, fase de la luna, pregunta, tirada usada, hasta 10 cartas, interpretación y un espacio para anotar lo que pasó después, más tres páginas rayadas para tus notas.",
      "El diseño es limpio, con letra grande y buen contraste, pensado para imprimir en casa en A4 o para usar en la tablet con lápiz (GoodNotes, Notability, Samsung Notes). Puedes imprimir las páginas cuantas veces quieras.",
    ],
    topicos: [
      "20 lecturas: una página de apertura y tres páginas de notas para cada una",
      "Campos para fecha, día de la semana, fase de la luna, pregunta y tirada usada",
      "Espacio para hasta 10 cartas, interpretación y lo que pasó después",
      "Formato A4 para imprimir o usar en la tablet con lápiz",
    ],
    fichaTecnica: {
      formato: "PDF para imprimir (82 páginas, uso ilimitado)",
      idioma: "Español",
      acesso: "Inmediato y de por vida en Mi Cuenta",
      dispositivos: "Impresión A4 o tablet con lápiz",
    },
    previewPages: [
      {
        title: "Página de apertura",
        subtitle: "Fecha, fase de la luna, pregunta, cartas e interpretación",
        image: "/images/previews/es_cuaderno_p1.jpg",
      },
      {
        title: "Páginas de notas",
        subtitle: "Tres páginas rayadas para cada lectura",
        image: "/images/previews/es_cuaderno_p2.jpg",
      },
      {
        title: "Lee primero",
        subtitle: "Cómo usar tu cuaderno",
        image: "/images/previews/es_cuaderno_p3.jpg",
      },
    ],
    avaliacoes: [],
    relatedIds: [
      "100-tiradas-tarot-es",
      "descifrando-78-arcanos-es",
      "cristales-del-camino-es",
    ],
    storagePath: "cuaderno-de-tiradas.pdf",
  },
  {
    id: "la-clave-pictorica-del-tarot-es",
    lang: "es",
    currency: "usd",
    titulo: "La Clave Pictórica del Tarot",
    subtitulo: "El clásico de Arthur Edward Waite, con las ilustraciones de Pamela Colman Smith",
    categoria: "Tarot",
    badge: "Lanzamiento",
    precoCents: 700,
    precoAntigoCents: 1400,
    paginas: "155 páginas ilustradas",
    capa: "/images/cover_es_clave_pictorica.jpg",
    hasOwnTypography: true,
    destaqueHero: false,
    resumo:
      "El texto clásico de 1910 de Arthur Edward Waite, traducido y reeditado por O Caminho das Cartas, con las ilustraciones originales de Pamela Colman Smith.",
    descricaoCompleta: [
      "La Clave Pictórica del Tarot es el libro que Arthur Edward Waite escribió en 1910 para acompañar el mazo dibujado por Pamela Colman Smith, el mismo mazo que hasta hoy es la base de la mayoría de las lecturas de Tarot.",
      "En esta edición de O Caminho das Cartas, el texto fue traducido al español y diagramado para leer con comodidad en el celular, la tablet o impreso, con las ilustraciones originales de cada carta junto al texto.",
      "El libro recorre la historia y los símbolos del Tarot, describe los 22 Arcanos Mayores y los 56 Arcanos Menores con sus significados adivinatorios y termina con los métodos de lectura del propio Waite, como la Cruz Celta.",
      "Es la fuente de donde salieron muchos de los significados que se usan hasta hoy, para quien quiere conocer el Tarot con las palabras de quien creó el mazo.",
    ],
    topicos: [
      "El texto completo de Waite traducido al español",
      "Las 78 cartas con las ilustraciones originales de Pamela Colman Smith",
      "La historia y los símbolos del Tarot, contados por el propio autor",
      "Los significados adivinatorios de los Arcanos Mayores y Menores",
      "El método de la Cruz Celta y otros métodos de lectura del libro",
    ],
    fichaTecnica: {
      formato: "PDF Digital Ilustrado (155 páginas)",
      idioma: "Español",
      acesso: "Inmediato y de por vida en Mi Cuenta",
      dispositivos: "Celular, tablet, computadora o impreso",
    },
    previewPages: [
      {
        title: "Índice",
        subtitle: "El libro completo, en tres partes, del velo de los símbolos a los métodos de lectura",
        image: "/images/previews/es_clave_pictorica_p1.jpg",
      },
      {
        title: "El Mago",
        subtitle: "Cada Arcano Mayor con la ilustración original y el texto de Waite",
        image: "/images/previews/es_clave_pictorica_p2.jpg",
      },
      {
        title: "La Cruz Celta",
        subtitle: "El método de lectura del propio Waite, con el diagrama de las posiciones",
        image: "/images/previews/es_clave_pictorica_p3.jpg",
      },
      {
        title: "Arcanos Menores",
        subtitle: "Las cartas de la corte y los números, con sus significados adivinatorios",
        image: "/images/previews/es_clave_pictorica_p4.jpg",
      },
    ],
    avaliacoes: [],
    relatedIds: ["descifrando-78-arcanos-es", "100-tiradas-tarot-es", "cuaderno-de-tiradas-es"],
    storagePath: "la-clave-pictorica-del-tarot.pdf",
  },
  {
    id: "el-tarot-de-los-bohemios-es",
    lang: "es",
    currency: "usd",
    titulo: "El Tarot de los Bohemios",
    subtitulo: "El clásico de Papus, con los Arcanos Mayores del Tarot de Marsella",
    categoria: "Tarot",
    badge: "Lanzamiento",
    precoCents: 700,
    precoAntigoCents: 1400,
    paginas: "312 páginas ilustradas",
    capa: "/images/cover_es_tarot_bohemios.jpg",
    hasOwnTypography: true,
    destaqueHero: false,
    resumo:
      "El tratado de 1889 de Papus, traducido íntegramente y reeditado por O Caminho das Cartas, con los 22 Arcanos Mayores del Tarot de Marsella de Nicolas Conver (1760).",
    descricaoCompleta: [
      "El Tarot de los Bohemios es el libro que Papus publicó en París en 1889. Médico y uno de los nombres centrales del esoterismo francés, quiso mostrar que todo el Tarot, de los 22 Arcanos Mayores a las 56 cartas de los Menores, sigue una sola ley, la del nombre sagrado Iod-He-Vau-He.",
      "En esta edición de O Caminho das Cartas, el texto fue traducido íntegramente, cotejado con el original francés y con la traducción inglesa de A. P. Morton, y diagramado para leer con comodidad en el celular, la tablet o impreso.",
      "El libro recorre la clave general del Tarot, el simbolismo de cada uno de los 22 Arcanos Mayores, ilustrados con las cartas del Tarot de Marsella de Nicolas Conver, y sus aplicaciones: el Tarot astronómico, el iniciático, el cabalístico y el Tarot adivinatorio en siete lecciones.",
      "Es el primer gran tratado moderno sobre el Tarot y la base de buena parte de lo que se escribió después sobre el Tarot de Marsella, con las figuras y los diagramas originales de Papus.",
    ],
    topicos: [
      "El texto completo de Papus traducido al español",
      "Los 22 Arcanos Mayores del Tarot de Marsella de Nicolas Conver (1760)",
      "La clave de los Arcanos Mayores y Menores según la ley del Iod-He-Vau-He",
      "El simbolismo de cada arcano, carta por carta",
      "El Tarot adivinatorio en siete lecciones, con las figuras de las tiradas",
    ],
    fichaTecnica: {
      formato: "PDF Digital Ilustrado (312 páginas)",
      idioma: "Español",
      acesso: "Inmediato y de por vida en Mi Cuenta",
      dispositivos: "Celular, tablet, computadora o impreso",
    },
    previewPages: [
      {
        title: "Índice",
        subtitle: "El libro completo, en tres partes, de la clave general a las aplicaciones del Tarot",
        image: "/images/previews/es_tarot_bohemios_p1.jpg",
      },
      {
        title: "El Mago",
        subtitle: "Cada Arcano Mayor con la carta de Marsella de Nicolas Conver y el texto de Papus",
        image: "/images/previews/es_tarot_bohemios_p2.jpg",
      },
      {
        title: "Los 22 Arcanos Mayores",
        subtitle: "El Tarot de Marsella de 1760, reunido en una sola página",
        image: "/images/previews/es_tarot_bohemios_p3.jpg",
      },
      {
        title: "El Tarot Adivinatorio",
        subtitle: "Las figuras de las tiradas, explicadas lección por lección",
        image: "/images/previews/es_tarot_bohemios_p4.jpg",
      },
    ],
    avaliacoes: [],
    relatedIds: ["la-clave-pictorica-del-tarot-es", "descifrando-78-arcanos-es", "cuaderno-de-tiradas-es"],
    storagePath: "el-tarot-de-los-bohemios-papus-o-caminho-das-cartas.pdf",
  },
];

/* ==========================================================================
   COMBOS (PT e ES separados)
   ========================================================================== */
export const COMBO_ESPECIAL: EbookItem = {
  id: "combo-2-ebooks-caderno",
  lang: "pt",
  currency: "brl",
  titulo: "Combo: 2 E-books + 1 Caderno de Anotações para Imprimir",
  subtitulo: "100 Tiragens + 78 Arcanos + Caderno de Tiragens",
  categoria: "Tarot",
  badge: "Melhor Custo-Benefício",
  precoCents: 5490,
  precoAntigoCents: 7300,
  paginas: "3 PDFs completos",
  capa: "/images/cover_100_tiragens.jpg",
  hasOwnTypography: true,
  destaqueHero: false,
  resumo:
    "O combo ideal para estudar, praticar e registrar todas as suas leituras com desconto especial.",
  descricaoCompleta: [
    "O combo mais completo da loja reúne nossos dois guias fundamentais de Tarot junto com o Caderno de Tiragens pronto para imprimir.",
    "Em um único pagamento você libera imediatamente na sua biblioteca os 3 PDFs completos para consultar no celular ou imprimir.",
  ],
  topicos: [
    "100 Tiragens Prontas de Tarot (PDF — 223 páginas)",
    "Decifrando os 78 Arcanos na Prática (PDF — 173 páginas)",
    "Caderno de Tiragens pronto para imprimir (PDF)",
  ],
  fichaTecnica: {
    formato: "3 PDFs Digitais Completos",
    idioma: "Português (Brasil)",
    acesso: "Imediato e vitalício em Minha Conta",
    dispositivos: "Celular, tablet, computador ou impresso",
  },
  previewPages: [
    {
      title: "100 Tiragens — Índice",
      subtitle: "Navegação rápida por tema",
      image: "/images/previews/100_tiragens_p1.jpg",
    },
    {
      title: "100 Tiragens — Diagramas",
      subtitle: "Posição por posição",
      image: "/images/previews/100_tiragens_p3.jpg",
    },
  ],
  avaliacoes: [
    {
      autor: "Michele Santiago",
      perfil: "Tradutora & Editora",
      nota: 5,
      data: "Dezembro de 2026",
      texto:
        "O material vai me ajudar demais nos meus estudos, sendo minimalista e claro, ajuda muito a leitura!",
      verificado: true,
    },
  ],
  relatedIds: ["o-caminho-dos-numeros", "o-caminho-das-maos", "tarot-do-amor"],
  comboGrants: ["100-tiragens-tarot", "78-arcanos-tarot", "caderno-de-tiragens"],
};

export const COMBO_ESPECIAL_ES: EbookItem = {
  id: "combo-tarot-es",
  lang: "es",
  currency: "usd",
  titulo: "Combo Tarot Completo: 100 Tiradas + 78 Arcanos + Cristales del Camino",
  subtitulo: "3 guías ilustradas en español con acceso inmediato",
  categoria: "Tarot",
  badge: "Mejor Relación Calidad-Precio",
  precoCents: 1700,
  precoAntigoCents: 2100,
  paginas: "3 PDFs completos en español",
  capa: "/images/cover_es_100_tiradas.jpg",
  hasOwnTypography: true,
  destaqueHero: false,
  resumo:
    "Llévate nuestras tres guías clave de Tarot en español en un solo pago y recíbelas desbloqueadas al instante en tu biblioteca.",
  descricaoCompleta: [
    "El combo más completo de la tienda en español reúne 100 Tiradas de Tarot Listas para Usar, Descifrando los 78 Arcanos en la Práctica y Cristales del Camino.",
    "Con un solo pago desbloqueas los 3 PDFs ilustrados en Mi Cuenta para leer en el celular o imprimir cuando quieras.",
  ],
  topicos: [
    "100 Tiradas de Tarot Listas para Usar (PDF — 223 páginas)",
    "Descifrando los 78 Arcanos en la Práctica (PDF — 173 páginas)",
    "Cristales del Camino — 22 Piedras de la Mesa de Tarot (PDF — 58 páginas)",
  ],
  fichaTecnica: {
    formato: "3 PDFs Digitales Completos",
    idioma: "Español",
    acesso: "Inmediato y de por vida en Mi Cuenta",
    dispositivos: "Celular, tablet, computadora o impreso",
  },
  previewPages: [
    {
      title: "100 Tiradas — Índice",
      subtitle: "Navegación rápida por tema",
      image: "/images/previews/es_100_tiradas_p1.jpg",
    },
    {
      title: "78 Arcanos — Fichas ilustradas",
      subtitle: "Significados prácticos por área",
      image: "/images/previews/es_78_arcanos_p3.jpg",
    },
  ],
  avaliacoes: [
    {
      autor: "Sofía Morales",
      perfil: "Estudiante de Tarot",
      nota: 5,
      data: "Diciembre de 2026",
      texto:
        "Tener las 100 tiradas, los 78 arcanos y la guía de cristales juntos en español hace toda la diferencia en la mesa.",
      verificado: true,
    },
  ],
  relatedIds: ["el-camino-de-los-numeros-es", "el-camino-de-las-manos-es"],
  comboGrants: [
    "100-tiradas-tarot-es",
    "descifrando-78-arcanos-es",
    "cristales-del-camino-es",
  ],
};

/** Alias de compatibilidade (catálogo PT) */
export const CATALOGO_EBOOKS: EbookItem[] = CATALOGO_PT;

/** Todos os e-books individuais (PT + ES) para geração de rotas e sitemap */
export const ALL_EBOOKS: EbookItem[] = [...CATALOGO_PT, ...CATALOGO_ES];

/** Todos os produtos vendáveis (e-books PT + ES + Combos PT e ES) */
export const ALL_PRODUCTS: EbookItem[] = [
  ...ALL_EBOOKS,
  COMBO_ESPECIAL,
  COMBO_ESPECIAL_ES,
];

export function getCatalogByLang(lang: ProductLang): EbookItem[] {
  return lang === "es" ? CATALOGO_ES : CATALOGO_PT;
}

export function getComboByLang(lang: ProductLang): EbookItem {
  return lang === "es" ? COMBO_ESPECIAL_ES : COMBO_ESPECIAL;
}

export function findProductById(id: string): EbookItem | undefined {
  return ALL_PRODUCTS.find((p) => p.id === id);
}

export function formatBRL(cents: number): string {
  return "R$ " + (cents / 100).toFixed(2).replace(".", ",");
}

export function formatPrice(
  cents: number,
  currency: ProductCurrency = "brl"
): string {
  if (currency === "usd") {
    return "US$ " + (cents / 100).toFixed(2);
  }
  return formatBRL(cents);
}

export function getDiscountPercent(book: EbookItem): number {
  if (!book.precoAntigoCents || book.precoAntigoCents <= book.precoCents) return 0;
  return Math.round(
    ((book.precoAntigoCents - book.precoCents) / book.precoAntigoCents) * 100
  );
}
