export default {
  discipline: 'physics',
  subject: 'fisica-estatistica',
  orderIndex: 27,
  title: 'Física estatística',
  description: 'Trilha universitária de física estatística: probabilidade, ensembles, espaço de fase e ergodicidade, microcanônico, canônico, função de partição, grande canônico, estatísticas quânticas, gases ideais quânticos, teoria cinética, difusão, cadeias de Markov, entropia e informação, Ising e flutuação–dissipação.',
  context: 'Este tema conecta a mecânica estatística de equilíbrio à termodinâmica, passando por ensembles, funções de partição e distribuições quânticas até transições de fase.',
  resources: [
    { title: 'Wikipédia — Física estatística', url: 'https://pt.wikipedia.org/wiki/F%C3%ADsica_estat%C3%ADstica', kind: 'article' },
  ],
  skills: [
    {
      id: 'fis-fisica-estatistica-probabilidade-e-distribuicoes',
      name: 'Probabilidade e distribuições',
      description: 'Calcular valores esperados, variâncias e interpretar distribuições usuais.',
      order: 201,
      prerequisites: [],
      concepts: [
        ['Variável aleatória', 'função que associa um número real a cada resultado de um experimento', 'valor fixo obtido em toda repetição do experimento'],
        ['Valor esperado', 'média ponderada pelos valores da distribuição de probabilidade', 'valor mais frequente da distribuição, sempre igual à média'],
        ['Variância', 'valor esperado do quadrado do desvio em relação à média', 'desvio padrão elevado ao cubo'],
        ['Distribuição gaussiana', 'distribuição contínua simétrica definida por média e variância', 'distribuição uniforme em que todos os valores têm a mesma probabilidade'],
      ],
      formulas: ['$\\langle X \\rangle = \\sum_i x_i p_i$', '$\\mathrm{Var}(X) = \\langle X^2 \\rangle - \\langle X \\rangle^2$'],
      apps: ({ pick, decimal }) => {
        const n = pick([5, 7, 9]);
        return [{
          type: 'numeric',
          statement: `Uma variável aleatória assume com igual probabilidade os inteiros de 1 a ${n}. Calcule o valor esperado.`,
          value: (n + 1) / 2,
          explanation: `A média de uma sequência uniforme de inteiros é $\\frac{n+1}{2} = \\frac{${n}+1}{2} = ${(n + 1) / 2}$.`,
        }, {
          type: 'numeric',
          statement: `Para a mesma variável uniforme de 1 a ${n}, calcule a variância $\\mathrm{Var}(X) = \\frac{n^2 - 1}{12}$.`,
          value: decimal((n * n - 1) / 12),
          explanation: `$\\mathrm{Var}(X) = \\frac{${n}^2 - 1}{12} = \\frac{${n * n - 1}}{12} = ${decimal((n * n - 1) / 12)}$.`,
        }, {
          type: 'mc',
          statement: 'Em uma distribuição gaussiana, a média coincide com:',
          correct: 'o valor mais provável, pois a distribuição é simétrica',
          wrong: [
            'o desvio padrão',
            'a variância',
            'zero, em qualquer caso',
          ],
          explanation: 'A gaussiana é simétrica em torno da média, que é também mediana e moda.',
        }];
      },
    },
    {
      id: 'fis-fisica-estatistica-ensembles-e-microestados',
      name: 'Ensembles e microestados',
      description: 'Distinguir microestados, macroestados e ensembles estatísticos.',
      order: 202,
      prerequisites: ['fis-fisica-estatistica-probabilidade-e-distribuicoes'],
      concepts: [
        ['Microestado', 'especificação completa do estado microscópico de um sistema', 'estado macroscópico descrito por pressão e temperatura'],
        ['Macroestado', 'descrição por variáveis macroscópicas como energia, volume e número de partículas', 'configuração microscópica exata de cada partícula'],
        ['Ensemble estatístico', 'conjunto de cópias do sistema com condições macroscópicas fixas', 'uma única realização microscópica observada em laboratório'],
        ['Hipótese ergódica', 'média temporal de uma observável igual à média sobre o ensemble', 'garantia de que todo microestado tem a mesma energia'],
      ],
      apps: () => [{
        type: 'mc',
        statement: 'Um ensemble estatístico é:',
        correct: 'um conjunto de cópias do sistema com as mesmas condições macroscópicas',
        wrong: [
          'uma única trajetória observada em laboratório',
          'o conjunto de todas as energias possíveis do sistema',
          'a soma dos estados quânticos de uma partícula',
        ],
        explanation: 'O ensemble substitui médias temporais de uma amostra por médias sobre muitas cópias preparadas igualmente.',
      }, {
        type: 'tf',
        statement: 'No ensemble microcanônico, a energia total é fixa.',
        answer: true,
        explanation: 'O microcanônico descreve sistemas isolados: $E$, $V$ e $N$ constantes.',
      }],
    },
    {
      id: 'fis-fisica-estatistica-espaco-de-fases-e-ergodicidade',
      name: 'Espaço de fase e ergodicidade',
      description: 'Interpretar o espaço de fase estatístico e o papel da ergodicidade.',
      order: 301,
      prerequisites: ['fis-fisica-estatistica-ensembles-e-microestados'],
      concepts: [
        ['Espaço de fase estatístico', 'espaço das posições e momentos de todas as partículas do sistema', 'espaço das variáveis macroscópicas do sistema'],
        ['Ergodicidade', 'propriedade de o sistema visitar todos os estados acessíveis em tempos suficientemente longos', 'propriedade de o sistema permanecer sempre no estado inicial'],
        ['Superfície de energia', 'conjunto de microestados com energia fixa em sistema isolado', 'conjunto de estados com pressão fixa'],
      ],
      apps: () => [{
        type: 'mc',
        statement: 'A hipótese ergódica afirma que:',
        correct: 'a média temporal de uma observável é igual à média sobre o ensemble',
        wrong: [
          'todo microestado tem a mesma energia',
          'o sistema nunca muda de estado',
          'a entropia é sempre máxima',
        ],
        explanation: 'A ergodicidade justifica trocar médias temporais medidas em laboratório por médias estatísticas sobre o ensemble.',
      }, {
        type: 'tf',
        statement: 'Em um sistema isolado, a superfície de energia reúne os microestados com energia fixa.',
        answer: true,
        explanation: 'Com $E$ constante, a dinâmica ocorre sobre a hipersuperfície de energia no espaço de fase.',
      }],
    },
    {
      id: 'fis-fisica-estatistica-ensemble-microcanonico',
      name: 'Ensemble microcanônico',
      description: 'Aplicar o ensemble microcanônico e a entropia de Boltzmann.',
      order: 302,
      prerequisites: ['fis-fisica-estatistica-espaco-de-fases-e-ergodicidade'],
      concepts: [
        ['Ensemble microcanônico', 'conjunto de sistemas isolados com energia, volume e número de partículas fixos', 'conjunto de sistemas em contato com reservatório térmico'],
        ['Postulado de probabilidades iguais', 'microestados acessíveis com a mesma energia são equiprováveis', 'microestados de menor energia são sempre mais prováveis'],
        ['Entropia microcanônica', '$S = k_B \\ln \\Omega$ com $\\Omega$ o número de microestados acessíveis', 'entropia igual ao número de partículas do sistema'],
      ],
      formulas: ['$S = k_B \\ln \\Omega$'],
      apps: ({ randint }) => {
        const k = randint(1, 6);
        return [{
          type: 'numeric',
          statement: `Um sistema isolado tem $\\Omega = e^{${k}}$ microestados acessíveis. Calcule $S/k_B = \\ln \\Omega$.`,
          value: k,
          explanation: `$\\ln\\Omega = \\ln(e^{${k}}) = ${k}$.`,
        }, {
          type: 'mc',
          statement: 'O postulado fundamental do ensemble microcanônico afirma que:',
          correct: 'todos os microestados acessíveis são equiprováveis',
          wrong: [
            'os microestados de menor energia são mais prováveis',
            'a energia flutua por contato com reservatório térmico',
            'o número de partículas varia entre microestados',
          ],
          explanation: 'Com $E$, $V$ e $N$ fixos, a ausência de mais informação leva a atribuir a mesma probabilidade a cada microestado acessível.',
        }, {
          type: 'tf',
          statement: 'No ensemble microcanônico, a temperatura pode ser obtida da derivada da entropia em relação à energia.',
          answer: true,
          explanation: 'De $dS = dE/T$ (com $V$, $N$ fixos), $1/T = (\\partial S/\\partial E)_{V,N}$.',
        }];
      },
    },
    {
      id: 'fis-fisica-estatistica-ensemble-canonico',
      name: 'Ensemble canônico',
      description: 'Deduzir a distribuição canônica e o fator de Boltzmann.',
      order: 303,
      prerequisites: ['fis-fisica-estatistica-ensemble-microcanonico'],
      concepts: [
        ['Ensemble canônico', 'conjunto de sistemas em contato com reservatório térmico com temperatura, volume e número de partículas fixos', 'conjunto de sistemas isolados com energia fixa'],
        ['Fator de Boltzmann', 'peso $e^{-E/k_B T}$ de um microestado no ensemble canônico', 'probabilidade igual para todos os microestados, independente da energia'],
        ['Função de partição canônica', '$Z = \\sum_i e^{-E_i/k_B T}$ normaliza as probabilidades', 'soma das energias dividida pela temperatura'],
      ],
      formulas: ['$p_i = \\frac{e^{-E_i/k_BT}}{Z}$', '$Z = \\sum_i e^{-E_i/k_BT}$'],
      apps: () => [{
        type: 'numeric',
        statement: 'Para um sistema de dois níveis ($E_1 = 0$, $E_2 = \\varepsilon$) com $e^{\\varepsilon/k_BT} = 3$, calcule a probabilidade do estado excitado.',
        value: 1 / 4,
        explanation: `$Z = 1 + e^{-\\varepsilon/k_BT} = 1 + \\frac{1}{3} = \\frac{4}{3}$; $p_2 = \\frac{e^{-\\varepsilon/k_BT}}{Z} = \\frac{1/3}{4/3} = \\frac{1}{4}$.`,
      }, {
        type: 'mc',
        statement: 'O fator de Boltzmann $e^{-E/k_BT}$ indica que estados de maior energia são:',
        correct: 'menos prováveis',
        wrong: ['mais prováveis', 'igualmente prováveis', 'impossíveis'],
        explanation: 'O peso decai exponencialmente com $E/k_BT$; a razão entre duas populações é $e^{-\\Delta E/k_BT}$.',
      }, {
        type: 'tf',
        statement: 'No ensemble canônico, a temperatura é fixa e a energia flutua em torno da média.',
        answer: true,
        explanation: 'O contato com reservatório térmico fixa $T$; $E$ varia entre microestados com variância proporcional a $C_V$.',
      }],
    },
    {
      id: 'fis-fisica-estatistica-funcao-de-particao',
      name: 'Função de partição',
      description: 'Extrair grandezas termodinâmicas da função de partição.',
      order: 304,
      prerequisites: ['fis-fisica-estatistica-ensemble-canonico'],
      concepts: [
        ['Função de partição', 'soma dos pesos de Boltzmann que gera todas as grandezas termodinâmicas', 'número total de partículas do sistema'],
        ['Energia livre de Helmholtz', '$F = -k_B T \\ln Z$', 'energia total igual a $k_B T Z$'],
        ['Fatoração da função de partição', 'para subsistemas independentes a função de partição é o produto das funções de partição', 'a função de partição de dois sistemas independentes é a soma das duas'],
      ],
      formulas: ['$F = -k_B T \\ln Z$', '$Z_{12} = Z_1 Z_2$'],
      apps: ({ randint }) => {
        const a = randint(2, 6);
        const b = randint(2, 6);
        return [{
          type: 'numeric',
          statement: `Dois subsistemas independentes têm funções de partição $Z_1 = ${a}$ e $Z_2 = ${b}$. Calcule a função de partição do sistema composto.`,
          value: a * b,
          explanation: `Para subsistemas independentes $Z = Z_1 Z_2 = ${a} \\cdot ${b} = ${a * b}$.`,
        }, {
          type: 'numeric',
          statement: `Para os mesmos subsistemas ($Z_1 = ${a}$, $Z_2 = ${b}$), se $Z_1$ triplicar, calcule a nova função de partição do sistema composto.`,
          value: 3 * a * b,
          explanation: `$Z' = (3 \\cdot ${a}) \\cdot ${b} = 3 \\cdot ${a * b} = ${3 * a * b}$.`,
        }, {
          type: 'mc',
          statement: 'A energia livre de Helmholtz se obtém da função de partição por:',
          correct: '$F = -k_B T \\ln Z$',
          wrong: ['$F = k_B T \\ln Z$', '$F = -k_B T / Z$', '$F = Z k_B T$'],
          explanation: 'Da definição $Z = e^{-F/k_BT}$ vem diretamente $F = -k_BT\\ln Z$.',
        }];
      },
    },
    {
      id: 'fis-fisica-estatistica-ensemble-grande-canonico',
      name: 'Ensemble grande canônico',
      description: 'Tratar sistemas abertos com potencial químico fixo.',
      order: 305,
      prerequisites: ['fis-fisica-estatistica-funcao-de-particao'],
      concepts: [
        ['Ensemble grande canônico', 'conjunto com temperatura, volume e potencial químico fixos e número de partículas variável', 'conjunto com número de partículas fixo e energia fixa'],
        ['Fugacidade', '$z = e^{\\mu/k_B T}$ pondera estados de diferente número de partículas', 'temperatura efetiva do reservatório de partículas'],
        ['Potencial grande', '$\\Omega = -k_B T \\ln \\Xi$', 'energia interna do sistema aberto'],
      ],
      formulas: ['$\\Xi = \\sum_{N} z^N Z_N$', '$\\Omega = -k_B T \\ln \\Xi$'],
      apps: () => [{
        type: 'numeric',
        statement: 'Um sistema tem $Z_0 = 1$, $Z_1 = 1$ e fugacidade $z = 2$. Calcule $\\Xi = \\sum_N z^N Z_N$ considerando apenas $N = 0$ e $N = 1$.',
        value: 3,
        explanation: `$\\Xi = z^0 Z_0 + z^1 Z_1 = 1 \\cdot 1 + 2 \\cdot 1 = 3$.`,
      }, {
        type: 'mc',
        statement: 'No ensemble grande canônico, o número de partículas:',
        correct: 'flutua, mantendo o potencial químico fixo',
        wrong: [
          'é fixo, com $\\mu$ variável',
          'é nulo',
          'só varia se o volume variar',
        ],
        explanation: 'O reservatório de partículas fixa $\\mu$ e permite troca de $N$ com o sistema, que flutua em torno de $\\langle N \\rangle$.',
      }, {
        type: 'tf',
        statement: 'O potencial grande é dado por $\\Omega = -k_B T \\ln \\Xi$.',
        answer: true,
        explanation: 'É a definição análoga a $F = -k_BT\\ln Z$, agora para o ensemble com $\\mu$ fixo.',
      }],
    },
    {
      id: 'fis-fisica-estatistica-estatisticas-quanticas',
      name: 'Estatísticas quânticas',
      description: 'Distinguir Fermi–Dirac, Bose–Einstein e o limite clássico.',
      order: 306,
      prerequisites: ['fis-fisica-estatistica-ensemble-grande-canonico'],
      concepts: [
        ['Estatística de Fermi–Dirac', 'ocupação $\\frac{1}{e^{(\\epsilon-\\mu)/k_BT}+1}$ para férmions com exclusão', 'distribuição clássica em que férmions podem ocupar o mesmo estado'],
        ['Estatística de Bose–Einstein', 'ocupação $\\frac{1}{e^{(\\epsilon-\\mu)/k_BT}-1}$ para bósons sem limite de ocupação', 'distribuição que proíbe dois bósons no mesmo estado'],
        ['Limite clássico', 'altas temperaturas e baixas densidades levam à distribuição de Maxwell–Boltzmann', 'as estatísticas quânticas se aplicam igualmente em qualquer temperatura'],
      ],
      formulas: ['$n_{FD} = \\frac{1}{e^{(\\epsilon-\\mu)/k_BT}+1}$', '$n_{BE} = \\frac{1}{e^{(\\epsilon-\\mu)/k_BT}-1}$'],
      apps: () => [{
        type: 'numeric',
        statement: 'No nível de Fermi ($\\epsilon = \\mu$), calcule a ocupação segundo a estatística de Fermi–Dirac.',
        value: 1 / 2,
        explanation: `$n_{FD} = \\frac{1}{e^{0}+1} = \\frac{1}{2}$.`,
      }, {
        type: 'mc',
        statement: 'No limite de altas temperaturas e baixa densidade, as estatísticas quânticas tendem a:',
        correct: 'distribuição de Maxwell–Boltzmann',
        wrong: [
          'Fermi–Dirac em qualquer temperatura',
          'Bose–Einstein com condensado',
          'uma distribuição uniforme de energias',
        ],
        explanation: 'Com $e^{(\\epsilon-\\mu)/k_BT} \\gg 1$, as ocupações pequenas fazem $\\pm 1$ desprezível: resta o fator de Boltzmann.',
      }, {
        type: 'tf',
        statement: 'Dois férmions não podem ocupar o mesmo estado quântico.',
        answer: true,
        explanation: 'É o princípio de exclusão de Pauli, que origina o $+1$ no denominador da estatística de Fermi–Dirac.',
      }],
    },
    {
      id: 'fis-fisica-estatistica-gases-ideais-quanticos',
      name: 'Gases ideais quânticos',
      description: 'Caracterizar gás de Fermi, gás de Bose e energia de Fermi.',
      order: 307,
      prerequisites: ['fis-fisica-estatistica-estatisticas-quanticas'],
      concepts: [
        ['Gás de Fermi', 'gás de férmions não interagentes em que a energia de Fermi separa estados ocupados', 'gás de bósons com ocupação ilimitada do estado fundamental'],
        ['Condensado de Bose–Einstein', 'ocupação macroscópica do estado fundamental de bósons abaixo da temperatura crítica', 'gás de férmions que ocupam o mesmo estado quântico'],
        ['Energia de Fermi', 'energia do nível mais alto ocupado a temperatura zero', 'energia média de todas as partículas em temperatura ambiente'],
      ],
      formulas: ['$E_F = \\frac{\\hbar^2 k_F^2}{2m}$'],
      apps: ({ randint }) => {
        const k = randint(1, 5);
        return [{
          type: 'numeric',
          statement: `Em unidades em que $\\hbar^2/(2m) = 1$, calcule a energia de Fermi $E_F = k_F^2$ para $k_F = ${k}$ (em unidades inversas de comprimento).`,
          value: k * k,
          explanation: `$E_F = \\frac{\\hbar^2 k_F^2}{2m} = k_F^2 = ${k}^2 = ${k * k}$.`,
        }, {
          type: 'mc',
          statement: 'A energia de Fermi de um metal é:',
          correct: 'a energia do nível mais alto ocupado a temperatura zero',
          wrong: [
            'a energia média das partículas em temperatura ambiente',
            'a energia do primeiro estado excitado',
            'a energia de ligação do par de Cooper',
          ],
          explanation: 'A $T = 0$, todos os estados abaixo de $E_F$ estão ocupados e todos acima estão vazios.',
        }, {
          type: 'tf',
          statement: 'No condensado de Bose–Einstein, uma fração macroscópica dos bósons ocupa o estado fundamental.',
          answer: true,
          explanation: 'Abaixo da temperatura crítica, a ocupação do estado de menor energia cresce proporcionalmente ao número total de partículas.',
        }];
      },
    },
    {
      id: 'fis-fisica-estatistica-teoria-cinetica',
      name: 'Teoria cinética',
      description: 'Relacionar propriedades macroscópicas ao movimento molecular e ao livre caminho médio.',
      order: 308,
      prerequisites: ['fis-fisica-estatistica-gases-ideais-quanticos'],
      concepts: [
        ['Teoria cinética', 'descrição macroscópica a partir de colisões e movimento de moléculas', 'estudo de fluidos apenas por equações empíricas de pressão'],
        ['Distribuição de Maxwell–Boltzmann', 'distribuição de velocidades proporcional a $v^2 e^{-mv^2/2k_BT}$', 'distribuição uniforme de velocidades entre zero e infinito'],
        ['Livre caminho médio', 'distância média percorrida entre colisões sucessivas', 'tempo médio entre colisões sucessivas'],
      ],
      formulas: ['$\\lambda = \\frac{1}{\\sqrt{2}\\, \\pi d^2 n}$', '$\\langle E_c \\rangle = \\frac{3}{2} k_B T$'],
      apps: () => [{
        type: 'numeric',
        statement: 'Calcule a energia cinética média por molécula de um gás ideal monoatômico em unidades de $k_BT$.',
        value: '3/2',
        explanation: '$\\langle E_c \\rangle = \\frac{3}{2}k_BT$, logo o valor em unidades de $k_BT$ é $3/2$.',
      }, {
        type: 'numeric',
        statement: 'Para $T = 300$ K, calcule a energia cinética média por molécula de um gás ideal monoatômico em unidades de $k_B \\cdot$ K.',
        value: 450,
        explanation: `$\\langle E_c \\rangle = \\frac{3}{2} k_B T = \\frac{3}{2} \\cdot 300 = 450$ (em unidades de $k_B \\cdot$ K).`,
      }, {
        type: 'mc',
        statement: 'O livre caminho médio das moléculas de um gás:',
        correct: 'diminui quando a densidade do gás aumenta',
        wrong: [
          'aumenta quando a densidade aumenta',
          'não depende da densidade',
          'é sempre maior que o tamanho do recipiente',
        ],
        explanation: '$\\lambda \\propto 1/(d^2 n)$: mais moléculas por volume implicam colisões mais frequentes e menor caminho médio.',
      }],
    },
    {
      id: 'fis-fisica-estatistica-caminhada-aleatoria-e-difusao',
      name: 'Caminhada aleatória e difusão',
      description: 'Calcular deslocamento quadrático médio e coeficientes de difusão.',
      order: 309,
      prerequisites: ['fis-fisica-estatistica-teoria-cinetica'],
      concepts: [
        ['Caminhada aleatória', 'sequência de passos independentes com direções aleatórias', 'trajetória determinística com velocidade constante'],
        ['Deslocamento quadrático médio', 'valor esperado do quadrado da distância cresce linearmente com o tempo em difusão', 'distância média que cresce linearmente com o tempo'],
        ['Difusão', 'transporte de partículas do local de maior para o de menor concentração', 'transporte que sempre aumenta a concentração local'],
      ],
      formulas: ['$\\langle x^2 \\rangle = 2 D t$', '$\\langle x^2 \\rangle = N \\ell^2$'],
      apps: ({ randint }) => {
        const n = randint(2, 6);
        const l = randint(1, 4);
        return [{
          type: 'numeric',
          statement: `Uma partícula faz uma caminhada aleatória unidimensional com $N = ${n}$ passos independentes de comprimento $\\ell = ${l}$ m. Calcule o deslocamento quadrático médio $\\langle x^2 \\rangle$ em m².`,
          value: n * l * l,
          explanation: `$\\langle x^2 \\rangle = N \\ell^2 = ${n} \\cdot ${l}^2 = ${n * l * l}$ m².`,
        }, {
          type: 'numeric',
          statement: `Se o número de passos quadruplicasse ($N = ${4 * n}$), mantendo $\\ell = ${l}$ m, qual seria o novo deslocamento quadrático médio em m²?`,
          value: 4 * n * l * l,
          explanation: `$\\langle x^2 \\rangle' = 4N \\ell^2 = 4 \\cdot ${n * l * l} = ${4 * n * l * l}$ m².`,
        }, {
          type: 'mc',
          statement: 'Em difusão, o deslocamento quadrático médio cresce:',
          correct: 'linearmente com o tempo',
          wrong: [
            'com o quadrado do tempo',
            'com a raiz do tempo',
            'independente do tempo',
          ],
          explanation: '$\\langle x^2 \\rangle = 2Dt$: é a marca da difusão, em contraste com o transporte balístico ($\\propto t^2$).',
        }];
      },
    },
    {
      id: 'fis-fisica-estatistica-cadeias-de-markov-e-equacao-mestra',
      name: 'Cadeias de Markov e equação mestra',
      description: 'Analisar processos estocásticos e distribuições estacionárias.',
      order: 310,
      prerequisites: ['fis-fisica-estatistica-caminhada-aleatoria-e-difusao'],
      concepts: [
        ['Cadeia de Markov', 'processo em que o próximo estado depende apenas do estado atual', 'processo em que o próximo estado depende de todo o histórico'],
        ['Equação mestra', 'equação de balanço que descreve a evolução das probabilidades entre estados', 'equação que descreve apenas a energia média do sistema'],
        ['Distribuição estacionária', 'distribuição de probabilidades que não muda sob a dinâmica de transição', 'distribuição que sempre se concentra em um único estado'],
      ],
      formulas: ['$\\frac{dp_i}{dt} = \\sum_j (W_{ij} p_j - W_{ji} p_i)$'],
      apps: ({ pick, decimal }) => {
        const [a, b] = pick([[1, 3], [1, 4], [1, 1], [3, 1]]);
        const pi = b / (a + b);
        return [{
          type: 'numeric',
          statement: `Uma cadeia de Markov de dois estados tem probabilidade de transição do estado 1 para o 2 igual a $0{,}${a}$ e do estado 2 para o 1 igual a $0{,}${b}$. Calcule a probabilidade estacionária do estado 1.`,
          value: decimal(pi),
          explanation: `No equilíbrio $\\pi_1 \\cdot 0{,}${a} = \\pi_2 \\cdot 0{,}${b}$, com $\\pi_1 + \\pi_2 = 1$, logo $\\pi_1 = \\frac{${b}}{${a}+${b}} = ${decimal(pi)}$.`,
        }, {
          type: 'numeric',
          statement: `Para a mesma cadeia, se a taxa do estado 2 para o 1 dobrasse ($0{,}${2 * b}$), qual seria a nova probabilidade estacionária do estado 1?`,
          value: decimal((2 * b) / (a + 2 * b)),
          explanation: `$\\pi_1' = \\frac{${2 * b}}{${a}+${2 * b}} = ${decimal((2 * b) / (a + 2 * b))}$.`,
        }, {
          type: 'mc',
          statement: 'A distribuição estacionária $\\pi$ de uma cadeia de Markov satisfaz:',
          correct: '$\\pi = \\pi P$',
          wrong: ['$\\pi P = 0$', '$\\pi = P^{-1} \\pi$', '$\\pi$ depende sempre do estado inicial'],
          explanation: 'A distribuição não muda após a transição: $\\pi_j = \\sum_i \\pi_i P_{ij}$.',
        }];
      },
    },
    {
      id: 'fis-fisica-estatistica-entropia-de-gibbs-e-informacao',
      name: 'Entropia de Gibbs e informação',
      description: 'Relacionar entropia estatística e entropia de Shannon.',
      order: 311,
      prerequisites: ['fis-fisica-estatistica-cadeias-de-markov-e-equacao-mestra'],
      concepts: [
        ['Entropia de Gibbs', '$S = -k_B \\sum_i p_i \\ln p_i$', 'soma das probabilidades dos microestados'],
        ['Entropia de Shannon', 'medida de incerteza $H = -\\sum_i p_i \\log_2 p_i$ em bits', 'número de resultados possíveis do experimento'],
        ['Informação mútua', 'redução da incerteza de uma variável ao conhecer outra', 'probabilidade condicional de um evento'],
      ],
      formulas: ['$S = -k_B \\sum_i p_i \\ln p_i$', '$H = -\\sum_i p_i \\log_2 p_i$'],
      apps: ({ randint }) => {
        const m = randint(1, 4);
        return [{
          type: 'numeric',
          statement: `Uma mensagem escolhe com igual probabilidade um entre $2^{${m}}$ símbolos. Calcule a entropia de Shannon em bits.`,
          value: m,
          explanation: `$H = \\log_2(2^{${m}}) = ${m}$ bits.`,
        }, {
          type: 'numeric',
          statement: `Se a mensagem passasse a escolher entre $2^{${2 * m}}$ símbolos equiprováveis, qual seria a nova entropia de Shannon em bits?`,
          value: 2 * m,
          explanation: `$H' = \\log_2(2^{${2 * m}}) = ${2 * m}$ bits.`,
        }, {
          type: 'mc',
          statement: 'A informação mútua entre duas variáveis $X$ e $Y$ é:',
          correct: 'a redução da incerteza de $X$ ao conhecer $Y$',
          wrong: [
            'a soma das entropias $H(X) + H(Y)$',
            'a entropia conjunta $H(X,Y)$',
            'a variância de $X$',
          ],
          explanation: '$I(X;Y) = H(X) - H(X|Y)$: mede quantos bits de $X$ são revelados por $Y$.',
        }];
      },
    },
    {
      id: 'fis-fisica-estatistica-transicoes-de-fase-e-modelo-de-ising',
      name: 'Transições de fase e modelo de Ising',
      description: 'Descrever ordem, magnetização espontânea e criticalidade no modelo de Ising.',
      order: 312,
      prerequisites: ['fis-fisica-estatistica-entropia-de-gibbs-e-informacao'],
      concepts: [
        ['Modelo de Ising', 'rede de spins com interação de vizinhos e campo externo', 'rede de partículas sem interação entre si'],
        ['Parâmetro de ordem', 'grandeza que se anula na fase desordenada e é não nula na ordenada', 'energia total do sistema, que cresce sempre com a temperatura'],
        ['Temperatura crítica', 'temperatura em que a magnetização espontânea desaparece', 'temperatura em que o sistema atinge o zero absoluto'],
      ],
      formulas: ['$H = -J \\sum_{\\langle ij \\rangle} s_i s_j - h \\sum_i s_i$'],
      apps: ({ randint }) => {
        const n = randint(2, 5);
        return [{
          type: 'numeric',
          statement: `Quantas configurações de spin tem uma cadeia de Ising com ${n} sítios, cada um com spin $\\pm 1$?`,
          value: 2 ** n,
          explanation: `Cada sítio tem 2 escolhas, logo $2^{${n}} = ${2 ** n}$ configurações.`,
        }, {
          type: 'numeric',
          statement: `Por qual fator o número de configurações de spin de uma cadeia de Ising com $\\pm 1$ se multiplica ao acrescentar um sítio à cadeia de ${n} sítios?`,
          value: 2,
          explanation: `$2^{${n}+1} / 2^{${n}} = 2$: cada novo sítio dobra as configurações.`,
        }, {
          type: 'mc',
          statement: 'No modelo de Ising unidimensional com interação ferromagnética ($J > 0$) e $T > 0$, há transição de fase?',
          correct: 'não: a fase ordenada só persiste a $T = 0$',
          wrong: [
            'sim, em uma temperatura crítica $T_c > 0$',
            'sim, mas apenas com campo externo nulo',
            'depende apenas do tamanho da rede',
          ],
          explanation: 'Em 1D a energia de uma parede de domínio é finita enquanto a entropia cresce com o tamanho: a ordem desaparece para qualquer $T > 0$.',
        }];
      },
    },
    {
      id: 'fis-fisica-estatistica-teorema-de-flutuacao-dissipacao',
      name: 'Flutuação–dissipação',
      description: 'Relacionar correlações de equilíbrio a coeficientes de resposta e transporte.',
      order: 313,
      prerequisites: ['fis-fisica-estatistica-transicoes-de-fase-e-modelo-de-ising'],
      concepts: [
        ['Teorema de flutuação–dissipação', 'relaciona correlações espontâneas ao coeficiente de resposta a perturbações externas', 'afirma que sistemas em equilíbrio não têm flutuações'],
        ['Função de correlação', 'média do produto de uma variável em dois instantes ao longo do tempo', 'produto das médias das variáveis em instantes independentes'],
        ['Relação de Green–Kubo', 'coeficientes de transporte expressos como integrais de funções de correlação', 'equação que liga pressão a volume sem correlações'],
      ],
      formulas: ['$C(t) = \\langle A(0) A(t) \\rangle$'],
      apps: ({ randint, decimal }) => {
        const kt = 2 * randint(1, 3);
        const g = 2;
        return [{
          type: 'numeric',
          statement: `Para uma partícula browniana, $D = k_BT/\\gamma$. Com $k_BT = ${kt}$ J e $\\gamma = ${g}$ kg/s, calcule $D$ em m²/s.`,
          value: decimal(kt / g),
          explanation: `$D = \\frac{k_BT}{\\gamma} = \\frac{${kt}}{${g}} = ${decimal(kt / g)}$ m²/s.`,
        }, {
          type: 'mc',
          statement: 'O teorema de flutuação–dissipação relaciona:',
          correct: 'as flutuações espontâneas de equilíbrio ao coeficiente de resposta a perturbações',
          wrong: [
            'a energia à entropia do sistema',
            'a pressão ao volume do sistema',
            'a magnetização à carga elétrica',
          ],
          explanation: 'Ele mostra que ruído e dissipação têm a mesma origem microscópica: resposta e correlação são proporcionais.',
        }, {
          type: 'tf',
          statement: 'A relação de Green–Kubo expressa coeficientes de transporte como integrais de funções de correlação temporal.',
          answer: true,
          explanation: 'Por exemplo, a viscosidade (ou a condutividade) é a integral da autocorrelação do fluxo correspondente no equilíbrio.',
        }];
      },
    },
  ],
};
