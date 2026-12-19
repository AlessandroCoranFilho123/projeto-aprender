// Espectroscopia e caracterização (orderIndex 30).
const S = (id, name, description, order, prerequisites, concepts, extra = {}) => ({
  id, name, description, order, prerequisites, concepts, ...extra,
});

const P = 'qui-espectroscopia-e-caracterizacao';

const spec = {
  discipline: 'chemistry',
  subject: 'espectroscopia-e-caracterizacao',
  orderIndex: 30,
  title: 'Espectroscopia e caracterização de moléculas e materiais',
  description: 'Trilha completa de caracterização: interação radiação-matéria, UV-Vis, IV, Raman, fluorescência, RMN 1D e 2D, massas, DRX, XPS e métodos atômicos.',
  context: 'Este tema reúne as principais técnicas espectroscópicas e de difração usadas para identificar, quantificar e caracterizar substâncias.',
  resources: [
    { title: 'Wikipédia — Espectroscopia', url: 'https://pt.wikipedia.org/wiki/Espectroscopia', kind: 'article' },
  ],
  skills: [
    S(`${P}-interacao-radiacao`, 'Interação radiação-matéria',
      'Relacionar absorção, emissão e energia do fóton.',
      201, [], [
        ['Absorção', 'transição entre estados cuja energia do fóton iguala ΔE', 'emissão de fóton com energia maior que a transição'],
        ['Emissão', 'decaimento de estado excitado com liberação de fóton', 'absorção de energia que leva a estado excitado'],
        ['Comprimento de onda e energia', 'E = hc/λ: menor comprimento de onda corresponde a maior energia', 'energia independente do comprimento de onda'],
        ['Espectro eletromagnético', 'ordenação das regiões de raios gama a rádio por frequência e comprimento de onda', 'regiões sem relação com a energia do fóton'],
      ], {
        formulas: ['$E = \\frac{hc}{\\lambda}$'],
      }),
    S(`${P}-beer-lambert`, 'Lei de Beer-Lambert',
      'Aplicar absorbância, transmitância e absortividade.',
      211, [`${P}-interacao-radiacao`], [
        ['Lei de Beer-Lambert', 'A = ε b c, com absorbância proporcional à concentração e ao caminho óptico', 'A = ε c/b porque o caminho óptico divide a absorbância'],
        ['Absorbância', 'A = -log(I/I0), grandeza adimensional', 'igual à transmitância percentual'],
        ['Transmitância', 'T = I/I0, fração da luz que atravessa a amostra', 'logaritmo negativo da absorbância'],
        ['Absortividade molar', 'ε, característica do analito no solvente e no comprimento de onda', 'constante universal independente de solvente e λ'],
      ], {
        formulas: ['$A = \\varepsilon b c$', '$A = -\\log T$'],
        apps: ({ randint, pick, decimal }) => {
          const eps = randint(1, 5) * 1000;
          const c = pick([0.001, 0.002, 0.005]);
          const A = Math.round(eps * 1 * c * 1000) / 1000;
          return [{
            type: 'numeric',
            statement: `Uma solução de concentração ${decimal(c)} mol/L tem absortividade molar ${eps} L/(mol·cm) e caminho óptico de 1,00 cm. Qual é a absorbância?`,
            value: A,
            explanation: `A = ε b c = ${eps} × 1,00 × ${decimal(c)} = ${decimal(A)}.`,
          }];
        },
      }),
    S(`${P}-uv-vis`, 'Espectroscopia UV-Vis',
      'Interpretar transições eletrônicas e cromóforos.',
      301, [`${P}-beer-lambert`], [
        ['Transições eletrônicas', 'absorções de elétrons pi, n ou d entre orbitais', 'transições apenas vibracionais no ultravioleta'],
        ['Cromóforo', 'grupo que absorve luz na região UV-Vis', 'grupo que não absorve luz mas sempre emite no infravermelho'],
        ['Auxocromo', 'grupo que desloca ou intensifica a absorção do cromóforo', 'átomo que apaga toda a absorção do cromóforo'],
        ['Deslocamento hipsocrômico', 'deslocamento da absorção para menor comprimento de onda', 'deslocamento para maior comprimento de onda'],
      ]),
    S(`${P}-infravermelho`, 'Espectroscopia no infravermelho',
      'Identificar grupos funcionais e modos vibracionais.',
      311, [`${P}-uv-vis`], [
        ['Número de onda', 'ν̄ = 1/λ em cm^-1, proporcional à energia', 'igual ao comprimento de onda em nm'],
        ['Modos normais', '3N - 6 vibrações para molécula não linear e 3N - 5 para linear', '3N vibrações sempre, inclusive para moléculas não lineares'],
        ['Absorção no infravermelho', 'requer mudança do momento de dipolo', 'requer apenas mudança de polarizabilidade'],
        ['Regiões do IV', 'grupos funcionais de 4000 a 1500 cm^-1 e impressão digital abaixo de 1500 cm^-1', 'toda a molécula absorve em uma única banda'],
      ], {
        apps: ({ randint }) => {
          const N = randint(2, 8);
          const modos = 3 * N - 6;
          return [{
            type: 'numeric',
            statement: `Quantos modos vibracionais normais tem uma molécula não linear com ${N} átomos?`,
            value: modos,
            explanation: `Para molécula não linear: 3N - 6 = 3 × ${N} - 6 = ${modos}.`,
          }];
        },
      }),
    S(`${P}-raman`, 'Espalhamento Raman',
      'Distinguir espalhamento Stokes, anti-Stokes e regras de seleção.',
      321, [`${P}-infravermelho`], [
        ['Espalhamento Raman espontâneo', 'desvio de frequência por troca de energia vibracional com a molécula', 'absorção direta de fóton com a mesma energia do infravermelho'],
        ['Espalhamento Stokes', 'fóton espalhado com energia menor que a incidente', 'fóton espalhado com energia maior que a incidente'],
        ['Anti-Stokes', 'fóton espalhado com energia maior, menos intenso por partir de estado excitado', 'fóton com a mesma energia do incidente'],
        ['Regra de seleção Raman', 'mudança de polarizabilidade durante a vibração', 'mudança do dipolo permanente durante a vibração'],
      ]),
    S(`${P}-fluorescencia`, 'Fluorescência e luminescência molecular',
      'Diferenciar fluorescência, fosforescência e rendimento quântico.',
      331, [`${P}-raman`], [
        ['Fluorescência', 'emissão de singleto excitado com decaimento rápido permitido por spin', 'emissão de tripleto com vida longa proibida por spin'],
        ['Fosforescência', 'emissão de tripleto após cruzamento entre sistemas, mais lenta', 'emissão do mesmo singleto da fluorescência'],
        ['Deslocamento de Stokes', 'emissão em comprimento de onda maior que a excitação por relaxação vibracional', 'emissão em comprimento de onda menor que a excitação'],
        ['Rendimento quântico', 'fótons emitidos divididos por fótons absorvidos', 'número total de fótons absorvidos'],
      ], {
        apps: ({ randint }) => {
          const emitidos = randint(10, 90);
          const absorvidos = 100;
          const phi = Math.round((emitidos / absorvidos) * 1000) / 10;
          return [{
            type: 'numeric',
            statement: `Uma amostra absorveu ${absorvidos} fótons e emitiu ${emitidos}. Qual é o rendimento quântico de fluorescência, em %?`,
            value: phi,
            explanation: `Φ = emitidos/absorvidos = ${emitidos}/${absorvidos} = ${String(phi / 100).replace('.', ',')}, ou ${String(phi).replace('.', ',')}%.`,
          }];
        },
      }),
    S(`${P}-rmn-fundamentos`, 'Fundamentos de RMN',
      'Explicar spin nuclear, campo magnético e relaxação.',
      341, [`${P}-fluorescencia`], [
        ['Ressonância magnética nuclear', 'absorção de radiofrequência por núcleos com spin em campo magnético', 'absorção de UV por elétrons desemparelhados'],
        ['Núcleos ativos', 'núcleos com spin nuclear não nulo, como 1H e 13C', 'núcleos com spin zero, como 12C, são ativos'],
        ['Desdobramento em campo', 'em campo B0 os spins se orientam com pequena diferença de população de Boltzmann', 'todos os spins têm a mesma energia no campo'],
        ['Tempo de relaxação T1', 'retorno da magnetização longitudinal ao equilíbrio', 'tempo de precessão do spin em torno do campo'],
      ]),
    S(`${P}-rmn-deslocamento`, 'Deslocamento químico',
      'Relacionar blindagem e ambiente químico ao espectro de RMN.',
      351, [`${P}-rmn-fundamentos`], [
        ['Deslocamento químico', 'posição do sinal em ppm relativa a um padrão, dependente do ambiente magnético', 'altura do pico medida em centímetros'],
        ['Blindagem', 'densidade eletrônica que reduz o campo efetivo e desloca o sinal para menor ppm', 'retirada de elétrons que desloca para maior ppm'],
        ['Desblindagem', 'menor densidade eletrônica que aumenta o campo efetivo e o ppm', 'aumento de elétrons que desloca para menor ppm'],
        ['TMS', 'padrão em 0 ppm por ser muito blindado', 'referência em 10 ppm usada para calibrar'],
      ]),
    S(`${P}-rmn-acoplamento`, 'Acoplamento spin-spin',
      'Interpretar multiplicidade e constantes de acoplamento.',
      361, [`${P}-rmn-deslocamento`], [
        ['Acoplamento spin-spin', 'desdobramento por núcleos vizinhos com spin, medido por J em Hz', 'alargamento por relaxação sem relação com vizinhos'],
        ['Regra n + 1', 'número de picos de um sinal é n + 1 para n núcleos equivalentes vizinhos', 'número de picos igual a 2n sempre'],
        ['Constante de acoplamento', 'J medida em Hz, independente do campo aplicado', 'J medida em ppm, dependente do campo aplicado'],
        ['Acoplamento vicinal', 'J entre prótons separados por três ligações, dependente do ângulo diedro', 'J entre núcleos sem nenhuma ligação intermediária'],
      ]),
    S(`${P}-rmn-2d`, 'RMN bidimensional',
      'Reconhecer as correlações dos experimentos 2D.',
      371, [`${P}-rmn-acoplamento`], [
        ['COSY', 'correlação homonuclear de acoplamentos entre prótons vizinhos', 'correlação entre prótons e carbonos por deslocamento químico'],
        ['HSQC', 'correlação de um próton a um carbono a uma ligação de distância', 'correlação a longa distância entre próton e carbono distante'],
        ['HMBC', 'correlação de próton a carbono a duas ou três ligações', 'correlação direta de apenas uma ligação'],
        ['NOESY', 'correlação pelo efeito nuclear Overhauser, que indica proximidade espacial', 'correlação apenas por acoplamento escalar J'],
      ]),
    S(`${P}-espectrometria-massa`, 'Espectrometria de massa',
      'Interpretar ionização, íon molecular e fragmentação.',
      381, [`${P}-rmn-2d`], [
        ['Íon molecular', 'pico da molécula ionizada sem fragmentação', 'fragmento mais abundante do espectro'],
        ['Ionização por elétrons', 'bombardeamento com elétrons que gera íons e fragmentação energética', 'ionização branda que preserva o complexo intacto'],
        ['ESI', 'ionização branda a partir da solução, com íons multicarregados', 'ionização energética exclusiva de sólidos a vácuo'],
        ['MALDI', 'dessorção a laser com matriz para moléculas grandes', 'ionização por chama que oxida toda a amostra'],
      ]),
    S(`${P}-massas-tandem`, 'Espectrometria de massas em tandem',
      'Aplicar MS/MS a identificação e quantificação.',
      391, [`${P}-espectrometria-massa`], [
        ['Espectrometria em tandem', 'seleção de íon precursor, fragmentação e análise dos produtos', 'análise simultânea de todos os íons sem seleção'],
        ['Íon precursor', 'íon selecionado na primeira etapa do experimento', 'fragmento detectado ao final do experimento'],
        ['Transições MRM', 'pares precursor-produto usados em quantificação', 'número total de cargas da molécula'],
        ['Perfil isotópico', 'distribuição dos isótopos que auxilia na fórmula molecular', 'intensidade absoluta do pico base'],
      ]),
    S(`${P}-drx`, 'Difração de raios X',
      'Aplicar a lei de Bragg e interpretar difratogramas.',
      401, [`${P}-massas-tandem`], [
        ['Difração de raios X', 'interferência construtiva em ângulos determinados pelos planos do cristal', 'absorção de raios X sem relação com planos cristalinos'],
        ['Lei de Bragg', 'nλ = 2d senθ', 'nλ = d cosθ porque o ângulo é medido em relação à superfície'],
        ['Rede cristalina', 'periodicidade que produz máximos discretos de difração', 'arranjo aleatório que produz espectro contínuo'],
        ['Método do pó', 'diffratograma de amostra policristalina com picos em 2θ', 'espectro de absorção molecular em solução diluída'],
      ], {
        formulas: ['$n\\lambda = 2d\\sin\\theta$'],
      }),
    S(`${P}-espectroscopias-eletrons`, 'Espectroscopias de elétrons (XPS e Auger)',
      'Interpretar composição e estado de oxidação de superfícies.',
      411, [`${P}-drx`], [
        ['XPS', 'mede a energia de ligação de elétrons internos, dando composição e estado de oxidação', 'mede transições vibracionais de valência'],
        ['Auger', 'emissão de elétron Auger após relaxação de um buraco interno', 'emissão de fóton de raios X após excitação interna'],
        ['Energia de ligação', 'obtida da energia do fóton menos a energia cinética do elétron, com correções de função trabalho', 'igual à energia cinética do elétron medido'],
        ['Profundidade de análise', 'a cerca de 10 nm, limitada pelo livre caminho médio dos elétrons', 'atinge centímetros porque os elétrons atravessam toda a amostra'],
      ]),
    S(`${P}-aas-icp`, 'Métodos atômicos (AAS e ICP)',
      'Diferenciar absorção atômica, emissão e massa com plasma.',
      421, [`${P}-espectroscopias-eletrons`], [
        ['Absorção atômica', 'átomos gasosos no estado fundamental absorvem radiação de linha ressonante', 'moléculas em solução absorvem por transições vibracionais'],
        ['Atomização', 'chama ou forno que gera átomos gasosos a partir da amostra', 'etapa em que os átomos se condensam em sólidos'],
        ['ICP-OES', 'plasma que excita átomos e íons, medindo a emissão óptica', 'plasma que separa moléculas por massa sem ionizar'],
        ['ICP-MS', 'plasma que ioniza e um espectrômetro de massa separa por m/z', 'plasma que apenas aquece a amostra sem gerar íons'],
      ]),
    S(`${P}-determinacao-integrada`, 'Determinação estrutural integrada',
      'Combinar múltiplas técnicas para propor estruturas.',
      431, [`${P}-aas-icp`], [
        ['Integração de dados', 'combinar massa, IV, UV-Vis e RMN 1D/2D para propor a estrutura', 'usar apenas um espectro e ignorar as demais evidências'],
        ['Grau de insaturação', 'conta anéis e ligações pi a partir da fórmula molecular', 'número de ligações simples da molécula'],
        ['Teste de consistência', 'a estrutura proposta deve explicar todos os picos e não prever sinais ausentes', 'estrutura escolhida por semelhança visual com o espectro'],
        ['Estrutura provável', 'candidata que satisfaz todos os dados com o menor número de suposições', 'estrutura que explica apenas o pico mais intenso'],
      ]),
  ],
};

