// Química inorgânica avançada (orderIndex 25).
const S = (id, name, description, order, prerequisites, concepts, extra = {}) => ({
  id, name, description, order, prerequisites, concepts, ...extra,
});

const P = 'qui-quimica-inorganica-avancada';

const spec = {
  discipline: 'chemistry',
  subject: 'quimica-inorganica-avancada',
  orderIndex: 25,
  title: 'Química inorgânica avançada — coordenação, sólidos e bioinorgânica',
  description: 'Trilha completa de química inorgânica universitária: periodicidade, ligação, simetria, complexos, campo cristalino, sólidos e bioinorgânica.',
  context: 'Este tema conecta a estrutura eletrônica dos elementos à química de coordenação, aos sólidos cristalinos e às aplicações biológicas e medicinais dos metais.',
  resources: [
    { title: 'Wikipédia — Química inorgânica', url: 'https://pt.wikipedia.org/wiki/Qu%C3%ADmica_inorg%C3%A2nica', kind: 'article' },
  ],
  skills: [
    S(`${P}-periodicidade`, 'Estrutura atômica e periodicidade',
      'Explicar tendências periódicas a partir da carga nuclear efetiva e da blindagem.',
      201, [], [
        ['Raio atômico ao longo do período', 'diminui ao longo do período e aumenta ao descer no grupo', 'aumenta ao longo do período porque há mais prótons'],
        ['Primeira energia de ionização', 'energia mínima para remover um elétron de um átomo gasoso no estado fundamental', 'energia liberada ao adicionar um elétron ao átomo'],
        ['Afinidade eletrônica', 'variação de energia ao adicionar um elétron a um átomo gasoso', 'energia necessária para remover um elétron do cátion'],
        ['Contração lantanídea', 'diminuição do raio pela blindagem imperfeita dos orbitais 4f', 'aumento do raio pela expansão dos orbitais 4f'],
      ]),
    S(`${P}-ligacao-covalente`, 'Ligação covalente e teoria de orbitais',
      'Aplicar TOM e VSEPR à forma e à ordem de ligação.',
      211, [`${P}-periodicidade`], [
        ['Teoria do orbital molecular', 'combinação de orbitais atômicos em orbitais ligantes e antiligantes delocalizados', 'formação de orbitais que sempre reduzem a energia, sem nó antiligante'],
        ['Ordem de ligação pela TOM', 'metade da diferença entre elétrons ligantes e antiligantes', 'número total de elétrons da molécula dividido por dois'],
        ['Hibridização do N em NH3', 'sp3 com um par não ligante que resulta em geometria piramidal', 'sp2 planar porque o nitrogênio não teria pares livres'],
        ['Geometria VSEPR', 'arranjo que minimiza a repulsão entre pares ligantes e não ligantes', 'arranjo que maximiza a separação apenas dos pares ligantes'],
      ]),
    S(`${P}-simetria`, 'Simetria molecular e teoria de grupos',
      'Identificar elementos de simetria e grupos pontuais.',
      301, [`${P}-ligacao-covalente`], [
        ['Elemento de simetria', 'operação como rotação ou reflexão que deixa a molécula idêntica', 'qualquer deformação que altera a forma da molécula'],
        ['Eixo de rotação Cn', 'rotação de 360/n graus que reproduz a molécula', 'reflexão em plano que contém o eixo principal'],
        ['Grupo pontual', 'conjunto completo de operações de simetria de uma molécula', 'lista das ligações químicas presentes na molécula'],
        ['Centro de inversão', 'operação que leva cada átomo à posição oposta em relação ao centro', 'eixo helicoidal de rotação combinado com translação'],
      ]),
    S(`${P}-coordenacao`, 'Compostos de coordenação',
      'Descrever a esfera de coordenação, a nomenclatura e a isomeria de complexos.',
      311, [`${P}-simetria`], [
        ['Número de coordenação', 'número de átomos doadores ligados diretamente ao íon metálico', 'carga total do complexo somada aos ligantes'],
        ['Ligante bidentado', 'doador que se liga ao metal por dois átomos, como a etilenodiamina', 'ligante que ocupa duas esferas separadas sem qualquer ligação'],
        ['Isomeria cis-trans', 'arranjos espaciais distintos de ligantes em complexos quadrados ou octaédricos', 'troca de ligantes por elétrons da esfera interna'],
        ['Quiralidade de complexos', 'complexos tris-bidentados com arranjos Λ e Δ que são imagens especulares', 'complexos sempre aquirais por possuírem um centro metálico'],
      ], {
        apps: ({ pick }) => {
          const q = pick([-4, -3]);
          const x = q + 6;
          return [{
            type: 'numeric',
            statement: `No complexo [Fe(CN)6]${q === -4 ? '4-' : '3-'}, qual é o número de oxidação do ferro?`,
            value: x,
            explanation: `x + 6(-1) = ${q}, logo x = ${q} + 6 = +${x}.`,
          }];
        },
      }),
    S(`${P}-campo-cristalino`, 'Teoria do campo cristalino',
      'Prever desdobramentos e configurações eletrônicas em complexos.',
      321, [`${P}-coordenacao`], [
        ['Desdobramento em campo octaédrico', 'orbitais d divididos em t2g (mais baixos) e eg (mais altos) pela repulsão dos ligantes', 'orbitais d permanecem degenerados porque os ligantes são iguais'],
        ['Parâmetro Δo (10 Dq)', 'energia do desdobramento entre t2g e eg em campo octaédrico', 'energia de emparelhamento de dois elétrons no mesmo orbital'],
        ['Campo tetraédrico', 'desdobramento invertido e menor, com Δt aproximadamente 4/9 de Δo', 'desdobramento maior que o octaédrico porque há quatro ligantes'],
        ['Série espectroquímica', 'ordenação de ligantes pela força de desdobramento que produzem', 'ordenação dos metais pela massa atômica'],
      ], {
        formulas: ['$\\Delta_t \\approx \\frac{4}{9}\\Delta_o$', '$CFSE = (-0,4 n_{t2g} + 0,6 n_{eg})\\Delta_o$'],
        apps: ({ randint }) => {
          const n = randint(1, 9);
          const nt2g = n <= 3 ? n : n <= 5 ? 3 : Math.min(6, 3 + (n - 5));
          const neg = n <= 3 ? 0 : n <= 5 ? n - 3 : Math.min(4, 2 + Math.max(0, n - 8));
          const value = -4 * nt2g + 6 * neg;
          return [{
            type: 'numeric',
            statement: `Um complexo octaédrico de spin alto tem configuração d${n}. Qual é a energia de estabilização do campo cristalino (CFSE), em Dq, desprezando a energia de emparelhamento?`,
            value,
            explanation: `Com n = ${n} em spin alto: n_t2g = ${nt2g} e n_eg = ${neg}. CFSE = (-0,4 × ${nt2g} + 0,6 × ${neg}) × 10 Dq = ${value} Dq.`,
          }];
        },
      }),
    S(`${P}-campo-ligante`, 'Teoria do campo ligante e espectros',
      'Interpretar cores e transições eletrônicas de complexos.',
      331, [`${P}-campo-cristalino`], [
        ['Teoria do campo ligante', 'combinação de eletrostática com covalência entre metal e ligante', 'modelo puramente iônico que ignora qualquer interação orbital'],
        ['Efeito nefelauxético', 'expansão da nuvem d que reduz a repulsão intereletrônica em relação ao íon livre', 'contração dos orbitais d pelo ligante que aumenta o parâmetro B'],
        ['Transições d-d', 'absorções em UV-Vis que explicam a cor de complexos', 'transições que ocorrem apenas no infravermelho distante'],
        ['Regras de seleção', 'restrições de spin e paridade que tornam algumas transições proibidas', 'regras que determinam o número de ligantes do complexo'],
      ]),
    S(`${P}-estabilidade-quelatos`, 'Estabilidade e efeito quelato',
      'Comparar constantes de estabilidade e a influência do pH.',
      341, [`${P}-campo-ligante`], [
        ['Efeito quelato', 'aumento da estabilidade ao formar anéis com ligante polidentado, em parte por favor entrópico', 'diminuição da estabilidade porque o anel sempre impõe tensão desfavorável'],
        ['Constante de estabilidade', 'constante de formação do complexo a partir de metal e ligantes livres', 'produto de solubilidade do sal metálico precipitado'],
        ['Constante condicional', 'constante efetiva em pH fixo, que corrige a protonação do ligante', 'constante termodinâmica que independe do pH'],
        ['Saturação da esfera', 'ligantes monodentados completam as posições de coordenação disponíveis', 'ligantes bidentados que ocupam apenas uma posição'],
      ]),
    S(`${P}-reacoes-complexos`, 'Reações e mecanismos de complexos',
      'Distinguir labilidade, mecanismos de troca e catálise por metais.',
      351, [`${P}-estabilidade-quelatos`], [
        ['Labialidade', 'velocidade de troca de ligantes da esfera de coordenação', 'estabilidade termodinâmica do complexo final'],
        ['Mecanismo dissociativo', 'saída do ligante antes da entrada do novo ligante', 'entrada do ligante antes de qualquer saída'],
        ['Mecanismo associativo', 'entrada do ligante formando intermediário de maior número de coordenação', 'saída do ligante antes da entrada do novo ligante'],
        ['Efeito trans', 'ligante que enfraquece a ligação do ligante oposto na posição trans', 'ligante que reforça a ligação oposta por doação de elétrons'],
      ]),
    S(`${P}-solidos-cristalinos`, 'Sólidos cristalinos',
      'Descrever redes, células unitárias e empacotamentos.',
      361, [`${P}-reacoes-complexos`], [
        ['Rede de Bravais do cristal', 'conjunto de pontos que reproduz o cristal por translação', 'arranjo apenas das moléculas da superfície'],
        ['Célula unitária do cristal', 'menor unidade que se repete por translação para formar o cristal', 'célula que contém apenas um átomo, independente da estrutura'],
        ['Empacotamento cúbico de faces centradas', 'empacotamento denso com 4 átomos por célula', 'empacotamento com 1 átomo por célula e coordenação 8'],
        ['Coordenação no ccp', 'cada átomo tem número de coordenação 12', 'número de coordenação 6 típico do ccp'],
      ]),
    S(`${P}-defeitos`, 'Defeitos e não estequiometria',
      'Classificar defeitos pontuais e suas consequências.',
      371, [`${P}-solidos-cristalinos`], [
        ['Defeito de Schottky', 'par de vacâncias catiônica e aniônica que preserva a estequiometria', 'intersticial catiônico apenas, que altera a estequiometria'],
        ['Defeito de Frenkel', 'vacância e intersticial do mesmo átomo, sem mudar a composição global', 'vacância de dois ânions distintos com ganho de massa'],
        ['Não estequiometria', 'composição variável por defeitos, como em Fe(1-x)O', 'impureza que sempre mantém a razão atômica inteira'],
        ['Centro de cor (centro F)', 'elétron preso em vacância aniônica que absorve luz visível', 'próton intersticial que não absorve luz'],
      ]),
    S(`${P}-estado-solido`, 'Química do estado sólido e bandas',
      'Relacionar estrutura de bandas às propriedades elétricas.',
      381, [`${P}-defeitos`], [
        ['Bandas de energia', 'níveis densos de orbitais delocalizados que descrevem os elétrons do sólido', 'níveis atômicos isolados que não interagem'],
        ['Banda proibida (gap)', 'intervalo de energia sem estados entre as bandas de valência e de condução', 'largura da banda de condução ocupada'],
        ['Isolante', 'gap grande que impede a condução em temperatura comum', 'gap pequeno que permite condução espontânea'],
        ['Semicondutor intrínseco', 'condutividade que cresce com a temperatura pela excitação entre bandas', 'condutividade que diminui com a temperatura por colisões'],
      ]),
    S(`${P}-organometalicos`, 'Organometálicos de transição',
      'Aplicar contagem de elétrons e etapas elementares a complexos organometálicos.',
      391, [`${P}-estado-solido`], [
        ['Regra dos 18 elétrons', 'estabilidade associada a metal d mais ligantes totalizando 18 elétrons', 'regra que conta apenas cargas do complexo'],
        ['Adição oxidativa', 'aumento do número de oxidação e de coordenação do metal com quebra de ligação', 'redução do metal com saída de dois ligantes'],
        ['Eliminação redutiva', 'formação de ligação entre dois ligantes com redução do metal', 'oxidação do metal com entrada de dois ligantes'],
        ['Ligante π-aceptor', 'recebe densidade eletrônica do metal e estabiliza estados de menor oxidação', 'doador que aumenta a densidade no metal sem retirar elétrons'],
      ]),
    S(`${P}-catalise-homogenea`, 'Catálise homogênea',
      'Descrever ciclos catalíticos de metais de transição em solução.',
      401, [`${P}-organometalicos`], [
        ['Hidrogenação de Wilkinson', 'ciclo Rh(I) com adição oxidativa de H2 e inserção do alceno', 'oxidação do alceno a álcool sem hidrogênio'],
        ['Hidroformilação', 'adição de CO e H2 que gera aldeído, com mistura de isômeros', 'adição de água que gera ácido carboxílico saturado'],
        ['Ciclo catalítico', 'sequência fechada em que o catalisador é regenerado', 'sequência aberta em que o catalisador é consumido'],
        ['Seletividade', 'razão entre o produto desejado e os subprodutos de uma reação', 'número total de colisões entre os reagentes'],
      ]),
    S(`${P}-bioinorganica`, 'Bioinorgânica',
      'Explicar o papel de metais em sistemas biológicos.',
      411, [`${P}-catalise-homogenea`], [
        ['Metaloproteína', 'proteína com metal essencial como cofator', 'proteína sem metal que se liga a qualquer sal'],
        ['Hemo', 'grupo porfirínico com ferro que transporta O2 e participa de reações redox', 'grupo com magnésio que realiza a fotossíntese'],
        ['Zinco em enzimas', 'metal d10 que atua como ácido de Lewis na catálise', 'metal redox que troca de número de oxidação a cada ciclo'],
        ['Nitrogenase', 'cluster de ferro e molibdênio que reduz N2 a amônia', 'enzima que oxida amônia a nitrato'],
      ]),
    S(`${P}-metais-medicina`, 'Metais em medicina',
      'Relacionar química de coordenação a fármacos e diagnóstico.',
      421, [`${P}-bioinorganica`], [
        ['Cisplatina', 'complexo de platina(II) que se liga ao DNA e inibe a replicação', 'complexo que atua apenas como tampão de pH'],
        ['Aquação da cisplatina', 'troca de cloretos por água no meio intracelular que ativa o fármaco', 'oxidação da platina a platina(IV) sem trocar ligantes'],
        ['Gadolínio como contraste', 'metal paramagnético usado em RMN por acelerar o relaxamento', 'metal diamagnético que apaga o sinal de RMN'],
        ['Quelação clínica', 'ligante que sequestra metais tóxicos para excreção, como o EDTA', 'ligante que aumenta a absorção do metal tóxico'],
      ]),
    S(`${P}-materiais-transicao`, 'Materiais funcionais com metais de transição',
      'Conectar estrutura eletrônica a propriedades ópticas, magnéticas e catalíticas.',
      431, [`${P}-metais-medicina`], [
        ['Óxidos condutores transparentes', 'bandas parcialmente preenchidas que conduzem mantendo transparência, como o ITO', 'materiais sempre isolantes por conterem metais de transição'],
        ['Ferromagnetismo espontâneo', 'acoplamento de spins que gera magnetização espontânea', 'spins cancelados que geram magnetização nula'],
        ['Fotocatálise com TiO2', 'excitação da banda proibida que gera pares elétron-buraco reativos', 'condução metálica que não gera espécies reativas'],
        ['Luminescência de lantanídeos', 'transições f-f proibidas com emissões estreitas e longas', 'transições de banda larga típicas de metais d em solução'],
      ]),
  ],
};

