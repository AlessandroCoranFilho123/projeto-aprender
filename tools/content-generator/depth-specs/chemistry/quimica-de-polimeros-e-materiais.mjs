// Química de polímeros e materiais (orderIndex 32).
const S = (id, name, description, order, prerequisites, concepts, extra = {}) => ({
  id, name, description, order, prerequisites, concepts, ...extra,
});

const P = 'qui-quimica-de-polimeros-e-materiais';

const spec = {
  discipline: 'chemistry',
  subject: 'quimica-de-polimeros-e-materiais',
  orderIndex: 32,
  title: 'Química de polímeros e materiais',
  description: 'Trilha completa de ciência de polímeros: estrutura e massas molares, polimerizações, copolímeros, cristalinidade, transições, mecânica, processamento, nanocompósitos e caracterização.',
  context: 'Este tema conecta a síntese e a estrutura macromolecular às propriedades térmicas, mecânicas e funcionais dos materiais poliméricos.',
  resources: [
    { title: 'Wikipédia — Polímero', url: 'https://pt.wikipedia.org/wiki/Pol%C3%ADmero', kind: 'article' },
  ],
  skills: [
    S(`${P}-classificacao`, 'Classificação e estrutura de polímeros',
      'Reconhecer monômeros, homopolímeros e termoplásticos.',
      201, [], [
        ['Polímero', 'macromolécula formada pela repetição de unidades monoméricas', 'molécula pequena que não se repete'],
        ['Monômero', 'unidade que se repete na cadeia polimérica', 'polímero de baixa massa molar'],
        ['Homopolímero', 'cadeia formada por um único tipo de monômero', 'cadeia com dois ou mais monômeros diferentes'],
        ['Termoplástico', 'polímero que amolece com aquecimento e pode ser reprocessado', 'polímero que não funde porque é reticulado covalentemente'],
      ]),
    S(`${P}-massas-molares`, 'Massas molares médias',
      'Calcular Mn, Mw, polidispersão e grau de polimerização.',
      211, [`${P}-classificacao`], [
        ['Massa molar numérica média', 'Mn = soma(Ni Mi)/soma(Ni), sensível ao número de cadeias', 'média ponderada pela massa, que é Mw'],
        ['Massa molar ponderal média', 'Mw = soma(Ni Mi²)/soma(Ni Mi), sensível às cadeias grandes', 'média simples das massas molares'],
        ['Polidispersão', 'índice D = Mw/Mn, igual a 1 em polímero monodisperso', 'razão Mn/Mw, que é menor que 1'],
        ['Grau de polimerização', 'número médio de unidades monoméricas por cadeia', 'massa molar do monômero isolado'],
      ], {
        apps: ({ randint, pick, decimal }) => {
          const M0 = pick([60, 100, 104]);
          const dp = randint(5, 20);
          const Mn = M0 * dp;
          const ratio = pick([1.5, 2, 3]);
          const Mw = Math.round(Mn * ratio);
          return [
            {
              type: 'numeric',
              statement: `Um polímero tem Mn = ${Mn} g/mol e o monômero tem massa molar ${M0} g/mol. Qual é o grau de polimerização médio?`,
              value: dp,
              explanation: `DP = Mn/M0 = ${Mn}/${M0} = ${dp}.`,
            },
            {
              type: 'numeric',
              statement: `Uma amostra polimérica tem Mn = ${Mn} g/mol e Mw = ${Mw} g/mol. Qual é o índice de polidispersão D = Mw/Mn?`,
              value: ratio,
              explanation: `D = Mw/Mn = ${Mw}/${Mn} = ${decimal(ratio)}.`,
            },
          ];
        },
      }),
    S(`${P}-cadeia`, 'Polimerização em cadeia',
      'Descrever as etapas da polimerização por adição.',
      301, [`${P}-massas-molares`], [
        ['Polimerização por adição', 'crescimento por adição de monômeros a um centro ativo radicalar, aniônico ou catiônico', 'crescimento por reação entre grupos funcionais com perda de molécula'],
        ['Iniciação', 'formação do centro ativo a partir do iniciador', 'etapa em que o centro ativo é destruído'],
        ['Propagação', 'adições sucessivas que alongam a cadeia', 'etapa que combina duas cadeias em uma rede reticulada'],
        ['Terminação', 'desativação do centro ativo por combinação ou desproporcionamento', 'etapa que cria novos centros ativos'],
      ]),
    S(`${P}-etapas`, 'Polimerização por etapas',
      'Aplicar policondensação e a equação de Carothers.',
      311, [`${P}-cadeia`], [
        ['Policondensação', 'reação entre grupos funcionais com eliminação de pequena molécula', 'adição de monômeros sem perda de nenhum grupo'],
        ['Grupos funcionais', 'reagem entre si e exigem pureza e estequiometria adequadas', 'não influenciam a massa molar final'],
        ['Equação de Carothers', 'relaciona o grau de polimerização ao grau de conversão p em A-A + B-B', 'prevê grau de polimerização independente da conversão'],
        ['Estágio inicial', 'monômeros formam dímeros, trímeros e oligômeros antes das cadeias longas', 'cadeias longas aparecem já na primeira etapa'],
      ], {
        formulas: ['$X_n = \\frac{1}{1-p}$ para A-A + B-B estequiométrico'],
        apps: ({ pick }) => {
          const p = pick([0.9, 0.95, 0.98, 0.99]);
          const xn = Math.round(1 / (1 - p));
          return [{
            type: 'numeric',
            statement: `Em uma policondensação A-A + B-B estequiométrica com grau de conversão p = ${String(p).replace('.', ',')}, qual é o grau de polimerização médio Xn?`,
            value: xn,
            explanation: `Xn = 1/(1 - p) = 1/(1 - ${String(p).replace('.', ',')}) = ${xn}.`,
          }];
        },
      }),
    S(`${P}-copolimeros`, 'Copolímeros',
      'Distinguir arranjos de sequência em copolímeros.',
      321, [`${P}-etapas`], [
        ['Copolímero aleatório', 'monômeros distribuídos sem ordem definida', 'monômeros em blocos longos alternados'],
        ['Copolímero em bloco', 'segmentos longos de cada monômero', 'alternância rigorosa de monômeros'],
        ['Copolímero alternado', 'sequência do tipo ABAB', 'mistura física de dois homopolímeros'],
        ['Copolímero enxertado', 'cadeias de um monômero enxertadas sobre a cadeia principal de outro', 'polímero em que todas as cadeias têm a mesma massa'],
      ]),
    S(`${P}-cristalinidade`, 'Cristalinidade e morfologia',
      'Interpretar lamelas, esferulitos e fração amorfa.',
      331, [`${P}-copolimeros`], [
        ['Cristalinidade', 'fração de cadeias ordenadas em regiões cristalinas, metaestáveis', 'fração amorfa que determina a rigidez'],
        ['Lamelas', 'cristais finos formados por cadeias dobradas', 'regiões amorfas emaranhadas'],
        ['Esferulitos', 'agregados lamelares radiais observados em filmes poliméricos', 'cadeias isoladas em solução diluída'],
        ['Região amorfa', 'cadeias desordenadas que conferem flexibilidade', 'parte cristalina que funde em temperatura definida'],
      ]),
    S(`${P}-transicoes`, 'Transições térmicas',
      'Diferenciar Tg e Tm em materiais amorfos e semicristalinos.',
      341, [`${P}-cristalinidade`], [
        ['Temperatura de transição vítrea', 'Tg, em que a mobilidade da fase amorfa muda abruptamente', 'temperatura de fusão completa dos cristais'],
        ['Temperatura de fusão', 'Tm, em que as regiões cristalinas se desorganizam', 'transição do vidro para o fundido sem cristais'],
        ['Semicristalino', 'exibe a Tg da fração amorfa e a Tm dos cristais', 'material apenas cristalino, sem fase amorfa'],
        ['Tg e estrutura', 'cadeias rígidas e interações fortes elevam a Tg', 'Tg independente da flexibilidade da cadeia'],
      ]),
    S(`${P}-borracha`, 'Elasticidade da borracha',
      'Explicar a elasticidade entrópica de redes reticuladas.',
      351, [`${P}-transicoes`], [
        ['Elasticidade entrópica', 'força de retorno pela redução da entropia conformacional ao estirar', 'energia interna de ligações esticadas como causa principal'],
        ['Reticulação', 'ligações covalentes que impedem o escoamento e mantêm a memória de forma', 'ligações que permitem às cadeias fluir livremente'],
        ['Dependência térmica', 'em elastômeros ideais, a força de retorno cresce com a temperatura', 'a força diminui com a temperatura porque a borracha amolece'],
      ]),
    S(`${P}-mecanicas`, 'Propriedades mecânicas',
      'Ler curvas tensão-deformação e módulos.',
      361, [`${P}-borracha`], [
        ['Módulo de Young', 'razão entre tensão e deformação na região elástica', 'tensão máxima antes da ruptura'],
        ['Tensão de escoamento', 'limite em que a deformação plástica se inicia', 'tensão em que o material retorna perfeitamente ao estado original'],
        ['Alongamento na ruptura', 'deformação total até a fratura', 'energia absorvida antes da fratura'],
        ['Tenacidade', 'energia absorvida até a fratura', 'rigidez medida pelo módulo elástico'],
      ]),
    S(`${P}-processamento`, 'Processamento de polímeros',
      'Reconhecer extrusão, injeção e sopro.',
      371, [`${P}-mecanicas`], [
        ['Extrusão', 'forçar o polímero fundido através de uma matriz', 'moldagem por sopro em molde fechado'],
        ['Injeção', 'fundir e injetar o polímero em um molde', 'prensagem do pó apenas a frio'],
        ['Sopro', 'inflar um parison contra as paredes do molde', 'extrusão de perfis contínuos sem molde'],
        ['Viscosidade de fusão', 'depende da massa molar e da temperatura durante o processamento', 'é constante e independe do polímero'],
      ]),
    S(`${P}-nanocompositos`, 'Nanocompósitos',
      'Descrever cargas nanométricas e esfoliação.',
      381, [`${P}-processamento`], [
        ['Nanocompósito', 'polímero com carga de dimensão nanométrica dispersa', 'mistura de dois polímeros de alta massa molar'],
        ['Esfoliação', 'dispersão completa das lamelas de argila na matriz', 'aglomeração das lamelas em pilhas grandes'],
        ['Percolação', 'formação de rede contínua de carga que altera as propriedades', 'concentração em que a carga se dissolve na matriz'],
        ['Área superficial específica', 'grande área da carga modifica propriedades com pouca massa', 'massa da carga dividida pelo volume do recipiente'],
      ]),
    S(`${P}-condutores`, 'Polímeros condutores',
      'Explicar conjugação, dopagem e portadores.',
      391, [`${P}-nanocompositos`], [
        ['Polímero condutor', 'cadeia conjugada que, dopada, conduz eletricidade', 'polímero saturado que conduz pela mobilidade de prótons'],
        ['Polianilina', 'polímero conjugado cujos estados oxidados e de protonação alteram a condutividade', 'polímero saturado usado apenas como isolante'],
        ['Dopagem', 'oxidação ou redução da cadeia que cria portadores de carga', 'adição de plastificante que amolece o polímero'],
        ['Polaron e bipolaron', 'portadores estendidos ao longo da cadeia conjugada', 'íons livres da solução que não interagem com a cadeia'],
      ]),
    S(`${P}-biopolimeros`, 'Biopolímeros e degradação',
      'Avaliar bioplásticos, biodegradação e hidrólise.',
      401, [`${P}-condutores`], [
        ['Bioplástico', 'polímero de fonte renovável ou biodegradável', 'polímero fóssil que não degrada'],
        ['Biodegradação', 'quebra por micro-organismos em moléculas simples', 'decomposição apenas por calor, sem ação biológica'],
        ['PLA', 'poliéster de ácido lático obtido de fontes renováveis e hidrolisável', 'poliamida sintética não degradável'],
        ['Hidrólise de poliésteres', 'degradação pela água, mais rápida em meio ácido ou básico', 'oxidação radicalar que só ocorre na ausência de água'],
      ]),
    S(`${P}-aditivos`, 'Aditivos e estabilização',
      'Entender plastificantes, antioxidantes e cargas.',
      411, [`${P}-biopolimeros`], [
        ['Plastificante', 'aumenta a mobilidade e reduz a Tg', 'aumenta a rigidez e eleva a Tg'],
        ['Antioxidante', 'intercepta radicais formados por oxidação', 'inicia a oxidação para acelerar a degradação'],
        ['Carga reforçante', 'aumenta módulo e resistência com perda de alongamento', 'reduz sempre a resistência mecânica'],
        ['Retardante de chama', 'reduz a propagação do fogo', 'aumenta a inflamabilidade do material'],
      ]),
    S(`${P}-caracterizacao`, 'Caracterização de polímeros',
      'Escolher técnicas para massa molar, transições e composição.',
      421, [`${P}-aditivos`], [
        ['Cromatografia de exclusão por tamanho', 'separa por volume hidrodinâmico e determina a distribuição de massas molares', 'separa por massa em fase gasosa'],
        ['Calorimetria exploratória diferencial', 'mede fluxo de calor e revela Tg, Tm e cristalinidade', 'mede apenas a condutividade elétrica'],
        ['Análise termogravimétrica', 'mede a perda de massa com a temperatura', 'mede a massa molar absoluta por osmometria'],
        ['Espectroscopia no infravermelho', 'identifica grupos funcionais por vibrações', 'identifica a massa molar pelo tempo de retenção'],
      ]),
  ],
};

