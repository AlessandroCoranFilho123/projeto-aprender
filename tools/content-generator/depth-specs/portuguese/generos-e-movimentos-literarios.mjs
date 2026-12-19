const spec = {
  discipline: 'portuguese',
  subject: 'generos-e-movimentos-literarios',
  orderIndex: 21,
  title: 'Gêneros e movimentos literários',
  description: 'Trilha completa dos gêneros literários e das noções de movimento e escola literária, do básico ao intermediário.',
  context: 'Este tema estuda a classificação dos textos literários em gêneros e os conceitos que organizam movimentos, escolas e gerações na história da literatura.',
  resources: [
    { title: 'Wikipédia — Gênero literário', url: 'https://pt.wikipedia.org/wiki/G%C3%AAnero_liter%C3%A1rio', kind: 'article' },
    { title: 'Wikipédia — Poesia', url: 'https://pt.wikipedia.org/wiki/Poesia', kind: 'article' },
    { title: 'Wikipédia — Romance', url: 'https://pt.wikipedia.org/wiki/Romance', kind: 'article' },
  ],
  skills: [
    {
      id: 'por-gen-epico',
      name: 'Gênero épico',
      description: 'Reconhecer o gênero épico e seu narrador.',
      order: 101,
      prerequisites: [],
      concepts: [
        ['Gênero épico', 'gênero narrativo em verso que celebra feitos heroicos coletivos', 'gênero que expressa apenas sentimentos do eu lírico'],
        ['Epopeia', 'poema longo que narra a trajetória de um herói ou povo', 'peça teatral breve de um só ato'],
        ['Narrador épico', 'voz que narra os feitos, podendo intervir e invocar as musas', 'personagem que apenas recita rubricas cênicas'],
      ],
    },
    {
      id: 'por-gen-lirico',
      name: 'Gênero lírico',
      description: 'Reconhecer o gênero lírico e o eu lírico.',
      order: 102,
      prerequisites: ['por-gen-epico'],
      concepts: [
        ['Gênero lírico', 'gênero que expressa sentimentos e subjetividade em primeira pessoa poética', 'gênero que narra apenas eventos históricos em prosa'],
        ['Eu lírico', 'voz que se expressa no poema, distinta do autor empírico', 'autor biográfico identificado pelo documento de identidade'],
        ['Poema', 'texto organizado em versos, estrofes e ritmo próprio', 'texto obrigatoriamente em prosa longa e dialogada'],
      ],
    },
    {
      id: 'por-gen-dramatico',
      name: 'Gênero dramático',
      description: 'Reconhecer o gênero dramático e seus elementos.',
      order: 103,
      prerequisites: ['por-gen-lirico'],
      concepts: [
        ['Gênero dramático', 'gênero destinado à representação teatral, com diálogos e ação cênica', 'gênero destinado apenas à leitura silenciosa de poemas'],
        ['Diálogo', 'troca de falas entre personagens na peça', 'narração em terceira pessoa feita pelo narrador'],
        ['Rubrica cênica', 'indicação de cenário, gestos e entradas no texto teatral', 'fala do personagem dirigida ao público'],
      ],
    },
    {
      id: 'por-gen-narrativo',
      name: 'Gênero narrativo',
      description: 'Reconhecer os elementos básicos da narrativa.',
      order: 104,
      prerequisites: ['por-gen-dramatico'],
      concepts: [
        ['Gênero narrativo', 'gênero que conta uma história por meio de um narrador', 'gênero que apenas declama sentimentos sem enredo'],
        ['Narrador', 'voz que conta a história, podendo ser personagem ou observador', 'personagem que vive a ação sem qualquer função de fala'],
        ['Enredo', 'sequência de acontecimentos que compõem a história', 'conjunto de palavras rimadas de um poema'],
      ],
    },
    {
      id: 'por-gen-conto',
      name: 'Conto, crônica e novela',
      description: 'Diferenciar formas narrativas breves.',
      order: 105,
      prerequisites: ['por-gen-narrativo'],
      concepts: [
        ['Conto', 'narrativa breve com unidade de ação e poucos personagens', 'narrativa longa com dezenas de tramas paralelas'],
        ['Crônica', 'texto breve sobre fatos do cotidiano, com tom pessoal', 'poema épico sobre feitos heroicos'],
        ['Novela', 'narrativa de extensão média, entre conto e romance', 'texto teatral sem narrador'],
      ],
    },
    {
      id: 'por-gen-fabula',
      name: 'Fábula e apólogo',
      description: 'Reconhecer fábulas e a moralidade que transmitem.',
      order: 106,
      prerequisites: ['por-gen-conto'],
      concepts: [
        ['Fábula', 'narrativa curta com animais ou seres personificados e lição moral', 'poema extenso sobre a expansão marítima'],
        ['Moralidade', 'ensinamento final ou implícito que a fábula transmite', 'conflito interno do protagonista sem relação com a história'],
        ['Apólogo', 'narrativa curta com personagens humanos ou objetos que ensina uma moralidade', 'gênero teatral trágico em cinco atos'],
      ],
    },
    {
      id: 'por-gen-tragedia-comedia',
      name: 'Tragédia e comédia',
      description: 'Diferenciar tragédia e comédia e o conceito de catarse.',
      order: 201,
      prerequisites: ['por-gen-fabula'],
      concepts: [
        ['Tragédia', 'forma dramática marcada por conflito grave e destino inexorável', 'forma dramática voltada ao riso e à crítica leve'],
        ['Comédia', 'forma dramática que provoca riso e crítica costumes', 'forma dramática de final sempre fúnebre'],
        ['Catarse', 'purificação emocional provocada pela experiência trágica no espectador', 'momento cômico de alívio dentro da peça'],
      ],
    },
    {
      id: 'por-gen-poema-epico',
      name: 'Poema épico',
      description: 'Reconhecer convenções do poema épico.',
      order: 202,
      prerequisites: ['por-gen-tragedia-comedia'],
      concepts: [
        ['Poema épico', 'poema narrativo longo com herói, batalhas e intervenção dos deuses', 'canção curta de amor com quatro versos'],
        ['Herói épico', 'protagonista que representa valores coletivos e enfrenta provas', 'personagem cômico sem relevância na trama'],
        ['Invocação', 'pedido de inspiração às musas no início do poema', 'conclusão moral da história'],
      ],
    },
    {
      id: 'por-gen-romance',
      name: 'Romance',
      description: 'Reconhecer tipos de romance literário.',
      order: 203,
      prerequisites: ['por-gen-poema-epico'],
      concepts: [
        ['Romance', 'narrativa longa em prosa com personagens desenvolvidos e tramas amplas', 'poema curto de uma estrofe'],
        ['Romance de formação', 'acompanha o amadurecimento do protagonista desde a juventude', 'narra apenas uma batalha histórica sem personagem central'],
        ['Romance histórico', 'ficção ambientada em época passada misturando fatos e invenção', 'texto jornalístico sobre o presente'],
      ],
    },
    {
      id: 'por-gen-cronica',
      name: 'Crônica literária e jornalística',
      description: 'Diferenciar a crônica literária da jornalística.',
      order: 204,
      prerequisites: ['por-gen-romance'],
      concepts: [
        ['Crônica literária', 'texto breve com elaboração estética sobre o cotidiano', 'notícia objetiva com dados factuais sem estilo pessoal'],
        ['Crônica jornalística', 'texto de jornal que comenta o cotidiano com leveza e opinião', 'poema épico publicado em livro'],
        ['Cotidiano', 'matéria-prima comum às crônicas, transformada em reflexão', 'tema histórico distante sem relação com o presente'],
      ],
    },
    {
      id: 'por-gen-ensaio',
      name: 'Ensaio',
      description: 'Reconhecer o ensaio como forma argumentativa e subjetiva.',
      order: 205,
      prerequisites: ['por-gen-cronica'],
      concepts: [
        ['Ensaio', 'texto argumentativo breve e pessoal que explora uma ideia sem esgotá-la', 'narrativa ficcional longa com enredo fechado'],
        ['Argumentação subjetiva', 'defesa de uma posição marcada pela voz do ensaísta', 'exposição neutra de dados sem qualquer interpretação'],
        ['Ensaísta', 'autor que reflete sobre um tema em forma de ensaio', 'personagem que atua em peças teatrais'],
      ],
    },
    {
      id: 'por-gen-autobiografia',
      name: 'Autobiografia e memórias',
      description: 'Diferenciar autobiografia, memória e diário.',
      order: 206,
      prerequisites: ['por-gen-ensaio'],
      concepts: [
        ['Autobiografia', 'narrativa da própria vida escrita pelo autor sobre si', 'narrativa da vida de outra pessoa feita por um biógrafo'],
        ['Memórias', 'registro de experiências vividas com foco em acontecimentos e pessoas', 'ficção inventada sem vínculo com a vida do autor'],
        ['Diário', 'escrito cotidiano datado, não necessariamente destinado ao público', 'romance publicado postumamente sem data'],
      ],
    },
    {
      id: 'por-gen-drama-moderno',
      name: 'Drama moderno',
      description: 'Reconhecer transformações do teatro moderno.',
      order: 207,
      prerequisites: ['por-gen-autobiografia'],
      concepts: [
        ['Drama moderno', 'teatro que rompe com regras clássicas e explora conflitos psicológicos e sociais', 'teatro que mantém rigorosamente as unidades aristotélicas'],
        ['Tragicomédia', 'forma que mistura elementos trágicos e cômicos', 'peça exclusivamente religiosa medieval'],
        ['Teatro de vanguarda', 'experimentação que rompe com convenções de enredo e representação', 'teatro comercial repetindo fórmulas consagradas'],
      ],
    },
    {
      id: 'por-gen-movimento',
      name: 'Movimento, escola e geração',
      description: 'Diferenciar movimento literário, escola literária e geração.',
      order: 208,
      prerequisites: ['por-gen-drama-moderno'],
      concepts: [
        ['Movimento literário', 'grupo de autores com propostas estéticas e ideológicas comuns em certo período', 'obra isolada sem relação com outras produções'],
        ['Escola literária', 'conjunto de características estéticas compartilhadas por uma época', 'instituição de ensino que forma escritores'],
        ['Geração literária', 'autores próximos no tempo e marcados por experiências comuns', 'conjunto de leitores que preferem um mesmo gênero'],
      ],
    },
  ],
};

