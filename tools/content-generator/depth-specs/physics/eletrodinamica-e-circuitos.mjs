export default {
  discipline: 'physics',
  subject: 'eletrodinamica-e-circuitos',
  orderIndex: 17,
  title: 'Eletrodinâmica e circuitos',
  description: 'Trilha completa de eletrodinâmica e circuitos, do básico ao intermediário.',
  context: 'Corrente, tensão e resistência descrevem circuitos; leis de Ohm e Kirchhoff permitem analisar desde lâmpadas até instalações residenciais.',
  resources: [
    { title: 'Wikipédia — Corrente elétrica', url: 'https://pt.wikipedia.org/wiki/Corrente_el%C3%A9trica', kind: 'article' },
    { title: 'Wikipédia — Circuito elétrico', url: 'https://pt.wikipedia.org/wiki/Circuito_el%C3%A9trico', kind: 'article' },
    { title: 'Wikipédia — Leis de Kirchhoff', url: 'https://pt.wikipedia.org/wiki/Leis_de_Kirchhoff', kind: 'article' },
  ],
  skills: [
    {
      id: 'fis-el-corrente',
      name: 'Corrente elétrica',
      description: 'Definir corrente, sentido convencional e distinguir corrente contínua de alternada.',
      order: 101,
      prerequisites: [],
      concepts: [
        ['Corrente elétrica', '$i = \\Delta Q/\\Delta t$, fluxo ordenado de carga, em ampères', 'velocidade dos elétrons, medida em metros por segundo'],
        ['Sentido convencional', 'oposto ao movimento dos elétrons, do polo positivo para o negativo no circuito externo', 'mesmo sentido do movimento dos elétrons, por convenção'],
        ['Corrente contínua', 'sentido constante, como em pilhas e baterias', 'corrente que inverte o sentido 60 vezes por segundo'],
        ['Corrente alternada', 'sentido que se inverte periodicamente, como na rede elétrica', 'corrente de sentido fixo fornecida por baterias'],
      ],
      formulas: ['$i = \\frac{\\Delta Q}{\\Delta t}$'],
      apps: ({ randint }) => {
        const i = randint(1, 10);
        const t = randint(2, 10);
        const Q = i * t;
        return [
          {
            type: 'numeric',
            statement: `Uma carga de ${Q} C atravessa a seção de um condutor em ${t} s. Qual é a intensidade da corrente, em ampères?`,
            value: i,
            explanation: `i = ΔQ/Δt = ${Q}/${t} = ${i} A.`,
          },
          {
            type: 'numeric',
            statement: `Uma corrente de ${i} A percorre um condutor por ${t} s. Qual é a carga que atravessa a seção, em coulombs?`,
            value: Q,
            explanation: `i = ΔQ/Δt, logo ΔQ = i·Δt = ${i}·${t} = ${Q} C.`,
          },
          {
            type: 'mc',
            statement: 'O sentido convencional da corrente elétrica é:',
            correct: 'do polo positivo para o negativo no circuito externo, oposto ao movimento dos elétrons',
            wrong: [
              'o mesmo sentido do movimento dos elétrons',
              'do polo negativo para o positivo, sempre',
              'alternado, independentemente do tipo de corrente',
            ],
            explanation: 'Por convenção, a corrente segue o fluxo de cargas positivas; nos condutores metálicos os elétrons se movem em sentido oposto.',
          },
        ];
      },
    },
    {
      id: 'fis-el-resistencia-ohm',
      name: 'Resistência e Lei de Ohm',
      description: 'Aplicar as duas leis de Ohm e distinguir resistores ôhmicos.',
      order: 102,
      prerequisites: ['fis-el-corrente'],
      concepts: [
        ['Resistência elétrica', 'oposição à passagem de corrente, medida em ohms', 'capacidade de armazenar carga, medida em farads'],
        ['Primeira lei de Ohm', '$U = R i$ para resistores ôhmicos', '$U = i/R$, dividindo a corrente pela resistência'],
        ['Resistor ôhmico', 'resistência constante, com U proporcional a i', 'resistência que aumenta com a corrente em toda a faixa'],
        ['Segunda lei de Ohm', '$R = \\rho L/A$, dependendo do material, comprimento e área', '$R = \\rho A/L$, invertendo área e comprimento'],
      ],
      formulas: ['$U = R i$', '$R = \\frac{\\rho L}{A}$'],
      apps: ({ randint }) => {
        const R = randint(2, 50);
        const i = randint(1, 10);
        const U = R * i;
        return [
          {
            type: 'numeric',
            statement: `Um resistor de ${R} Ω é percorrido por uma corrente de ${i} A. Qual é a tensão sobre ele, em volts?`,
            value: U,
            explanation: `U = R i = ${R}·${i} = ${U} V.`,
          },
          {
            type: 'numeric',
            statement: `Um resistor de ${R} Ω está submetido a uma tensão de ${U} V. Qual é a corrente que o percorre, em ampères?`,
            value: i,
            explanation: `U = R i, logo i = U/R = ${U}/${R} = ${i} A.`,
          },
          {
            type: 'mc',
            statement: 'A segunda lei de Ohm, R = ρL/A, indica que a resistência de um fio:',
            correct: 'aumenta com o comprimento e diminui com a área da seção transversal',
            wrong: [
              'independe do material do fio',
              'aumenta com a área e diminui com o comprimento',
              'depende apenas da tensão aplicada',
            ],
            explanation: 'R é proporcional ao comprimento L e à resistividade ρ, e inversamente proporcional à área A.',
          },
        ];
      },
    },
    {
      id: 'fis-el-potencia',
      name: 'Potência elétrica e efeito Joule',
      description: 'Calcular potência, energia e calor dissipado em resistores.',
      order: 103,
      prerequisites: ['fis-el-resistencia-ohm'],
      concepts: [
        ['Potência elétrica', '$P = U i$, em watts', '$P = U/i$, dividindo tensão por corrente'],
        ['Efeito Joule', 'conversão de energia elétrica em calor no resistor: $P = R i^2$', 'resfriamento do resistor quando passa corrente'],
        ['Energia elétrica', '$E = P \\Delta t$, consumida ao longo do tempo', 'igual à potência, independentemente do tempo'],
        ['Relação P = U²/R', 'útil quando a tensão é conhecida e constante', 'P = U²R, multiplicando pela resistência'],
      ],
      formulas: ['$P = U i$', '$P = R i^2$', '$P = \\frac{U^2}{R}$'],
      apps: ({ randint, pick }) => {
        const P = randint(100, 1000);
        const t = randint(1, 10);
        const E = P * t;
        const U = pick([12, 24, 110, 220]);
        const i = randint(1, 10);
        return [
          {
            type: 'numeric',
            statement: `Um aparelho de ${P} W funciona por ${t} h. Qual é o consumo de energia, em Wh?`,
            value: E,
            explanation: `E = P·Δt = ${P}·${t} = ${E} Wh.`,
          },
          {
            type: 'numeric',
            statement: `Um aparelho ligado a ${U} V é percorrido por ${i} A. Qual é a sua potência, em watts?`,
            value: U * i,
            explanation: `P = U i = ${U}·${i} = ${U * i} W.`,
          },
          {
            type: 'mc',
            statement: 'O efeito Joule em um resistor corresponde a:',
            correct: 'conversão de energia elétrica em calor, com potência proporcional a R i²',
            wrong: [
              'resfriamento do resistor quando passa corrente',
              'armazenamento de carga no resistor',
              'aumento da resistência sem dissipação de energia',
            ],
            explanation: 'A passagem de corrente dissipa energia no resistor na forma de calor: P = R i².',
          },
        ];
      },
    },
    {
      id: 'fis-el-circuitos-serie',
      name: 'Circuitos em série',
      description: 'Analisar corrente, tensão e resistência equivalente em série.',
      order: 104,
      prerequisites: ['fis-el-potencia'],
      concepts: [
        ['Associação em série', 'a mesma corrente passa por todos os componentes', 'a corrente se divide entre os resistores'],
        ['Resistência equivalente em série', '$R_{eq} = R_1 + R_2 + \\ldots$', '$1/R_{eq} = 1/R_1 + 1/R_2$, como no paralelo'],
        ['Tensão em série', 'a tensão total se divide entre os resistores, proporcionalmente às resistências', 'a tensão é igual em todos os resistores da série'],
        ['Interrupção em série', 'abrir o circuito desliga todos os componentes', 'abrir um trecho mantém os demais funcionando'],
      ],
      formulas: ['$R_{eq} = R_1 + R_2 + \\ldots$'],
      apps: ({ randint, pick }) => {
        const R1 = randint(2, 20);
        const R2 = randint(2, 20);
        const Req = R1 + R2;
        const U = Req * randint(1, 5);
        const ic = U / Req;
        return [
          {
            type: 'numeric',
            statement: `Dois resistores de ${R1} Ω e ${R2} Ω estão em série. Qual é a resistência equivalente, em ohms?`,
            value: Req,
            explanation: `Em série: R_eq = ${R1} + ${R2} = ${Req} Ω.`,
          },
          {
            type: 'numeric',
            statement: `Dois resistores de ${R1} Ω e ${R2} Ω em série são ligados a uma fonte de ${U} V. Qual é a corrente do circuito, em ampères?`,
            value: ic,
            explanation: `R_eq = ${R1} + ${R2} = ${Req} Ω; i = U/R_eq = ${U}/${Req} = ${ic} A.`,
          },
          {
            type: 'mc',
            statement: 'Em uma associação em série, a tensão da fonte:',
            correct: 'se divide entre os resistores, proporcionalmente às resistências',
            wrong: [
              'é igual em todos os resistores',
              'é a mesma da fonte em cada resistor',
              'se concentra no resistor de menor resistência',
            ],
            explanation: 'Todos são percorridos pela mesma corrente i, então U_k = R_k·i: a maior resistência recebe a maior parcela da tensão.',
          },
        ];
      },
    },
    {
      id: 'fis-el-circuitos-paralelo',
      name: 'Circuitos em paralelo',
      description: 'Analisar corrente, tensão e resistência equivalente em paralelo.',
      order: 105,
      prerequisites: ['fis-el-circuitos-serie'],
      concepts: [
        ['Associação em paralelo', 'todos os componentes têm a mesma tensão', 'todos os componentes têm a mesma corrente'],
        ['Resistência equivalente em paralelo', '$1/R_{eq} = 1/R_1 + 1/R_2 + \\ldots$', '$R_{eq} = R_1 + R_2$, somando diretamente'],
        ['Corrente em paralelo', 'a corrente total se divide, maior no ramo de menor resistência', 'a corrente é igual em todos os ramos'],
        ['Interrupção em paralelo', 'abrir um ramo mantém os outros funcionando', 'abrir um ramo desliga toda a associação'],
      ],
      formulas: ['$\\frac{1}{R_{eq}} = \\frac{1}{R_1} + \\frac{1}{R_2}$'],
      apps: ({ randint, pick }) => {
        const R = 2 * randint(2, 20);
        const Req = R / 2;
        const [Ra, Rb] = pick([[6, 3], [12, 6], [20, 5]]);
        const Req2 = (Ra * Rb) / (Ra + Rb);
        return [
          {
            type: 'numeric',
            statement: `Dois resistores iguais de ${R} Ω são ligados em paralelo. Qual é a resistência equivalente, em ohms?`,
            value: Req,
            explanation: `1/R_eq = 1/${R} + 1/${R} = 2/${R}, logo R_eq = ${R}/2 = ${Req} Ω.`,
          },
          {
            type: 'numeric',
            statement: `Dois resistores de ${Ra} Ω e ${Rb} Ω são ligados em paralelo. Qual é a resistência equivalente, em ohms?`,
            value: Req2,
            explanation: `R_eq = R₁R₂/(R₁ + R₂) = ${Ra}·${Rb}/(${Ra} + ${Rb}) = ${Req2} Ω.`,
          },
          {
            type: 'mc',
            statement: 'Em uma associação em paralelo, a corrente total:',
            correct: 'se divide entre os ramos, sendo maior no ramo de menor resistência',
            wrong: [
              'é igual em todos os ramos',
              'é maior no ramo de maior resistência',
              'se concentra no ramo de maior tensão',
            ],
            explanation: 'Todos os ramos têm a mesma tensão U, então i_k = U/R_k: menor resistência implica maior corrente.',
          },
        ];
      },
    },
    {
      id: 'fis-el-geradores',
      name: 'Geradores e força eletromotriz',
      description: 'Usar a equação do gerador e calcular seu rendimento.',
      order: 106,
      prerequisites: ['fis-el-circuitos-paralelo'],
      concepts: [
        ['Gerador', 'dispositivo que converte outras formas de energia em elétrica, com f.e.m. ε', 'componente que apenas consome energia elétrica'],
        ['Força eletromotriz', 'energia fornecida por unidade de carga, em volts', 'força em newtons exercida sobre os elétrons'],
        ['Equação do gerador', '$U = \\varepsilon - r i$, com r a resistência interna', '$U = \\varepsilon + r i$, somando a perda interna'],
        ['Rendimento do gerador', '$\\eta = U/\\varepsilon$, razão entre tensão útil e f.e.m.', '$\\eta = r/\\varepsilon$, usando a resistência interna'],
      ],
      formulas: ['$U = \\varepsilon - r i$', '$\\eta = \\frac{U}{\\varepsilon}$'],
      apps: ({ randint }) => {
        const fem = randint(10, 24);
        const r = randint(1, 3);
        const i = randint(1, 2);
        const U = fem - r * i;
        const pd = r * i * i;
        return [
          {
            type: 'numeric',
            statement: `Um gerador de f.e.m. ${fem} V e resistência interna ${r} Ω fornece corrente de ${i} A. Qual é a tensão nos terminais, em volts?`,
            value: U,
            explanation: `U = ε - r i = ${fem} - ${r}·${i} = ${U} V.`,
          },
          {
            type: 'numeric',
            statement: `Um gerador tem resistência interna de ${r} Ω e é percorrido por uma corrente de ${i} A. Qual é a potência dissipada internamente, em watts?`,
            value: pd,
            explanation: `P_int = r i² = ${r}·${i}² = ${pd} W.`,
          },
          {
            type: 'mc',
            statement: 'O rendimento de um gerador elétrico é:',
            correct: 'a razão U/ε entre a tensão nos terminais e a f.e.m.',
            wrong: [
              'a razão r/ε, usando a resistência interna',
              'sempre 100%, pois a energia se conserva',
              'a razão ε/U, que pode ser maior que 1',
            ],
            explanation: 'O rendimento mede quanto da f.e.m. chega aos terminais: η = U/ε = (ε - r i)/ε, sempre menor que 1 quando há corrente.',
          },
        ];
      },
    },
    {
      id: 'fis-el-associacao-mista',
      name: 'Associação mista de resistores',
      description: 'Reduzir circuitos mistos por partes até a resistência equivalente.',
      order: 201,
      prerequisites: ['fis-el-geradores'],
      concepts: [
        ['Associação mista', 'combinação de trechos em série e em paralelo, resolvida por partes', 'soma simples de todas as resistências, ignorando a topologia'],
        ['Estratégia de resolução', 'identificar o trecho mais interno e calcular a equivalente de dentro para fora', 'começar pela fonte e ignorar os nós internos'],
        ['Redesenho do circuito', 'ajuda a visualizar a topologia sem alterar as conexões elétricas', 'altera as conexões quando se move componentes de lugar'],
        ['Resistência equivalente total', 'determina a corrente total fornecida pela fonte: $i = U/R_{eq}$', 'é sempre a média das resistências do circuito'],
      ],
      formulas: ['$i_{total} = \\frac{U}{R_{eq}}$'],
      apps: ({ randint }) => {
        const R = 2 * randint(1, 10);
        const R3 = randint(2, 20);
        const Req = R / 2 + R3;
        const U = Req * randint(1, 5);
        const it = U / Req;
        return [
          {
            type: 'numeric',
            statement: `Dois resistores de ${R} Ω estão em paralelo e o conjunto é ligado em série com um resistor de ${R3} Ω. Qual é a resistência equivalente, em ohms?`,
            value: Req,
            explanation: `Paralelo: ${R}/2 = ${R / 2} Ω; em série com ${R3}: R_eq = ${R / 2} + ${R3} = ${Req} Ω.`,
          },
          {
            type: 'numeric',
            statement: `Dois resistores de ${R} Ω em paralelo são ligados em série com ${R3} Ω, sob tensão total de ${U} V. Qual é a corrente total, em ampères?`,
            value: it,
            explanation: `R_eq = ${R / 2} + ${R3} = ${Req} Ω; i = U/R_eq = ${U}/${Req} = ${it} A.`,
          },
          {
            type: 'mc',
            statement: 'Para reduzir um circuito misto, a estratégia correta é:',
            correct: 'identificar o trecho mais interno e calcular equivalentes de dentro para fora',
            wrong: [
              'somar todas as resistências ignorando a topologia',
              'começar pela fonte e ignorar os nós internos',
              'alterar as conexões ao mover componentes de lugar',
            ],
            explanation: 'Reduz-se por partes: cada trecho série ou paralelo vira um equivalente, até restar uma única resistência.',
          },
        ];
      },
    },
    {
      id: 'fis-el-kirchhoff',
      name: 'Leis de Kirchhoff',
      description: 'Aplicar conservação de carga nos nós e de energia nas malhas.',
      order: 202,
      prerequisites: ['fis-el-associacao-mista'],
      concepts: [
        ['Primeira lei de Kirchhoff', 'a soma das correntes que entram em um nó é igual à soma das que saem', 'a corrente que entra em um nó se divide em partes iguais entre os ramos que saem'],
        ['Segunda lei de Kirchhoff', 'a soma algébrica das tensões em uma malha fechada é nula', 'a soma das tensões em uma malha aberta é nula'],
        ['Nó', 'ponto de encontro de três ou mais condutores', 'trecho de circuito entre dois resistores em série'],
        ['Malha', 'caminho fechado percorrido no circuito', 'conjunto de todos os resistores em paralelo'],
      ],
      formulas: ['$\\sum i_{entram} = \\sum i_{saem}$', '$\\sum U_{malha} = 0$'],
      apps: ({ randint, pick }) => {
        const total = pick([10, 20]);
        const fem = randint(2, 10) * total;
        const i = fem / total;
        const R1 = randint(2, 10);
        const R2 = total - R1;
        const i1 = randint(2, 10);
        const i2 = randint(2, 10);
        return [
          {
            type: 'numeric',
            statement: `Uma bateria de ${fem} V alimenta dois resistores de ${R1} Ω e ${R2} Ω em série. Qual é a corrente do circuito, em ampères?`,
            value: i,
            explanation: `Malha única: i = ε/(R₁ + R₂) = ${fem}/${total} = ${i} A.`,
          },
          {
            type: 'numeric',
            statement: `Em um nó de um circuito, entram correntes de ${i1} A e ${i2} A e sai uma única corrente. Qual é a corrente que sai, em ampères?`,
            value: i1 + i2,
            explanation: `Primeira lei de Kirchhoff: i_sai = ${i1} + ${i2} = ${i1 + i2} A.`,
          },
          {
            type: 'mc',
            statement: 'A segunda lei de Kirchhoff, ΣU = 0 em uma malha fechada, é consequência da:',
            correct: 'conservação da energia ao percorrer o circuito fechado',
            wrong: [
              'conservação da carga em um nó',
              'lei de Ohm, válida apenas para resistores ôhmicos',
              'segunda lei de Newton aplicada à carga elétrica',
            ],
            explanation: 'A soma das quedas e ganhos de tensão em um percurso fechado deve ser nula: é a conservação de energia por unidade de carga.',
          },
        ];
      },
    },
    {
      id: 'fis-el-instrumentos',
      name: 'Amperímetro e voltímetro',
      description: 'Escolher e posicionar instrumentos de medição corretamente.',
      order: 203,
      prerequisites: ['fis-el-kirchhoff'],
      concepts: [
        ['Amperímetro', 'mede corrente e deve ser ligado em série, com resistência ideal nula', 'mede tensão e deve ser ligado em paralelo'],
        ['Voltímetro', 'mede tensão e deve ser ligado em paralelo, com resistência ideal infinita', 'mede corrente e deve ser ligado em série'],
        ['Baixa resistência do amperímetro', 'evita alterar o circuito medido, pois a queda de tensão é mínima', 'resistência alta para limitar a corrente a ser medida'],
        ['Alta resistência do voltímetro', 'evita desviar corrente do trecho medido', 'resistência nula para não interferir na tensão'],
      ],
      apps: () => [
        {
          type: 'mc',
          statement: 'Para medir a corrente em um resistor, o amperímetro deve ser ligado:',
          correct: 'em série, com resistência ideal nula',
          wrong: [
            'em paralelo, com resistência ideal infinita',
            'em série, com resistência ideal infinita',
            'em paralelo, com resistência ideal nula',
          ],
          explanation: 'O amperímetro é atravessado pela corrente, então vai em série; resistência nula evita alterar o circuito.',
        },
        {
          type: 'mc',
          statement: 'Um voltímetro ideal tem resistência infinita porque:',
          correct: 'é ligado em paralelo e não deve desviar corrente do trecho medido',
          wrong: [
            'é ligado em série e precisa limitar a corrente',
            'resistência infinita aumenta a corrente medida',
            'assim ele mede a corrente que passa por ele',
          ],
          explanation: 'Em paralelo com o trecho, o voltímetro mede a diferença de potencial; resistência infinita garante que quase nenhuma corrente é desviada.',
        },
      ],
    },
    {
      id: 'fis-el-receptores',
      name: 'Receptores e rendimento',
      description: 'Analisar receptores com força contraeletromotriz e rendimento.',
      order: 204,
      prerequisites: ['fis-el-instrumentos'],
      concepts: [
        ['Receptor', 'converte energia elétrica em outra forma, como calor ou movimento, com f.c.e.m. E', 'componente que gera energia elétrica a partir de movimento'],
        ['Equação do receptor', '$U = E + r i$, com E a força contraeletromotriz', '$U = E - r i$, subtraindo a perda interna'],
        ['Rendimento do receptor', '$\\eta = E/U$, fração da tensão útil convertida', '$\\eta = U/E$, que pode passar de 1'],
        ['Diferença entre gerador e receptor', 'no gerador a corrente sai do polo positivo; no receptor ela entra pelo positivo', 'gerador e receptor têm a mesma equação e o mesmo sentido de corrente'],
      ],
      formulas: ['$U = E + r i$', '$\\eta = \\frac{E}{U}$'],
      apps: ({ randint }) => {
        const E = randint(5, 20);
        const r = randint(1, 3);
        const i = randint(1, 3);
        const U = E + r * i;
        return [
          {
            type: 'tf',
            statement: 'Em um receptor elétrico, a corrente entra pelo polo positivo.',
            answer: true,
            explanation: 'No receptor a corrente é forçada contra a f.c.e.m., entrando pelo polo positivo e saindo pelo negativo.',
          },
          {
            type: 'numeric',
            statement: `Um receptor de f.c.e.m. ${E} V e resistência interna ${r} Ω é percorrido por ${i} A. Qual é a tensão nos seus terminais, em volts?`,
            value: U,
            explanation: `U = E + r i = ${E} + ${r}·${i} = ${U} V.`,
          },
          {
            type: 'mc',
            statement: 'A diferença entre um gerador e um receptor elétrico é que:',
            correct: 'no gerador a corrente sai pelo polo positivo; no receptor ela entra pelo positivo',
            wrong: [
              'os dois obedecem à mesma equação U = ε + r i',
              'no receptor a corrente também sai pelo polo positivo',
              'o gerador consome energia elétrica, e o receptor a produz',
            ],
            explanation: 'O gerador fornece energia à carga (U = ε - r i); o receptor a consome (U = E + r i), o que inverte o sentido da corrente em relação à sua f.c.e.m.',
          },
        ];
      },
    },
    {
      id: 'fis-el-rc',
      name: 'Circuitos RC simples',
      description: 'Entender carga e descarga de capacitor com resistor.',
      order: 205,
      prerequisites: ['fis-el-receptores'],
      concepts: [
        ['Capacitor', 'armazena carga, com $Q = C U$, em farads', 'dissipa energia como resistor, em ohms'],
        ['Constante de tempo RC', '$\\tau = R C$, tempo característico de carga e descarga', '$\\tau = R/C$, dividindo em vez de multiplicar'],
        ['Carga do capacitor', '$q(t) = Q_{max}(1 - e^{-t/\\tau})$', 'carga linear no tempo, como no resistor'],
        ['Regime estacionário', 'após muito tempo, o capacitor se comporta como circuito aberto em corrente contínua', 'o capacitor se comporta como curto-circuito depois de muito tempo'],
      ],
      formulas: ['$Q = C U$', '$\\tau = R C$'],
      apps: ({ pick }) => {
        const Rk = pick([10, 20]);
        const C = pick([100, 200]);
        const tau = (Rk * C) / 1000;
        return [
          {
            type: 'tf',
            statement: 'Em corrente contínua, após longo tempo, um capacitor carregado não conduz corrente.',
            answer: true,
            explanation: 'Com o capacitor carregado, a corrente no ramo se anula; ele atua como circuito aberto em regime permanente.',
          },
          {
            type: 'numeric',
            statement: `Um resistor de ${Rk} kΩ e um capacitor de ${C} µF formam um circuito RC. Qual é a constante de tempo τ, em segundos?`,
            value: tau,
            explanation: `τ = R C = ${Rk}×10³ · ${C}×10⁻⁶ = ${String(tau).replace('.', ',')} s.`,
          },
          {
            type: 'mc',
            statement: 'Após muito tempo ligado em corrente contínua, um capacitor carregado se comporta como:',
            correct: 'circuito aberto, pois a corrente no ramo se anula',
            wrong: [
              'curto-circuito, pois está carregado',
              'resistor de resistência igual à capacitância',
              'fonte de tensão que inverte a corrente',
            ],
            explanation: 'Carregado, o capacitor impede a passagem de corrente contínua: a tensão nele se estabiliza e i = 0.',
          },
        ];
      },
    },
    {
      id: 'fis-el-curto-aterramento',
      name: 'Curto-circuito e aterramento',
      description: 'Explicar curto, fusíveis, disjuntores e a função do terra.',
      order: 206,
      prerequisites: ['fis-el-rc'],
      concepts: [
        ['Curto-circuito', 'caminho de resistência muito baixa que desvia a corrente', 'ligação que aumenta a resistência total do circuito'],
        ['Consequência do curto', 'corrente elevada que pode superaquecer fios e causar incêndio', 'corrente nula, pois o caminho é muito curto'],
        ['Fusível e disjuntor', 'interrompem o circuito quando a corrente excede um limite', 'aumentam a corrente para o circuito funcionar'],
        ['Aterramento', 'liga a carcaça ao solo para que fugas escoem em segurança', 'liga o condutor fase ao neutro para aumentar a tensão'],
      ],
      apps: ({ randint }) => {
        const r = randint(1, 3);
        const icc = randint(3, 8);
        const fem = r * icc;
        return [
          {
            type: 'mc',
            statement: 'Um curto-circuito entre os terminais de uma bateria provoca:',
            correct: 'corrente muito alta, pois a resistência externa é quase nula',
            wrong: [
              'corrente nula, pois não há consumo útil',
              'corrente igual à anterior, pois a f.e.m. não muda',
              'tensão maior que a f.e.m. no circuito externo',
            ],
            explanation: 'i = ε/(r + R_ext) e R_ext ≈ 0, então a corrente é limitada apenas pela resistência interna e fica muito alta.',
          },
          {
            type: 'numeric',
            statement: `Uma bateria de f.e.m. ${fem} V e resistência interna ${r} Ω é curto-circuitada. Qual é a corrente de curto-circuito, em ampères?`,
            value: icc,
            explanation: `Com R_ext ≈ 0: i = ε/r = ${fem}/${r} = ${icc} A, limitada apenas pela resistência interna.`,
          },
          {
            type: 'mc',
            statement: 'Fusíveis e disjuntores são dispositivos de proteção que:',
            correct: 'interrompem o circuito quando a corrente excede um limite',
            wrong: [
              'aumentam a corrente para o circuito funcionar',
              'aumentam a tensão da instalação',
              'impedem curto-circuitos por terem resistência infinita',
            ],
            explanation: 'Eles atuam como elos fracos propositais: ao exceder o limite de corrente, abrem o circuito e evitam superaquecimento e incêndio.',
          },
        ];
      },
    },
    {
      id: 'fis-el-consumo-energia',
      name: 'Consumo de energia elétrica',
      description: 'Calcular kWh, custo e interpretar selos de eficiência.',
      order: 207,
      prerequisites: ['fis-el-curto-aterramento'],
      concepts: [
        ['Consumo de energia elétrica', 'energia = potência × tempo, em kWh na conta de luz', 'igual à potência do aparelho, independentemente do tempo ligado'],
        ['Quilowatt-hora', 'energia de um aparelho de 1 kW ligado por 1 h', 'potência média de um aparelho em watts'],
        ['Cálculo da conta', 'multiplica-se o consumo em kWh pela tarifa', 'soma-se a potência dos aparelhos sem considerar o tempo'],
        ['Etiqueta de eficiência', 'indica o consumo relativo de aparelhos comparáveis', 'mede a potência máxima que o aparelho suporta'],
      ],
      formulas: ['$E = P \\Delta t$', '$1\\ kWh = 1000\\ Wh$'],
      apps: ({ randint, pick, decimal }) => {
        const P = pick([1000, 2000, 4000]);
        const t = randint(1, 10);
        const E = (P / 1000) * t;
        const custo = E * 0.5;
        return [
          {
            type: 'numeric',
            statement: `Um aparelho de ${P} W fica ligado por ${t} h. Qual é o consumo de energia, em kWh?`,
            value: E,
            explanation: `E = P·Δt = ${P / 1000} kW · ${t} h = ${decimal(E)} kWh.`,
          },
          {
            type: 'numeric',
            statement: `Um aparelho de ${P} W fica ligado por ${t} h. Com tarifa de R$ 0,50 por kWh, qual é o custo da energia consumida, em reais?`,
            value: custo,
            explanation: `E = ${P / 1000} kW · ${t} h = ${decimal(E)} kWh; custo = ${decimal(E)}·0,50 = R$ ${decimal(custo)}.`,
          },
          {
            type: 'mc',
            statement: 'A unidade kWh da conta de luz mede:',
            correct: 'energia consumida: potência em kW multiplicada pelo tempo em horas',
            wrong: [
              'a potência do aparelho em watts',
              'a corrente elétrica média',
              'a tensão da rede elétrica',
            ],
            explanation: 'kWh é energia: 1 kWh = 1000 W · 1 h = 3,6×10⁶ J.',
          },
        ];
      },
    },
    {
      id: 'fis-el-instalacoes',
      name: 'Instalações residenciais',
      description: 'Compreender fase, neutro, tomadas em paralelo e proteção.',
      order: 208,
      prerequisites: ['fis-el-consumo-energia'],
      concepts: [
        ['Fase e neutro', 'fase traz o potencial e neutro é o retorno do circuito', 'neutro é o condutor de potencial mais alto da instalação'],
        ['Ligação em paralelo nas tomadas', 'permite uso independente dos aparelhos com a mesma tensão', 'em série, pois a corrente precisa passar por todos os aparelhos'],
        ['Disjuntor no quadro', 'protege cada circuito contra sobrecorrente', 'aumenta a tensão para aparelhos de maior potência'],
        ['Tomada de três pinos', 'inclui terra para segurança da carcaça de aparelhos metálicos', 'serve apenas para aparelhos mais modernos sem função elétrica'],
      ],
      apps: () => [
        {
          type: 'tf',
          statement: 'As tomadas de uma residência são ligadas em paralelo.',
          answer: true,
          explanation: 'Em paralelo, cada aparelho recebe a mesma tensão da rede e funciona de forma independente.',
        },
        {
          type: 'mc',
          statement: 'As tomadas de uma residência são ligadas em paralelo para:',
          correct: 'permitir o uso independente dos aparelhos, todos com a mesma tensão da rede',
          wrong: [
            'garantir a mesma corrente em todos os aparelhos',
            'aumentar a tensão total da instalação',
            'reduzir o consumo total de energia',
          ],
          explanation: 'Em paralelo todos os aparelhos ficam sob a mesma tensão e cada um pode ser ligado ou desligado sem afetar os demais.',
        },
      ],
    },
    {
      id: 'fis-el-capacitores',
      name: 'Capacitores em circuitos',
      description: 'Associar capacitores e calcular energia armazenada.',
      order: 209,
      prerequisites: ['fis-el-instalacoes'],
      concepts: [
        ['Associação de capacitores em paralelo', '$C_{eq} = C_1 + C_2 + \\ldots$', '$1/C_{eq} = 1/C_1 + 1/C_2$, como em resistores em paralelo'],
        ['Associação de capacitores em série', '$1/C_{eq} = 1/C_1 + 1/C_2 + \\ldots$', '$C_{eq} = C_1 + C_2$, somando diretamente'],
        ['Energia no capacitor', '$E = \\frac{1}{2} C U^2$', '$E = C U$, esquecendo o fator meio e o quadrado'],
        ['Tensão e carga nas associações', 'em paralelo a tensão é a mesma; em série a carga é a mesma', 'em série a tensão é a mesma em todos os capacitores'],
      ],
      formulas: ['$E = \\frac{1}{2} C U^2$'],
      apps: ({ randint, pick }) => {
        const C = 2 * randint(1, 20);
        const Ceq = C / 2;
        const C2 = pick([2, 4, 10]);
        const U = pick([10, 100]);
        const En = 0.5 * C2 * U * U;
        return [
          {
            type: 'numeric',
            statement: `Dois capacitores iguais de ${C} µF são ligados em série. Qual é a capacitância equivalente, em µF?`,
            value: Ceq,
            explanation: `1/C_eq = 1/${C} + 1/${C} = 2/${C}, logo C_eq = ${C}/2 = ${Ceq} µF.`,
          },
          {
            type: 'numeric',
            statement: `Um capacitor de ${C2} µF é carregado a ${U} V. Qual é a energia armazenada, em microjoules?`,
            value: En,
            explanation: `E = ½ C U² = ½·${C2}·${U}² = ${En} µJ (com C em µF e U em V, o resultado sai em µJ).`,
          },
          {
            type: 'mc',
            statement: 'Na associação de capacitores em paralelo:',
            correct: 'as capacitâncias se somam, pois todos compartilham a mesma tensão',
            wrong: [
              'os inversos se somam, como nos resistores em paralelo',
              'a carga é sempre igual em todos os capacitores',
              'a capacitância equivalente cai à metade',
            ],
            explanation: 'C_eq = C₁ + C₂ + ... em paralelo; em série é que 1/C_eq = 1/C₁ + 1/C₂ + ...',
          },
        ];
      },
    },
  ],
};
