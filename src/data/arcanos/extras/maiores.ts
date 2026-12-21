import type { CombinacoesCarta } from "../types";

// Textos originais. Combinações mais buscadas de cada Arcano Maior (5 por carta)
// e o significado de cada carta como arcano pessoal, em PT (Brasil) e ES (neutro).
export const COMBINACOES_MAIORES: Record<number, CombinacoesCarta> = {
  0: {
    pt: [
      { com: 1, texto: "Um começo com ferramentas na mão. A coragem de arriscar encontra a habilidade de fazer acontecer, ótimo sinal para lançar um projeto ou dar o primeiro passo. No amor, mostra iniciativa: alguém decide se aproximar com leveza e intenção clara." },
      { com: 21, texto: "Fim de um ciclo e início de outro ao mesmo tempo. Você conclui uma etapa importante e já sente o chamado para a próxima aventura, como uma viagem, uma mudança ou um novo estudo. No amor, pede renovar a relação com experiências novas." },
      { com: 6, texto: "Paixão espontânea e escolha feita com o coração. A dupla fala de um encontro inesperado ou de uma decisão afetiva tomada no impulso. Vale aproveitar a leveza, mas olhe para o que você realmente deseja antes de mergulhar de cabeça." },
      { com: 13, texto: "Quando algo termina, abre espaço para um salto no desconhecido. Essa combinação mostra uma transformação profunda seguida de um recomeço do zero: mudar de cidade, de área ou de estilo de vida. No amor, um capítulo fecha para outro começar sem bagagem." },
      { com: 17, texto: "Fé no caminho e liberdade para segui-lo. Depois de um período difícil, você volta a sonhar e se permite tentar algo novo sem medo de errar. No amor, indica esperança renovada e abertura para conhecer alguém com o coração leve." },
    ],
    es: [
      { com: 1, texto: "Un comienzo con herramientas en la mano. El valor de arriesgarte se une a la habilidad para concretar, buena señal para lanzar un proyecto o dar el primer paso. En el amor, muestra iniciativa: alguien decide acercarse con ligereza e intención clara." },
      { com: 21, texto: "Final de un ciclo e inicio de otro al mismo tiempo. Cierras una etapa importante y ya sientes el llamado de la próxima aventura, como un viaje, una mudanza o un nuevo estudio. En el amor, pide renovar la relación con experiencias nuevas." },
      { com: 6, texto: "Pasión espontánea y una elección hecha con el corazón. La combinación habla de un encuentro inesperado o de una decisión afectiva tomada por impulso. Disfruta la ligereza, pero mira lo que realmente deseas antes de lanzarte sin pensar." },
      { com: 13, texto: "Cuando algo termina, se abre espacio para un salto a lo desconocido. Esta combinación muestra una transformación profunda seguida de un nuevo comienzo desde cero: cambiar de ciudad, de área o de estilo de vida. En el amor, un capítulo se cierra para que otro empiece sin equipaje." },
      { com: 17, texto: "Fe en el camino y libertad para seguirlo. Después de un periodo difícil, vuelves a soñar y te permites intentar algo nuevo sin miedo a equivocarte. En el amor, indica esperanza renovada y apertura para conocer a alguien con el corazón ligero." },
    ],
  },
  1: {
    pt: [
      { com: 0, texto: "Ideia nova pronta para sair do papel. Aqui a habilidade vem primeiro e a ousadia completa: você sabe o que fazer e só precisa confiar para começar. No amor, indica conquista criativa, com charme, conversa boa e disposição para arriscar." },
      { com: 2, texto: "Ação e intuição trabalhando juntas. Você tem recursos para agir, mas a melhor jogada vem de ouvir o que sente por dentro antes de falar. Boa dupla para estudos, escrita e projetos criativos. No amor, há atração com algo ainda não dito." },
      { com: 19, texto: "Talento em evidência e resultado à vista. É uma das combinações mais animadoras para trabalho, entrevistas e apresentações, porque une competência e reconhecimento. No amor, mostra alegria, sinceridade e vontade de assumir a relação sem esconder nada." },
      { com: 15, texto: "Cuidado com o poder de persuasão. A dupla pode indicar manipulação, promessas sedutoras ou o uso do talento para interesses pouco honestos, seus ou de alguém próximo. No amor, a atração é intensa, mas vale checar se as intenções são reais." },
      { com: 7, texto: "Iniciativa com direção definida. Você sabe o que quer e tem energia para chegar lá depressa, ideal para negociar, empreender ou tirar um plano da gaveta. No amor, alguém toma a frente e mostra com atitudes o que sente." },
    ],
    es: [
      { com: 0, texto: "Una idea nueva lista para salir del papel. Aquí la habilidad va primero y la audacia completa: sabes qué hacer y solo necesitas confiar para empezar. En el amor, indica una conquista creativa, con encanto, buena conversación y ganas de arriesgar." },
      { com: 2, texto: "Acción e intuición trabajando juntas. Tienes recursos para actuar, pero la mejor jugada viene de escuchar lo que sientes antes de hablar. Buena combinación para estudios, escritura y proyectos creativos. En el amor, hay atracción con algo que todavía no se dice." },
      { com: 19, texto: "Talento a la vista y resultados claros. Es una de las combinaciones más alentadoras para el trabajo, las entrevistas y las presentaciones, porque une capacidad y reconocimiento. En el amor, muestra alegría, sinceridad y ganas de asumir la relación sin esconder nada." },
      { com: 15, texto: "Cuidado con el poder de persuasión. La combinación puede indicar manipulación, promesas seductoras o el uso del talento para fines poco honestos, tuyos o de alguien cercano. En el amor, la atracción es intensa, pero conviene revisar si las intenciones son reales." },
      { com: 7, texto: "Iniciativa con un rumbo definido. Sabes lo que quieres y tienes energía para llegar rápido, ideal para negociar, emprender o sacar un plan del cajón. En el amor, alguien toma la delantera y demuestra con hechos lo que siente." },
    ],
  },
  2: {
    pt: [
      { com: 1, texto: "Saber guardado que pede para ser usado. Você percebe mais do que diz, e agora pode transformar essa percepção em ação concreta. No trabalho, favorece pesquisa e estratégia. No amor, mostra um interesse silencioso que está prestes a se revelar." },
      { com: 18, texto: "Intuição muito aguçada, mas também muita névoa. Sonhos, pressentimentos e sinais pedem atenção, só que nem tudo está claro ainda. Evite decisões apressadas e anote o que sente. No amor, há segredos ou sentimentos que ninguém colocou em palavras." },
      { com: 3, texto: "O lado receptivo e o lado criador do feminino se encontram. A combinação favorece gestar ideias com calma até que estejam maduras para crescer. Ótima para projetos artísticos e cuidado consigo. No amor, pede ternura, paciência e escuta verdadeira." },
      { com: 9, texto: "Silêncio, estudo e busca interior. É hora de se recolher um pouco para entender o que está acontecendo, longe do barulho e das opiniões alheias. Boa fase para ler, meditar e refletir. No amor, pede tempo antes de qualquer decisão." },
      { com: 5, texto: "Conhecimento interior e ensinamento tradicional lado a lado. Você pode buscar um mestre, um curso ou uma prática espiritual que dê forma ao que já intui. A dupla favorece estudos sérios. No amor, fala de valores parecidos e compromisso refletido." },
    ],
    es: [
      { com: 1, texto: "Un saber guardado que pide ser usado. Percibes más de lo que dices, y ahora puedes convertir esa percepción en acción concreta. En el trabajo, favorece la investigación y la estrategia. En el amor, muestra un interés silencioso a punto de revelarse." },
      { com: 18, texto: "Intuición muy despierta, pero también mucha niebla. Sueños, presentimientos y señales piden atención, aunque no todo está claro todavía. Evita decisiones apresuradas y anota lo que sientes. En el amor, hay secretos o sentimientos que nadie ha puesto en palabras." },
      { com: 3, texto: "El lado receptivo y el lado creador de lo femenino se encuentran. La combinación favorece gestar ideas con calma hasta que estén maduras para crecer. Muy buena para proyectos artísticos y para cuidarte. En el amor, pide ternura, paciencia y escucha verdadera." },
      { com: 9, texto: "Silencio, estudio y búsqueda interior. Es momento de recogerte un poco para entender lo que pasa, lejos del ruido y de las opiniones ajenas. Buena etapa para leer, meditar y reflexionar. En el amor, pide tiempo antes de cualquier decisión." },
      { com: 5, texto: "Conocimiento interior y enseñanza tradicional, lado a lado. Puedes buscar un maestro, un curso o una práctica espiritual que dé forma a lo que ya intuyes. La combinación favorece los estudios serios. En el amor, habla de valores parecidos y de un compromiso meditado." },
    ],
  },
  3: {
    pt: [
      { com: 4, texto: "Cuidado e estrutura em equilíbrio. Uma dupla clássica de casal, família e negócio estável: criatividade com organização, afeto com responsabilidade. Favorece planejar a casa, o orçamento ou um projeto a dois. No amor, indica parceria madura e protetora." },
      { com: 2, texto: "Criar a partir da intuição. Suas ideias nascem de dentro, e esta combinação pede que você confie nelas e lhes dê tempo para crescer. Boa para arte, escrita e autocuidado. No amor, mostra afeto profundo, que se expressa mais em gestos do que em palavras." },
      { com: 6, texto: "Romance em plena florescência. A atração vem acompanhada de carinho, prazer e vontade de construir algo bonito junto. Para quem está só, favorece um encontro afetuoso. Para casais, indica fase de harmonia, sensualidade e escolhas feitas com o coração." },
      { com: 19, texto: "Abundância e alegria em dobro. A combinação fala de projetos que dão frutos, de casa cheia e de momentos felizes com quem você ama. Em família, pode trazer boas notícias. No amor, mostra calor, generosidade e uma relação que faz bem." },
      { com: 13, texto: "Algo precisa terminar para que algo novo floresça. A combinação mostra uma transformação fértil: encerrar um projeto, uma fase ou um hábito abre terreno para crescer de outra forma. No amor, a relação muda de forma e pode renascer mais verdadeira." },
    ],
    es: [
      { com: 4, texto: "Cuidado y estructura en equilibrio. Una combinación clásica de pareja, familia y negocio estable: creatividad con orden, afecto con responsabilidad. Favorece planificar la casa, el presupuesto o un proyecto en común. En el amor, indica una unión madura y protectora." },
      { com: 2, texto: "Crear desde la intuición. Tus ideas nacen de adentro, y esta combinación te pide confiar en ellas y darles tiempo para crecer. Buena para el arte, la escritura y el autocuidado. En el amor, muestra un afecto profundo que se expresa más en gestos que en palabras." },
      { com: 6, texto: "Un romance en plena floración. La atracción llega con cariño, placer y ganas de construir algo bonito juntos. Si estás sin pareja, favorece un encuentro afectuoso. En una relación, indica una etapa de armonía, sensualidad y elecciones hechas con el corazón." },
      { com: 19, texto: "Abundancia y alegría por partida doble. La combinación habla de proyectos que dan frutos, de casa llena y de momentos felices con quienes amas. En la familia, puede traer buenas noticias. En el amor, muestra calidez, generosidad y una relación que te hace bien." },
      { com: 13, texto: "Algo tiene que terminar para que algo nuevo florezca. La combinación muestra una transformación fértil: cerrar un proyecto, una etapa o un hábito abre terreno para crecer de otra forma. En el amor, la relación cambia de forma y puede renacer más auténtica." },
    ],
  },
  4: {
    pt: [
      { com: 3, texto: "Autoridade que sabe cuidar. A dupla une firmeza e afeto, ótima para família, liderança e negócios que precisam de base sólida e calor humano. No amor, indica um casal que se complementa: um organiza, o outro nutre, e os dois crescem." },
      { com: 5, texto: "Regras, tradição e instituições em destaque. Pode envolver empresa, governo, escola ou religião, e pede respeito aos procedimentos. Favorece contratos, cargos formais e decisões seguras. No amor, aponta para compromisso oficial, casamento ou uma relação bem tradicional." },
      { com: 7, texto: "Comando e conquista. Você tem disciplina para traçar um plano e força para executá-lo, o que favorece promoções, metas ambiciosas e disputas. Só cuide para não atropelar ninguém. No amor, alguém decidido, que gosta de estar no controle." },
      { com: 11, texto: "Ordem, lei e decisões firmes. Essa combinação aparece muito em questões legais, contratos, documentos e acordos formais, e pede organização e honestidade. Quem age com retidão tende a se sair bem. No amor, regras claras e responsabilidade de ambos." },
      { com: 16, texto: "Estruturas rígidas que balançam. Algo que parecia sólido, como um cargo, uma regra ou uma hierarquia, pode ruir de repente, especialmente se havia controle demais. A lição é reconstruir com mais flexibilidade. No amor, autoritarismo gera rompimentos." },
    ],
    es: [
      { com: 3, texto: "Autoridad que sabe cuidar. La combinación une firmeza y afecto, ideal para la familia, el liderazgo y los negocios que necesitan una base sólida y calidez humana. En el amor, indica una pareja que se complementa: uno organiza, el otro nutre, y ambos crecen." },
      { com: 5, texto: "Reglas, tradición e instituciones en primer plano. Puede involucrar una empresa, el gobierno, una escuela o la religión, y pide respetar los procedimientos. Favorece contratos, cargos formales y decisiones seguras. En el amor, apunta a un compromiso oficial, matrimonio o una relación muy tradicional." },
      { com: 7, texto: "Mando y conquista. Tienes disciplina para trazar un plan y fuerza para llevarlo a cabo, lo que favorece ascensos, metas ambiciosas y competencias. Solo cuida de no pasar por encima de nadie. En el amor, alguien decidido, al que le gusta tener el control." },
      { com: 11, texto: "Orden, ley y decisiones firmes. Esta combinación aparece mucho en asuntos legales, contratos, documentos y acuerdos formales, y pide organización y honestidad. Quien actúa con rectitud suele salir bien parado. En el amor, reglas claras y responsabilidad de ambas partes." },
      { com: 16, texto: "Estructuras rígidas que se tambalean. Algo que parecía sólido, como un cargo, una regla o una jerarquía, puede caer de repente, sobre todo si había demasiado control. La lección es reconstruir con más flexibilidad. En el amor, el autoritarismo provoca rupturas." },
    ],
  },
  5: {
    pt: [
      { com: 6, texto: "Escolha afetiva com compromisso. É uma das combinações mais ligadas a casamento, noivado ou união oficial, unindo desejo e valores compartilhados. Fora do amor, fala de alinhar decisões com aquilo em que você acredita. Ouça sua consciência ao escolher." },
      { com: 4, texto: "Tradição com autoridade. A dupla reforça regras, hierarquias e caminhos já testados, o que favorece carreiras em instituições e decisões conservadoras. Pode faltar espaço para o novo. No amor, pede estabilidade, acordos claros e respeito aos papéis de cada um." },
      { com: 2, texto: "Ensinamento externo e sabedoria interna. Você aprende tanto com professores e tradições quanto com a própria voz interior, e a combinação pede que as duas fontes conversem. Ótima para estudos espirituais. No amor, conexão de valores e confiança mútua." },
      { com: 15, texto: "Regras que aprisionam em vez de orientar. A dupla mostra culpa, dogmas, pressão do grupo ou obrigações que perderam o sentido. É hora de questionar o que você segue por medo. No amor, relação mantida só por aparência ou costume." },
      { com: 21, texto: "Formatura, certificação ou reconhecimento oficial. A combinação fala de completar um aprendizado e receber o mérito por ele, dentro de uma instituição ou comunidade. Também favorece cerimônias. No amor, pode indicar um compromisso formal que fecha um ciclo bonito." },
    ],
    es: [
      { com: 6, texto: "Una elección afectiva con compromiso. Es una de las combinaciones más ligadas al matrimonio, el compromiso o la unión oficial, porque une deseo y valores compartidos. Fuera del amor, habla de alinear decisiones con aquello en lo que crees. Escucha tu conciencia al elegir." },
      { com: 4, texto: "Tradición con autoridad. La combinación refuerza reglas, jerarquías y caminos ya probados, lo que favorece carreras en instituciones y decisiones conservadoras. Puede faltar espacio para lo nuevo. En el amor, pide estabilidad, acuerdos claros y respeto por el papel de cada uno." },
      { com: 2, texto: "Enseñanza externa y sabiduría interna. Aprendes tanto de maestros y tradiciones como de tu propia voz interior, y la combinación pide que ambas fuentes dialoguen. Muy buena para estudios espirituales. En el amor, conexión de valores y confianza mutua." },
      { com: 15, texto: "Reglas que encierran en lugar de guiar. La combinación muestra culpa, dogmas, presión del grupo u obligaciones que perdieron sentido. Es momento de cuestionar lo que sigues por miedo. En el amor, una relación sostenida solo por apariencia o por costumbre." },
      { com: 21, texto: "Graduación, certificación o reconocimiento oficial. La combinación habla de completar un aprendizaje y recibir el mérito por él, dentro de una institución o comunidad. También favorece las ceremonias. En el amor, puede indicar un compromiso formal que cierra un ciclo hermoso." },
    ],
  },
  6: {
    pt: [
      { com: 15, texto: "Desejo intenso que pode virar prisão. A combinação mostra uma atração forte, às vezes obsessiva, ciúme, dependência emocional ou uma tentação difícil de recusar. Pergunte-se se a escolha é livre. Fora do amor, fala de hábitos e acordos que amarram." },
      { com: 37, texto: "Conexão recíproca e sincera. É uma das combinações mais românticas do tarô: atração, afinidade e vontade de estar junto de verdade. Pode indicar início de namoro ou reconciliação. Fora do amor, mostra parcerias equilibradas e acordos feitos com confiança." },
      { com: 16, texto: "Uma escolha que abala tudo. A combinação pode mostrar uma revelação na relação, um término repentino ou uma paixão que vira sua vida de cabeça para baixo. Por mais difícil que pareça, ela tira do caminho o que não era verdadeiro." },
      { com: 13, texto: "Fim de um ciclo afetivo e chance de escolher de novo. Uma relação pode terminar ou se transformar profundamente, deixando para trás padrões antigos. Fora do amor, indica uma decisão que encerra uma fase. Respeite o luto e siga com consciência." },
      { com: 5, texto: "Amor que busca oficialização. A dupla aponta para noivado, casamento ou compromisso diante da família e da comunidade. Também fala de escolher com base em valores, não só em impulso. Em outras áreas, indica parcerias formais e alianças duradouras." },
    ],
    es: [
      { com: 15, texto: "Un deseo intenso que puede volverse prisión. La combinación muestra una atracción fuerte, a veces obsesiva, celos, dependencia emocional o una tentación difícil de rechazar. Pregúntate si la elección es libre. Fuera del amor, habla de hábitos y acuerdos que atan." },
      { com: 37, texto: "Conexión recíproca y sincera. Es una de las combinaciones más románticas del tarot: atracción, afinidad y ganas reales de estar juntos. Puede indicar el inicio de un noviazgo o una reconciliación. Fuera del amor, muestra sociedades equilibradas y acuerdos hechos con confianza." },
      { com: 16, texto: "Una elección que lo sacude todo. La combinación puede mostrar una revelación en la relación, una ruptura repentina o una pasión que pone tu vida de cabeza. Por difícil que parezca, quita del camino lo que no era auténtico." },
      { com: 13, texto: "Fin de un ciclo afectivo y oportunidad de elegir de nuevo. Una relación puede terminar o transformarse profundamente, dejando atrás patrones antiguos. Fuera del amor, indica una decisión que cierra una etapa. Respeta el duelo y sigue con conciencia." },
      { com: 5, texto: "Un amor que busca formalizarse. La combinación apunta a un compromiso, matrimonio o promesa ante la familia y la comunidad. También habla de elegir según tus valores y no solo por impulso. En otras áreas, indica sociedades formales y alianzas duraderas." },
    ],
  },
  7: {
    pt: [
      { com: 8, texto: "Determinação com domínio próprio. Você avança rápido sem perder o controle das emoções, o que torna esta dupla excelente para competições, desafios e metas difíceis. A vitória vem pela persistência gentil. No amor, superar obstáculos juntos fortalece o vínculo." },
      { com: 4, texto: "Disciplina a serviço da conquista. Com planejamento e firmeza, você assume a direção de um projeto ou ganha espaço na carreira. Favorece liderança, empreendimentos e mudanças bem calculadas. No amor, mostra alguém decidido, mas que precisa ouvir mais o parceiro." },
      { com: 16, texto: "Pressa demais pode causar uma freada brusca. A combinação alerta para planos atropelados, conflitos ou um imprevisto que obriga a mudar a rota. Revise o caminho antes de acelerar. No amor, uma relação conduzida no impulso pode passar por um choque." },
      { com: 10, texto: "Movimento rápido e virada de sorte. As coisas começam a andar, muitas vezes com viagens, mudanças ou oportunidades que surgem de repente. Aproveite o embalo, mas mantenha o volante firme. No amor, um encontro ou reencontro pode acontecer de modo inesperado." },
      { com: 19, texto: "Vitória clara e merecida. Seu esforço ganha visibilidade, e a dupla favorece aprovações, conquistas profissionais e viagens felizes. É um ótimo sinal para quem está batalhando por um objetivo. No amor, alegria, confiança e passos firmes rumo ao futuro." },
    ],
    es: [
      { com: 8, texto: "Determinación con dominio propio. Avanzas rápido sin perder el control de tus emociones, lo que hace de esta combinación una gran aliada para competencias, desafíos y metas difíciles. La victoria llega con persistencia amable. En el amor, superar obstáculos juntos fortalece el vínculo." },
      { com: 4, texto: "Disciplina al servicio de la conquista. Con planificación y firmeza, tomas el mando de un proyecto o ganas espacio en tu carrera. Favorece el liderazgo, los emprendimientos y los cambios bien calculados. En el amor, muestra a alguien decidido que necesita escuchar más a su pareja." },
      { com: 16, texto: "Demasiada prisa puede provocar un frenazo brusco. La combinación advierte sobre planes apresurados, conflictos o un imprevisto que obliga a cambiar de ruta. Revisa el camino antes de acelerar. En el amor, una relación llevada por impulso puede pasar por un choque." },
      { com: 10, texto: "Movimiento rápido y un giro de suerte. Las cosas empiezan a avanzar, muchas veces con viajes, mudanzas u oportunidades que surgen de repente. Aprovecha el impulso, pero mantén firme el volante. En el amor, un encuentro o reencuentro puede darse de manera inesperada." },
      { com: 19, texto: "Una victoria clara y merecida. Tu esfuerzo gana visibilidad, y la combinación favorece aprobaciones, logros profesionales y viajes felices. Es una muy buena señal si estás luchando por un objetivo. En el amor, alegría, confianza y pasos firmes hacia el futuro." },
    ],
  },
  8: {
    pt: [
      { com: 7, texto: "Força interior e direção externa caminham juntas. Você tem coragem para enfrentar o desafio e foco para não se perder no caminho. Ótima combinação para recomeços e disputas. No amor, paciência e iniciativa equilibradas levam a relação adiante." },
      { com: 15, texto: "Domar o que prende você. A combinação mostra uma luta entre impulso e autocontrole, seja diante de um hábito, de uma tentação ou de uma relação desgastante. Você tem recursos para vencer com calma e firmeza. No amor, desejo intenso que pede limites." },
      { com: 11, texto: "Coragem para fazer o que é certo. A dupla une firmeza emocional e senso de justiça, ideal para resolver conflitos, defender seus direitos ou tomar uma decisão difícil com serenidade. No amor, relação madura, com equilíbrio entre afeto e responsabilidade." },
      { com: 19, texto: "Confiança em alta e energia contagiante. Você se sente capaz e as pessoas percebem isso, o que favorece liderança, exposição e projetos pessoais. É uma combinação muito positiva para a autoestima. No amor, mostra carinho generoso, paixão saudável e bom humor." },
      { com: 16, texto: "Firmeza no meio da tempestade. Algo pode desabar de repente, mas esta dupla mostra que você tem coragem e equilíbrio para atravessar o momento sem perder o eixo. O susto passa. No amor, crises testam a relação e revelam sua solidez real." },
    ],
    es: [
      { com: 7, texto: "La fuerza interior y la dirección externa van de la mano. Tienes valor para enfrentar el desafío y enfoque para no perderte en el camino. Muy buena combinación para nuevos comienzos y competencias. En el amor, paciencia e iniciativa equilibradas hacen avanzar la relación." },
      { com: 15, texto: "Domar lo que te ata. La combinación muestra una lucha entre el impulso y el autocontrol, ya sea frente a un hábito, una tentación o una relación desgastante. Tienes recursos para vencer con calma y firmeza. En el amor, un deseo intenso que pide límites." },
      { com: 11, texto: "Valor para hacer lo correcto. La combinación une firmeza emocional y sentido de justicia, ideal para resolver conflictos, defender tus derechos o tomar una decisión difícil con serenidad. En el amor, una relación madura, con equilibrio entre afecto y responsabilidad." },
      { com: 19, texto: "Confianza en alto y energía contagiosa. Te sientes capaz y la gente lo nota, lo que favorece el liderazgo, la visibilidad y los proyectos personales. Es una combinación muy positiva para la autoestima. En el amor, muestra cariño generoso, pasión sana y buen humor." },
      { com: 16, texto: "Firmeza en medio de la tormenta. Algo puede derrumbarse de repente, pero esta combinación muestra que tienes valor y equilibrio para atravesar el momento sin perder tu centro. El susto pasa. En el amor, las crisis ponen a prueba la relación y revelan su solidez real." },
    ],
  },
  9: {
    pt: [
      { com: 2, texto: "Recolhimento profundo e intuição afinada. A combinação pede silêncio, estudo e tempo sozinho para ouvir as respostas que já estão dentro de você. Favorece caminhos espirituais e pesquisas. No amor, pode indicar uma pausa ou alguém reservado, difícil de decifrar." },
      { com: 18, texto: "Busca interior em meio a incertezas. Você atravessa um período confuso e precisa da própria luz para enxergar o caminho, sem se deixar levar por medos ou boatos. Vá devagar. No amor, dúvidas e distância pedem conversas sinceras, não suposições." },
      { com: 13, texto: "Uma fase de introspecção que leva a uma mudança profunda. Depois de refletir bastante, você entende que precisa encerrar algo, seja um trabalho, um hábito ou uma visão de si. No amor, pode indicar um afastamento necessário para recomeçar." },
      { com: 6, texto: "Escolha amorosa que exige reflexão. Antes de decidir, você precisa entender o que realmente quer, longe da pressão dos outros. A dupla também pode mostrar um relacionamento com distância ou alguém que prefere ir devagar. Respeite seu próprio tempo." },
      { com: 17, texto: "Depois do recolhimento, a esperança volta. A combinação mostra alívio emocional, fé renovada e clareza sobre seus sonhos após um tempo de reflexão. Ótima para recomeços espirituais. No amor, abertura gradual para confiar de novo, sem pressa." },
    ],
    es: [
      { com: 2, texto: "Recogimiento profundo e intuición afinada. La combinación pide silencio, estudio y tiempo a solas para escuchar las respuestas que ya están dentro de ti. Favorece los caminos espirituales y la investigación. En el amor, puede indicar una pausa o a alguien reservado, difícil de descifrar." },
      { com: 18, texto: "Búsqueda interior en medio de la incertidumbre. Atraviesas un periodo confuso y necesitas tu propia luz para ver el camino, sin dejarte llevar por miedos o rumores. Ve despacio. En el amor, las dudas y la distancia piden conversaciones sinceras, no suposiciones." },
      { com: 13, texto: "Una etapa de introspección que lleva a un cambio profundo. Después de reflexionar mucho, entiendes que necesitas cerrar algo, sea un trabajo, un hábito o una forma de verte. En el amor, puede indicar un alejamiento necesario para empezar de nuevo." },
      { com: 6, texto: "Una elección amorosa que exige reflexión. Antes de decidir, necesitas entender qué quieres realmente, lejos de la presión de los demás. La combinación también puede mostrar una relación a distancia o a alguien que prefiere ir despacio. Respeta tu propio tiempo." },
      { com: 17, texto: "Después del recogimiento, vuelve la esperanza. La combinación muestra alivio emocional, fe renovada y claridad sobre tus sueños tras un tiempo de reflexión. Muy buena para nuevos comienzos espirituales. En el amor, una apertura gradual para volver a confiar, sin prisa." },
    ],
  },
  10: {
    pt: [
      { com: 16, texto: "Reviravolta forte e inesperada. A combinação mostra mudanças que chegam sem pedir licença, derrubando planos e abrindo caminhos que você não imaginava. Não dá para controlar tudo, mas dá para se adaptar. No amor, uma surpresa muda o rumo da relação." },
      { com: 13, texto: "Fim de ciclo que já estava escrito. Algo se encerra naturalmente para que a vida siga girando, seja um emprego, uma fase ou uma forma de viver. Aceitar facilita a transição. No amor, uma relação muda de patamar ou chega ao fim." },
      { com: 21, texto: "Um ciclo se completa no momento certo. A combinação é muito positiva para conclusões, viagens, oportunidades internacionais e colheita de resultados. A sorte favorece quem fez a sua parte. No amor, fase de realização e de planos que se encaixam." },
      { com: 11, texto: "O que vai, volta. A dupla fala de carma no sentido de causa e efeito: as consequências das suas escolhas aparecem agora, e uma decisão pode mudar o rumo dos acontecimentos. Aja com honestidade. No amor, a relação recebe o que foi plantado." },
      { com: 19, texto: "Maré de sorte e boas oportunidades. A combinação indica uma fase leve, com portas se abrindo, convites e resultados acima do esperado. Aproveite para agir enquanto o vento está a favor. No amor, encontros felizes e momentos de pura alegria." },
    ],
    es: [
      { com: 16, texto: "Un vuelco fuerte e inesperado. La combinación muestra cambios que llegan sin pedir permiso, derribando planes y abriendo caminos que no imaginabas. No puedes controlarlo todo, pero sí adaptarte. En el amor, una sorpresa cambia el rumbo de la relación." },
      { com: 13, texto: "Un fin de ciclo que ya estaba escrito. Algo se cierra de forma natural para que la vida siga girando, sea un empleo, una etapa o una forma de vivir. Aceptarlo facilita la transición. En el amor, una relación cambia de nivel o llega a su fin." },
      { com: 21, texto: "Un ciclo se completa en el momento justo. La combinación es muy positiva para cierres, viajes, oportunidades internacionales y cosechar resultados. La suerte favorece a quien hizo su parte. En el amor, una etapa de realización y de planes que encajan." },
      { com: 11, texto: "Lo que va, vuelve. La combinación habla del karma como causa y efecto: las consecuencias de tus elecciones aparecen ahora, y una decisión puede cambiar el rumbo de los hechos. Actúa con honestidad. En el amor, la relación recibe lo que se sembró." },
      { com: 19, texto: "Racha de suerte y buenas oportunidades. La combinación indica una etapa ligera, con puertas que se abren, invitaciones y resultados por encima de lo esperado. Aprovecha para actuar mientras el viento sopla a favor. En el amor, encuentros felices y momentos de pura alegría." },
    ],
  },
  11: {
    pt: [
      { com: 20, texto: "Decisão final e acerto de contas. A combinação aparece em processos, avaliações e escolhas que encerram uma questão de vez. É hora de assumir responsabilidades e virar a página. No amor, uma conversa definitiva esclarece o futuro da relação." },
      { com: 10, texto: "Consequências em movimento. As escolhas do passado começam a dar retorno, e a dupla mostra que a vida está reequilibrando a balança. Uma decisão importante pode surgir de repente. No amor, o destino coloca as cartas na mesa e pede honestidade." },
      { com: 6, texto: "Escolher com o coração e com a razão. A combinação pede uma decisão afetiva justa, considerando seus valores e o bem de todos os envolvidos. Também pode falar de acordos de casal ou de oficializar uma união. Seja fiel ao que sente." },
      { com: 16, texto: "A verdade vem à tona de forma abrupta. A combinação pode indicar uma revelação, uma decisão inesperada ou consequências que chegam todas de uma vez. Por mais desconfortável que seja, ela limpa o terreno. No amor, uma mentira descoberta muda tudo." },
      { com: 4, texto: "Lei, contratos e autoridade em cena. A dupla favorece assuntos burocráticos, documentos, negociações formais e decisões de quem tem poder. Organize papéis e prazos. No amor, pede acordos claros, responsabilidade e divisão justa de tarefas e decisões." },
    ],
    es: [
      { com: 20, texto: "Decisión final y ajuste de cuentas. La combinación aparece en procesos, evaluaciones y elecciones que cierran un asunto de una vez. Es momento de asumir responsabilidades y pasar la página. En el amor, una conversación definitiva aclara el futuro de la relación." },
      { com: 10, texto: "Consecuencias en movimiento. Las elecciones del pasado empiezan a dar fruto, y la combinación muestra que la vida está reequilibrando la balanza. Una decisión importante puede surgir de repente. En el amor, el destino pone las cartas sobre la mesa y pide honestidad." },
      { com: 6, texto: "Elegir con el corazón y con la razón. La combinación pide una decisión afectiva justa, que tenga en cuenta tus valores y el bien de todas las personas involucradas. También puede hablar de acuerdos de pareja o de formalizar una unión. Sé fiel a lo que sientes." },
      { com: 16, texto: "La verdad sale a la luz de forma abrupta. La combinación puede indicar una revelación, una decisión inesperada o consecuencias que llegan todas juntas. Por incómoda que sea, limpia el terreno. En el amor, una mentira descubierta lo cambia todo." },
      { com: 4, texto: "Ley, contratos y autoridad en escena. La combinación favorece trámites, documentos, negociaciones formales y decisiones de quien tiene poder. Organiza papeles y plazos. En el amor, pide acuerdos claros, responsabilidad y un reparto justo de tareas y decisiones." },
    ],
  },
  12: {
    pt: [
      { com: 13, texto: "Pausa que prepara uma transformação. Algo está parado porque precisa terminar, e a combinação pede que você solte o controle e aceite o fim de uma fase. A espera tem sentido. No amor, uma relação em suspenso caminha para uma definição." },
      { com: 16, texto: "O que estava travado se rompe de repente. Depois de um período de espera ou estagnação, um acontecimento brusco força o movimento. Pode assustar, mas liberta. Olhe a situação por outro ângulo. No amor, um impasse termina de forma inesperada." },
      { com: 9, texto: "Tempo de pausa e reflexão profunda. Nada precisa ser decidido agora: a combinação favorece observar, estudar e mudar o ponto de vista antes de agir. Ótima para retiros e autoconhecimento. No amor, indica distância temporária ou falta de definição." },
      { com: 15, texto: "Sensação de não ter saída. A dupla mostra sacrifícios que não fazem mais sentido, dependências ou situações em que você aceita pouco por medo. A chave está em perceber que pode escolher diferente. No amor, um apego que paralisa." },
      { com: 6, texto: "Escolha amorosa adiada. Você ou a outra pessoa hesitam, e a relação fica em suspenso enquanto alguém decide. A combinação pede paciência e um novo olhar sobre o que você deseja. Às vezes, ceder um pouco revela o caminho certo." },
    ],
    es: [
      { com: 13, texto: "Una pausa que prepara una transformación. Algo está detenido porque necesita terminar, y la combinación te pide soltar el control y aceptar el fin de una etapa. La espera tiene sentido. En el amor, una relación en suspenso avanza hacia una definición." },
      { com: 16, texto: "Lo que estaba trabado se rompe de repente. Después de un periodo de espera o estancamiento, un hecho brusco obliga a moverse. Puede asustar, pero libera. Mira la situación desde otro ángulo. En el amor, un estancamiento termina de manera inesperada." },
      { com: 9, texto: "Tiempo de pausa y reflexión profunda. No hace falta decidir nada ahora: la combinación favorece observar, estudiar y cambiar el punto de vista antes de actuar. Muy buena para retiros y autoconocimiento. En el amor, indica una distancia temporal o falta de definición." },
      { com: 15, texto: "Sensación de no tener salida. La combinación muestra sacrificios que ya no tienen sentido, dependencias o situaciones en las que aceptas poco por miedo. La clave está en darte cuenta de que puedes elegir distinto. En el amor, un apego que paraliza." },
      { com: 6, texto: "Una elección amorosa postergada. Tú o la otra persona dudan, y la relación queda en suspenso mientras alguien decide. La combinación pide paciencia y una nueva mirada sobre lo que deseas. A veces, ceder un poco revela el camino correcto." },
    ],
  },
  13: {
    pt: [
      { com: 16, texto: "Mudança radical e inevitável. É uma das combinações mais intensas do tarô: algo chega ao fim de forma rápida e definitiva, abrindo espaço para reconstruir do zero. Doloroso no início, libertador depois. No amor, rompimento ou transformação total da relação." },
      { com: 20, texto: "Renascimento depois de um fim. A combinação mostra que o encerramento de uma fase traz um chamado para uma vida nova, com mais propósito. Bom momento para recomeçar com outra consciência. No amor, uma relação pode ressurgir transformada ou ficar de vez no passado." },
      { com: 6, texto: "Transformação no campo afetivo. A dupla pode mostrar o fim de uma relação ou o fim de um jeito antigo de amar, dando lugar a escolhas mais maduras. Também fala de decisões que encerram ciclos. Escolha o que faz sentido hoje." },
      { com: 10, texto: "Ciclos que se fecham por si mesmos. A combinação mostra uma mudança que faz parte do movimento natural da vida e que você não precisa forçar nem impedir. Aceitar ajuda a fluir. No amor, a relação entra em outra fase ou termina naturalmente." },
      { com: 17, texto: "Esperança depois do fim. A combinação é um alívio: a fase difícil termina e dá lugar a renovação, fé e planos mais leves. É sinal de luz no fim do túnel. No amor, depois de um término, o coração volta a se abrir aos poucos." },
    ],
    es: [
      { com: 16, texto: "Un cambio radical e inevitable. Es una de las combinaciones más intensas del tarot: algo llega a su fin de forma rápida y definitiva, abriendo espacio para reconstruir desde cero. Doloroso al principio, liberador después. En el amor, ruptura o transformación total de la relación." },
      { com: 20, texto: "Renacimiento después de un final. La combinación muestra que el cierre de una etapa trae un llamado a una vida nueva, con más propósito. Buen momento para empezar de nuevo con otra conciencia. En el amor, una relación puede resurgir transformada o quedar definitivamente en el pasado." },
      { com: 6, texto: "Transformación en el terreno afectivo. La combinación puede mostrar el fin de una relación o el final de una forma antigua de amar, que da lugar a elecciones más maduras. También habla de decisiones que cierran ciclos. Elige lo que tiene sentido hoy." },
      { com: 10, texto: "Ciclos que se cierran por sí solos. La combinación muestra un cambio que forma parte del movimiento natural de la vida y que no necesitas forzar ni impedir. Aceptarlo te ayuda a fluir. En el amor, la relación entra en otra etapa o termina de forma natural." },
      { com: 17, texto: "Esperanza después del final. La combinación es un alivio: la etapa difícil termina y da paso a la renovación, la fe y planes más ligeros. Es señal de luz al final del túnel. En el amor, después de una ruptura, el corazón vuelve a abrirse poco a poco." },
    ],
  },
  14: {
    pt: [
      { com: 6, texto: "Amor que encontra equilíbrio. A combinação fala de harmonia, diálogo e respeito ao ritmo de cada um, sinal de uma relação que cresce com paciência. Para decisões, pede ponderação. Fora do amor, favorece parcerias e acordos em que todos saem ganhando." },
      { com: 15, texto: "Moderação contra excesso. A combinação mostra uma disputa entre o caminho do meio e a vontade de exagerar, seja em gastos, hábitos ou emoções. Encontrar o equilíbrio é o desafio agora. No amor, paixão intensa que precisa de limites saudáveis." },
      { com: 17, texto: "Calma, esperança e renovação. É uma das combinações mais serenas do tarô, ligada a bem-estar, fé e recomeços tranquilos depois de um período difícil. Confie no processo. No amor, relação gentil, com paciência, carinho e sonhos em comum." },
      { com: 13, texto: "Transformação vivida com serenidade. Algo termina, mas a combinação mostra que você consegue atravessar a mudança com paciência, integrando o velho e o novo aos poucos. Não há necessidade de pressa. No amor, a relação se transforma de maneira tranquila." },
      { com: 3, texto: "Cuidado consigo e crescimento harmonioso. A dupla favorece autocuidado, criatividade e projetos que florescem no tempo certo, sem forçar nada. Boa fase para cuidar da casa e do corpo. No amor, afeto tranquilo, nutritivo e equilibrado entre dar e receber." },
    ],
    es: [
      { com: 6, texto: "Un amor que encuentra su equilibrio. La combinación habla de armonía, diálogo y respeto por el ritmo de cada uno, señal de una relación que crece con paciencia. Para las decisiones, pide ponderación. Fuera del amor, favorece sociedades y acuerdos en los que todos ganan." },
      { com: 15, texto: "Moderación frente al exceso. La combinación muestra una disputa entre el camino del medio y las ganas de exagerar, ya sea en gastos, hábitos o emociones. Encontrar el equilibrio es el desafío ahora. En el amor, una pasión intensa que necesita límites sanos." },
      { com: 17, texto: "Calma, esperanza y renovación. Es una de las combinaciones más serenas del tarot, ligada al bienestar, la fe y los nuevos comienzos tranquilos tras un periodo difícil. Confía en el proceso. En el amor, una relación amable, con paciencia, cariño y sueños en común." },
      { com: 13, texto: "Una transformación vivida con serenidad. Algo termina, pero la combinación muestra que puedes atravesar el cambio con paciencia, integrando lo viejo y lo nuevo poco a poco. No hace falta apurarse. En el amor, la relación se transforma de manera tranquila." },
      { com: 3, texto: "Cuidado propio y crecimiento armonioso. La combinación favorece el autocuidado, la creatividad y los proyectos que florecen a su tiempo, sin forzar nada. Buena etapa para cuidar la casa y el cuerpo. En el amor, un afecto tranquilo, nutritivo y equilibrado entre dar y recibir." },
    ],
  },
  15: {
    pt: [
      { com: 16, texto: "Libertação pelo choque. É uma das combinações mais temidas, mas também das mais libertadoras: o que prendia você, seja uma relação, um apego ou uma mentira, desaba de repente. A queda dói, porém abre a porta para recomeçar com liberdade." },
      { com: 6, texto: "Tentação e escolha difícil. A combinação mostra atração intensa, ciúme, dependência emocional ou um triângulo amoroso. Vale perguntar se o desejo está guiando você para algo saudável. Fora do amor, alerta para acordos e parcerias que aprisionam." },
      { com: 18, texto: "Ilusão, medo e enganos. A dupla pede atenção redobrada a promessas, segredos e situações que parecem boas demais. Também pode mostrar preocupação alimentada por pensamentos repetitivos. Busque fatos antes de agir. No amor, desconfiança, ciúme ou algo escondido." },
      { com: 13, texto: "Fim de um padrão que aprisionava. A combinação mostra a chance de cortar um apego, um hábito ou uma relação que tirava sua energia. A transformação exige coragem, mas devolve liberdade. No amor, encerrar um ciclo desgastante abre espaço para algo saudável." },
      { com: 8, texto: "Autocontrole diante da tentação. A dupla mostra que você tem força para dominar impulsos, sair de uma situação que prende ou enfrentar alguém controlador. A vitória vem com calma, não com briga. No amor, desejo forte que pede equilíbrio e limites." },
    ],
    es: [
      { com: 16, texto: "Liberación a través del choque. Es una de las combinaciones más temidas, pero también de las más liberadoras: lo que te ataba, sea una relación, un apego o una mentira, se derrumba de golpe. La caída duele, pero abre la puerta a empezar de nuevo con libertad." },
      { com: 6, texto: "Tentación y una elección difícil. La combinación muestra atracción intensa, celos, dependencia emocional o un triángulo amoroso. Conviene preguntarte si el deseo te lleva hacia algo sano. Fuera del amor, advierte sobre acuerdos y sociedades que atan." },
      { com: 18, texto: "Ilusión, miedo y engaños. La combinación pide atención redoblada ante promesas, secretos y situaciones que parecen demasiado buenas. También puede mostrar preocupación alimentada por pensamientos repetitivos. Busca hechos antes de actuar. En el amor, desconfianza, celos o algo oculto." },
      { com: 13, texto: "El fin de un patrón que te encerraba. La combinación muestra la oportunidad de cortar un apego, un hábito o una relación que te quitaba energía. La transformación exige valor, pero devuelve libertad. En el amor, cerrar un ciclo desgastante abre espacio para algo sano." },
      { com: 8, texto: "Autocontrol frente a la tentación. La combinación muestra que tienes fuerza para dominar impulsos, salir de una situación que te ata o enfrentar a alguien controlador. La victoria llega con calma, no con pelea. En el amor, un deseo fuerte que pide equilibrio y límites." },
    ],
  },
  16: {
    pt: [
      { com: 15, texto: "Ruptura que liberta de uma prisão. Algo que prendia você, como uma relação controladora, uma dívida ou uma ilusão, se desfaz de forma brusca. O susto é grande, mas o alívio também. No amor, fim abrupto de uma ligação desgastante." },
      { com: 13, texto: "Fim inevitável e transformação total. A combinação mostra estruturas que caem de uma vez, como um emprego, uma casa ou uma relação, para que algo completamente novo possa nascer. Não lute contra a mudança. No amor, término ou recomeço radical." },
      { com: 17, texto: "Depois da tempestade, vem a calma. É a combinação clássica de reconstrução: o que desabou abre espaço para esperança, alívio e novos sonhos. Aos poucos, o pior fica para trás. No amor, superar uma decepção e voltar a acreditar." },
      { com: 6, texto: "Revelação que abala o coração. A dupla pode indicar uma verdade descoberta na relação, um rompimento inesperado ou uma paixão repentina que muda tudo. O que não era sólido cai. No amor, é hora de escolher com base na verdade, não na ilusão." },
      { com: 10, texto: "Mudança repentina que vira o jogo. A combinação mostra acontecimentos fora do seu controle que alteram planos de uma vez, para melhor ou para pior, conforme a leitura. Flexibilidade é a palavra-chave. No amor, uma reviravolta muda o rumo da relação." },
    ],
    es: [
      { com: 15, texto: "Una ruptura que libera de una prisión. Algo que te ataba, como una relación controladora, una deuda o una ilusión, se deshace de forma brusca. El susto es grande, pero el alivio también. En el amor, el fin abrupto de un vínculo desgastante." },
      { com: 13, texto: "Un final inevitable y una transformación total. La combinación muestra estructuras que caen de una vez, como un empleo, una casa o una relación, para que algo completamente nuevo pueda nacer. No luches contra el cambio. En el amor, ruptura o un nuevo comienzo radical." },
      { com: 17, texto: "Después de la tormenta, llega la calma. Es la combinación clásica de reconstrucción: lo que se derrumbó abre espacio para la esperanza, el alivio y nuevos sueños. Poco a poco, lo peor queda atrás. En el amor, superar una decepción y volver a creer." },
      { com: 6, texto: "Una revelación que sacude el corazón. La combinación puede indicar una verdad descubierta en la relación, una ruptura inesperada o una pasión repentina que lo cambia todo. Lo que no era sólido cae. En el amor, es momento de elegir desde la verdad, no desde la ilusión." },
      { com: 10, texto: "Un cambio repentino que da vuelta al juego. La combinación muestra hechos fuera de tu control que alteran los planes de golpe, para bien o para mal según la lectura. La flexibilidad es la clave. En el amor, un giro inesperado cambia el rumbo de la relación." },
    ],
  },
  17: {
    pt: [
      { com: 16, texto: "Esperança que nasce dos escombros. Mesmo depois de uma perda ou de um susto, a combinação mostra que existe luz e um caminho para reconstruir. Confie na sua capacidade de recomeçar. No amor, a fé renasce depois de uma crise." },
      { com: 19, texto: "Otimismo, sucesso e realização. É uma das combinações mais positivas do tarô: sonhos ganham forma, há reconhecimento e alegria verdadeira. Ótima para projetos pessoais e para quem busca visibilidade. No amor, felicidade, sinceridade e planos que fazem sentido para os dois." },
      { com: 18, texto: "Esperança em meio às dúvidas. Você sente que algo bom está por vir, mas ainda há confusão ou medo no caminho. Siga sua intuição, sem se iludir. No amor, sentimentos verdadeiros convivem com inseguranças que pedem conversa e paciência." },
      { com: 21, texto: "Sonhos que ganham forma. A combinação mostra a conclusão feliz de um projeto, uma viagem desejada ou uma meta alcançada com fé e persistência. É um sinal de plenitude. No amor, relação madura, com planos compartilhados e sensação de lar." },
      { com: 6, texto: "Amor com esperança e leveza. A combinação fala de um encontro inspirador, de uma relação que renova a fé no amor ou de uma escolha feita com o coração aberto. Para casais, harmonia e sonhos em comum. Para quem está só, boas perspectivas." },
    ],
    es: [
      { com: 16, texto: "Esperanza que nace de los escombros. Incluso después de una pérdida o un susto, la combinación muestra que hay luz y un camino para reconstruir. Confía en tu capacidad de empezar de nuevo. En el amor, la fe renace después de una crisis." },
      { com: 19, texto: "Optimismo, éxito y realización. Es una de las combinaciones más positivas del tarot: los sueños toman forma, hay reconocimiento y alegría verdadera. Muy buena para proyectos personales y para quien busca visibilidad. En el amor, felicidad, sinceridad y planes que tienen sentido para los dos." },
      { com: 18, texto: "Esperanza en medio de las dudas. Sientes que algo bueno se acerca, pero todavía hay confusión o miedo en el camino. Sigue tu intuición, sin ilusionarte de más. En el amor, sentimientos verdaderos conviven con inseguridades que piden diálogo y paciencia." },
      { com: 21, texto: "Sueños que toman forma. La combinación muestra el cierre feliz de un proyecto, un viaje deseado o una meta alcanzada con fe y constancia. Es una señal de plenitud. En el amor, una relación madura, con planes compartidos y sensación de hogar." },
      { com: 6, texto: "Amor con esperanza y ligereza. La combinación habla de un encuentro inspirador, de una relación que renueva la fe en el amor o de una elección hecha con el corazón abierto. En pareja, armonía y sueños en común. Sin pareja, buenas perspectivas." },
    ],
  },
  18: {
    pt: [
      { com: 15, texto: "Medos e ilusões que prendem. A dupla alerta para enganos, segredos, manipulação ou situações que você não está enxergando com clareza. Não aja no escuro: busque informação. No amor, ciúme, desconfiança ou uma relação envolvida em mentiras." },
      { com: 19, texto: "Da confusão para a clareza. A combinação mostra que as dúvidas se dissipam e a verdade aparece, trazendo alívio e respostas. Um período nebuloso dá lugar a dias mais leves. No amor, segredos se revelam e a relação ganha transparência." },
      { com: 2, texto: "Intuição forte e mistérios no ar. A combinação pede que você confie no que sente, preste atenção a sonhos e sinais, e espere antes de concluir algo. Nem tudo foi revelado ainda. No amor, há sentimentos ocultos ou não ditos." },
      { com: 16, texto: "Ilusões que caem de repente. Uma verdade escondida vem à tona e muda a forma como você enxergava uma situação ou uma pessoa. É desconfortável, mas necessário. No amor, a descoberta de algo oculto obriga a rever a relação." },
      { com: 6, texto: "Dúvida no coração. A dupla mostra uma escolha amorosa cercada de incertezas, idealização ou informações incompletas. Pode haver alguém escondendo sentimentos ou intenções. Dê tempo ao tempo e observe atitudes, não só palavras, antes de decidir." },
    ],
    es: [
      { com: 15, texto: "Miedos e ilusiones que atan. La combinación advierte sobre engaños, secretos, manipulación o situaciones que no estás viendo con claridad. No actúes a oscuras: busca información. En el amor, celos, desconfianza o una relación envuelta en mentiras." },
      { com: 19, texto: "De la confusión a la claridad. La combinación muestra que las dudas se disipan y la verdad aparece, con alivio y respuestas. Un periodo nebuloso da paso a días más ligeros. En el amor, los secretos salen a la luz y la relación gana transparencia." },
      { com: 2, texto: "Intuición fuerte y misterio en el aire. La combinación te pide confiar en lo que sientes, prestar atención a sueños y señales, y esperar antes de sacar conclusiones. No todo se ha revelado todavía. En el amor, hay sentimientos ocultos o no dichos." },
      { com: 16, texto: "Ilusiones que caen de repente. Una verdad escondida sale a la luz y cambia la forma en que veías una situación o a una persona. Es incómodo, pero necesario. En el amor, el descubrimiento de algo oculto obliga a revisar la relación." },
      { com: 6, texto: "Duda en el corazón. La combinación muestra una elección amorosa rodeada de incertidumbre, idealización o información incompleta. Puede haber alguien ocultando sentimientos o intenciones. Date tiempo y observa los hechos, no solo las palabras, antes de decidir." },
    ],
  },
  19: {
    pt: [
      { com: 18, texto: "Luz que afasta as sombras. Os medos perdem força e a verdade aparece com clareza, trazendo respostas que você esperava. Também pode indicar alternância entre fases claras e confusas. No amor, dúvidas se resolvem quando a conversa é franca." },
      { com: 6, texto: "Amor feliz e verdadeiro. É uma das combinações mais bonitas para relacionamentos: alegria, atração sincera e vontade de construir junto. Pode indicar namoro assumido, compromisso ou um encontro marcante. Fora do amor, escolhas que trazem satisfação." },
      { com: 21, texto: "Sucesso pleno e sensação de dever cumprido. A combinação mostra conquistas reconhecidas, viagens felizes e um ciclo que se completa com alegria. É um dos melhores sinais do tarô. No amor, realização, harmonia e planos que se concretizam juntos." },
      { com: 17, texto: "Brilho, esperança e inspiração. A dupla favorece criatividade, exposição e projetos que dependem da sua autenticidade. Seus planos têm boas perspectivas. No amor, relação luminosa, cheia de confiança, ou um novo amor que chega trazendo leveza." },
      { com: 16, texto: "Verdade revelada que, no fim, traz alívio. Algo cai de forma repentina, mas a combinação mostra que a mudança esclarece a situação e abre caminho para dias melhores. No amor, uma crise expõe a verdade e permite recomeçar com sinceridade." },
    ],
    es: [
      { com: 18, texto: "Luz que aleja las sombras. Los miedos pierden fuerza y la verdad aparece con claridad, con las respuestas que esperabas. También puede indicar momentos claros que se alternan con otros confusos. En el amor, las dudas se resuelven cuando la conversación es franca." },
      { com: 6, texto: "Un amor feliz y verdadero. Es una de las combinaciones más bonitas para las relaciones: alegría, atracción sincera y ganas de construir juntos. Puede indicar un noviazgo asumido, un compromiso o un encuentro especial. Fuera del amor, elecciones que traen satisfacción." },
      { com: 21, texto: "Éxito pleno y sensación de deber cumplido. La combinación muestra logros reconocidos, viajes felices y un ciclo que se completa con alegría. Es una de las mejores señales del tarot. En el amor, realización, armonía y planes que se concretan juntos." },
      { com: 17, texto: "Brillo, esperanza e inspiración. La combinación favorece la creatividad, la visibilidad y los proyectos que dependen de tu autenticidad. Tus planes tienen buenas perspectivas. En el amor, una relación luminosa y llena de confianza, o un amor nuevo que llega con ligereza." },
      { com: 16, texto: "Una verdad revelada que, al final, trae alivio. Algo cae de forma repentina, pero la combinación muestra que el cambio aclara la situación y abre paso a días mejores. En el amor, una crisis expone la verdad y permite empezar de nuevo con sinceridad." },
    ],
  },
  20: {
    pt: [
      { com: 13, texto: "Renascer após um encerramento. Depois de um fim importante, você sente um chamado claro para uma nova fase, com mais consciência. Bom momento para decisões que mudam o rumo da vida. No amor, uma relação termina ou renasce de forma diferente." },
      { com: 11, texto: "Veredicto e responsabilidade. A combinação aparece em decisões oficiais, avaliações e processos que chegam a uma conclusão. Também pede que você faça um balanço honesto das suas escolhas. No amor, um acerto de contas define o futuro da relação." },
      { com: 21, texto: "Conclusão e despertar. Um ciclo importante se fecha e você percebe o quanto cresceu, com abertura para uma etapa mais ampla. Favorece formaturas, mudanças e reconhecimentos. No amor, relação que chega a um novo patamar ou fim de ciclo vivido em paz." },
      { com: 6, texto: "Segunda chance no amor. A combinação é muito associada a reconciliações, reencontros e retornos de pessoas do passado. Também pede uma escolha consciente: voltar só faz sentido se algo mudou de verdade. Fora do amor, decisões que despertam um novo caminho." },
      { com: 16, texto: "Despertar repentino. Um acontecimento inesperado faz você enxergar a vida com outros olhos e mudar de direção. Pode parecer uma crise, mas funciona como um chamado. No amor, uma revelação força uma decisão importante sobre a relação." },
    ],
    es: [
      { com: 13, texto: "Renacer tras un cierre. Después de un final importante, sientes un llamado claro hacia una nueva etapa, con más conciencia. Buen momento para decisiones que cambian el rumbo de tu vida. En el amor, una relación termina o renace de otra forma." },
      { com: 11, texto: "Veredicto y responsabilidad. La combinación aparece en decisiones oficiales, evaluaciones y procesos que llegan a una conclusión. También te pide hacer un balance honesto de tus elecciones. En el amor, un ajuste de cuentas define el futuro de la relación." },
      { com: 21, texto: "Cierre y despertar. Un ciclo importante se cierra y te das cuenta de cuánto creciste, con apertura para una etapa más amplia. Favorece graduaciones, mudanzas y reconocimientos. En el amor, una relación que llega a un nuevo nivel o un fin de ciclo vivido en paz." },
      { com: 6, texto: "Segunda oportunidad en el amor. La combinación se asocia mucho a reconciliaciones, reencuentros y regresos de personas del pasado. También pide una elección consciente: volver solo tiene sentido si algo cambió de verdad. Fuera del amor, decisiones que despiertan un nuevo camino." },
      { com: 16, texto: "Un despertar repentino. Un hecho inesperado te hace ver la vida con otros ojos y cambiar de dirección. Puede parecer una crisis, pero funciona como un llamado. En el amor, una revelación obliga a tomar una decisión importante sobre la relación." },
    ],
  },
  21: {
    pt: [
      { com: 0, texto: "Fim de jornada e começo de outra. Você completa uma etapa e já se prepara para uma nova aventura, como uma viagem, uma mudança de país ou um projeto inédito. O ciclo recomeça. No amor, renovar a relação ou abrir-se para o novo." },
      { com: 19, texto: "Realização completa e alegria. A combinação mostra sucesso visível, reconhecimento e a sensação de estar no lugar certo. Ótima para carreira, estudos e viagens. No amor, uma relação feliz, plena e com planos em comum bem encaminhados." },
      { com: 10, texto: "Ciclo que se completa e gira para o próximo. A dupla indica boas oportunidades, viagens e mudanças favoráveis, especialmente quando você fez sua parte. O momento pede aproveitar o fluxo. No amor, uma etapa se conclui e outra começa com boas perspectivas." },
      { com: 20, texto: "Missão cumprida e novo chamado. A combinação fala de colher os frutos de um longo esforço e perceber, ao mesmo tempo, para onde ir depois. Favorece conclusões e reconhecimentos. No amor, uma relação amadurece ou um reencontro fecha um ciclo." },
      { com: 6, texto: "Amor que se completa. A combinação mostra uma relação em plenitude, com escolhas alinhadas e sensação de encaixe. Pode indicar compromisso, morar junto ou celebrar uma conquista a dois. Fora do amor, decisões que trazem integração e satisfação." },
    ],
    es: [
      { com: 0, texto: "Fin de un viaje y comienzo de otro. Completas una etapa y ya te preparas para una nueva aventura, como un viaje, una mudanza a otro país o un proyecto inédito. El ciclo vuelve a empezar. En el amor, renovar la relación o abrirte a lo nuevo." },
      { com: 19, texto: "Realización completa y alegría. La combinación muestra éxito visible, reconocimiento y la sensación de estar en el lugar correcto. Muy buena para la carrera, los estudios y los viajes. En el amor, una relación feliz, plena y con planes en común bien encaminados." },
      { com: 10, texto: "Un ciclo que se completa y gira hacia el siguiente. La combinación indica buenas oportunidades, viajes y cambios favorables, sobre todo cuando hiciste tu parte. El momento pide aprovechar el flujo. En el amor, una etapa se cierra y otra empieza con buenas perspectivas." },
      { com: 20, texto: "Misión cumplida y un nuevo llamado. La combinación habla de cosechar los frutos de un largo esfuerzo y entender, al mismo tiempo, hacia dónde ir después. Favorece cierres y reconocimientos. En el amor, una relación madura o un reencuentro cierra un ciclo." },
      { com: 6, texto: "Un amor que se completa. La combinación muestra una relación en plenitud, con elecciones alineadas y sensación de encaje. Puede indicar un compromiso, vivir juntos o celebrar un logro en pareja. Fuera del amor, decisiones que traen integración y satisfacción." },
    ],
  },
};

