export default {
  discipline: 'physics',
  subject: 'mecanica-quantica',
  orderIndex: 31,
  title: 'Mecânica quântica',
  description: 'Trilha universitária de mecânica quântica: postulados, função de onda, operadores, equação de Schrödinger, poço e partícula na caixa, oscilador harmônico, tunelamento, momento angular, spin, átomo de hidrogênio, perturbação, método variacional, WKB, matriz densidade, simetrias e espalhamento.',
  context: 'Este tema constrói a mecânica quântica de forma axiomática e resolve os sistemas exatamente solúveis, antes de apresentar métodos aproximados e tópicos de estrutura.',
  resources: [
    { title: 'Wikipédia — Mecânica quântica', url: 'https://pt.wikipedia.org/wiki/Mec%C3%A2nica_qu%C3%A2ntica', kind: 'article' },
  ],
  skills: [
    {
      id: 'fis-mecanica-quantica-postulados-e-funcao-de-onda',
      name: 'Postulados e função de onda',
      description: 'Interpretar a função de onda, normalização e o postulado da medida.',
      order: 201,
      prerequisites: [],
      concepts: [
        ['Função de onda', 'amplitude de probabilidade cujo módulo ao quadrado dá densidade de probabilidade', 'trajetória determinística da partícula'],
        ['Interpretação de Born', 'a probabilidade de encontrar a partícula em uma região é a integral de $|\\psi|^2$', 'a probabilidade é proporcional à parte real de $\\psi$'],
        ['Normalização', 'a integral de $|\\psi|^2$ em todo o espaço vale 1', 'a função de onda precisa ter valor máximo igual a 1'],
        ['Colapso da medida', 'após a medida o estado se reduz ao autoestado associado ao resultado obtido', 'a medida não altera o estado quântico'],
      ],
      formulas: ['$P(x) = |\\psi(x)|^2$', '$\\int |\\psi|^2 dx = 1$'],
      apps: ({ pick }) => {
        const l = pick([4, 9, 16]);
        const n = Math.sqrt(l);
        return [{
          type: 'numeric',
          statement: `Uma função de onda é constante, $\\psi = A$, no intervalo $[0, L]$ com $L = ${l}$ m, e nula fora dele. Calcule $A > 0$ para que $\\psi$ esteja normalizada.`,
          value: `1/${n}`,
          explanation: `$\\int_0^L A^2 dx = A^2 L = 1$, logo $A = \\frac{1}{\\sqrt{${l}}} = \\frac{1}{${n}}$.`,
        }];
      },
    },
    {
      id: 'fis-mecanica-quantica-operadores-e-observaveis',
      name: 'Operadores e observáveis',
      description: 'Relacionar operadores hermitianos, autovalores e comutadores a medidas quânticas.',
      order: 202,
      prerequisites: ['fis-mecanica-quantica-postulados-e-funcao-de-onda'],
      concepts: [
        ['Operador hermitiano', 'operador igual ao seu adjunto com autovalores reais', 'operador cujos autovalores são sempre imaginários'],
        ['Autovalor e autovetor', 'valores medidos e estados com resultado definido para um observável', 'funções que não pertencem ao espaço de Hilbert'],
        ['Comutador', '$[A, B] = AB - BA$ mede a compatibilidade de dois observáveis', 'produto $AB$ que é sempre igual a $BA$'],
        ['Princípio da incerteza', 'observáveis não comutantes não podem ter valores definidos simultaneamente', 'incerteza devida apenas a limitações do instrumento'],
      ],
      formulas: ['$[A, B] = AB - BA$', '$\\Delta A \\, \\Delta B \\ge \\frac{1}{2}|\\langle [A, B] \\rangle|$'],
    },
    {
      id: 'fis-mecanica-quantica-equacao-de-schrodinger',
      name: 'Equação de Schrödinger',
      description: 'Escrever e resolver a equação de Schrödinger dependente do tempo e estacionária.',
      order: 203,
      prerequisites: ['fis-mecanica-quantica-operadores-e-observaveis'],
      concepts: [
        ['Equação de Schrödinger', 'equação de autovalores que descreve a evolução do estado quântico', 'equação de Newton para a trajetória média'],
        ['Equação dependente do tempo', '$i\\hbar \\partial_t \\psi = \\hat{H} \\psi$', '$\\hbar \\partial_t \\psi = \\hat{H} \\psi$ sem a unidade imaginária'],
        ['Estado estacionário', 'solução separável com dependência temporal $e^{-iEt/\\hbar}$', 'estado que não tem energia definida'],
      ],
      formulas: ['$i\\hbar \\frac{\\partial \\psi}{\\partial t} = \\hat{H} \\psi$', '$\\hat{H}\\psi = E\\psi$'],
      apps: ({ pick }) => {
        const lambda = pick([248, 310, 620]);
        const e = 1240 / lambda;
        return [{
          type: 'numeric',
          statement: `Um fóton tem comprimento de onda $\\lambda = ${lambda}$ nm. Com $hc = 1240$ eV nm, calcule sua energia em eV.`,
          value: e,
          explanation: `$E = \\frac{hc}{\\lambda} = \\frac{1240}{${lambda}} = ${e}$ eV.`,
        }];
      },
    },
    {
      id: 'fis-mecanica-quantica-poco-potencial-e-particula-na-caixa',
      name: 'Partícula na caixa',
      description: 'Resolver o poço infinito e interpretar níveis, nós e energia de ponto zero.',
      order: 301,
      prerequisites: ['fis-mecanica-quantica-equacao-de-schrodinger'],
      concepts: [
        ['Partícula na caixa', 'confinamento em poço infinito com níveis $E_n = \\frac{n^2\\pi^2\\hbar^2}{2mL^2}$', 'energia contínua em qualquer valor dentro do poço'],
        ['Energia de ponto zero', 'menor energia possível não nula devida ao confinamento', 'energia nula para o estado fundamental de um poço infinito'],
        ['Nó da função de onda', 'ponto onde a probabilidade de encontrar a partícula é nula', 'ponto de máxima probabilidade'],
      ],
      formulas: ['$E_n = \\frac{n^2 \\pi^2 \\hbar^2}{2 m L^2}$', '$\\psi_n(x) = \\sqrt{\\frac{2}{L}} \\sin\\left(\\frac{n\\pi x}{L}\\right)$'],
      apps: ({ randint }) => {
        const n = randint(2, 5);
        return [{
          type: 'numeric',
          statement: `Para a partícula em uma caixa unidimensional, calcule a razão $E_n/E_1$ para $n = ${n}$.`,
          value: n * n,
          explanation: `Como $E_n \\propto n^2$, $\\frac{E_n}{E_1} = ${n}^2 = ${n * n}$.`,
        }];
      },
    },
    {
      id: 'fis-mecanica-quantica-oscilador-harmonico-quantico',
      name: 'Oscilador harmônico quântico',
      description: 'Usar níveis de energia, operadores de criação e destruição e energia de ponto zero.',
      order: 302,
      prerequisites: ['fis-mecanica-quantica-poco-potencial-e-particula-na-caixa'],
      concepts: [
        ['Níveis do oscilador', '$E_n = \\hbar\\omega\\left(n + \\frac{1}{2}\\right)$', '$E_n = n\\hbar\\omega$ sem energia de ponto zero'],
        ['Operadores de criação e destruição', 'sobem e descem o número de quanta de energia', 'operadores que mudam a posição sem alterar a energia'],
        ['Energia de ponto zero do oscilador', '$\\frac{1}{2}\\hbar\\omega$ no estado fundamental', 'energia nula no estado fundamental'],
      ],
      formulas: ['$E_n = \\hbar\\omega\\left(n + \\frac{1}{2}\\right)$', '$a = \\sqrt{\\frac{m\\omega}{2\\hbar}}\\left(x + \\frac{i p}{m\\omega}\\right)$'],
      apps: ({ randint, decimal }) => {
        const n = randint(0, 4);
        return [{
          type: 'numeric',
          statement: `Calcule $E_n/(\\hbar\\omega)$ para o oscilador harmônico quântico no nível $n = ${n}$.`,
          value: decimal(n + 0.5),
          explanation: `$\\frac{E_n}{\\hbar\\omega} = n + \\frac{1}{2} = ${n} + \\frac{1}{2} = ${decimal(n + 0.5)}$.`,
        }];
      },
    },
    {
      id: 'fis-mecanica-quantica-efeito-tunel',
      name: 'Efeito túnel',
      description: 'Interpretar transmissão por barreira e decaimento exponencial da amplitude.',
      order: 303,
      prerequisites: ['fis-mecanica-quantica-oscilador-harmonico-quantico'],
      concepts: [
        ['Efeito túnel', 'transmissão por barreira mesmo com energia menor que a altura', 'reflexão total garantida pela mecânica clássica em todos os casos'],
        ['Coeficiente de transmissão', 'fração da probabilidade que atravessa a barreira', 'fração da energia que é dissipada na barreira'],
        ['Decaimento exponencial', 'a amplitude decai exponencialmente dentro da barreira', 'a amplitude cresce linearmente dentro da barreira'],
      ],
      formulas: ['$T \\approx e^{-2\\kappa a}$', '$\\kappa = \\sqrt{\\frac{2m(V_0 - E)}{\\hbar^2}}$'],
    },
    {
      id: 'fis-mecanica-quantica-momento-angular-quantico',
      name: 'Momento angular quântico',
      description: 'Quantizar momento angular, número magnético e contagem de estados.',
      order: 304,
      prerequisites: ['fis-mecanica-quantica-efeito-tunel'],
      concepts: [
        ['Momento angular total', 'autovalores $\\hbar^2 l(l+1)$', 'autovalores $\\hbar m$ independentes de $l$'],
        ['Número quântico magnético', '$m_l$ varia de $-l$ a $l$ em passos inteiros', 'pode assumir qualquer valor real entre $-l$ e $l$'],
        ['Regra de soma', 'há $2l+1$ estados para um dado $l$', 'há $l$ estados para um dado $l$'],
      ],
      formulas: ['$L^2 Y_{lm} = \\hbar^2 l(l+1) Y_{lm}$', '$L_z Y_{lm} = \\hbar m Y_{lm}$'],
      apps: ({ randint }) => {
        const l = randint(1, 4);
        return [{
          type: 'numeric',
          statement: `Para um estado com número quântico de momento angular $l = ${l}$, quantos valores distintos de $m_l$ existem?`,
          value: 2 * l + 1,
          explanation: `$m_l$ vai de $-${l}$ a $+${l}$, total de $2 \\cdot ${l} + 1 = ${2 * l + 1}$ valores.`,
        }];
      },
    },
    {
      id: 'fis-mecanica-quantica-spin-e-particulas-de-spin-meio',
      name: 'Spin e partículas de spin 1/2',
      description: 'Descrever spin, matrizes de Pauli e estatística de férmions e bósons.',
      order: 305,
      prerequisites: ['fis-mecanica-quantica-momento-angular-quantico'],
      concepts: [
        ['Spin', 'momento angular intrínseco sem análogo clássico', 'rotação física da partícula em torno do centro de massa'],
        ['Matrizes de Pauli', 'geradores do spin 1/2 em forma matricial', 'matrizes de rotação tridimensional de spin 1'],
        ['Férmions e bósons', 'partículas de spin semi-inteiro são férmions e de spin inteiro são bósons', 'todas as partículas de spin 1/2 são bósons'],
      ],
      formulas: ['$S_z = \\frac{\\hbar}{2}\\sigma_z$', '$\\sigma_z = \\begin{pmatrix} 1 & 0 \\\\ 0 & -1 \\end{pmatrix}$'],
      apps: ({ randint }) => {
        const s = randint(1, 3);
        return [{
          type: 'numeric',
          statement: `Uma partícula tem spin $s = ${s}$. Quantos estados distintos de $S_z$ existem?`,
          value: 2 * s + 1,
          explanation: `Há $2s + 1 = 2 \\cdot ${s} + 1 = ${2 * s + 1}$ estados de $S_z$.`,
        }];
      },
    },
    {
      id: 'fis-mecanica-quantica-atomo-de-hidrogenio-quantico',
      name: 'Átomo de hidrogênio quântico',
      description: 'Interpretar níveis do hidrogênio, número principal e degenerescência.',
      order: 306,
      prerequisites: ['fis-mecanica-quantica-spin-e-particulas-de-spin-meio'],
      concepts: [
        ['Níveis do hidrogênio', '$E_n = -\\frac{13,6}{n^2}$ eV', 'energia positiva para estados ligados'],
        ['Número quântico principal', '$n$ define a energia e o tamanho típico do orbital', 'número quântico que mede apenas a orientação espacial'],
        ['Degenerescência', 'para cada $n$ há $n^2$ estados sem spin, somando $l$ e $m$', 'cada nível $n$ tem apenas um estado independente de $l$'],
      ],
      formulas: ['$E_n = -\\frac{13,6}{n^2}$ eV'],
      apps: ({ randint }) => {
        const n = randint(2, 4);
        return [{
          type: 'numeric',
          statement: `Um elétron do hidrogênio salta do nível $n = ${n}$ para o nível fundamental. Calcule a energia do fóton emitido em unidades de 13,6 eV (fração irredutível).`,
          value: `${n * n - 1}/${n * n}`,
          explanation: `$\\Delta E = 13{,}6\\left(1 - \\frac{1}{${n}^2}\\right) = 13{,}6 \\cdot \\frac{${n * n - 1}}{${n * n}}$ eV.`,
        }];
      },
    },
    {
      id: 'fis-mecanica-quantica-teoria-de-perturbacao',
      name: 'Teoria de perturbação',
      description: 'Calcular correções perturbativas de primeira ordem em energia.',
      order: 307,
      prerequisites: ['fis-mecanica-quantica-atomo-de-hidrogenio-quantico'],
      concepts: [
        ['Teoria de perturbação', 'correções em série de potências do acoplamento perturbativo', 'método exato que dispensa um hamiltoniano não perturbado'],
        ['Primeira ordem em energia', '$E_n^{(1)} = \\langle n | H\' | n \\rangle$', '$E_n^{(1)}$ igual ao autovalor do hamiltoniano total sem correção'],
        ['Correção de segunda ordem', 'termo que envolve a soma sobre estados intermediários dividida por diferenças de energia', 'correção que só depende do estado fundamental e nunca diverge'],
      ],
      formulas: ['$E_n \\approx E_n^{(0)} + \\langle n | H\' | n \\rangle$'],
    },
    {
      id: 'fis-mecanica-quantica-metodo-variacional',
      name: 'Método variacional',
      description: 'Obter limites superiores para a energia do estado fundamental.',
      order: 308,
      prerequisites: ['fis-mecanica-quantica-teoria-de-perturbacao'],
      concepts: [
        ['Método variacional', 'a energia média de qualquer função tentativa limita a energia do estado fundamental por cima', 'a energia média pode ser menor que a energia exata do fundamental'],
        ['Funcional de energia', '$E[\\psi] = \\frac{\\langle \\psi | H | \\psi \\rangle}{\\langle \\psi | \\psi \\rangle}$', 'norma da função de teste sem envolver o hamiltoniano'],
        ['Parâmetro variacional', 'parâmetro ajustável que minimiza o funcional de energia', 'parâmetro que fixa a normalização da função de onda'],
      ],
      formulas: ['$E[\\psi] = \\frac{\\langle \\psi | H | \\psi \\rangle}{\\langle \\psi | \\psi \\rangle} \\ge E_0$'],
    },
    {
      id: 'fis-mecanica-quantica-aproximacao-wkb',
      name: 'Aproximação WKB',
      description: 'Aplicar a aproximação semiclássica e identificar pontos de retorno.',
      order: 309,
      prerequisites: ['fis-mecanica-quantica-metodo-variacional'],
      concepts: [
        ['Aproximação WKB', 'aproximação semiclássica válida quando o comprimento de onda varia lentamente', 'aproximação exata para potenciais arbitrários'],
        ['Fase acumulada', '$\\int k(x)\\,dx$ ao longo da região classicamente permitida', 'número de nós da função de onda dividido por dois'],
        ['Ponto de retorno clássico', 'local em que $E = V(x)$ e $k(x)$ se anula', 'ponto em que a velocidade da partícula é máxima'],
      ],
      formulas: ['$\\psi \\approx \\frac{1}{\\sqrt{k(x)}} e^{\\pm i \\int k(x) dx}$', '$k(x) = \\frac{\\sqrt{2m(E - V(x))}}{\\hbar}$'],
    },
    {
      id: 'fis-mecanica-quantica-matrizes-de-densidade-e-mistura',
      name: 'Matriz densidade e misturas',
      description: 'Descrever estados puros e misturas estatísticas com o operador densidade.',
      order: 310,
      prerequisites: ['fis-mecanica-quantica-aproximacao-wkb'],
      concepts: [
        ['Matriz densidade', 'operador $\\rho$ que descreve estados puros e misturas', 'vetor de estado que só descreve estados puros'],
        ['Estado puro', 'matriz com $\\rho^2 = \\rho$ e $\\mathrm{Tr}(\\rho^2) = 1$', 'estado misturado em que $\\mathrm{Tr}(\\rho^2) < 1$'],
        ['Mistura estatística', 'combinação incoerente de estados com $\\mathrm{Tr}(\\rho^2) < 1$', 'superposição coerente em que $\\mathrm{Tr}(\\rho^2) = 1$'],
      ],
      formulas: ['$\\rho = \\sum_i p_i |\\psi_i\\rangle \\langle \\psi_i|$', '$\\mathrm{Tr}(\\rho) = 1$'],
    },
    {
      id: 'fis-mecanica-quantica-simetrias-e-momentos-conservados',
      name: 'Simetrias e momentos conservados',
      description: 'Relacionar simetrias, comutadores, paridade e regras de seleção.',
      order: 311,
      prerequisites: ['fis-mecanica-quantica-matrizes-de-densidade-e-mistura'],
      concepts: [
        ['Operador de simetria', 'comuta com a hamiltoniana e gera quantidade conservada', 'operador que não comuta com $H$ mas ainda conserva energia'],
        ['Regras de seleção', 'transições proibidas quando o elemento de matriz é nulo por simetria', 'transições permitidas apenas quando a energia é negativa'],
        ['Paridade', 'autovalor $\\pm 1$ sob inversão espacial que pode ser conservado', 'grandeza que se conserva apenas em potenciais lineares'],
      ],
      formulas: ['$[H, U] = 0 \\Rightarrow \\frac{d}{dt}\\langle U \\rangle = 0$'],
    },
    {
      id: 'fis-mecanica-quantica-teoria-de-espalhamento-quantico',
      name: 'Teoria de espalhamento quântico',
      description: 'Interpretar seção de choque, matriz S e ondas parciais.',
      order: 312,
      prerequisites: ['fis-mecanica-quantica-simetrias-e-momentos-conservados'],
      concepts: [
        ['Seção de choque', 'área efetiva que representa a probabilidade de espalhamento', 'área geométrica do alvo independente da energia'],
        ['Matriz S', 'matriz unitária que relaciona estados assintóticos de entrada e saída', 'matriz que não conserva a probabilidade total'],
        ['Onda parcial', 'expansão do espalhamento em momento angular definido', 'parte da onda que não interage com o alvo'],
      ],
      formulas: ['$\\frac{d\\sigma}{d\\Omega} = |f(\\theta)|^2$', '$f(\\theta) = \\sum_l (2l+1) \\frac{e^{2i\\delta_l} - 1}{2ik} P_l(\\cos\\theta)$'],
    },
  ],
};
