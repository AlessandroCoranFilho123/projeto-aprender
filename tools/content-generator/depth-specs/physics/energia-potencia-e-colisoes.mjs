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
        const F2 = 2 * randint(5, 50);
        const d2 = randint(2, 20);
        const W2 = (F2 * d2) / 2;
        return [
          {
            type: 'numeric',
            statement: `Uma força constante de ${F} N atua no mesmo sentido do deslocamento de ${d} m. Qual é o trabalho realizado, em joules?`,
            value: W,
            explanation: `W = F d cos0° = ${F}·${d} = ${W} J.`,
          },
          {
            type: 'numeric',
            statement: `Uma força de ${F2} N atua sobre um corpo que se desloca ${d2} m, formando 60° com o deslocamento. Qual é o trabalho realizado, em joules?`,
            value: W2,
            explanation: `W = F d cos60° = ${F2}·${d2}·0,5 = ${W2} J.`,
          },
          {
            type: 'mc',
            statement: 'O trabalho da força normal sobre um bloco que desliza em piso horizontal é nulo porque:',
            correct: 'a normal é perpendicular ao deslocamento, e cos90° = 0',
            wrong: [
              'a normal é menor que o peso',
              'não há deslocamento do bloco',
              'a normal se opõe ao movimento, gerando trabalho negativo',
            ],
            explanation: 'W = F d cosθ com θ = 90° entre a normal e o deslocamento horizontal, logo W = 0.',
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
        const m2 = pick([2, 4]);
        const vi = pick([2, 4]);
        const vf = vi + pick([2, 4]);
        const W = (m2 * (vf * vf - vi * vi)) / 2;
        return [
          {
            type: 'numeric',
            statement: `Qual é a energia cinética, em joules, de um corpo de ${m} kg que se move a ${v} m/s?`,
            value: Ec,
            explanation: `E_c = m v²/2 = ${m}·${v}²/2 = ${Ec} J.`,
          },
          {
            type: 'numeric',
            statement: `Um corpo de ${m2} kg passa de ${vi} m/s para ${vf} m/s. Qual é o trabalho da força resultante, em joules?`,
            value: W,
            explanation: `W_R = ΔE_c = ½·${m2}·${vf}² - ½·${m2}·${vi}² = ${(m2 * vf * vf) / 2} - ${(m2 * vi * vi) / 2} = ${W} J.`,
          },
          {
            type: 'mc',
            statement: 'Se a velocidade de um carro dobra, sua energia cinética:',
            correct: 'quadruplica, pois E_c é proporcional a v²',
            wrong: [
              'dobra, pois E_c é proporcional a v',
              'permanece igual, pois depende só da massa',
              'cai pela metade, pois o movimento fica mais eficiente',
            ],
            explanation: 'E_c = ½mv²: ao dobrar v, o fator v² quadruplica, e a energia cinética também.',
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
      apps: ({ randint, pick }) => {
        const m = randint(2, 10);
        const h = randint(2, 10);
        const Ep = m * 10 * h;
        const k = randint(2, 10) * 10;
        const x = pick([1, 2]);
        const Epe = (k * x * x) / 2;
        return [
          {
            type: 'numeric',
            statement: `Qual é a energia potencial gravitacional, em joules, de um corpo de ${m} kg a ${h} m acima do solo? (use g = 10 m/s²)`,
            value: Ep,
            explanation: `E_p = m g h = ${m}·10·${h} = ${Ep} J.`,
          },
          {
            type: 'numeric',
            statement: `Uma mola de constante ${k} N/m é distendida em ${x} m a partir da posição natural. Qual é a energia potencial elástica armazenada, em joules?`,
            value: Epe,
            explanation: `E_pe = ½ k x² = ½·${k}·${x}² = ${Epe} J.`,
          },
          {
            type: 'mc',
            statement: 'A energia potencial gravitacional de um corpo depende:',
            correct: 'da massa, da gravidade e da altura em relação a um nível de referência',
            wrong: [
              'apenas da altura, independente da massa',
              'apenas da massa do corpo',
              'do tempo de queda até o solo',
            ],
            explanation: 'E_p = m g h: depende das três grandezas, e h é medida em relação ao nível de referência escolhido.',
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
        const v2 = pick([10, 20]);
        const h2 = (v2 * v2) / 20;
        return [
          {
            type: 'numeric',
            statement: `Uma bola de ${m} kg é solta do repouso de ${h} m de altura. Desprezando a resistência do ar, qual é a velocidade ao atingir o solo, em m/s? (use g = 10 m/s²)`,
            value: v,
            explanation: `m g h = ½ m v², logo v = √(2gh) = √(2·10·${h}) = ${v} m/s (a massa se cancela).`,
          },
          {
            type: 'numeric',
            statement: `Uma bola é lançada verticalmente com ${v2} m/s. Desprezando a resistência do ar, qual é a altura máxima atingida, em metros? (use g = 10 m/s²)`,
            value: h2,
            explanation: `½ m v² = m g h, logo h = v²/(2g) = ${v2}²/20 = ${h2} m.`,
          },
          {
            type: 'mc',
            statement: 'Na queda livre de um corpo, a energia mecânica total:',
            correct: 'permanece constante, com a potencial se convertendo em cinética',
            wrong: [
              'aumenta, pois a velocidade cresce',
              'diminui, pois a energia potencial diminui',
              'é apenas cinética desde o início',
            ],
            explanation: 'Sem forças dissipativas, E_m = E_c + E_p é constante; apenas há troca entre as formas cinética e potencial.',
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
      apps: ({ randint, pick }) => {
        const P = randint(50, 500);
        const t = randint(2, 10);
        const W = P * t;
        const F = randint(100, 500);
        const v = pick([2, 5, 10]);
        return [
          {
            type: 'numeric',
            statement: `Um motor realiza um trabalho de ${W} J em ${t} s. Qual é a potência média, em watts?`,
            value: P,
            explanation: `P = W/t = ${W}/${t} = ${P} W.`,
          },
          {
            type: 'numeric',
            statement: `Uma força constante de ${F} N atua na direção do movimento de um corpo que se desloca a ${v} m/s. Qual é a potência instantânea, em watts?`,
            value: F * v,
            explanation: `P = F v = ${F}·${v} = ${F * v} W.`,
          },
          {
            type: 'mc',
            statement: 'O rendimento de uma máquina real, definido como potência útil dividida pela potência total, é:',
            correct: 'menor que 1, pois parte da energia se dissipa em calor',
            wrong: [
              'sempre igual a 1, pela conservação da energia',
              'maior que 1 quando a máquina é eficiente',
              'igual ao produto da potência útil pela total',
            ],
            explanation: 'A energia total se conserva, mas parte se perde em calor, som e deformações: a potência útil é menor que a total, então η < 1.',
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
      apps: ({ randint, pick }) => {
        const m = randint(1, 10);
        const v = randint(2, 20);
        const Q = m * v;
        const F = randint(10, 100);
        const dt = pick([2, 5]);
        const m2 = pick([2, 4]);
        const vi = randint(0, 10);
        const dv = randint(2, 10);
        const vf = vi + dv;
        return [
          {
            type: 'numeric',
            statement: `Qual é o módulo da quantidade de movimento, em kg·m/s, de um corpo de ${m} kg a ${v} m/s?`,
            value: Q,
            explanation: `Q = m v = ${m}·${v} = ${Q} kg·m/s.`,
          },
          {
            type: 'numeric',
            statement: `Uma força constante de ${F} N atua sobre um corpo durante ${dt} s. Qual é o módulo do impulso, em N·s?`,
            value: F * dt,
            explanation: `I = F·Δt = ${F}·${dt} = ${F * dt} N·s.`,
          },
          {
            type: 'numeric',
            statement: `Um corpo de ${m2} kg passa de ${vi} m/s para ${vf} m/s. Qual é o módulo do impulso da resultante, em N·s?`,
            value: m2 * dv,
            explanation: `I = ΔQ = m(v_f - v_i) = ${m2}·(${vf} - ${vi}) = ${m2 * dv} N·s.`,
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
      apps: ({ randint }) => {
        const fat = randint(5, 20);
        const d = randint(2, 10);
        const E = fat * d;
        return [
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
          {
            type: 'numeric',
            statement: `Um bloco desliza ${d} m sob uma força de atrito constante de ${fat} N. Quanta energia mecânica é dissipada, em joules?`,
            value: E,
            explanation: `O trabalho do atrito vale W_at = -f·d = -${E} J; a energia mecânica dissipada é |W_at| = ${fat}·${d} = ${E} J.`,
          },
          {
            type: 'mc',
            statement: 'A energia mecânica dissipada pelo atrito:',
            correct: 'transforma-se em energia térmica e sonora, conservando a energia total',
            wrong: [
              'desaparece definitivamente',
              'retorna ao sistema na forma de energia cinética',
              'aumenta a energia potencial do sistema',
            ],
            explanation: 'A dissipação não destrói energia: ela muda de forma (calor, som). A energia total do sistema isolado continua a mesma.',
          },
        ];
      },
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
      apps: ({ randint, pick }) => {
        const m1 = pick([1, 2, 3]);
        const m2 = pick([2, 3, 5]);
        const k = randint(1, 10);
        const v1 = k * (m1 + m2);
        const v = (m1 * v1) / (m1 + m2);
        const perda = (m1 * v1 * v1) / 2 - ((m1 + m2) * v * v) / 2;
        return [
          {
            type: 'tf',
            statement: 'Em qualquer colisão sem forças externas resultantes, a quantidade de movimento total se conserva.',
            answer: true,
            explanation: 'A conservação da quantidade de movimento vale em todas as colisões de um sistema isolado; a energia cinética é que só se conserva nas elásticas.',
          },
          {
            type: 'numeric',
            statement: `Um bloco de ${m1} kg a ${v1} m/s colide e gruda em outro de ${m2} kg inicialmente parado. Qual é a energia cinética dissipada na colisão, em joules?`,
            value: perda,
            explanation: `Q se conserva: v = ${m1}·${v1}/${m1 + m2} = ${v} m/s. Antes: ½·${m1}·${v1}² = ${(m1 * v1 * v1) / 2} J; depois: ½·${m1 + m2}·${v}² = ${((m1 + m2) * v * v) / 2} J; dissipada = ${perda} J.`,
          },
          {
            type: 'mc',
            statement: 'Em uma colisão perfeitamente elástica entre dois corpos:',
            correct: 'a quantidade de movimento e a energia cinética total se conservam',
            wrong: [
              'apenas a energia cinética se conserva',
              'a quantidade de movimento se conserva, mas a energia cinética total diminui',
              'os corpos sempre seguem juntos após o choque',
            ],
            explanation: 'Por definição, a colisão elástica conserva as duas grandezas; nas inelásticas só a quantidade de movimento se conserva.',
          },
        ];
      },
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
        const v2 = m1 * k;
        const vfrag = (m1 * v2) / m2;
        return [
          {
            type: 'numeric',
            statement: `Um bloco de ${m1} kg a ${v1} m/s colide e gruda em outro de ${m2} kg inicialmente parado. Qual é a velocidade do conjunto após a colisão, em m/s?`,
            value: v,
            explanation: `Q antes = Q depois: ${m1}·${v1} = (${m1} + ${m2})·v, logo v = ${m1 * v1}/${m1 + m2} = ${v} m/s.`,
          },
          {
            type: 'numeric',
            statement: `Um corpo de ${m1 + m2} kg em repouso sobre gelo explode em dois fragmentos. O de ${m1} kg sai a ${v2} m/s. Qual é o módulo da velocidade do fragmento de ${m2} kg, em m/s?`,
            value: vfrag,
            explanation: `Q total permanece nula: ${m1}·${v2} = ${m2}·v, logo v = ${m1 * v2}/${m2} = ${vfrag} m/s.`,
          },
          {
            type: 'mc',
            statement: 'A conservação da quantidade de movimento em colisões se aplica:',
            correct: 'quando a resultante das forças externas é nula, ou desprezível durante o choque',
            wrong: [
              'apenas em colisões elásticas',
              'apenas quando a energia cinética se conserva',
              'apenas em explosões, nunca em colisões',
            ],
            explanation: 'É a consequência da terceira lei para um sistema isolado: forças internas se anulam aos pares, e forças externas desprezíveis não alteram Q.',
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
      apps: ({ pick, decimal }) => {
        const h0 = pick([20, 40, 80]);
        const h = h0 / 4;
        const e = Math.sqrt(h / h0);
        return [
          {
            type: 'tf',
            statement: 'Um coeficiente de restituição igual a 1 indica colisão perfeitamente elástica.',
            answer: true,
            explanation: 'e = 1 significa que a velocidade de afastamento iguala a de aproximação, sem perda de energia cinética.',
          },
          {
            type: 'numeric',
            statement: `Uma bola cai de ${h0} m de altura e, após quicar no chão, sobe até ${h} m. Qual é o coeficiente de restituição da colisão com o solo?`,
            value: e,
            explanation: `Na queda e na subida, v = √(2gh), então e = v_afast/v_aprox = √(${h}/${h0}) = ${decimal(e)}.`,
          },
          {
            type: 'mc',
            statement: 'Uma colisão perfeitamente inelástica tem coeficiente de restituição:',
            correct: 'e = 0, com os corpos seguindo juntos após o choque',
            wrong: [
              'e = 1, com máxima separação',
              '0 < e < 1, com perda parcial de energia',
              'e negativo, pois a energia é dissipada',
            ],
            explanation: 'Na colisão perfeitamente inelástica a velocidade de afastamento é nula: os corpos ficam juntos e e = 0.',
          },
        ];
      },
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
        const k = randint(2, 10) * 10;
        const x = randint(1, 2);
        const Wm = (k * x * x) / 2;
        return [
          {
            type: 'numeric',
            statement: `A força aplicada a um corpo cresce linearmente de zero até ${F} N enquanto o corpo se desloca ${d} m no sentido da força. Qual é o trabalho realizado, em joules?`,
            value: W,
            explanation: `A área do triângulo no gráfico F · d é W = F·d/2 = ${F}·${d}/2 = ${W} J.`,
          },
          {
            type: 'numeric',
            statement: `Uma mola de constante ${k} N/m é distendida em ${x} m a partir do repouso. Qual é o trabalho realizado pela força elástica, em joules?`,
            value: Wm,
            explanation: `W = ½ k x² = ½·${k}·${x}² = ${Wm} J.`,
          },
          {
            type: 'mc',
            statement: 'O trabalho de uma força variável, em um gráfico F × d, é igual:',
            correct: 'à área sob a curva entre as posições inicial e final',
            wrong: [
              'à inclinação da curva',
              'ao valor máximo de F multiplicado por d',
              'à área apenas quando a força é constante',
            ],
            explanation: 'A soma infinitesimal de F·dx é a área; para força constante, a área coincide com F·d.',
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
      apps: ({ randint, pick }) => {
        const d1 = randint(10, 40);
        const k = randint(2, 4);
        const d2 = d1 * k;
        const Fr = randint(10, 50) * k;
        const F = Fr / k;
        const vm = pick([2, 3, 4]);
        const Fa = randint(5, 20);
        const carga = Fa * vm;
        return [
          {
            type: 'numeric',
            statement: `Em uma alavanca, uma carga de ${Fr} N está a ${d1} cm do apoio. Qual é a força, em newtons, necessária a ${d2} cm do apoio para equilibrá-la?`,
            value: F,
            explanation: `F·d1 = F_r·d2, logo F = ${Fr}·${d1}/${d2} = ${F} N.`,
          },
          {
            type: 'numeric',
            statement: `Uma alavanca tem vantagem mecânica ${vm}. Para erguer uma carga de ${carga} N, qual é a força aplicada necessária, em newtons?`,
            value: Fa,
            explanation: `VM = F_resistente/F_aplicada, logo F_a = ${carga}/${vm} = ${Fa} N.`,
          },
          {
            type: 'mc',
            statement: 'Em uma máquina simples ideal, a vantagem mecânica:',
            correct: 'reduz a força aplicada, mas não reduz o trabalho total realizado',
            wrong: [
              'reduz também o trabalho realizado',
              'aumenta a energia do sistema',
              'só existe quando há atrito',
            ],
            explanation: 'A máquina troca força por deslocamento: F menor, porém percurso maior, com o mesmo trabalho (conservação do trabalho em máquinas ideais).',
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
        ['Centro de massa de um sistema', 'ponto que se move como se toda a massa estivesse concentrada nele', 'ponto que coincide sempre com o centro geométrico do corpo, mesmo com densidade variável'],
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
        const L = 2 * randint(5, 50);
        return [
          {
            type: 'numeric',
            statement: `Duas partículas estão sobre um eixo: ${m1} kg em x = ${x1} m e ${m2} kg em x = ${x2} m. Qual é a posição do centro de massa, em metros?`,
            value: xcm,
            explanation: `x_cm = (m1·x1 + m2·x2)/(m1 + m2) = (${m1}·${x1} + ${m2}·${x2})/${m1 + m2} = ${decimal(xcm)} m.`,
          },
          {
            type: 'numeric',
            statement: `Uma barra homogênea tem ${L} m de comprimento. A que distância de uma das extremidades fica o seu centro de massa, em metros?`,
            value: L / 2,
            explanation: `Em um corpo homogêneo e simétrico, o centro de massa coincide com o centro geométrico: ${L}/2 = ${L / 2} m.`,
          },
          {
            type: 'mc',
            statement: 'O centro de massa de um sistema isolado de partículas:',
            correct: 'move-se como se toda a massa estivesse nele, sob a ação das forças externas',
            wrong: [
              'fica sempre parado, independentemente do movimento',
              'só se altera por forças internas, como colisões entre as partes',
              'coincide sempre com o centro geométrico do sistema',
            ],
            explanation: 'F_ext = M·a_cm: forças internas não deslocam o centro de massa, que se comporta como uma partícula de massa total M.',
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
      apps: ({ pick }) => {
        const m = pick([1, 2]);
        const M = 4 * m;
        const h = pick([5, 20]);
        const vc = Math.sqrt(2 * 10 * h);
        const vb = (vc * (M + m)) / m;
        return [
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
          {
            type: 'numeric',
            statement: `Uma bala de ${m} kg é disparada contra um bloco de ${M} kg suspenso e fica alojada nele. Após a colisão, o conjunto sobe até ${h} m de altura. Qual era a velocidade da bala, em m/s? (use g = 10 m/s²)`,
            value: vb,
            explanation: `Na subida: v = √(2gh) = √(2·10·${h}) = ${vc} m/s. Na colisão (perfeitamente inelástica): m·v_b = (M + m)·v, logo v_b = (${M} + ${m})·${vc}/${m} = ${vb} m/s.`,
          },
          {
            type: 'mc',
            statement: 'A deformação da lataria de um carro em uma batida contribui para a segurança porque:',
            correct: 'aumenta o tempo de interação e reduz a força média para o mesmo impulso',
            wrong: [
              'aumenta a força média, protegendo o motorista',
              'elimina a conservação da quantidade de movimento',
              'devolve toda a energia cinética aos carros',
            ],
            explanation: 'Como no airbag, a deformação prolonga o choque: com o impulso I = F·Δt fixado, mais tempo significa menos força média.',
          },
        ];
      },
    },
  ],
};
