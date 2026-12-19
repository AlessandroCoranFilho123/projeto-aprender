// Bioquímica (orderIndex 31).
const S = (id, name, description, order, prerequisites, concepts, extra = {}) => ({
  id, name, description, order, prerequisites, concepts, ...extra,
});

const P = 'qui-bioquimica';

const spec = {
  discipline: 'chemistry',
  subject: 'bioquimica',
  orderIndex: 31,
  title: 'Bioquímica — biomoléculas, enzimas e metabolismo',
  description: 'Trilha completa de bioquímica: aminoácidos, proteínas, enzimas, carboidratos, lipídios, ácidos nucleicos, vias metabólicas, regulação e sinalização.',
  context: 'Este tema conecta a química das biomoléculas às vias metabólicas e aos mecanismos de regulação e sinalização celular.',
  resources: [
    { title: 'Wikipédia — Bioquímica', url: 'https://pt.wikipedia.org/wiki/Bioqu%C3%ADmica', kind: 'article' },
  ],
  skills: [
    S(`${P}-aminoacidos`, 'Aminoácidos e peptídeos',
      'Classificar aminoácidos e reconhecer a ligação peptídica.',
      201, [], [
        ['Aminoácido', 'molécula com grupo amino e carboxila ligados ao mesmo carbono alfa, com cadeia lateral própria', 'molécula em que amino e carboxila ocupam carbonos sem relação'],
        ['Carbono alfa quiral', 'exceto na glicina, é quiral e define a configuração L dos aminoácidos proteicos', 'todos os aminoácidos são aquirais porque têm hidrogênio'],
        ['Ligação peptídica', 'amida entre a carboxila de um aminoácido e o amino de outro, com perda de água', 'éster formado entre carboxila e hidroxila da cadeia lateral'],
        ['Ponto isoelétrico', 'pH em que a carga líquida do aminoácido é zero', 'pH em que todos os grupos estão protonados'],
      ]),
    S(`${P}-proteinas`, 'Estrutura de proteínas',
      'Distinguir níveis de estrutura e motivos secundários.',
      211, [`${P}-aminoacidos`], [
        ['Estrutura primária', 'sequência de resíduos de aminoácidos', 'arranjo tridimensional final da cadeia'],
        ['Alfa-hélice', 'hélice estabilizada por ligações de hidrogênio entre N-H e C=O do esqueleto', 'folha plana estabilizada por pontes dissulfeto'],
        ['Folha beta', 'conformação estendida com ligações de hidrogênio entre cadeias adjacentes', 'hélice estabilizada por interações hidrofóbicas'],
        ['Estrutura terciária', 'arranjo tridimensional completo de uma cadeia polipeptídica', 'sequência linear de resíduos'],
      ]),
    S(`${P}-dobramento`, 'Dobramento e estabilidade de proteínas',
      'Explicar forças que estabilizam a estrutura nativa.',
      301, [`${P}-proteinas`], [
        ['Dobramento', 'busca conformacional guiada pela minimização da energia livre', 'processo que maximiza a entropia conformacional sem interações'],
        ['Interações hidrofóbicas', 'aglomeração de cadeias apolares no interior da proteína', 'ligações covalentes entre cadeias polares na superfície'],
        ['Ponte dissulfeto', 'ligação covalente entre cisteínas que estabiliza a estrutura', 'ligação de hidrogênio entre serinas'],
        ['Desnaturação', 'perda da estrutura nativa sem romper a cadeia peptídica', 'quebra das ligações peptídicas em aminoácidos livres'],
      ]),
    S(`${P}-enzimas`, 'Enzimas e cinética enzimática',
      'Descrever sítio ativo, saturação e turnover.',
      311, [`${P}-dobramento`], [
        ['Enzima', 'catalisador biológico que acelera a reação sem ser consumido', 'reagente consumido que desloca o equilíbrio da reação'],
        ['Sítio ativo', 'região que liga o substrato e estabiliza o estado de transição', 'parte da enzima que apenas mantém a estrutura rígida'],
        ['Velocidade inicial', 'medida antes de a concentração de substrato variar significativamente', 'velocidade medida no equilíbrio final da reação'],
        ['Turnover', 'moléculas de substrato convertidas por sítio ativo por unidade de tempo', 'tempo necessário para a enzima desnaturar'],
      ]),
    S(`${P}-inibicao`, 'Inibição enzimática',
      'Diferenciar inibição competitiva, não competitiva e acompetitiva.',
      321, [`${P}-enzimas`], [
        ['Inibição competitiva', 'substrato e inibidor disputam o sítio ativo, com Km aparente maior e Vmax mantido', 'reduz o Vmax e mantém o Km'],
        ['Inibição não competitiva', 'diminui o Vmax sem alterar o Km', 'aumenta o Vmax sem alterar o Km'],
        ['Inibição acompetitiva', 'o inibidor liga apenas ao complexo ES, reduzindo Vmax e Km', 'o inibidor liga apenas ao substrato livre'],
        ['Inibidor irreversível', 'modificação covalente da enzima que reduz a quantidade ativa', 'ligação reversível no sítio ativo que sai por diálise'],
      ]),
    S(`${P}-carboidratos`, 'Carboidratos',
      'Classificar açúcares e ligações glicosídicas.',
      331, [`${P}-inibicao`], [
        ['Monossacarídeo', 'unidade simples de polihidroxialdeído ou cetona, como a glicose', 'polímero de aminoácidos com ligação peptídica'],
        ['Ligação glicosídica', 'ligação entre hemiacetais com perda de água', 'ligação amida entre açúcar e base nitrogenada'],
        ['Aldose e cetose', 'classificação pelo grupo carbonila terminal ou interno', 'classificação pela presença de nitrogênio no anel'],
        ['Anômeros', 'formas alfa e beta geradas pelo carbono anomérico', 'isômeros que diferem apenas em um carbono distante do anel'],
      ]),
    S(`${P}-lipideos`, 'Lipídios e membranas',
      'Relacionar estrutura lipídica à organização da membrana.',
      341, [`${P}-carboidratos`], [
        ['Ácido graxo', 'cadeia carbônica com carboxila, saturada ou insaturada', 'cadeia com grupo amino em uma das extremidades'],
        ['Fosfolipídio', 'glicerol ou esfingosina com duas caudas apolares e cabeça polar com fosfato', 'molécula totalmente apolar que não forma membranas'],
        ['Bicamada lipídica', 'organização com caudas apolares no interior e cabeças polares nas superfícies', 'arranjo em que as cabeças polares ficam no interior'],
        ['Colesterol', 'modula a fluidez e a permeabilidade da membrana animal', 'proteína transmembrana que transporta íons'],
      ]),
    S(`${P}-nucleotideos`, 'Nucleotídeos e DNA',
      'Descrever a estrutura do DNA e o pareamento de bases.',
      351, [`${P}-lipideos`], [
        ['Nucleotídeo', 'base nitrogenada ligada a açúcar e a um ou mais fosfatos', 'polímero de aminoácidos com ligação peptídica'],
        ['Pareamento de bases', 'A-T com duas pontes de hidrogênio e G-C com três no DNA', 'A-G e C-T emparelham pela forma do anel'],
        ['Dupla hélice', 'duas fitas antiparalelas enroladas com pares de bases no interior', 'fita simples com bases sempre expostas ao solvente'],
        ['Ligação fosfodiéster', 'liga o fosfato ao carbono 3\' de um açúcar e ao 5\' do seguinte', 'ligação de hidrogênio entre bases complementares'],
      ]),
    S(`${P}-sintese-proteinas`, 'Transcrição e tradução',
      'Relacionar códon, anticódon e ribossomo.',
      361, [`${P}-nucleotideos`], [
        ['Códon', 'trinca de nucleotídeos do RNAm que especifica um aminoácido ou sinal de parada', 'aminoácido ligado ao RNAt sem relação com a trinca'],
        ['Anticódon', 'trinca do RNAt que pareia com o códon', 'sequência do RNAm que codifica a proteína inteira'],
        ['Transcrição', 'síntese de RNA a partir do molde de DNA pela RNA polimerase', 'síntese de proteína no ribossomo'],
        ['Tradução', 'leitura dos códons pelos ribossomos com RNAt e peptidiltransferase', 'transcrição do DNA em RNAm no núcleo'],
      ]),
    S(`${P}-glicolise`, 'Glicólise',
      'Acompanhar o balanço energético da degradação da glicose.',
      371, [`${P}-sintese-proteinas`], [
        ['Glicólise', 'conversão de glicose em piruvato com saldo de ATP e NADH', 'oxidação completa do piruvato a CO2 e água'],
        ['Fase de investimento', 'etapas que consomem ATP antes da clivagem da glicose', 'etapas que produzem ATP líquido no início'],
        ['Fosfofrutoquinase', 'enzima regulatória que catalisa a etapa comprometida da glicólise', 'enzima que converte piruvato em acetil-CoA'],
        ['Fermentação', 'regenera NAD+ a partir de NADH na ausência de O2', 'produz ATP pela cadeia respiratória sem oxigênio'],
      ], {
        apps: ({ randint }) => {
          const n = randint(1, 5);
          const produzidos = 4 * n;
          const consumidos = 2 * n;
          const saldo = produzidos - consumidos;
          return [{
            type: 'numeric',
            statement: `Na glicólise de ${n} molécula(s) de glicose, qual é o saldo líquido de ATP?`,
            value: saldo,
            explanation: `São produzidos ${produzidos} ATP (${n} × 4) e consumidos ${consumidos} ATP (${n} × 2), com saldo de ${saldo} ATP.`,
          }];
        },
      }),
    S(`${P}-krebs`, 'Ciclo de Krebs',
      'Seguir a oxidação da acetil-CoA no ciclo do ácido cítrico.',
      381, [`${P}-glicolise`], [
        ['Ciclo de Krebs', 'oxidação de acetil-CoA a CO2 com produção de NADH, FADH2 e GTP', 'conversão de glicose em piruvato sem descarboxilação'],
        ['Citrato sintase', 'enzima que condensa acetil-CoA e oxaloacetato em citrato', 'enzima que converte piruvato em lactato'],
        ['Descarboxilação oxidativa', 'piruvato desidrogenase converte piruvato em acetil-CoA com NADH e CO2', 'conversão de acetil-CoA em glicose no ciclo'],
        ['Anaplerose', 'reação que repõe intermediários do ciclo usados em biossíntese', 'etapa que apenas consome ATP sem repor intermediários'],
      ], {
        apps: ({ randint }) => {
          const n = randint(1, 4);
          const nadh = 3 * n;
          return [{
            type: 'numeric',
            statement: `Após ${n} volta(s) completa(s) do ciclo de Krebs, quantas moléculas de NADH foram produzidas?`,
            value: nadh,
            explanation: `Cada volta produz 3 NADH, logo ${n} × 3 = ${nadh} NADH.`,
          }];
        },
      }),
    S(`${P}-fosforilacao-oxidativa`, 'Fosforilação oxidativa',
      'Explicar cadeia respiratória, quimiosmose e ATP sintase.',
      391, [`${P}-krebs`], [
        ['Cadeia respiratória', 'transferência de elétrons do NADH e FADH2 ao O2 com bombeamento de prótons', 'síntese de ATP sem transferência de elétrons'],
        ['Quimiosmose', 'gradiente de prótons que impulsiona a ATP sintase', 'gradiente de sódio que impulsiona a bomba de ATP'],
        ['ATP sintase', 'enzima F0F1 que converte o gradiente de prótons em ATP', 'complexo que apenas hidrolisa ATP em todas as condições'],
        ['Desacoplador', 'permite o retorno de prótons sem sintetizar ATP, dissipando energia como calor', 'composto que aumenta o gradiente e a síntese de ATP'],
      ], {
        apps: ({ randint }) => {
          const n = randint(1, 5);
          const m = randint(1, 5);
          const atp = 2.5 * n + 1.5 * m;
          return [{
            type: 'numeric',
            statement: `Considerando 2,5 ATP por NADH e 1,5 ATP por FADH2, quantos ATP resultam de ${n} NADH e ${m} FADH2?`,
            value: atp,
            explanation: `Total = 2,5 × ${n} + 1,5 × ${m} = ${String(atp).replace('.', ',')} ATP.`,
          }];
        },
      }),
    S(`${P}-lipideos-metabolismo`, 'Metabolismo de lipídios',
      'Contrastar beta-oxidação, cetogênese e lipólise.',
      401, [`${P}-fosforilacao-oxidativa`], [
        ['Beta-oxidação', 'remove acetil-CoA da cadeia graxa gerando NADH e FADH2', 'síntese de ácido graxo a partir de acetil-CoA no mesmo sentido'],
        ['Cetogênese', 'formação de corpos cetônicos no fígado em jejum', 'síntese de glicose a partir de corpos cetônicos no fígado'],
        ['Carnitina', 'transporta ácidos graxos ativados para a matriz mitocondrial', 'enzima que hidrolisa triglicerídeos no citosol'],
        ['Lipólise', 'hidrólise de triglicerídeos liberando ácidos graxos e glicerol', 'esterificação de ácidos graxos em triglicerídeos'],
      ]),
    S(`${P}-regulacao`, 'Regulação metabólica',
      'Comparar alosteria, modificação covalente e controle hormonal.',
      411, [`${P}-lipideos-metabolismo`], [
        ['Retroalimentação negativa', 'o produto inibe uma etapa inicial da via', 'o produto ativa a etapa inicial aumentando o fluxo'],
        ['Controle alostérico', 'o regulador se liga a sítio distinto e altera a atividade', 'o regulador se liga ao sítio ativo como substrato'],
        ['Modificação covalente', 'fosforilação reversível que altera a atividade enzimática', 'mudança permanente da sequência de aminoácidos'],
        ['Insulina e glucagon', 'insulina sinaliza abundância e glucagon sinaliza jejum', 'insulina sinaliza jejum e glucagon sinaliza abundância'],
      ]),
    S(`${P}-sinalizacao`, 'Sinalização celular',
      'Seguir receptores, proteínas G e segundos mensageiros.',
      421, [`${P}-regulacao`], [
        ['Receptor de membrana', 'proteína que reconhece o ligante e inicia a transdução', 'enzima que degrada o ligante sem transmitir sinal'],
        ['Proteína G', 'interruptor que troca GDP por GTP quando é ativado', 'segundo mensageiro iônico que atravessa a membrana'],
        ['Segundo mensageiro', 'molécula como cAMP que amplifica o sinal intracelular', 'ligante externo que se liga ao receptor'],
        ['Cascata de quinases', 'fosforilações sequenciais que amplificam e especificam o sinal', 'conversão de ATP em AMP sem transferir fosfato'],
      ]),
    S(`${P}-clinica`, 'Bioquímica clínica',
      'Interpretar biomarcadores e seus limites.',
      431, [`${P}-sinalizacao`], [
        ['Biomarcador', 'molécula medida que indica estado fisiológico ou patológico', 'enzima sempre presente em qualquer tecido, sem significado diagnóstico'],
        ['Troponina', 'marcador de lesão do miocárdio', 'marcador exclusivo de função hepática'],
        ['Hemoglobina glicada', 'reflete a glicemia média das semanas anteriores', 'mede a glicose do momento da coleta'],
        ['Falso positivo', 'resultado alterado em quem não tem a condição', 'resultado normal em quem tem a condição'],
      ]),
  ],
};

