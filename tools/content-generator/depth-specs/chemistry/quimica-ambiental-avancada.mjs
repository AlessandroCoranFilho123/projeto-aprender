// Química ambiental avançada (orderIndex 33).
const S = (id, name, description, order, prerequisites, concepts, extra = {}) => ({
  id, name, description, order, prerequisites, concepts, ...extra,
});

const P = 'qui-quimica-ambiental-avancada';

const spec = {
  discipline: 'chemistry',
  subject: 'quimica-ambiental-avancada',
  orderIndex: 33,
  title: 'Química ambiental avançada',
  description: 'Trilha completa de química ambiental: atmosfera, águas, fotoquímica, ozônio, material particulado, solos, POPs, metais, destino de poluentes, tratamento, remediação e química verde.',
  context: 'Este tema aplica princípios físico-químicos ao destino, ao transporte e ao tratamento de contaminantes nos compartimentos ambientais.',
  resources: [
    { title: 'Wikipédia — Química ambiental', url: 'https://pt.wikipedia.org/wiki/Qu%C3%ADmica_ambiental', kind: 'article' },
  ],
  skills: [
    S(`${P}-atmosfera`, 'Química da atmosfera',
      'Descrever estrutura, tempo de residência e oxidantes atmosféricos.',
      201, [], [
        ['Estrutura da atmosfera', 'troposfera, estratosfera, mesosfera e termosfera separadas por inversões de temperatura', 'camada única homogênea sem gradiente térmico'],
        ['Tempo de residência', 'massa do reservatório dividida pelo fluxo de entrada ou saída', 'tempo que o poluente leva para ser medido'],
        ['Radicais OH', 'oxidante diurno chave que inicia a degradação de muitos compostos', 'espécie inerte que não reage com poluentes'],
        ['Pressão parcial', 'contribuição de cada gás à pressão total, proporcional à fração molar', 'pressão total independente da composição'],
      ], {
        apps: ({ pick, randint }) => {
          const fluxo = pick([10, 20, 50, 100]);
          const anos = randint(1, 10);
          const massa = fluxo * anos;
          return [{
            type: 'numeric',
            statement: `Um composto tem ${massa} toneladas no reservatório atmosférico e fluxo de remoção de ${fluxo} t/ano. Qual é o tempo de residência, em anos?`,
            value: anos,
            explanation: `Tempo de residência = massa/fluxo = ${massa}/${fluxo} = ${anos} anos.`,
          }];
        },
      }),
    S(`${P}-aguas`, 'Química das águas',
      'Interpretar alcalinidade, oxigênio dissolvido e especiação.',
      211, [`${P}-atmosfera`], [
        ['pH e alcalinidade', 'capacidade de neutralizar ácido, dominada por carbonato e bicarbonato', 'medida direta do pH da água'],
        ['Oxigênio dissolvido', 'indicador de saúde do corpo hídrico, consumido pela matéria orgânica', 'gás que não interfere na vida aquática'],
        ['Demanda bioquímica de oxigênio', 'oxigênio consumido por micro-organismos na degradação de matéria orgânica', 'total de sólidos suspensos na água'],
        ['Especiação', 'distribuição das formas químicas em função de pH, Eh e ligantes', 'concentração total do elemento independente das condições'],
      ], {
        apps: ({ randint }) => {
          const odi = randint(6, 9);
          const odf = randint(1, 5);
          const dbo = odi - odf;
          return [{
            type: 'numeric',
            statement: `Uma amostra tinha ${odi} mg/L de oxigênio dissolvido no início e ${odf} mg/L após cinco dias. Qual é a DBO5, em mg/L?`,
            value: dbo,
            explanation: `DBO = OD inicial - OD final = ${odi} - ${odf} = ${dbo} mg/L.`,
          }];
        },
      }),
    S(`${P}-fotoquimica`, 'Fotofísica e fotoquímica',
      'Diferenciar absorção, decaimento e transferência de energia.',
      301, [`${P}-aguas`], [
        ['Absorção fotônica', 'promoção a estado excitado quando a energia do fóton corresponde a ΔE', 'emissão de fóton para atingir estado excitado'],
        ['Decaimento radiativo e não radiativo', 'competição entre fluorescência, fosforescência e relaxação térmica', 'todo estado excitado retorna apenas por emissão de luz'],
        ['Rendimento quântico', 'fração de eventos fotofísicos por fóton absorvido', 'número absoluto de fótons absorvidos'],
        ['Transferência de energia', 'doador excitado transfere energia ao acceptor, como na geração de oxigênio singleto', 'transferência de elétrons que sempre gera calor sem espécies reativas'],
      ]),
    S(`${P}-ozonio`, 'Ozônio estratosférico',
      'Avaliar o equilíbrio de Chapman e a destruição catalítica.',
      311, [`${P}-fotoquimica`], [
        ['Ciclo de Chapman', 'formação e destruição de O3 por radiação UV sobre O2', 'ozônio formado diretamente pela mistura de O2 e N2'],
        ['Filtro UV', 'o ozônio absorve UV-B e UV-C na estratosfera', 'o ozônio absorve apenas infravermelho'],
        ['CFCs', 'gases inertes na troposfera que liberam cloro na estratosfera e catalisam a destruição do O3', 'compostos que regeneram ozônio ao reagir com UV'],
        ['Ciclo catalítico do cloro', 'o radical Cl remove O3 e se regenera a cada ciclo', 'cloro consumido em cada molécula de O3 destruída'],
      ]),
    S(`${P}-smog`, 'Smog fotoquímico',
      'Seguir a produção de ozônio troposférico a partir de NOx e VOC.',
      321, [`${P}-ozonio`], [
        ['Smog fotoquímico', 'formação de oxidantes como O3 e PAN por NOx e hidrocarbonetos sob luz solar', 'neblina apenas de vapor de água, sem reação química'],
        ['NOx', 'NO e NO2 que catalisam a produção de ozônio troposférico', 'gases inertes que não participam de reações'],
        ['VOC', 'compostos orgânicos voláteis que alimentam radicais e a formação de ozônio', 'sólidos suspensos que absorvem UV'],
        ['Ciclo NO/NO2', 'NO2 fotolisa gerando NO e O, que forma O3', 'NO2 que se forma apenas à noite'],
      ], {
        formulas: ['$NO_2 + h\\nu \\rightarrow NO + O$', '$O + O_2 \\rightarrow O_3$'],
      }),
    S(`${P}-particulas`, 'Material particulado',
      'Classificar aerossóis, formação secundária e deposição.',
      331, [`${P}-smog`], [
        ['Material particulado', 'mistura de sólidos e líquidos suspensos com composição variável', 'gás puro que não forma aerossol'],
        ['PM2,5 e PM10', 'frações por diâmetro aerodinâmico menor que 2,5 e 10 µm', 'classificação pela massa molar das espécies'],
        ['Formação secundária', 'aerossol formado pela oxidação de gases como SO2 e NOx', 'partícula emitida apenas diretamente pela fonte'],
        ['Deposição seca e úmida', 'remoção por sedimentação, impacção e chuva', 'permanência indefinida na atmosfera'],
      ]),
    S(`${P}-chuvas-acidas`, 'Chuvas ácidas',
      'Relacionar SO2 e NOx à acidificação da precipitação.',
      341, [`${P}-particulas`], [
        ['Chuva ácida', 'precipitação com pH abaixo do natural (cerca de 5,6) por ácidos fortes', 'precipitação alcalina com pH acima de 7'],
        ['SO2', 'oxidado a H2SO4 que acidifica a chuva', 'gás que neutraliza a acidez'],
        ['NOx', 'oxidado a HNO3 que também acidifica a chuva', 'gás inerte sem papel na acidez'],
        ['pH natural da chuva', 'o CO2 dissolvido deixa a chuva natural levemente ácida, próximo de 5,6', 'chuva natural com pH neutro 7, sem CO2'],
      ]),
    S(`${P}-solos`, 'Química dos solos',
      'Explicar troca iônica, CTC e retenção de contaminantes.',
      351, [`${P}-chuvas-acidas`], [
        ['Troca iônica', 'cátions adsorvidos em argilas e matéria orgânica trocam com a solução', 'íons que permanecem fixos sem qualquer troca'],
        ['Capacidade de troca catiônica', 'carga líquida negativa que retém cátions por unidade de massa', 'quantidade de ânions adsorvidos pelo solo'],
        ['Matéria orgânica', 'fração que retém água, nutrientes e contaminantes', 'material inerte que não afeta a retenção'],
        ['pH do solo', 'controla a solubilidade de metais e a disponibilidade de nutrientes', 'grandeza que não interfere na absorção de metais'],
      ]),
    S(`${P}-pops`, 'Poluentes orgânicos persistentes',
      'Avaliar persistência, bioacumulação e biomagnificação.',
      361, [`${P}-solos`], [
        ['Poluentes orgânicos persistentes', 'compostos resistentes à degradação, bioacumuláveis e tóxicos', 'compostos de meia-vida curta que não se acumulam'],
        ['Bioacumulação', 'aumento da concentração no organismo em relação ao meio', 'diluição do composto nos tecidos ao longo do tempo'],
        ['Biomagnificação', 'aumento das concentrações ao longo da cadeia alimentar', 'redução das concentrações nos predadores de topo'],
        ['Coeficiente octanol-água', 'log Kow alto indica lipofilia e tendência a acumular em gordura', 'parâmetro que mede apenas a solubilidade em água'],
      ]),
    S(`${P}-metais`, 'Metais pesados no ambiente',
      'Distinguir concentração total, especiação e metilação.',
      371, [`${P}-pops`], [
        ['Metal traço', 'elemento em baixa concentração que pode ser essencial ou tóxico', 'elemento sempre abundante e inócuo'],
        ['Especiação do metal', 'a forma química determina toxicidade e mobilidade', 'a concentração total é a única informação relevante'],
        ['Metilação do mercúrio', 'conversão bacteriana a metilmercúrio, mais tóxico e bioacumulável', 'redução do mercúrio a Hg metálico inócuo em todo ambiente'],
        ['Chumbo no sangue', 'indicador de exposição com efeitos neurotóxicos', 'nutriente essencial que deve ser suplementado'],
      ]),
    S(`${P}-destino`, 'Destino e transporte de poluentes',
      'Aplicar fugacidade, partição e sorção entre compartimentos.',
      381, [`${P}-metais`], [
        ['Fugacidade de partição ambiental', 'tendência de escape que prediz a partição entre compartimentos', 'velocidade de sedimentação das partículas'],
        ['Constante de Henry', 'descreve a tendência de volatilização entre água e ar', 'solubilidade em gordura dividida pelo pH'],
        ['Advecção', 'transporte com o fluxo médio do meio', 'movimento apenas por gradiente de concentração'],
        ['Sorção', 'associação a sólidos que reduz a mobilidade', 'processo que sempre aumenta a mobilidade'],
      ], {
        formulas: ['$K_H = \\frac{p}{c}$'],
      }),
    S(`${P}-tratamento`, 'Tratamento de águas e esgotos',
      'Descrever etapas de potabilização e tratamento biológico.',
      391, [`${P}-destino`], [
        ['Coagulação-floculação', 'desestabilização de coloides e agregação para remoção', 'adição de oxidante que apenas mata micro-organismos'],
        ['Sedimentação', 'remoção de flocos por gravidade', 'remoção de sais dissolvidos por gravidade'],
        ['Desinfecção', 'inativação de micro-organismos com cloro, ozônio ou UV', 'processo que remove apenas metais pesados'],
        ['Lodo ativado', 'tratamento biológico aeróbio de esgoto com biomassa em suspensão', 'tratamento que não usa micro-organismos'],
      ]),
    S(`${P}-remediacao`, 'Remediação de áreas contaminadas',
      'Comparar estratégias biológicas, químicas e térmicas.',
      401, [`${P}-tratamento`], [
        ['Biorremediação', 'uso de micro-organismos para degradar contaminantes', 'remoção do contaminante apenas por incineração'],
        ['Fitorremediação', 'plantas que absorvem, acumulam ou transformam contaminantes', 'uso de plantas apenas para sombrear o solo'],
        ['Remediação térmica', 'aquecimento que volatiliza contaminantes para extração', 'resfriamento que solidifica contaminantes sem extraí-los'],
        ['Oxidação química in situ', 'injeção de oxidantes que destroem contaminantes no subsolo', 'adição de água que apenas dilui o contaminante'],
      ]),
    S(`${P}-verde`, 'Química verde',
      'Aplicar prevenção, economia atômica e catálise.',
      411, [`${P}-remediacao`], [
        ['Princípios da química verde', 'prevenção de resíduos, economia atômica, segurança e eficiência energética', 'limpeza de resíduos após a síntese como prioridade'],
        ['Economia atômica', 'massa molar dos produtos desejados dividida pela dos reagentes', 'massa de reagentes dividida pela massa de solvente'],
        ['Solventes verdes', 'água, fluidos supercríticos ou solventes de fontes renováveis', 'solventes clorados escolhidos pela volatilidade'],
        ['Catálise', 'reduz a energia de ativação e a quantidade de reagentes', 'aumenta a energia de ativação para controlar a reação'],
      ]),
    S(`${P}-acv`, 'Avaliação de ciclo de vida',
      'Estruturar inventário e avaliação de impactos.',
      421, [`${P}-verde`], [
        ['Avaliação de ciclo de vida', 'compilação de entradas, saídas e impactos ao longo do ciclo do produto', 'análise apenas do custo monetário do produto'],
        ['Fronteira do sistema', 'limites que definem o que é incluído no estudo', 'todos os processos sempre incluídos, sem escolha'],
        ['Categoria de impacto', 'mudança climática, acidificação, eutrofização e toxicidade', 'preço final do produto'],
        ['Unidade funcional', 'referência quantificada do serviço que o sistema entrega', 'massa do produto sempre, sem função definida'],
      ]),
  ],
};

