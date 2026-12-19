// Físico-química II — cinética química avançada (orderIndex 27).
const S = (id, name, description, order, prerequisites, concepts, extra = {}) => ({
  id, name, description, order, prerequisites, concepts, ...extra,
});

const P = 'qui-fisico-quimica-cinetica';

const spec = {
  discipline: 'chemistry',
  subject: 'fisico-quimica-cinetica',
  orderIndex: 27,
  title: 'Físico-química II — cinética química, catálise e dinâmica',
  description: 'Trilha completa de cinética avançada: leis de velocidade, mecanismos, teorias de colisão e do estado de transição, catálise e dinâmica molecular.',
  context: 'Este tema conecta dados experimentais de velocidade a mecanismos moleculares, passando por catálise homogênea, heterogênea e enzimática até a dinâmica de reações.',
  resources: [
    { title: 'Wikipédia — Cinética química', url: 'https://pt.wikipedia.org/wiki/Cin%C3%A9tica_qu%C3%ADmica', kind: 'article' },
  ],
  skills: [
    S(`${P}-lei-de-velocidade`, 'Lei de velocidade e ordens',
      'Distinguir lei experimental, ordem, molecularidade e constante de velocidade.',
      201, [], [
        ['Lei de velocidade experimental', 'relação experimental entre a velocidade e as concentrações, v = k[A]^m[B]^n', 'relação deduzida apenas pela estequiometria da reação global'],
        ['Ordem de reação experimental', 'expoente da concentração na lei de velocidade experimental', 'coeficiente estequiométrico da equação balanceada'],
        ['Constante de velocidade', 'fator de proporcionalidade k que depende da temperatura', 'concentração inicial dos reagentes'],
        ['Molecularidade', 'número de espécies que colidem em uma etapa elementar', 'soma dos expoentes da lei de velocidade global medida'],
      ], {
        formulas: ['$v = k[A]^m[B]^n$'],
      }),
    S(`${P}-ordem-meia-vida`, 'Ordem e meia-vida',
      'Identificar ordens pelas dependências temporais e pela meia-vida.',
      211, [`${P}-lei-de-velocidade`], [
        ['Ordem zero', 'a concentração diminui linearmente com o tempo e a meia-vida depende da concentração inicial', 'meia-vida constante, independente da concentração inicial'],
        ['Primeira ordem', 'ln[A] varia linearmente com o tempo e a meia-vida é constante', 'a concentração varia linearmente com o tempo'],
        ['Segunda ordem', '1/[A] varia linearmente com o tempo', 'meia-vida constante, independente da concentração inicial'],
        ['Meia-vida', 'tempo para a concentração cair à metade', 'tempo necessário para a reação terminar completamente'],
      ], {
        apps: ({ randint }) => {
          const n = randint(1, 4);
          const pct = 100 * Math.pow(0.5, n);
          return [{
            type: 'numeric',
            statement: `Após ${n} meias-vidas de uma reação de primeira ordem, qual porcentagem do reagente permanece?`,
            value: pct,
            explanation: `A cada meia-vida resta metade: (1/2)^${n} = ${String(Math.pow(0.5, n)).replace('.', ',')}, ou seja, ${String(pct).replace('.', ',')}%.`,
          }];
        },
      }),
    S(`${P}-metodos-experimentais`, 'Métodos experimentais de cinética',
      'Determinar ordens por métodos diferenciais, integrais e de isolamento.',
      301, [`${P}-ordem-meia-vida`], [
        ['Método diferencial', 'ajuste de ln v contra ln [A] para obter a ordem', 'ajuste de v contra t para obter a ordem diretamente'],
        ['Método integral', 'comparação da curva de concentração com as funções integradas de cada ordem', 'integração numérica da lei sem comparar modelos'],
        ['Método das velocidades iniciais', 'variação sistemática de concentrações para isolar ordens', 'uso de concentrações medidas no equilíbrio final'],
        ['Método do isolamento (excesso)', 'um reagente em grande excesso mantém concentração quase constante', 'todos os reagentes mantidos em excesso ao mesmo tempo'],
      ], {
        apps: ({ randint, pick }) => {
          const m = randint(1, 3);
          const fator = pick([2, 3]);
          const razao = Math.pow(fator, m);
          return [{
            type: 'numeric',
            statement: `Ao multiplicar [A] por ${fator}, a velocidade inicial de uma reação v = k[A]^m aumentou ${razao} vezes. Qual é a ordem m?`,
            value: m,
            explanation: `(${fator})^m = ${razao}, logo m = log(${razao})/log(${fator}) = ${m}.`,
          }];
        },
      }),
    S(`${P}-arrhenius`, 'Equação de Arrhenius',
      'Relacionar constante de velocidade, energia de ativação e temperatura.',
      311, [`${P}-metodos-experimentais`], [
        ['Equação de Arrhenius para k(T)', 'k = A exp(-Ea/RT)', 'k = A + Ea T porque a velocidade cresce linearmente'],
        ['Energia de ativação de Arrhenius', 'barreira mínima para a reação ocorrer', 'energia total liberada pela reação'],
        ['Gráfico de Arrhenius', 'ln k contra 1/T é reta com inclinação -Ea/R', 'ln k contra T é reta com inclinação Ea'],
        ['Fator pré-exponencial', 'frequência efetiva de colisões com orientação adequada', 'energia mínima para a reação acontecer'],
      ], {
        formulas: ['$k = A e^{-E_a/RT}$', '$\\ln\\frac{k_2}{k_1} = -\\frac{E_a}{R}\\left(\\frac{1}{T_2} - \\frac{1}{T_1}\\right)$'],
        apps: ({ pick, decimal }) => {
          const Ea = pick([8.314, 16.628, 41.57, 83.14]);
          const slope = Math.round(-(Ea * 1000) / 8.314);
          return [{
            type: 'numeric',
            statement: `Para uma reação com Ea = ${decimal(Ea)} kJ/mol, qual é a inclinação da reta de ln k contra 1/T, em K?`,
            value: slope,
            explanation: `De ln k = ln A - Ea/(RT), a inclinação é -Ea/R = -${decimal(Ea * 1000)}/8,314 = ${slope} K.`,
          }];
        },
      }),
    S(`${P}-teoria-de-colisoes`, 'Teoria de colisões',
      'Interpretar o fator estérico e a distribuição de energias.',
      321, [`${P}-arrhenius`], [
        ['Teoria de colisões', 'a velocidade é proporcional às colisões com energia suficiente', 'toda colisão gera produto porque as moléculas se tocam'],
        ['Fator estérico', 'probabilidade de orientação favorável no choque', 'energia extra necessária para as moléculas colidirem'],
        ['Frequência de colisões', 'número de encontros por unidade de tempo e volume', 'energia média das moléculas que colidem'],
        ['Distribuição de Maxwell-Boltzmann', 'a fração de moléculas acima de Ea cresce com a temperatura', 'distribuição em que todas as moléculas têm a mesma energia'],
      ]),
    S(`${P}-estado-de-transicao`, 'Teoria do estado de transição',
      'Aplicar a equação de Eyring e a entropia de ativação.',
      331, [`${P}-teoria-de-colisoes`], [
        ['Complexo ativado da TST', 'espécie no topo da superfície de energia potencial, em equilíbrio com os reagentes', 'produto final isolado após a reação'],
        ['Energia de ativação de TST', 'diferença de energia entre o complexo ativado e os reagentes, incluindo energia de ponto zero', 'energia total dos produtos menos a dos reagentes'],
        ['Equação de Eyring', 'k = (kB T/h) exp(-ΔG‡/RT)', 'k = A exp(Ea/RT) com sinal positivo no expoente'],
        ['Entropia de ativação', 'negativa em mecanismos associativos que organizam o estado de transição', 'sempre positiva porque a reação se organiza'],
      ], {
        formulas: ['$k = \\frac{k_B T}{h} e^{-\\Delta G^{\\ddagger}/RT}$'],
      }),
    S(`${P}-mecanismos-etapa-lenta`, 'Mecanismos e etapa determinante',
      'Deduzir leis de velocidade de mecanismos em etapas.',
      341, [`${P}-estado-de-transicao`], [
        ['Etapa determinante do mecanismo', 'etapa mais lenta que controla a velocidade global', 'etapa com maior energia dos produtos'],
        ['Reação elementar', 'evento molecular único cuja lei de velocidade deriva da molecularidade', 'etapa global balanceada que nunca ocorre em um só evento'],
        ['Lei de velocidade do mecanismo', 'obtida substituindo intermediários por pré-equilíbrio ou estado estacionário', 'obtida diretamente pela soma das equações globais'],
        ['Pré-equilíbrio rápido', 'etapa reversível rápida antes da etapa lenta', 'etapa irreversível lenta antes de qualquer equilíbrio'],
      ]),
    S(`${P}-estado-estacionario`, 'Aproximação do estado estacionário',
      'Eliminar intermediários das expressões de velocidade.',
      351, [`${P}-mecanismos-etapa-lenta`], [
        ['Aproximação do estado estacionário', 'd[I]/dt é aproximadamente zero porque o intermediário é consumido tão rápido quanto formado', 'intermediário que se acumula na mesma concentração dos reagentes'],
        ['Intermediário de reação', 'espécie formada e consumida no mecanismo', 'reagente inicial que permanece até o fim'],
        ['Etapa limitante em cadeia', 'etapa que controla a concentração estacionária dos radicais', 'etapa que gera o produto final sem afetar radicais'],
        ['Expressão de velocidade derivada', 'lei obtida eliminando a concentração do intermediário da expressão', 'lei empírica ajustada sem relação com o mecanismo'],
      ]),
    S(`${P}-catalise-homogenea`, 'Catálise homogênea',
      'Descrever catálise ácido-base geral e o efeito no equilíbrio.',
      361, [`${P}-estado-estacionario`], [
        ['Catalisador homogêneo', 'espécie dissolvida que abre caminho de menor energia e é regenerada', 'reagente consumido que desloca o equilíbrio pela remoção de produto'],
        ['Catálise ácida geral', 'a transferência de próton do ácido participa da etapa lenta', 'apenas o pH controla a velocidade, sem transferência de próton'],
        ['Catálise básica geral', 'a transferência de próton para a base participa da etapa determinante', 'apenas o pOH controla a velocidade, sem a base atuando'],
        ['Efeito do catalisador no equilíbrio', 'não altera K nem ΔG, apenas reduz a barreira cinética', 'aumenta K porque acelera a reação direta'],
      ]),
    S(`${P}-catalise-heterogenea`, 'Catálise heterogênea',
      'Explicar adsorção, sítios ativos e desativação de catalisadores.',
      371, [`${P}-catalise-homogenea`], [
        ['Adsorção em catalisador', 'ligação do reagente à superfície ativa antes da reação', 'reação que ocorre apenas no seio da fase gasosa'],
        ['Sítios ativos', 'regiões da superfície com energia e geometria favoráveis', 'toda a área superficial com igual eficiência em qualquer material'],
        ['Modelo de Langmuir-Hinshelwood', 'velocidade proporcional à cobertura dos reagentes adsorvidos', 'velocidade independente da cobertura porque a superfície é grande'],
        ['Envenenamento do catalisador', 'perda de sítios por adsorção forte de impurezas', 'aumento da área ativa pela remoção de impurezas'],
      ]),
    S(`${P}-catalise-enzimatica`, 'Catálise enzimática',
      'Interpretar Michaelis-Menten e inibição enzimática.',
      381, [`${P}-catalise-heterogenea`], [
        ['Equação de Michaelis-Menten', 'v = Vmax[S]/(Km + [S]) para o mecanismo com complexo ES', 'v = Km[S]/(Vmax + [S]), que inverte os papéis das constantes'],
        ['Km', 'concentração de substrato que dá metade de Vmax, indicando afinidade inversa', 'velocidade máxima da enzima saturada'],
        ['Inibição competitiva', 'aumenta o Km aparente e mantém o Vmax', 'diminui o Vmax e mantém o Km'],
        ['Inibição não competitiva', 'diminui o Vmax sem alterar o Km', 'aumenta o Vmax sem alterar o Km'],
      ], {
        formulas: ['$v = \\frac{V_{max}[S]}{K_m + [S]}$'],
        apps: ({ pick, randint }) => {
          const Km = pick([2, 4, 5, 10]);
          const mult = randint(1, 3);
          const S0 = Km * mult;
          const v = Math.round((60 * S0) / (Km + S0) * 1000) / 1000;
          return [{
            type: 'numeric',
            statement: `Uma enzima tem Vmax = 60 µmol/min e Km = ${Km} mmol/L. Para [S] = ${S0} mmol/L, qual é a velocidade v, em µmol/min?`,
            value: v,
            explanation: `v = Vmax[S]/(Km + [S]) = 60 × ${S0}/(${Km} + ${S0}) = ${String(v).replace('.', ',')} µmol/min.`,
          }];
        },
      }),
    S(`${P}-reacoes-em-cadeia`, 'Reações em cadeia',
      'Descrever iniciação, propagação e terminação de radicais.',
      391, [`${P}-catalise-enzimatica`], [
        ['Iniciação radicalar', 'formação de radicais por quebra de ligação ou transferência de elétron', 'etapa em que radicais se combinam'],
        ['Propagação radicalar', 'etapas que regeneram radicais e formam produto', 'etapa que consome radicais sem regenerá-los'],
        ['Terminação', 'combinação de radicais que os remove da cadeia', 'etapa que multiplica o número de radicais'],
        ['Comprimento de cadeia cinético', 'número médio de eventos de propagação por radical iniciado', 'número de radicais formados por colisão'],
      ]),
    S(`${P}-polimerizacao`, 'Cinética de polimerização',
      'Comparar polimerização em cadeia e por etapas.',
      401, [`${P}-reacoes-em-cadeia`], [
        ['Polimerização em cadeia', 'centro ativo que cresce por adição rápida de monômeros', 'crescimento por reação entre monômeros aleatórios sem centro ativo'],
        ['Polimerização por etapas', 'reação entre grupos funcionais com grau de polimerização crescente', 'adição em cadeia de monômeros a um radical'],
        ['Grau de polimerização médio', 'número médio de unidades monoméricas por cadeia', 'massa molar do monômero isolado'],
        ['Transferência de cadeia', 'reação que encerra uma cadeia e inicia outra, controlando a massa molar', 'etapa que duplica a massa molar sem terminar a cadeia'],
      ]),
    S(`${P}-dinamica-molecular`, 'Dinâmica molecular',
      'Interpretar simulações de trajetórias e ensembles.',
      411, [`${P}-polimerizacao`], [
        ['Superfície de energia potencial', 'função da energia em relação às coordenadas nucleares', 'energia total do sistema independente da geometria'],
        ['Dinâmica molecular', 'integração das equações de movimento com um campo de força', 'cálculo apenas da energia mínima estática, sem movimento'],
        ['Trajetória', 'caminho no espaço de fases obtido pela integração temporal', 'energia de ativação obtida por mínimos quadrados'],
        ['Ensemble estatístico', 'conjunto de cópias do sistema com condições termodinâmicas definidas (NVE, NVT, NPT)', 'conjunto de moléculas diferentes em uma única simulação'],
      ]),
    S(`${P}-cinetica-eletroquimica`, 'Cinética eletroquímica',
      'Aplicar sobrepotencial, Butler-Volmer e Tafel.',
      421, [`${P}-dinamica-molecular`], [
        ['Sobrepotencial', 'diferença entre o potencial aplicado e o potencial de equilíbrio', 'corrente que atravessa o eletrodo'],
        ['Equação de Butler-Volmer', 'relação entre corrente e sobrepotencial com termos anódico e catódico', 'relação entre potencial e concentração no equilíbrio'],
        ['Equação de Tafel', 'região de alto sobrepotencial em que log|j| é linear com η', 'região em que a corrente independe do potencial'],
        ['Densidade de corrente de troca', 'j0 mede a atividade intrínseca do eletrodo no equilíbrio', 'corrente máxima antes da limitação por transporte'],
      ], {
        formulas: ['$\\eta = a + b \\log|j|$'],
        apps: ({ pick }) => {
          const E = pick([-0.5, -0.3, 0.2, 0.4]);
          const Eeq = pick([-0.7, -0.4, 0]);
          const eta = Math.round((E - Eeq) * 1000);
          return [{
            type: 'numeric',
            statement: `Um eletrodo está em E = ${String(E).replace('.', ',')} V e o potencial de equilíbrio da reação é ${String(Eeq).replace('.', ',')} V. Qual é o sobrepotencial, em mV?`,
            value: eta,
            explanation: `η = E - E_eq = ${String(E).replace('.', ',')} - (${String(Eeq).replace('.', ',')}) = ${String(eta / 1000).replace('.', ',')} V = ${eta} mV.`,
          }];
        },
      }),
  ],
};

