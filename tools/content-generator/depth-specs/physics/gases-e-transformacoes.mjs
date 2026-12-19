export default {
  discipline: 'physics',
  subject: 'gases-e-transformacoes',
  orderIndex: 16,
  title: 'Gases e transformações',
  description: 'Trilha completa de gases e transformações, do básico ao intermediário.',
  context: 'As leis dos gases conectam pressão, volume e temperatura; a termodinâmica mostra como calor e trabalho mudam a energia interna.',
  resources: [
    { title: 'Wikipédia — Gás ideal', url: 'https://pt.wikipedia.org/wiki/G%C3%A1s_ideal', kind: 'article' },
    { title: 'Wikipédia — Transformação termodinâmica', url: 'https://pt.wikipedia.org/wiki/Transforma%C3%A7%C3%A3o_termodin%C3%A2mica', kind: 'article' },
    { title: 'Wikipédia — Lei dos gases ideais', url: 'https://pt.wikipedia.org/wiki/Lei_dos_gases_ideais', kind: 'article' },
  ],
  skills: [
    {
      id: 'fis-gas-conceitos',
      name: 'Modelo de gás ideal',
      description: 'Reconhecer as variáveis de estado e as hipóteses do gás ideal.',
      order: 101,
      prerequisites: [],
      concepts: [
        ['Gás ideal', 'modelo em que as partículas não interagem entre si e têm volume desprezível', 'gás real em que as forças entre moléculas são dominantes'],
        ['Variáveis de estado', 'pressão, volume e temperatura que descrevem o gás', 'massa, cor e velocidade das moléculas, que não descrevem o estado termodinâmico'],
        ['Temperatura absoluta', 'deve ser usada em kelvin nas leis dos gases', 'pode ser usada em graus Celsius diretamente, pois as razões são iguais'],
        ['Mol', 'quantidade de matéria com $6,02\\times10^{23}$ entidades', 'massa de uma molécula em gramas, sem relação com o número de partículas'],
      ],
      apps: () => [
        {
          type: 'tf',
          statement: 'Nas leis dos gases, a temperatura deve estar em kelvin.',
          answer: true,
          explanation: 'As leis usam proporções com a temperatura absoluta; Celsius não parte do zero absoluto e dá resultados falsos.',
        },
        {
          type: 'mc',
          statement: 'Nas leis dos gases ideais, a temperatura deve ser usada em kelvin porque:',
          correct: 'as proporções pV/T partem do zero absoluto, e a escala Celsius tem zero arbitrário',
          wrong: [
            'Celsius é unidade do SI e não pode ser usada em física',
            'a temperatura em kelvin é numericamente maior em graus',
            'as leis exigem temperatura negativa para gases ideais',
          ],
          explanation: 'As leis dos gases são proporcionais à temperatura absoluta: só o kelvin parte do zero absoluto, em que o volume tende a zero.',
        },
      ],
    },
    {
      id: 'fis-gas-boyle',
      name: 'Lei de Boyle',
      description: 'Aplicar a transformação isotérmica de um gás ideal.',
      order: 102,
      prerequisites: ['fis-gas-conceitos'],
      concepts: [
        ['Lei de Boyle', 'a temperatura constante, $p_1 V_1 = p_2 V_2$', 'a pressão e o volume crescem juntos quando a temperatura é constante'],
        ['Transformação isotérmica', 'processo com temperatura constante, em que $p V$ permanece constante', 'processo com pressão constante, em que o volume muda livremente'],
        ['Gráfico p × V', 'hipérbole, com o produto $pV$ constante', 'reta crescente, com a pressão proporcional ao volume'],
        ['Compressão isotérmica', 'reduzir o volume aumenta a pressão mantendo a temperatura', 'reduzir o volume diminui a pressão, pois as moléculas têm menos espaço'],
      ],
      formulas: ['$p_1 V_1 = p_2 V_2$'],
      apps: ({ randint, pick }) => {
        const V2 = pick([2, 4, 5]);
        const k = pick([2, 3]);
        const V1 = V2 * k;
        const p1 = randint(2, 10);
        const p2 = p1 * k;
        const V = pick([2, 4, 6, 10]);
        return [
          {
            type: 'numeric',
            statement: `Um gás ocupa ${V1} L a ${p1} atm. Comprimindo isotermicamente até ${V2} L, qual é a nova pressão, em atm?`,
            value: p2,
            explanation: `p₁V₁ = p₂V₂, logo p₂ = ${p1}·${V1}/${V2} = ${p2} atm.`,
          },
          {
            type: 'numeric',
            statement: `Um gás ocupa ${V} L a certa pressão. Em uma compressão isotérmica, a pressão dobra. Qual é o novo volume, em litros?`,
            value: V / 2,
            explanation: `Como pV é constante, dobrar p reduz V à metade: V' = ${V}/2 = ${V / 2} L.`,
          },
          {
            type: 'mc',
            statement: 'No gráfico p × V de uma transformação isotérmica de gás ideal, a curva é:',
            correct: 'uma hipérbole, com o produto pV constante',
            wrong: [
              'uma reta crescente que passa pela origem',
              'uma reta horizontal, pois a pressão não muda',
              'uma parábola com concavidade para cima',
            ],
            explanation: 'p = constante/V: a representação de p em função de V é uma hipérbole equilátera.',
          },
        ];
      },
    },
    {
      id: 'fis-gas-charles',
      name: 'Lei de Charles',
      description: 'Aplicar a transformação isobárica e ler o gráfico V × T.',
      order: 103,
      prerequisites: ['fis-gas-boyle'],
      concepts: [
        ['Lei de Charles', 'a pressão constante, $V_1/T_1 = V_2/T_2$', 'a volume constante, $p_1/T_1 = p_2/T_2$'],
        ['Transformação isobárica', 'processo com pressão constante, em que o volume varia com a temperatura', 'processo com volume constante, em que a pressão varia'],
        ['Gráfico V × T', 'reta que passa pela origem quando T está em kelvin', 'reta horizontal, pois o volume não muda com a temperatura'],
        ['Zero absoluto no gráfico', 'extrapolando a reta V × T, o volume tenderia a zero em T = 0 K', 'ponto em que o gás se torna mais denso, com volume máximo'],
      ],
      formulas: ['$\\frac{V_1}{T_1} = \\frac{V_2}{T_2}$'],
      apps: ({ randint, pick }) => {
        const T1 = pick([200, 300, 400]);
        const k = pick([2, 3]);
        const T2 = T1 * k;
        const V1 = randint(1, 10);
        const V2 = V1 * k;
        return [
          {
            type: 'numeric',
            statement: `Um gás ocupa ${V1} L a ${T1} K, sob pressão constante. Aquecido a ${T2} K, qual é o novo volume, em litros?`,
            value: V2,
            explanation: `V₁/T₁ = V₂/T₂, logo V₂ = ${V1}·${T2}/${T1} = ${V2} L.`,
          },
          {
            type: 'numeric',
            statement: `Um gás ocupa ${V1} L a ${T1} K, sob pressão constante. Aquecido até ocupar ${V2} L, qual é a temperatura final, em K?`,
            value: T2,
            explanation: `V₁/T₁ = V₂/T₂, logo T₂ = ${T1}·${V2}/${V1} = ${T2} K.`,
          },
          {
            type: 'mc',
            statement: 'Extrapolando o gráfico V × T (em kelvin) de um gás ideal para T = 0 K, o volume tende a:',
            correct: 'zero, o que define o zero absoluto',
            wrong: [
              'infinito, pois o gás se expande ao esfriar',
              'o valor inicial, pois o gráfico é horizontal',
              'metade do volume inicial',
            ],
            explanation: 'A reta V × T passa pela origem: V = kT, então em T = 0 K o volume tende a zero (com T em kelvin).',
          },
        ];
      },
    },
    {
      id: 'fis-gas-gay-lussac',
      name: 'Lei de Gay-Lussac',
      description: 'Aplicar a transformação isocórica e relacionar pressão e temperatura.',
      order: 104,
      prerequisites: ['fis-gas-charles'],
      concepts: [
        ['Lei de Gay-Lussac', 'a volume constante, $p_1/T_1 = p_2/T_2$', 'a pressão constante, $V_1/T_1 = V_2/T_2$'],
        ['Transformação isocórica', 'processo com volume constante, em que a pressão varia com a temperatura', 'processo com pressão constante, em que o volume varia'],
        ['Gráfico p × T', 'reta que passa pela origem quando T está em kelvin', 'hipérbole, pois pressão e temperatura são inversamente proporcionais'],
        ['Aplicação em pneus', 'o pneu aquecido tem pressão maior porque o volume quase não muda', 'a pressão do pneu não muda com a temperatura porque o volume é constante'],
      ],
      formulas: ['$\\frac{p_1}{T_1} = \\frac{p_2}{T_2}$'],
      apps: ({ randint, pick }) => {
        const T1 = pick([200, 300, 400]);
        const k = pick([2, 3]);
        const T2 = T1 * k;
        const p1 = randint(1, 5);
        const p2 = p1 * k;
        return [
          {
            type: 'numeric',
            statement: `Um gás a ${T1} K exerce ${p1} atm em um recipiente de volume constante. Aquecido a ${T2} K, qual é a nova pressão, em atm?`,
            value: p2,
            explanation: `p₁/T₁ = p₂/T₂, logo p₂ = ${p1}·${T2}/${T1} = ${p2} atm.`,
          },
          {
            type: 'numeric',
            statement: `Um gás a ${T1} K exerce ${p1} atm em um recipiente de volume constante. Aquecido até ${p2} atm, qual é a temperatura final, em K?`,
            value: T2,
            explanation: `p₁/T₁ = p₂/T₂, logo T₂ = ${T1}·${p2}/${p1} = ${T2} K.`,
          },
          {
            type: 'mc',
            statement: 'O pneu de um carro apresenta pressão maior após longo trecho. A explicação é:',
            correct: 'o aquecimento aumenta a temperatura do ar a volume quase constante',
            wrong: [
              'o volume do pneu diminuiu muito',
              'o ar foi comprimido manualmente dentro do pneu',
              'a pressão não muda; o que muda é a quantidade de ar',
            ],
            explanation: 'Pela lei de Gay-Lussac, com V praticamente constante, p cresce proporcionalmente à temperatura absoluta do ar.',
          },
        ];
      },
    },
    {
      id: 'fis-gas-equacao-geral',
      name: 'Equação geral dos gases',
      description: 'Combinar as leis dos gases em transformações com massa fixa.',
      order: 105,
      prerequisites: ['fis-gas-gay-lussac'],
      concepts: [
        ['Equação geral dos gases', '$\\frac{p_1 V_1}{T_1} = \\frac{p_2 V_2}{T_2}$', '$p_1 V_1 T_1 = p_2 V_2 T_2$, multiplicando a temperatura em vez de dividir'],
        ['Massa fixa de gás', 'a equação geral vale quando a quantidade de matéria não muda', 'vale mesmo quando entra ou sai gás do recipiente'],
        ['Combinação das leis', 'reúne Boyle, Charles e Gay-Lussac em uma só relação', 'é válida apenas para transformações isotérmicas'],
        ['Unidades consistentes', 'temperatura em kelvin e pressão e volume com as mesmas unidades nos dois estados', 'pode-se misturar atm com Pa e litro com m³ sem conversão porque a razão se ajusta'],
      ],
      formulas: ['$\\frac{p_1 V_1}{T_1} = \\frac{p_2 V_2}{T_2}$'],
      apps: ({ randint, pick, decimal }) => {
        const p1 = 2 * randint(1, 5);
        const V1 = pick([2, 4]);
        const T1 = pick([200, 400]);
        const j = pick([1, 2]);
        const k = pick([1, 2]);
        const V2 = V1 * j;
        const T2 = T1 * k;
        const p2 = (p1 * k) / j;
        const T2b = (p2 * V2 * T1) / (p1 * V1);
        return [
          {
            type: 'numeric',
            statement: `Certa massa de gás ocupa ${V1} L a ${p1} atm e ${T1} K. Após uma transformação, o volume é ${V2} L e a temperatura é ${T2} K. Qual é a nova pressão, em atm?`,
            value: p2,
            explanation: `p₂ = p₁V₁T₂/(V₂T₁) = ${p1}·${V1}·${T2}/(${V2}·${T1}) = ${decimal(p2)} atm.`,
          },
          {
            type: 'numeric',
            statement: `Certa massa de gás ocupa ${V1} L a ${p1} atm e ${T1} K. Após uma transformação, passa a ${p2} atm ocupando ${V2} L. Qual é a temperatura final, em K?`,
            value: T2b,
            explanation: `p₁V₁/T₁ = p₂V₂/T₂, logo T₂ = p₂V₂T₁/(p₁V₁) = ${p2}·${V2}·${T1}/(${p1}·${V1}) = ${T2b} K.`,
          },
          {
            type: 'mc',
            statement: 'Ao usar a equação geral dos gases, é correto:',
            correct: 'usar temperatura em kelvin e as mesmas unidades de pressão e volume nos dois estados',
            wrong: [
              'misturar atm com Pa, pois as unidades se cancelam',
              'usar Celsius desde que nos dois estados',
              'ignorar a massa do gás, que sempre muda',
            ],
            explanation: 'As razões só são válidas com temperatura absoluta e grandezas comparáveis: converter unidades antes de aplicar.',
          },
        ];
      },
    },
    {
      id: 'fis-gas-clapeyron',
      name: 'Equação de Clapeyron',
      description: 'Usar pV = nRT e relacionar mols, massa molar e densidade.',
      order: 106,
      prerequisites: ['fis-gas-equacao-geral'],
      concepts: [
        ['Equação de Clapeyron do gás ideal', '$p V = n R T$, com n o número de mols', '$p V = R T$, esquecendo o número de mols'],
        ['Constante universal dos gases', '$R \\approx 0,082$ atm·L/(mol·K) ou 8,31 J/(mol·K)', 'constante que depende do gás usado, diferente para cada substância'],
        ['Número de mols', '$n = m/M$, massa dividida pela massa molar', 'produto entre massa e massa molar'],
        ['Relação com a densidade', '$\\rho = \\frac{p M}{R T}$ para o gás ideal', '$\\rho = \\frac{R T}{p M}$, invertendo a relação'],
      ],
      formulas: ['$p V = n R T$', '$n = \\frac{m}{M}$'],
      apps: ({ randint, pick }) => {
        const M = pick([2, 18, 32, 44]);
        const n = randint(1, 5);
        const m = M * n;
        const T = pick([300, 500]);
        const n2 = pick([2, 5]);
        const pV = n2 * 0.082 * T;
        const pVr = Math.round(pV * 1000) / 1000;
        return [
          {
            type: 'numeric',
            statement: `Quantos mols há em ${m} g de uma substância cuja massa molar é ${M} g/mol?`,
            value: n,
            explanation: `n = m/M = ${m}/${M} = ${n} mol.`,
          },
          {
            type: 'numeric',
            statement: `Um recipiente contém ${n2} mol de gás ideal a ${T} K. Qual é o produto pV, em atm·L? (use R = 0,082 atm·L/(mol·K))`,
            value: pVr,
            explanation: `pV = nRT = ${n2}·0,082·${T} = ${String(pVr).replace('.', ',')} atm·L.`,
          },
          {
            type: 'mc',
            statement: 'A constante universal dos gases R:',
            correct: 'é a mesma para qualquer gás ideal: 0,082 atm·L/(mol·K) ou 8,31 J/(mol·K)',
            wrong: [
              'depende do gás utilizado',
              'vale sempre 1 em qualquer unidade',
              'é a massa molar do gás',
            ],
            explanation: 'R é uma constante universal; seu valor numérico muda apenas com as unidades escolhidas (atm·L ou J, por exemplo).',
          },
        ];
      },
    },
    {
      id: 'fis-gas-transformacoes',
      name: 'Transformações e trabalho do gás',
      description: 'Calcular o trabalho em transformações isobáricas, isocóricas e isotérmicas.',
      order: 201,
      prerequisites: ['fis-gas-clapeyron'],
      concepts: [
        ['Transformação isobárica e trabalho', 'pressão constante, com $W = p \\Delta V$', 'pressão constante, mas trabalho sempre nulo'],
        ['Transformação isocórica sem trabalho', 'volume constante, sem trabalho ($W = 0$)', 'volume constante, com trabalho máximo'],
        ['Transformação isotérmica', 'temperatura constante, com $W = n R T \\ln(V_2/V_1)$', 'temperatura constante, mas energia interna variando muito'],
        ['Trabalho do gás', 'área sob a curva no gráfico p × V', 'igual à variação de temperatura do gás'],
      ],
      formulas: ['$W = p \\Delta V$'],
      apps: ({ randint }) => {
        const p = randint(100, 1000);
        const V1 = randint(1, 5);
        const V2 = V1 + randint(1, 10);
        const W = p * (V2 - V1);
        const Vc1 = randint(3, 10);
        const Vc2 = randint(1, Vc1 - 1);
        const Wc = p * (Vc2 - Vc1);
        return [
          {
            type: 'numeric',
            statement: `Um gás se expande de ${V1} m³ para ${V2} m³ sob pressão constante de ${p} Pa. Qual é o trabalho realizado pelo gás, em joules?`,
            value: W,
            explanation: `W = p ΔV = ${p}·(${V2} - ${V1}) = ${W} J.`,
          },
          {
            type: 'numeric',
            statement: `Um gás é comprimido de ${Vc1} m³ para ${Vc2} m³ sob pressão constante de ${p} Pa. Qual é o trabalho realizado pelo gás, em joules? (atenção ao sinal)`,
            value: Wc,
            explanation: `W = p ΔV = ${p}·(${Vc2} - ${Vc1}) = ${Wc} J; o trabalho é negativo porque o gás recebe trabalho na compressão.`,
          },
          {
            type: 'mc',
            statement: 'Em uma transformação isocórica de um gás, o trabalho realizado é nulo porque:',
            correct: 'não há variação de volume, e W = pΔV',
            wrong: [
              'a pressão não muda',
              'não há troca de calor',
              'a temperatura é constante',
            ],
            explanation: 'Trabalho de expansão exige mudança de volume; com V constante, ΔV = 0 e W = 0, mesmo que p varie.',
          },
        ];
      },
    },
    {
      id: 'fis-gas-primeira-lei',
      name: 'Primeira lei da termodinâmica para gases',
      description: 'Aplicar ΔU = Q - W e a convenção de sinais.',
      order: 202,
      prerequisites: ['fis-gas-transformacoes'],
      concepts: [
        ['Primeira lei da termodinâmica', '$\\Delta U = Q - W$, com W o trabalho realizado pelo gás', '$\\Delta U = Q + W$ para trabalho realizado pelo gás, somando em vez de subtrair'],
        ['Convenção de sinais da primeira lei', 'Q positivo se o gás recebe calor e W positivo se o gás realiza trabalho', 'Q positivo quando o gás cede calor ao ambiente'],
        ['Transformação isotérmica de gás ideal', '$\\Delta U = 0$, pois a energia interna depende de T', '$\\Delta U = Q$, pois a temperatura não muda'],
        ['Transformação isocórica', '$W = 0$ e $\\Delta U = Q$', '$Q = 0$ porque o volume não muda'],
      ],
      formulas: ['$\\Delta U = Q - W$'],
      apps: ({ randint }) => {
        const Q = randint(200, 500);
        const W = randint(50, 150);
        const dU = Q - W;
        const Q2 = randint(200, 500);
        const W2 = -randint(50, 150);
        const dU2 = Q2 - W2;
        return [
          {
            type: 'numeric',
            statement: `Um gás recebe ${Q} J de calor e realiza ${W} J de trabalho. Qual é a variação da energia interna, em joules?`,
            value: dU,
            explanation: `ΔU = Q - W = ${Q} - ${W} = ${dU} J.`,
          },
          {
            type: 'numeric',
            statement: `Um gás recebe ${Q2} J de calor e é comprimido, recebendo ${-W2} J de trabalho. Qual é a variação da energia interna, em joules?`,
            value: dU2,
            explanation: `Com trabalho realizado sobre o gás, W = ${W2} J: ΔU = Q - W = ${Q2} - (${W2}) = ${dU2} J.`,
          },
          {
            type: 'mc',
            statement: 'Na transformação isotérmica de um gás ideal, a energia interna não varia porque:',
            correct: 'a energia interna depende apenas da temperatura, que é constante',
            wrong: [
              'o calor recebido é nulo',
              'o trabalho realizado é nulo',
              'a pressão é constante',
            ],
            explanation: 'Para gás ideal, U depende só de T: isotérmica implica ΔU = 0 e, pela primeira lei, Q = W.',
          },
        ];
      },
    },
    {
      id: 'fis-gas-molar',
      name: 'Massa molar e número de Avogadro',
      description: 'Relacionar mol, massa molar, número de Avogadro e volume molar.',
      order: 203,
      prerequisites: ['fis-gas-primeira-lei'],
      concepts: [
        ['Massa molar', 'massa de um mol da substância, em g/mol', 'massa de uma única molécula, em gramas'],
        ['Número de Avogadro', '$6,02\\times10^{23}$ entidades por mol', 'número de mols contido em 1 grama de qualquer substância'],
        ['Densidade de gás ideal', '$\\rho = \\frac{p M}{R T}$, proporcional à pressão e à massa molar', '$\\rho = \\frac{p T}{R M}$, com temperatura no numerador'],
        ['Volume molar', 'nas CNTP, cerca de 22,4 L por mol para gás ideal', 'cerca de 1 L por mol, independente do gás'],
      ],
      apps: () => [
        {
          type: 'tf',
          statement: 'Nas CNTP, um mol de gás ideal ocupa aproximadamente 22,4 L.',
          answer: true,
          explanation: 'Com p = 1 atm e T = 273 K, V = nRT/p = 1·0,082·273/1 ≈ 22,4 L.',
        },
        {
          type: 'mc',
          statement: 'O número de Avogadro representa:',
          correct: 'o número de entidades em um mol: 6,02×10²³',
          wrong: [
            'a massa de um mol em gramas',
            'o número de mols em 1 litro de gás',
            'a constante universal dos gases ideais',
          ],
          explanation: 'Um mol contém 6,02×10²³ entidades (átomos, moléculas, íons), qualquer que seja a substância.',
        },
      ],
    },
    {
      id: 'fis-gas-teoria-cinetica',
      name: 'Teoria cinética dos gases',
      description: 'Interpretar pressão e temperatura no modelo microscópico.',
      order: 204,
      prerequisites: ['fis-gas-molar'],
      concepts: [
        ['Teoria cinética dos gases', 'a pressão resulta das colisões das moléculas com as paredes', 'a pressão resulta do peso das moléculas empilhadas no fundo'],
        ['Energia cinética média', 'proporcional à temperatura absoluta: $E_c \\propto T$', 'proporcional ao volume ocupado pelo gás'],
        ['Velocidade quadrática média', '$v_{rms} = \\sqrt{\\frac{3 R T}{M}}$, maior para gases mais leves a mesma T', 'maior para gases mais pesados a mesma temperatura'],
        ['Colisões moleculares', 'responsáveis pela troca de energia sem perdas no modelo ideal', 'perdas de energia em cada colisão, o que resfriaria o gás'],
      ],
      formulas: ['$v_{rms} = \\sqrt{\\frac{3 R T}{M}}$'],
      apps: () => [
        {
          type: 'tf',
          statement: 'À mesma temperatura, moléculas de hidrogênio têm velocidade quadrática média maior que as de oxigênio.',
          answer: true,
          explanation: 'v_rms ∝ 1/√M: o hidrogênio (M = 2 g/mol) é mais leve que o oxigênio (M = 32 g/mol).',
        },
        {
          type: 'numeric',
          statement: 'À mesma temperatura, quantas vezes a velocidade quadrática média do hidrogênio (M = 2 g/mol) é maior que a do oxigênio (M = 32 g/mol)?',
          value: 4,
          explanation: `v_rms ∝ 1/√M, logo v_H/v_O = √(M_O/M_H) = √(32/2) = √16 = 4.`,
        },
        {
          type: 'mc',
          statement: 'No modelo cinético, a pressão de um gás resulta:',
          correct: 'das colisões das moléculas com as paredes do recipiente',
          wrong: [
            'do peso das moléculas acumuladas no fundo',
            'da atração entre as moléculas',
            'da temperatura medida em graus Celsius',
          ],
          explanation: 'Cada colisão transfere momento às paredes; a taxa de transferência por área é a pressão.',
        },
      ],
    },
    {
      id: 'fis-gas-energia-interna',
      name: 'Energia interna e graus de liberdade',
      description: 'Relacionar energia interna, calor específico molar e graus de liberdade.',
      order: 205,
      prerequisites: ['fis-gas-teoria-cinetica'],
      concepts: [
        ['Energia interna de gás ideal', 'depende apenas da temperatura: $U = \\frac{3}{2} n R T$ para gás monoatômico', 'depende da pressão e do volume separadamente, mesmo a temperatura fixa'],
        ['Graus de liberdade moleculares', 'número de modos independentes de movimento das moléculas', 'número de mols do gás, medido em mols'],
        ['Gás monoatômico', '$C_V = \\frac{3}{2} R$, com três graus de liberdade de translação', '$C_V = \\frac{5}{2} R$, como se fosse diatômico'],
        ['Gás diatômico', '$C_V = \\frac{5}{2} R$ à temperatura ambiente, somando rotação', '$C_V = \\frac{3}{2} R$ sempre, ignorando a rotação'],
      ],
      formulas: ['$U = \\frac{3}{2} n R T$', '$C_V = \\frac{3}{2} R$ (monoatômico)'],
      apps: ({ pick }) => {
        const n = pick([1, 2]);
        const T = pick([300, 500]);
        const U = 1.5 * n * 8.31 * T;
        return [
          {
            type: 'tf',
            statement: 'Para um gás ideal, a energia interna depende apenas da temperatura.',
            answer: true,
            explanation: 'No gás ideal não há energia potencial de interação; toda a energia interna é cinética e depende só de T.',
          },
          {
            type: 'numeric',
            statement: `Qual é a energia interna de ${n} mol de gás monoatômico ideal a ${T} K, em joules? (use R = 8,31 J/(mol·K))`,
            value: Math.round(U * 1000) / 1000,
            explanation: `U = (3/2)nRT = 1,5·${n}·8,31·${T} = ${String(Math.round(U * 1000) / 1000).replace('.', ',')} J.`,
          },
          {
            type: 'mc',
            statement: 'Para um gás diatômico à temperatura ambiente, o calor específico molar a volume constante C_V vale:',
            correct: '5R/2, somando translação e rotação',
            wrong: [
              '3R/2, como no gás monoatômico',
              'R, contando apenas a translação',
              '7R/2, somando sempre a vibração',
            ],
            explanation: 'À temperatura ambiente, a diatômica tem 3 graus de translação e 2 de rotação: C_V = (5/2)R. A vibração só contribui em temperaturas altas.',
          },
        ];
      },
    },
    {
      id: 'fis-gas-adiabatica',
      name: 'Transformação adiabática',
      description: 'Analisar processos sem troca de calor e a lei de Poisson.',
      order: 206,
      prerequisites: ['fis-gas-energia-interna'],
      concepts: [
        ['Transformação adiabática', '$Q = 0$, com $\\Delta U = -W$', 'processo que troca calor sem realizar trabalho'],
        ['Lei de Poisson', '$p V^{\\gamma} = constante$, com $\\gamma = C_p/C_V$', '$p V = constante$, como se fosse isotérmica'],
        ['Resfriamento por expansão', 'na expansão adiabática o gás realiza trabalho às custas da energia interna e esfria', 'na expansão adiabática o gás esquenta porque o volume aumenta'],
        ['Compressão adiabática', 'comprime o gás aumentando sua temperatura, sem troca de calor', 'comprime sem aquecer, pois o calor não entra'],
      ],
      formulas: ['$p V^{\\gamma} = constante$', '$\\gamma = \\frac{C_p}{C_V}$'],
      apps: ({ randint }) => {
        const W = randint(50, 200);
        return [
          {
            type: 'mc',
            statement: 'Uma expansão adiabática de gás ideal, com realização de trabalho, provoca:',
            correct: 'queda de temperatura, pois a energia interna diminui',
            wrong: [
              'aumento de temperatura, pois o calor é injetado',
              'temperatura constante, pois não há troca de calor',
              'aumento de energia interna igual ao trabalho realizado',
            ],
            explanation: 'Com Q = 0, ΔU = -W; na expansão W > 0, então ΔU < 0 e a temperatura cai.',
          },
          {
            type: 'numeric',
            statement: `Um gás ideal se expande adiabaticamente realizando ${W} J de trabalho. Qual é a variação da energia interna, em joules?`,
            value: -W,
            explanation: `Q = 0, então ΔU = -W = -${W} J: a energia interna diminui.`,
          },
          {
            type: 'mc',
            statement: 'Uma compressão adiabática de um gás ideal:',
            correct: 'aumenta a temperatura, pois o trabalho sobre o gás aumenta a energia interna',
            wrong: [
              'não altera a temperatura, pois não há troca de calor',
              'reduz a temperatura, pois o volume diminui',
              'troca calor com o ambiente para manter a temperatura',
            ],
            explanation: 'Na compressão adiabática, Q = 0 e o trabalho é realizado sobre o gás (W < 0): ΔU = -W > 0, aquecendo-o.',
          },
        ];
      },
    },
    {
      id: 'fis-gas-ciclos',
      name: 'Ciclos termodinâmicos',
      description: 'Calcular trabalho e rendimento em ciclos no gráfico p × V.',
      order: 207,
      prerequisites: ['fis-gas-adiabatica'],
      concepts: [
        ['Ciclo termodinâmico completo', 'sequência que retorna ao estado inicial, com $\\Delta U = 0$ no ciclo completo', 'sequência que termina em temperatura maior que a inicial, pois há calor envolvido'],
        ['Trabalho no ciclo', 'área interna no gráfico p × V, com sinal positivo se o ciclo é horário', 'igual ao calor total recebido apenas quando o ciclo é anti-horário'],
        ['Rendimento de ciclo', '$\\eta = \\frac{W}{Q_{quente}}$, energia útil sobre calor recebido', '$\\eta = \\frac{Q_{quente}}{W}$, invertendo a razão'],
        ['Sentido do ciclo', 'horário indica máquina térmica; anti-horário, refrigerador', 'anti-horário indica máquina térmica que produz trabalho'],
      ],
      formulas: ['$\\eta = \\frac{W}{Q_{quente}}$', '$\\Delta U_{ciclo} = 0$'],
      apps: ({ pick }) => {
        const Qq = pick([100, 200, 400]);
        const W = Qq / 4;
        const eta = (W / Qq) * 100;
        return [
          {
            type: 'tf',
            statement: 'Em um ciclo termodinâmico completo, a variação da energia interna é nula.',
            answer: true,
            explanation: 'A energia interna é função de estado: voltando ao estado inicial, ΔU = 0.',
          },
          {
            type: 'numeric',
            statement: `Uma máquina térmica recebe ${Qq} J de calor da fonte quente e realiza ${W} J de trabalho por ciclo. Qual é o rendimento, em porcentagem?`,
            value: eta,
            explanation: `η = W/Q_quente = ${W}/${Qq} = 0,25 = ${eta}%.`,
          },
          {
            type: 'mc',
            statement: 'Em um ciclo termodinâmico completo, a variação de energia interna é nula porque:',
            correct: 'a energia interna é função de estado e o estado final é igual ao inicial',
            wrong: [
              'não há calor trocado no ciclo',
              'o trabalho é sempre nulo',
              'a temperatura final é maior que a inicial',
            ],
            explanation: 'ΔU depende só dos estados inicial e final; em um ciclo eles coincidem, então ΔU = 0 e W = Q líquido.',
          },
        ];
      },
    },
    {
      id: 'fis-gas-aplicacoes',
      name: 'Aplicações: motores, pneus e respiração',
      description: 'Explicar situações cotidianas com as leis dos gases.',
      order: 208,
      prerequisites: ['fis-gas-ciclos'],
      concepts: [
        ['Pneus e temperatura', 'a pressão aumenta com o aquecimento a volume quase constante', 'a pressão cai porque o ar esfria ao rodar'],
        ['Motor a combustão interna', 'ciclos com admissão, compressão, explosão e escape realizam trabalho', 'funciona porque a explosão ocorre em volume constante e temperatura constante'],
        ['Respiração', 'o diafragma aumenta o volume dos pulmões e a pressão interna cai, deixando o ar entrar', 'o pulmão puxa o ar com uma força muscular sem diferença de pressão'],
        ['Garrafa de gás', 'ao abrir, a expansão rápida do gás resfria o frasco', 'ao abrir, o gás esquenta porque a pressão diminui'],
      ],
      apps: () => [
        {
          type: 'mc',
          statement: 'Ao abrir uma garrafa de gás comprimido, o bocal fica frio porque:',
          correct: 'o gás realiza trabalho na expansão rápida, reduzindo sua energia interna',
          wrong: [
            'o gás recebe calor do ambiente instantaneamente',
            'a pressão aumenta dentro do bocal',
            'o ar externo esquenta o gás',
          ],
          explanation: 'A expansão é praticamente adiabática: W > 0, Q ≈ 0 e ΔU = -W < 0, então a temperatura cai.',
        },
        {
          type: 'mc',
          statement: 'Um pneu aquecido após rodar muito tempo tem pressão maior porque:',
          correct: 'a temperatura do ar aumenta e, a volume quase constante, a pressão cresce',
          wrong: [
            'a quantidade de ar no pneu aumenta durante o trajeto',
            'o volume do pneu diminui muito ao rodar',
            'a pressão diminui porque o ar esfria ao rodar',
          ],
          explanation: 'É a lei de Gay-Lussac aplicada: com V praticamente constante, p cresce junto com a temperatura absoluta do ar.',
        },
      ],
    },
  ],
};
