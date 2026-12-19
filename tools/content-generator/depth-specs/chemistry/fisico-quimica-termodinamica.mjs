// Físico-química I — termodinâmica química (orderIndex 26).
const S = (id, name, description, order, prerequisites, concepts, extra = {}) => ({
  id, name, description, order, prerequisites, concepts, ...extra,
});

const P = 'qui-fisico-quimica-termodinamica';

export default {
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
        ['Gás ideal', 'modelo sem volume próprio das moléculas e sem forças intermoleculares', 'modelo que inclui atrações intermoleculares e volume molecular finito'],
        ['Fator de compressibilidade', 'Z = PV/(nRT), igual a 1 no gás ideal', 'razão entre a pressão e a temperatura do gás'],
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
        ['Primeira lei', 'ΔU = q + w, com a energia interna como função de estado', 'q e w são funções de estado porque aparecem na soma'],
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
        ['Lei de Hess', 'a entalpia total depende apenas dos estados inicial e final, somando-se as etapas', 'a entalpia depende do caminho e das etapas intermediárias'],
        ['Entalpia de formação', 'variação de entalpia ao formar 1 mol da substância a partir dos elementos na forma padrão', 'calor liberado na combustão completa de 1 mol'],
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
        ['Entropia', 'medida da dispersão de energia, função de estado com S = k ln W', 'quantidade de calor armazenada no sistema'],
        ['Segunda lei', 'ΔS do universo é maior ou igual a zero, com igualdade no processo reversível', 'ΔS do universo é sempre negativa em processo espontâneo'],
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
        ['Potencial químico', 'derivada da energia de Gibbs em relação ao número de mols, mede a tendência de escape', 'energia total do sistema dividida pela massa'],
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
        ['Ponto crítico', 'limite em que líquido e gás deixam de se distinguir', 'ponto em que o sólido sublima diretamente'],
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
        ['Função de partição', 'soma sobre os estados ponderada por exp(-Ei/kT)', 'número de partículas no estado fundamental'],
        ['Fator de Boltzmann', 'população relativa exp(-ΔE/kT)', 'probabilidade igual para todos os estados em qualquer temperatura'],
        ['Entropia estatística', 'S = k ln W, ou S = U/T + k ln Q', 'S = kT ln Q sem termo de energia'],
        ['Temperatura característica', 'escala θ = hν/k que compara o espaçamento de níveis com kT', 'temperatura em que toda a amostra congela'],
      ]),
    S(`${P}-superficies`, 'Termodinâmica de superfícies',
      'Aplicar energia superficial, adsorção e isotermas.',
      411, [`${P}-estatistica`], [
        ['Tensão superficial', 'energia por área necessária para aumentar a superfície de um líquido', 'força que empurra o líquido para o fundo do recipiente'],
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
        ['Ciclo de Carnot', 'duas isotermas e duas adiabáticas reversíveis', 'ciclo com duas isotermas e duas isocóricas irreversíveis'],
        ['Célula eletroquímica como máquina', 'o trabalho elétrico máximo é igual a -ΔG', 'o trabalho elétrico é igual a ΔH porque toda a entalpia vira eletricidade'],
        ['Eficiência termodinâmica', 'razão entre o trabalho obtido e o calor fornecido', 'razão entre o calor rejeitado e o calor fornecido'],
      ], {
        formulas: ['$\\eta = 1 - \\frac{T_c}{T_h}$', '$w_{max} = \\Delta G$'],
      }),
  ],
};
