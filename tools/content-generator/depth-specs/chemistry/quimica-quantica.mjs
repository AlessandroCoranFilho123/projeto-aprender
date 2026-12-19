// Química quântica (orderIndex 28).
const S = (id, name, description, order, prerequisites, concepts, extra = {}) => ({
  id, name, description, order, prerequisites, concepts, ...extra,
});

const P = 'qui-quimica-quantica';

const spec = {
  discipline: 'chemistry',
  subject: 'quimica-quantica',
  orderIndex: 28,
  title: 'Química quântica — fundamentos, orbitais e métodos computacionais',
  description: 'Trilha completa de química quântica: hipóteses da mecânica quântica, equação de Schrödinger, modelos solucionáveis, átomo de hidrogênio, métodos Hartree-Fock, pós-HF, DFT e espectroscopia.',
  context: 'Este tema parte das origens da teoria quântica e chega aos métodos computacionais que hoje descrevem estrutura e espectroscopia de moléculas.',
  resources: [
    { title: 'Wikipédia — Mecânica quântica', url: 'https://pt.wikipedia.org/wiki/Mec%C3%A2nica_qu%C3%A2ntica', kind: 'article' },
  ],
  skills: [
    S(`${P}-origens`, 'Origens da teoria quântica',
      'Situar quantização, corpo negro, fotoelétrico e modelo de Bohr.',
      201, [], [
        ['Quantização de Planck', 'energia trocada em múltiplos de hν', 'energia contínua emitida por osciladores clássicos'],
        ['Efeito fotoelétrico', 'elétrons ejetados quando fótons têm energia acima da função trabalho', 'ejeção que depende só da intensidade, não da frequência'],
        ['Radiação de corpo negro', 'espectro explicado pela distribuição de Planck, sem a catástrofe ultravioleta', 'espectro explicado pela equipartição clássica em todas as frequências'],
        ['Modelo de Bohr', 'órbitas quantizadas com momento angular múltiplo de ħ e níveis discretos', 'elétron com energia contínua e raio arbitrário'],
      ]),
    S(`${P}-dualidade`, 'Dualidade onda-partícula',
      'Aplicar de Broglie, Born e o princípio da incerteza.',
      211, [`${P}-origens`], [
        ['Hipótese de de Broglie', 'λ = h/p para toda partícula', 'onda apenas para a luz, sem relação com a matéria'],
        ['Princípio da incerteza', 'Δx Δp ≥ ħ/2 limita o conhecimento simultâneo de posição e momento', 'incerteza causada apenas por limitação dos instrumentos'],
        ['Função de onda', 'amplitude complexa cujo módulo ao quadrado dá a densidade de probabilidade', 'trajetória clássica exata da partícula'],
        ['Difração de elétrons', 'evidência experimental do comportamento ondulatório da matéria', 'fenômeno que comprova que elétrons são partículas clássicas'],
      ], {
        formulas: ['$\\lambda = \\frac{h}{p}$', '$\\Delta x \\, \\Delta p \\geq \\frac{\\hbar}{2}$'],
        apps: ({ pick }) => {
          const lambda = pick([124, 248, 310, 620]);
          const E = Math.round(1240 / lambda);
          return [{
            type: 'numeric',
            statement: `Um fóton tem comprimento de onda ${lambda} nm. Qual é a sua energia, em eV? Use hc = 1240 eV·nm.`,
            value: E,
            explanation: `E = hc/λ = 1240/${lambda} = ${E} eV.`,
          }];
        },
      }),
    S(`${P}-schrodinger`, 'Equação de Schrödinger',
      'Interpretar autofunções, operadores e a interpretação de Born.',
      301, [`${P}-dualidade`], [
        ['Equação de Schrödinger independente do tempo', 'equação de autovalor Hψ = Eψ que determina estados estacionários', 'equação que fornece posição e velocidade simultâneas da partícula'],
        ['Operador hamiltoniano', 'soma dos operadores de energia cinética e potencial', 'matriz de todas as posições possíveis da partícula'],
        ['Autofunção e autovalor', 'função que, sob o operador, retorna ela mesma multiplicada pela energia', 'função arbitrária que nunca é alterada pelo operador'],
        ['Interpretação de Born', '|ψ|² é a densidade de probabilidade de encontrar a partícula', 'ψ é a energia da partícula dividida por h'],
      ], {
        formulas: ['$\\hat{H}\\psi = E\\psi$', '$\\int |\\psi|^2 d\\tau = 1$'],
      }),
    S(`${P}-particula-caixa`, 'Partícula na caixa',
      'Resolver o modelo unidimensional e identificar ponto zero e nós.',
      311, [`${P}-schrodinger`], [
        ['Níveis de energia', 'E_n = n²h²/(8mL²), crescendo com n', 'energia contínua porque a partícula é livre'],
        ['Energia de ponto zero na caixa', 'a menor energia, n = 1, é maior que zero', 'a menor energia é zero, com a partícula em repouso'],
        ['Nós da função de onda', 'o número de nós internos é n - 1', 'o número de nós internos é n²'],
        ['Efeito do tamanho da caixa', 'quanto maior L, mais próximos os níveis', 'os níveis se afastam quando L aumenta'],
      ], {
        formulas: ['$E_n = \\frac{n^2 h^2}{8 m L^2}$'],
        apps: ({ randint }) => {
          const n1 = randint(1, 2);
          const n2 = n1 + randint(1, 2);
          const delta = n2 * n2 - n1 * n1;
          return [{
            type: 'numeric',
            statement: `Para uma partícula em uma caixa unidimensional, qual é ΔE = E${n2} - E${n1} em unidades de h²/(8mL²)?`,
            value: delta,
            explanation: `E_n = n²h²/(8mL²), logo ΔE = (${n2}² - ${n1}²) = ${delta} unidades.`,
          }];
        },
      }),
    S(`${P}-oscilador`, 'Oscilador harmônico',
      'Descrever níveis equidistantes e regras de seleção do oscilador.',
      321, [`${P}-particula-caixa`], [
        ['Níveis do oscilador harmônico', 'E_v = (v + 1/2)hν, equidistantes', 'níveis quadráticos como no átomo de hidrogênio'],
        ['Ponto zero vibracional do oscilador', 'hν/2 residual no estado fundamental', 'energia nula no estado fundamental'],
        ['Forma gaussiana', 'a função do estado fundamental decai gaussianamente longe do centro', 'a função do estado fundamental é constante em todo o espaço'],
        ['Regra de seleção', 'Δv = ±1 para transições dipolares no oscilador harmônico', 'qualquer Δv é permitido no oscilador harmônico'],
      ], {
        formulas: ['$E_v = \\left(v + \\frac{1}{2}\\right)h\\nu$'],
        apps: ({ randint }) => {
          const v = randint(0, 4);
          const value = v + 0.5;
          return [{
            type: 'numeric',
            statement: `Qual é a energia do nível v = ${v} do oscilador harmônico, em unidades de hν?`,
            value,
            explanation: `E = (v + 1/2)hν = (${v} + 1/2)hν = ${String(value).replace('.', ',')} hν.`,
          }];
        },
      }),
    S(`${P}-atomo-hidrogenio`, 'Átomo de hidrogênio',
      'Relacionar números quânticos, energias e orbitais do hidrogênio.',
      331, [`${P}-oscilador`], [
        ['Número quântico principal n', 'define a energia -13,6/n² eV no hidrogênio', 'define a orientação do orbital no espaço'],
        ['Número quântico l', 'define o módulo do momento angular e o tipo de orbital', 'define a energia mesmo em átomos multieletrônicos'],
        ['Número quântico m', 'projeção do momento angular no eixo z', 'número de elétrons no orbital'],
        ['Densidade de probabilidade radial', 'probabilidade de encontrar o elétron em uma casca radial', 'trajetória circular determinística do elétron'],
      ], {
        formulas: ['$E_n = -\\frac{13,6}{n^2}\\,eV$'],
        apps: ({ pick }) => {
          const n = pick([1, 2]);
          const E = Math.round((-13.6 / (n * n)) * 1000) / 1000;
          return [{
            type: 'numeric',
            statement: `Qual é a energia do nível n = ${n} do átomo de hidrogênio, em eV?`,
            value: E,
            explanation: `E_n = -13,6/n² = -13,6/${n}² = ${String(E).replace('.', ',')} eV.`,
          }];
        },
      }),
    S(`${P}-momento-angular-spin`, 'Momento angular e spin',
      'Descrever quantização de L, S e o princípio de exclusão.',
      341, [`${P}-atomo-hidrogenio`], [
        ['Momento angular orbital quantizado', 'quantizado com |L| = sqrt(l(l+1)) ħ', 'igual a l ħ sem o fator de raiz'],
        ['Spin do elétron', 'momento angular intrínseco s = 1/2 com projeções ±ħ/2', 'rotação clássica de uma esfera eletrônica com velocidade definida'],
        ['Princípio de exclusão', 'dois elétrons não podem ter todos os números quânticos iguais', 'dois elétrons nunca podem ocupar o mesmo orbital'],
        ['Multiplicidade de spin', '2S + 1 estados possíveis de spin total', 'número total de elétrons da configuração'],
      ]),
    S(`${P}-variacional`, 'Métodos variacionais',
      'Aplicar o princípio variacional e bases de expansão.',
      351, [`${P}-momento-angular-spin`], [
        ['Princípio variacional', 'a energia de qualquer função de teste é maior ou igual à do estado fundamental', 'a energia de teste é sempre menor que a exata'],
        ['Função de teste', 'função normalizada parametrizada usada na minimização', 'solução exata do hamiltoniano, sem parâmetros'],
        ['Método de Rayleigh-Ritz', 'minimização da energia em relação aos parâmetros variacionais', 'maximização da energia para obter o estado fundamental'],
        ['Combinação linear de orbitais atômicos', 'expansão da função molecular em uma base atômica', 'uso obrigatório de uma única função atômica'],
      ]),
    S(`${P}-hartree-fock`, 'Método de Hartree-Fock',
      'Entender a aproximação orbital, o campo autoconsistente e a correlação.',
      361, [`${P}-variacional`], [
        ['Aproximação de Born-Oppenheimer', 'separa movimento nuclear e eletrônico porque os núcleos são muito mais pesados', 'aproximação que trata núcleos e elétrons com a mesma massa'],
        ['Determinante de Slater', 'antissimetriza a função de onda respeitando o princípio de exclusão', 'produto simples de orbitais que já obedece à antissimetria'],
        ['Campo autoconsistente', 'cada elétron sente o campo médio dos demais até convergir', 'campo instantâneo individual de cada elétron, sem média'],
        ['Energia de correlação', 'diferença entre a energia exata e a de Hartree-Fock', 'energia de repulsão nuclear total'],
      ], {
        formulas: ['$E_{corr} = E_{exata} - E_{HF}$'],
      }),
    S(`${P}-pos-hartree-fock`, 'Métodos pós-Hartree-Fock',
      'Recuperar correlação eletrônica com CI, MP2 e coupled cluster.',
      371, [`${P}-hartree-fock`], [
        ['Interação de configurações', 'expansão da função em determinantes excitados para recuperar correlação', 'uso de uma única configuração que já inclui toda a correlação'],
        ['MP2', 'correção perturbativa de segunda ordem', 'método variacional exato em segunda ordem'],
        ['Coupled cluster', 'exponencial de excitações que garante consistência de tamanho', 'produto linear apenas de excitações simples'],
        ['Tamanho-consistência', 'a energia de dois fragmentos separados é a soma das energias isoladas', 'energia que depende do número de moléculas no cálculo'],
      ]),
    S(`${P}-dft`, 'Teoria do funcional de densidade',
      'Interpretar Hohenberg-Kohn, funcionais de troca-correlação e aproximações.',
      381, [`${P}-pos-hartree-fock`], [
        ['Funcional de densidade', 'energia expressa em termos da densidade eletrônica', 'função de onda de 3N coordenadas usada como variável básica'],
        ['Teoremas de Hohenberg-Kohn', 'a densidade do estado fundamental determina o potencial e a energia', 'a energia determina a densidade de qualquer estado excitado obrigatoriamente'],
        ['Funcional de troca e correlação', 'parte desconhecida exata, aproximada em LDA, GGA e híbridos', 'termo que já é calculado exatamente na prática'],
        ['LDA', 'aproxima a energia usando a densidade local como em um gás uniforme', 'aproximação que depende do gradiente da densidade'],
      ], {
        formulas: ['$E[\\rho] = T[\\rho] + V_{ne}[\\rho] + J[\\rho] + E_{xc}[\\rho]$'],
      }),
    S(`${P}-ligacao-quantica`, 'Ligação química quântica',
      'Construir orbitais ligantes e antiligantes e ordem de ligação.',
      391, [`${P}-dft`], [
        ['Orbital molecular ligante', 'combinação em fase que concentra densidade entre os núcleos', 'combinação antiligante que estabiliza a molécula'],
        ['Orbital antiligante com nó internuclear', 'combinação fora de fase com nó entre os núcleos e energia maior', 'orbital que sempre reduz a energia do sistema'],
        ['Ordem de ligação', 'metade da diferença entre elétrons ligantes e antiligantes', 'número total de elétrons ligantes'],
        ['Molécula de H2', 'dois elétrons no orbital sigma ligante geram uma ligação', 'dois elétrons no antiligante geram ligação estável'],
      ]),
    S(`${P}-orbitais-moleculares`, 'Orbitais moleculares e diagramas',
      'Montar diagramas e explicar propriedades como o paramagnetismo do O2.',
      401, [`${P}-ligacao-quantica`], [
        ['Teoria dos orbitais moleculares', 'os elétrons ocupam orbitais delocalizados por toda a molécula', 'elétrons confinados em ligações localizadas, sem delocalização'],
        ['Diagrama de orbitais', 'ordenação por energia dos orbitais ligantes e antiligantes', 'esquema que mostra apenas a massa dos átomos'],
        ['Orbital não ligante', 'energia igual à do orbital atômico de origem, sem caráter ligante', 'orbital que sempre estabiliza a molécula'],
        ['Paramagnetismo do O2', 'dois elétrons desemparelhados em orbitais pi* explicam o magnetismo', 'molécula diamagnética prevista pela teoria de ligação de valência'],
      ]),
    S(`${P}-espectroscopia-quantica`, 'Espectroscopia quântica',
      'Relacionar transições, dipolos e espectros vibracionais e rotacionais.',
      411, [`${P}-orbitais-moleculares`], [
        ['Regra de seleção dipolar', 'transição permitida quando o momento de transição é não nulo', 'toda transição entre estados é permitida só por existir'],
        ['Espectroscopia de micro-ondas', 'transições rotacionais em moléculas polares', 'transições vibracionais em moléculas apolares'],
        ['Espectroscopia de infravermelho', 'transições vibracionais que alteram o dipolo', 'transições em que o dipolo permanece constante'],
        ['Efeito Raman', 'transições com mudança de polarizabilidade', 'transições que exigem dipolo permanente constante em todo o processo'],
      ]),
    S(`${P}-computacional`, 'Química computacional na prática',
      'Interpretar otimizações, frequências, bases e termoquímica calculada.',
      421, [`${P}-espectroscopia-quantica`], [
        ['Geometria de equilíbrio', 'estrutura de energia mínima na superfície de potencial', 'último ponto calculado, sem otimização'],
        ['Frequência vibracional', 'autovalores da matriz hessiana, em que frequências imaginárias indicam estado de transição', 'energia total da molécula sem relação com a curvatura'],
        ['Base balanceada', 'conjunto de funções adequado ao método e ao sistema estudado', 'base menor é sempre melhor porque reduz o custo'],
        ['Termoquímica computacional', 'energias corrigidas por ponto zero e térmicas para obter ΔH e ΔG', 'energia eletrônica bruta é igual à energia livre de Gibbs'],
      ]),
    S(`${P}-relativisticos`, 'Efeitos relativísticos',
      'Explicar contração, spin-órbita e o par inerte em elementos pesados.',
      431, [`${P}-computacional`], [
        ['Contração relativística', 'orbitais s e p penetrantes se contraem quando a velocidade dos elétrons se aproxima de c', 'expansão de todos os orbitais pelo aumento da massa relativística'],
        ['Acoplamento spin-órbita', 'interação entre momento angular orbital e spin que separa níveis', 'interação entre spin nuclear e carga elétrica total'],
        ['Efeito do par inerte', 'estabilização dos elétrons 6s que reduz a tendência de oxidação de Tl, Pb e Bi', 'aumento da reatividade porque os orbitais 6s sobem de energia'],
        ['Funcionais relativísticos', 'pseudopotenciais ou bases que incorporam correções relativísticas', 'métodos que ignoram a velocidade da luz por serem quânticos'],
      ]),
  ],
};

