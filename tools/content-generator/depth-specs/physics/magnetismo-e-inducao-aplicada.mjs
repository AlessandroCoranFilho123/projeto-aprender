export default {
  discipline: 'physics',
  subject: 'magnetismo-e-inducao-aplicada',
  orderIndex: 18,
  title: 'Magnetismo e indução aplicados',
  description: 'Trilha completa de magnetismo e indução eletromagnética aplicados, do básico ao intermediário.',
  context: 'Campos magnéticos vêm de ímãs e correntes; a indução transforma movimento em eletricidade e alimenta geradores, motores e transformadores.',
  resources: [
    { title: 'Wikipédia — Magnetismo', url: 'https://pt.wikipedia.org/wiki/Magnetismo', kind: 'article' },
    { title: 'Wikipédia — Indução eletromagnética', url: 'https://pt.wikipedia.org/wiki/Indu%C3%A7%C3%A3o_eletromagn%C3%A9tica', kind: 'article' },
    { title: 'Wikipédia — Lei de Faraday', url: 'https://pt.wikipedia.org/wiki/Lei_de_Faraday', kind: 'article' },
  ],
  skills: [
    {
      id: 'fis-mag-ima-campo',
      name: 'Ímãs e campo magnético',
      description: 'Reconhecer polos, linhas de campo e a inseparabilidade dos polos.',
      order: 101,
      prerequisites: [],
      concepts: [
        ['Ímã', 'corpo com polos norte e sul que se atraem ou se repelem magneticamente', 'corpo que só atrai metais e nunca outros ímãs'],
        ['Campo magnético', 'região em que cargas em movimento ou ímãs sofrem força magnética, medida em tesla', 'região em que cargas paradas sentem força elétrica, medida em newtons'],
        ['Linhas de campo magnético', 'saem do polo norte e entram no polo sul fora do ímã', 'saem do polo sul e entram no polo norte fora do ímã'],
        ['Polos magnéticos', 'polos iguais se repelem e opostos se atraem', 'polos iguais se atraem, como cargas elétricas iguais'],
      ],
      formulas: ['$[B] = \\text{tesla (T)}$'],
      apps: () => [
        {
          type: 'mc',
          statement: 'Ao partir um ímã ao meio, obtém-se:',
          correct: 'dois ímãs, cada um com polos norte e sul',
          wrong: [
            'um polo norte e um polo sul isolados',
            'dois pedaços sem magnetismo',
            'dois ímãs só com o polo oposto ao original',
          ],
          explanation: 'Não existem monopolos magnéticos isolados: cada pedaço formado ganha seus próprios polos norte e sul.',
        },
        {
          type: 'mc',
          statement: 'O polo norte magnético de um ímã é a região em que, fora do ímã:',
          correct: 'as linhas de campo saem do material',
          wrong: [
            'as linhas de campo entram no material',
            'não existe campo magnético',
            'há apenas carga elétrica positiva concentrada',
          ],
          explanation: 'Por convenção, as linhas de campo magnético saem do polo norte e entram no polo sul, na região externa ao ímã.',
        },
        {
          type: 'tf',
          statement: 'Dentro de um ímã, as linhas de campo magnético vão do polo sul para o polo norte.',
          answer: true,
          explanation: 'As linhas de campo são fechadas: fora do ímã vão do norte ao sul; dentro, completam o laço do sul ao norte.',
        },
        {
          type: 'numeric',
          statement: 'Um ímã de laboratório produz um campo de 0,5 T, enquanto o campo magnético terrestre local é cerca de 5×10⁻⁵ T. Quantas vezes o campo do ímã é mais intenso que o terrestre?',
          value: Math.round(0.5 / 5e-5),
          explanation: `Razão = 0,5/(5×10⁻⁵) = 10⁴ = ${Math.round(0.5 / 5e-5)} vezes.`,
        },
      ],
    },
    {
      id: 'fis-mag-campo-condutor',
      name: 'Campo de condutores e bobinas',
      description: 'Determinar o campo gerado por fio reto, espira e solenoide.',
      order: 102,
      prerequisites: ['fis-mag-ima-campo'],
      concepts: [
        ['Campo de um fio reto', 'circunda o condutor, com linhas circulares e sentido dado pela regra da mão direita', 'aponta ao longo do fio, no mesmo sentido da corrente'],
        ['Regra da mão direita', 'polegar no sentido da corrente e dedos no sentido do campo', 'polegar no sentido do campo e dedos no sentido da corrente'],
        ['Campo de espira', 'no centro, perpendicular ao plano da espira, dado por $B = \\frac{\\mu_0 i}{2R}$', 'paralelo ao plano da espira, no sentido da corrente'],
        ['Solenoide', 'campo interno quase uniforme, $B = \\mu_0 n i$, como um ímã com norte e sul', 'campo interno nulo, com tudo concentrado fora da bobina'],
      ],
      formulas: ['$B = \\frac{\\mu_0 i}{2R}$ (centro da espira)', '$B = \\mu_0 n i$ (solenoide)'],
      apps: () => [
        {
          type: 'tf',
          statement: 'As linhas de campo magnético de um fio reto percorrido por corrente são círculos ao redor do condutor.',
          answer: true,
          explanation: 'Pela regra da mão direita, o campo é tangente a círculos centrados no fio, em planos perpendiculares a ele.',
        },
        {
          type: 'mc',
          statement: 'Para uma corrente que sobe em um fio vertical, a regra da mão direita indica que as linhas de campo magnético:',
          correct: 'formam círculos horizontais ao redor do fio',
          wrong: [
            'apontam ao longo do fio, no sentido da corrente',
            'apontam radialmente para fora do fio',
            'são nulas fora do fio',
          ],
          explanation: 'Com o polegar no sentido da corrente, os dedos giram em torno do fio: o campo é circular, perpendicular ao condutor.',
        },
        {
          type: 'mc',
          statement: 'No interior de um solenoide percorrido por corrente, o campo magnético é:',
          correct: 'quase uniforme e ao longo do eixo, como o de um ímã',
          wrong: [
            'nulo, pois as espiras se cancelam',
            'perpendicular ao eixo, saindo pelas paredes',
            'mais intenso fora da bobina',
          ],
          explanation: 'As espiras se somam no interior: B = μ₀ n i ao longo do eixo, com polos norte e sul nas extremidades.',
        },
        {
          type: 'numeric',
          statement: 'No centro de uma espira, o campo magnético é B para um raio R. Se o raio dobrar, mantendo a corrente, qual é a razão B\'/B entre os campos? (responda apenas com o número)',
          value: 0.5,
          explanation: 'B = μ₀i/(2R) é inversamente proporcional ao raio: com 2R, B\' = B/2, então B\'/B = 0,5.',
        },
      ],
    },
    {
      id: 'fis-mag-forca-carga',
      name: 'Força magnética sobre cargas',
      description: 'Calcular e orientar a força sobre cargas em movimento.',
      order: 103,
      prerequisites: ['fis-mag-campo-condutor'],
      concepts: [
        ['Força magnética sobre carga', '$F = |q| v B \\sin\\theta$, perpendicular a v e B', '$F = q v B$ sempre, ignorando o ângulo e o fato de que cargas paradas não sentem força'],
        ['Carga parada', 'não sofre força magnética, pois não há movimento', 'sofre força máxima, pois a carga é maior'],
        ['Regra da mão esquerda', 'indica o sentido da força para carga positiva', 'serve apenas para cargas negativas, que não obedecem à regra'],
        ['Carga negativa', 'inverte o sentido da força em relação à carga positiva', 'sofre força no mesmo sentido da carga positiva'],
      ],
      formulas: ['$F = |q| v B \\sin\\theta$'],
      apps: ({ randint, pick }) => {
        const q = pick([1, 2]);
        const v = randint(2, 10);
        const B = randint(1, 5);
        const F = q * v * B;
        return [
          {
            type: 'numeric',
            statement: `Uma carga de ${q} C move-se a ${v} m/s perpendicularmente a um campo magnético de ${B} T. Qual é o módulo da força magnética, em newtons?`,
            value: F,
            explanation: `F = |q| v B sen90° = ${q}·${v}·${B} = ${F} N.`,
          },
          {
            type: 'mc',
            statement: 'Uma carga elétrica em repouso dentro de um campo magnético:',
            correct: 'não sofre força magnética, pois não há movimento',
            wrong: [
              'sofre força magnética máxima',
              'sofre força elétrica mesmo sem campo elétrico',
              'é acelerada na direção do campo',
            ],
            explanation: 'A força magnética é proporcional à velocidade (F = |q|vB senθ); com v = 0, ela se anula.',
          },
          {
            type: 'mc',
            statement: 'Trocando uma carga positiva por uma negativa, mantendo a mesma velocidade e o mesmo campo magnético:',
            correct: 'o sentido da força se inverte, mantendo o módulo',
            wrong: [
              'a força se anula',
              'a força mantém o mesmo sentido',
              'o campo magnético também se inverte',
            ],
            explanation: 'F = q v × B: o sinal da carga inverte o vetor força, mas o módulo |q| v B senθ é o mesmo.',
          },
        ];
      },
    },
    {
      id: 'fis-mag-forca-condutor',
      name: 'Força sobre condutores',
      description: 'Calcular a força em fios percorridos por corrente dentro de campo magnético.',
      order: 104,
      prerequisites: ['fis-mag-forca-carga'],
      concepts: [
        ['Força sobre condutor', '$F = B i L \\sin\\theta$, perpendicular ao fio e ao campo', '$F = B i L$ sempre, mesmo com fio paralelo ao campo'],
        ['Condutor paralelo ao campo', 'força nula, pois o ângulo entre corrente e campo é zero', 'força máxima, pois toda a corrente aproveita o campo'],
        ['Regra da mão esquerda', 'permite achar o sentido da força dados B, i e a orientação do fio', 'só vale para ímãs permanentes, não para correntes'],
        ['Motor de corrente contínua', 'usa a força sobre espiras para gerar torque', 'usa a indução no rotor para gerar o movimento sem corrente'],
      ],
      formulas: ['$F = B i L \\sin\\theta$'],
      apps: ({ randint, pick }) => {
        const B = randint(1, 5);
        const i = randint(1, 10);
        const L = randint(1, 5);
        const F = B * i * L;
        const i2 = 2 * randint(1, 5);
        const F2 = (B * i2 * L) / 2;
        return [
          {
            type: 'numeric',
            statement: `Um condutor de ${L} m percorrido por ${i} A está perpendicular a um campo de ${B} T. Qual é o módulo da força magnética, em newtons?`,
            value: F,
            explanation: `F = B i L sen90° = ${B}·${i}·${L} = ${F} N.`,
          },
          {
            type: 'numeric',
            statement: `Um condutor de ${L} m percorrido por ${i2} A forma 30° com um campo magnético de ${B} T. Qual é o módulo da força magnética, em newtons?`,
            value: F2,
            explanation: `F = B i L sen30° = ${B}·${i2}·${L}·0,5 = ${F2} N.`,
          },
          {
            type: 'mc',
            statement: 'O motor de corrente contínua funciona porque:',
            correct: 'a força magnética sobre os lados da espira gera torque que a faz girar',
            wrong: [
              'a indução no rotor gera o movimento sem corrente',
              'o ímã do estator atrai o ferro do rotor, sem corrente',
              'a espira se aquece e gira por dilatação',
            ],
            explanation: 'A corrente na espira, imersa no campo do ímã, produz forças opostas nos lados, gerando torque; o comutador mantém o giro.',
          },
        ];
      },
    },
    {
      id: 'fis-mag-fluxo',
      name: 'Fluxo magnético',
      description: 'Calcular fluxo magnético e identificar situações de fluxo máximo e nulo.',
      order: 105,
      prerequisites: ['fis-mag-forca-condutor'],
      concepts: [
        ['Fluxo magnético', '$\\Phi = B A \\cos\\theta$, em webers', '$\\Phi = B A$ sempre, ignorando o ângulo com a área'],
        ['Unidade weber', 'equivalente a tesla vezes metro quadrado', 'equivalente a newton por metro'],
        ['Fluxo máximo', 'ocorre quando o campo é perpendicular à superfície e paralelo à normal', 'ocorre quando o campo é perpendicular à normal, atravessando a superfície de lado'],
        ['Fluxo nulo', 'ocorre quando o campo é paralelo ao plano da superfície, sem atravessá-la', 'ocorre quando a área é máxima e o campo perpendicular'],
      ],
      formulas: ['$\\Phi = B A \\cos\\theta$'],
      apps: ({ randint, pick }) => {
        const B = randint(1, 5);
        const A = randint(1, 5);
        const phi = B * A;
        const B2 = randint(1, 5);
        const A2 = 2 * randint(1, 5);
        const phi2 = (B2 * A2) / 2;
        return [
          {
            type: 'numeric',
            statement: `Um campo uniforme de ${B} T atravessa perpendicularmente uma área de ${A} m². Qual é o fluxo magnético, em webers?`,
            value: phi,
            explanation: `Φ = B A cos0° = ${B}·${A} = ${phi} Wb.`,
          },
          {
            type: 'numeric',
            statement: `Um campo uniforme de ${B2} T atravessa uma área de ${A2} m², formando 60° com a normal à superfície. Qual é o fluxo magnético, em webers?`,
            value: phi2,
            explanation: `Φ = B A cos60° = ${B2}·${A2}·0,5 = ${phi2} Wb.`,
          },
          {
            type: 'mc',
            statement: 'O fluxo magnético através de uma superfície é nulo quando:',
            correct: 'o campo é paralelo ao plano da superfície, perpendicular à normal',
            wrong: [
              'o campo é perpendicular à superfície',
              'a área da superfície é máxima',
              'o campo e a normal são paralelos entre si',
            ],
            explanation: 'Φ = B A cosθ, com θ entre campo e normal: θ = 90° dá cosθ = 0, ou seja, fluxo nulo.',
          },
        ];
      },
    },
    {
      id: 'fis-mag-inducao-conceitos',
      name: 'Indução eletromagnética',
      description: 'Reconhecer quando surge corrente induzida e de que depende.',
      order: 106,
      prerequisites: ['fis-mag-fluxo'],
      concepts: [
        ['Indução eletromagnética', 'aparece f.e.m. quando o fluxo magnético varia através de um circuito', 'a corrente induzida aparece mesmo com fluxo constante, desde que exista campo magnético'],
        ['Corrente induzida', 'surge em circuito fechado quando o fluxo varia e depende da resistência', 'surge em circuito aberto, pois não precisa de caminho fechado'],
        ['Experiência de Faraday', 'mostra corrente induzida ao mover ímã ou variar corrente na bobina vizinha', 'mostra atração elétrica entre duas bobinas paradas sem variação'],
        ['F.e.m. induzida', 'igual à taxa de variação do fluxo, com sinal dado por Lenz', 'igual ao fluxo acumulado, sem depender do tempo'],
      ],
      apps: () => [
        {
          type: 'tf',
          statement: 'Mover um ímã para dentro de uma bobina fechada gera corrente induzida.',
          answer: true,
          explanation: 'O movimento altera o fluxo magnético na bobina, induzindo f.e.m. e corrente no circuito fechado.',
        },
        {
          type: 'mc',
          statement: 'Para surgir corrente induzida em uma espira, é necessário:',
          correct: 'circuito fechado e variação do fluxo magnético através dele',
          wrong: [
            'apenas um campo magnético constante',
            'circuito aberto e ímã parado',
            'apenas um ímã próximo, mesmo sem movimento',
          ],
          explanation: 'A indução exige variação de fluxo (ímã em movimento, corrente variável...) e um caminho fechado para a corrente.',
        },
        {
          type: 'mc',
          statement: 'Aproximar e afastar um ímã de uma bobina fechada produzem correntes induzidas:',
          correct: 'de sentidos opostos, pois as variações de fluxo têm sentidos opostos',
          wrong: [
            'de mesmo sentido, pois o ímã é o mesmo',
            'nulas, pois o ímã é permanente',
            'que dependem apenas da massa do ímã',
          ],
          explanation: 'Pela lei de Lenz, a corrente se opõe à variação: aproximar (fluxo crescente) e afastar (fluxo decrescente) geram correntes opostas.',
        },
      ],
    },
    {
      id: 'fis-mag-lei-faraday',
      name: 'Lei de Faraday',
      description: 'Calcular f.e.m. induzida pela variação de fluxo.',
      order: 201,
      prerequisites: ['fis-mag-inducao-conceitos'],
      concepts: [
        ['Lei de Faraday', '$\\varepsilon = -\\frac{\\Delta\\Phi}{\\Delta t}$ (em módulo, ΔΦ/Δt)', 'ε = ΔΦ·Δt, multiplicando pelo intervalo de tempo'],
        ['F.e.m. proporcional à variação', 'depende da rapidez de variação do fluxo, não do valor absoluto', 'depende do fluxo total, mesmo constante'],
        ['Espira de N voltas', 'ε = N ΔΦ/Δt, multiplicando pela quantidade de espiras', 'ε = ΔΦ/(N Δt), dividindo pelo número de espiras'],
        ['Gráfico Φ × t', 'a inclinação da curva dá a f.e.m. induzida', 'a área sob a curva dá a f.e.m. induzida'],
      ],
      formulas: ['$\\varepsilon = N \\frac{\\Delta\\Phi}{\\Delta t}$'],
      apps: ({ randint, pick }) => {
        const N = randint(1, 5);
        const dt = pick([2, 4, 5]);
        const k = randint(1, 10);
        const dPhi = k * dt;
        const fem = N * k;
        const A = 2;
        const dB = pick([2, 4]);
        const dte = pick([2, 4]);
        const fem2 = (A * dB) / dte;
        return [
          {
            type: 'numeric',
            statement: `Uma bobina de ${N} espiras sofre variação de fluxo de ${dPhi} Wb em ${dt} s. Qual é a f.e.m. induzida média, em volts?`,
            value: fem,
            explanation: `|ε| = N ΔΦ/Δt = ${N}·${dPhi}/${dt} = ${fem} V.`,
          },
          {
            type: 'numeric',
            statement: `Uma espira única de área ${A} m² está imersa em um campo perpendicular que varia ${dB} T em ${dte} s. Qual é a f.e.m. induzida média, em volts?`,
            value: fem2,
            explanation: `ΔΦ = A·ΔB = ${A}·${dB} = ${A * dB} Wb; |ε| = ΔΦ/Δt = ${A * dB}/${dte} = ${fem2} V.`,
          },
          {
            type: 'mc',
            statement: 'No gráfico Φ × t de um circuito, a f.e.m. induzida em um instante corresponde:',
            correct: 'à inclinação da curva Φ × t, em módulo',
            wrong: [
              'à área sob a curva',
              'ao valor de Φ naquele instante',
              'à curvatura da curva',
            ],
            explanation: '|ε| = |dΦ/dt| é a taxa de variação do fluxo, ou seja, a inclinação da tangente ao gráfico Φ × t.',
          },
        ];
      },
    },
    {
      id: 'fis-mag-lei-lenz',
      name: 'Lei de Lenz',
      description: 'Determinar o sentido da corrente induzida e aplicar o freio magnético.',
      order: 202,
      prerequisites: ['fis-mag-lei-faraday'],
      concepts: [
        ['Lei de Lenz', 'a corrente induzida se opõe à variação do fluxo que a gerou', 'a corrente induzida reforça a variação do fluxo, para acelerar o processo'],
        ['Aplicação de Lenz', 'polaridade e sentido da corrente induzida dependem do aumento ou da diminuição do fluxo', 'a corrente induzida tem sempre o sentido do campo externo, independentemente da variação'],
        ['Freio magnético', 'correntes induzidas dissipam energia e freiam o movimento relativo', 'aceleram o ímã porque a corrente induzida o atrai sempre'],
        ['Sentido da corrente em espira', 'se o fluxo aumenta, a corrente cria campo contrário; se diminui, campo a favor', 'a corrente sempre cria campo contrário, mesmo quando o fluxo diminui'],
      ],
      apps: () => [
        {
          type: 'tf',
          statement: 'Uma corrente induzida cria campo magnético que se opõe à variação do fluxo.',
          answer: true,
          explanation: 'É exatamente o que diz a lei de Lenz, consequência da conservação da energia.',
        },
        {
          type: 'mc',
          statement: 'Um ímã se aproxima de uma espira com o polo norte voltado para ela. A corrente induzida cria, na face voltada ao ímã, um polo:',
          correct: 'norte, para repelir o ímã e opor-se ao aumento do fluxo',
          wrong: [
            'sul, para atrair o ímã',
            'nulo, pois o fluxo ainda não mudou',
            'norte apenas se a espira estiver aberta',
          ],
          explanation: 'Lenz: a corrente induzida se opõe ao aumento do fluxo, gerando um polo norte defronte ao polo norte que se aproxima.',
        },
        {
          type: 'mc',
          statement: 'O freio magnético funciona porque as correntes induzidas em uma chapa metálica:',
          correct: 'dissipam energia e geram força oposta ao movimento relativo',
          wrong: [
            'atraem o ímã sempre no sentido do movimento',
            'não geram força, apenas calor',
            'só existem quando o ímã está parado',
          ],
          explanation: 'O movimento relativo induz correntes (Foucault) cujo campo se opõe à variação de fluxo: surge uma força de frenagem que dissipa energia.',
        },
      ],
    },
    {
      id: 'fis-mag-transformadores',
      name: 'Transformadores',
      description: 'Aplicar a relação de espiras e distinguir elevador de abaixador.',
      order: 203,
      prerequisites: ['fis-mag-lei-lenz'],
      concepts: [
        ['Transformador', 'dois enrolamentos acoplados por núcleo que trocam energia por indução mútua', 'dispositivo que transfere energia elétrica por contato direto entre os fios'],
        ['Relação de espiras', '$\\frac{U_1}{U_2} = \\frac{N_1}{N_2}$', '$\\frac{U_1}{U_2} = \\frac{N_2}{N_1}$, invertendo a razão'],
        ['Transformador elevador', 'tem mais espiras no secundário e eleva a tensão', 'eleva a tensão com menos espiras no secundário'],
        ['Potência no transformador ideal', '$P_1 = P_2$, com corrente inversamente proporcional à tensão', 'a potência se multiplica com a tensão, elevando a energia'],
      ],
      formulas: ['$\\frac{U_1}{U_2} = \\frac{N_1}{N_2}$', '$P_1 = P_2$'],
      apps: ({ randint, pick }) => {
        const N1 = pick([10, 20]);
        const k = pick([2, 5]);
        const N2 = N1 * k;
        const U1 = pick([110, 220]);
        const U2 = U1 * k;
        const i2 = randint(1, 5);
        const i1 = i2 * k;
        return [
          {
            type: 'numeric',
            statement: `Um transformador tem ${N1} espiras no primário e ${N2} no secundário. Se o primário recebe ${U1} V, qual é a tensão no secundário, em volts?`,
            value: U2,
            explanation: `U₁/U₂ = N₁/N₂, logo U₂ = ${U1}·${N2}/${N1} = ${U2} V.`,
          },
          {
            type: 'numeric',
            statement: `Um transformador ideal de ${N1} espiras no primário e ${N2} no secundário é percorrido por ${i1} A no primário. Qual é a corrente no secundário, em ampères?`,
            value: i2,
            explanation: `P₁ = P₂: U₁i₁ = U₂i₂ e U₁/U₂ = N₁/N₂, logo i₂ = i₁·N₁/N₂ = ${i1}·${N1}/${N2} = ${i2} A.`,
          },
          {
            type: 'mc',
            statement: 'Um transformador não funciona alimentado por corrente contínua constante porque:',
            correct: 'sem variação do fluxo no núcleo, não há f.e.m. induzida no secundário',
            wrong: [
              'o núcleo de ferro bloqueia a corrente contínua',
              'a corrente contínua é fraca demais',
              'o transformador só funciona com ímãs permanentes',
            ],
            explanation: 'O transformador depende de indução mútua: só a variação de fluxo (corrente alternada) induz tensão no secundário.',
          },
        ];
      },
    },
    {
      id: 'fis-mag-geradores-motores',
      name: 'Geradores e motores elétricos',
      description: 'Distinguir os dois sentidos de conversão de energia.',
      order: 204,
      prerequisites: ['fis-mag-transformadores'],
      concepts: [
        ['Gerador eletromagnético', 'converte energia mecânica em elétrica por indução', 'converte energia elétrica em mecânica, como o motor'],
        ['Motor elétrico', 'converte energia elétrica em mecânica pela força sobre condutores', 'converte energia mecânica em elétrica pela indução'],
        ['Corrente alternada no gerador', 'a rotação de espira em campo dá corrente alternada', 'a rotação gera corrente contínua constante sem comutação'],
        ['Alternador e dínamo', 'alternador produz corrente alternada; dínamo usa comutador para contínua', 'dínamo produz alternada e alternador produz contínua'],
      ],
      apps: () => [
        {
          type: 'tf',
          statement: 'Um gerador converte energia mecânica em energia elétrica.',
          answer: true,
          explanation: 'O movimento do rotor em campo magnético induz f.e.m., transformando energia mecânica em elétrica.',
        },
        {
          type: 'mc',
          statement: 'O alternador e o dínamo diferem porque:',
          correct: 'o alternador gera corrente alternada; o dínamo usa comutador e gera contínua',
          wrong: [
            'o dínamo gera alternada e o alternador contínua',
            'o alternador usa ímã permanente e o dínamo, eletroímã',
            'os dois geram apenas corrente contínua',
          ],
          explanation: 'No dínamo, o comutador retifica a corrente a cada meia volta; no alternador, anéis coletores mantêm a corrente alternada.',
        },
        {
          type: 'mc',
          statement: 'Em uma usina hidrelétrica, a energia se converte na sequência:',
          correct: 'potencial gravitacional da água → cinética da turbina → elétrica no gerador',
          wrong: [
            'elétrica → cinética → potencial gravitacional',
            'cinética da água → térmica → elétrica',
            'potencial da água → elétrica direta, sem turbina',
          ],
          explanation: 'A água cai convertendo energia potencial em cinética, move a turbina e o gerador converte o movimento em energia elétrica.',
        },
      ],
    },
    {
      id: 'fis-mag-particulas',
      name: 'Movimento de cargas em campo magnético',
      description: 'Calcular o raio da trajetória circular e interpretar aceleradores.',
      order: 205,
      prerequisites: ['fis-mag-geradores-motores'],
      concepts: [
        ['Movimento circular de cargas', 'carga perpendicular a B descreve círculo de raio $R = \\frac{m v}{|q| B}$', 'carga perpendicular a B segue em linha reta com velocidade constante'],
        ['Raio da trajetória', 'cresce com a massa e a velocidade e diminui com carga e campo', 'cresce com a carga e o campo, diminuindo com a velocidade'],
        ['Acelerador de partículas', 'usa campos elétricos para acelerar e magnéticos para guiar', 'usa apenas campos magnéticos, pois eles realizam trabalho sobre a carga'],
        ['Força magnética não realiza trabalho', 'por ser perpendicular à velocidade, só muda a direção', 'aumenta a energia cinética da partícula a cada volta'],
      ],
      formulas: ['$R = \\frac{m v}{|q| B}$'],
      apps: ({ randint, pick }) => {
        const m = randint(1, 5);
        const v = randint(2, 10);
        const q = 1;
        const B = 1;
        const R = (m * v) / (q * B);
        const m2 = pick([4, 8]);
        const v2 = randint(2, 10);
        const q2 = 2;
        const B2 = 2;
        const R2 = (m2 * v2) / (q2 * B2);
        return [
          {
            type: 'numeric',
            statement: `Uma partícula de massa ${m} kg e carga ${q} C entra com velocidade de ${v} m/s perpendicularmente a um campo de ${B} T. Qual é o raio da trajetória circular, em metros?`,
            value: R,
            explanation: `R = m v/(|q| B) = ${m}·${v}/(${q}·${B}) = ${R} m.`,
          },
          {
            type: 'numeric',
            statement: `Uma partícula de massa ${m2} kg e carga ${q2} C entra com velocidade de ${v2} m/s perpendicularmente a um campo de ${B2} T. Qual é o raio da trajetória circular, em metros?`,
            value: R2,
            explanation: `R = m v/(|q| B) = ${m2}·${v2}/(${q2}·${B2}) = ${R2} m.`,
          },
          {
            type: 'mc',
            statement: 'A força magnética sobre uma carga em movimento não realiza trabalho porque:',
            correct: 'é perpendicular à velocidade, mudando apenas a direção',
            wrong: [
              'seu módulo é sempre nulo',
              'a carga não se desloca ao longo do círculo',
              'o campo magnético anula a força resultante',
            ],
            explanation: 'Como F é perpendicular a v a cada instante, a potência F·v é nula: a energia cinética não muda, só a direção.',
          },
        ];
      },
    },
    {
      id: 'fis-mag-espectrometro',
      name: 'Espectrômetro de massa',
      description: 'Explicar a separação de íons por carga/massa.',
      order: 206,
      prerequisites: ['fis-mag-particulas'],
      concepts: [
        ['Espectrômetro de massa', 'separa íons pela razão carga/massa usando campos elétrico e magnético', 'separa íons apenas pela cor do feixe'],
        ['Selecionador de velocidades', 'combina E e B para manter v = E/B sem desvio', 'usa apenas campo magnético e por isso não seleciona velocidade'],
        ['Detecção por raio', 'íons mais pesados descrevem raio maior com mesma velocidade', 'íons mais pesados descrevem raio menor com mesma velocidade'],
        ['Aplicações', 'identifica isótopos, analisa amostras e mede massas moleculares', 'mede apenas a temperatura dos íons'],
      ],
      formulas: ['$v = \\frac{E}{B}$', '$R = \\frac{m v}{q B}$'],
      apps: ({ pick }) => {
        const E = pick([100, 200]);
        const B = pick([2, 5]);
        const v = E / B;
        return [
          {
            type: 'tf',
            statement: 'No espectrômetro de massa, com a mesma velocidade e carga, um íon mais pesado descreve raio maior.',
            answer: true,
            explanation: 'Como R = m v/(qB), o raio é proporcional à massa para v, q e B fixos.',
          },
          {
            type: 'numeric',
            statement: `No selecionador de velocidades de um espectrômetro de massa, o campo elétrico vale ${E} V/m e o magnético ${B} T. Qual é a velocidade selecionada, em m/s?`,
            value: v,
            explanation: `Equilíbrio das forças: qE = qvB, logo v = E/B = ${E}/${B} = ${v} m/s.`,
          },
          {
            type: 'mc',
            statement: 'No espectrômetro de massa, íons com a mesma carga e velocidade são separados porque:',
            correct: 'o raio da trajetória é proporcional à massa, R = mv/(qB)',
            wrong: [
              'a velocidade depende da massa',
              'o campo elétrico separa os íons pela cor',
              'íons mais pesados descrevem raio menor',
            ],
            explanation: 'Após o selecionador, todos entram com a mesma v: como R ∝ m, cada massa descreve um raio diferente e atinge o detector em posições distintas.',
          },
        ];
      },
    },
    {
      id: 'fis-mag-aplicacoes-cotidianas',
      name: 'Aplicações cotidianas do magnetismo',
      description: 'Reconhecer magnetismo em alto-falantes, cartões, maglev e bússola.',
      order: 207,
      prerequisites: ['fis-mag-espectrometro'],
      concepts: [
        ['Alto-falante', 'usa força magnética em bobina móvel para vibrar o cone', 'usa indução no ímã para gerar o som diretamente'],
        ['Cartão magnético', 'armazena informação em faixas magnetizáveis lidas pelo leitor', 'armazena dados em chips ópticos que usam luz'],
        ['Trem maglev', 'levita e se move por forças entre eletroímãs, reduzindo atrito', 'usa atrito reduzido com rodas de borracha especial'],
        ['Bússola', 'a agulha se alinha ao campo magnético terrestre', 'aponta sempre para o polo sul geográfico, por definição'],
      ],
      apps: () => [
        {
          type: 'tf',
          statement: 'A bússola se orienta pelo campo magnético terrestre.',
          answer: true,
          explanation: 'A agulha imantada gira até se alinhar com o campo magnético da Terra.',
        },
        {
          type: 'mc',
          statement: 'Em um alto-falante, o som é produzido quando:',
          correct: 'a bobina móvel, percorrida por corrente variável, sofre força e faz o cone vibrar',
          wrong: [
            'o ímã induz o som diretamente no ar',
            'o cone é aquecido e se expande',
            'uma corrente constante empurra o cone uma única vez',
          ],
          explanation: 'A corrente de áudio na bobina, dentro do campo do ímã, gera força oscilante; o cone acoplado vibra e produz ondas sonoras.',
        },
        {
          type: 'mc',
          statement: 'O trem maglev se move com pouco atrito porque:',
          correct: 'levita sobre eletroímãs, sem contato com os trilhos',
          wrong: [
            'usa rodas de borracha especial',
            'tem atrito grande, mas compensado pela potência',
            'usa apenas a gravidade para deslizar',
          ],
          explanation: 'A levitação magnética elimina o contato mecânico com os trilhos, reduzindo drasticamente o atrito.',
        },
      ],
    },
    {
      id: 'fis-mag-motor-dc',
      name: 'Motor de corrente contínua',
      description: 'Entender comutador, torque e a força em espiras.',
      order: 208,
      prerequisites: ['fis-mag-aplicacoes-cotidianas'],
      concepts: [
        ['Comutador', 'inverte a corrente na espira a cada meia volta para manter o torque', 'mantém a corrente fixa e por isso o motor para após meia volta'],
        ['Torque magnético', '$\\tau = B i A \\sin\\theta$ em espira plana', '$\\tau = B i A$ sempre, independente da orientação'],
        ['Espira e campo', 'o torque é máximo quando o plano da espira é paralelo ao campo', 'o torque é máximo quando a espira está perpendicular ao campo'],
        ['Escovas', 'fazem contato elétrico com o comutador girante', 'fixam o ímã do estator ao rotor'],
      ],
      formulas: ['$\\tau = B i A \\sin\\theta$'],
      apps: ({ randint }) => {
        const B = randint(1, 5);
        const i = randint(1, 10);
        const A = randint(1, 5);
        const tau = B * i * A;
        return [
          {
            type: 'tf',
            statement: 'O comutador de um motor de corrente contínua inverte o sentido da corrente na espira a cada meia volta.',
            answer: true,
            explanation: 'Sem essa inversão, o torque mudaria de sentido e o rotor apenas oscilaria em torno do equilíbrio.',
          },
          {
            type: 'numeric',
            statement: `Uma espira de área ${A} m² é percorrida por ${i} A e está com o plano paralelo a um campo de ${B} T (θ = 90° entre a normal e o campo). Qual é o módulo do torque magnético, em N·m?`,
            value: tau,
            explanation: `τ = B i A sen90° = ${B}·${i}·${A} = ${tau} N·m.`,
          },
          {
            type: 'mc',
            statement: 'O torque magnético sobre a espira do motor é máximo quando:',
            correct: 'o plano da espira é paralelo ao campo magnético',
            wrong: [
              'o plano da espira é perpendicular ao campo',
              'a corrente na espira é nula',
              'a normal da espira é paralela ao campo',
            ],
            explanation: 'τ = B i A senθ, com θ entre a normal e B: senθ é máximo quando θ = 90°, isto é, plano da espira paralelo ao campo.',
          },
        ];
      },
    },
    {
      id: 'fis-mag-eletroima',
      name: 'Eletroímãs e aplicações industriais',
      description: 'Explicar o funcionamento e o controle de eletroímãs.',
      order: 209,
      prerequisites: ['fis-mag-motor-dc'],
      concepts: [
        ['Eletroímã', 'bobina com núcleo de ferro que produz campo magnético controlado pela corrente', 'ímã permanente que não depende de corrente'],
        ['Núcleo de ferro', 'concentra as linhas de campo e intensifica o magnetismo', 'isola o campo magnético, reduzindo sua intensidade'],
        ['Controle da intensidade', 'aumenta com corrente, número de espiras e material do núcleo', 'aumenta com a resistência da bobina, reduzindo a corrente'],
        ['Aplicações industriais', 'usado em guindastes, relés, campainhas e motores', 'usado apenas em bússolas, pois precisa de campo fraco'],
      ],
      formulas: ['$B = \\mu_0 n i$ (com núcleo de ar)'],
      apps: ({ pick }) => {
        const k1 = pick([2, 3]);
        const k2 = pick([2, 4]);
        return [
          {
            type: 'tf',
            statement: 'Em um eletroímã, desligar a corrente elimina praticamente o campo magnético.',
            answer: true,
            explanation: 'Sem corrente não há campo gerado pela bobina; o núcleo de ferro pode reter magnetismo residual, mas ele é pequeno.',
          },
          {
            type: 'mc',
            statement: 'O núcleo de ferro em um eletroímã:',
            correct: 'concentra as linhas de campo e intensifica o magnetismo',
            wrong: [
              'isola o campo, reduzindo sua intensidade',
              'impede o campo de existir fora da bobina',
              'torna o campo permanente depois de desligar a corrente',
            ],
            explanation: 'O ferro tem alta permeabilidade magnética: as linhas de campo se concentram nele, aumentando B para a mesma corrente.',
          },
          {
            type: 'mc',
            statement: 'A intensidade do campo de um eletroímã aumenta quando:',
            correct: 'aumentam a corrente, o número de espiras ou a permeabilidade do núcleo',
            wrong: [
              'aumenta a resistência da bobina',
              'diminui a corrente',
              'se retira o núcleo de ferro',
            ],
            explanation: 'B = μ n i: campo proporcional à corrente, à densidade de espiras e à permeabilidade do material do núcleo.',
          },
          {
            type: 'numeric',
            statement: `Em um eletroímã, a corrente é multiplicada por ${k1} e a densidade de espiras por ${k2}. Por qual fator o campo magnético se multiplica? (responda apenas com o número)`,
            value: k1 * k2,
            explanation: `B = μ₀ n i é proporcional ao produto n·i: fator = ${k1}·${k2} = ${k1 * k2}.`,
          },
        ];
      },
    },
  ],
};