const APPS = {
  'por-gen-epico': [
    {
      type: 'mc',
      statement: 'Em "As armas e os barões assinalados...", abertura de Os Lusíadas, reconhece-se:',
      correct: 'a abertura de uma epopeia, com narrador épico que invoca as musas',
      wrong: ['um eu lírico confessional', 'uma rubrica cênica de teatro', 'um narrador-personagem de conto'],
      explanation: 'A proposição épica anuncia armas e heróis, e o narrador invoca as musas, marcas do gênero.',
    },
    {
      type: 'tf',
      statement: 'O gênero épico narra feitos heroicos coletivos e costuma invocar as musas.',
      answer: true,
      explanation: 'A narrativa épica celebra um povo ou herói, com narrador que pode intervir e pedir inspiração.',
    },
  ],
  'por-gen-lirico': [
    {
      type: 'mc',
      statement: 'Em "Minha terra tem palmeiras / Onde canta o Sabiá", o eu lírico:',
      correct: 'expressa saudade em primeira pessoa poética, distinta do autor empírico',
      wrong: ['narra uma batalha histórica', 'é o próprio Gonçalves Dias em pessoa, sem distinção', 'é um narrador observador de romance'],
      explanation: 'O eu lírico é a voz construída no poema, que não se confunde com o autor biográfico.'
    },
    {
      type: 'tf',
      statement: 'O poema se organiza em versos, estrofes e ritmo próprio, ao contrário da prosa longa.',
      answer: true,
      explanation: 'A organização formal em versos é uma marca do texto poético.'
    },
  ],
  'por-gen-dramatico': [
    {
      type: 'mc',
      statement: 'Em uma peça teatral, a indicação "(Entra, chorando, pela porta da esquerda)" é:',
      correct: 'rubrica cênica, com indicação de cenário, gestos e entradas',
      wrong: ['fala do personagem dirigida ao público', 'narração em terceira pessoa', 'título de capítulo'],
      explanation: 'Rubricas orientam a encenação e não são ditas pelos personagens.'
    },
    {
      type: 'tf',
      statement: 'O gênero dramático é destinado à representação teatral, com diálogos e ação cênica.',
      answer: true,
      explanation: 'O texto dramático é escrito para o palco, predominando diálogos e rubricas.'
    },
  ],
  'por-gen-narrativo': [
    {
      type: 'mc',
      statement: 'Em "Era uma vez um rei que tinha três filhas. Um dia, a mais nova partiu...", o narrador é:',
      correct: 'voz que conta a história, aqui fora da ação',
      wrong: ['personagem que vive a ação e a narra', 'rubrica cênica de teatro', 'eu lírico de um soneto'],
      explanation: 'O narrador é a voz que conta; neste trecho, ele observa de fora, sem participar dos acontecimentos.'
    },
    {
      type: 'tf',
      statement: 'O enredo é a sequência de acontecimentos que compõem a história.',
      answer: true,
      explanation: 'A narrativa articula ações em um enredo, com personagens e conflitos.'
    },
  ],
  'por-gen-conto': [
    {
      type: 'mc',
      statement: 'Uma narrativa breve, com unidade de ação e poucos personagens, é:',
      correct: 'conto',
      wrong: ['romance', 'epopeia', 'ensaio'],
      explanation: 'O conto condensa uma ação única; o romance expande tramas e personagens.'
    },
    {
      type: 'tf',
      statement: 'A crônica trata de fatos do cotidiano com tom pessoal, enquanto a novela tem extensão média, entre conto e romance.',
      answer: true,
      explanation: 'São formas narrativas breves com marcas próprias: cotidiano e subjetividade na crônica; extensão intermediária na novela.'
    },
  ],
  'por-gen-fabula': [
    {
      type: 'mc',
      statement: '"A raposa e as uvas" é fábula porque:',
      correct: 'usa animais personificados e transmite uma lição moral',
      wrong: ['narra a expansão marítima', 'é um poema lírico de amor', 'é uma peça trágica em cinco atos'],
      explanation: 'A fábula é narrativa curta com seres personificados e moralidade final.'
    },
    {
      type: 'tf',
      statement: 'No apólogo, personagens podem ser humanos ou objetos, também com uma moralidade.',
      answer: true,
      explanation: 'O apólogo se aproxima da fábula, mas dispensa os animais e usa humanos, objetos ou ideias para ensinar.'
    },
  ],
  'por-gen-tragedia-comedia': [
    {
      type: 'mc',
      statement: 'Édipo Rei, com conflito grave e destino inexorável, é:',
      correct: 'tragédia',
      wrong: ['comédia', 'fábula', 'ensaio'],
      explanation: 'O herói trágico enfrenta um destino do qual não escapa, provocando temor e piedade.'
    },
    {
      type: 'tf',
      statement: 'A catarse é a purificação emocional provocada pela tragédia no espectador.',
      answer: true,
      explanation: 'O conceito, de origem aristotélica, descreve a descarga de emoções como piedade e temor.'
    },
  ],
  'por-gen-poema-epico': [
    {
      type: 'mc',
      statement: 'A invocação em um poema épico é:',
      correct: 'o pedido de inspiração às musas, no início do poema',
      wrong: ['a conclusão moral da história', 'a descrição do herói no meio da batalha', 'o diálogo entre personagens'],
      explanation: 'A invocação abre a epopeia, pedindo inspiração divina para narrar os feitos.'
    },
    {
      type: 'tf',
      statement: 'O herói épico representa valores coletivos e enfrenta provas, como Vasco da Gama em Os Lusíadas.',
      answer: true,
      explanation: 'O herói encarna os ideais do grupo e supera obstáculos em proveito da coletividade.'
    },
  ],
  'por-gen-romance': [
    {
      type: 'mc',
      statement: 'Um romance que acompanha o amadurecimento do protagonista desde a juventude é:',
      correct: 'romance de formação',
      wrong: ['romance histórico', 'conto', 'crônica'],
      explanation: 'O romance de formação focaliza o desenvolvimento do personagem ao longo do tempo.'
    },
    {
      type: 'tf',
      statement: 'O romance é uma narrativa longa em prosa, com personagens desenvolvidos e tramas amplas.',
      answer: true,
      explanation: 'Daí sua diferença em relação ao conto, breve e de ação única.'
    },
  ],
  'por-gen-cronica': [
    {
      type: 'mc',
      statement: 'Uma crônica jornalística se caracteriza por:',
      correct: 'comentar o cotidiano com leveza e opinião, em jornal ou revista',
      wrong: ['ser notícia objetiva sem estilo pessoal', 'ser poema épico em livro', 'ser fábula com animais'],
      explanation: 'A crônica parte de fatos miúdos e os comenta com voz pessoal, ao contrário da notícia objetiva.'
    },
    {
      type: 'tf',
      statement: 'A crônica literária elabora esteticamente temas do cotidiano, enquanto a jornalística os comenta com leveza.',
      answer: true,
      explanation: 'Ambas partem do cotidiano, variando o grau de elaboração estética e o veículo.'
    },
  ],
  'por-gen-ensaio': [
    {
      type: 'mc',
      statement: 'O ensaio se distingue do romance por:',
      correct: 'explorar uma ideia em argumentação breve e pessoal, sem enredo ficcional longo',
      wrong: ['ter enredo fechado e personagens', 'ser escrito apenas em versos', 'ser destinado apenas ao teatro'],
      explanation: 'O ensaio é argumentativo e subjetivo, sem a estrutura narrativa ficcional do romance.'
    },
    {
      type: 'tf',
      statement: 'O ensaísta defende uma posição marcada por sua voz, mesmo quando parte de dados.',
      answer: true,
      explanation: 'A argumentação do ensaio é subjetiva: a interpretação do autor é parte do texto.'
    },
  ],
  'por-gen-autobiografia': [
    {
      type: 'mc',
      statement: 'Um livro em que a autora narra sua própria vida é:',
      correct: 'autobiografia',
      wrong: ['biografia, pois outra pessoa narra', 'romance histórico', 'diário datado sem destinatário'],
      explanation: 'A autobiografia é a narrativa da própria vida feita pelo autor sobre si.'
    },
    {
      type: 'tf',
      statement: 'As memórias registram experiências vividas com foco em acontecimentos e pessoas, enquanto o diário é um escrito cotidiano datado.',
      answer: true,
      explanation: 'As memórias selecionam o vivido; o diário acompanha o dia a dia em datas, sem público necessariamente.'
    },
  ],
  'por-gen-drama-moderno': [
    {
      type: 'mc',
      statement: 'A peça que rompe com as unidades clássicas e explora conflito psicológico é exemplo de:',
      correct: 'drama moderno',
      wrong: ['tragédia grega', 'auto medieval religioso', 'fábula em versos'],
      explanation: 'O drama moderno abandona regras clássicas e privilegia conflitos psicológicos e sociais.'
    },
    {
      type: 'tf',
      statement: 'A tragicomédia mistura elementos trágicos e cômicos.',
      answer: true,
      explanation: 'A mistura de registros é uma das marcas da dramaturgia moderna.'
    },
  ],
  'por-gen-movimento': [
    {
      type: 'mc',
      statement: 'Autores próximos no tempo e marcados por experiências comuns formam uma:',
      correct: 'geração literária',
      wrong: ['escola literária', 'instituição de ensino', 'conjunto de leitores'],
      explanation: 'A geração se define pela proximidade temporal e por experiências compartilhadas, distintos de escola e movimento.'
    },
    {
      type: 'tf',
      statement: 'O movimento literário reúne autores com propostas estéticas e ideológicas comuns em certo período.',
      answer: true,
      explanation: 'O movimento supõe um grupo organizado em torno de propostas, como o modernismo.'
    },
  ],
};

for (const skill of spec.skills) {
  const apps = APPS[skill.id];
  if (!apps) throw new Error(`apps ausentes para ${skill.id}`);
  skill.apps = apps;
}

export default spec;