// Aplicações autorais adicionais por skill (as declaradas acima são preservadas).
const EXTRA_APPS = {
  'qui-quimica-quantica-origens': ({ pick, decimal }) => {
    const lambda = pick([400, 500, 620]);
    const W = pick([1.5, 2]);
    const E = Math.round(((1240 / lambda) - W) * 1000) / 1000;
    const Ek = E > 0 ? E : 0.1;
    return [
      {
        type: 'numeric',
        statement: `Luz de ${lambda} nm incide sobre um metal com função trabalho de ${decimal(W)} eV. Qual é a energia cinética máxima dos fotoelétrons, em eV? (Use hc = 1240 eV·nm.)`,
        value: Ek,
        explanation: `E_fóton = hc/λ = 1240/${lambda} = ${decimal(1240 / lambda)} eV; E_cin,máx = E_fóton − W = ${decimal(1240 / lambda)} − ${decimal(W)} = ${decimal(Ek)} eV.`,
      },
      {
        type: 'mc',
        statement: 'No modelo de Bohr, o que ocorre quando o elétron do hidrogênio passa de n = 2 para n = 1?',
        correct: 'emite um fóton de energia igual à diferença entre os níveis',
        wrong: [
          'absorve um fóton de energia igual à diferença entre os níveis',
          'permanece no mesmo nível, apenas mudando de orbital',
          'emite um elétron e ioniza o átomo',
        ],
        explanation: 'A energia do átomo é quantizada; na descida para um nível mais baixo a diferença é emitida como fóton de energia hν = E2 − E1, origem das linhas espectrais.',
      },
    ];
  },
  'qui-quimica-quantica-dualidade': ({ pick, decimal }) => {
    const p = pick([1e-24, 2e-24, 4e-24]);
    const lambdaPm = Math.round(((6.626e-34 / p) * 1e12) * 1000) / 1000;
    return [
      {
        type: 'numeric',
        statement: `Uma partícula tem momento p = ${decimal(p * 1e24)} × 10^−24 kg·m/s. Qual é o comprimento de onda de de Broglie, em pm? (h = 6,626 × 10^−34 J·s)`,
        value: lambdaPm,
        explanation: `λ = h/p = 6,626 × 10^−34 / (${decimal(p * 1e24)} × 10^−24) = ${decimal(lambdaPm)} × 10^−12 m = ${decimal(lambdaPm)} pm.`,
      },
      {
        type: 'mc',
        statement: 'O que o princípio da incerteza implica para um elétron confinado em uma região muito pequena?',
        correct: 'a incerteza mínima do momento (e da energia cinética) aumenta',
        wrong: [
          'sua massa diminui porque está localizado',
          'sua carga elétrica deixa de ser definida',
          'seu momento passa a ser exatamente conhecido',
        ],
        explanation: 'Δx Δp ≥ ħ/2: quanto menor Δx, maior o mínimo de Δp. É a razão da energia de ponto zero na caixa, que cresce quando L diminui.',
      },
    ];
  },
  'qui-quimica-quantica-schrodinger': ({ pick, decimal }) => {
    const L = pick([4, 9, 16]);
    const c = Math.round((1 / Math.sqrt(L)) * 1000) / 1000;
    return [
      {
        type: 'numeric',
        statement: `Uma função de onda constante, ψ = c, vale em uma caixa unidimensional de comprimento L = ${L} (unidades arbitrárias) e é zero fora dela. Qual é o valor de c para que ψ esteja normalizada?`,
        value: c,
        explanation: `Normalização: ∫0^L c² dx = c² L = 1 → c = 1/√L = 1/√${L} = ${decimal(c)}.`,
      },
      {
        type: 'mc',
        statement: 'O que significa um autovalor do hamiltoniano?',
        correct: 'uma energia possível do estado estacionário correspondente',
        wrong: [
          'a posição mais provável da partícula',
          'o número de elétrons do sistema',
          'a fase complexa da função de onda',
        ],
        explanation: 'Hψ = Eψ: autofunções de H são estados estacionários e os autovalores são as energias permitidas. Posição e fase não são autovalores do hamiltoniano.',
      },
      {
        type: 'tf',
        statement: 'Para representar um estado ligado físico, a função de onda deve ser normalizável e contínua.',
        answer: true,
        explanation: 'A interpretação de Born exige ∫|ψ|² dτ finito (normalizável) e a continuidade (com derivada contínua onde o potencial é finito) para que a densidade de probabilidade e o fluxo façam sentido.',
      },
    ];
  },
  'qui-quimica-quantica-particula-caixa': ({ randint }) => {
    const n = randint(2, 5);
    const nos = n - 1;
    return [
      {
        type: 'numeric',
        statement: `Na caixa unidimensional, quantos nós internos tem a função de onda do estado n = ${n}?`,
        value: nos,
        explanation: `O número de nós internos é n − 1 = ${n} − 1 = ${nos} (além dos nós nas paredes em x = 0 e x = L).`,
      },
      {
        type: 'mc',
        statement: 'O que acontece com os níveis de energia da partícula na caixa quando o comprimento L diminui?',
        correct: 'eles se afastam, pois E_n é proporcional a 1/L²',
        wrong: [
          'eles se aproximam, pois E_n é proporcional a L²',
          'eles permanecem iguais, pois dependem apenas de n',
          'eles se tornam contínuos',
        ],
        explanation: 'E_n = n²h²/(8mL²): reduzir L aumenta a energia e a separação entre níveis, consequência da incerteza de momento maior no confinamento.',
      },
    ];
  },
  'qui-quimica-quantica-oscilador': ({ randint }) => {
    const v = randint(1, 5);
    return [
      {
        type: 'numeric',
        statement: `Considerando apenas a excitação vibracional do oscilador harmônico, quantos quanta hν são absorvidos na transição v = 0 → v = ${v}?`,
        value: v,
        explanation: `E_v = (v + 1/2)hν, logo E_${v} − E_0 = (${v} + 1/2)hν − (1/2)hν = ${v} hν.`,
      },
      {
        type: 'mc',
        statement: 'Qual transição vibracional é permitida pela regra de seleção dipolar do oscilador harmônico?',
        correct: 'v = 0 → v = 1',
        wrong: [
          'v = 0 → v = 2',
          'v = 1 → v = 3',
          'v = 0 → v = 4',
        ],
        explanation: 'No oscilador harmônico a regra é Δv = ±1, pois o momento de transição dipolar só é não nulo entre níveis vizinhos; sobressons aparecem apenas no potencial anarmônico real.',
      },
    ];
  },
  'qui-quimica-quantica-atomo-hidrogenio': ({ randint }) => {
    const n = randint(3, 4);
    const total = n * n;
    return [
      {
        type: 'numeric',
        statement: `No átomo de hidrogênio, quantos orbitais (pares l, m permitidos) existem no nível n = ${n}, desconsiderando o spin?`,
        value: total,
        explanation: `Para cada l de 0 a ${n - 1} há 2l + 1 orbitais; a soma é n² = ${n}² = ${total}.`,
      },
      {
        type: 'mc',
        statement: 'No átomo de hidrogênio, como se comparam as energias dos orbitais 2s e 2p?',
        correct: 'são iguais, pois a energia depende apenas de n no hidrogênio',
        wrong: [
          '2s é mais estável porque penetra mais o núcleo',
          '2p é mais estável porque tem momento angular menor',
          '2s é mais energético porque tem um nó radial',
        ],
        explanation: 'No hidrogênio (um elétron), a energia vale −13,6/n² eV e é degenerada em l. Em átomos multieletrônicos a blindagem e a penetração separam 2s e 2p.',
      },
    ];
  },
  'qui-quimica-quantica-momento-angular-spin': ({ pick, decimal }) => {
    const l = pick([1, 2, 3]);
    const L = Math.round(Math.sqrt(l * (l + 1)) * 1000) / 1000;
    return [
      {
        type: 'numeric',
        statement: `Para um elétron com número quântico l = ${l}, qual é o módulo do momento angular orbital |L|, em unidades de ħ?`,
        value: L,
        explanation: `|L| = √(l(l+1)) ħ = √(${l} × ${l + 1}) ħ = √${l * (l + 1)} ħ = ${decimal(L)} ħ.`,
      },
      {
        type: 'tf',
        statement: 'Dois elétrons com spins opostos podem ocupar o mesmo orbital.',
        answer: true,
        explanation: 'O princípio de exclusão proíbe conjuntos idênticos de números quânticos; com spins ±1/2 diferentes, os quatro números quânticos diferem e o par é permitido.',
      },
    ];
  },
  'qui-quimica-quantica-variacional': ({ pick, decimal }) => {
    const c1 = pick([0.6, 0.8, 0.28]);
    const c2 = Math.round(Math.sqrt(1 - c1 * c1) * 1000) / 1000;
    return [
      {
        type: 'numeric',
        statement: `Uma função de teste normalizada é ψ = c1 φ1 + c2 φ2, com φ1 e φ2 ortonormais e c2 positivo. Para c1 = ${decimal(c1)}, qual é c2?`,
        value: c2,
        explanation: `Normalização: c1² + c2² = 1 → c2 = √(1 − ${decimal(c1)}²) = √${decimal(1 - c1 * c1)} = ${decimal(c2)}.`,
      },
      {
        type: 'mc',
        statement: 'O que o princípio variacional garante sobre a energia calculada com uma função de teste?',
        correct: 'ela nunca é menor que a energia exata do estado fundamental',
        wrong: [
          'ela é sempre menor que a exata, aproximando por baixo',
          'ela é exata se a função de teste for normalizada',
          'ela depende apenas do número de parâmetros, não da função',
        ],
        explanation: 'O quociente de Rayleigh é um limite superior para E0; minimizar os parâmetros aproxima a energia exata por cima, nunca por baixo.',
      },
    ];
  },
  'qui-quimica-quantica-hartree-fock': ({ pick, decimal }) => {
    const EH = pick([-76, -77.5]);
    const gap = pick([0.2, 0.4, 0.5]);
    const Eex = Math.round((EH - gap) * 1000) / 1000;
    const Ec = Math.round((Eex - EH) * 1000) / 1000;
    return [
      {
        type: 'numeric',
        statement: `Para uma molécula, E_HF = ${decimal(EH)} u.a. e a energia não relativística exata é ${decimal(Eex)} u.a. Qual é a energia de correlação, em u.a.?`,
        value: Ec,
        explanation: `E_corr = E_exata − E_HF = ${decimal(Eex)} − (${decimal(EH)}) = ${decimal(Ec)} u.a. (valor negativo, como esperado).`,
      },
      {
        type: 'mc',
        statement: 'O que a aproximação de Born-Oppenheimer permite ao resolver a estrutura eletrônica?',
        correct: 'tratar os núcleos como fixos e resolver apenas o movimento dos elétrons',
        wrong: [
          'ignorar a repulsão elétron-elétron no hamiltoniano',
          'tratar núcleos e elétrons com a mesma massa efetiva',
          'eliminar a necessidade de funções de onda antissimétricas',
        ],
        explanation: 'Como os núcleos são muito mais pesados, seus movimentos são separados: fixa-se a geometria nuclear e resolve-se o problema eletrônico para cada configuração.',
      },
      {
        type: 'tf',
        statement: 'O determinante de Slater garante antissimetria da função de onda e obedece ao princípio de exclusão.',
        answer: true,
        explanation: 'Trocar dois elétrons troca duas linhas do determinante, mudando o sinal; se dois elétrons tivessem os mesmos números quânticos, duas linhas seriam iguais e o determinante se anularia.',
      },
    ];
  },
  'qui-quimica-quantica-pos-hartree-fock': ({ pick, decimal }) => {
    const d = pick([0.2, 0.274, 0.35]);
    const Ec = -d;
    return [
      {
        type: 'numeric',
        statement: `Em um cálculo, E_HF = -76,026 u.a. e a energia MP2 é -76,026 − ${decimal(d)} u.a. Qual é a energia de correlação recuperada pela MP2, em u.a.?`,
        value: Ec,
        explanation: `E_corr(MP2) = E(MP2) − E(HF) = (−76,026 − ${decimal(d)}) − (−76,026) = ${decimal(Ec)} u.a.`,
      },
      {
        type: 'mc',
        statement: 'O que a notação CCSD(T) indica?',
        correct: 'coupled cluster com excitações simples e duplas mais uma correção perturbativa de triplas',
        wrong: [
          'interação de configurações com simples e duplas apenas',
          'método de campo autoconsistente com três bases diferentes',
          'densidade funcional com correção de dispersão empírica',
        ],
        explanation: 'CCSD = coupled cluster singles and doubles; (T) = correção perturbativa para triplas conectadas, que torna o método custoso, porém muito preciso para energia de ponto único.',
      },
    ];
  },
  'qui-quimica-quantica-dft': ({ pick, decimal }) => {
    const J = pick([30, 35]);
    const Etot = -100;
    const T = 40;
    const Vne = -160;
    const Exc = Math.round((Etot - (T + Vne + J)) * 1000) / 1000;
    return [
      {
        type: 'numeric',
        statement: `Em um cálculo DFT, a energia total é ${decimal(Etot)} u.a., a energia cinética é ${decimal(T)} u.a., a atração núcleo-elétron é ${decimal(Vne)} u.a. e a repulsão coulômbica é ${decimal(J)} u.a. Qual é a energia de troca e correlação E_xc, em u.a.?`,
        value: Exc,
        explanation: `E = T + V_ne + J + E_xc → E_xc = ${decimal(Etot)} − (${decimal(T)} + (${decimal(Vne)}) + ${decimal(J)}) = ${decimal(Exc)} u.a.`,
      },
      {
        type: 'mc',
        statement: 'O que a aproximação LDA utiliza para estimar a energia de troca e correlação?',
        correct: 'a densidade local, como se o sistema fosse um gás uniforme de elétrons com a densidade de cada ponto',
        wrong: [
          'o gradiente da densidade em cada ponto',
          'a função de onda de 3N coordenadas obtida de Hartree-Fock',
          'uma combinação de funcionais de troca exatos de Kohn-Sham',
        ],
        explanation: 'Na LDA, E_xc = ∫ ρ(r) ε_xc(ρ) dr, com ε_xc do gás uniforme. A GGA acrescenta o gradiente, e os híbridos misturam troca exata de Hartree-Fock.',
      },
      {
        type: 'tf',
        statement: 'Os teoremas de Hohenberg-Kohn garantem que a densidade do estado fundamental determina a energia de forma exata em princípio.',
        answer: true,
        explanation: 'A densidade determina o potencial externo (a menos de constante) e, portanto, o hamiltoniano e a energia. Na prática, porém, E_xc precisa ser aproximado.',
      },
    ];
  },
  'qui-quimica-quantica-ligacao-quantica': ({ pick, decimal }) => {
    const [mol, b, a] = pick([['H2', 2, 0], ['He2', 2, 2], ['He2+', 2, 1], ['H2−', 2, 1]]);
    const ordem = (b - a) / 2;
    return [
      {
        type: 'numeric',
        statement: `Para a molécula de ${mol}, com ${b} elétrons em orbitais ligantes e ${a} em antiligantes, qual é a ordem de ligação?`,
        value: ordem,
        explanation: `Ordem de ligação = (ligantes − antiligantes)/2 = (${b} − ${a})/2 = ${decimal(ordem)}.`,
      },
      {
        type: 'mc',
        statement: 'Por que H2 é uma molécula estável e He2 não é, na teoria de orbitais moleculares?',
        correct: 'no He2, os dois elétrons antiligantes anulam os dois ligantes, resultando em ordem de ligação zero',
        wrong: [
          'no He2, os elétrons ocupam apenas orbitais ligantes, mas o núcleo é repelido',
          'no H2, os elétrons ocupam o orbital antiligante, que é mais estável',
          'no He2, a energia de repulsão nuclear é maior que a atração dos elétrons ligantes em qualquer distância',
        ],
        explanation: 'H2: ordem (2−0)/2 = 1, ligação estável. He2: ordem (2−2)/2 = 0, sem ganho líquido de ligação, e a repulsão domina.',
      },
    ];
  },
  'qui-quimica-quantica-orbitais-moleculares': () => [
    {
      type: 'mc',
      statement: 'Segundo o diagrama de orbitais moleculares, quantos elétrons desemparelhados tem a molécula de O2?',
      correct: '2 elétrons, nos orbitais pi*',
      wrong: [
        '0 elétrons, pois todos estão emparelhados',
        '1 elétron, no orbital sigma*',
        '4 elétrons, todos nos orbitais pi*',
      ],
      explanation: 'O2 (12 elétrons de valência) tem dois elétrons nos orbitais π* degenerados, desemparelhados por Hund em estados tripleto, o que explica o paramagnetismo.',
    },
    {
      type: 'tf',
      statement: 'O orbital molecular sigma* possui um plano nodal entre os núcleos.',
      answer: true,
      explanation: 'A combinação antiligante subtrai as funções atômicas, gerando um plano nodal perpendicular ao eixo da ligação onde a densidade eletrônica se anula.',
    },
  ],
  'qui-quimica-quantica-espectroscopia-quantica': ({ pick, decimal }) => {
    const B = pick([1, 2, 3]);
    const J = pick([0, 1]);
    const dE = 2 * B * (J + 1);
    return [
      {
        type: 'numeric',
        statement: `Um rotor rígido tem constante rotacional B = ${decimal(B)} cm−1. Qual é a energia da transição J = ${J} → J = ${J + 1}, em cm−1? (ΔE = 2B(J + 1))`,
        value: dE,
        explanation: `E_J = B J(J + 1) → ΔE = B[(J+1)(J+2) − J(J+1)] = 2B(J + 1) = 2 × ${decimal(B)} × ${J + 1} = ${decimal(dE)} cm−1.`,
      },
      {
        type: 'mc',
        statement: 'Qual técnica de espectroscopia exige uma molécula com dipolo elétrico permanente?',
        correct: 'espectroscopia rotacional de micro-ondas',
        wrong: [
          'espectroscopia Raman rotacional',
          'espectroscopia eletrônica UV-Vis de um complexo',
          'ressonância magnética nuclear de 1H',
        ],
        explanation: 'Transições rotacionais dipolares dependem de variação do dipolo com a rotação, o que requer momento dipolar permanente. A atividade Raman depende de variação de polarizabilidade.',
      },
    ];
  },
  'qui-quimica-quantica-computacional': ({ pick, decimal }) => {
    const E = pick([-500, -400]);
    const ZPE = pick([10, 20]);
    const termica = pick([5, 10]);
    const H = E + ZPE + termica;
    return [
      {
        type: 'numeric',
        statement: `Em um cálculo de estrutura eletrônica, a energia eletrônica é ${decimal(E)} kJ/mol, a ZPE vale ${decimal(ZPE)} kJ/mol e a correção térmica restante vale ${decimal(termica)} kJ/mol. Qual é a entalpia calculada, em kJ/mol?`,
        value: H,
        explanation: `H = E_eletrônica + ZPE + correção térmica = ${decimal(E)} + ${decimal(ZPE)} + ${decimal(termica)} = ${decimal(H)} kJ/mol.`,
      },
      {
        type: 'mc',
        statement: 'O que uma frequência vibracional imaginária indica em uma otimização de geometria?',
        correct: 'que a estrutura está em um ponto de sela (estado de transição), não em um mínimo',
        wrong: [
          'que a geometria é o mínimo global da superfície de energia',
          'que a base utilizada é pequena demais para o sistema',
          'que o cálculo convergiu para uma molécula dissociada',
        ],
        explanation: 'A segunda derivada (hessiana) negativa ao longo de um modo gera frequência imaginária: máximo em uma direção e mínimo nas demais, isto é, estado de transição.',
      },
    ];
  },
  'qui-quimica-quantica-relativisticos': () => [
    {
      type: 'mc',
      statement: 'O que a contração relativística faz com os orbitais s de elementos pesados?',
      correct: 'contrai-os, porque a massa efetiva maior reduz o raio médio do orbital',
      wrong: [
        'expande-os, porque o número atômico aumenta',
        'não os afeta, pois somente orbitais d são relativísticos',
        'divide-os em orbitais moleculares ligantes e antiligantes',
      ],
      explanation: 'Elétrons penetrantes em núcleos pesados atingem velocidades próximas de c; a massa relativística maior diminui o raio de Bohr efetivo, contraindo s (e p) e estabilizando-os.',
    },
    {
      type: 'tf',
      statement: 'O efeito do par inerte estabiliza os elétrons 6s em Tl, Pb e Bi.',
      answer: true,
      explanation: 'A contração relativística dos 6s os torna menos disponíveis para ionização, de modo que Tl, Pb e Bi tendem a perder um elétron menos que o esperado pelo grupo.',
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
