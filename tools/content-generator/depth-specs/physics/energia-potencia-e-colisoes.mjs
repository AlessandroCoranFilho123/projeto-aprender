export default {
  discipline: 'physics',
  subject: 'energia-potencia-e-colisoes',
  orderIndex: 13,
  title: 'Energia, potência e colisões',
  description: 'Trilha completa de energia, potência e colisões, do básico ao intermediário.',
  context: 'Trabalho transfere energia entre sistemas; quantidade de movimento e energia orientam desde máquinas simples até a análise de colisões.',
  resources: [
    { title: 'Wikipédia - Energia mecânica', url: 'https://pt.wikipedia.org/wiki/Energia_mec%C3%A2nica', kind: 'article' },
    { title: 'Wikipédia - Colisão', url: 'https://pt.wikipedia.org/wiki/Colis%C3%A3o', kind: 'article' },
    { title: 'Wikipédia - Momento linear', url: 'https://pt.wikipedia.org/wiki/Momento_linear', kind: 'article' },
  ],
  skills: [
    {
      id: 'fis-en-trabalho',
      name: 'Trabalho de uma força',
      description: 'Calcular trabalho motor, resistente e nulo a partir de força, deslocamento e ângulo.',
      order: 101,
      prerequisites: [],
      concepts: [
        ['Trabalho de uma força', '$W = F d \\cos\\theta$, com θ o ângulo entre força e deslocamento', '$W = F d$ sempre, ignorando o ângulo entre força e deslocamento'],
        ['Trabalho motor', 'trabalho positivo quando a força tem componente no sentido do deslocamento', 'trabalho positivo quando a força é perpendicular ao deslocamento'],
        ['Trabalho resistente', 'trabalho negativo quando a força se opõe ao deslocamento', 'trabalho nulo quando a força é contrária ao movimento'],
        ['Trabalho nulo', 'ocorre quando força e deslocamento são perpendiculares, como a normal em piso horizontal', 'ocorre quando a força é máxima, pois não há componente'],
      ],
      formulas: ['$W = F d \\cos\\theta$'],
      apps: ({ randint }) => {
        const F = randint(10, 100);
        const d = randint(2, 20);
        const W = F * d;
        return [
          {
            type: 'numeric',
            statement: `Uma força constante de ${F} N atua no mesmo sentido do deslocamento de ${d} m. Qual é o trabalho realizado, em joules?`,
            value: W,
            explanation: `W = F d cos0° = ${F}·${d} = ${W} J.`,
          },
        ];
      },
    },
    {
      id: 'fis-en-energia-cinetica',
      name: 'Energia cinética e teorema trabalho-energia',
      description: 'Calcular energia cinética e aplicar o teorema trabalho-energia.',
      order: 102,
      prerequisites: ['fis-en-trabalho'],
      concepts: [
        ['Energia cinética', '$E_c = \\frac{1}{2} m v^2$, medida em joules', '$E_c = m v$, esquecendo o quadrado e o fator meio'],
        ['Teorema trabalho-energia', 'o trabalho da resultante é igual à variação da energia cinética: $W_R = \\Delta E_c$', 'o trabalho da resultante é igual à energia cinética final, mesmo que a inicial não seja nula'],
        ['Dependência da velocidade', 'ao dobrar a velocidade, a energia cinética quadruplica', 'ao dobrar a velocidade, a energia cinética dobra'],
        ['Energia cinética nula', 'só ocorre quando a velocidade do corpo é nula', 'ocorre quando o corpo está em movimento uniforme, pois a aceleração é nula'],
      ],
      formulas: ['$E_c = \\frac{1}{2} m v^2$', '$W_R = \\Delta E_c$'],
      apps: ({ randint, pick }) => {
        const m = randint(2, 10);
        const v = pick([2, 4, 6, 10]);
        const Ec = (m * v * v) / 2;
        return [
          {
            type: 'numeric',
            statement: `Qual é a energia cinética, em joules, de um corpo de ${m} kg que se move a ${v} m/s?`,
            value: Ec,
            explanation: `E_c = m v²/2 = ${m}·${v}²/2 = ${Ec} J.`,
          },
        ];
      },
    },
    {
      id: 'fis-en-energia-potencial',
      name: 'Energias potenciais',
      description: 'Calcular energia potencial gravitacional e elástica e compor a energia mecânica.',
      order: 103,
      prerequisites: ['fis-en-energia-cinetica'],
      concepts: [
        ['Energia potencial gravitacional', '$E_p = m g h$, tomando um nível de referência', '$E_p = m g$, independente da altura'],
        ['Energia potencial elástica', '$E_{pe} = \\frac{1}{2} k x^2$', '$E_{pe} = k x$, esquecendo o quadrado e o fator meio'],
        ['Nível de referência', 'ponto em que a energia potencial gravitacional é tomada como zero', 'ponto fixo obrigatório no centro da Terra, no qual todo corpo tem energia zero'],
        ['Energia mecânica', 'soma das energias cinética e potencial: $E_m = E_c + E_p$', 'produto entre energia cinética e potencial'],
      ],
      formulas: ['$E_p = m g h$', '$E_{pe} = \\frac{1}{2} k x^2$'],
      apps: ({ randint }) => {
        const m = randint(2, 10);
        const h = randint(2, 10);
        const Ep = m * 10 * h;
        return [
          {
            type: 'numeric',
            statement: `Qual é a energia potencial gravitacional, em joules, de um corpo de ${m} kg a ${h} m acima do solo? (use g = 10 m/s²)`,
            value: Ep,
            explanation: `E_p = m g h = ${m}·10·${h} = ${Ep} J.`,
          },
        ];
      },
    },
    {
      id: 'fis-en-conservacao',
      name: 'Conservação da energia mecânica',
      description: 'Aplicar a conservação da energia em sistemas sem dissipação.',
      order: 104,
      prerequisites: ['fis-en-energia-potencial'],
      concepts: [
        ['Conservação da energia mecânica', 'sem forças dissipativas, $E_c + E_p$ permanece constante', 'a energia cinética permanece constante durante a queda livre'],
        ['Sistema conservativo', 'sistema em que apenas forças conservativas realizam trabalho', 'sistema em que a energia mecânica diminui sempre'],
        ['Troca entre energia cinética e potencial', 'na queda, a energia potencial se converte em cinética mantendo a soma constante', 'as duas energias aumentam juntas quando o corpo cai'],
        ['Energia mecânica dissipada', 'diferença entre energia mecânica inicial e final, convertida em calor e som', 'energia que desaparece, violando a conservação da energia'],
      ],
      formulas: ['$E_{m,i} = E_{m,f}$'],
      apps: ({ randint, pick }) => {
        const m = randint(1, 5);
        const h = pick([5, 20, 45, 80]);
        const v = Math.sqrt(20 * h);
        return [
          {
            type: 'numeric',
            statement: `Uma bola de ${m} kg é solta do repouso de ${h} m de altura. Desprezando a resistência do ar, qual é a velocidade ao atingir o solo, em m/s? (use g = 10 m/s²)`,
            value: v,
            explanation: `m g h = ½ m v², logo v = √(2gh) = √(2·10·${h}) = ${v} m/s (a massa se cancela).`,
          },
        ];
      },
    },
    {
      id: 'fis-en-potencia',
      name: 'Potência e rendimento',
      description: 'Calcular potência média e instantânea, rendimento e consumo em kWh.',
      order: 105,
      prerequisites: ['fis-en-conservacao'],
      concepts: [
        ['Potência', '$P = W/t$, medida em watts', '$P = W t$, multiplicando em vez de dividir pelo tempo'],
        ['Potência instantânea', '$P = F v$ quando a força é paralela à velocidade', '$P = F/v$, dividindo a força pela velocidade'],
        ['Rendimento', 'razão entre potência útil e potência total, geralmente menor que 1', 'sempre igual a 1 em máquinas reais, pois a energia se conserva'],
        ['Quilowatt-hora', 'unidade de energia igual a potência em kW vezes tempo em horas', 'unidade de potência medida pelo relógio de luz'],
      ],
      formulas: ['$P = \\frac{W}{t}$', '$P = F v$'],
      apps: ({ randint }) => {
        const P = randint(50, 500);
        const t = randint(2, 10);
        const W = P * t;
        return [
          {
            type: 'numeric',
            statement: `Um motor realiza um trabalho de ${W} J em ${t} s. Qual é a potência média, em watts?`,
            value: P,
            explanation: `P = W/t = ${W}/${t} = ${P} W.`,
          },
        ];
      },
    },
    {
      id: 'fis-en-impulso',
      name: 'Impulso e quantidade de movimento',
      description: 'Calcular impulso, quantidade de movimento e aplicar o teorema impulso-momento.',
      order: 106,
      prerequisites: ['fis-en-potencia'],
      concepts: [
        ['Impulso', '$I = F \\Delta t$, medido em N·s', '$I = F/\\Delta t$, dividindo por tempo'],
        ['Quantidade de movimento', '$Q = m v$, medido em kg·m/s', '$Q = m v^2$, usando a energia cinética'],
        ['Teorema impulso-quantidade de movimento', '$I = \\Delta Q$ para a resultante', '$I = Q$ final, mesmo com quantidade inicial não nula'],
      ],
      formulas: ['$I = F \\Delta t$', '$Q = m v$', '$I = \\Delta Q$'],
      apps: ({ randint }) => {
        const m = randint(1, 10);
        const v = randint(2, 20);
        const Q = m * v;
        return [
          {
            type: 'numeric',
            statement: `Qual é o módulo da quantidade de movimento, em kg·m/s, de um corpo de ${m} kg a ${v} m/s?`,
            value: Q,
            explanation: `Q = m v = ${m}·${v} = ${Q} kg·m/s.`,
          },
        ];
      },
    },
    {
      id: 'fis-en-dissipacao',
      name: 'Forças dissipativas e energia térmica',
      description: 'Analisar a perda de energia mecânica por atrito e resistência do ar.',
      order: 201,
      prerequisites: ['fis-en-impulso'],
      concepts: [
        ['Força dissipativa', 'força que converte energia mecânica em calor, como atrito e resistência do ar', 'força que aumenta a energia mecânica do sistema'],
        ['Trabalho do atrito', 'negativo, igual a menos o produto do atrito pelo deslocamento', 'positivo, porque o atrito acompanha o deslocamento'],
        ['Energia térmica', 'forma de energia gerada na dissipação, medida pela variação de temperatura', 'energia que se perde para sempre, contrariando a conservação da energia'],
        ['Variação da energia mecânica', 'igual ao trabalho das forças não conservativas', 'sempre nula, qualquer que sejam as forças'],
      ],
      formulas: ['$W_{nc} = \\Delta E_m$'],
      apps: () => [
        {
          type: 'mc',
          statement: 'Um bloco desce por uma rampa com atrito. O que acontece com a energia mecânica do bloco?',
          correct: 'diminui, pois parte se converte em calor',
          wrong: [
            'permanece constante, pois a energia se conserva',
            'aumenta, pois o corpo ganha velocidade',
            'só a energia cinética diminui, enquanto a potencial aumenta',
          ],
          explanation: 'O atrito realiza trabalho negativo e dissipa energia mecânica em energia térmica; a energia total do universo se conserva, mas a mecânica diminui.',
        },
      ],
    },
    {
      id: 'fis-en-colisoes-conceitos',
      name: 'Tipos de colisões',
      description: 'Classificar colisões em elásticas, inelásticas e perfeitamente inelásticas.',
      order: 202,
      prerequisites: ['fis-en-dissipacao'],
      concepts: [
        ['Colisão elástica', 'conserva a quantidade de movimento e a energia cinética total', 'conserva apenas a quantidade de movimento e perde toda a energia cinética'],
        ['Colisão inelástica', 'conserva a quantidade de movimento, mas parte da energia cinética se perde', 'conserva energia cinética, mas não a quantidade de movimento'],
        ['Colisão perfeitamente inelástica', 'os corpos seguem juntos após a colisão com velocidade comum', 'os corpos se separam com velocidades iguais e opostas'],
        ['Energia dissipada na colisão', 'diferença entre a energia cinética total antes e depois', 'energia que reaparece intacta nas colisões inelásticas'],
      ],
      apps: () => [
        {
          type: 'tf',
          statement: 'Em qualquer colisão sem forças externas resultantes, a quantidade de movimento total se conserva.',
          answer: true,
          explanation: 'A conservação da quantidade de movimento vale em todas as colisões de um sistema isolado; a energia cinética é que só se conserva nas elásticas.',
        },
      ],
    },
    {
      id: 'fis-en-conservacao-momento',
      name: 'Conservação da quantidade de movimento',
      description: 'Aplicar conservação do momento em colisões, recuos e explosões.',
      order: 203,
      prerequisites: ['fis-en-colisoes-conceitos'],
      concepts: [
        ['Conservação da quantidade de movimento', 'sem força externa resultante, $Q_{antes} = Q_{depois}$', 'vale apenas em colisões elásticas; nas demais não se aplica'],
        ['Sistema isolado', 'sistema em que a resultante das forças externas é nula', 'sistema em que nenhuma força interna atua entre os corpos'],
        ['Recuo de arma', 'a arma recua com quantidade de movimento oposta à do projétil', 'a arma fica parada porque a explosão age apenas no projétil'],
        ['Explosão', 'fragmentos se separam conservando a quantidade de movimento total', 'a quantidade de movimento total aumenta porque a energia química é liberada'],
      ],
      formulas: ['$m_1 v_1 + m_2 v_2 = m_1 v_1\' + m_2 v_2\'$'],
      apps: ({ randint, pick }) => {
        const m1 = pick([1, 2, 3]);
        const m2 = pick([2, 3, 5]);
        const k = randint(1, 10);
        const v1 = k * (m1 + m2);
        const v = m1 * k;
        return [
          {
            type: 'numeric',
            statement: `Um bloco de ${m1} kg a ${v1} m/s colide e gruda em outro de ${m2} kg inicialmente parado. Qual é a velocidade do conjunto após a colisão, em m/s?`,
            value: v,
            explanation: `Q antes = Q depois: ${m1}·${v1} = (${m1} + ${m2})·v, logo v = ${m1 * v1}/${m1 + m2} = ${v} m/s.`,
          },
        ];
      },
    },
    {
      id: 'fis-en-coeficiente-restituicao',
      name: 'Coeficiente de restituição',
      description: 'Relacionar o coeficiente de restituição ao tipo de colisão.',
      order: 204,
      prerequisites: ['fis-en-conservacao-momento'],
      concepts: [
        ['Coeficiente de restituição', '$e = \\frac{v_{afastamento}}{v_{aprox}}$, entre 0 e 1', '$e = \\frac{v_{aprox}}{v_{afastamento}}$, invertendo os termos'],
        ['Colisão perfeitamente elástica', 'e = 1, com conservação da energia cinética', 'e = 0, pois não há perdas'],
        ['Colisão perfeitamente inelástica', 'e = 0, com corpos seguindo juntos', 'e = 1, pois a quantidade de movimento se conserva'],
        ['Colisão parcialmente inelástica', '0 < e < 1, com perda parcial de energia cinética', 'e negativo, porque parte da energia é dissipada'],
      ],
      formulas: ['$e = \\frac{v_{afastamento}}{v_{aprox}}$'],
      apps: () => [
        {
          type: 'tf',
          statement: 'Um coeficiente de restituição igual a 1 indica colisão perfeitamente elástica.',
          answer: true,
          explanation: 'e = 1 significa que a velocidade de afastamento iguala a de aproximação, sem perda de energia cinética.',
        },
      ],
    },
    {
      id: 'fis-en-trabalho-variavel',
      name: 'Trabalho de força variável',
      description: 'Calcular trabalho pela área do gráfico F · d, incluindo a força elástica.',
      order: 205,
      prerequisites: ['fis-en-coeficiente-restituicao'],
      concepts: [
        ['Trabalho de força variável', 'igual à área sob o gráfico F · d', 'igual ao valor máximo da força multiplicado pelo deslocamento'],
        ['Área sob o gráfico F · d', 'permite calcular trabalho mesmo quando a força muda durante o deslocamento', 'representa a potência média exercida pela força'],
        ['Trabalho da mola', '$W = \\frac{1}{2} k x^2$ ao distender a mola a partir do repouso', '$W = k x$, esquecendo o fator meio e o quadrado'],
        ['Gráfico F · d negativo', 'indica trabalho resistente quando a força se opõe ao deslocamento', 'indica que o deslocamento é negativo, mesmo com força no sentido do movimento'],
      ],
      formulas: ['$W = \\frac{F d}{2}$ para força linear de 0 a F'],
      apps: ({ randint }) => {
        const F = 2 * randint(10, 50);
        const d = randint(2, 10);
        const W = (F * d) / 2;
        return [
          {
            type: 'numeric',
            statement: `A força aplicada a um corpo cresce linearmente de zero até ${F} N enquanto o corpo se desloca ${d} m no sentido da força. Qual é o trabalho realizado, em joules?`,
            value: W,
            explanation: `A área do triângulo no gráfico F · d é W = F·d/2 = ${F}·${d}/2 = ${W} J.`,
          },
        ];
      },
    },
    {
      id: 'fis-en-maquinas-simples',
      name: 'Máquinas simples',
      description: 'Analisar alavancas e planos inclinados e o conceito de vantagem mecânica.',
      order: 206,
      prerequisites: ['fis-en-trabalho-variavel'],
      concepts: [
        ['Alavanca', 'equilíbrio quando $F_1 d_1 = F_2 d_2$, com braços medidos até o apoio', 'equilíbrio quando as forças são iguais, independentemente dos braços'],
        ['Vantagem mecânica', 'razão entre força resistente e força aplicada: $VM = F_r/F_a$', 'ganho de energia obtido pela máquina, maior que 1 sempre'],
        ['Plano inclinado como máquina', 'permite vencer uma resistência com força menor ao longo de um percurso maior', 'reduz o trabalho total necessário para elevar a carga'],
        ['Conservação do trabalho em máquinas ideais', 'o trabalho aplicado é igual ao trabalho útil, sem ganho de energia', 'o trabalho útil é maior que o aplicado graças à vantagem mecânica'],
      ],
      formulas: ['$F_1 d_1 = F_2 d_2$'],
      apps: ({ randint }) => {
        const d1 = randint(10, 40);
        const k = randint(2, 4);
        const d2 = d1 * k;
        const Fr = randint(10, 50) * k;
        const F = Fr / k;
        return [
          {
            type: 'numeric',
            statement: `Em uma alavanca, uma carga de ${Fr} N está a ${d1} cm do apoio. Qual é a força, em newtons, necessária a ${d2} cm do apoio para equilibrá-la?`,
            value: F,
            explanation: `F·d1 = F_r·d2, logo F = ${Fr}·${d1}/${d2} = ${F} N.`,
          },
        ];
      },
    },
    {
      id: 'fis-en-centro-massa',
      name: 'Centro de massa',
      description: 'Calcular o centro de massa e relacioná-lo ao movimento do sistema.',
      order: 207,
      prerequisites: ['fis-en-maquinas-simples'],
      concepts: [
        ['Centro de massa', 'ponto que se move como se toda a massa estivesse concentrada nele', 'ponto que coincide sempre com o centro geométrico do corpo, mesmo com densidade variável'],
        ['Centro de massa de duas partículas', '$x_{cm} = \\frac{m_1 x_1 + m_2 x_2}{m_1 + m_2}$', 'média aritmética das posições, ignorando as massas'],
        ['Movimento do centro de massa', 'segue a resultante das forças externas: $F_{ext} = M a_{cm}$', 'muda apenas por forças internas, como colisões entre partes do sistema'],
        ['Centro de massa e equilíbrio', 'um corpo se apoia de forma estável quando a vertical do centro de massa cai dentro da base', 'ponto de apoio que deve ficar sempre no topo do corpo'],
      ],
      formulas: ['$x_{cm} = \\frac{m_1 x_1 + m_2 x_2}{m_1 + m_2}$'],
      apps: ({ randint, decimal }) => {
        const m1 = randint(1, 4);
        const m2 = randint(1, 4);
        const x1 = randint(0, 10);
        const x2 = randint(11, 20);
        const xcm = (m1 * x1 + m2 * x2) / (m1 + m2);
        return [
          {
            type: 'numeric',
            statement: `Duas partículas estão sobre um eixo: ${m1} kg em x = ${x1} m e ${m2} kg em x = ${x2} m. Qual é a posição do centro de massa, em metros?`,
            value: xcm,
            explanation: `x_cm = (m1·x1 + m2·x2)/(m1 + m2) = (${m1}·${x1} + ${m2}·${x2})/${m1 + m2} = ${decimal(xcm)} m.`,
          },
        ];
      },
    },
    {
      id: 'fis-en-aplicacoes-colisoes',
      name: 'Aplicações: pêndulo balístico e segurança',
      description: 'Aplicar momento e energia a pêndulos balísticos, airbags e cintos.',
      order: 208,
      prerequisites: ['fis-en-centro-massa'],
      concepts: [
        ['Pêndulo balístico', 'usa conservação do momento na colisão e conservação de energia na subida', 'usa conservação de energia na colisão, mesmo com a bala embutida no bloco'],
        ['Colisão de veículos', 'a quantidade de movimento total se conserva se as forças externas forem desprezíveis', 'a energia cinética se conserva integralmente em batidas de carros'],
        ['Airbag e deformação', 'aumenta o tempo de colisão e reduz a força média para o mesmo impulso', 'aumenta a força porque distribui a pressão em área maior'],
        ['Cinto de segurança', 'reduz a desaceleração do ocupante ao aumentar o tempo e a distância de parada', 'aumenta o impulso total recebido pelo ocupante'],
      ],
      apps: () => [
        {
          type: 'mc',
          statement: 'Por que o airbag reduz o risco de lesões em uma colisão?',
          correct: 'aumenta o tempo de colisão e reduz a força média para o mesmo impulso',
          wrong: [
            'aumenta a força média para parar o ocupante mais rápido',
            'elimina o impulso recebido pelo ocupante',
            'zera instantaneamente a quantidade de movimento do ocupante',
          ],
          explanation: 'I = F·Δt é praticamente fixado pela variação de momento; ao aumentar Δt, a força média F diminui.',
        },
      ],
    },
  ],
};