// Aplicações autorais adicionais por skill (as declaradas acima são preservadas).
const EXTRA_APPS = {
  'qui-quimica-inorganica-avancada-periodicidade': () => [
    {
      type: 'mc',
      statement: 'Por que o raio atômico diminui ao longo de um período?',
      correct: 'a carga nuclear efetiva aumenta enquanto a blindagem dos elétrons do mesmo nível varia pouco',
      wrong: [
        'o número de camadas eletrônicas diminui ao longo do período',
        'a repulsão entre os elétrons do mesmo nível cresce mais que a atração nuclear',
        'a massa atômica aumenta, comprimindo a nuvem eletrônica',
      ],
      explanation: 'Ao longo do período entram prótons e elétrons no mesmo nível: a carga nuclear efetiva cresce e puxa a nuvem para dentro. A blindagem extra é pequena, então o raio diminui.',
    },
    {
      type: 'tf',
      statement: 'A primeira energia de ionização do Mg é maior que a do Al, apesar de o Al ter maior número atômico.',
      answer: true,
      explanation: 'O elétron removido do Mg sai de um orbital 3s completo; no Al sai de um 3p, mais energético e mais blindado. Por isso Mg (aproximadamente 738 kJ/mol) tem IE1 maior que Al (aproximadamente 578 kJ/mol).',
    },
  ],
  'qui-quimica-inorganica-avancada-ligacao-covalente': ({ pick, decimal }) => {
    const [mol, ligantes, antiligantes] = pick([['N2', 10, 4], ['O2', 8, 4], ['F2', 8, 6], ['NO', 9, 4]]);
    const ordem = (ligantes - antiligantes) / 2;
    return [
      {
        type: 'numeric',
        statement: `Na molécula de ${mol}, considerando o diagrama de orbitais moleculares, há ${ligantes} elétrons em orbitais ligantes e ${antiligantes} em antiligantes. Qual é a ordem de ligação?`,
        value: ordem,
        explanation: `Ordem de ligação = (ligantes − antiligantes) / 2 = (${ligantes} − ${antiligantes}) / 2 = ${decimal(ordem)}.`,
      },
      {
        type: 'mc',
        statement: 'Por que a molécula de O2 é paramagnética?',
        correct: 'ela tem dois elétrons desemparelhados nos orbitais pi antiligantes',
        wrong: [
          'ela tem um momento dipolar permanente que orienta os spins',
          'todos os seus elétrons estão emparelhados, mas em orbitais degenerados',
          'ela perde um elétron espontaneamente formando O2+',
        ],
        explanation: 'O diagrama de OM do O2 coloca os dois últimos elétrons em orbitais pi* degenerados, desemparelhados por Hund; isso explica o comportamento paramagnético previsto pela TOM.',
      },
    ];
  },
  'qui-quimica-inorganica-avancada-simetria': () => [
    {
      type: 'mc',
      statement: 'Qual é o grupo pontual da molécula de água?',
      correct: 'C2v',
      wrong: [
        'D2h',
        'C3v',
        'Td',
      ],
      explanation: 'A água tem um eixo C2, dois planos verticais (σv) e nenhum eixo C2 perpendicular; isso define C2v. D2h exigiria centro de inversão e mais eixos.',
    },
    {
      type: 'tf',
      statement: 'Uma molécula com centro de inversão não pode ser quiral.',
      answer: true,
      explanation: 'A inversão gera a imagem especular sobreposta à molécula; quiralidade exige ausência de planos, centro de inversão e eixos impróprios, pois a imagem especular deve ser não superponível.',
    },
  ],
  'qui-quimica-inorganica-avancada-coordenacao': () => [
    {
      type: 'mc',
      statement: 'Qual é o número de coordenação do íon [Co(en)2Cl2]+?',
      correct: '6',
      wrong: [
        '4',
        '5',
        '8',
      ],
      explanation: 'A etilenodiamina é bidentada e ocupa 2 posições cada, somando 4, mais os 2 cloretos monodentados: 2 × 2 + 2 = 6.',
    },
  ],
  'qui-quimica-inorganica-avancada-campo-cristalino': ({ pick, decimal }) => {
    const Do = pick([18000, 27000, 36000]);
    const Dt = (4 / 9) * Do;
    return [
      {
        type: 'numeric',
        statement: `Um complexo octaédrico tem Δo = ${Do} cm−1. Usando a aproximação Δt ≈ (4/9)Δo, qual é Δt de seu análogo tetraédrico, em cm−1?`,
        value: Dt,
        explanation: `Δt ≈ (4/9) × ${Do} = ${decimal(Dt)} cm−1; o campo tetraédrico tem menos ligantes e desdobramento menor.`,
      },
      {
        type: 'mc',
        statement: 'Em um complexo octaédrico de spin baixo d6, como [Fe(CN)6]4−, quantos elétrons ocupam os orbitais t2g?',
        correct: '6 elétrons, todos emparelhados em t2g',
        wrong: [
          '4 elétrons em t2g e 2 em eg',
          '5 elétrons em t2g e 1 em eg',
          '3 elétrons em t2g e 3 em eg',
        ],
        explanation: 'Com Δo grande, o par de elétrons custa menos que a promoção para eg: os seis elétrons d ficam em t2g, gerando t2g^6 eg^0 e caráter diamagnético.',
      },
    ];
  },
  'qui-quimica-inorganica-avancada-campo-ligante': () => [
    {
      type: 'mc',
      statement: 'Ao adicionar amônia a uma solução azul de sulfato de cobre(II), a cor muda. Qual é a explicação?',
      correct: 'a amônia substitui a água na esfera de coordenação e altera Δo, mudando a energia da transição d-d',
      wrong: [
        'a amônia reduz o Cu2+ a cobre metálico, que é colorido',
        'a cor muda apenas por diluição, sem troca de ligantes',
        'o sulfato precipita e a cor observada é a do ânion',
      ],
      explanation: 'A cor de complexos de metais d vem de transições d-d (ou transferência de carga): ligantes diferentes desdobram os orbitais d de modo diferente, deslocando a banda absorvida.',
    },
    {
      type: 'tf',
      statement: 'Em centros com inversão, as transições d-d são formalmente proibidas por paridade, o que explica cores geralmente pouco intensas.',
      answer: true,
      explanation: 'A regra de Laporte proíbe transições entre estados de mesma paridade. Complexos com centro de inversão têm cores fracas, enquanto complexos tetraédricos, sem inversão, costumam ser mais intensos.',
    },
  ],
  'qui-quimica-inorganica-avancada-estabilidade-quelatos': ({ pick, decimal }) => {
    const logKf = pick([8, 10, 12]);
    const logAlpha = pick([-1, -2]);
    const logCond = logKf + logAlpha;
    return [
      {
        type: 'numeric',
        statement: `Para um complexo metal-EDTA, log Kf = ${logKf} e, em certo pH, a fração do EDTA na forma Y4− corresponde a log α = ${logAlpha}. Qual é o log da constante condicional, log K' = log Kf + log α?`,
        value: logCond,
        explanation: `log K' = log Kf + log α = ${logKf} + (${logAlpha}) = ${logCond}; a protonação do ligante reduz a estabilidade efetiva.`,
      },
      {
        type: 'mc',
        statement: 'Por que o EDTA forma complexos mais estáveis que seis aminas monodentadas equivalentes?',
        correct: 'pelo efeito quelato: menos partículas livres são geradas ao coordenar, favorecendo entropicamente a formação',
        wrong: [
          'porque o EDTA tem carga positiva que atrai o metal',
          'porque as aminas formam ligações covalentes mais fortes que os carboxilatos',
          'porque o EDTA precipita o metal antes da complexação',
        ],
        explanation: 'A formação de anéis reduz o número de partículas independentes na solução (um ligante no lugar de várias), aumentando a entropia; além disso há estabilização por anéis de cinco membros.',
      },
    ];
  },
  'qui-quimica-inorganica-avancada-reacoes-complexos': () => [
    {
      type: 'mc',
      statement: 'Em uma substituição dissociativa de ligante, da velocidade de reação depende de quê?',
      correct: 'da concentração do complexo, praticamente independente da concentração do nucleófilo',
      wrong: [
        'das concentrações do complexo e do nucleófilo, com ordem 2',
        'apenas da concentração do nucleófilo',
        'apenas da força iônica, em qualquer condição',
      ],
      explanation: 'No mecanismo dissociativo (D) a etapa lenta é a saída do ligante, então v = k[complexo]. No associativo, a entrada do nucleófilo aparece na lei de velocidade.',
    },
    {
      type: 'tf',
      statement: 'Um ligante com forte efeito trans acelera a substituição do ligante na posição oposta.',
      answer: true,
      explanation: 'O efeito trans enfraquece e alonga a ligação oposta, reduzindo a barreira para sua saída; ligantes como CN− e CO produzem efeito trans acentuado.',
    },
  ],
  'qui-quimica-inorganica-avancada-solidos-cristalinos': ({ pick, decimal }) => {
    const a = pick([286, 287, 288]);
    const r = (a * Math.sqrt(3)) / 4;
    return [
      {
        type: 'numeric',
        statement: `O ferro à temperatura ambiente cristaliza em ccc com aresta de célula unitária a = ${a} pm. Considerando o contato ao longo da diagonal do corpo, qual é o raio atômico, em pm?`,
        value: r,
        explanation: `Na ccc, 4r = a√3, logo r = a√3/4 = ${a} × 1,732 / 4 = ${decimal(r)} pm.`,
      },
      {
        type: 'mc',
        statement: 'No empacotamento cúbico de faces centradas (ccp), qual é o número de coordenação de cada átomo?',
        correct: '12',
        wrong: [
          '6',
          '8',
          '4',
        ],
        explanation: 'O ccp é um empacotamento denso: cada esfera toca 12 vizinhas (6 no plano, 3 acima e 3 abaixo). O número de coordenação 8 corresponde à ccc, e 6 ao empacotamento cúbico simples.',
      },
    ];
  },
  'qui-quimica-inorganica-avancada-defeitos': () => [
    {
      type: 'mc',
      statement: 'Qual defeito pontual preserva a razão estequiométrica global do cristal?',
      correct: 'defeito de Schottky, com vacâncias catiônica e aniônica em proporção',
      wrong: [
        'vacância de ânions apenas',
        'intersticial catiônico apenas',
        'substituição aliovalente de cátion por outro de carga diferente',
      ],
      explanation: 'No Schottky saem um cátion e um ânion, mantendo a estequiometria; os demais casos alteram a razão entre cátions e ânions.',
    },
    {
      type: 'tf',
      statement: 'A não estequiometria do Fe(1−x)O é acompanhada pela oxidação de parte do Fe2+ a Fe3+ para compensar a carga das vacâncias de ferro.',
      answer: true,
      explanation: 'Cada vacância de Fe2+ em excesso exige compensação: dois Fe2+ viram Fe3+ (ou entram lacunas com carga efetiva), mantendo a eletroneutralidade do sólido.',
    },
  ],
  'qui-quimica-inorganica-avancada-estado-solido': () => [
    {
      type: 'mc',
      statement: 'Por que o silício dopado com fósforo se comporta como semicondutor tipo n?',
      correct: 'o fósforo tem cinco elétrons de valência e doa o excedente para a banda de condução',
      wrong: [
        'o fósforo cria buracos aceitando elétrons da banda de valência',
        'a dopagem aumenta o gap, impedindo a condução',
        'o fósforo forma uma banda isolante dentro do gap'
      ],
      explanation: 'O P substitui Si (4 elétrons de valência) e sobra um elétron fraco demais para a ligação; ele é promovido à banda de condução, dando portadores negativos (tipo n).',
    },
    {
      type: 'tf',
      statement: 'A condutividade de um semicondutor intrínseco aumenta com a temperatura.',
      answer: true,
      explanation: 'Aquecer aumenta a excitação de elétrons através do gap para a banda de condução, criando mais pares elétron-buraco; esse efeito domina sobre o espalhamento na faixa usual.',
    },
  ],
  'qui-quimica-inorganica-avancada-organometalicos': () => [
    {
      type: 'numeric',
      statement: 'O Fe(0) tem 8 elétrons d e cada ligante CO doa 2 elétrons. Quantos elétrons de valência o complexo Fe(CO)5 possui?',
      value: 18,
      explanation: '8 elétrons d do Fe + 5 CO × 2 elétrons = 8 + 10 = 18 elétrons, satisfazendo a regra dos 18 elétrons.',
    },
    {
      type: 'mc',
      statement: 'Qual etapa elementar reduz o número de oxidação do metal em um ciclo catalítico organometálico?',
      correct: 'eliminação redutiva',
      wrong: [
        'adição oxidativa',
        'inserção migratória',
        'dissociação de um ligante neutro',
      ],
      explanation: 'Na eliminação redutiva dois ligantes se unem e saem, e o metal ganha de volta os elétrons, reduzindo seu número de oxidação (a adição oxidativa faz o oposto).',
    },
  ],
  'qui-quimica-inorganica-avancada-catalise-homogenea': () => [
    {
      type: 'mc',
      statement: 'Na hidrogenação catalítica de Wilkinson, qual etapa incorpora o alceno ao ciclo do ródio?',
      correct: 'a coordenação do alceno seguida de inserção migratória no hidreto',
      wrong: [
        'a eliminação redutiva do alcano antes da entrada do alceno',
        'a adição oxidativa de H2 depois da saída do alceno',
        'a transmetalação com um ácido borônico',
      ],
      explanation: 'O Rh(I) coordena H2 (adição oxidativa), o alceno entra na esfera e se insere no Rh–H; a eliminação redutiva libera o alcano e regenera o catalisador.',
    },
    {
      type: 'tf',
      statement: 'Um catalisador homogêneo é consumido ao final do ciclo catalítico.',
      answer: false,
      explanation: 'Por definição, o catalisador é regenerado a cada volta do ciclo; ele participa dos intermediários, mas não é consumido na estequiometria global.',
    },
  ],
  'qui-quimica-inorganica-avancada-bioinorganica': () => [
    {
      type: 'mc',
      statement: 'Qual é o papel do ferro no hemo da hemoglobina?',
      correct: 'o Fe(II) coordena o O2 reversivelmente sem ser oxidado a Fe(III) na ligação',
      wrong: [
        'o Fe(II) oxida o O2 a superóxido irreversivelmente a cada ciclo',
        'o ferro atua apenas estruturalmente, sem contato com o O2',
        'o ferro troca de número de oxidação a cada unidade transportada',
      ],
      explanation: 'No hemo, o Fe(II) é mantido por ambiente porfirínico e proteico e coordena O2 de forma reversível; a oxidação permanente impediria o transporte.',
    },
    {
      type: 'tf',
      statement: 'No zinco de enzimas como a anidrase carbônica, o metal atua como ácido de Lewis sem mudar de número de oxidação.',
      answer: true,
      explanation: 'O Zn2+ (d10) polariza a molécula de água ou o substrato, estabilizando o estado de transição; por não ter elétrons d disponíveis para redox, ele age como ácido de Lewis.',
    },
  ],
  'qui-quimica-inorganica-avancada-metais-medicina': () => [
    {
      type: 'mc',
      statement: 'Por que a cisplatina é um fármaco antitumoral eficaz, enquanto a transplatina não é?',
      correct: 'a geometria cis permite que os dois sítios livres se liguem às bases adjacentes do DNA',
      wrong: [
        'a forma trans é hidrofílica demais para entrar na célula',
        'a forma cis é oxidada a platina(IV) dentro do núcleo',
        'a forma trans se liga ao DNA, mas o repara sem dano',
      ],
      explanation: 'Após a aquação, os dois cloretos cis são substituídos por água e então pelos nitrogênios das guaninas adjacentes, formando a ponte que distorce o DNA; a trans não consegue essa ligação bidentada adjacente.',
    },
    {
      type: 'tf',
      statement: 'O gadolínio(III) é usado como agente de contraste em RMN por ser paramagnético.',
      answer: true,
      explanation: 'Os sete elétrons f desemparelhados do Gd(III) aceleram o relaxamento dos núcleos de hidrogênio próximos, aumentando o contraste. Por ser tóxico livre, é usado quelado.',
    },
  ],
  'qui-quimica-inorganica-avancada-materiais-transicao': () => [
    {
      type: 'mc',
      statement: 'Por que o ITO (óxido de índio e estanho) conduz eletricidade sendo transparente na luz visível?',
      correct: 'a dopagem gera portadores livres enquanto o gap do óxido permanece maior que a energia dos fótons visíveis',
      wrong: [
        'ele é um isolante que só conduz quando aquecido acima de 1000 °C',
        'suas transições d-d absorvem toda a luz visível, mas conduzem por íons',
        'ele conduz por transporte iônico de oxigênio, sem elétrons'
      ],
      explanation: 'Óxidos de metais d pós-transição têm gap no UV; a dopagem (estanho no In2O3) enche a banda de condução com elétrons livres, dando condutividade sem absorver o visível.',
    },
    {
      type: 'tf',
      statement: 'Em um ferromagneto, os spins vizinhos se alinham espontaneamente e geram magnetização mesmo sem campo externo.',
      answer: true,
      explanation: 'A interação de troca favorece spins paralelos abaixo da temperatura de Curie, produzindo magnetização espontânea (domínios magnéticos).',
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