// Aplicações autorais adicionais por skill (as declaradas acima são preservadas).
const EXTRA_APPS = {
  'qui-quimica-ambiental-avancada-atmosfera': () => [
    {
      type: 'mc',
      statement: 'Por que a temperatura aumenta na estratosfera, criando uma inversão térmica?',
      correct: 'o ozônio absorve radiação UV, aquecendo essa camada e inibindo a convecção',
      wrong: [
        'a pressão é maior que na superfície, comprimindo e aquecendo o ar',
        'a superfície terrestre irradia calor diretamente para a estratosfera',
        'os gases de efeito estufa se concentram apenas nessa camada',
      ],
      explanation: 'A absorção de UV pelo O3 libera energia como calor, fazendo a temperatura subir com a altitude. A inversão estabiliza a estratosfera e limita a mistura vertical.',
    },
  ],
  'qui-quimica-ambiental-avancada-aguas': ({ randint, pick, decimal }) => {
    const odi = randint(7, 9);
    const odf = randint(1, 4);
    const fator = pick([2, 5, 10]);
    const dbo = (odi - odf) * fator;
    return [
      {
        type: 'numeric',
        statement: `Uma amostra de esgoto diluída ${fator} vezes tinha ${odi} mg/L de oxigênio dissolvido e ${odf} mg/L após cinco dias. Qual é a DBO5 da amostra original, em mg/L?`,
        value: dbo,
        explanation: `Consumo na diluída = ${odi} − ${odf} = ${odi - odf} mg/L; na original, DBO5 = ${odi - odf} × ${fator} = ${dbo} mg/L.`,
      },
    ];
  },
  'qui-quimica-ambiental-avancada-fotoquimica': ({ pick, decimal }) => {
    const kf = pick([1, 2]) * 1e8;
    const knr = pick([8, 9]) * 1e8;
    const phi = Math.round((kf / (kf + knr)) * 1000) / 1000;
    return [
      {
        type: 'numeric',
        statement: `Um fluoróforo tem constante radiativa kf = ${decimal(kf / 1e8)} × 10^8 s−1 e constante não radiativa knr = ${decimal(knr / 1e8)} × 10^8 s−1. Qual é o rendimento quântico de fluorescência?`,
        value: phi,
        explanation: `Φf = kf/(kf + knr) = ${decimal(kf / 1e8)}/(${decimal(kf / 1e8)} + ${decimal(knr / 1e8)}) = ${decimal(phi)}.`,
      },
      {
        type: 'mc',
        statement: 'Por que a fosforescência costuma ser mais lenta que a fluorescência?',
        correct: 'ela parte do estado tripleto, cuja emissão é proibida por spin e, portanto, lenta',
        wrong: [
          'ela envolve transições vibracionais de maior energia',
          'ela ocorre apenas no estado fundamental',
          'ela depende de absorção de dois fótons simultâneos',
        ],
        explanation: 'Após cruzamento entre sistemas, o tripleto decai para o singleto fundamental com mudança de multiplicidade, transição proibida que resulta em tempos de vida de micro a milissegundos (ou mais), contra nanossegundos da fluorescência.',
      },
    ];
  },
  'qui-quimica-ambiental-avancada-ozonio': ({ pick }) => {
    const nCl = 3;
    const ciclos = pick([100000, 50000]);
    const total = nCl * ciclos;
    return [
      {
        type: 'numeric',
        statement: `Um CFC libera ${nCl} átomos de cloro na estratosfera e cada átomo de cloro participa de cerca de ${ciclos} ciclos de destruição de O3 antes de ser removido. Quantas moléculas de O3 podem ser destruídas por um CFC, aproximadamente?`,
        value: total,
        explanation: `Total ≈ ${nCl} × ${ciclos} = ${total} moléculas de O3 por molécula de CFC.`,
      },
      {
        type: 'mc',
        statement: 'Por que a formação de ozônio significativa ocorre na estratosfera?',
        correct: 'é lá que o UV-C solar é absorvido pelo O2, gerando átomos de O que se combinam com O2',
        wrong: [
          'é lá que a pressão é maior, favorecendo colisões entre O2 e N2',
          'é lá que os CFCs fornecem oxigênio para formar O3',
          'é lá que a temperatura é baixa o suficiente para o O3 condensar'
        ],
        explanation: 'A fotólise O2 + hν (UV-C) → 2 O ocorre onde o UV penetra e a densidade de O2 é suficiente; o O reage com O2 (+ M) formando O3. A troposfera recebe pouco UV-C, já filtrado.',
      },
    ];
  },
  'qui-quimica-ambiental-avancada-smog': ({ randint, decimal }) => {
    const v1 = randint(40, 60);
    const taxa = randint(10, 30);
    const horas = 3;
    const v3 = v1 + taxa * horas;
    return [
      {
        type: 'numeric',
        statement: `Em uma manhã ensolarada, o O3 troposférico passou de ${v1} ppb para ${v3} ppb em ${horas} horas. Qual foi a taxa média de formação de O3, em ppb/h?`,
        value: taxa,
        explanation: `Taxa = (${v3} − ${v1})/${horas} = ${taxa * horas}/${horas} = ${taxa} ppb/h.`,
      },
      {
        type: 'mc',
        statement: 'Por que o ozônio troposférico costuma ser maior à tarde em dias ensolarados?',
        correct: 'a luz solar acelera a fotólise de NO2 e a oxidação de VOC, que geram O3',
        wrong: [
          'o O3 se acumula porque a temperatura cai à tarde',
          'à tarde o NO titula mais O3, aumentando sua concentração',
          'o ozônio é emitido diretamente pelos escapamentos',
        ],
        explanation: 'NO2 + hν → NO + O e O + O2 → O3; radicais de VOC convertem NO em NO2 sem consumir O3, permitindo acúmulo. Ao longo do dia, com sol alta e mistura de poluentes, o pico ocorre à tarde.',
      },
      {
        type: 'tf',
        statement: 'Em regiões de tráfego muito intenso, o ozônio pode ser menor que no campo porque o NO titula o O3.',
        answer: true,
        explanation: 'NO + O3 → NO2 + O2 consome ozônio perto das fontes veiculares; em seguida, a fotólise de NO2 e a oxidação de VOC regeneram O3 a favor do vento. Por isso o pico de O3 aparece longe do tráfego imediato.',
      },
    ];
  },
  'qui-quimica-ambiental-avancada-particulas': () => [
    {
      type: 'mc',
      statement: 'Qual fração do material particulado penetra mais profundamente nos alvéolos?',
      correct: 'PM2,5, por ter diâmetro aerodinâmico menor que 2,5 µm',
      wrong: [
        'PM10, por ser maior e retida na garganta',
        'PM100, por sedimentar mais rápido',
        'as partículas de 50 µm, por difusão browniana',
      ],
      explanation: 'Partículas finas (PM2,5) escapam do filtro nasal e alcançam os alvéolos, podendo entrar na circulação; as maiores são retidas nas vias superiores.',
    },
    {
      type: 'tf',
      statement: 'A deposição úmida remove partículas pela chuva, enquanto a seca atua por sedimentação e impacção.',
      answer: true,
      explanation: 'Gotas de chuva capturam partículas (deposição úmida); sem precipitação, elas se depositam por gravidade, turbulência e impacção em superfícies (deposição seca).',
    },
  ],
  'qui-quimica-ambiental-avancada-chuvas-acidas': ({ pick, decimal }) => {
    const pH = pick([3.5, 4.0, 4.5]);
    const fator = Math.round(Math.pow(10, 5.6 - pH) * 10) / 10;
    return [
      {
        type: 'numeric',
        statement: `Uma chuva ácida tem pH ${decimal(pH)}, enquanto a chuva natural tem pH 5,6. Por qual fator aproximado a concentração de H+ aumentou?`,
        value: fator,
        explanation: `[H+] = 10^(−pH); a razão é 10^(5,6 − ${decimal(pH)}) = 10^${decimal(5.6 - pH)} = ${decimal(fator)}.`,
      },
      {
        type: 'mc',
        statement: 'Qual é o efeito da chuva ácida em lagos de baixa alcalinidade?',
        correct: 'reduz o pH e mobiliza alumínio, prejudicando peixes e outras formas de vida',
        wrong: [
          'aumenta o pH porque os ácidos neutralizam o alumínio',
          'não afeta a biota, pois o pH da água não muda',
          'eleva a alcalinidade, tamponando o lago contra qualquer ácido',
        ],
        explanation: 'Sem carbonato suficiente para tamponar, a entrada de H2SO4/HNO3 acidifica o lago e dissolve Al3+ do solo, que é tóxico para peixes.',
      },
    ];
  },
  'qui-quimica-ambiental-avancada-solos': ({ pick, decimal }) => {
    const CTC = pick([10, 15, 20]);
    const sat = pick([20, 30, 40]);
    const Al = Math.round(((CTC * sat) / 100) * 1000) / 1000;
    return [
      {
        type: 'numeric',
        statement: `Um solo tem CTC = ${CTC} cmolc/kg e saturação por Al3+ de ${sat}%. Qual é o teor de Al3+ trocável, em cmolc/kg?`,
        value: Al,
        explanation: `Al3+ = CTC × saturação/100 = ${CTC} × ${sat}/100 = ${decimal(Al)} cmolc/kg.`,
      },
      {
        type: 'mc',
        statement: 'Por que a calagem de um solo ácido reduz a toxidez de alumínio?',
        correct: 'o carbonato neutraliza H+ e o alumínio precipita como Al(OH)3 pouco solúvel',
        wrong: [
          'o cálcio substitui o alumínio nos tecidos das plantas',
          'o calcário acidifica mais o solo, dissolvendo o alumínio',
          'o alumínio é oxidado a Al metálico e sedimenta'
        ],
        explanation: 'Ao elevar o pH, o Al3+ hidrolisado precipita como hidróxido, saindo da solução do solo; além disso, o Ca2+ ocupa os sítios de troca e melhora a estrutura.',
      },
    ];
  },
  'qui-quimica-ambiental-avancada-pops': ({ pick, decimal }) => {
    const presa = pick([0.1, 0.5]);
    const bmf = pick([10, 20]);
    const predador = Math.round(presa * bmf * 1000) / 1000;
    return [
      {
        type: 'numeric',
        statement: `Um peixe tem ${decimal(presa)} mg/kg de um POP e o fator de biomagnificação para o predador de topo é ${bmf}. Qual é a concentração esperada no predador, em mg/kg?`,
        value: predador,
        explanation: `C_predador = C_presa × BMF = ${decimal(presa)} × ${bmf} = ${decimal(predador)} mg/kg.`,
      },
      {
        type: 'mc',
        statement: 'Por que os POPs se acumulam em tecidos adiposos?',
        correct: 'são muito lipofílicos (log Kow alto) e pouco metabolizados/excretados',
        wrong: [
          'são hidrofílicos e se dissolvem nos fluidos corporais',
          'são degradados rapidamente e por isso persistem',
          'ligam-se preferencialmente a minerais ósseos'
        ],
        explanation: 'A lipofilia favorece a partição para a gordura, e a resistência à degradação metabólica reduz a eliminação, resultando em bioacumulação e biomagnificação na cadeia alimentar.',
      },
    ];
  },
  'qui-quimica-ambiental-avancada-metais': () => [
    {
      type: 'mc',
      statement: 'Em lagos anóxicos e sedimentos, por que o metilmercúrio preocupa mais que o Hg2+?',
      correct: 'é lipofílico, biomagnifica na cadeia alimentar e é neurotóxico',
      wrong: [
        'é menos tóxico, mas mais abundante',
        'precipita rapidamente e se concentra no fundo',
        'é excretado rapidamente pelos peixes'
      ],
      explanation: 'Bactérias metiladoras convertem Hg2+ em CH3Hg+, que atravessa membranas, acumula em tecidos e sobe a cadeia alimentar, chegando aos consumidores de peixe.',
    },
    {
      type: 'tf',
      statement: 'A toxicidade de um metal depende da sua especiação, e não apenas da concentração total.',
      answer: true,
      explanation: 'Cr(III) é essencial enquanto Cr(VI) é carcinogênico; Hg metálico, Hg2+ e metilmercúrio têm toxidades e destinos muito diferentes. Por isso a especiação é central em química ambiental.',
    },
  ],
  'qui-quimica-ambiental-avancada-destino': ({ pick, decimal }) => {
    const p = pick([0.005, 0.01]);
    const c = pick([0.001, 0.002]);
    const KH = Math.round((p / c) * 1000) / 1000;
    return [
      {
        type: 'numeric',
        statement: `Para um composto volátil, a pressão parcial no ar é ${decimal(p)} atm e a concentração na água é ${decimal(c)} mol/m³. Qual é a constante de Henry KH = p/c, em atm·m³/mol?`,
        value: KH,
        explanation: `KH = p/c = ${decimal(p)} / ${decimal(c)} = ${decimal(KH)} atm·m³/mol.`,
      },
      {
        type: 'mc',
        statement: 'Um composto com log Kow alto tende a particionar para qual compartimento?',
        correct: 'matéria orgânica, gordura e sedimentos',
        wrong: [
          'água intersticial',
          'fase gasosa da atmosfera',
          'minerais inorgânicos polares'
        ],
        explanation: 'Kow alto indica lipofilia: o composto prefere fases orgânicas apolares, sorvendo-se em sedimentos e tecidos gordurosos e reduzindo sua mobilidade aquosa.',
      },
      {
        type: 'tf',
        statement: 'A sorção em matéria orgânica reduz a mobilidade e a biodisponibilidade de compostos hidrofóbicos no solo.',
        answer: true,
        explanation: 'Ligados à matéria orgânica, os hidrofóbicos ficam menos disponíveis na solução do solo para transporte e absorção por organismos, embora possam ser remobilizados.',
      },
    ];
  },
  'qui-quimica-ambiental-avancada-tratamento': () => [
    {
      type: 'mc',
      statement: 'Qual é o objetivo da coagulação com sulfato de alumínio na potabilização?',
      correct: 'desestabilizar coloides e formar flocos que sedimentem ou sejam filtrados',
      wrong: [
        'desinfetar a água por oxidação de bactérias',
        'remover metais pesados por precipitação sulfídrica',
        'corrigir o pH para a faixa ácida ideal'
      ],
      explanation: 'O coagulante neutraliza a carga superficial das partículas coloidais, que se agregam em flocos maiores (floculação) e podem ser removidos por sedimentação e filtração.',
    },
    {
      type: 'tf',
      statement: 'A desinfecção com cloro inativa micro-organismos, mas pode formar subprodutos halogenados a partir de matéria orgânica.',
      answer: true,
      explanation: 'O cloro reage com matéria orgânica dissolvida gerando trihalometanos e outros subprodutos controlados; por isso se otimiza dose e se remove precursores antes.',
    },
  ],
  'qui-quimica-ambiental-avancada-remediacao': () => [
    {
      type: 'mc',
      statement: 'Qual estratégia costuma ser mais adequada para um contaminante volátil em subsolo permeável?',
      correct: 'extração de vapor do solo combinada com oxidação in situ',
      wrong: [
        'fitorremediação isolada de árvores de raiz profunda',
        'sedimentação gravitacional do vapor',
        'incineração in situ do subsolo contaminado'
      ],
      explanation: 'O composto volátil pode ser arrastado por vácuo (SVE) e oxidado no subsolo; fitorremediação é lenta e superficial, e incineração in situ não é prática para solo.',
    },
    {
      type: 'tf',
      statement: 'A biorremediação pode exigir adição de nutrientes e aceptores de elétrons, como O2 ou nitrato, para acelerar a degradação.',
      answer: true,
      explanation: 'Micro-organismos degradam contaminantes, mas sua atividade é limitada por nutrientes e aceptores de elétrons; a bioestimulação fornece esses fatores.',
    },
  ],
  'qui-quimica-ambiental-avancada-verde': ({ pick, decimal }) => {
    const MA = pick([100, 120]);
    const MB = pick([50, 80]);
    const perda = pick([10, 20]);
    const MC = MA + MB - perda;
    const EA = Math.round((MC / (MA + MB)) * 100 * 1000) / 1000;
    return [
      {
        type: 'numeric',
        statement: `Na reação A + B → C, as massas molares são ${MA} g/mol (A) e ${MB} g/mol (B), e a massa de subprodutos descartados é ${perda} g por mol de C. Qual é a economia atômica, em %?`,
        value: EA,
        explanation: `M(C) = ${MA} + ${MB} − ${perda} = ${MC} g/mol; EA = ${MC}/(${MA} + ${MB}) × 100 = ${decimal(EA)}%.`,
      },
      {
        type: 'mc',
        statement: 'Qual princípio da química verde trata diretamente da geração de resíduos?',
        correct: 'prevenir resíduos em vez de tratá-los depois',
        wrong: [
          'usar sempre o solvente mais volátil',
          'aumentar a temperatura para acelerar a reação',
          'priorizar reagentes estequiométricos em vez de catalisadores'
        ],
        explanation: 'O primeiro princípio da química verde é a prevenção: evitar a formação de resíduos é melhor que tratá-los ou descartá-los ao final.',
      },
    ];
  },
  'qui-quimica-ambiental-avancada-acv': () => [
    {
      type: 'mc',
      statement: 'Para que serve a unidade funcional em uma avaliação de ciclo de vida?',
      correct: 'definir o serviço entregue pelo sistema e permitir comparação justa entre alternativas',
      wrong: [
        'fixar o preço do produto final',
        'determinar a massa total de resíduos gerados',
        'garantir que todos os impactos sejam iguais entre sistemas'
      ],
      explanation: 'A unidade funcional (por exemplo, “lavar 1 kg de roupa”) expressa a função, não o produto, de modo que sistemas diferentes possam ser comparados com base no mesmo serviço.',
    },
    {
      type: 'tf',
      statement: 'A fronteira do sistema em ACV sempre inclui todos os processos possíveis, sem escolha metodológica.',
      answer: false,
      explanation: 'A fronteira é uma escolha metodológica explícita (berço ao portão, berço ao túmulo etc.) que define o que entra no estudo; ela deve ser declarada para interpretar os resultados.'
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