// Aplicações autorais adicionais por skill (as declaradas acima são preservadas).
const EXTRA_APPS = {
  'qui-quimica-de-polimeros-e-materiais-classificacao': () => [
    {
      type: 'mc',
      statement: 'Qual destes materiais é um termofixo, que reticula e não pode ser refundido?',
      correct: 'resina epóxi curada',
      wrong: [
        'polietileno de alta densidade',
        'poliestireno',
        'poli(tereftalato de etileno)',
      ],
      explanation: 'A epóxi cura formando rede covalente tridimensional irreversível. PE, PS e PET são termoplásticos: amolecem ao aquecer e podem ser reprocessados.',
    },
    {
      type: 'tf',
      statement: 'Um elastômero termoplástico em bloco, como o SBS, não pode ser reprocessado porque suas cadeias são reticuladas covalentemente.',
      answer: false,
      explanation: 'O SBS é reticulado fisicamente: domínios rígidos de estireno atuam como pontos de ancoragem que se desfazem ao aquecer. Por isso ele é termoplástico e pode ser reprocessado, diferente de uma borracha vulcanizada.',
    },
  ],
  'qui-quimica-de-polimeros-e-materiais-cadeia': ({ pick, decimal }) => {
    const Mn = pick([50000, 100000]);
    const m = pick([10, 20]);
    const n = Math.round((m / Mn) * 1000 * 10000) / 10000;
    return [
      {
        type: 'numeric',
        statement: `Uma amostra de ${m} g de um polímero tem Mn = ${Mn} g/mol. Quantos milimols de cadeias poliméricas ela contém?`,
        value: n,
        explanation: `n = m/Mn = ${m}/${Mn} = ${decimal(m / Mn)} mol = ${decimal(n)} mmol.`,
      },
      {
        type: 'mc',
        statement: 'Qual destes monômeros polimeriza por adição radicalar?',
        correct: 'estireno',
        wrong: [
          'ácido adípico',
          'etilenoglicol',
          'hexametilenodiamina',
        ],
        explanation: 'O estireno tem dupla ligação C=C e cresce por adição em cadeia. Ácido adípico, etilenoglicol e hexametilenodiamina são bifuncionais e polimerizam por etapas (policondensação).',
      },
    ];
  },
  'qui-quimica-de-polimeros-e-materiais-etapas': ({ pick, decimal }) => {
    const alvo = pick([50, 100, 200]);
    const p = Math.round((1 - 1 / alvo) * 10000) / 10000;
    return [
      {
        type: 'numeric',
        statement: `Em uma policondensação A-A + B-B estequiométrica, qual grau de conversão p é necessário para atingir Xn = ${alvo}?`,
        value: p,
        explanation: `Xn = 1/(1 − p) → p = 1 − 1/Xn = 1 − 1/${alvo} = ${decimal(p)} (${decimal(p * 100)}%).`,
      },
      {
        type: 'mc',
        statement: 'O que acontece com a massa molar máxima de uma policondensação A-A + B-B se a estequiometria for desbalanceada?',
        correct: 'ela fica limitada, pois o excesso de um grupo funcional encerra as cadeias',
        wrong: [
          'ela aumenta, pois há mais monômero disponível',
          'ela não muda, pois só depende da conversão',
          'ela dobra, pois cada excesso cria dois centros ativos',
        ],
        explanation: 'A equação de Carothers com desbalanceamento inclui o fator (1 + r)/(1 − r): quando a razão r entre grupos se afasta de 1, o Xn máximo cai. Por isso a pureza e a estequiometria são críticas.',
      },
    ];
  },
  'qui-quimica-de-polimeros-e-materiais-copolimeros': () => [
    {
      type: 'mc',
      statement: 'Como se chama o copolímero com sequência do tipo ABABAB?',
      correct: 'alternado',
      wrong: [
        'aleatório',
        'em bloco',
        'enxertado',
      ],
      explanation: 'Alternado = ...ABAB...; aleatório não tem padrão; em bloco tem segmentos longos de cada monômero; enxertado tem ramos de um monômero sobre a cadeia principal de outro.',
    },
    {
      type: 'tf',
      statement: 'A mistura física de dois homopolímeros é considerada um copolímero.',
      answer: false,
      explanation: 'Copolímero exige monômeros unidos covalentemente na mesma cadeia. A mistura física de dois polímeros é uma blenda, com domínios separados.',
    },
  ],
  'qui-quimica-de-polimeros-e-materiais-cristalinidade': ({ pick, decimal }) => {
    const rho = pick([0.92, 0.94, 0.95]);
    const rhoC = 1.0;
    const rhoA = 0.85;
    const x = Math.round(((rho - rhoA) / (rhoC - rhoA)) * 100 * 1000) / 1000;
    return [
      {
        type: 'numeric',
        statement: `Um polietileno tem densidade ${decimal(rho)} g/cm³, com densidade da fase cristalina 1,00 g/cm³ e da amorfa 0,85 g/cm³. Qual é a fração cristalina, em %?`,
        value: x,
        explanation: `ρ = x ρc + (1 − x) ρa → x = (ρ − ρa)/(ρc − ρa) = (${decimal(rho)} − 0,85)/(1,00 − 0,85) = ${decimal(x)} = ${decimal(x * 100)}%.`,
      },
      {
        type: 'mc',
        statement: 'Por que polímeros nunca apresentam cristalinidade de 100%?',
        correct: 'emaranhamento e imperfeições cinéticas impedem o ordenamento completo das cadeias',
        wrong: [
          'porque a fusão dos cristais é sempre reversível',
          'porque as lamelas são maiores que a célula unitária',
          'porque todos os polímeros são reticulados covalentemente',
        ],
        explanation: 'Cadeias longas e emaranhadas cristalizam parcialmente, deixando regiões amorfas entre lamelas. A cristalinidade é cineticamente controlada e nunca completa.',
      },
    ];
  },
  'qui-quimica-de-polimeros-e-materiais-transicoes': () => [
    {
      type: 'mc',
      statement: 'No DSC de um PET semicristalino aquecido, qual conjunto de eventos pode ser observado?',
      correct: 'Tg da fração amorfa, eventual cristalização fria e Tm dos cristais',
      wrong: [
        'apenas Tm, pois a fração amorfa não tem transições',
        'apenas Tg, pois o PET é totalmente amorfo',
        'apenas degradação oxidativa, sem transições térmicas',
      ],
      explanation: 'A fração amorfa relaxa na Tg; acima dela, cadeias podem cristalizar (cristalização fria, exotérmica) e depois os cristais fundem na Tm (endotérmica).',
    },
    {
      type: 'tf',
      statement: 'A Tg é uma transição cinética (relaxação), enquanto a Tm é uma transição termodinâmica de primeira ordem.',
      answer: true,
      explanation: 'A fusão tem calor latente e descontinuidade em V e S. A Tg reflete a mudança de mobilidade e depende da taxa de aquecimento, não sendo uma transição de equilíbrio.',
    },
  ],
  'qui-quimica-de-polimeros-e-materiais-borracha': () => [
    {
      type: 'mc',
      statement: 'Por que a borracha vulcanizada não escoa como um polímero linear fundido?',
      correct: 'as ligações covalentes entre cadeias formam uma rede que impede o escoamento',
      wrong: [
        'porque a cristalinidade impede a mobilidade das cadeias',
        'porque o enxofre aumenta a massa molar do monômero',
        'porque as cadeias se tornam totalmente rígidas e estendidas',
      ],
      explanation: 'A vulcanização cria pontos de reticulação covalente: as cadeias deformam, mas não deslizam umas sobre as outras, preservando a memória de forma.',
    },
    {
      type: 'tf',
      statement: 'Em um elastômero ideal, a força de retorno aumenta com a temperatura.',
      answer: true,
      explanation: 'A elasticidade é entrópica: f = −T(∂S/∂L). Como estirar reduz a entropia conformacional, maior T aumenta a força de retorno, comportamento oposto ao de um sólido energético comum.',
    },
  ],
  'qui-quimica-de-polimeros-e-materiais-mecanicas': ({ pick, decimal }) => {
    const sigma = pick([10, 20]);
    const eps = pick([0.01, 0.05]);
    const E = Math.round((sigma / eps) * 1000) / 1000;
    return [
      {
        type: 'numeric',
        statement: `Em um ensaio de tração na região elástica, o material suporta tensão de ${sigma} MPa com deformação de ${decimal(eps)}. Qual é o módulo de Young, em MPa?`,
        value: E,
        explanation: `E = σ/ε = ${sigma}/${decimal(eps)} = ${decimal(E)} MPa.`,
      },
      {
        type: 'mc',
        statement: 'Um polímero com baixo módulo, alta deformação na ruptura e alta tenacidade é típico de qual classe?',
        correct: 'elastômero',
        wrong: [
          'vidro acrílico rígido',
          'fibra de carbono',
          'termofixo altamente reticulado',
        ],
        explanation: 'Elastômeros são macios (baixo módulo), muito deformáveis e absorvem bastante energia antes de romper. Materiais como vidro acrílico e termofixos são rígidos e quebradiços; fibras de carbono são rígidas e resistentes.',
      },
    ];
  },
  'qui-quimica-de-polimeros-e-materiais-processamento': () => [
    {
      type: 'mc',
      statement: 'Qual sequência é usada na produção de garrafas PET?',
      correct: 'injeção de uma pré-forma e sopro subsequente dentro do molde',
      wrong: [
        'extrusão contínua de perfis e corte',
        'compressão pura do pó a frio',
        'calandragem de filmes e termoformação',
      ],
      explanation: 'A pré-forma é injetada e depois soprada (estiramento biaxial) contra o molde, orientando as cadeias e aumentando a resistência da garrafa.',
    },
    {
      type: 'tf',
      statement: 'A viscosidade do polímero fundido diminui quando a temperatura aumenta.',
      answer: true,
      explanation: 'Maior temperatura aumenta o volume livre e a mobilidade das cadeias, reduzindo a viscosidade de cisalhamento, o que facilita o processamento (mas também favorece degradação).',
    },
  ],
  'qui-quimica-de-polimeros-e-materiais-nanocompositos': () => [
    {
      type: 'mc',
      statement: 'Qual vantagem um nanocompósito de argila tem sobre um compósito convencional com fibra de vidro?',
      correct: 'ganhos de módulo e barreira com teores de carga muito menores',
      wrong: [
        'dispensa a etapa de mistura com o polímero',
        'elimina qualquer necessidade de compatibilização',
        'aumenta a densidade do material final',
      ],
      explanation: 'A alta área superficial específica das nanopartículas permite reforçar e melhorar a barreira com pouca massa de carga, mantendo leveza e processabilidade.',
    },
    {
      type: 'tf',
      statement: 'A percolação marca a formação de uma rede contínua de carga, mudando abruptamente propriedades como a condutividade elétrica.',
      answer: true,
      explanation: 'Abaixo do limiar de percolação os portadores ficam isolados; acima dele surge um caminho contínuo, e a condutividade cresce por ordens de grandeza.',
    },
  ],
  'qui-quimica-de-polimeros-e-materiais-condutores': () => [
    {
      type: 'mc',
      statement: 'O que a dopagem oxidativa (p-doping) faz na polianilina?',
      correct: 'remove elétrons da cadeia, criando polarons positivos que conduzem',
      wrong: [
        'adiciona prótons ao anel sem alterar o número de elétrons',
        'reticula covalentemente as cadeias, torneando-as rígidas',
        'quebra a conjugação, tornando o material isolante',
      ],
      explanation: 'A oxidação da cadeia conjugada gera estados de carga (polarons/bipolarons) que transportam carga ao longo da cadeia; a protonação modula esse equilíbrio.',
    },
    {
      type: 'tf',
      statement: 'A condutividade de polímeros conjugados depende da extensão da conjugação e do grau de dopagem.',
      answer: true,
      explanation: 'Defeitos, quebras de conjugação e baixa dopagem limitam a mobilidade dos portadores; cadeias estendidas e bem dopadas conduzem mais.',
    },
  ],
  'qui-quimica-de-polimeros-e-materiais-biopolimeros': () => [
    {
      type: 'mc',
      statement: 'Por que o PLA se degrada em meio fisiológico?',
      correct: 'é um poliéster que sofre hidrólise da ligação éster, acelerada por água e condições ácidas ou enzimáticas',
      wrong: [
        'é uma poliamida que sofre hidrólise das ligações peptídicas',
        'é reticulado covalentemente e só degrada por radiação UV',
        'é totalmente apolar e insolúvel em água',
      ],
      explanation: 'O PLA (poliácido lático) tem ligações éster hidrolisáveis, o que permite sua degradação em ácido lático, absorvível pelo organismo.',
    },
    {
      type: 'tf',
      statement: 'Todo bioplástico é necessariamente biodegradável.',
      answer: false,
      explanation: 'Bioplástico indica origem renovável (ou biodegradabilidade), não as duas coisas: polietileno verde (de cana) é biobased, mas não biodegradável. E alguns fósseis são compostáveis.',
    },
  ],
  'qui-quimica-de-polimeros-e-materiais-aditivos': () => [
    {
      type: 'mc',
      statement: 'Qual é o efeito de um plastificante na temperatura de transição vítrea?',
      correct: 'reduz a Tg, aumentando a mobilidade das cadeias',
      wrong: [
        'aumenta a Tg, tornando o polímero mais rígido',
        'não altera a Tg, apenas a cor do material',
        'elimina sempre a cristalinidade, sem afetar a Tg',
      ],
      explanation: 'Moléculas pequenas se acomodam entre cadeias e reduzem as interações entre elas, aumentando o volume livre e a mobilidade: a Tg cai.',
    },
    {
      type: 'tf',
      statement: 'Antioxidantes fenólicos atuam interceptando radicais que propagam a oxidação do polímero.',
      answer: true,
      explanation: 'Eles transferem um hidrogênio fenólico a radicais alcoxila/peroxila, formando radicais estabilizados por ressonância e interrompendo a cadeia de oxidação.',
    },
  ],
  'qui-quimica-de-polimeros-e-materiais-caracterizacao': () => [
    {
      type: 'mc',
      statement: 'Qual técnica determina a distribuição de massas molares de um polímero?',
      correct: 'cromatografia de exclusão por tamanho (SEC/GPC) com detector apropriado',
      wrong: [
        'calorimetria exploratória diferencial (DSC)',
        'análise termogravimétrica (TGA)',
        'espectroscopia no infravermelho (IV)',
      ],
      explanation: 'A SEC separa as cadeias por volume hidrodinâmico, e o detector (índice de refração, viscosimétrico, multiângulo) permite obter Mn, Mw e o índice de polidispersão. DSC e TGA medem transições e perda de massa; IV mostra grupos funcionais.',
    },
    {
      type: 'tf',
      statement: 'O DSC permite observar Tg, Tm e entalpia de fusão, da qual se estima a cristalinidade.',
      answer: true,
      explanation: 'A área do pico endotérmico de fusão dá ΔHf; comparando com ΔHf do cristal 100% puro estima-se a fração cristalina. A Tg aparece como degrau na linha de base.',
    },
  ],
};
const skillById = new Map(spec.skills.map((skill) => [skill.id, skill]));
for (const [id, extra] of Object.entries(EXTRA_APPS)) {
  const skill = skillById.get(id);
  if (!skill) throw new Error(`EXTRA_APPS: skill inexistente ${id}`);
  const base = skill.apps;
  skill.apps = (ctx) => [
    ...(typeof base === 'function' ? base(ctx) : (base ?? [])),
    ...extra(ctx),
  ];
}

export default spec;
