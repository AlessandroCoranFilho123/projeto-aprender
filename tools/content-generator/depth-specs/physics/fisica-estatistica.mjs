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
      apps: ({ pick }) => {
        const n = pick([5, 7, 9]);
        return [{
          type: 'numeric',
          statement: `Uma variável aleatória assume com igual probabilidade os inteiros de 1 a ${n}. Calcule o valor esperado.`,
          value: (n + 1) / 2,
          explanation: `A média de uma sequência uniforme de inteiros é $\\frac{n+1}{2} = \\frac{${n}+1}{2} = ${(n + 1) / 2}$.`,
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
    },
  ],
};
