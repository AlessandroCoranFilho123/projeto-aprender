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
        }, {
          type: 'numeric',
          statement: `Para a mesma função de onda constante em $[0, L]$, com $L = ${l}$ m, calcule a probabilidade de encontrar a partícula na metade do intervalo, $[0, L/2]$.`,
          value: 1 / 2,
          explanation: `$P = \\int_0^{L/2} A^2 dx = \\frac{L/2}{L} = \\frac{1}{2}$, pois a densidade é uniforme.`,
        }, {
          type: 'mc',
          statement: 'A interpretação de Born associa $|\\psi(x)|^2$ a:',
          correct: 'densidade de probabilidade de encontrar a partícula',
          wrong: [
            'densidade de energia da partícula',
            'amplitude do campo elétrico',
            'trajetória clássica da partícula',
          ],
          explanation: 'Pela interpretação de Born, $P(x) = |\\psi(x)|^2$ é a densidade de probabilidade.',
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
      apps: ({ randint }) => {
        const lz = randint(1, 4);
        return [{
          type: 'numeric',
          statement: `Em unidades de $\\hbar$, o estado tem $\\langle L_z \\rangle = ${lz}$. Usando $[L_x, L_y] = i\\hbar L_z$, calcule $|\\langle [L_x, L_y] \\rangle|$ em unidades de $\\hbar^2$.`,
          value: lz,
          explanation: `$|\\langle [L_x, L_y] \\rangle| = \\hbar |\\langle L_z \\rangle| = ${lz}\\hbar^2$, ou seja ${lz} em unidades de $\\hbar^2$.`,
        }, {
          type: 'mc',
          statement: 'Dois observáveis que comutam podem:',
          correct: 'ser medidos simultaneamente com precisão arbitrária',
          wrong: [
            'nunca ser medidos',
            'ter autovalores complexos',
            'violar o princípio da incerteza sempre',
          ],
          explanation: 'Com $[A,B] = 0$, existe base comum de autovetores e o limite de incerteza $\\frac{1}{2}|\\langle[A,B]\\rangle|$ se anula.',
        }, {
          type: 'tf',
          statement: 'Operadores hermitianos possuem autovalores reais.',
          answer: true,
          explanation: 'Para $A = A^\\dagger$, se $A\\psi = \\lambda\\psi$, então $\\lambda = \\lambda^*$, logo $\\lambda$ é real.',
        }];
      },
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
      apps: () => {
        return [{
          type: 'numeric',
          statement: 'Para a onda plana $\\psi = e^{ikx}$ em uma região com $V = 0$, a equação de Schrödinger dá $E = \\frac{\\hbar^2 k^2}{2m}$. Se $k$ dobra, por qual fator $E$ se multiplica?',
          value: 4,
          explanation: '$E \\propto k^2$: dobrando $k$, a energia quadruplica.',
        }, {
          type: 'numeric',
          statement: `Um estado estacionário tem energia $E$. Se a energia quadruplicar, por qual fator a frequência angular $\\omega = E/\\hbar$ da oscilação da fase se multiplica?`,
          value: 4,
          explanation: 'Como $\\omega = E/\\hbar$ é linear em $E$, quadruplicar $E$ quadruplica $\\omega$.',
        }, {
          type: 'mc',
          statement: 'A equação de Schrödinger dependente do tempo para um estado $\\psi$ é:',
          correct: '$i\\hbar \\frac{\\partial \\psi}{\\partial t} = \\hat{H} \\psi$',
          wrong: [
            '$\\hbar \\frac{\\partial \\psi}{\\partial t} = \\hat{H} \\psi$',
            '$\\hat{H} \\psi = 0$',
            '$i\\hbar \\psi = \\hat{H} \\frac{\\partial \\psi}{\\partial t}$',
          ],
          explanation: 'O fator $i$ é essencial: $i\\hbar\\,\\partial_t\\psi = \\hat H \\psi$ preserva a norma e dá a fase $e^{-iEt/\\hbar}$.',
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
        }, {
          type: 'numeric',
          statement: `Se o número quântico dobrasse ($n = ${2 * n}$), por qual fator a energia $E_n$ se multiplicaria em relação ao caso $n = ${n}$?`,
          value: 4,
          explanation: `$E_n \\propto n^2$: $(2n)^2/n^2 = 4$.`,
        }, {
          type: 'mc',
          statement: 'Para a partícula no poço infinito, o número de nós de $\\psi_n$ no interior do poço é:',
          correct: '$n - 1$',
          wrong: ['$n$', '$n + 1$', '$2n$'],
          explanation: '$\\psi_n \\propto \\sin(n\\pi x/L)$ tem $n-1$ zeros no interior de $[0, L]$, além dos zeros nas paredes.',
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
        }, {
          type: 'numeric',
          statement: `Calcule o espaçamento entre níveis vizinhos, $E_{n+1} - E_n$, em unidades de $\\hbar\\omega$.`,
          value: 1,
          explanation: `$E_{n+1} - E_n = \\hbar\\omega\\left(n+1+\\frac{1}{2}\\right) - \\hbar\\omega\\left(n+\\frac{1}{2}\\right) = \\hbar\\omega$, ou seja 1 em unidades de $\\hbar\\omega$.`,
        }, {
          type: 'mc',
          statement: 'O operador de criação $a^\\dagger$ atuando em um autoestado de energia:',
          correct: 'aumenta o número de quanta em 1',
          wrong: [
            'diminui o número de quanta em 1',
            'não altera o estado',
            'mede a posição da partícula',
          ],
          explanation: '$a^\\dagger|n\\rangle \\propto |n+1\\rangle$: sobe um degrau na escada de energia.',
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
      apps: ({ randint }) => {
        const k = randint(1, 4);
        const a = randint(1, 5);
        return [{
          type: 'numeric',
          statement: `Para uma barreira com $\\kappa = ${k}$ m⁻¹ e largura $a = ${a}$ m, calcule o expoente $2\\kappa a$ que aparece em $T \\approx e^{-2\\kappa a}$.`,
          value: 2 * k * a,
          explanation: `$2\\kappa a = 2 \\cdot ${k} \\cdot ${a} = ${2 * k * a}$.`,
        }, {
          type: 'mc',
          statement: 'O coeficiente de transmissão por efeito túnel:',
          correct: 'decresce exponencialmente com a largura da barreira',
          wrong: [
            'cresce com a largura da barreira',
            'não depende da altura da barreira',
            'é sempre igual a 1'
          ],
          explanation: '$T \\approx e^{-2\\kappa a}$: quanto mais larga (ou alta) a barreira, menor a transmissão.',
        }, {
          type: 'tf',
          statement: 'Dentro da barreira, com $E < V_0$, a função de onda decai exponencialmente.',
          answer: true,
          explanation: 'Nessa região $\\psi \\propto e^{-\\kappa x}$ com $\\kappa$ real positivo, pois a energia cinética clássica seria negativa.',
        }];
      },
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
        }, {
          type: 'numeric',
          statement: `Para o mesmo $l = ${l}$, calcule o autovalor de $L^2$ em unidades de $\\hbar^2$, isto é, $l(l+1)$.`,
          value: l * (l + 1),
          explanation: `$\\frac{L^2}{\\hbar^2} = l(l+1) = ${l} \\cdot ${l + 1} = ${l * (l + 1)}$.`,
        }, {
          type: 'mc',
          statement: 'O número quântico magnético $m_l$:',
          correct: 'varia de $-l$ a $l$ em passos inteiros',
          wrong: [
            'é contínuo entre $-l$ e $l$',
            'é sempre positivo',
            'independe de $l$',
          ],
          explanation: 'A quantização de $L_z = m_l\\hbar$ restringe $m_l$ a $2l+1$ valores inteiros entre $-l$ e $l$.',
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
        }, {
          type: 'numeric',
          statement: `Para o mesmo spin $s = ${s}$, calcule o valor máximo de $S_z$ em unidades de $\\hbar$, isto é, $s$.`,
          value: s,
          explanation: `$S_z$ vai de $-s\\hbar$ a $+s\\hbar$: o máximo em unidades de $\\hbar$ é ${s}.`,
        }, {
          type: 'mc',
          statement: 'Férmions são partículas de spin:',
          correct: 'semi-inteiro ($1/2, 3/2, \\dots$)',
          wrong: [
            'inteiro ($0, 1, 2, \\dots$)',
            'sempre nulo',
            'qualquer valor, sem restrição',
          ],
          explanation: 'O teorema spin–estatística liga spin semi-inteiro à estatística de Fermi–Dirac.',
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
        }, {
          type: 'numeric',
          statement: `Para o mesmo nível $n = ${n}$, calcule a degenerescência sem spin, $n^2$.`,
          value: n * n,
          explanation: `Para cada $n$ há $\\sum_{l=0}^{n-1}(2l+1) = n^2$ estados, sem contar o spin.`,
        }, {
          type: 'mc',
          statement: 'A energia dos níveis do hidrogênio (sem spin) no modelo de Schrödinger:',
          correct: 'depende apenas de $n$',
          wrong: [
            'depende diretamente de $l$ e $m$',
            'cresce até valores positivos',
            'é positiva para estados ligados',
          ],
          explanation: '$E_n = -13{,}6/n^2$ eV: a degenerescência em $l$ é quebrada só por efeitos adicionais (spin-órbita, Lamb etc.).',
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
      apps: ({ randint }) => {
        const h = randint(1, 4);
        return [{
          type: 'numeric',
          statement: `Um sistema tem $E_n^{(0)} = -10$ eV e a perturbação tem valor esperado $\\langle n|H'|n\\rangle = ${h}$ eV. Calcule a energia corrigida em primeira ordem, $E_n \\approx E_n^{(0)} + \\langle H' \\rangle$, em eV.`,
          value: -10 + h,
          explanation: `$E_n \\approx -10 + ${h} = ${-10 + h}$ eV.`,
        }, {
          type: 'mc',
          statement: 'A teoria de perturbação é confiável quando:',
          correct: 'a correção é pequena comparada ao espaçamento entre os níveis',
          wrong: [
            'a perturbação é maior que o hamiltoniano livre',
            'não existe hamiltoniano não perturbado',
            'aplicada somente a estados excitados',
          ],
          explanation: 'A série converge quando $\\langle m|H\'|n\\rangle/(E_n - E_m) \\ll 1$; caso contrário o tratamento não perturbativo é necessário.',
        }, {
          type: 'tf',
          statement: 'A correção de primeira ordem da energia é o valor esperado da perturbação no estado não perturbado.',
          answer: true,
          explanation: '$E_n^{(1)} = \\langle n|H\'|n\\rangle$ por definição.',
        }];
      },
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
      apps: () => [{
        type: 'numeric',
        statement: 'Com a função de teste $E[\\alpha] = \\alpha + \\frac{1}{\\alpha}$ (em unidades de $\\hbar\\omega$), minimize em relação a $\\alpha$ e calcule o valor ótimo $\\alpha^*$.',
        value: 1,
        explanation: '$dE/d\\alpha = 1 - 1/\\alpha^2 = 0$ implica $\\alpha^* = 1$, onde $E = 2\\,\\hbar\\omega$.',
      }, {
        type: 'mc',
        statement: 'O método variacional fornece:',
        correct: 'um limite superior para a energia do estado fundamental',
        wrong: [
          'a energia exata sempre',
          'um limite inferior para a energia do fundamental',
          'a função de onda exata',
        ],
        explanation: 'Pelo princípio variacional, $E[\\psi] \\ge E_0$ para qualquer $\\psi$ normalizável: minimizar aproxima por cima.',
      }, {
        type: 'tf',
        statement: 'Minimizar o funcional de energia em relação a parâmetros variacionais aproxima o estado fundamental.',
        answer: true,
        explanation: 'O menor valor do funcional dentro da família de testes se aproxima de $E_0$; o mínimo é o melhor limite superior da família.',
      }],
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
      apps: () => [{
        type: 'numeric',
        statement: 'A aproximação WKB é válida quando o comprimento de onda varia lentamente. Se a energia cinética quadruplica, por qual fator o número de onda $k(x) = \\sqrt{2m(E-V)}/\\hbar$ se multiplica?',
        value: 2,
        explanation: '$k \\propto \\sqrt{E - V}$: quadruplicando $E - V$, $k$ multiplica por $\\sqrt{4} = 2$.',
      }, {
        type: 'mc',
        statement: 'A aproximação WKB é válida quando:',
        correct: 'o comprimento de onda varia lentamente em relação ao próprio comprimento de onda',
        wrong: [
          'o potencial é arbitrário, sem restrição',
          'a energia é sempre zero',
          'há degenerescência exata',
        ],
        explanation: 'A condição $\\frac{d\\lambda}{dx} \\ll 1$ garante que o potencial varia pouco em uma escala de $\\lambda$.',
      }, {
        type: 'tf',
        statement: 'Nos pontos de retorno clássicos, $k(x)$ se anula.',
        answer: true,
        explanation: 'Lá $E = V(x)$, e $k = \\sqrt{2m(E-V)}/\\hbar = 0$; a aproximação WKB falha justamente nesses pontos.',
      }],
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
      apps: () => [{
        type: 'numeric',
        statement: 'Para a mistura $\\rho = \\frac{1}{2}|0\\rangle\\langle 0| + \\frac{1}{2}|1\\rangle\\langle 1|$, calcule $\\mathrm{Tr}(\\rho^2)$.',
        value: 0.5,
        explanation: '$\\rho$ é diagonal com entradas $1/2$ e $1/2$: $\\mathrm{Tr}(\\rho^2) = \\frac{1}{4} + \\frac{1}{4} = \\frac{1}{2}$.',
      }, {
        type: 'mc',
        statement: 'Um estado puro satisfaz:',
        correct: '$\\mathrm{Tr}(\\rho^2) = 1$',
        wrong: ['$\\mathrm{Tr}(\\rho^2) < 1$', '$\\rho = 0$', '$\\mathrm{Tr}(\\rho) = 0$'],
        explanation: 'Para estado puro $\\rho^2 = \\rho$ e $\\mathrm{Tr}(\\rho^2) = \\mathrm{Tr}(\\rho) = 1$; misturas têm $\\mathrm{Tr}(\\rho^2) < 1$.',
      }, {
        type: 'tf',
        statement: 'Uma mistura estatística não pode ser descrita por um único vetor de estado.',
        answer: true,
        explanation: 'Misturas são combinações incoerentes: exigem o operador densidade, com $\\mathrm{Tr}(\\rho^2) < 1$.',
      }],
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
      apps: () => [{
        type: 'numeric',
        statement: 'Em um potencial central, quantas componentes do momento angular ($L_x$, $L_y$, $L_z$) comutam com a hamiltoniana?',
        value: 3,
        explanation: 'Para $V = V(r)$, $[H, L_i] = 0$ para $i = x, y, z$: as três componentes se conservam individualmente.',
      }, {
        type: 'mc',
        statement: 'As regras de seleção em transições atômicas decorrem de:',
        correct: 'elementos de matriz que se anulam por simetria',
        wrong: [
          'conservação da carga apenas',
          'energias negativas',
          'polarização circular obrigatória',
        ],
        explanation: 'Se $\\langle f|\\hat{O}|i\\rangle = 0$ por simetria (ex.: paridade), a transição induzida por $\\hat O$ é proibida.',
      }, {
        type: 'tf',
        statement: 'Se um operador comuta com a hamiltoniana, a quantidade física associada se conserva.',
        answer: true,
        explanation: '$[H, U] = 0$ implica $\\frac{d}{dt}\\langle U \\rangle = 0$ (sem dependência explícita do tempo em $U$).',
      }],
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
      apps: ({ randint }) => {
        const x = randint(2, 9);
        return [{
          type: 'numeric',
          statement: `Um alvo espalha isotropicamente com $\\frac{d\\sigma}{d\\Omega} = \\frac{${x}}{4\\pi}$ m²/sr. Calcule a seção de choque total em m².`,
          value: x,
          explanation: `$\\sigma = 4\\pi \\frac{d\\sigma}{d\\Omega} = 4\\pi \\cdot \\frac{${x}}{4\\pi} = ${x}$ m².`,
        }, {
          type: 'mc',
          statement: 'A matriz $S$ é unitária porque:',
          correct: 'conserva a probabilidade total entre estados assintóticos',
          wrong: [
            'não conserva a norma',
            'é sempre real',
            'é antissimétrica',
          ],
          explanation: '$S^\\dagger S = 1$ expressa a conservação de probabilidade na evolução assintótica.',
        }, {
          type: 'tf',
          statement: 'Em ondas parciais num potencial esférico, cada $l$ contribui com uma defasagem $\\delta_l$ independente.',
          answer: true,
          explanation: 'A simetria esférica separa a equação radial para cada $l$, cada setor com sua defasagem.',
        }];
      },
    },
  ],
};
