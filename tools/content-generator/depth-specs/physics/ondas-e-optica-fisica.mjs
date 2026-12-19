export default {
  discipline: 'physics',
  subject: 'ondas-e-optica-fisica',
  orderIndex: 29,
  title: 'Ondas e óptica física',
  description: 'Trilha universitária de ondas e óptica física: superposição, equação de onda, polarização, meios anisotrópicos, coerência, difração de Fraunhofer e Fresnel, redes, lasers, feixes gaussianos, interferômetros, dispersão, óptica não linear, espalhamento e óptica de Fourier.',
  context: 'Este tema trata a luz como onda, cobrindo polarização, interferência, difração, coerência e óptica moderna aplicada.',
  resources: [
    { title: 'Wikipédia — Óptica', url: 'https://pt.wikipedia.org/wiki/%C3%93ptica', kind: 'article' },
  ],
  skills: [
    {
      id: 'fis-ondas-e-optica-fisica-superposicao-e-interferencia',
      name: 'Superposição e interferência',
      description: 'Calcular interferência de duas ondas e diferenças de fase.',
      order: 201,
      prerequisites: [],
      concepts: [
        ['Princípio da superposição', 'o campo resultante é a soma dos campos de cada onda', 'a intensidade resultante é sempre a soma das intensidades'],
        ['Condição de interferência construtiva', 'ocorre quando as ondas chegam em fase e a amplitude resultante é máxima', 'ocorre quando as ondas chegam com diferença de fase de meia volta'],
        ['Interferência destrutiva', 'ocorre quando as ondas chegam em oposição de fase e a amplitude resultante é mínima', 'ocorre quando as ondas têm a mesma polarização e a mesma fase'],
        ['Diferença de caminho', 'diferença de percurso que gera a diferença de fase entre duas ondas', 'distância entre as fontes medida no instante inicial'],
      ],
      formulas: ['$I = I_1 + I_2 + 2\\sqrt{I_1 I_2}\\cos\\delta$', '$\\delta = \\frac{2\\pi}{\\lambda}\\Delta x$'],
      apps: ({ randint }) => {
        const n = randint(1, 7);
        const delta = 45 * n;
        return [{
          type: 'numeric',
          statement: `Duas ondas coerentes têm diferença de caminho $\\Delta x = \\frac{${n}}{8}\\lambda$. Calcule a diferença de fase em graus.`,
          value: delta,
          explanation: `$\\delta = \\frac{360^\\circ}{\\lambda} \\cdot \\frac{${n}}{8}\\lambda = ${delta}^\\circ$.`,
        }, {
          type: 'numeric',
          statement: `Se a diferença de caminho dobrasse ($\\Delta x = \\frac{${2 * n}}{8}\\lambda$), qual seria a nova diferença de fase em graus?`,
          value: 2 * delta,
          explanation: `$\\delta = \\frac{360^\\circ}{\\lambda} \\cdot \\frac{${2 * n}}{8}\\lambda = ${2 * delta}^\\circ$.`,
        }, {
          type: 'mc',
          statement: 'Duas ondas incoerentes de intensidades $I_1$ e $I_2$ se sobrepõem. A intensidade média resultante é:',
          correct: '$I_1 + I_2$',
          wrong: ['$I_1 - I_2$', '$(\\sqrt{I_1} + \\sqrt{I_2})^2$', 'zero, pois não há correlação'],
          explanation: 'Sem correlação de fase, o termo de interferência se anula em média: as intensidades se somam.',
        }];
      },
    },
    {
      id: 'fis-ondas-e-optica-fisica-equacao-de-onda',
      name: 'Equação de onda',
      description: 'Resolver ondas harmônicas e usar velocidade de fase.',
      order: 202,
      prerequisites: ['fis-ondas-e-optica-fisica-superposicao-e-interferencia'],
      concepts: [
        ['Equação de onda', 'equação diferencial linear de segunda ordem que descreve ondas', 'equação que descreve apenas ondas estacionárias'],
        ['Velocidade de fase', 'razão entre frequência angular e número de onda', 'velocidade de deslocamento máximo das partículas do meio'],
        ['Solução harmônica', 'combinação de senos e cossenos que satisfaz a equação de onda', 'soma de exponenciais que crescem sem limite no meio'],
      ],
      formulas: ['$\\frac{\\partial^2 y}{\\partial x^2} = \\frac{1}{v^2}\\frac{\\partial^2 y}{\\partial t^2}$', '$v = \\frac{\\omega}{k}$'],
      apps: ({ randint }) => {
        const l = randint(1, 5);
        const f = randint(2, 10) * 10;
        return [{
          type: 'numeric',
          statement: `Uma onda tem comprimento de onda $\\lambda = ${l}$ m e frequência $f = ${f}$ Hz. Calcule a velocidade de fase em m/s.`,
          value: l * f,
          explanation: `$v = \\lambda f = ${l} \\cdot ${f} = ${l * f}$ m/s.`,
        }, {
          type: 'numeric',
          statement: `Uma onda harmônica tem $\\omega = ${2 * l * f}$ rad/s e número de onda $k = ${2 * l}$ rad/m. Calcule a velocidade de fase $v = \\omega/k$ em m/s.`,
          value: f,
          explanation: `$v = \\frac{\\omega}{k} = \\frac{${2 * l * f}}{${2 * l}} = ${f}$ m/s.`,
        }, {
          type: 'mc',
          statement: 'A velocidade de fase de uma onda harmônica é dada por:',
          correct: '$\\omega/k$',
          wrong: ['$\\omega k$', '$k/\\omega$', '$\\lambda T^2$'],
          explanation: 'Por definição $v_f = \\omega/k = \\lambda f$.',
        }];
      },
    },
    {
      id: 'fis-ondas-e-optica-fisica-polarizacao',
      name: 'Polarização',
      description: 'Analisar polarização linear e circular e aplicar a lei de Malus.',
      order: 301,
      prerequisites: ['fis-ondas-e-optica-fisica-equacao-de-onda'],
      concepts: [
        ['Polarização linear', 'campo elétrico oscila em um único plano', 'campo elétrico gira descrevendo uma elipse'],
        ['Lei de Malus', 'intensidade transmitida por analisador é $I_0 \\cos^2\\theta$', 'intensidade transmitida independente do ângulo entre polarizadores'],
        ['Polarização circular', 'extremidade do vetor campo elétrico descreve um círculo', 'campo elétrico oscila em fase em duas direções perpendiculares'],
        ['Ângulo de Brewster', 'ângulo de incidência em que a luz refletida é totalmente polarizada', 'ângulo em que toda a luz é absorvida pelo dielétrico'],
      ],
      formulas: ['$I = I_0 \\cos^2\\theta$', '$\\tan\\theta_B = \\frac{n_2}{n_1}$'],
      apps: ({ pick }) => {
        const theta = pick([0, 30, 45, 60, 90]);
        const i = Math.round(100 * Math.cos((theta * Math.PI) / 180) ** 2);
        return [{
          type: 'numeric',
          statement: `Luz de intensidade $I_0 = 100$ W/m² incide em um analisador com eixo a $\\theta = ${theta}^\\circ$ da polarização. Calcule a intensidade transmitida em W/m².`,
          value: i,
          explanation: `$I = I_0 \\cos^2\\theta = 100 \\cdot \\cos^2(${theta}^\\circ) = ${i}$ W/m².`,
        }, {
          type: 'numeric',
          statement: `Se o analisador girasse para o dobro do ângulo ($\\theta = ${2 * theta}^\\circ$), qual seria a intensidade transmitida em W/m²?`,
          value: Math.round(100 * Math.cos((2 * theta * Math.PI) / 180) ** 2),
          explanation: `$I = 100 \\cos^2(${2 * theta}^\\circ) = ${Math.round(100 * Math.cos((2 * theta * Math.PI) / 180) ** 2)}$ W/m².`,
        }, {
          type: 'mc',
          statement: 'Na incidência pelo ângulo de Brewster, a luz refletida é:',
          correct: 'totalmente polarizada na direção perpendicular ao plano de incidência',
          wrong: [
            'não polarizada',
            'totalmente absorvida pelo dielétrico',
            'polarizada circularmente',
          ],
          explanation: 'Em $\\theta_B$ com $\\tan\\theta_B = n_2/n_1$, a componente paralela ao plano de incidência não é refletida: sobra a perpendicular.',
        }];
      },
    },
    {
      id: 'fis-ondas-e-optica-fisica-meios-anisotropicos-e-birrefringencia',
      name: 'Meios anisotrópicos e birrefringência',
      description: 'Interpretar eixo óptico, birrefringência e lâminas de retardo.',
      order: 302,
      prerequisites: ['fis-ondas-e-optica-fisica-polarizacao'],
      concepts: [
        ['Birrefringência', 'dois índices de refração distintos para direções de polarização diferentes', 'índice de refração igual em todas as direções do cristal'],
        ['Eixo óptico', 'direção em que os dois modos de propagação têm a mesma velocidade', 'direção em que a luz é sempre absorvida'],
        ['Lâmina de meia onda', 'lâmina que introduz diferença de fase de $\\pi$ entre os modos', 'lâmina que introduz diferença de fase de $2\\pi$ entre os modos'],
      ],
      formulas: ['$\\Delta \\phi = \\frac{2\\pi}{\\lambda}(n_e - n_o)d$'],
      apps: ({ pick }) => {
        const dn = pick([0.01, 0.005]);
        const d = (500 / (2 * dn)) / 1000;
        return [{
          type: 'numeric',
          statement: `Uma lâmina de meia onda para $\\lambda = 500$ nm tem birrefringência $\\Delta n = ${String(dn).replace('.', ',')}$. Calcule sua espessura $d$ em micrômetros.`,
          value: d,
          explanation: `$d = \\frac{\\lambda}{2\\Delta n} = \\frac{500\\; nm}{2 \\cdot ${String(dn).replace('.', ',')}} = ${d}$ $\\mu$m.`,
        }, {
          type: 'numeric',
          statement: `Se o comprimento de onda fosse $1000$ nm, qual seria a espessura da lâmina de meia onda em micrômetros, com a mesma birrefringência $\\Delta n = ${String(dn).replace('.', ',')}$?`,
          value: 2 * d,
          explanation: `$d$ é proporcional a $\\lambda$: $2 \\cdot ${d} = ${2 * d}$ $\\mu$m.`,
        }, {
          type: 'mc',
          statement: 'Em um cristal birrefringente, os raios ordinário e extraordinário:',
          correct: 'têm índices de refração diferentes, exceto ao longo do eixo óptico',
          wrong: [
            'têm sempre a mesma velocidade',
            'não podem se recombinar',
            'só existem em meios isotrópicos',
          ],
          explanation: 'A birrefringência faz $n_o \\neq n_e$ na maioria das direções; sobre o eixo óptico os dois modos coincidem.',
        }];
      },
    },
    {
      id: 'fis-ondas-e-optica-fisica-interferencia-e-coerencia',
      name: 'Interferência e coerência',
      description: 'Relacionar coerência temporal e espacial à visibilidade das franjas.',
      order: 303,
      prerequisites: ['fis-ondas-e-optica-fisica-meios-anisotropicos-e-birrefringencia'],
      concepts: [
        ['Coerência temporal', 'correlação de fase da onda consigo mesma em tempos diferentes', 'capacidade de a onda manter a mesma direção de propagação'],
        ['Coerência espacial', 'correlação de fase entre pontos diferentes da frente de onda', 'correlação entre instantes diferentes no mesmo ponto'],
        ['Comprimento de coerência', 'distância em que a defasagem aleatória degrada a interferência', 'distância total percorrida pela luz desde a fonte'],
        ['Visibilidade de franjas', 'razão de contraste entre máximo e mínimo das franjas', 'frequência espacial das franjas'],
      ],
      formulas: ['$L_c \\approx c \\tau_c$', '$V = \\frac{I_{max} - I_{min}}{I_{max} + I_{min}}$'],
      apps: () => [{
        type: 'numeric',
        statement: 'Com tempo de coerência $\\tau_c = 2$ ns e $c = 3 \\times 10^8$ m/s, calcule o comprimento de coerência $L_c \\approx c\\,\\tau_c$ em metros.',
        value: 0.6,
        explanation: '$L_c = 3 \\times 10^8 \\cdot 2 \\times 10^{-9} = 0{,}6$ m.',
      }, {
        type: 'mc',
        statement: 'A visibilidade das franjas de interferência diminui quando:',
        correct: 'a diferença de caminho ultrapassa o comprimento de coerência',
        wrong: [
          'as fontes são perfeitamente coerentes',
          'a intensidade das fontes aumenta',
          'a luz é estritamente monocromática',
        ],
        explanation: 'Fora do tempo de coerência, a defasagem aleatória descorrelaciona as ondas e as franjas se apagam.',
      }, {
        type: 'tf',
        statement: 'A coerência temporal está ligada à largura espectral da fonte.',
        answer: true,
        explanation: '$\\tau_c \\sim 1/\\Delta\\nu$: quanto mais larga a banda espectral, menor o tempo de coerência.',
      }],
    },
    {
      id: 'fis-ondas-e-optica-fisica-difracao-de-fraunhofer',
      name: 'Difração de Fraunhofer',
      description: 'Aplicar a difração de campo distante a fendas simples e aberturas.',
      order: 304,
      prerequisites: ['fis-ondas-e-optica-fisica-interferencia-e-coerencia'],
      concepts: [
        ['Difração de Fraunhofer', 'difração de campo distante em que a onda incidente é aproximadamente plana', 'difração de campo próximo com obstáculo na frente da lente'],
        ['Mínimos de fenda simples', 'condição $a \\sin\\theta = m\\lambda$ para mínimos de intensidade, com $m$ inteiro não nulo', 'condição $a \\sin\\theta = (m+1/2)\\lambda$ para mínimos'],
        ['Largura do máximo central', 'largura angular inversamente proporcional à largura da fenda', 'largura angular proporcional à largura da fenda'],
      ],
      formulas: ['$a \\sin\\theta = m\\lambda$', '$I(\\theta) = I_0 \\left(\\frac{\\sin\\beta}{\\beta}\\right)^2$'],
      apps: () => [{
        type: 'numeric',
        statement: 'Em uma fenda simples de largura $a = 1\\ \\mu$m iluminada com $\\lambda = 500$ nm, calcule $\\sin\\theta$ correspondente ao primeiro mínimo ($m = 1$).',
        value: 0.5,
        explanation: '$\\sin\\theta = \\frac{m\\lambda}{a} = \\frac{500 \\times 10^{-9}}{1 \\times 10^{-6}} = 0{,}5$.',
      }, {
        type: 'mc',
        statement: 'A largura angular do máximo central de difração de uma fenda simples:',
        correct: 'aumenta quando a largura da fenda diminui',
        wrong: [
          'aumenta quando a largura da fenda aumenta',
          'não depende da largura da fenda',
          'depende apenas da intensidade incidente',
        ],
        explanation: 'Os mínimos ocorrem em $\\sin\\theta = \\lambda/a$: fenda menor espalha mais a luz.',
      }, {
        type: 'tf',
        statement: 'Na difração de Fraunhofer, a frente de onda incidente é aproximadamente plana sobre a abertura.',
        answer: true,
        explanation: 'É o regime de campo distante (ou com lente), em que raios chegam praticamente paralelos.',
      }],
    },
    {
      id: 'fis-ondas-e-optica-fisica-difracao-de-fresnel',
      name: 'Difração de Fresnel',
      description: 'Descrever difração de campo próximo e zonas de Fresnel.',
      order: 305,
      prerequisites: ['fis-ondas-e-optica-fisica-difracao-de-fraunhofer'],
      concepts: [
        ['Difração de Fresnel', 'difração de campo próximo em que a curvatura da frente de onda não é desprezível', 'difração em que raios são paralelos e a frente de onda é plana'],
        ['Zonas de Fresnel', 'regiões anulares que contribuem alternadamente em fase e em oposição', 'regiões circulares em que a amplitude é sempre máxima'],
        ['Integral de difração', 'integral sobre a abertura com fator de fase quadrático na aproximação parabólica', 'produto simples da abertura pela distância de observação'],
      ],
      formulas: ['$U(P) \\propto \\int_{abertura} e^{i k \\frac{(x-x_P)^2 + (y-y_P)^2}{2z}} dx\\,dy$'],
      apps: () => [{
        type: 'numeric',
        statement: 'Para uma abertura circular de raio $1$ mm, $\\lambda = 500$ nm e distância de observação $z = 1$ m, calcule o número de zonas de Fresnel $N \\approx a^2/(\\lambda z)$.',
        value: 2,
        explanation: '$N = \\frac{(10^{-3})^2}{500 \\times 10^{-9} \\cdot 1} = \\frac{10^{-6}}{5 \\times 10^{-7}} = 2$.',
      }, {
        type: 'mc',
        statement: 'A difração de Fresnel difere da de Fraunhofer por:',
        correct: 'tratar o campo próximo, em que a curvatura da frente de onda não é desprezível',
        wrong: [
          'valer apenas para raios X',
          'ser independente da distância de observação',
          'exigir uma lente convergente',
        ],
        explanation: 'Em Fresnel, o termo quadrático de fase na distância importa; Fraunhofer é o limite de campo distante com frente de onda plana.',
      }, {
        type: 'tf',
        statement: 'O número de zonas de Fresnel que cabem na abertura cresce quando a distância de observação diminui.',
        answer: true,
        explanation: '$N \\approx a^2/(\\lambda z)$: reduzindo $z$, mais zonas contribuem.',
      }],
    },
    {
      id: 'fis-ondas-e-optica-fisica-redes-de-difracao',
      name: 'Redes de difração',
      description: 'Calcular máximos e poder resolvente de redes.',
      order: 306,
      prerequisites: ['fis-ondas-e-optica-fisica-difracao-de-fresnel'],
      concepts: [
        ['Rede de difração', 'estrutura periódica que separa comprimentos de onda por interferência', 'lâmina que absorve todos os comprimentos de onda exceto um'],
        ['Equação da rede', '$d \\sin\\theta = m\\lambda$ para máximos principais', '$d \\cos\\theta = m\\lambda$ para máximos principais'],
        ['Poder resolvente', '$R = mN$ cresce com a ordem e o número de fendas iluminadas', 'resolução independente do número de fendas'],
      ],
      formulas: ['$d \\sin\\theta = m\\lambda$', '$R = \\frac{\\lambda}{\\Delta \\lambda} = mN$'],
      apps: ({ randint }) => {
        const m = randint(1, 4);
        const n = randint(100, 900) * 10;
        return [{
          type: 'numeric',
          statement: `Uma rede tem $N = ${n}$ fendas iluminadas e opera na ordem $m = ${m}$. Calcule o poder resolvente $R$.`,
          value: m * n,
          explanation: `$R = mN = ${m} \\cdot ${n} = ${m * n}$.`,
        }, {
          type: 'numeric',
          statement: `Se a rede operasse na ordem dobrada ($m = ${2 * m}$), com as mesmas ${n} fendas iluminadas, qual seria o poder resolvente?`,
          value: 2 * m * n,
          explanation: `$R = ${2 * m} \\cdot ${n} = ${2 * m * n}$.`,
        }, {
          type: 'mc',
          statement: 'Em uma rede de difração, os máximos principais de ordem $m$ ocorrem quando:',
          correct: 'a diferença de caminho entre fendas vizinhas é $m\\lambda$',
          wrong: [
            'as fendas interferem destrutivamente',
            'a luz é polarizada circularmente',
            'a largura da fenda é maior que $\\lambda$',
          ],
          explanation: 'As contribuições de todas as fendas se somam em fase quando $d\\sin\\theta = m\\lambda$.',
        }];
      },
    },
    {
      id: 'fis-ondas-e-optica-fisica-lasers',
      name: 'Lasers',
      description: 'Explicar emissão estimulada, inversão de população e cavidade ressonante.',
      order: 307,
      prerequisites: ['fis-ondas-e-optica-fisica-redes-de-difracao'],
      concepts: [
        ['Emissão estimulada', 'fóton incide e estimula a emissão de outro fóton em fase', 'absorção de fóton que reduz a ocupação do estado excitado'],
        ['Inversão de população', 'ocupação maior no nível superior que no inferior, necessária para ganho', 'equilíbrio térmico com ocupação maior no nível inferior'],
        ['Cavidade ressonante', 'conjunto de espelhos que seleciona modos e realimenta o ganho', 'meio amplificador que dispensa espelhos'],
      ],
      apps: ({ pick }) => {
        const lambda = pick([620, 248, 310, 1240]);
        const e = 1240 / lambda;
        return [{
          type: 'numeric',
          statement: `Um fóton tem comprimento de onda $\\lambda = ${lambda}$ nm. Com $hc = 1240$ eV nm, calcule sua energia em eV.`,
          value: e,
          explanation: `$E = \\frac{hc}{\\lambda} = \\frac{1240}{${lambda}} = ${e}$ eV.`,
        }, {
          type: 'numeric',
          statement: 'Um fóton tem energia $E = 2$ eV. Com $hc = 1240$ eV nm, calcule seu comprimento de onda em nm.',
          value: 620,
          explanation: `$\\lambda = \\frac{hc}{E} = \\frac{1240}{2} = 620$ nm.`,
        }, {
          type: 'mc',
          statement: 'A inversão de população é necessária para o laser porque:',
          correct: 'garante ganho óptico: há mais emissão estimulada do que absorção',
          wrong: [
            'aumenta a energia de ponto zero da cavidade',
            'reduz o índice de refração a zero',
            'é exigida pela primeira lei da termodinâmica',
          ],
          explanation: 'Com mais átomos no nível superior, a emissão estimulada supera a absorção e a luz é amplificada.',
        }];
      },
    },
    {
      id: 'fis-ondas-e-optica-fisica-feixes-gaussianos',
      name: 'Feixes gaussianos',
      description: 'Caracterizar cintura, divergência e propagação de feixes gaussianos.',
      order: 308,
      prerequisites: ['fis-ondas-e-optica-fisica-lasers'],
      concepts: [
        ['Feixe gaussiano', 'perfil transversal de intensidade gaussiano com cintura $w_0$', 'feixe de intensidade uniforme na seção transversal'],
        ['Cintura do feixe', 'raio em que a intensidade cai a $1/e^2$ do máximo no foco', 'distância total percorrida pelo feixe'],
        ['Divergência do feixe', 'abertura angular inversamente proporcional à cintura', 'abertura angular proporcional à cintura'],
      ],
      formulas: ['$\\theta \\approx \\frac{\\lambda}{\\pi w_0}$'],
      apps: () => [{
        type: 'numeric',
        statement: 'Se a cintura de um feixe gaussiano dobra, por qual fator a divergência angular $\\theta \\approx \\lambda/(\\pi w_0)$ se multiplica?',
        value: 0.5,
        explanation: '$\\theta \\propto 1/w_0$: dobrando $w_0$, a divergência cai pela metade.',
      }, {
        type: 'mc',
        statement: 'A divergência de um feixe gaussiano é:',
        correct: 'inversamente proporcional à cintura',
        wrong: [
          'proporcional à cintura',
          'independente da cintura',
          'função apenas da potência do feixe',
        ],
        explanation: '$\\theta \\approx \\lambda/(\\pi w_0)$: feixe mais estreito no foco diverge mais rapidamente.',
      }, {
        type: 'tf',
        statement: 'O perfil de intensidade de um feixe gaussiano é máximo no eixo e decai radialmente.',
        answer: true,
        explanation: '$I(r) = I_0 e^{-2r^2/w^2}$: máximo no eixo e queda gaussiana com a distância radial.',
      }],
    },
    {
      id: 'fis-ondas-e-optica-fisica-interferometros',
      name: 'Interferômetros',
      description: 'Interpretar Michelson e Mach–Zehnder e contar franjas.',
      order: 309,
      prerequisites: ['fis-ondas-e-optica-fisica-feixes-gaussianos'],
      concepts: [
        ['Interferômetro de Michelson', 'divisão em dois braços com recombinação que produz franjas sensíveis à diferença de caminho', 'dispositivo que mede apenas a intensidade absoluta da fonte'],
        ['Interferômetro de Mach–Zehnder', 'dois caminhos separados espacialmente em configuração de dois divisores', 'cavidade ressonante com um único espelho'],
        ['Franjas de igual espessura', 'franjas localizadas formadas por diferença de caminho devida à espessura do filme', 'franjas formadas pela polarização da luz'],
      ],
      formulas: ['$\\Delta x = 2 d \\cos\\theta$'],
      apps: ({ randint }) => {
        const k = randint(2, 10);
        const d = 250 * k;
        return [{
          type: 'numeric',
          statement: `No interferômetro de Michelson, um espelho se desloca $d = ${d}$ nm com $\\lambda = 500$ nm. Quantas franjas passam por um ponto fixo?`,
          value: k,
          explanation: `$N = \\frac{2d}{\\lambda} = \\frac{2 \\cdot ${d}}{500} = ${k}$ franjas.`,
        }, {
          type: 'numeric',
          statement: `Se o deslocamento do espelho fosse o dobro ($d = ${2 * d}$ nm), quantas franjas passariam pelo ponto fixo?`,
          value: 2 * k,
          explanation: `$N$ é proporcional a $d$: $2 \\cdot ${k} = ${2 * k}$ franjas.`,
        }, {
          type: 'mc',
          statement: 'No interferômetro de Michelson, deslocar o espelho de uma distância $d$ altera a diferença de caminho em:',
          correct: '$2d$, pois a luz percorre o braço duas vezes',
          wrong: ['$d$', '$d/2$', '$4d$'],
          explanation: 'A ida e a volta no braço somam $2d$ de caminho adicional para cada franja.',
        }];
      },
    },
    {
      id: 'fis-ondas-e-optica-fisica-velocidade-de-grupo-e-dispersao',
      name: 'Velocidade de grupo e dispersão',
      description: 'Distinguir velocidade de fase e de grupo a partir da relação de dispersão.',
      order: 310,
      prerequisites: ['fis-ondas-e-optica-fisica-interferometros'],
      concepts: [
        ['Velocidade de grupo', 'velocidade do envelope do pacote de ondas', 'velocidade de cada frente de onda individual'],
        ['Dispersão de ondas', 'dependência da velocidade de fase com o número de onda', 'variação da amplitude da onda com a distância'],
        ['Relação de dispersão', 'relação entre frequência angular e número de onda para o meio', 'relação entre intensidade e polarização da onda'],
      ],
      formulas: ['$v_g = \\frac{d\\omega}{dk}$', '$v_g = v_f - \\lambda \\frac{dv_f}{d\\lambda}$'],
      apps: ({ randint }) => {
        const a = randint(1, 4);
        const k = randint(1, 5);
        return [{
          type: 'numeric',
          statement: `Um meio tem relação de dispersão $\\omega = ${a} k^2$ em unidades do SI. Calcule a velocidade de grupo em $k = ${k}$ m⁻¹.`,
          value: 2 * a * k,
          explanation: `$v_g = \\frac{d\\omega}{dk} = 2 \\cdot ${a} \\cdot k = ${2 * a} \\cdot ${k} = ${2 * a * k}$ m/s.`,
        }, {
          type: 'numeric',
          statement: `Ainda com $\\omega = ${a} k^2$, calcule a velocidade de fase $v_f = \\omega/k$ em $k = ${k}$ m⁻¹, em m/s.`,
          value: a * k,
          explanation: `$v_f = \\frac{\\omega}{k} = ${a} k = ${a} \\cdot ${k} = ${a * k}$ m/s.`,
        }, {
          type: 'mc',
          statement: 'Em um meio dispersivo, a velocidade de grupo:',
          correct: 'é a velocidade do envelope e pode diferir da velocidade de fase',
          wrong: [
            'é sempre igual à velocidade de fase',
            'é sempre maior que $c$',
            'não tem relação com a relação de dispersão',
          ],
          explanation: '$v_g = d\\omega/dk$ descreve o pacote de ondas; $v_f = \\omega/k$ descreve cada frente. Elas coincidem só sem dispersão.',
        }];
      },
    },
    {
      id: 'fis-ondas-e-optica-fisica-optica-nao-linear',
      name: 'Óptica não linear',
      description: 'Interpretar susceptibilidade não linear, segundo harmônico e efeito Kerr.',
      order: 311,
      prerequisites: ['fis-ondas-e-optica-fisica-velocidade-de-grupo-e-dispersao'],
      concepts: [
        ['Susceptibilidade não linear', 'resposta da polarização que depende de potências superiores do campo', 'resposta linear em que a polarização é proporcional ao campo'],
        ['Geração de segundo harmônico', 'conversão de dois fótons em um de frequência dupla em meio não linear', 'absorção de dois fótons que reduz a frequência'],
        ['Efeito Kerr', 'índice de refração dependente da intensidade', 'ganho de energia da luz proporcional à distância percorrida'],
      ],
      formulas: ['$P = \\varepsilon_0(\\chi^{(1)} E + \\chi^{(2)} E^2 + \\chi^{(3)} E^3 + \\dots)$', '$n = n_0 + n_2 I$'],
      apps: ({ randint }) => {
        const f = randint(100, 400);
        return [{
          type: 'numeric',
          statement: `Um laser fundamental opera a $${f}$ THz e gera o segundo harmônico em um cristal não linear. Calcule a frequência do segundo harmônico em THz.`,
          value: 2 * f,
          explanation: `A geração de segundo harmônico dobra a frequência: $2 \\cdot ${f} = ${2 * f}$ THz.`,
        }, {
          type: 'mc',
          statement: 'A geração de segundo harmônico exige:',
          correct: 'meio com $\\chi^{(2)}$ não nulo, isto é, sem simetria de inversão',
          wrong: [
            'meio centrossimétrico',
            'vácuo perfeito',
            'meio estritamente linear',
          ],
          explanation: 'Em meios com simetria de inversão, $\\chi^{(2)} = 0$; cristais não centrossimétricos permitem o termo quadrático.',
        }, {
          type: 'tf',
          statement: 'No efeito Kerr, o índice de refração depende da intensidade da luz.',
          answer: true,
          explanation: '$n = n_0 + n_2 I$: a resposta $\\chi^{(3)}$ modifica o índice conforme a intensidade.',
        }];
      },
    },
    {
      id: 'fis-ondas-e-optica-fisica-espalhamento-de-luz',
      name: 'Espalhamento de luz',
      description: 'Distinguir espalhamento Rayleigh, Raman e Compton.',
      order: 312,
      prerequisites: ['fis-ondas-e-optica-fisica-optica-nao-linear'],
      concepts: [
        ['Espalhamento Rayleigh', 'espalhamento elástico por partículas muito menores que o comprimento de onda com intensidade proporcional a $\\lambda^{-4}$', 'processo inelástico que muda o comprimento de onda da luz'],
        ['Espalhamento Raman', 'espalhamento inelástico com deslocamento de frequência por modos moleculares', 'espalhamento elástico sem mudança de frequência'],
        ['Espalhamento Compton', 'espalhamento inelástico de fótons por elétrons com transferência de energia', 'espalhamento por partículas grandes em que a cor não muda'],
      ],
      formulas: ['$I_{Rayleigh} \\propto \\frac{1}{\\lambda^4}$'],
      apps: ({ pick }) => {
        const m = pick([2, 3]);
        return [{
          type: 'numeric',
          statement: `O comprimento de onda da luz espalhada por Rayleigh é multiplicado por ${m}. Por qual fator a intensidade espalhada se multiplica?`,
          value: `1/${m ** 4}`,
          explanation: `Como $I \\propto \\lambda^{-4}$, multiplicar $\\lambda$ por ${m} divide a intensidade por $${m}^4 = ${m ** 4}$.`,
        }, {
          type: 'numeric',
          statement: 'Se o comprimento de onda dobrar, por qual fator a intensidade espalhada por Rayleigh é dividida?',
          value: 16,
          explanation: '$I \\propto \\lambda^{-4}$: dobrando $\\lambda$, o fator é $2^4 = 16$.',
        }, {
          type: 'mc',
          statement: 'O espalhamento Raman se distingue do Rayleigh por:',
          correct: 'ser inelástico, com deslocamento de frequência pelos modos moleculares',
          wrong: [
            'ser elástico, sem mudança de frequência',
            'não depender da molécula espalhadora',
            'ocorrer apenas no vácuo',
          ],
          explanation: 'No Raman, o fóton troca energia com modos vibracionais ou rotacionais: a luz espalhada muda de frequência.',
        }];
      },
    },
    {
      id: 'fis-ondas-e-optica-fisica-optica-de-fourier',
      name: 'Óptica de Fourier',
      description: 'Relacionar lentes, plano focal e filtragem espacial à transformada de Fourier.',
      order: 313,
      prerequisites: ['fis-ondas-e-optica-fisica-espalhamento-de-luz'],
      concepts: [
        ['Plano focal de lente', 'a lente realiza a transformada de Fourier do campo da abertura no plano focal', 'a lente forma a imagem geométrica exata no plano focal'],
        ['Filtragem espacial', 'bloqueio seletivo de frequências no plano de Fourier', 'aumento de resolução bloqueando o máximo central'],
        ['Função de transferência óptica', 'resposta do sistema óptico em frequência espacial', 'amplitude da luz transmitida pela lente'],
      ],
      formulas: ['$U_f(u,v) \\propto \\int U(x,y) e^{-i 2\\pi (ux + vy)} dx\\,dy$'],
      apps: () => [{
        type: 'numeric',
        statement: 'A transformada de Fourier de uma abertura quadrada de lado $a$ tem o primeiro zero em $u = 1/a$. Para $a = 2$ mm, calcule esse zero em mm⁻¹.',
        value: 0.5,
        explanation: '$u_0 = \\frac{1}{a} = \\frac{1}{2} = 0{,}5$ mm⁻¹.',
      }, {
        type: 'mc',
        statement: 'No plano focal de uma lente, obtém-se:',
        correct: 'a transformada de Fourier do campo na abertura',
        wrong: [
          'a imagem geométrica exata da abertura',
          'a polarização da luz',
          'o espectro temporal do pulso',
        ],
        explanation: 'A lente faz exatamente a transformada de Fourier óptica: cada ponto do plano focal corresponde a uma frequência espacial da abertura.',
      }, {
        type: 'tf',
        statement: 'Bloquear o máximo central no plano de Fourier remove as frequências espaciais baixas.',
        answer: true,
        explanation: 'O máximo central corresponde às baixas frequências espaciais (componentes de variação lenta); bloqueá-lo dá filtragem passa-alta.',
      }],
    },
  ],
};