// Aplicações autorais adicionais por skill (as declaradas acima são preservadas).
const EXTRA_APPS = {
  'qui-bioquimica-aminoacidos': ({ pick, decimal }) => {
    const pKa1 = pick([2.02, 2.19, 2.34]);
    const pKa2 = pick([9.11, 9.60, 9.69]);
    const pI = Math.round(((pKa1 + pKa2) / 2) * 1000) / 1000;
    return [
      {
        type: 'numeric',
        statement: `Um aminoácido neutro tem pKa1 = ${decimal(pKa1)} (carboxila) e pKa2 = ${decimal(pKa2)} (amino). Qual é o ponto isoelétrico aproximado, pI = (pKa1 + pKa2)/2?`,
        value: pI,
        explanation: `pI ≈ (${decimal(pKa1)} + ${decimal(pKa2)})/2 = ${decimal(pI)}.`,
      },
      {
        type: 'mc',
        statement: 'Em uma solução com pH bem abaixo do pI de um aminoácido neutro, qual é a carga líquida predominante?',
        correct: 'positiva, pois a carboxila é protonada e o grupo amino também está protonado',
        wrong: [
          'negativa, pois a carboxila perdeu o próton',
          'zero, pois pH ácido neutraliza todas as cargas',
          'depende apenas da cadeia lateral apolar, que é neutra',
        ],
        explanation: 'Em pH baixo o equilíbrio está deslocado para as formas protonadas: COOH (neutra) e NH3+ (positiva), resultando em carga líquida positiva. Acima do pI a carga se torna negativa.',
      },
    ];
  },
  'qui-bioquimica-proteinas': () => [
    {
      type: 'mc',
      statement: 'Qual agente rompe pontes dissulfeto de uma proteína?',
      correct: 'um redutor como β-mercaptoetanol ou DTT',
      wrong: [
        'ureia em concentração elevada',
        'detergente SDS',
        'aquecimento moderado',
      ],
      explanation: 'Redutores convertem S–S em dois grupos tiol (–SH). Ureia e SDS desnaturam por romper pontes de hidrogênio e interações hidrofóbicas, mas não clivam ligações dissulfeto.',
    },
    {
      type: 'tf',
      statement: 'A folha beta antiparalela é estabilizada por ligações de hidrogênio entre o esqueleto de cadeias adjacentes.',
      answer: true,
      explanation: 'Os grupos N–H e C=O do esqueleto se emparelham entre fitas vizinhas, com arranjo estendido. Na forma antiparalela as pontes são mais diretas e a fita é mais estável.',
    },
  ],
  'qui-bioquimica-dobramento': ({ pick, decimal }) => {
    const dH = pick([-200, -300]);
    const dS = pick([-0.5, -0.6]);
    const dG = Math.round((dH - 300 * dS) * 1000) / 1000;
    return [
      {
        type: 'numeric',
        statement: `Para o dobramento de uma proteína a 300 K, ΔH = ${decimal(dH)} kJ/mol e ΔS = ${decimal(dS)} kJ/(mol·K). Qual é ΔG de dobramento, em kJ/mol?`,
        value: dG,
        explanation: `ΔG = ΔH − TΔS = ${decimal(dH)} − 300 × (${decimal(dS)}) = ${decimal(dG)} kJ/mol (negativo: dobramento espontâneo nas condições dadas).`,
      },
      {
        type: 'mc',
        statement: 'Por que ureia e cloridrato de guanidina desnaturam proteínas?',
        correct: 'competem por pontes de hidrogênio e interferem nas interações hidrofóbicas, desestabilizando a estrutura nativa',
        wrong: [
          'clivam as ligações peptídicas em aminoácidos livres',
          'oxidam as pontes dissulfeto a ácidos sulfônicos',
          'aumentam a temperatura a ponto de fundir a proteína',
        ],
        explanation: 'Esses agentes caotrópicos solvatam bem grupos polares e apolares, reduzindo a força motriz do dobramento; a cadeia se desenrola sem quebra das ligações peptídicas.',
      },
    ];
  },
  'qui-bioquimica-enzimas': ({ pick, decimal }) => {
    const kcat = pick([50, 100, 200]);
    const Km = pick([2, 5, 10]);
    const eff = Math.round((kcat / Km) * 1000) / 1000;
    return [
      {
        type: 'numeric',
        statement: `Uma enzima tem kcat = ${decimal(kcat)} s−1 e Km = ${decimal(Km)} mmol/L. Qual é a eficiência catalítica kcat/Km, em s−1·(mmol/L)−1?`,
        value: eff,
        explanation: `kcat/Km = ${decimal(kcat)} / ${decimal(Km)} = ${decimal(eff)} s−1·(mmol/L)−1; quanto maior, mais eficiente a enzima em baixa [S].`,
      },
      {
        type: 'mc',
        statement: 'Um valor alto de Km indica o quê?',
        correct: 'menor afinidade aparente da enzima pelo substrato',
        wrong: [
          'maior afinidade da enzima pelo substrato',
          'maior velocidade máxima da reação',
          'inibição irreversível da enzima',
        ],
        explanation: 'Km é a concentração de substrato que dá Vmax/2: quanto maior, mais substrato é necessário para saturar, indicando menor afinidade aparente (Km baixo → alta afinidade).',
      },
    ];
  },
  'qui-bioquimica-inibicao': () => [
    {
      type: 'mc',
      statement: 'Onde um inibidor acompetitivo se liga?',
      correct: 'apenas ao complexo enzima-substrato, em um sítio que surge com a ligação do substrato',
      wrong: [
        'ao sítio ativo, competindo diretamente com o substrato',
        'a um sítio alostérico da enzima livre, sem relação com o substrato',
        'ao substrato, impedindo que ele se aproxime da enzima',
      ],
      explanation: 'O inibidor acompetitivo (uncompetitive) liga-se exclusivamente ao ES, estabilizando o complexo; isso reduz Vmax e Km aparentes.',
    },
    {
      type: 'tf',
      statement: 'Na inibição competitiva, aumentar a concentração de substrato pode restaurar a velocidade máxima.',
      answer: true,
      explanation: 'Inibidor e substrato disputam o mesmo sítio: com muito substrato, ele desloca o inibidor e Vmax é recuperado, embora Km aparente permaneça maior.',
    },
  ],
  'qui-bioquimica-carboidratos': () => [
    {
      type: 'mc',
      statement: 'Qual dissacarídeo é formado por duas unidades de glicose ligadas α-1,4?',
      correct: 'maltose',
      wrong: [
        'sacarose',
        'lactose',
        'trealose',
      ],
      explanation: 'Maltose = glicose + glicose (α-1,4). Sacarose = glicose + frutose; lactose = galactose + glicose (β-1,4); trealose = glicose + glicose (α-1,1).',
    },
    {
      type: 'tf',
      statement: 'A celulose é um polímero de glicose com ligações β-1,4 e não é digerida por humanos por falta de celulase.',
      answer: true,
      explanation: 'As ligações β-1,4 dão cadeias rígidas e planas; as enzimas humanas clivam α-glicosídeos, e a microbiota intestinal é que aproveita parte da celulose.',
    },
  ],
  'qui-bioquimica-lipideos': () => [
    {
      type: 'mc',
      statement: 'O que tende a aumentar a fluidez de uma membrana lipídica?',
      correct: 'mais insaturações cis nas caudas e temperatura mais alta',
      wrong: [
        'cadeias mais longas e totalmente saturadas',
        'redução da temperatura abaixo da transição de fase',
        'remoção das cabeças polares dos fosfolipídios',
      ],
      explanation: 'Duplas cis encurvam as caudas e dificultam o empacotamento; a temperatura aumenta o movimento. Cadeias longas e saturadas e baixas temperaturas reduzem a fluidez.',
    },
    {
      type: 'tf',
      statement: 'Fosfolipídios são anfipáticos e formam bicamadas quando dispersos em água.',
      answer: true,
      explanation: 'A cabeça polar interage com a água enquanto as caudas apolares se segregam no interior, formando espontaneamente bicamadas e vesículas.',
    },
  ],
  'qui-bioquimica-nucleotideos': ({ pick }) => {
    const A = pick([20, 30]);
    const G = 50 - A;
    return [
      {
        type: 'numeric',
        statement: `Em um DNA de fita dupla, a adenina corresponde a ${A}% das bases. Pela regra de Chargaff, qual é a porcentagem de guanina?`,
        value: G,
        explanation: `A = T = ${A}%, logo A + T = ${2 * A}% e G + C = ${100 - 2 * A}%; como G = C, G = ${G}%.`,
      },
      {
        type: 'mc',
        statement: 'Por que um DNA com maior teor de G-C é termicamente mais estável?',
        correct: 'cada par G-C tem três pontes de hidrogênio, contra duas do A-T',
        wrong: [
          'o par G-C é apolar e se orienta no interior da hélice',
          'a guanina é maior e empacota melhor no sulco menor',
          'o par G-C forma ligações covalentes entre as fitas',
        ],
        explanation: 'Mais pontes de hidrogênio por par (3 vs 2) aumentam a estabilidade da dupla hélice, elevando a temperatura de fusão (Tm) do DNA.',
      },
    ];
  },
  'qui-bioquimica-sintese-proteinas': ({ randint }) => {
    const n = randint(10, 60);
    const bases = 3 * n;
    return [
      {
        type: 'numeric',
        statement: `Um RNAm sem sinal de parada tem ${bases} nucleotídeos na região codificadora. Quantos aminoácidos são traduzidos, considerando códons de três bases?`,
        value: n,
        explanation: `Cada códon tem 3 bases: ${bases}/3 = ${n} códons, portanto ${n} aminoácidos.`,
      },
      {
        type: 'mc',
        statement: 'Em que direção o ribossomo lê o RNAm?',
        correct: 'de 5\' para 3\', pareando o anticódon do RNAt pelo códon',
        wrong: [
          'de 3\' para 5\', no sentido inverso da síntese de RNA',
          'em ambos os sentidos, dependendo da enzima',
          'pela extremidade da cauda poli-A até o cap 5\'',
        ],
        explanation: 'O RNAm é lido 5\'→3\'; os RNAt trazem anticódons antiparalelos e entregam aminoácidos na ordem dos códons.',
      },
    ];
  },
  'qui-bioquimica-glicolise': () => [
    {
      type: 'mc',
      statement: 'Na fermentação láctica, qual é o aceptor de elétrons do NADH?',
      correct: 'o piruvato, que é reduzido a lactato',
      wrong: [
        'o oxigênio molecular, que forma água',
        'o acetil-CoA, que forma citrato',
        'o FAD, que se reduz a FADH2',
      ],
      explanation: 'Sem O2, a lactato desidrogenase transfere os elétrons do NADH ao piruvato, formando lactato e regenerando NAD+ para a glicólise continuar.',
    },
  ],
  'qui-bioquimica-krebs': () => [
    {
      type: 'mc',
      statement: 'O que significa dizer que o ciclo de Krebs é anfibólico?',
      correct: 'ele serve tanto ao catabolismo oxidativo quanto à biossíntese, com intermediários repostos por anaplerose',
      wrong: [
        'ele ocorre em duas células diferentes, mitocôndria e citosol',
        'ele produz duas vezes mais ATP do que a glicólise',
        'ele só funciona em anaerobiose, alternando com a fermentação',
      ],
      explanation: 'Intermediários como oxaloacetato e α-cetoglutarato são precursores de aminoácidos e outros compostos; reações anapleróticas repõem o que é desviado.',
    },
  ],
  'qui-bioquimica-fosforilacao-oxidativa': () => [
    {
      type: 'mc',
      statement: 'O que um desacoplador como o 2,4-dinitrofenol causa à mitocôndria?',
      correct: 'os prótons retornam sem passar pela ATP sintase, reduzindo o ATP e liberando a energia como calor',
      wrong: [
        'aumenta o gradiente de prótons e a síntese de ATP',
        'bloqueia a cadeia respiratória por completo, parando o transporte de elétrons',
        'inibe a beta-oxidação no citosol',
      ],
      explanation: 'O desacoplador transporta H+ pela membrana interna, dissipando o gradiente quimiosmótico; a cadeia continua oxidando substratos, mas menos ATP é sintetizado e o restante vira calor.',
    },
  ],
  'qui-bioquimica-lipideos-metabolismo': ({ pick }) => {
    const C = pick([14, 16, 18]);
    const voltas = C / 2 - 1;
    return [
      {
        type: 'numeric',
        statement: `Um ácido graxo saturado de ${C} carbonos, com número par de carbonos, sofre quantas voltas completas de beta-oxidação?`,
        value: voltas,
        explanation: `Cada volta remove 2 carbonos (acetil-CoA): voltas = C/2 − 1 = ${C}/2 − 1 = ${voltas} (a última libera 2 acetil-CoA).`,
      },
      {
        type: 'mc',
        statement: 'Em jejum prolongado, qual é a origem dos corpos cetônicos?',
        correct: 'a oxidação de ácidos graxos no fígado, que os exporta como combustível para outros tecidos',
        wrong: [
          'a glicólise anaeróbia nos músculos, que os libera no sangue',
          'a degradação de aminoácidos no intestino',
          'a síntese de glicose a partir de acetil-CoA no fígado',
        ],
        explanation: 'Com baixa disponibilidade de glicose, a beta-oxidação hepática produz acetil-CoA em excesso, convertido em acetoacetato e β-hidroxibutirato, usados por cérebro, músculo e rins.',
      },
    ];
  },
  'qui-bioquimica-regulacao': () => [
    {
      type: 'mc',
      statement: 'Como o glucagon afeta a glicemia?',
      correct: 'estimula glicogenólise e gliconeogênese no fígado, elevando a glicose',
      wrong: [
        'estimula a captação de glicose e a glicogênese, reduzindo a glicemia',
        'inibe a beta-oxidação, forçando o uso de glicose',
        'atua como segundo mensageiro dentro da célula, sem receptor',
      ],
      explanation: 'O glucagon, hormônio do jejum, via cAMP ativa quinases que mobilizam glicose hepática; a insulina tem efeito oposto no estado alimentado.',
    },
    {
      type: 'tf',
      statement: 'A fosforilação por quinases pode ativar ou inibir uma enzima, dependendo do alvo.',
      answer: true,
      explanation: 'A modificação covalente muda a conformação: algumas enzimas são ativadas pela fosforilação, outras inibidas. O efeito depende da enzima e do sítio modificado.',
    },
  ],
  'qui-bioquimica-sinalizacao': () => [
    {
      type: 'mc',
      statement: 'Como a toxina da cólera altera a sinalização por proteína Gs?',
      correct: 'por ADP-ribosilação, mantém Gs ativa e eleva o cAMP, causando secreção de íons e água',
      wrong: [
        'bloqueia o receptor, impedindo a troca de GDP por GTP',
        'inibe a adenilil ciclase e reduz o cAMP',
        'fosforila o ligante, tornando-o incapaz de se ligar',
      ],
      explanation: 'A toxina ADP-ribosila a subunidade alfa de Gs, inibindo sua atividade GTPásica; Gs permanece ativa e a adenilil ciclase produz cAMP contínuo, levando à diarreia secretória.',
    },
    {
      type: 'tf',
      statement: 'A ligação do ligante a um receptor acoplado à proteína G promove troca de GDP por GTP na subunidade alfa.',
      answer: true,
      explanation: 'A ativação do receptor troca GDP por GTP em Gα, que se dissocia de Gβγ e modula efetores como a adenilil ciclase; a hidrólise de GTP encerra o sinal.',
    },
  ],
  'qui-bioquimica-clinica': ({ pick, decimal }) => {
    const tp = pick([40, 45]);
    const sens = Math.round((tp / 50) * 100 * 1000) / 1000;
    return [
      {
        type: 'numeric',
        statement: `Um teste foi positivo em ${tp} de 50 pessoas doentes. Qual é a sensibilidade, em %?`,
        value: sens,
        explanation: `Sensibilidade = positivos verdadeiros / doentes × 100 = ${tp}/50 × 100 = ${decimal(sens)}%.`,
      },
      {
        type: 'mc',
        statement: 'Por que a hemoglobina glicada não serve para avaliar a glicose do momento da coleta?',
        correct: 'ela reflete a glicemia média das semanas anteriores, pela glicação lenta da hemoglobina',
        wrong: [
          'ela só se altera depois de uma refeição específica',
          'ela mede a insulina circulante, não a glicose',
          'ela depende apenas da glicose da urina',
        ],
        explanation: 'A HbA1c integra a exposição à glicose ao longo da vida do eritrócito (cerca de 120 dias, com média útil de 6–8 semanas); para glicemia aguda usa-se glicose plasmática ou capilar.',
      },
    ];
  },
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
