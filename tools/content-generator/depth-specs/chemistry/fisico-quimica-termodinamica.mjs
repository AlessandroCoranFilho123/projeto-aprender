// Físico-química I — termodinâmica química (orderIndex 26).
const S = (id, name, description, order, prerequisites, concepts, extra = {}) => ({
  id, name, description, order, prerequisites, concepts, ...extra,
});

const P = 'qui-fisico-quimica-termodinamica';

const spec = {
  discipline: 'chemistry',
  subject: 'fisico-quimica-termodinamica',
  orderIndex: 26,
  title: 'Físico-química I — termodinâmica química e equilíbrio',
  description: 'Trilha completa de termodinâmica química: gases, primeira e segunda leis, energia de Gibbs, potenciais químicos, equilíbrio de fases e termodinâmica estatística.',
  context: 'Este tema percorre a termodinâmica clássica aplicada à química, das leis fundamentais aos equilíbrios de fase e às transições, com extensões à estatística e a polímeros.',
  resources: [
    { title: 'Wikipédia — Termodinâmica química', url: 'https://pt.wikipedia.org/wiki/Termodin%C3%A2mica_qu%C3%ADmica', kind: 'article' },
  ],
  skills: [
    S(`${P}-gases`, 'Gases e equações de estado',
      'Aplicar o modelo ideal e correções de gás real.',
      201, [], [
        ['Modelo de gás ideal', 'modelo sem volume próprio das moléculas e sem forças intermoleculares', 'modelo que inclui atrações intermoleculares e volume molecular finito'],
        ['Fator de compressibilidade do gás', 'Z = PV/(nRT), igual a 1 no gás ideal', 'razão entre a pressão e a temperatura do gás'],
        ['Fugacidade', 'pressão corrigida que mede o potencial químico real de um gás', 'pressão parcial idealizada que ignora o comportamento real'],
        ['Equação de van der Waals', 'corrige o volume excluído e as atrações com os parâmetros a e b', 'equação que despreza completamente as interações moleculares'],
      ], {
        formulas: ['$PV = nRT$', '$Z = \\frac{PV}{nRT}$'],
        apps: ({ randint, pick }) => {
          const n = randint(1, 4);
          const V = pick([10, 20]);
          const T = 300;
          const P = Math.round((n * 0.082 * T / V) * 1000) / 1000;
          return [{
            type: 'numeric',
            statement: `Um gás ideal ocupa ${V} L a 300 K com n = ${n} mol, usando R = 0,082 atm·L/(mol·K). Qual é a pressão, em atm?`,
            value: P,
            explanation: `P = nRT/V = ${n} × 0,082 × 300 / ${V} = ${String(P).replace('.', ',')} atm.`,
          }];
        },
      }),
    S(`${P}-primeira-lei`, 'Primeira lei e entalpia',
      'Distinguir energia interna, calor, trabalho e entalpia.',
      211, [`${P}-gases`], [
        ['Primeira lei e balanço de energia', 'ΔU = q + w, com a energia interna como função de estado', 'q e w são funções de estado porque aparecem na soma'],
        ['Trabalho de expansão', 'w = -P_ext ΔV, negativo quando o sistema se expande', 'trabalho positivo na expansão porque o volume aumenta'],
        ['Entalpia', 'H = U + PV, igual ao calor trocado a pressão constante', 'energia interna menos o trabalho elétrico'],
        ['Capacidade calorífica', 'razão entre calor trocado e variação de temperatura, a volume ou a pressão constante', 'calor total armazenado no sistema em joules'],
      ], {
        formulas: ['$\\Delta U = q + w$', '$\\Delta H = q_p$'],
        apps: ({ randint, pick }) => {
          const m = pick([100, 200, 250]);
          const dT = randint(10, 50);
          const q = m * 4.18 * dT;
          return [{
            type: 'numeric',
            statement: `Qual é o calor, em J, para aquecer ${m} g de água de ${dT} °C, com c = 4,18 J/(g·°C)?`,
            value: q,
            explanation: `q = m c ΔT = ${m} × 4,18 × ${dT} = ${q} J.`,
          }];
        },
      }),
    S(`${P}-hess`, 'Termoquímica e lei de Hess',
      'Combinar entalpias de etapas e de formação.',
      301, [`${P}-primeira-lei`], [
        ['Lei de Hess em termoquímica', 'a entalpia total depende apenas dos estados inicial e final, somando-se as etapas', 'a entalpia depende do caminho e das etapas intermediárias'],
        ['Entalpia padrão de formação', 'variação de entalpia ao formar 1 mol da substância a partir dos elementos na forma padrão', 'calor liberado na combustão completa de 1 mol'],
        ['Entalpia de combustão', 'variação de entalpia na queima completa de 1 mol da substância', 'energia de formação do CO2 a partir do carbono'],
        ['Entalpia de ligação', 'energia média para quebrar 1 mol de ligações no estado gasoso', 'energia liberada ao formar 1 mol de moléculas a partir de íons'],
      ], {
        formulas: ['$\\Delta H^\\circ_{reacao} = \\sum \\Delta H_f(produtos) - \\sum \\Delta H_f(reagentes)$'],
        apps: ({ randint }) => {
          const d1 = randint(-100, -10);
          const d2 = randint(-80, 80);
          const total = d1 + d2;
          return [{
            type: 'numeric',
            statement: `Dadas as etapas A -> B com ΔH = ${d1} kJ e B -> C com ΔH = ${d2} kJ, qual é o ΔH da reação A -> C, em kJ?`,
            value: total,
            explanation: `Pela lei de Hess, ΔH(A -> C) = ΔH(A -> B) + ΔH(B -> C) = ${d1} + ${d2} = ${total} kJ.`,
          }];
        },
      }),
    S(`${P}-segunda-lei`, 'Segunda lei e entropia',
      'Avaliar a espontaneidade pela entropia do universo.',
      311, [`${P}-hess`], [
        ['Entropia como função de estado', 'medida da dispersão de energia, função de estado com S = k ln W', 'quantidade de calor armazenada no sistema'],
        ['Segunda lei e entropia do universo', 'ΔS do universo é maior ou igual a zero, com igualdade no processo reversível', 'ΔS do universo é sempre negativa em processo espontâneo'],
        ['Entropia de mistura', 'aumento ao misturar gases ou líquidos ideais', 'diminuição ao misturar substâncias diferentes'],
        ['Terceira lei', 'a entropia tende a zero quando T tende a 0 K em cristal perfeito', 'a entropia é máxima no zero absoluto'],
      ], {
        formulas: ['$\\Delta S = \\frac{q_{rev}}{T}$'],
        apps: ({ randint, pick }) => {
          const q = randint(1, 9) * 100;
          const T = pick([250, 500]);
          const dS = Math.round((q / T) * 1000) / 1000;
          return [{
            type: 'numeric',
            statement: `Em uma expansão isotérmica reversível, o sistema absorve ${q} J a ${T} K. Qual é a variação de entropia, em J/K?`,
            value: dS,
            explanation: `ΔS = q_rev / T = ${q} / ${T} = ${String(dS).replace('.', ',')} J/K.`,
          }];
        },
      }),
    S(`${P}-gibbs`, 'Energia de Gibbs e espontaneidade',
      'Usar ΔG para prever espontaneidade e equilíbrio.',
      321, [`${P}-segunda-lei`], [
        ['Energia de Gibbs', 'G = H - TS, cuja variação negativa indica espontaneidade a T e P constantes', 'grandeza que sempre aumenta em processo espontâneo'],
        ['Espontaneidade', 'ΔG < 0 para processo espontâneo a T e P constantes', 'ΔG < 0 indica reação infinitamente rápida, independente da cinética'],
        ['Temperatura de inversão', 'temperatura em que ΔG = 0 e o sinal muda, com T = ΔH/ΔS', 'temperatura em que a entalpia se anula para sempre'],
        ['Relação com a constante de equilíbrio', 'ΔG° = -RT ln K no equilíbrio', 'ΔG° = RT K porque K é sempre positivo'],
      ], {
        formulas: ['$\\Delta G = \\Delta H - T\\Delta S$', '$\\Delta G^\\circ = -RT \\ln K$'],
        apps: ({ randint }) => {
          const dH = randint(-100, -10);
          const dS = randint(1, 9) * 10;
          const dG = dH - (300 * dS) / 1000;
          return [{
            type: 'numeric',
            statement: `Para uma reação com ΔH = ${dH} kJ e ΔS = ${dS} J/K a 300 K, qual é o ΔG, em kJ?`,
            value: dG,
            explanation: `ΔG = ΔH - TΔS = ${dH} - 300 × ${dS}/1000 = ${dH} - ${(300 * dS) / 1000} = ${String(dG).replace('.', ',')} kJ.`,
          }];
        },
      }),
    S(`${P}-potenciais-quimicos`, 'Potenciais químicos',
      'Relacionar potencial químico a equilíbrio e atividade.',
      331, [`${P}-gibbs`], [
        ['Potencial químico de uma espécie', 'derivada da energia de Gibbs em relação ao número de mols, mede a tendência de escape', 'energia total do sistema dividida pela massa'],
        ['Condição de equilíbrio material', 'igualdade dos potenciais químicos de cada espécie entre as fases', 'igualdade das concentrações em todas as fases'],
        ['Dependência da atividade', 'o potencial químico cresce com o logaritmo da atividade da espécie', 'o potencial químico independe da concentração da espécie'],
        ['Efeito da pressão', 'dμ = V dP a temperatura constante, com o volume parcial molar', 'o potencial químico aumenta com o volume total do recipiente'],
      ], {
        formulas: ['$\\mu_i = \\mu_i^\\circ + RT \\ln a_i$'],
      }),
    S(`${P}-equilibrio-fases`, 'Equilíbrio de fases',
      'Aplicar regra das fases e regra da alavanca.',
      341, [`${P}-potenciais-quimicos`], [
        ['Regra das fases de Gibbs', 'F = C - P + 2 para sistemas não restritos', 'F = C + P - 2 porque cada fase adiciona graus de liberdade'],
        ['Regra da alavanca', 'relaciona as frações das fases às distâncias no diagrama binário', 'regra que determina a temperatura de ebulição da mistura'],
        ['Azeótropo', 'mistura cuja composição do vapor iguala a do líquido, sem separação por destilação simples', 'mistura que sempre ferve exatamente a 100 °C'],
        ['Equilíbrio líquido-vapor', 'igualdade dos potenciais químicos entre as fases líquida e vapor', 'igualdade das massas totais das duas fases'],
      ], {
        formulas: ['$F = C - P + 2$'],
      }),
    S(`${P}-solucoes`, 'Soluções e propriedades parciais molares',
      'Descrever misturas ideais, leis de Raoult e Henry e propriedades coligativas.',
      351, [`${P}-equilibrio-fases`], [
        ['Grandeza parcial molar', 'contribuição de um componente ao total em composição fixa', 'propriedade da substância pura dividida pelo número de componentes'],
        ['Solução ideal', 'mistura com ΔH e ΔV próximos de zero e potencial químico dado pela lei de Raoult', 'solução que sempre obedece à lei de Henry em toda a faixa'],
        ['Lei de Raoult', 'pressão parcial proporcional à fração molar do solvente', 'pressão de vapor independente da composição'],
        ['Propriedade coligativa', 'depende do número de partículas do soluto, como a depressão do ponto de congelamento', 'depende da identidade química e da cor do soluto'],
      ]),
    S(`${P}-atividade`, 'Atividade e coeficientes de atividade',
      'Corrigir concentrações para soluções não ideais.',
      361, [`${P}-solucoes`], [
        ['Atividade', 'concentração efetiva que substitui a concentração na expressão do potencial químico', 'concentração analítica pesada na balança'],
        ['Coeficiente de atividade', 'razão entre atividade e concentração que mede o desvio do comportamento ideal', 'fração molar do soluto dividida pela do solvente'],
        ['Força iônica', 'metade da soma de c_i z_i² para todos os íons em solução', 'soma simples das concentrações dos íons em mol/L'],
        ['Lei limite de Debye-Hückel', 'log γ proporcional a -A z² sqrt(I) em soluções muito diluídas', 'coeficiente de atividade que cresce com a força iônica'],
      ], {
        formulas: ['$I = \\frac{1}{2}\\sum c_i z_i^2$'],
        apps: ({ pick, randint }) => {
          const salt = pick([
            ['NaCl', 1, 1],
            ['CaCl2', 1, 2],
            ['Na2SO4', 2, 1],
          ]);
          const c = pick([0.01, 0.05, 0.1, 0.2]);
          const [name, zCat, zAn] = salt;
          const nCations = name === 'Na2SO4' ? 2 : 1;
          const nAnions = name === 'CaCl2' ? 2 : 1;
          const cCat = c * nCations;
          const cAn = c * nAnions;
          const I = Math.round(0.5 * (cCat * zCat * zCat + cAn * zAn * zAn) * 1000) / 1000;
          return [{
            type: 'numeric',
            statement: `Qual é a força iônica de uma solução de ${name} ${String(c).replace('.', ',')} mol/L?`,
            value: I,
            explanation: `I = 1/2 × (c_+ z_+² + c_- z_-²) = 1/2 × (${cCat} × ${zCat}² + ${cAn} × ${zAn}²) = ${String(I).replace('.', ',')} mol/L.`,
          }];
        },
      }),
    S(`${P}-equilibrio-quimico`, 'Equilíbrio químico termodinâmico',
      'Relacionar quociente de reação, constante termodinâmica e energia de Gibbs.',
      371, [`${P}-atividade`], [
        ['Constante termodinâmica', 'K definida por atividades e adimensional', 'K igual ao quociente de concentrações em qualquer condição'],
        ['Quociente de reação', 'Q com as atividades atuais, comparado a K para prever a direção do processo', 'Q é a constante de equilíbrio porque tem a mesma forma'],
        ['Energia de Gibbs fora do equilíbrio', 'ΔG = ΔG° + RT ln Q', 'energia de Gibbs que não depende da composição da mistura'],
        ['Efeito da temperatura em K', 'a equação de van’t Hoff relaciona d(ln K)/dT a ΔH°/(RT²)', 'K independe da temperatura porque é uma grandeza termodinâmica'],
      ], {
        formulas: ['$\\Delta G = \\Delta G^\\circ + RT \\ln Q$'],
      }),
    S(`${P}-diagramas-de-fases`, 'Diagramas de fases',
      'Interpretar pontos triplo e crítico e curvas de coexistência.',
      381, [`${P}-equilibrio-quimico`], [
        ['Ponto triplo', 'condição em que três fases coexistem em equilíbrio', 'temperatura em que só duas fases podem existir'],
        ['Ponto crítico no diagrama de fases', 'limite em que líquido e gás deixam de se distinguir', 'ponto em que o sólido sublima diretamente'],
        ['Equação de Clapeyron', 'dP/dT = ΔH/(T ΔV) ao longo de uma linha de coexistência', 'dP/dT = ΔG/(RT) sobre a curva de coexistência'],
        ['Inclinação da linha de fusão', 'negativa para a água porque o líquido é mais denso que o gelo', 'sempre positiva porque a fusão sempre aumenta o volume'],
      ], {
        formulas: ['$\\frac{dP}{dT} = \\frac{\\Delta H}{T\\Delta V}$'],
      }),
    S(`${P}-transicoes`, 'Transições de fase',
      'Classificar transições e aplicar Clausius-Clapeyron.',
      391, [`${P}-diagramas-de-fases`], [
        ['Transição de primeira ordem', 'descontinuidade nas primeiras derivadas de G, como S e V, com calor latente', 'transição sem calor latente e com volume contínuo'],
        ['Transição de segunda ordem', 'descontinuidade nas segundas derivadas de G, como a capacidade calorífica', 'transição com entropia descontínua e calor latente'],
        ['Equação de Clausius-Clapeyron', 'relaciona ln(P2/P1) a -ΔHvap/R e às temperaturas inversas', 'relação direta P2/P1 = ΔHvap T2/T1 sem logaritmo'],
        ['Superfusão', 'resfriamento abaixo da temperatura de fusão sem cristalização', 'aquecimento acima da ebulição sem vaporização'],
      ], {
        formulas: ['$\\ln\\frac{P_2}{P_1} = -\\frac{\\Delta H_{vap}}{R}\\left(\\frac{1}{T_2} - \\frac{1}{T_1}\\right)$'],
      }),
    S(`${P}-estatistica`, 'Termodinâmica estatística',
      'Conectar funções de partição a propriedades macroscópicas.',
      401, [`${P}-transicoes`], [
        ['Função de partição molecular Q', 'soma sobre os estados ponderada por exp(-Ei/kT)', 'número de partículas no estado fundamental'],
        ['Fator de Boltzmann populacional', 'população relativa exp(-ΔE/kT)', 'probabilidade igual para todos os estados em qualquer temperatura'],
        ['Entropia estatística', 'S = k ln W, ou S = U/T + k ln Q', 'S = kT ln Q sem termo de energia'],
        ['Temperatura característica', 'escala θ = hν/k que compara o espaçamento de níveis com kT', 'temperatura em que toda a amostra congela'],
      ]),
    S(`${P}-superficies`, 'Termodinâmica de superfícies',
      'Aplicar energia superficial, adsorção e isotermas.',
      411, [`${P}-estatistica`], [
        ['Tensão superficial de líquidos', 'energia por área necessária para aumentar a superfície de um líquido', 'força que empurra o líquido para o fundo do recipiente'],
        ['Energia de superfície', 'excesso de energia de Gibbs por unidade de área', 'energia total do líquido dividida pela massa'],
        ['Adsorção', 'acúmulo de espécies na interface, descrito por isotermas', 'absorção que penetra no volume do sólido'],
        ['Isoterma de Langmuir', 'adsorção em monocamada com sítios equivalentes e saturação', 'adsorção em multicamadas sem saturação'],
      ]),
    S(`${P}-polimeros`, 'Termodinâmica de polímeros',
      'Modelar conformações e misturas de macromoléculas.',
      421, [`${P}-superficies`], [
        ['Cadeia aleatória', 'modelo estatístico de conformações com distância quadrática média proporcional ao número de segmentos', 'cadeia rígida que mantém sempre o comprimento estendido'],
        ['Entropia conformacional', 'explica a elasticidade da borracha pela perda de conformações', 'energia interna que domina a elasticidade ideal'],
        ['Temperatura teta', 'condição em que interações de volume excluído e atrativas se compensam', 'temperatura em que o polímero obrigatoriamente cristaliza'],
        ['Modelo de Flory-Huggins', 'energia livre de mistura com o parâmetro de interação χ', 'modelo de gases ideais sem interação polímero-solvente'],
      ]),
    S(`${P}-maquinas-termicas`, 'Máquinas térmicas e trabalho químico',
      'Relacionar ciclos, eficiência e trabalho elétrico máximo.',
      431, [`${P}-polimeros`], [
        ['Eficiência de Carnot', 'η = 1 - Tc/Th para máquina reversível entre dois reservatórios', 'η = Th/Tc porque a maior diferença de temperatura aumenta a eficiência'],
        ['Ciclo de Carnot reversível', 'duas isotermas e duas adiabáticas reversíveis', 'ciclo com duas isotermas e duas isocóricas irreversíveis'],
        ['Célula eletroquímica como máquina', 'o trabalho elétrico máximo é igual a -ΔG', 'o trabalho elétrico é igual a ΔH porque toda a entalpia vira eletricidade'],
        ['Eficiência termodinâmica', 'razão entre o trabalho obtido e o calor fornecido', 'razão entre o calor rejeitado e o calor fornecido'],
      ], {
        formulas: ['$\\eta = 1 - \\frac{T_c}{T_h}$', '$w_{max} = \\Delta G$'],
      }),
  ],
};