// Aplicações autorais adicionais por skill (as declaradas acima são preservadas).
const EXTRA_APPS = {
  'qui-fisico-quimica-cinetica-lei-de-velocidade': ({ pick, decimal }) => {
    const k = pick([0.01, 0.02, 0.05]);
    const c = pick([0.2, 0.5]);
    const v = Math.round(k * c * c * 1000) / 1000;
    return [
      {
        type: 'numeric',
        statement: `Para uma reação de segunda ordem em A, com k = ${decimal(k)} L/(mol·s) e [A] = ${decimal(c)} mol/L, qual é a velocidade inicial, em mol/(L·s)?`,
        value: v,
        explanation: `v = k[A]² = ${decimal(k)} × (${decimal(c)})² = ${decimal(k)} × ${decimal(c * c)} = ${decimal(v)} mol/(L·s).`,
      },
      {
        type: 'mc',
        statement: 'Qual é a unidade de k para uma lei de velocidade de segunda ordem global?',
        correct: 'L·mol−1·s−1',
        wrong: [
          's−1',
          'mol·L−1·s−1',
          'L²·mol−2·s−1',
        ],
        explanation: 'v (mol·L−1·s−1) = k × (mol·L−1)², então k tem unidade L·mol−1·s−1. Para primeira ordem seria s−1; para terceira, L²·mol−2·s−1.',
      },
      {
        type: 'tf',
        statement: 'Em uma etapa elementar, a molecularidade coincide com a soma dos expoentes de sua lei de velocidade.',
        answer: true,
        explanation: 'Numa etapa elementar a lei de velocidade é deduzida da estequiometria do evento molecular: expoentes iguais ao número de espécies que colidem. Na reação global isso não vale.',
      },
    ];
  },
  'qui-fisico-quimica-cinetica-ordem-meia-vida': ({ pick, decimal }) => {
    const k = pick([0.01, 0.02, 0.05]);
    const t = Math.round((Math.log(2) / k) * 1000) / 1000;
    return [
      {
        type: 'numeric',
        statement: `Uma reação de primeira ordem tem k = ${decimal(k)} s−1. Qual é a meia-vida, em s?`,
        value: t,
        explanation: `Para primeira ordem, t1/2 = ln 2 / k = 0,693 / ${decimal(k)} = ${decimal(t)} s.`,
      },
    ];
  },
  'qui-fisico-quimica-cinetica-metodos-experimentais': () => [
    {
      type: 'mc',
      statement: 'No método do isolamento, por que se coloca um reagente em grande excesso?',
      correct: 'para manter sua concentração praticamente constante e isolar a ordem dos demais',
      wrong: [
        'para aumentar a temperatura do meio sem termostato',
        'para saturar o detector e eliminar o ruído',
        'para garantir que a reação atinja o equilíbrio antes da medida',
      ],
      explanation: 'Com excesso, [B] ≈ [B]0, então a lei v = k[A]^m[B]^n vira v = k_obs[A]^m com k_obs = k[B]0^n; varia-se A e determina-se m.',
    },
  ],
  'qui-fisico-quimica-cinetica-arrhenius': ({ pick, decimal }) => {
    const Ea = pick([50000, 80000]);
    const T1 = 300;
    const T2 = 310;
    const lnRatio = Math.round(-(Ea / 8.314) * (1 / T2 - 1 / T1) * 1000) / 1000;
    return [
      {
        type: 'numeric',
        statement: `Uma reação tem Ea = ${decimal(Ea / 1000)} kJ/mol. Qual é ln(k2/k1) quando a temperatura passa de ${T1} K para ${T2} K? (R = 8,314 J/(mol·K))`,
        value: lnRatio,
        explanation: `ln(k2/k1) = −(Ea/R)(1/T2 − 1/T1) = −(${Ea}/8,314) × (1/${T2} − 1/${T1}) = ${decimal(lnRatio)}.`,
      },
      {
        type: 'mc',
        statement: 'Duas reações têm o mesmo A, mas Ea de 40 kJ/mol e 80 kJ/mol a 300 K. Qual é mais rápida e por quê?',
        correct: 'a de 40 kJ/mol, porque k = A exp(−Ea/RT) diminui quando Ea aumenta',
        wrong: [
          'a de 80 kJ/mol, porque libera mais energia ao reagir',
          'as duas têm a mesma velocidade, pois A é igual',
          'a de 80 kJ/mol, porque o expoente fica maior em módulo',
        ],
        explanation: 'A exponencial decai com Ea: menor barreira significa maior fração de colisões efetivas e maior k. A igualdade de A fixa o fator pré-exponencial, não a velocidade.',
      },
    ];
  },
  'qui-fisico-quimica-cinetica-teoria-de-colisoes': ({ pick, decimal }) => {
    const Ea = pick([20, 50, 80]);
    const fator = Math.round(Math.exp((Ea * 1000 / 8.314) * (1 / 300 - 1 / 310)) * 1000) / 1000;
    return [
      {
        type: 'numeric',
        statement: `Para uma reação com Ea = ${decimal(Ea)} kJ/mol, por qual fator aproximado a fração de colisões com energia suficiente cresce ao passar de 300 K para 310 K? (R = 8,314 J/(mol·K))`,
        value: fator,
        explanation: `A fração é proporcional a exp(−Ea/RT); a razão entre 310 K e 300 K é exp((Ea/R)(1/300 − 1/310)) = exp(${decimal((Ea * 1000 / 8.314) * (1 / 300 - 1 / 310))}) = ${decimal(fator)}.`,
      },
      {
        type: 'mc',
        statement: 'Por que muitas reações são mais lentas do que a frequência de colisões sugeriria?',
        correct: 'porque só colisões com orientação adequada e energia acima da barreira geram produto',
        wrong: [
          'porque as moléculas praticamente não colidem em fase gasosa',
          'porque a temperatura não influencia a energia das colisões',
          'porque a constante de velocidade independe da energia de ativação',
        ],
        explanation: 'A teoria de colisões corrige o número de choques pelo fator estérico e pelo fator de Boltzmann exp(−Ea/RT); ambos reduzem a fração efetiva de colisões.',
      },
    ];
  },
  'qui-fisico-quimica-cinetica-estado-de-transicao': ({ pick, decimal }) => {
    const dH = pick([40, 60, 80]);
    const dS = pick([-50, -100, -150]);
    const dG = Math.round((dH - (300 * dS) / 1000) * 1000) / 1000;
    return [
      {
        type: 'numeric',
        statement: `Para uma reação a 300 K, ΔH‡ = ${decimal(dH)} kJ/mol e ΔS‡ = ${decimal(dS)} J/(mol·K). Qual é ΔG‡, em kJ/mol?`,
        value: dG,
        explanation: `ΔG‡ = ΔH‡ − TΔS‡ = ${decimal(dH)} − 300 × (${decimal(dS)})/1000 = ${decimal(dG)} kJ/mol.`,
      },
      {
        type: 'mc',
        statement: 'O que um valor negativo de ΔS‡ indica sobre o estado de transição?',
        correct: 'que ele é mais ordenado que os reagentes, típico de mecanismos associativos',
        wrong: [
          'que a reação é sempre espontânea',
          'que o estado de transição tem mais graus de liberdade que os reagentes',
          'que a energia de ativação é nula',
        ],
        explanation: 'ΔS‡ mede a diferença de entropia entre o complexo ativado e os reagentes; valor negativo indica perda de liberdade (duas espécies se unindo ou orientação rígida), como em mecanismos associativos.',
      },
      {
        type: 'tf',
        statement: 'Na equação de Eyring, k é proporcional a T além do termo exponencial.',
        answer: true,
        explanation: 'k = (kB T/h) exp(−ΔG‡/RT): o pré-fator kB T/h cresce linearmente com a temperatura, somando-se ao efeito exponencial.',
      },
    ];
  },
  'qui-fisico-quimica-cinetica-mecanismos-etapa-lenta': ({ pick, decimal }) => {
    const K = pick([5, 10, 20]);
    const k = pick([0.01, 0.02]);
    const cA = pick([0.1, 0.2]);
    const cB = pick([0.1, 0.2]);
    const v = Math.round(k * K * cA * cB * 100000) / 100000;
    return [
      {
        type: 'numeric',
        statement: `Um mecanismo tem pré-equilíbrio A + B ⇌ C com K = ${decimal(K)} e etapa lenta C → D com k = ${decimal(k)} s−1. Com [A] = [B] = ${decimal(cA)} mol/L (no caso de B, ${decimal(cB)} mol/L), qual é a velocidade inicial v = k·K·[A][B], em mol/(L·s)?`,
        value: v,
        explanation: `[C] = K[A][B], então v = k[C] = k K [A][B] = ${decimal(k)} × ${decimal(K)} × ${decimal(cA)} × ${decimal(cB)} = ${decimal(v)} mol/(L·s).`,
      },
      {
        type: 'mc',
        statement: 'Em um mecanismo em etapas, qual etapa controla a velocidade global?',
        correct: 'a mais lenta, isto é, a de maior barreira no caminho reacional',
        wrong: [
          'a primeira etapa, em qualquer mecanismo',
          'a última etapa, pois forma o produto final',
          'a mais rápida, por gerar mais intermediários',
        ],
        explanation: 'A etapa determinante é a mais lenta: ela limita o fluxo global e sua lei de velocidade domina a expressão observada.',
      },
    ];
  },
  'qui-fisico-quimica-cinetica-estado-estacionario': ({ pick, decimal }) => {
    const k1 = pick([0.02, 0.05]);
    const k2 = pick([0.2, 0.5]);
    const cA = pick([0.1, 0.2]);
    const cI = Math.round((k1 * cA / k2) * 10000) / 10000;
    return [
      {
        type: 'numeric',
        statement: `No mecanismo A → I (k1 = ${decimal(k1)} s−1) e I → P (k2 = ${decimal(k2)} s−1), qual é [I] no estado estacionário com [A] = ${decimal(cA)} mol/L?`,
        value: cI,
        explanation: `No estado estacionário, d[I]/dt = k1[A] − k2[I] ≈ 0 → [I] = k1[A]/k2 = ${decimal(k1)} × ${decimal(cA)} / ${decimal(k2)} = ${decimal(cI)} mol/L.`,
      },
      {
        type: 'mc',
        statement: 'Por que a aproximação do estado estacionário costuma valer para intermediários reativos?',
        correct: 'porque eles são consumidos quase tão rápido quanto formados, mantendo concentração baixa e quase constante',
        wrong: [
          'porque sua concentração é igual à dos reagentes',
          'porque atingem o equilíbrio termodinâmico com os produtos',
          'porque a etapa que os forma é sempre a mais lenta',
        ],
        explanation: 'Intermediários reativos não se acumulam: após um curto período de indução, d[I]/dt ≈ 0, o que permite eliminá-los da expressão de velocidade.',
      },
    ];
  },
  'qui-fisico-quimica-cinetica-catalise-homogenea': ({ pick, decimal }) => {
    const nProd = pick([0.001, 0.002, 0.005]);
    const nCat = 0.00001;
    const TON = Math.round(nProd / nCat);
    return [
      {
        type: 'numeric',
        statement: `Em um ciclo catalítico, ${decimal(nProd)} mol de produto foram obtidos com ${decimal(nCat)} mol de catalisador. Qual é o número de turnover (TON)?`,
        value: TON,
        explanation: `TON = n(produto)/n(catalisador) = ${decimal(nProd)} / ${decimal(nCat)} = ${TON}.`,
      },
      {
        type: 'mc',
        statement: 'Um catalisador ácido geral acelera a reação sem deslocar a constante de equilíbrio. Por quê?',
        correct: 'ele estabiliza o estado de transição e reduz ΔG‡, mas ΔG° entre reagentes e produtos não muda',
        wrong: [
          'ele aumenta a energia dos produtos, deslocando o equilíbrio',
          'ele é consumido, reduzindo a concentração dos reagentes',
          'ele altera a estequiometria da reação global',
        ],
        explanation: 'Catálise muda o caminho cinético (menor barreira), não os estados inicial e final: K = exp(−ΔG°/RT) permanece a mesma, e o equilíbrio é atingido mais rápido.',
      },
    ];
  },
  'qui-fisico-quimica-cinetica-catalise-heterogenea': ({ pick, decimal }) => {
    const K = pick([0.5, 1, 2]);
    const p = pick([1, 2]);
    const theta = Math.round(((K * p) / (1 + K * p)) * 1000) / 1000;
    return [
      {
        type: 'numeric',
        statement: `Na isoterma de Langmuir, a cobertura é θ = Kp/(1 + Kp). Para K = ${decimal(K)} atm−1 e p = ${decimal(p)} atm, qual é θ?`,
        value: theta,
        explanation: `θ = ${decimal(K)} × ${decimal(p)} / (1 + ${decimal(K)} × ${decimal(p)}) = ${decimal(K * p)} / ${decimal(1 + K * p)} = ${decimal(theta)}.`,
      },
      {
        type: 'mc',
        statement: 'O que provoca o envenenamento de um catalisador heterogêneo?',
        correct: 'adsorção forte de impurezas nos sítios ativos, bloqueando os reagentes',
        wrong: [
          'aumento da área superficial por remoção de depósitos',
          'elevação da temperatura que dessorve todos os reagentes',
          'formação de novos sítios ativos por recristalização',
        ],
        explanation: 'Espécies como enxofre, CO ou metais pesados se adsorvem irreversivelmente nos sítios ativos, reduzindo a atividade catalítica.',
      },
    ];
  },
  'qui-fisico-quimica-cinetica-catalise-enzimatica': ({ pick, decimal }) => {
    const r = pick([0.5, 0.75, 0.8]);
    const mult = Math.round((r / (1 - r)) * 1000) / 1000;
    return [
      {
        type: 'numeric',
        statement: `Uma enzima segue Michaelis-Menten. Para que a velocidade atinja ${decimal(r * 100)}% de Vmax, quantas vezes Km deve valer [S]?`,
        value: mult,
        explanation: `v/Vmax = [S]/(Km + [S]) = ${decimal(r)} → [S] = ${decimal(r)}/(1 − ${decimal(r)}) × Km = ${decimal(mult)} Km.`,
      },
      {
        type: 'mc',
        statement: 'Em um gráfico de Lineweaver-Burk (1/v contra 1/[S]), o que caracteriza a inibição competitiva?',
        correct: 'retas com a mesma interseção no eixo y (1/Vmax) e inclinação maior',
        wrong: [
          'retas paralelas, sem interseção comum',
          'a mesma inclinação com interseção em y maior',
          'uma reta única, pois o inibidor não altera os parâmetros',
        ],
        explanation: 'Na competitiva, Vmax não muda (mesma 1/Vmax no eixo y), mas Km aparente aumenta, elevando a inclinação Km/Vmax. Na não competitiva, a interseção em y muda.',
      },
    ];
  },
  'qui-fisico-quimica-cinetica-reacoes-em-cadeia': ({ pick, decimal }) => {
    const rProp = pick([0.001, 0.002]);
    const rInit = pick([0.00000001, 0.00000002]);
    const comp = Math.round(rProp / rInit);
    return [
      {
        type: 'numeric',
        statement: `Em uma reação radicalar, a velocidade de iniciação é ${decimal(rInit)} mol/(L·s) e a de propagação é ${decimal(rProp)} mol/(L·s). Qual é o comprimento de cadeia cinético aproximado?`,
        value: comp,
        explanation: `Comprimento de cadeia ≈ v(propagação)/v(iniciação) = ${decimal(rProp)} / ${decimal(rInit)} = ${comp}.`,
      },
      {
        type: 'mc',
        statement: 'Na terminação por combinação de dois radicais, como a velocidade de terminação depende da concentração de radicais?',
        correct: 'é proporcional ao quadrado da concentração de radicais',
        wrong: [
          'é independente da concentração de radicais',
          'é proporcional à concentração de radicais',
          'é inversamente proporcional à concentração de radicais',
        ],
        explanation: 'Dois radicais precisam se encontrar: v_t = 2 k_t [R·]². Isso leva à dependência de √(I0) na velocidade da cadeia em regime estacionário.',
      },
    ];
  },
  'qui-fisico-quimica-cinetica-polimerizacao': ({ pick, decimal }) => {
    const Mn = pick([50, 100, 200]);
    const M0 = pick([50, 100]);
    const DP = Math.round((Mn * 1000) / M0);
    return [
      {
        type: 'numeric',
        statement: `Um polímero tem massa molar numérica média de ${decimal(Mn)} kg/mol e o monômero tem massa molar de ${decimal(M0)} g/mol. Qual é o grau de polimerização médio?`,
        value: DP,
        explanation: `Convertendo: Mn = ${decimal(Mn * 1000)} g/mol; DP = Mn/M0 = ${decimal(Mn * 1000)} / ${decimal(M0)} = ${DP}.`,
      },
      {
        type: 'mc',
        statement: 'Qual característica distingue a polimerização por etapas da polimerização em cadeia?',
        correct: 'em etapas, o monômero é consumido cedo e o grau de polimerização cresce lentamente; em cadeia, cada centro ativo cresce rápido',
        wrong: [
          'em etapas, apenas monômeros com dupla ligação podem reagir',
          'em cadeia, não há terminação e o polímero cresce indefinidamente',
          'em etapas, a conversão alta não aumenta a massa molar',
        ],
        explanation: 'Na policondensação, grupos funcionais reagem entre si e dímeros, trímeros etc. coexistem, com massa molar subindo só em conversão alta. Na polimerização em cadeia, cadeias crescem por adição rápida a centros ativos.',
      },
    ];
  },
  'qui-fisico-quimica-cinetica-dinamica-molecular': ({ pick, decimal }) => {
    const dt = pick([0.5, 1, 2]);
    const passos = 1000000;
    const total = Math.round((dt * passos) / 1000);
    return [
      {
        type: 'numeric',
        statement: `Em uma simulação de dinâmica molecular com passo de integração de ${decimal(dt)} fs, quantos ps correspondem a ${passos} passos?`,
        value: total,
        explanation: `Tempo total = ${decimal(dt)} fs × ${passos} = ${decimal(dt * passos / 1000)} ps, pois 1 ps = 1000 fs.`,
      },
      {
        type: 'mc',
        statement: 'O que um termostato faz em uma simulação no ensemble NVT?',
        correct: 'mantém a temperatura média impondo troca de calor com um reservatório fictício',
        wrong: [
          'fixa as posições dos átomos para impedir vibrações',
          'conserva a energia total exatamente como no NVE',
          'altera o número de partículas para ajustar a pressão',
        ],
        explanation: 'No NVT, N, V e T são fixos; o termostato (Langevin, Nosé-Hoover etc.) remove ou injeta energia para manter T, diferentemente do NVE, que conserva a energia total.',
      },
    ];
  },
  'qui-fisico-quimica-cinetica-cinetica-eletroquimica': ({ pick, decimal }) => {
    const b = pick([60, 120]);
    const razao = pick([10, 100]);
    const dEta = Math.round(b * Math.log10(razao));
    return [
      {
        type: 'numeric',
        statement: `Em uma curva de Tafel com inclinação de ${b} mV por década, a densidade de corrente cresce por um fator de ${razao}. Qual é a variação do sobrepotencial, em mV?`,
        value: dEta,
        explanation: `η = a + b log|j| → Δη = b × log10(${razao}) = ${b} × ${Math.log10(razao)} = ${dEta} mV.`,
      },
      {
        type: 'mc',
        statement: 'No equilíbrio eletroquímico (η = 0), o que ocorre com as correntes anódica e catódica?',
        correct: 'têm o mesmo módulo e se cancelam, restando a corrente líquida zero',
        wrong: [
          'a anódica domina e a corrente líquida é positiva',
          'a catódica domina e a corrente líquida é negativa',
          'ambas são nulas porque a reação para no equilíbrio',
        ],
        explanation: 'O equilíbrio é dinâmico: as velocidades de oxidação e redução são iguais, com densidade de corrente de troca j0. A corrente líquida medida é zero, não porque não há reação.',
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