export const ARCANO_PESSOAL: Record<number, { pt: string; es: string }> = {
  0: {
    pt: "Quem tem O Louco como arcano pessoal carrega uma energia de liberdade e curiosidade que dificilmente se acomoda. Você aprende experimentando, gosta de começos e costuma ver possibilidades onde outras pessoas veem riscos. Sua leveza e espontaneidade inspiram quem está por perto. O desafio é não fugir das responsabilidades nem abandonar projetos no meio do caminho só porque a novidade passou. A grande lição da sua vida é confiar no próprio caminho sem perder os pés do chão: a aventura fica ainda mais rica quando você também sabe escolher onde ficar.",
    es: "Si El Loco es tu arcano personal, llevas una energía de libertad y curiosidad que difícilmente se acomoda. Aprendes experimentando, te gustan los comienzos y sueles ver posibilidades donde otras personas ven riesgos. Tu ligereza y espontaneidad inspiran a quienes te rodean. El desafío es no huir de las responsabilidades ni abandonar proyectos a mitad de camino solo porque la novedad pasó. La gran lección de tu vida es confiar en tu propio camino sin perder los pies en la tierra: la aventura es aún más rica cuando también sabes elegir dónde quedarte.",
  },
  1: {
    pt: "Quem tem O Mago como arcano pessoal nasceu com talento para transformar ideias em realidade. Você se comunica bem, aprende rápido e costuma encontrar soluções criativas com os recursos que tem à mão. Há em você uma força de iniciativa que convence e movimenta as pessoas. O desafio é usar essa habilidade com honestidade, sem manipular nem se dispersar em muitos projetos ao mesmo tempo. A lição da sua vida é perceber que o verdadeiro poder está na intenção: quando ela é clara e generosa, tudo o que você toca ganha vida.",
    es: "Si El Mago es tu arcano personal, naciste con talento para convertir ideas en realidad. Te comunicas bien, aprendes rápido y sueles encontrar soluciones creativas con los recursos que tienes a mano. Hay en ti una fuerza de iniciativa que convence y pone en movimiento a la gente. El desafío es usar esa habilidad con honestidad, sin manipular ni dispersarte en muchos proyectos a la vez. La lección de tu vida es descubrir que el verdadero poder está en la intención: cuando es clara y generosa, todo lo que tocas cobra vida.",
  },
  2: {
    pt: "Quem tem A Sacerdotisa como arcano pessoal possui uma intuição profunda e um mundo interior muito rico. Você percebe o que não é dito, observa antes de agir, e muitas pessoas buscam seus conselhos justamente por essa sensibilidade. Estudos, mistérios e espiritualidade atraem você de forma natural. O desafio é não se fechar demais nem guardar tudo para si, deixando de agir por excesso de cautela. A lição da sua vida é confiar na própria voz interior e compartilhá-la: sua sabedoria cresce quando sai do silêncio e encontra o mundo.",
    es: "Si La Sacerdotisa es tu arcano personal, tienes una intuición profunda y un mundo interior muy rico. Percibes lo que no se dice, observas antes de actuar, y muchas personas buscan tus consejos justamente por esa sensibilidad. Los estudios, los misterios y la espiritualidad te atraen de forma natural. El desafío es no cerrarte demasiado ni guardarte todo, dejando de actuar por exceso de cautela. La lección de tu vida es confiar en tu voz interior y compartirla: tu sabiduría crece cuando sale del silencio y se encuentra con el mundo.",
  },
  3: {
    pt: "Quem tem A Imperatriz como arcano pessoal carrega uma energia criativa, afetuosa e fértil em ideias. Você sabe cuidar, embelezar ambientes e fazer projetos crescerem, e as pessoas se sentem acolhidas na sua presença. Sensibilidade estética e prazer pelas coisas boas da vida fazem parte de quem você é. O desafio é não se perder cuidando só dos outros, nem cair no excesso de controle ou de conforto. A lição da sua vida é nutrir a si com a mesma generosidade que oferece ao mundo, deixando sua criatividade florescer sem medo.",
    es: "Si La Emperatriz es tu arcano personal, llevas una energía creativa, afectuosa y fértil en ideas. Sabes cuidar, embellecer los espacios y hacer crecer los proyectos, y la gente se siente acogida en tu presencia. La sensibilidad estética y el gusto por las cosas buenas de la vida forman parte de quien eres. El desafío es no perderte cuidando solo a los demás, ni caer en el exceso de control o de comodidad. La lección de tu vida es nutrirte con la misma generosidad que ofreces al mundo y dejar que tu creatividad florezca sin miedo.",
  },
  4: {
    pt: "Quem tem O Imperador como arcano pessoal tem vocação para liderar, organizar e construir bases sólidas. Você gosta de planejar, assume responsabilidades com seriedade e transmite segurança a quem está por perto. Disciplina e senso prático são suas grandes ferramentas. O desafio é não confundir firmeza com rigidez, aprendendo a ouvir, delegar e aceitar que nem tudo pode ser controlado. A lição da sua vida é exercer a autoridade com proteção e justiça: a força que você tem fica ainda maior quando também sabe ser flexível e gentil.",
    es: "Si El Emperador es tu arcano personal, tienes vocación para liderar, organizar y construir bases sólidas. Te gusta planificar, asumes las responsabilidades con seriedad y transmites seguridad a quienes te rodean. La disciplina y el sentido práctico son tus grandes herramientas. El desafío es no confundir firmeza con rigidez, aprendiendo a escuchar, delegar y aceptar que no todo se puede controlar. La lección de tu vida es ejercer la autoridad con protección y justicia: tu fuerza crece todavía más cuando también sabes ser flexible y amable.",
  },
  5: {
    pt: "Quem tem O Hierofante como arcano pessoal valoriza conhecimento, ética e tradição. Você tem talento para ensinar, aconselhar e transmitir o que aprendeu, e costuma ser uma referência de confiança na família, no trabalho ou na comunidade. Fé, estudo e valores firmes guiam suas escolhas. O desafio é não se prender a regras só por costume nem julgar quem pensa diferente. A lição da sua vida é encontrar sua própria verdade dentro dos ensinamentos que recebeu, unindo sabedoria antiga e consciência pessoal.",
    es: "Si El Hierofante es tu arcano personal, valoras el conocimiento, la ética y la tradición. Tienes talento para enseñar, aconsejar y transmitir lo que aprendiste, y sueles ser una referencia de confianza en la familia, el trabajo o la comunidad. La fe, el estudio y los valores firmes guían tus elecciones. El desafío es no aferrarte a las reglas solo por costumbre ni juzgar a quien piensa distinto. La lección de tu vida es encontrar tu propia verdad dentro de las enseñanzas que recibiste, uniendo sabiduría antigua y conciencia personal.",
  },
  6: {
    pt: "Quem tem Os Enamorados como arcano pessoal vive intensamente as relações e as escolhas. Você tem charme, facilidade para se conectar com as pessoas e um coração que busca harmonia e beleza. Parcerias, amizades e o amor ocupam um lugar central na sua história. O desafio é decidir sem medo de perder as outras possibilidades e não depender da aprovação alheia para seguir em frente. A lição da sua vida é escolher com o coração e com a consciência, assumindo suas decisões como expressão daquilo que você realmente valoriza.",
    es: "Si Los Enamorados es tu arcano personal, vives con intensidad las relaciones y las elecciones. Tienes encanto, facilidad para conectar con la gente y un corazón que busca armonía y belleza. Las alianzas, las amistades y el amor ocupan un lugar central en tu historia. El desafío es decidir sin miedo a perder las demás posibilidades y no depender de la aprobación ajena para seguir adelante. La lección de tu vida es elegir con el corazón y con la conciencia, asumiendo tus decisiones como expresión de lo que realmente valoras.",
  },
  7: {
    pt: "Quem tem O Carro como arcano pessoal tem garra, ambição e vontade de seguir em frente. Você define metas, se movimenta com rapidez e costuma superar obstáculos pela persistência. Viagens, mudanças e conquistas marcam o seu caminho. O desafio é equilibrar razão e emoção, sem atropelar sentimentos, os seus e os dos outros, em nome da vitória. A lição da sua vida é entender que dominar a si é a maior conquista: quando você conduz suas forças interiores com calma, nenhuma estrada é longa demais.",
    es: "Si El Carro es tu arcano personal, tienes empuje, ambición y ganas de avanzar. Te fijas metas, te mueves con rapidez y sueles superar los obstáculos gracias a tu persistencia. Los viajes, los cambios y los logros marcan tu camino. El desafío es equilibrar razón y emoción, sin pasar por encima de los sentimientos, los tuyos y los de los demás, en nombre de la victoria. La lección de tu vida es entender que dominarte es la mayor conquista: cuando conduces tus fuerzas interiores con calma, ningún camino es demasiado largo.",
  },
  8: {
    pt: "Quem tem A Força como arcano pessoal possui uma coragem tranquila e uma grande capacidade de resistir sem perder a ternura. Você enfrenta desafios com paciência, sabe acalmar situações tensas e inspira confiança pela firmeza gentil. Há em você uma paixão intensa pela vida, que precisa de bons canais para se expressar. O desafio é lidar com o próprio orgulho e com impulsos fortes, sem reprimir nem explodir. A lição da sua vida é descobrir que a verdadeira força nasce da compaixão, consigo e com os outros.",
    es: "Si La Fuerza es tu arcano personal, tienes un valor tranquilo y una gran capacidad de resistir sin perder la ternura. Enfrentas los desafíos con paciencia, sabes calmar situaciones tensas e inspiras confianza por tu firmeza amable. Hay en ti una pasión intensa por la vida, que necesita buenos canales para expresarse. El desafío es manejar tu propio orgullo y tus impulsos fuertes, sin reprimirlos ni explotar. La lección de tu vida es descubrir que la verdadera fuerza nace de la compasión, contigo y con los demás.",
  },
  9: {
    pt: "Quem tem O Eremita como arcano pessoal busca sentido em tudo o que vive. Você tem um olhar atento, gosta de refletir e de se aprofundar nos assuntos, preferindo qualidade a quantidade nas relações e nos interesses. Momentos de silêncio recarregam sua energia, e sua sabedoria costuma ajudar outras pessoas a encontrarem o próprio caminho. O desafio é não se isolar demais nem se fechar por medo de se expor. A lição da sua vida é ser luz para si e para os outros: o conhecimento que você conquista ganha valor quando é compartilhado.",
    es: "Si El Ermitaño es tu arcano personal, buscas sentido en todo lo que vives. Tienes una mirada atenta, te gusta reflexionar y profundizar en los temas, y prefieres calidad antes que cantidad en las relaciones y los intereses. Los momentos de silencio recargan tu energía, y tu sabiduría suele ayudar a otras personas a encontrar su propio camino. El desafío es no aislarte demasiado ni cerrarte por miedo a mostrarte. La lección de tu vida es ser luz para ti y para los demás: el conocimiento que conquistas gana valor cuando lo compartes.",
  },
  10: {
    pt: "Quem tem A Roda da Fortuna como arcano pessoal vive em movimento e costuma atravessar muitas fases e mudanças ao longo da vida. Você se adapta bem, enxerga oportunidades em momentos de virada e tem uma relação especial com o acaso e os encontros inesperados. Otimismo e senso de oportunidade são seus aliados. O desafio é não se sentir à mercê da sorte e assumir a parte que cabe a você em cada ciclo. A lição da sua vida é aprender a fluir com as mudanças, mantendo um centro estável enquanto tudo gira.",
    es: "Si La Rueda de la Fortuna es tu arcano personal, vives en movimiento y sueles atravesar muchas etapas y cambios a lo largo de la vida. Te adaptas bien, ves oportunidades en los momentos de giro y tienes una relación especial con el azar y los encuentros inesperados. El optimismo y el olfato para las oportunidades son tus aliados. El desafío es no sentirte a merced de la suerte y asumir la parte que te toca en cada ciclo. La lección de tu vida es aprender a fluir con los cambios, manteniendo un centro estable mientras todo gira.",
  },
  11: {
    pt: "Quem tem A Justiça como arcano pessoal tem um senso forte de verdade, equilíbrio e responsabilidade. Você pensa antes de agir, valoriza a honestidade, e as pessoas costumam buscar você para mediar conflitos. Clareza mental e capacidade de avaliar os fatos são suas grandes qualidades. O desafio é não exigir perfeição de si ou dos outros, nem travar tentando pesar todos os lados de uma questão. A lição da sua vida é entender que cada escolha tem consequências e agir de acordo com seus valores, com firmeza e compaixão.",
    es: "Si La Justicia es tu arcano personal, tienes un sentido fuerte de la verdad, el equilibrio y la responsabilidad. Piensas antes de actuar, valoras la honestidad, y la gente suele buscarte para mediar en los conflictos. La claridad mental y la capacidad de evaluar los hechos son tus grandes cualidades. El desafío es no exigirte perfección ni exigírsela a los demás, ni trabarte intentando pesar todos los lados de un asunto. La lección de tu vida es entender que cada elección tiene consecuencias y actuar según tus valores, con firmeza y compasión.",
  },
  12: {
    pt: "Quem tem O Enforcado como arcano pessoal enxerga o mundo por ângulos que muita gente não percebe. Você tem sensibilidade, paciência e uma capacidade rara de se doar por aquilo em que acredita. Às vezes, sua vida pede pausas que parecem atrasos, mas que trazem compreensões profundas. O desafio é não cair no papel de vítima nem se sacrificar além da conta por pessoas ou situações que não mudam. A lição da sua vida é saber soltar: quando você muda o ponto de vista, encontra saídas onde antes só via impasse.",
    es: "Si El Colgado es tu arcano personal, ves el mundo desde ángulos que mucha gente no percibe. Tienes sensibilidad, paciencia y una capacidad poco común de entregarte por aquello en lo que crees. A veces, tu vida pide pausas que parecen retrasos, pero que traen comprensiones profundas. El desafío es no caer en el papel de víctima ni sacrificarte más de la cuenta por personas o situaciones que no cambian. La lección de tu vida es saber soltar: cuando cambias el punto de vista, encuentras salidas donde antes solo veías un callejón.",
  },
  13: {
    pt: "Quem tem A Morte como arcano pessoal tem uma enorme capacidade de transformação e renascimento. Você atravessa mudanças profundas ao longo da vida e, a cada fase encerrada, volta mais forte e mais consciente de si. Há em você uma intensidade que não aceita superficialidade e uma coragem natural para cortar o que já não serve. O desafio é aceitar os fins sem resistir demais e sem se apegar ao passado. A lição da sua vida é entender que todo encerramento abre espaço para algo novo, e que se renovar faz parte de quem você é.",
    es: "Si La Muerte es tu arcano personal, tienes una enorme capacidad de transformación y renacimiento. Atraviesas cambios profundos a lo largo de la vida y, con cada etapa cerrada, vuelves con más fuerza y más conciencia de ti. Hay en ti una intensidad que no acepta la superficialidad y un valor natural para cortar lo que ya no sirve. El desafío es aceptar los finales sin resistirte demasiado y sin aferrarte al pasado. La lección de tu vida es entender que todo cierre abre espacio para algo nuevo, y que renovarte forma parte de quien eres.",
  },
  14: {
    pt: "Quem tem A Temperança como arcano pessoal traz uma vocação natural para o equilíbrio e a harmonia. Você tem paciência, sabe conciliar opostos e costuma ser a pessoa que acalma os ânimos e encontra o meio-termo. Sensibilidade, diplomacia e capacidade de adaptação são seus dons. O desafio é não se anular para evitar conflitos nem adiar decisões importantes em nome da calma. A lição da sua vida é encontrar seu próprio ritmo, misturando com sabedoria razão e emoção, ação e descanso, dar e receber.",
    es: "Si La Templanza es tu arcano personal, traes una vocación natural para el equilibrio y la armonía. Tienes paciencia, sabes conciliar opuestos y sueles ser la persona que calma los ánimos y encuentra el punto medio. La sensibilidad, la diplomacia y la capacidad de adaptación son tus dones. El desafío es no anularte para evitar conflictos ni postergar decisiones importantes en nombre de la calma. La lección de tu vida es encontrar tu propio ritmo, mezclando con sabiduría razón y emoción, acción y descanso, dar y recibir.",
  },
  15: {
    pt: "Quem tem O Diabo como arcano pessoal possui magnetismo, ambição e uma energia intensa que atrai olhares. Você conhece bem o desejo, tem senso prático para os assuntos materiais e uma força de vontade capaz de conquistar muito. Também tem coragem para encarar o próprio lado sombra. O desafio é não se deixar prender por excessos, apegos, ciúme ou necessidade de controle. A lição da sua vida é usar seu poder com consciência, descobrindo que a maior liberdade nasce quando você escolhe o que realmente quer, e não o que domina você.",
    es: "Si El Diablo es tu arcano personal, tienes magnetismo, ambición y una energía intensa que atrae miradas. Conoces bien el deseo, tienes sentido práctico para los asuntos materiales y una fuerza de voluntad capaz de conseguir mucho. También tienes valor para mirar tu propio lado sombra. El desafío es no dejarte atrapar por los excesos, los apegos, los celos o la necesidad de control. La lección de tu vida es usar tu poder con conciencia y descubrir que la mayor libertad nace cuando eliges lo que realmente quieres, y no lo que te domina.",
  },
  16: {
    pt: "Quem tem A Torre como arcano pessoal tem uma força de renovação que derruba o que é falso ou ultrapassado. Você diz a verdade, não suporta aparências e costuma passar por mudanças repentinas que, com o tempo, se revelam libertadoras. Sua energia desperta as pessoas e provoca transformações por onde passa. O desafio é lidar com a impulsividade e com a tendência a romper tudo de uma vez. A lição da sua vida é reconstruir com sabedoria: depois de cada queda, você pode erguer algo mais verdadeiro e sólido.",
    es: "Si La Torre es tu arcano personal, tienes una fuerza de renovación que derriba lo falso o lo que ya quedó atrás. Dices la verdad, no soportas las apariencias y sueles pasar por cambios repentinos que, con el tiempo, resultan liberadores. Tu energía despierta a la gente y provoca transformaciones por donde pasas. El desafío es manejar la impulsividad y la tendencia a romperlo todo de una vez. La lección de tu vida es reconstruir con sabiduría: después de cada caída, puedes levantar algo más auténtico y sólido.",
  },
  17: {
    pt: "Quem tem A Estrela como arcano pessoal carrega esperança, criatividade e uma luz que inspira os outros. Você sonha grande, tem sensibilidade artística e consegue enxergar beleza e sentido mesmo em tempos difíceis. Sua generosidade e sua fé no futuro costumam renovar quem está por perto. O desafio é não ficar apenas no mundo dos sonhos nem idealizar demais pessoas e situações. A lição da sua vida é confiar no seu brilho e transformar inspiração em ação, um passo de cada vez.",
    es: "Si La Estrella es tu arcano personal, llevas esperanza, creatividad y una luz que inspira a los demás. Sueñas en grande, tienes sensibilidad artística y logras ver belleza y sentido incluso en tiempos difíciles. Tu generosidad y tu fe en el futuro suelen renovar a quienes te rodean. El desafío es no quedarte solo en el mundo de los sueños ni idealizar demasiado a las personas y las situaciones. La lección de tu vida es confiar en tu brillo y convertir la inspiración en acción, paso a paso.",
  },
  18: {
    pt: "Quem tem A Lua como arcano pessoal possui uma imaginação fértil, uma sensibilidade profunda e uma intuição que capta o que está nas entrelinhas. Você se conecta com sonhos, símbolos e emoções com facilidade, e tem talento para a arte e para tudo o que envolve o invisível. O desafio é não se perder em medos, fantasias ou desconfianças, nem deixar que as emoções nublem a realidade. A lição da sua vida é atravessar a escuridão com coragem, aprendendo a distinguir intuição de ilusão.",
    es: "Si La Luna es tu arcano personal, tienes una imaginación fértil, una sensibilidad profunda y una intuición que capta lo que está entre líneas. Conectas con facilidad con los sueños, los símbolos y las emociones, y tienes talento para el arte y para todo lo que tiene que ver con lo invisible. El desafío es no perderte en miedos, fantasías o desconfianzas, ni dejar que las emociones nublen la realidad. La lección de tu vida es atravesar la oscuridad con valor, aprendiendo a distinguir la intuición de la ilusión.",
  },
  19: {
    pt: "Quem tem O Sol como arcano pessoal irradia vitalidade, alegria e uma confiança que contagia. Você tem facilidade para brilhar, fazer amigos e motivar as pessoas, e costuma encarar a vida com otimismo e generosidade. Criatividade e autenticidade são marcas suas. O desafio é não depender de reconhecimento constante nem esconder as próprias fragilidades para manter a imagem de quem está sempre bem. A lição da sua vida é ser você por inteiro, iluminando o caminho dos outros sem deixar de cuidar da própria chama.",
    es: "Si El Sol es tu arcano personal, irradias vitalidad, alegría y una confianza que contagia. Tienes facilidad para brillar, hacer amistades y motivar a la gente, y sueles enfrentar la vida con optimismo y generosidad. La creatividad y la autenticidad son tu sello. El desafío es no depender del reconocimiento constante ni esconder tus fragilidades para sostener la imagen de quien siempre está bien. La lección de tu vida es ser tú por completo, iluminando el camino de los demás sin dejar de cuidar tu propia llama.",
  },
  20: {
    pt: "Quem tem O Julgamento como arcano pessoal sente um chamado forte para viver com propósito. Você tem capacidade de se reinventar, de rever o passado com clareza e de despertar nos outros a vontade de mudar. Momentos de renascimento marcam sua trajetória. O desafio é não ser tão exigente consigo nem julgar demais as pessoas e as próprias escolhas. A lição da sua vida é perdoar, aprender com o que viveu e responder ao seu chamado interior, transformando experiências em sabedoria e recomeços.",
    es: "Si El Juicio es tu arcano personal, sientes un llamado fuerte a vivir con propósito. Tienes capacidad para reinventarte, para revisar el pasado con claridad y para despertar en los demás las ganas de cambiar. Los momentos de renacimiento marcan tu trayectoria. El desafío es no ser tan exigente contigo ni juzgar demasiado a las personas y tus propias elecciones. La lección de tu vida es perdonar, aprender de lo vivido y responder a tu llamado interior, convirtiendo las experiencias en sabiduría y nuevos comienzos.",
  },
  21: {
    pt: "Quem tem O Mundo como arcano pessoal busca completude e tem uma visão ampla da vida. Você gosta de conhecer lugares, culturas e pessoas, e tem talento para concluir projetos e integrar diferentes partes de uma situação. Há em você um senso de realização que inspira os outros. O desafio é não adiar a conclusão de ciclos por perfeccionismo nem viver em inquietação sem saber o que vem depois. A lição da sua vida é celebrar cada conquista e reconhecer que todo fim é também o começo de uma nova jornada.",
    es: "Si El Mundo es tu arcano personal, buscas plenitud y tienes una visión amplia de la vida. Te gusta conocer lugares, culturas y personas, y tienes talento para concluir proyectos e integrar las distintas partes de una situación. Hay en ti un sentido de realización que inspira a los demás. El desafío es no postergar el cierre de los ciclos por perfeccionismo ni vivir en la inquietud de no saber qué viene después. La lección de tu vida es celebrar cada logro y reconocer que todo final es también el comienzo de un nuevo viaje.",
  },
};
