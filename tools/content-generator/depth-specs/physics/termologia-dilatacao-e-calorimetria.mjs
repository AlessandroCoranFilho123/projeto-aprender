export default {
  discipline: 'physics',
  subject: 'termologia-dilatacao-e-calorimetria',
  orderIndex: 15,
  title: 'Termologia, dilatação e calorimetria',
  description: 'Trilha completa de termologia, dilatação e calorimetria, do básico ao intermediário.',
  context: 'Temperatura mede a agitação térmica; dilatação e trocas de calor explicam desde trilhos até o equilíbrio térmico em um copo de água misturada.',
  resources: [
    { title: 'Wikipédia — Dilatação térmica', url: 'https://pt.wikipedia.org/wiki/Dilata%C3%A7%C3%A3o_t%C3%A9rmica', kind: 'article' },
    { title: 'Wikipédia — Calorimetria', url: 'https://pt.wikipedia.org/wiki/Calorimetria', kind: 'article' },
    { title: 'Wikipédia — Calor específico', url: 'https://pt.wikipedia.org/wiki/Calor_espec%C3%ADfico', kind: 'article' },
  ],
  skills: [
    {
      id: 'fis-term-temperatura-escalas',
      name: 'Temperatura e escalas termométricas',
      description: 'Converter entre Celsius, Kelvin e Fahrenheit e reconhecer equilíbrio térmico.',
      order: 101,
      prerequisites: [],
      concepts: [
        ['Temperatura', 'grandeza que mede o grau de agitação térmica média das partículas', 'quantidade total de calor armazenada no corpo'],
        ['Equilíbrio térmico', 'estado em que corpos em contato têm a mesma temperatura e não há troca líquida de calor', 'estado em que os corpos têm a mesma quantidade de calor, mesmo com temperaturas diferentes'],
        ['Escala Celsius', 'escala em que a água ferve a 100 °C e congela a 0 °C ao nível do mar', 'escala absoluta que começa no zero absoluto'],
        ['Escala Kelvin', 'escala absoluta com $T = T_C + 273$, usada em cálculos termodinâmicos', 'escala relativa em que 0 K corresponde ao ponto de fusão da água'],
      ],
      formulas: ['$T_K = T_C + 273$'],
      apps: ({ randint }) => {
        const C = randint(-50, 100);
        const K = C + 273;
        return [
          {
            type: 'numeric',
            statement: `Qual é a temperatura em kelvin correspondente a ${C} °C? (use T_K = T_C + 273)`,
            value: K,
            explanation: `T_K = ${C} + 273 = ${K} K.`,
          },
        ];
      },
    },
    {
      id: 'fis-term-dilatacao-linear',
      name: 'Dilatação linear',
      description: 'Calcular a variação de comprimento de uma barra e dependência do material.',
      order: 102,
      prerequisites: ['fis-term-temperatura-escalas'],
      concepts: [
        ['Dilatação linear', '$\\Delta L = L_0 \\alpha \\Delta T$', '$\\Delta L = L_0 \\alpha$ sem depender da variação de temperatura'],
        ['Coeficiente de dilatação linear', 'mede a variação relativa de comprimento por grau, em °C⁻¹', 'mede o comprimento final do material em metros'],
        ['Comprimento final', '$L = L_0 (1 + \\alpha \\Delta T)$', '$L = L_0 \\alpha \\Delta T$, esquecendo o comprimento inicial'],
        ['Dependência do material', 'cada material tem seu coeficiente e por isso dilata de forma diferente', 'todos os materiais dilatam igualmente para a mesma variação de temperatura'],
      ],
      formulas: ['$\\Delta L = L_0 \\alpha \\Delta T$'],
      apps: ({ pick, decimal }) => {
        const L0 = pick([1, 2, 5]);
        const dT = pick([50, 100, 150, 200]);
        const mm = L0 * dT * 0.02;
        const m = L0 * 2e-5 * dT;
        return [
          {
            type: 'numeric',
            statement: `Uma barra de ${L0} m de comprimento, com coeficiente de dilatação linear $2\\times10^{-5}$ °C⁻¹, sofre variação de temperatura de ${dT} °C. Qual é a dilatação, em milímetros?`,
            value: mm,
            explanation: `ΔL = L₀αΔT = ${L0}·2×10⁻⁵·${dT} = ${decimal(m)} m = ${decimal(mm)} mm.`,
          },
        ];
      },
    },
    {
      id: 'fis-term-dilatacao-area-volume',
      name: 'Dilatação superficial e volumétrica',
      description: 'Relacionar os coeficientes de dilatação e analisar orifícios em chapas.',
      order: 103,
      prerequisites: ['fis-term-dilatacao-linear'],
      concepts: [
        ['Dilatação superficial', '$\\Delta A = A_0 \\beta \\Delta T$ com $\\beta = 2\\alpha$', '$\\Delta A = A_0 \\alpha \\Delta T$ usando o coeficiente linear'],
        ['Dilatação volumétrica', '$\\Delta V = V_0 \\gamma \\Delta T$ com $\\gamma = 3\\alpha$', '$\\Delta V = V_0 \\alpha \\Delta T$ usando o coeficiente linear'],
        ['Relação entre coeficientes', '$\\beta = 2\\alpha$ e $\\gamma = 3\\alpha$ para sólidos isotrópicos', '$\\alpha = 2\\beta = 3\\gamma$, invertendo a relação'],
        ['Orifício em chapa', 'o orifício dilata como se fosse feito do material da chapa', 'o orifício diminui porque o material ao redor se expande'],
      ],
      formulas: ['$\\beta = 2\\alpha$', '$\\gamma = 3\\alpha$'],
      apps: () => [
        {
          type: 'tf',
          statement: 'Para um mesmo sólido isotrópico, o coeficiente volumétrico é o triplo do linear.',
          answer: true,
          explanation: 'As três dimensões dilatem com α, então o volume varia com γ = 3α (e a área com β = 2α).',
        },
      ],
    },
    {
      id: 'fis-term-calor-sensivel',
      name: 'Calor sensível e capacidade térmica',
      description: 'Calcular calor sensível, calor específico e capacidade térmica.',
      order: 104,
      prerequisites: ['fis-term-dilatacao-area-volume'],
      concepts: [
        ['Calor sensível', '$Q = m c \\Delta T$, que altera a temperatura sem mudar o estado', 'calor que provoca mudança de fase sem alterar a temperatura'],
        ['Calor específico', 'quantidade de calor por unidade de massa e de temperatura, em cal/(g·°C)', 'quantidade total de calor que um corpo pode armazenar'],
        ['Capacidade térmica', '$C = m c$, calor por grau de variação, em cal/°C', 'calor necessário para fundir o corpo a 0 °C'],
        ['Dependência da massa', 'para o mesmo material, a capacidade térmica cresce com a massa', 'a capacidade térmica não muda quando a massa dobra'],
      ],
      formulas: ['$Q = m c \\Delta T$', '$C = m c$'],
      apps: ({ randint }) => {
        const m = randint(10, 100);
        const dT = randint(5, 50);
        const Q = m * dT;
        return [
          {
            type: 'numeric',
            statement: `Qual é o calor necessário, em calorias, para aquecer ${m} g de água em ${dT} °C? (use c = 1 cal/(g·°C))`,
            value: Q,
            explanation: `Q = m c ΔT = ${m}·1·${dT} = ${Q} cal.`,
          },
        ];
      },
    },
    {
      id: 'fis-term-calor-latente',
      name: 'Calor latente e mudanças de fase',
      description: 'Calcular calor de fusão e vaporização e interpretar a mudança de fase.',
      order: 105,
      prerequisites: ['fis-term-calor-sensivel'],
      concepts: [
        ['Calor latente', '$Q = m L$, que muda a fase sem alterar a temperatura', 'calor que sempre aumenta a temperatura durante a fusão'],
        ['Calor latente de fusão', 'quantidade de calor por grama para fundir a substância no ponto de fusão', 'calor para vaporizar a substância no ponto de ebulição'],
        ['Calor latente de vaporização', 'quantidade de calor por grama para vaporizar no ponto de ebulição', 'calor para fundir a substância, que é sempre maior'],
        ['Durante a mudança de fase', 'a temperatura permanece constante enquanto a massa muda de fase', 'a temperatura sobe continuamente enquanto o gelo derrete'],
      ],
      formulas: ['$Q = m L$'],
      apps: ({ randint }) => {
        const m = randint(10, 100);
        const Q = 80 * m;
        return [
          {
            type: 'numeric',
            statement: `Qual é o calor necessário, em calorias, para fundir ${m} g de gelo a 0 °C? (use L_f = 80 cal/g)`,
            value: Q,
            explanation: `Q = m L = ${m}·80 = ${Q} cal.`,
          },
        ];
      },
    },
    {
      id: 'fis-term-trocas-calor',
      name: 'Trocas de calor e equilíbrio térmico',
      description: 'Aplicar a conservação de energia em misturas e calorímetros.',
      order: 106,
      prerequisites: ['fis-term-calor-latente'],
      concepts: [
        ['Princípio das trocas de calor', 'em sistema isolado, $\\sum Q = 0$: o calor cedido é recebido', 'o corpo mais quente sempre ganha calor do mais frio'],
        ['Equilíbrio térmico em calorimetria', 'a temperatura final se calcula igualando as quantidades de calor trocadas', 'é a média aritmética simples das temperaturas iniciais, independentemente das massas'],
        ['Calorímetro ideal', 'recipiente adiabático de capacidade térmica desprezível nas análises', 'recipiente que participa das trocas com capacidade térmica infinita'],
        ['Sistema isolado termicamente', 'não troca calor com o ambiente externo durante as medições', 'sistema em que não há troca de calor entre os corpos internos'],
      ],
      formulas: ['$\\sum Q = 0$'],
      apps: ({ randint }) => {
        const m = randint(1, 5);
        const T1 = 2 * randint(31, 45);
        const T2 = 2 * randint(5, 15);
        const Tf = (T1 + T2) / 2;
        return [
          {
            type: 'numeric',
            statement: `Misturam-se ${m} g de água a ${T1} °C com ${m} g de água a ${T2} °C em um recipiente ideal. Qual é a temperatura final, em °C?`,
            value: Tf,
            explanation: `Massas iguais e mesmo calor específico: T_f = (T₁ + T₂)/2 = (${T1} + ${T2})/2 = ${Tf} °C.`,
          },
        ];
      },
    },
    {
      id: 'fis-term-dilatacao-liquidos',
      name: 'Dilatação de líquidos',
      description: 'Distinguir dilatação aparente e real de líquidos em recipientes.',
      order: 201,
      prerequisites: ['fis-term-trocas-calor'],
      concepts: [
        ['Dilatação aparente', 'dilatação do líquido menos a do recipiente: $\\gamma_{ap} = \\gamma_L - \\gamma_R$', 'dilatação do líquido somada à do recipiente'],
        ['Dilatação real do líquido', 'considera o recipiente dilatado: $\\Delta V_{real} = \\Delta V_{ap} + \\Delta V_{recipiente}$', 'é igual à aparente, pois o recipiente não dilata'],
        ['Coeficiente de dilatação de líquidos', 'em geral maior que o dos sólidos, da ordem de $10^{-3}$ °C⁻¹ para líquidos', 'menor que o dos sólidos, pois líquidos não têm forma própria'],
        ['Transbordamento', 'ocorre quando a dilatação do líquido supera a do recipiente', 'ocorre porque o líquido perde massa ao ser aquecido'],
      ],
      formulas: ['$\\gamma_{ap} = \\gamma_L - \\gamma_R$'],
      apps: () => [
        {
          type: 'tf',
          statement: 'Ao aquecer um frasco cheio de líquido, ele pode transbordar porque o líquido dilata mais que o vidro.',
          answer: true,
          explanation: 'O líquido tem coeficiente de dilatação maior que o do recipiente; o excesso aparece como dilatação aparente e transborda.',
        },
      ],
    },
    {
      id: 'fis-term-transmissao-calor',
      name: 'Condução, convecção e radiação',
      description: 'Identificar os três processos de transferência de calor e suas condições.',
      order: 202,
      prerequisites: ['fis-term-dilatacao-liquidos'],
      concepts: [
        ['Condução', 'transferência de calor por contato entre partículas, sem transporte de matéria, típica em sólidos', 'transferência que ocorre apenas em fluidos, com movimento de massa'],
        ['Convecção', 'transferência por movimento de massas de fluido, como ar quente que sobe', 'transferência que ocorre no vácuo, por ondas eletromagnéticas'],
        ['Radiação', 'transferência por ondas eletromagnéticas, que ocorre inclusive no vácuo', 'transferência que depende de um meio material para se propagar'],
        ['Condutor e isolante', 'metais conduzem bem por elétrons livres; ar e materiais porosos isolam', 'isolantes impedem completamente qualquer transferência de calor'],
      ],
      apps: () => [
        {
          type: 'mc',
          statement: 'No vácuo, o calor se transmite por:',
          correct: 'radiação',
          wrong: [
            'condução',
            'convecção',
            'condução e convecção, mas não radiação',
          ],
          explanation: 'Condução e convecção precisam de meio material; a radiação é a única que atravessa o vácuo, por ondas eletromagnéticas.',
        },
      ],
    },
    {
      id: 'fis-term-lei-fourier',
      name: 'Lei de Fourier',
      description: 'Calcular o fluxo de calor em uma parede e comparar materiais.',
      order: 203,
      prerequisites: ['fis-term-transmissao-calor'],
      concepts: [
        ['Lei de Fourier', '$\\Phi = \\frac{k A \\Delta T}{L}$, fluxo de calor pela parede', '$\\Phi = k A \\Delta T L$, multiplicando pela espessura'],
        ['Condutividade térmica', 'propriedade do material, em W/(m·K), que mede a facilidade de conduzir calor', 'espessura da parede dividida pela área'],
        ['Fluxo de calor', 'energia térmica transferida por unidade de tempo, em watts', 'energia acumulada na parede, sem transferência'],
        ['Resistência térmica', 'oposição à condução, igual a $L/(kA)$', 'inversa da espessura, crescendo com o k do material'],
      ],
      formulas: ['$\\Phi = \\frac{k A \\Delta T}{L}$', '$R_{t} = \\frac{L}{k A}$'],
      apps: ({ randint }) => {
        const A = randint(1, 4);
        const dT = randint(10, 40);
        const phi = 5 * A * dT;
        return [
          {
            type: 'numeric',
            statement: `Uma parede de ${A} m² e 0,1 m de espessura, com condutividade de 0,5 W/(m·K), separa ambientes com diferença de temperatura de ${dT} °C. Qual é o fluxo de calor, em watts?`,
            value: phi,
            explanation: `Φ = k A ΔT/L = 0,5·${A}·${dT}/0,1 = ${phi} W.`,
          },
        ];
      },
    },
    {
      id: 'fis-term-calorimetria-experimental',
      name: 'Calorimetria experimental',
      description: 'Usar calorímetros e o método das misturas para medir calor específico.',
      order: 204,
      prerequisites: ['fis-term-lei-fourier'],
      concepts: [
        ['Calorímetro', 'recipiente isolado usado para medir calor trocado sem perdas ao ambiente', 'aparelho que mede temperatura sem isolar o sistema'],
        ['Método das misturas', 'determina calor específico igualando o calor cedido ao recebido', 'determina a massa da substância a partir da cor da mistura'],
        ['Correção da capacidade do calorímetro', 'soma-se $C_{cal} \\Delta T$ às trocas quando ela não é desprezível', 'ignora-se sempre a capacidade do calorímetro, pois ela nunca importa'],
        ['Equivalente em água', 'massa de água com a mesma capacidade térmica do calorímetro', 'massa total de água colocada no calorímetro'],
      ],
      apps: () => [
        {
          type: 'tf',
          statement: 'Em um calorímetro ideal, não há troca de calor com o ambiente.',
          answer: true,
          explanation: 'O calorímetro ideal é adiabático e de capacidade térmica desprezível, então as trocas ocorrem apenas entre os corpos internos.',
        },
      ],
    },
    {
      id: 'fis-term-curvas-aquecimento',
      name: 'Curvas de aquecimento',
      description: 'Interpretar gráficos T × Q e patamares de mudança de fase.',
      order: 205,
      prerequisites: ['fis-term-calorimetria-experimental'],
      concepts: [
        ['Curva de aquecimento', 'gráfico T × Q com patamares nas mudanças de fase', 'gráfico linear em todo o intervalo, pois o calor é sempre sensível'],
        ['Patamar de fusão', 'trecho horizontal em que a temperatura não muda durante a fusão', 'trecho em que a substância para de receber calor'],
        ['Inclinação da curva', 'quanto maior a massa ou o calor específico, menor a inclinação para a mesma potência', 'quanto maior o calor específico, maior a inclinação'],
        ['Diagrama de fases', 'mostra sólido, líquido e vapor em função de pressão e temperatura', 'mostra apenas a energia recebida em função do tempo'],
      ],
      apps: () => [
        {
          type: 'tf',
          statement: 'Durante uma mudança de fase à pressão constante, a temperatura permanece constante.',
          answer: true,
          explanation: 'Enquanto coexistem duas fases, o calor recebido é latente e a temperatura não varia.',
        },
      ],
    },
    {
      id: 'fis-term-potencia-termica',
      name: 'Potência térmica e aquecimento',
      description: 'Relacionar potência, tempo e energia em aquecedores.',
      order: 206,
      prerequisites: ['fis-term-curvas-aquecimento'],
      concepts: [
        ['Potência térmica', '$P = Q/\\Delta t$, energia por tempo, em watts', '$P = Q \\Delta t$, multiplicando pelo tempo'],
        ['Aquecimento elétrico', 'a potência dissipada pelo resistor aquece a água: $P = U i$', 'toda a potência elétrica se converte em calor mesmo sem resistência'],
        ['Energia necessária', '$Q = P \\Delta t$ e $Q = m c \\Delta T$ podem ser combinados', 'a energia depende apenas da potência, não do tempo'],
        ['Rendimento térmico', 'fração da energia que efetivamente aquece o sistema', 'sempre igual a 100% em aquecedores reais'],
      ],
      formulas: ['$P = \\frac{Q}{\\Delta t}$', '$Q = m c \\Delta T$'],
      apps: ({ pick }) => {
        const P = pick([10, 20, 50]);
        const m = pick([100, 200]);
        const dT = pick([10, 20]);
        const Q = m * dT;
        const t = Q / P;
        return [
          {
            type: 'numeric',
            statement: `Um aquecedor fornece ${P} cal/s a ${m} g de água (c = 1 cal/(g·°C)). Em quantos segundos a temperatura sobe ${dT} °C?`,
            value: t,
            explanation: `Q = m c ΔT = ${m}·1·${dT} = ${Q} cal; Δt = Q/P = ${Q}/${P} = ${t} s.`,
          },
        ];
      },
    },
    {
      id: 'fis-term-isolamento',
      name: 'Isolamento térmico',
      description: 'Explicar a garrafa térmica, roupas e vidros duplos.',
      order: 207,
      prerequisites: ['fis-term-potencia-termica'],
      concepts: [
        ['Isolamento térmico', 'reduz a transferência de calor usando materiais de baixa condutividade', 'impede totalmente qualquer troca de calor, mesmo com tempo infinito'],
        ['Garrafa térmica', 'combina paredes espelhadas, vácuo e tampa isolante para reduzir condução, convecção e radiação', 'usa um material que impede apenas a condução, mas não a radiação'],
        ['Casaco de frio', 'isola o corpo do ambiente, reduzindo a perda de calor', 'aquece o corpo gerando calor próprio'],
        ['Janelas duplas', 'a camada de ar entre vidros reduz a condução e a convecção', 'aumenta a condução porque há dois vidros'],
      ],
      apps: () => [
        {
          type: 'tf',
          statement: 'Um casaco de lã aquece o corpo porque gera calor próprio.',
          answer: false,
          explanation: 'O casaco não gera calor: ele isola e reduz a perda de calor do corpo para o ambiente.',
        },
      ],
    },
    {
      id: 'fis-term-aplicacoes-cotidiano',
      name: 'Aplicações no cotidiano',
      description: 'Explicar panela de pressão, sensação térmica, cores e geladeira.',
      order: 208,
      prerequisites: ['fis-term-isolamento'],
      concepts: [
        ['Panela de pressão', 'aumenta a pressão e eleva o ponto de ebulição, acelerando o cozimento', 'diminui a pressão para ferver mais rápido a temperatura menor'],
        ['Sensação térmica', 'depende de vento, umidade e radiação, não só da temperatura', 'é a temperatura real medida pelo termômetro'],
        ['Roupa escura no sol', 'absorve mais radiação e esquenta mais que roupa clara', 'reflete mais radiação e por isso esquenta mais'],
        ['Geladeira', 'remove calor do interior e o libera no ambiente externo, gastando trabalho', 'cria frio do nada, sem transferência de calor para fora'],
      ],
      apps: () => [
        {
          type: 'mc',
          statement: 'Por que a panela de pressão cozinha mais rápido?',
          correct: 'a pressão maior eleva o ponto de ebulição da água',
          wrong: [
            'a pressão menor reduz o ponto de ebulição',
            'o vapor impede a transferência de calor',
            'a tampa aumenta a temperatura do fogo',
          ],
          explanation: 'Com mais pressão, a água ferve acima de 100 °C, e o alimento cozinha mais rápido nessa temperatura maior.',
        },
      ],
    },
  ],
};