// Aplicações autorais adicionais por skill (as declaradas acima são preservadas).
const EXTRA_APPS = {
  'qui-espectroscopia-e-caracterizacao-interacao-radiacao': ({ pick, decimal }) => {
    const lambda = pick([250, 500, 1000]);
    const nu = Math.round((3000 / lambda) * 1000) / 1000;
    return [
      {
        type: 'numeric',
        statement: `Qual é a frequência, em unidades de 10^14 Hz, de uma radiação de ${lambda} nm? (c = 3,0 × 10^8 m/s)`,
        value: nu,
        explanation: `ν = c/λ = 3,0 × 10^8 / (${lambda} × 10^−9) = ${decimal(nu)} × 10^14 Hz.`,
      },
      {
        type: 'mc',
        statement: 'Como se ordenam as transições eletrônica, vibracional e rotacional pela energia do fóton envolvido?',
        correct: 'eletrônica > vibracional > rotacional',
        wrong: [
          'rotacional > vibracional > eletrônica',
          'vibracional > eletrônica > rotacional',
          'todas têm a mesma energia, pois usam fótons',
        ],
        explanation: 'A energia dos níveis decresce na ordem eletrônico (UV-Vis, eV) > vibracional (IV, centenas de meV) > rotacional (micro-ondas, meV); a região do espectro reflete essa escala.',
      },
      {
        type: 'tf',
        statement: 'Na absorção, a energia do fóton absorvido é igual à diferença de energia entre os estados envolvidos.',
        answer: true,
        explanation: 'A condição de ressonância é hν = ΔE; por isso cada transição aparece em um comprimento de onda específico.',
      },
    ];
  },
  'qui-espectroscopia-e-caracterizacao-beer-lambert': ({ pick, decimal }) => {
    const T = pick([50, 10, 1]);
    const A = Math.round(-Math.log10(T / 100) * 1000) / 1000;
    return [
      {
        type: 'numeric',
        statement: `Uma solução transmite ${T}% da luz em certo comprimento de onda. Qual é a absorbância?`,
        value: A,
        explanation: `T = ${T}% = ${decimal(T / 100)}; A = −log T = −log(${decimal(T / 100)}) = ${decimal(A)}.`,
      },
      {
        type: 'tf',
        statement: 'A absorbância aumenta linearmente com o caminho óptico quando a concentração é mantida fixa.',
        answer: true,
        explanation: 'A = ε b c: com ε e c constantes, A é proporcional a b. Dobrar o caminho óptico dobra a absorbância (dentro da faixa de validade da lei).',
      },
    ];
  },
  'qui-espectroscopia-e-caracterizacao-uv-vis': ({ pick, decimal }) => {
    const A0 = pick([0.6, 0.8, 1.2]);
    const fator = pick([2, 4]);
    const A = Math.round((A0 / fator) * 1000) / 1000;
    return [
      {
        type: 'numeric',
        statement: `Uma solução tem absorbância ${decimal(A0)}. Ao diluí-la ${fator} vezes (mesmo caminho óptico), qual é a nova absorbância?`,
        value: A,
        explanation: `Pela lei de Beer, A é proporcional a c: A' = A/${fator} = ${decimal(A0)}/${fator} = ${decimal(A)}.`,
      },
      {
        type: 'mc',
        statement: 'O que um deslocamento batocrômico indica no espectro UV-Vis?',
        correct: 'deslocamento da banda para maior comprimento de onda (menor energia)',
        wrong: [
          'deslocamento para menor comprimento de onda (maior energia)',
          'aumento apenas da intensidade, sem mudar a posição',
          'desaparecimento completo da banda de absorção',
        ],
        explanation: 'Batocrômico = para o vermelho (maior λ, menor ΔE), típico de maior conjugação ou solvente mais polar estabilizando o estado excitado. Hipsocrômico é o deslocamento oposto.',
      },
    ];
  },
  'qui-espectroscopia-e-caracterizacao-infravermelho': ({ pick }) => {
    const N = pick([3, 4, 5]);
    const modos = 3 * N - 5;
    return [
      {
        type: 'numeric',
        statement: `Quantos modos vibracionais normais tem uma molécula linear com ${N} átomos?`,
        value: modos,
        explanation: `Para molécula linear: 3N − 5 = 3 × ${N} − 5 = ${modos} (as duas rotações em torno do eixo molecular não contam).`,
      },
    ];
  },
  'qui-espectroscopia-e-caracterizacao-raman': ({ pick }) => {
    const desvio = pick([1000, 1500, 3000]);
    const nu = 20000 - desvio;
    return [
      {
        type: 'numeric',
        statement: `A linha Raman Stokes aparece deslocada em ${desvio} cm−1 da excitação em 20 000 cm−1. Em que número de onda, em cm−1, está a linha espalhada?`,
        value: nu,
        explanation: `ν_Stokes = ν_excitação − desvio = 20 000 − ${desvio} = ${nu} cm−1 (o fóton perde energia para a vibração).`,
      },
      {
        type: 'mc',
        statement: 'Qual molécula é ativa no Raman e inativa no infravermelho?',
        correct: 'N2',
        wrong: [
          'HCl',
          'CO',
          'H2O',
        ],
        explanation: 'N2 é homonuclear: a vibração não altera o dipolo (inativa no IV), mas muda a polarizabilidade (ativa no Raman). HCl, CO e H2O têm dipolo que varia com a vibração e aparecem no IV.',
      },
    ];
  },
  'qui-espectroscopia-e-caracterizacao-fluorescencia': ({ pick, decimal }) => {
    const kr = pick([8, 9]) * 1e7;
    const knr = pick([1, 2]) * 1e7;
    const tau = Math.round((1e9 / (kr + knr)) * 1000) / 1000;
    return [
      {
        type: 'numeric',
        statement: `Um fluoróforo tem taxa radiativa kr = ${decimal(kr / 1e7)} × 10^7 s−1 e taxa não radiativa knr = ${decimal(knr / 1e7)} × 10^7 s−1. Qual é o tempo de vida do estado excitado, em ns?`,
        value: tau,
        explanation: `τ = 1/(kr + knr) = 1/(${decimal((kr + knr) / 1e7)} × 10^7 s−1) = ${decimal(tau)} ns.`,
      },
    ];
  },
  'qui-espectroscopia-e-caracterizacao-rmn-fundamentos': ({ pick, decimal }) => {
    const B0 = pick([4.7, 9.4]);
    const nu = Math.round(42.58 * B0 * 10) / 10;
    return [
      {
        type: 'numeric',
        statement: `Para o 1H, a frequência de Larmor vale aproximadamente 42,58 MHz por tesla. Qual é a frequência de ressonância, em MHz, em um campo de ${decimal(B0)} T?`,
        value: nu,
        explanation: `ν = 42,58 × B0 = 42,58 × ${decimal(B0)} = ${decimal(nu)} MHz (o espectrômetro de ${decimal(B0)} T é chamado de ${Math.round(nu)} MHz).`,
      },
      {
        type: 'mc',
        statement: 'Qual destes núcleos é ativo em RMN?',
        correct: '1H',
        wrong: [
          '12C',
          '16O',
          '32S',
        ],
        explanation: 'RMN exige spin nuclear não nulo: 1H tem I = 1/2. 12C, 16O e 32S têm número par de prótons e nêutrons e I = 0, não sendo ativos (já o 13C é ativo).',
      },
    ];
  },
  'qui-espectroscopia-e-caracterizacao-rmn-deslocamento': ({ pick, decimal }) => {
    const delta = pick([400, 800, 1200]);
    const f = pick([200, 400]);
    const ppm = Math.round((delta / f) * 1000) / 1000;
    return [
      {
        type: 'numeric',
        statement: `Em um espectrômetro de ${f} MHz, um sinal está deslocado ${delta} Hz do padrão TMS. Qual é o deslocamento químico, em ppm?`,
        value: ppm,
        explanation: `δ = Δν(Hz)/frequência(MHz) = ${delta}/${f} = ${decimal(ppm)} ppm.`,
      },
      {
        type: 'mc',
        statement: 'Qual composto mostra um sinal de 1H típico na região de 9–10 ppm?',
        correct: 'acetaldeído (CH3CHO), pelo próton do aldeído',
        wrong: [
          'metano (CH4)',
          'metanol (CH3OH)',
          'clorometano (CH3Cl)',
        ],
        explanation: 'O próton aldeídico, vizinho de carbonilo, é fortemente desblindado e aparece perto de 9–10 ppm. CH4 fica em ~0,2 ppm, CH3Cl em ~3 ppm e o CH3 do acetaldeído em ~2 ppm.',
      },
    ];
  },
  'qui-espectroscopia-e-caracterizacao-rmn-acoplamento': ({ randint }) => {
    const n = randint(1, 3);
    const picos = n + 1;
    return [
      {
        type: 'numeric',
        statement: `Um sinal de RMN é desdobrado por ${n} núcleo(s) equivalente(s) de spin 1/2 no(s) núcleo(s) vizinho(s). Em quantos picos aparece o múltipleto, pela regra n + 1?`,
        value: picos,
        explanation: `Regra n + 1: ${n} vizinhos equivalentes geram ${n} + 1 = ${picos} picos (${picos === 2 ? 'dubleto' : picos === 3 ? 'tripleto' : 'quarteto'}).`,
      },
      {
        type: 'mc',
        statement: 'Por que a constante de acoplamento vicinal 3J depende do ângulo diedro?',
        correct: 'pela relação de Karplus, com valores máximos perto de 0° e 180° e mínimos perto de 90°',
        wrong: [
          'porque J cresce linearmente com o campo magnético aplicado',
          'porque J depende apenas da massa dos núcleos acoplados',
          'porque J é sempre zero quando há três ligações entre os núcleos',
        ],
        explanation: 'A sobreposição dos orbitais da ligação C–H depende da conformação, e a relação de Karplus descreve essa dependência do ângulo diedro. Por isso J dá informação conformacional.',
      },
    ];
  },
  'qui-espectroscopia-e-caracterizacao-rmn-2d': () => [
    {
      type: 'mc',
      statement: 'Qual experimento 2D correlaciona um 1H com o 13C a ele ligado diretamente (uma ligação)?',
      correct: 'HSQC',
      wrong: [
        'COSY',
        'HMBC',
        'NOESY',
      ],
      explanation: 'HSQC (heteronuclear single-quantum coherence) mostra correlações 1H–13C a uma ligação; HMBC alcança 2–3 ligações, COSY correlaciona 1H–1H e NOESY indica proximidade espacial.',
    },
    {
      type: 'tf',
      statement: 'O NOESY fornece correlações por proximidade espacial, e não por acoplamento escalar.',
      answer: true,
      explanation: 'O efeito nuclear Overhauser depende da interação dipolar magnética, que varia com a distância (∝ 1/r⁶), indicando proximidade no espaço mesmo sem acoplamento J.',
    },
  ],
  'qui-espectroscopia-e-caracterizacao-espectrometria-massa': ({ pick }) => {
    const M = pick([180, 342, 500]);
    const mz = M + 1;
    return [
      {
        type: 'numeric',
        statement: `Em ionização por eletronebulização no modo positivo, um composto de massa molecular ${M} g/mol gera principalmente [M+H]+. Qual é o m/z do íon observado?`,
        value: mz,
        explanation: `[M+H]+ tem m/z = M + 1 = ${M} + 1 = ${mz}.`,
      },
      {
        type: 'mc',
        statement: 'Qual fonte de ionização é mais adequada para um polímero termolábil de alta massa molar?',
        correct: 'MALDI',
        wrong: [
          'impacto de elétrons (EI)',
          'ICP-OES',
          'absorção atômica em chama',
        ],
        explanation: 'MALDI usa matriz que absorve o laser e dessorve o polímero intacto, gerando íons pouco fragmentados. EI é energético e destrutivo, e as técnicas atômicas não ionizam moléculas orgânicas intactas.',
      },
    ];
  },
  'qui-espectroscopia-e-caracterizacao-massas-tandem': ({ pick }) => {
    const precursor = pick([181, 343]);
    const perda = pick([18, 44]);
    const produto = precursor - perda;
    return [
      {
        type: 'numeric',
        statement: `Em um experimento MS/MS, o íon precursor m/z = ${precursor} perde uma massa neutra de ${perda} u. Qual é o m/z do íon produto?`,
        value: produto,
        explanation: `m/z do produto = precursor − massa neutra = ${precursor} − ${perda} = ${produto}.`,
      },
      {
        type: 'mc',
        statement: 'O que são as transições MRM usadas em quantificação por MS/MS?',
        correct: 'pares precursor → produto monitorados em janelas estreitas de m/z',
        wrong: [
          'números de onda de absorção no infravermelho',
          'deslocamentos químicos de RMN bidimensional',
          'ângulos de difração de raios X do cristal',
        ],
        explanation: 'Na monitorização de reações múltiplas, escolhe-se um precursor, fragmenta-se e monitora-se um produto característico, ganhando seletividade e sensibilidade na quantificação.',
      },
    ];
  },
  'qui-espectroscopia-e-caracterizacao-drx': ({ pick, decimal }) => {
    const lambda = 154.06;
    const theta = pick([10, 15, 20]);
    const d = Math.round((lambda / (2 * Math.sin((theta * Math.PI) / 180))) * 10) / 10;
    const d2 = pick([200, 250]);
    const theta2 = Math.round((Math.asin(lambda / (2 * d2)) * 180 / Math.PI) * 10) / 10;
    return [
      {
        type: 'numeric',
        statement: `Em um difratograma de pó com radiação Cu Kα (λ = ${decimal(lambda)} pm), um pico aparece em θ = ${theta}°. Pela lei de Bragg (n = 1), qual é o espaçamento d, em pm?`,
        value: d,
        explanation: `nλ = 2d senθ → d = λ/(2 senθ) = ${decimal(lambda)}/(2 × sen ${theta}°) = ${decimal(d)} pm.`,
      },
      {
        type: 'numeric',
        statement: `Para a mesma radiação Cu Kα (λ = ${decimal(lambda)} pm), um cristal com planos espaçados de ${d2} pm difrata em primeira ordem. Qual é o ângulo θ, em graus?`,
        value: theta2,
        explanation: `sen θ = nλ/(2d) = ${decimal(lambda)}/(2 × ${d2}) = ${decimal(lambda / (2 * d2))} → θ = arcsen(${decimal(lambda / (2 * d2))}) = ${decimal(theta2)}°.`,
      },
      {
        type: 'mc',
        statement: 'O que representam os índices de Miller (hkl) de um pico de difração?',
        correct: 'uma família de planos paralelos do cristal que difrata em um dado 2θ',
        wrong: [
          'o número de átomos da célula unitária',
          'a cor do cristal sob incidência de raios X',
          'a massa molar da amostra analisada',
        ],
        explanation: 'Cada reflexão (hkl) corresponde aos planos cristalinos com espaçamento d_hkl; a posição do pico em 2θ é dada por Bragg e a intensidade depende dos átomos na célula.',
      },
    ];
  },
  'qui-espectroscopia-e-caracterizacao-espectroscopias-eletrons': ({ pick, decimal }) => {
    const hv = 1486.6;
    const phi = pick([0, 4]);
    const Eb = pick([284, 400, 532]);
    const Ecin = Math.round((hv - phi - Eb) * 10) / 10;
    return [
      {
        type: 'numeric',
        statement: `Em um experimento de XPS com radiação Al Kα (hν = ${decimal(hv)} eV), um elétron foi detectado com energia cinética de ${decimal(Ecin)} eV. Considerando função trabalho do analisador φ = ${decimal(phi)} eV, qual é a energia de ligação, em eV?`,
        value: Eb,
        explanation: `E_b = hν − E_cin − φ = ${decimal(hv)} − ${decimal(Ecin)} − ${decimal(phi)} = ${decimal(Eb)} eV.`,
      },
      {
        type: 'mc',
        statement: 'Por que o XPS analisa apenas a superfície (cerca de 10 nm)?',
        correct: 'os elétrons têm livre caminho médio curto no sólido e só os que escapam sem perder energia são detectados',
        wrong: [
          'os raios X penetram apenas 10 nm em qualquer material',
          'a amostra precisa ser transparente à luz visível',
          'os elétrons internos só existem na superfície do material',
        ],
        explanation: 'Fótons de raios X penetram profundamente, mas elétrons de baixa energia cinética são atenuados rapidamente; a profundidade de escape típica é de poucos nanômetros.',
      },
    ];
  },
  'qui-espectroscopia-e-caracterizacao-aas-icp': () => [
    {
      type: 'mc',
      statement: 'Por que a absorção atômica usa lâmpada de cátodo oco feita do próprio elemento analisado?',
      correct: 'para emitir linhas estreitas ressonantes do analito e aumentar a seletividade',
      wrong: [
        'para fornecer o plasma de atomização da amostra',
        'para carregar a amostra líquida até a chama',
        'para converter o analito em íons positivos',
      ],
      explanation: 'A linha de emissão do elemento no cátodo coincide com a linha de absorção atômica na chama, garantindo alta especificidade e sensibilidade.',
    },
    {
      type: 'tf',
      statement: 'No ICP-OES mede-se a emissão de átomos e íons excitados no plasma, enquanto no ICP-MS separa-se os íons por m/z.',
      answer: true,
      explanation: 'Ambos usam plasma de argônio para atomizar/ionizar; o OES detecta a luz emitida na desexcitação e o MS filtra os íons pela razão massa/carga, podendo também quantificar isótopos.',
    },
  ],
  'qui-espectroscopia-e-caracterizacao-determinacao-integrada': ({ pick }) => {
    const C = pick([8, 10]);
    const H = 2 * C - 7;
    const N = 1;
    const massa = 12 * C + H + 14 * N;
    return [
      {
        type: 'numeric',
        statement: `Qual é a massa nominal do íon molecular de um composto de fórmula C${C}H${H}N? (Considere 12C, 1H e 14N.)`,
        value: massa,
        explanation: `m/z = 12 × ${C} + 1 × ${H} + 14 × ${N} = ${12 * C} + ${H} + ${14 * N} = ${massa}.`,
      },
      {
        type: 'mc',
        statement: 'Qual conjunto de dados permite propor uma estrutura com mais segurança?',
        correct: 'massa de alta resolução (fórmula), grau de insaturação, IV (grupos) e RMN 1D/2D (conectividade e proximidade)',
        wrong: [
          'apenas o pico base do espectro de massas',
          'apenas a cor da solução em UV-Vis',
          'apenas o número de sinais no RMN de 1H',
        ],
        explanation: 'Cada técnica cobre uma parte: a massa dá a fórmula, o GI restringe anéis/duplas, o IV indica grupos funcionais e o RMN mostra conectividade e proximidade espacial. A estrutura deve explicar todos os dados.',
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