// Aplicações autorais adicionais por skill (as declaradas acima são preservadas).
const EXTRA_APPS = {
  'qui-fisico-quimica-termodinamica-gases': ({ randint, pick, decimal }) => {
    const P = pick([2, 4]);
    const V = pick([10, 20]);
    const n = randint(1, 2);
    const Z = Math.round(((P * V) / (n * 0.082 * 300)) * 1000) / 1000;
    return [
      {
        type: 'numeric',
        statement: `Um gás ocupa ${V} L a 300 K com n = ${n} mol e pressão de ${P} atm, usando R = 0,082 atm·L/(mol·K). Qual é o fator de compressibilidade Z?`,
        value: Z,
        explanation: `Z = PV/(nRT) = ${P} × ${V} / (${n} × 0,082 × 300) = ${P * V} / ${Math.round(n * 0.082 * 300 * 1000) / 1000} = ${decimal(Z)}.`,
      },
      {
        type: 'mc',
        statement: 'Em pressões muito altas, qual termo do modelo de van der Waals domina o desvio do gás ideal, fazendo Z > 1?',
        correct: 'o volume excluído b, que reduz o espaço disponível e aumenta a pressão',
        wrong: [
          'o termo atrativo a, que aproxima as moléculas',
          'a temperatura, que tende a zero em altas pressões',
          'o número de mols, que diminui com a compressão',
        ],
        explanation: 'Em alta pressão as moléculas estão próximas e a repulsão (volume excluído) domina: o gás é menos compressível que o ideal, com Z > 1. As atrações dominam em pressões moderadas, gerando Z < 1.',
      },
    ];
  },
  'qui-fisico-quimica-termodinamica-primeira-lei': ({ pick, decimal }) => {
    const Pext = pick([1.5, 2]);
    const V1 = pick([1, 2]);
    const V2 = V1 + pick([2, 4]);
    const w = -Pext * (V2 - V1);
    return [
      {
        type: 'numeric',
        statement: `Um gás se expande de ${V1} L para ${V2} L contra pressão externa constante de ${decimal(Pext)} atm. Qual é o trabalho de expansão, em L·atm?`,
        value: w,
        explanation: `w = −P_ext ΔV = −${decimal(Pext)} × (${V2} − ${V1}) = −${decimal(Pext)} × ${V2 - V1} = ${decimal(w)} L·atm (negativo, pois o sistema realiza trabalho).`,
      },
      {
        type: 'mc',
        statement: 'Em uma expansão adiabática de um gás ideal (q = 0), o que acontece?',
        correct: 'o gás realiza trabalho à custa da energia interna e se resfria',
        wrong: [
          'a temperatura permanece constante porque não há calor trocado',
          'o gás recebe calor do ambiente para compensar o trabalho',
          'a entalpia permanece constante durante a expansão',
        ],
        explanation: 'Com q = 0, ΔU = w. Como o trabalho é negativo na expansão, ΔU < 0; para o gás ideal isso implica queda de temperatura. É a base do resfriamento adiabático.',
      },
    ];
  },
  'qui-fisico-quimica-termodinamica-hess': ({ decimal }) => {
    const fCO2 = -393.5;
    const fH2O = -241.8;
    const fCH4 = -74.8;
    const dH = fCO2 + 2 * fH2O - fCH4;
    return [
      {
        type: 'numeric',
        statement: `Dados ΔHf°(CO2) = ${decimal(fCO2)} kJ/mol, ΔHf°(H2O gasosa) = ${decimal(fH2O)} kJ/mol e ΔHf°(CH4) = ${decimal(fCH4)} kJ/mol, qual é o ΔH° da combustão CH4 + 2 O2 → CO2 + 2 H2O, em kJ/mol?`,
        value: dH,
        explanation: `ΔH° = ΣΔHf(produtos) − ΣΔHf(reagentes) = ${decimal(fCO2)} + 2 × (${decimal(fH2O)}) − (${decimal(fCH4)}) = ${decimal(dH)} kJ/mol.`,
      },
      {
        type: 'tf',
        statement: 'A entalpia de formação de um elemento em sua forma mais estável é zero por definição.',
        answer: true,
        explanation: 'A entalpia de formação é definida a partir dos elementos na forma padrão, então para eles próprios ΔHf° = 0, como no O2(g).',
      },
    ];
  },
  'qui-fisico-quimica-termodinamica-segunda-lei': ({ pick, decimal }) => {
    const q = pick([6000, 12000]);
    const T = pick([273, 300, 373]);
    const dS = Math.round((q / T) * 1000) / 1000;
    return [
      {
        type: 'numeric',
        statement: `A fusão de 1 mol de uma substância consome ${q} J de calor a ${T} K, de forma reversível. Qual é a variação de entropia, em J/K?`,
        value: dS,
        explanation: `ΔS = q_rev / T = ${q} / ${T} = ${decimal(dS)} J/K.`,
      },
      {
        type: 'mc',
        statement: 'Em um sistema isolado (sem troca de calor nem trabalho), qual processo é espontâneo?',
        correct: 'aquele em que a entropia do sistema aumenta',
        wrong: [
          'aquele em que a entalpia do sistema diminui',
          'aquele em que a entropia do sistema diminui',
          'qualquer processo com ΔG = 0',
        ],
        explanation: 'No sistema isolado não há troca, então a segunda lei exige ΔS ≥ 0: o processo espontâneo é o de aumento de entropia. Critérios com entalpia ou Gibbs valem para outras condições (T e P constantes, por exemplo).',
      },
    ];
  },
  'qui-fisico-quimica-termodinamica-gibbs': ({ pick, decimal }) => {
    const dH = pick([-20, -40, -50, 60, 80]);
    const dS = Math.sign(dH) * pick([100, 125, 200]);
    const T = Math.round(((dH * 1000) / dS) * 1000) / 1000;
    return [
      {
        type: 'numeric',
        statement: `Uma reação tem ΔH = ${decimal(dH)} kJ e ΔS = ${decimal(dS)} J/K, ambos com o mesmo sinal. Qual é a temperatura de inversão, em K, em que ΔG = 0?`,
        value: T,
        explanation: `ΔG = ΔH − TΔS = 0 → T = ΔH/ΔS = ${decimal(dH * 1000)} J / ${decimal(dS)} J/K = ${decimal(T)} K.`,
      },
      {
        type: 'mc',
        statement: 'Para uma reação com ΔH > 0 e ΔS > 0, em que faixa de temperatura ela é espontânea?',
        correct: 'acima de T = ΔH/ΔS',
        wrong: [
          'abaixo de T = ΔH/ΔS',
          'em qualquer temperatura',
          'em nenhuma temperatura',
        ],
        explanation: 'ΔG = ΔH − TΔS: com os dois termos positivos, o termo −TΔS só supera ΔH quando T > ΔH/ΔS. Abaixo disso, ΔG > 0 e a reação não é espontânea.',
      },
    ];
  },
  'qui-fisico-quimica-termodinamica-potenciais-quimicos': ({ pick, decimal }) => {
    const razao = pick([10, 100]);
    const T = pick([298, 310]);
    const dMu = Math.round((8.314 * T * Math.log(razao)) / 1000 * 1000) / 1000;
    return [
      {
        type: 'numeric',
        statement: `A atividade de uma espécie passa de a1 para a2, com a2/a1 = ${razao}, a T = ${T} K (R = 8,314 J/(mol·K)). Qual é a variação do potencial químico, em kJ/mol?`,
        value: dMu,
        explanation: `Δμ = RT ln(a2/a1) = 8,314 × ${T} × ln(${razao}) = ${decimal(dMu)} kJ/mol.`,
      },
      {
        type: 'mc',
        statement: 'No equilíbrio líquido-vapor de uma substância pura, qual igualdade é a condição termodinâmica correta?',
        correct: 'μ(líquido) = μ(vapor)',
        wrong: [
          'H(líquido) = H(vapor)',
          'S(líquido) = S(vapor)',
          'V(líquido) = V(vapor)',
        ],
        explanation: 'O equilíbrio material exige igualdade de potenciais químicos de cada espécie nas fases; entalpia, entropia e volume molar diferem entre líquido e vapor.',
      },
      {
        type: 'tf',
        statement: 'A temperatura constante, o potencial químico de uma fase condensada varia com a pressão segundo dμ = V dP.',
        answer: true,
        explanation: 'Da relação fundamental dμ = −S dT + V dP; a T constante, sobra dμ = V dP. Como o volume molar do líquido é pequeno, μ varia pouco com a pressão.',
      },
    ];
  },
  'qui-fisico-quimica-termodinamica-equilibrio-fases': ({ pick, decimal }) => {
    const [sistema, C, Pf] = pick([
      ['água pura em ebulição', 1, 2],
      ['mistura binária líquida em equilíbrio com vapor', 2, 2],
      ['sal sólido em equilíbrio com solução saturada', 2, 3],
    ]);
    const F = C - Pf + 2;
    const xL = pick([0.2, 0.3]);
    const xV = xL + pick([0.4, 0.5]);
    const xG = Math.round(((xL + xV) / 2) * 100) / 100;
    const total = pick([100, 200]);
    const fL = Math.round(((xV - xG) / (xV - xL)) * total * 1000) / 1000;
    return [
      {
        type: 'numeric',
        statement: `Para o sistema “${sistema}” (C = ${C} componentes e P = ${Pf} fases), quantos graus de liberdade prevê a regra das fases de Gibbs, F = C − P + 2?`,
        value: F,
        explanation: `F = C − P + 2 = ${C} − ${Pf} + 2 = ${F}.`,
      },
      {
        type: 'numeric',
        statement: `Em um sistema binário a ${total} mol no total, a fase líquida tem x = ${decimal(xL)}, a fase vapor tem y = ${decimal(xV)} e a composição global é z = ${decimal(xG)}. Pela regra da alavanca, quantos mols estão na fase líquida?`,
        value: fL,
        explanation: `n_líq / n_total = (y − z)/(y − x) = (${decimal(xV)} − ${decimal(xG)})/(${decimal(xV)} − ${decimal(xL)}); n_líq = ${decimal((xV - xG) / (xV - xL))} × ${total} = ${decimal(fL)} mol.`,
      },
      {
        type: 'mc',
        statement: 'Por que uma mistura azeotrópica não pode ser separada completamente por destilação simples?',
        correct: 'porque vapor e líquido têm a mesma composição no azeótropo',
        wrong: [
          'porque a mistura ferve sempre exatamente a 100 °C',
          'porque o azeótropo tem apenas um componente volátil',
          'porque a destilação só funciona com substâncias sólidas',
        ],
        explanation: 'No azeótropo as composições das fases se igualam, então a vaporização não enriquece o vapor em um dos componentes; é preciso outro método, como destilação azeotrópica ou extração.',
      },
    ];
  },
  'qui-fisico-quimica-termodinamica-solucoes': ({ pick, decimal }) => {
    const p0 = pick([100, 200, 300]);
    const x = pick([0.8, 0.9, 0.95]);
    const p = Math.round(x * p0 * 1000) / 1000;
    return [
      {
        type: 'numeric',
        statement: `O solvente puro tem pressão de vapor de ${p0} mmHg. Em uma solução ideal com fração molar do solvente igual a ${decimal(x)}, qual é a pressão parcial do solvente, em mmHg (lei de Raoult)?`,
        value: p,
        explanation: `p = x_solvente × p° = ${decimal(x)} × ${p0} = ${decimal(p)} mmHg.`,
      },
      {
        type: 'mc',
        statement: 'A que se deve a elevação do ponto de ebulição de uma solução em relação ao solvente puro?',
        correct: 'à diminuição do potencial químico do solvente pela presença do soluto, exigindo maior temperatura para igualar o vapor',
        wrong: [
          'ao aumento da entalpia de vaporização causado pelo soluto volátil',
          'à maior pressão de vapor da solução em qualquer temperatura',
          'à dissociação do solvente promovida pelo soluto',
        ],
        explanation: 'O soluto reduz a fração molar (e o potencial químico) do solvente na fase líquida; a curva de vapor cruza a do líquido a temperatura mais alta. É uma propriedade coligativa.',
      },
    ];
  },
  'qui-fisico-quimica-termodinamica-atividade': ({ pick, decimal }) => {
    const c = pick([0.01, 0.02, 0.05, 0.1]);
    const g = pick([0.7, 0.8, 0.9]);
    const a = Math.round(c * g * 1000) / 1000;
    return [
      {
        type: 'numeric',
        statement: `Em uma solução, a concentração de uma espécie é ${decimal(c)} mol/L e seu coeficiente de atividade é γ = ${decimal(g)}. Qual é a atividade?`,
        value: a,
        explanation: `a = γ × c = ${decimal(g)} × ${decimal(c)} = ${decimal(a)}.`,
      },
      {
        type: 'mc',
        statement: 'O que acontece com o coeficiente de atividade médio de um eletrólito quando sua concentração tende a zero?',
        correct: 'tende a 1, recuperando o comportamento ideal',
        wrong: [
          'tende a zero, pois não há mais íons',
          'cresce indefinidamente com a diluição',
          'permanece constante e igual ao valor em 0,1 mol/L',
        ],
        explanation: 'Em diluição infinita as interações iônicas desaparecem; a atividade se confunde com a concentração e γ → 1. A lei limite de Debye-Hückel descreve a queda de γ em concentrações moderadas.',
      },
    ];
  },
  'qui-fisico-quimica-termodinamica-equilibrio-quimico': ({ pick, decimal }) => {
    const dG = pick([-5, -10, -20]);
    const T = 298;
    const lnK = Math.round((-dG * 1000) / (8.314 * T) * 1000) / 1000;
    return [
      {
        type: 'numeric',
        statement: `Uma reação tem ΔG° = ${decimal(dG)} kJ/mol a ${T} K (R = 8,314 J/(mol·K)). Qual é o valor de ln K?`,
        value: lnK,
        explanation: `ΔG° = −RT ln K → ln K = −ΔG°/(RT) = −(${decimal(dG * 1000)}) / (8,314 × ${T}) = ${decimal(lnK)}.`,
      },
      {
        type: 'mc',
        statement: 'Se o quociente de reação Q é menor que K, em que sentido a reação evolui?',
        correct: 'para a direita, formando produtos até Q alcançar K',
        wrong: [
          'para a esquerda, formando reagentes',
          'permanece no equilíbrio porque Q e K são adimensionais',
          'no sentido que aumenta Q até superar K',
        ],
        explanation: 'ΔG = RT ln(Q/K): com Q < K, ΔG < 0 e a reação é espontânea no sentido direto, consumindo reagentes e formando produtos.',
      },
      {
        type: 'tf',
        statement: 'Se ΔH° > 0, a constante K aumenta com a temperatura.',
        answer: true,
        explanation: 'Pela equação de van’t Hoff, d(ln K)/dT = ΔH°/(RT²); para ΔH° positivo a derivada é positiva e K cresce com T (reação endotérmica favorecida pelo aquecimento).',
      },
    ];
  },
  'qui-fisico-quimica-termodinamica-diagramas-de-fases': ({ pick, decimal }) => {
    const dH = pick([40000, 40700]);
    const T = pick([353, 373]);
    const dV = 0.0305;
    const dPdT = Math.round((dH / (T * dV)) * 100) / 100;
    return [
      {
        type: 'numeric',
        statement: `Na vaporização de uma substância, ΔHvap = ${decimal(dH)} J/mol, T = ${T} K e ΔV ≈ ${decimal(dV)} m³/mol. Pela equação de Clapeyron, qual é dP/dT aproximado, em Pa/K?`,
        value: dPdT,
        explanation: `dP/dT = ΔH/(TΔV) = ${decimal(dH)} / (${T} × ${decimal(dV)}) = ${decimal(dPdT)} Pa/K.`,
      },
      {
        type: 'mc',
        statement: 'Por que a linha de fusão da água no diagrama de fases tem inclinação negativa?',
        correct: 'porque o líquido é mais denso que o gelo, de modo que ΔV de fusão é negativo',
        wrong: [
          'porque a fusão da água libera calor, com ΔH negativo',
          'porque o ponto triplo da água está acima de 1 atm',
          'porque a entropia do gelo é maior que a do líquido'
        ],
        explanation: 'Na fusão da água, ΔH > 0 e ΔV < 0 (o gelo expande ao congelar); pela equação de Clapeyron, dP/dT = ΔH/(TΔV) < 0. Aumentar a pressão favorece o líquido, mais denso.',
      },
      {
        type: 'tf',
        statement: 'Acima do ponto crítico, líquido e gás formam uma única fase fluida que não se distingue.',
        answer: true,
        explanation: 'No ponto crítico as densidades das fases se igualam; acima dele não há transição de primeira ordem entre líquido e gás, apenas um fluido supercrítico.',
      },
    ];
  },
  'qui-fisico-quimica-termodinamica-transicoes': ({ pick, decimal }) => {
    const P1 = 760;
    const T1 = 373;
    const T2 = 353;
    const dH = 40700;
    const lnP2 = Math.log(P1) - (dH / 8.314) * (1 / T2 - 1 / T1);
    const P2 = Math.round(Math.exp(lnP2) * 10) / 10;
    return [
      {
        type: 'numeric',
        statement: `A água ferve a ${P1} mmHg em ${T1} K. Com ΔHvap = ${dH} J/mol, qual é a pressão de vapor aproximada, em mmHg, a ${T2} K? (Use ln(P2/P1) = −ΔH/R (1/T2 − 1/T1).)`,
        value: P2,
        explanation: `ln(P2/${P1}) = −(${dH}/8,314) × (1/${T2} − 1/${T1}) = ${decimal(Math.log(P2 / P1))}; P2 = ${P1} × exp(${decimal(Math.log(P2 / P1))}) ≈ ${decimal(P2)} mmHg.`,
      },
      {
        type: 'mc',
        statement: 'Em uma transição de primeira ordem, qual grandeza permanece contínua?',
        correct: 'a energia de Gibbs G',
        wrong: [
          'a entropia S',
          'o volume V',
          'a entalpia H',
        ],
        explanation: 'G é contínua nas transições, mas suas primeiras derivadas (S, V) são descontínuas na transição de primeira ordem, o que dá origem ao calor latente.',
      },
      {
        type: 'tf',
        statement: 'Na superfusão, a água pode permanecer líquida abaixo de 0 °C porque a nucleação do gelo é cineticamente lenta.',
        answer: true,
        explanation: 'Abaixo de 0 °C o líquido é metaestável (ΔG de fusão negativo para o gelo), mas a formação do cristal exige núcleos; sem nucleação, o sistema permanece no estado líquido.',
      },
    ];
  },
  'qui-fisico-quimica-termodinamica-estatistica': ({ pick, decimal }) => {
    const dE = pick([1, 2, 5]);
    const T = pick([298, 300]);
    const razao = Math.round(Math.exp(-(dE * 1000) / (8.314 * T)) * 1000) / 1000;
    return [
      {
        type: 'numeric',
        statement: `A ${T} K, dois estados são separados por ΔE = ${decimal(dE)} kJ/mol. Qual é a razão de populações n1/n0 = exp(−ΔE/RT)? (R = 8,314 J/(mol·K))`,
        value: razao,
        explanation: `n1/n0 = exp(−${decimal(dE * 1000)} / (8,314 × ${T})) = exp(${decimal(-(dE * 1000) / (8.314 * T))}) = ${decimal(razao)}.`,
      },
      {
        type: 'mc',
        statement: 'O que acontece com a população de um estado excitado quando a temperatura aumenta?',
        correct: 'aumenta, pois mais estados ficam acessíveis pela distribuição de Boltzmann',
        wrong: [
          'diminui, pois a agitação térmica emparelha os elétrons',
          'permanece constante, pois a diferença de energia é fixa',
          'cai a zero, pois o estado fundamental se torna instável',
        ],
        explanation: 'A razão n1/n0 = exp(−ΔE/kT) cresce com T: quanto maior a temperatura, mais a distribuição se espalha entre os estados disponíveis.',
      },
    ];
  },
  'qui-fisico-quimica-termodinamica-superficies': ({ pick, decimal }) => {
    const gamma = pick([0.050, 0.072]);
    const area = pick([0.5, 1, 2]);
    const gs = Math.round(gamma * area * 1000) / 1000;
    return [
      {
        type: 'numeric',
        statement: `A tensão superficial da água é ${decimal(gamma)} J/m². Qual é o excesso de energia de Gibbs, em J, para criar ${decimal(area)} m² de nova superfície?`,
        value: gs,
        explanation: `ΔG_superfície = γ × A = ${decimal(gamma)} × ${decimal(area)} = ${decimal(gs)} J.`,
      },
      {
        type: 'mc',
        statement: 'Uma adsorção segue a isoterma de Langmuir e o gráfico atinge um patamar. O que esse patamar indica?',
        correct: 'que os sítios formaram uma monocamada completa e a adsorção saturou',
        wrong: [
          'que a adsorção passou a ocorrer em multicamadas sem limite',
          'que o adsorbato reagiu e desapareceu da interface',
          'que a temperatura deixou de influenciar o processo',
        ],
        explanation: 'Langmuir pressupõe sítios equivalentes e uma única molécula por sítio; a saturação corresponde à ocupação completa da monocamada, quando a taxa de adsorção iguala a de dessorção.',
      },
    ];
  },
  'qui-fisico-quimica-termodinamica-polimeros': ({ pick, decimal }) => {
    const n = pick([100, 400, 900]);
    const l = 0.5;
    const r = l * Math.sqrt(n);
    return [
      {
        type: 'numeric',
        statement: `Uma cadeia polimérica ideal tem ${n} segmentos de comprimento ${decimal(l)} nm. Qual é a distância quadrática média ponta a ponta, em nm?`,
        value: r,
        explanation: `Para a cadeia aleatória, ⟨r²⟩ = n l² → r_rms = l√n = ${decimal(l)} × √${n} = ${decimal(r)} nm.`,
      },
      {
        type: 'mc',
        statement: 'O que caracteriza a condição teta (temperatura teta) de uma solução polimérica?',
        correct: 'as interações de volume excluído e atrativas se compensam, e a cadeia se comporta como ideal',
        wrong: [
          'o polímero cristaliza completamente da solução',
          'o solvente evapora e o polímero precipita irreversivelmente',
          'as interações polímero-solvente são máximas e a cadeia se expande ao máximo',
        ],
        explanation: 'Na temperatura teta o parâmetro de interação de Flory-Huggins vale 1/2; o segundo coeficiente virial se anula e a cadeia recupera estatística ideal, apesar do volume excluído local.',
      },
    ];
  },
  'qui-fisico-quimica-termodinamica-maquinas-termicas': ({ pick, decimal }) => {
    const Tc = pick([300, 400]);
    const Th = pick([600, 800]);
    const eta = Math.round((1 - Tc / Th) * 1000) / 1000;
    const dG = pick([-100, -200, -250]);
    const wmax = -dG;
    return [
      {
        type: 'numeric',
        statement: `Uma máquina de Carnot opera entre reservatórios a ${Tc} K e ${Th} K. Qual é a eficiência teórica?`,
        value: eta,
        explanation: `η = 1 − Tc/Th = 1 − ${Tc}/${Th} = ${decimal(eta)} (${decimal(eta * 100)}%).`,
      },
      {
        type: 'numeric',
        statement: `Uma célula eletroquímica tem ΔG = ${dG} kJ para uma dada reação. Qual é o trabalho elétrico máximo, em kJ, que ela pode fornecer?`,
        value: wmax,
        explanation: `w_max = −ΔG = −(${dG}) = ${wmax} kJ; a energia de Gibbs liberada se converte em trabalho elétrico em processo reversível.`,
      },
      {
        type: 'mc',
        statement: 'O que impede uma máquina térmica real de atingir a eficiência de Carnot?',
        correct: 'as irreversibilidades, como atrito, expansão não equilibrada e transferência de calor finita',
        wrong: [
          'o fato de o fluido de trabalho não ser um gás ideal',
          'a impossibilidade de receber qualquer calor do reservatório quente',
          'a segunda lei, que só vale para máquinas reversíveis',
        ],
        explanation: 'A eficiência de Carnot é o limite para processos reversíveis; irreversibilidades geram entropia adicional e reduzem o trabalho obtido, conforme a segunda lei.',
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
