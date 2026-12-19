export default {
  discipline: 'physics',
  subject: 'mecanica-analitica',
  orderIndex: 23,
  title: 'Mecânica analítica — Lagrange, Hamilton e Noether',
  description: 'Trilha universitária de mecânica analítica: vínculos e coordenadas generalizadas, princípio dos trabalhos virtuais, equações de Lagrange e Hamilton, colchetes de Poisson, transformações canônicas, Hamilton–Jacobi, teorema de Noether, pequenas oscilações, modos normais e teoria clássica de campos.',
  context: 'Este tema aprofunda a formulação analítica da mecânica clássica: em vez de forças vetoriais, trabalhamos com princípios variacionais, coordenadas generalizadas e a geometria do espaço de fase.',
  resources: [
    { title: 'Wikipédia — Mecânica clássica', url: 'https://pt.wikipedia.org/wiki/Mec%C3%A2nica_cl%C3%A1ssica', kind: 'article' },
  ],
  skills: [
    {
      id: 'fis-mecanica-analitica-coordenadas-generalizadas',
      name: 'Coordenadas generalizadas e vínculos',
      description: 'Identificar graus de liberdade e escolher coordenadas independentes que já incorporam vínculos holonômicos.',
      order: 201,
      prerequisites: [],
      concepts: [
        ['Coordenadas generalizadas', 'variáveis independentes que descrevem a configuração de um sistema respeitando seus vínculos', 'coordenadas cartesianas fixas que ignoram os vínculos do sistema'],
        ['Graus de liberdade', 'número de coordenadas independentes necessárias para descrever a configuração', 'número total de partículas do sistema, mesmo com vínculos'],
        ['Vínculo holonômico', 'restrição que pode ser escrita como equação entre coordenadas e tempo', 'restrição que depende apenas das velocidades generalizadas'],
      ],
      formulas: ['$f(q_1, \\dots, q_n, t) = 0$'],
      apps: ({ randint }) => {
        const n = randint(2, 5);
        const k = randint(1, 2 * n - 1);
        return [{
          type: 'numeric',
          statement: `Um sistema de ${n} partículas no plano, com 2 coordenadas cartesianas por partícula, está sujeito a ${k} vínculos holonômicos independentes. Quantos graus de liberdade restam?`,
          value: 2 * n - k,
          explanation: `Cada partícula no plano tem 2 coordenadas, total ${2 * n}. Cada vínculo independente remove um grau de liberdade: ${2 * n} - ${k} = ${2 * n - k}.`,
        }, {
          type: 'numeric',
          statement: `As mesmas ${n} partículas, agora no espaço (3 coordenadas por partícula), seguem com ${k} vínculos holonômicos independentes. Quantos graus de liberdade restam?`,
          value: 3 * n - k,
          explanation: `No espaço são ${3 * n} coordenadas; cada vínculo remove uma: ${3 * n} - ${k} = ${3 * n - k}.`,
        }, {
          type: 'mc',
          statement: 'Por que as coordenadas generalizadas já incorporam os vínculos?',
          correct: 'porque são escolhidas independentes, uma para cada grau de liberdade',
          wrong: [
            'porque são sempre cartesianas',
            'porque têm necessariamente dimensão de ângulo',
            'porque eliminam as forças de reação da energia cinética',
          ],
          explanation: 'Parametrizar com coordenadas independentes resolve os vínculos na própria escolha: toda variação delas é um deslocamento compatível.',
        }];
      },
    },
    {
      id: 'fis-mecanica-analitica-principio-trabalho-virtual',
      name: 'Princípio dos trabalhos virtuais',
      description: 'Aplicar o princípio dos trabalhos virtuais para obter condições de equilíbrio e forças generalizadas.',
      order: 202,
      prerequisites: ['fis-mecanica-analitica-coordenadas-generalizadas'],
      concepts: [
        ['Princípio dos trabalhos virtuais', 'um sistema em equilíbrio tem trabalho virtual nulo para todo deslocamento compatível com os vínculos', 'um sistema em equilíbrio tem trabalho real nulo em qualquer deslocamento ao longo do tempo'],
        ['Força generalizada', 'coeficiente da variação de uma coordenada generalizada no trabalho virtual', 'componente cartesiana da força projetada em um eixo fixo'],
        ['Vínculo ideal', 'vínculo sem atrito cuja força de reação não realiza trabalho virtual', 'vínculo cuja reação sempre se opõe ao movimento realizando trabalho negativo'],
      ],
      formulas: ['$\\delta W = \\sum_i Q_i \\, \\delta q_i = 0$'],
      apps: ({ randint }) => {
        const a = randint(2, 9);
        const b = randint(1, 5);
        return [{
          type: 'numeric',
          statement: `Uma força generalizada vale $Q = ${a}$ N e o deslocamento virtual da coordenada é $\\delta q = ${b}$ m. Qual é o trabalho virtual $\\delta W$ em joules?`,
          value: a * b,
          explanation: `$\\delta W = Q \\, \\delta q = ${a} \\cdot ${b} = ${a * b}$ J.`,
        }, {
          type: 'numeric',
          statement: `Uma força $F = ${a}$ N age perpendicularmente a uma alavanca de braço $b = ${b}$ m, de modo que a força generalizada do ângulo é $Q = F b$. Calcule o trabalho virtual para uma rotação virtual $\\delta\\theta = 2$ rad, em joules.`,
          value: 2 * a * b,
          explanation: `$\\delta W = Q \\, \\delta\\theta = (${a} \\cdot ${b}) \\cdot 2 = ${2 * a * b}$ J.`,
        }, {
          type: 'tf',
          statement: 'O princípio dos trabalhos virtuais usa deslocamentos compatíveis com os vínculos e tomados a tempo congelado.',
          answer: true,
          explanation: 'O deslocamento virtual é infinitesimal, compatível com os vínculos e com $\\delta t = 0$; por isso difere de um deslocamento real.',
        }];
      },
    },
    {
      id: 'fis-mecanica-analitica-equacoes-lagrange',
      name: 'Equações de Euler–Lagrange',
      description: 'Deduzir e resolver equações de Euler–Lagrange a partir da ação e da lagrangiana.',
      order: 301,
      prerequisites: ['fis-mecanica-analitica-principio-trabalho-virtual'],
      concepts: [
        ['Lagrangiana', 'função $L = T - V$ que resume a dinâmica de um sistema conservativo', 'soma $T + V$ das energias cinética e potencial'],
        ['Equação de Euler–Lagrange', 'condição de estacionariedade da ação que gera as equações de movimento', 'equação de Newton aplicada apenas a coordenadas cartesianas'],
        ['Ação', 'integral da lagrangiana entre dois instantes e duas configurações', 'energia total acumulada ao longo do movimento'],
        ['Coordenada cíclica', 'coordenada ausente da lagrangiana cujo momento conjugado se conserva', 'coordenada que muda de sinal a cada período do movimento'],
      ],
      formulas: ['$S = \\int_{t_1}^{t_2} L \\, dt$', '$\\frac{d}{dt}\\frac{\\partial L}{\\partial \\dot{q}_i} - \\frac{\\partial L}{\\partial q_i} = 0$'],
      apps: ({ randint }) => {
        const m = randint(2, 6);
        const v = randint(1, 10);
        return [{
          type: 'numeric',
          statement: `Para $L = \\frac{1}{2} m \\dot{q}^2 - V(q)$, com $m = ${m}$ kg e $\\dot{q} = ${v}$ m/s, calcule o momento conjugado $p = \\frac{\\partial L}{\\partial \\dot{q}}$ em kg m/s.`,
          value: m * v,
          explanation: `$p = \\frac{\\partial L}{\\partial \\dot{q}} = m \\dot{q} = ${m} \\cdot ${v} = ${m * v}$ kg m/s.`,
        }, {
          type: 'numeric',
          statement: `Para $L = \\frac{1}{2} m \\dot{q}^2 - \\frac{1}{2} k q^2$, com $m = ${m}$ kg e $k = ${m * v}$ N/m, calcule $\\omega^2 = k/m$ em (rad/s)².`,
          value: v,
          explanation: `Da equação de Euler–Lagrange, $m\\ddot{q} + kq = 0$, logo $\\omega^2 = \\frac{k}{m} = \\frac{${m * v}}{${m}} = ${v}$ (rad/s)².`,
        }, {
          type: 'mc',
          statement: 'Se uma coordenada não aparece na lagrangiana (coordenada cíclica), a equação de Euler–Lagrange implica que:',
          correct: 'o momento conjugado correspondente é constante',
          wrong: [
            'a energia cinética associada é nula',
            'a velocidade generalizada é constante',
            'a lagrangiana se anula',
          ],
          explanation: '$\\frac{d}{dt}\\frac{\\partial L}{\\partial \\dot{q}} = \\frac{\\partial L}{\\partial q} = 0$, então $p = \\frac{\\partial L}{\\partial \\dot{q}}$ se conserva.',
        }];
      },
    },
    {
      id: 'fis-mecanica-analitica-momento-generalizado',
      name: 'Momento conjugado e conservação',
      description: 'Calcular momentos conjugados e reconhecer quando eles se conservam.',
      order: 302,
      prerequisites: ['fis-mecanica-analitica-equacoes-lagrange'],
      concepts: [
        ['Momento conjugado', 'derivada parcial da lagrangiana em relação à velocidade generalizada', 'produto da massa pela velocidade em qualquer sistema de coordenadas'],
        ['Momento linear', 'momento conjugado associado a uma coordenada de translação', 'taxa de variação da energia cinética com a posição'],
        ['Momento angular', 'momento conjugado associado a uma coordenada angular', 'produto do momento linear pelo tempo de percurso'],
      ],
      formulas: ['$p_i = \\frac{\\partial L}{\\partial \\dot{q}_i}$'],
      apps: ({ randint }) => {
        const m = randint(1, 3);
        const r = randint(1, 4);
        const w = randint(1, 5);
        return [{
          type: 'numeric',
          statement: `Uma partícula de massa $m = ${m}$ kg se move em coordenadas polares com $r = ${r}$ m e $\\dot{\\theta} = ${w}$ rad/s. Sabendo que $L = \\frac{1}{2}m(\\dot{r}^2 + r^2\\dot{\\theta}^2) - V(r)$, calcule o momento angular conjugado $p_\\theta = \\frac{\\partial L}{\\partial \\dot{\\theta}}$.`,
          value: m * r * r * w,
          explanation: `$p_\\theta = m r^2 \\dot{\\theta} = ${m} \\cdot ${r}^2 \\cdot ${w} = ${m * r * r * w}$ kg m²/s.`,
        }, {
          type: 'numeric',
          statement: `Ainda em coordenadas polares, com $\\dot r = ${w}$ m/s e massa $m = ${m}$ kg, calcule o momento radial $p_r = m\\dot r$ em kg m/s.`,
          value: m * w,
          explanation: `$p_r = \\frac{\\partial L}{\\partial \\dot r} = m\\dot r = ${m} \\cdot ${w} = ${m * w}$ kg m/s.`,
        }, {
          type: 'tf',
          statement: 'O momento conjugado associado a uma coordenada angular é o momento angular correspondente.',
          answer: true,
          explanation: 'Para $q = \\theta$, $p_\\theta = \\frac{\\partial L}{\\partial \\dot\\theta} = m r^2 \\dot\\theta = L_z$, o momento angular em torno do eixo.',
        }];
      },
    },
    {
      id: 'fis-mecanica-analitica-funcao-dissipacao-rayleigh',
      name: 'Função de dissipação de Rayleigh',
      description: 'Incorporar forças dissipativas viscosas à formulação lagrangiana.',
      order: 303,
      prerequisites: ['fis-mecanica-analitica-momento-generalizado'],
      concepts: [
        ['Função de dissipação de Rayleigh', 'função quadrática nas velocidades que descreve forças de atrito viscoso', 'energia potencial armazenada em molas amortecedoras'],
        ['Força dissipativa viscosa', 'força proporcional à velocidade e oposta ao movimento', 'força constante independente da velocidade do fluido'],
        ['Lagrangiana com dissipação', 'equação de movimento em que a derivada da função de Rayleigh acrescenta o termo de atrito', 'equação de Hamilton sem qualquer termo adicional de perda'],
      ],
      formulas: ['$\\mathcal{F} = \\frac{1}{2} c \\dot{q}^2$', '$\\frac{d}{dt}\\frac{\\partial L}{\\partial \\dot{q}} - \\frac{\\partial L}{\\partial q} + \\frac{\\partial \\mathcal{F}}{\\partial \\dot{q}} = 0$'],
      apps: ({ randint }) => {
        const c = randint(2, 8);
        const v = randint(1, 6);
        return [{
          type: 'numeric',
          statement: `Um oscilador viscoso tem função de dissipação $\\mathcal{F} = \\frac{1}{2} c \\dot{q}^2$ com $c = ${c}$ kg/s. Para a velocidade $\\dot{q} = ${v}$ m/s, qual é o módulo da força dissipativa em newtons?`,
          value: c * v,
          explanation: `$F = \\frac{\\partial \\mathcal{F}}{\\partial \\dot{q}} = c \\dot{q} = ${c} \\cdot ${v} = ${c * v}$ N.`,
        }, {
          type: 'numeric',
          statement: `Para o mesmo oscilador viscoso ($c = ${c}$ kg/s, $\\dot{q} = ${v}$ m/s), calcule a potência dissipada $P = c \\dot{q}^2$ em watts.`,
          value: c * v * v,
          explanation: `$P = F \\dot{q} = c \\dot{q}^2 = ${c} \\cdot ${v}^2 = ${c * v * v}$ W.`,
        }, {
          type: 'mc',
          statement: 'Para atrito seco de Coulomb, a função de dissipação de Rayleigh é adequada?',
          correct: 'não, pois a força de atrito seco não é proporcional à velocidade',
          wrong: [
            'sim, pois todo atrito é viscoso',
            'sim, desde que a velocidade seja constante',
            'não, pois Rayleigh só se aplica a molas',
          ],
          explanation: 'Rayleigh descreve forças viscosas $\\propto \\dot q$; o atrito seco tem módulo aproximadamente constante e sentido oposto ao movimento.',
        }];
      },
    },
    {
      id: 'fis-mecanica-analitica-hamiltoniano',
      name: 'Hamiltoniana e transformada de Legendre',
      description: 'Construir a hamiltoniana a partir da lagrangiana e interpretá-la como energia.',
      order: 304,
      prerequisites: ['fis-mecanica-analitica-funcao-dissipacao-rayleigh'],
      concepts: [
        ['Hamiltoniana', 'transformada de Legendre da lagrangiana em relação às velocidades generalizadas', 'a própria lagrangiana escrita em outras variáveis, sem troca de variáveis'],
        ['Transformada de Legendre', 'operação que troca velocidades pelos momentos conjugados mantendo a informação dinâmica', 'mudança de sinal da energia cinética'],
        ['Energia conservada', 'hamiltoniana igual à energia total quando $L$ não depende do tempo e $V$ não depende das velocidades', 'hamiltoniana sempre igual à energia total, mesmo com vínculos dependentes do tempo'],
      ],
      formulas: ['$H(q,p) = \\sum_i p_i \\dot{q}_i - L(q,\\dot{q})$'],
      apps: ({ randint, pick }) => {
        const m = 2 * pick([1, 2]);
        const p = 4 * randint(1, 5);
        const k = 2 * randint(1, 5);
        const q = randint(1, 6);
        const h = (p * p) / (2 * m) + (k * q * q) / 2;
        return [{
          type: 'numeric',
          statement: `Um oscilador harmônico tem $H = \\frac{p^2}{2m} + \\frac{1}{2}kq^2$, com $m = ${m}$ kg, $k = ${k}$ N/m, $q = ${q}$ m e $p = ${p}$ kg m/s. Calcule a hamiltoniana $H$ em joules.`,
          value: h,
          explanation: `$H = \\frac{${p}^2}{2 \\cdot ${m}} + \\frac{1}{2} \\cdot ${k} \\cdot ${q}^2 = ${(p * p) / (2 * m)} + ${(k * q * q) / 2} = ${h}$ J.`,
        }, {
          type: 'numeric',
          statement: `Para o mesmo oscilador ($m = ${m}$ kg, $p = ${p}$ kg m/s), calcule apenas o termo cinético $T = \\frac{p^2}{2m}$ em joules.`,
          value: (p * p) / (2 * m),
          explanation: `$T = \\frac{p^2}{2m} = \\frac{${p}^2}{2 \\cdot ${m}} = ${(p * p) / (2 * m)}$ J.`,
        }, {
          type: 'mc',
          statement: 'Se a lagrangiana não depende explicitamente do tempo, o que se pode afirmar sobre a hamiltoniana?',
          correct: 'ela se conserva ao longo do movimento',
          wrong: [
            'ela é sempre nula',
            'ela é igual à ação',
            'ela cresce linearmente com o tempo',
          ],
          explanation: '$\\frac{dH}{dt} = \\frac{\\partial H}{\\partial t}$ quando $H$ não depende de $t$ explicitamente, então $dH/dt = 0$.',
        }];
      },
    },
    {
      id: 'fis-mecanica-analitica-equacoes-hamilton',
      name: 'Equações de Hamilton',
      description: 'Obter as equações de movimento de primeira ordem no espaço de fase.',
      order: 305,
      prerequisites: ['fis-mecanica-analitica-hamiltoniano'],
      concepts: [
        ['Equações de Hamilton', 'sistema de primeira ordem que dá $\\dot{q}$ e $\\dot{p}$ em termos das derivadas parciais de $H$', 'equações de segunda ordem idênticas às de Newton para toda coordenada'],
        ['Espaço de fase', 'espaço cujos pontos são o conjunto de coordenadas e momentos que descreve o estado', 'espaço tridimensional das posições ocupadas pela partícula'],
        ['Retrato de fase', 'desenho das trajetórias do sistema no espaço de fase', 'gráfico da energia em função do tempo'],
      ],
      formulas: ['$\\dot{q}_i = \\frac{\\partial H}{\\partial p_i}$', '$\\dot{p}_i = -\\frac{\\partial H}{\\partial q_i}$'],
      apps: ({ randint }) => {
        const m = randint(1, 4);
        const qdot = randint(1, 6);
        const p = m * qdot;
        return [{
          type: 'numeric',
          statement: `Para $H = \\frac{p^2}{2m} + \\frac{1}{2}kq^2$, com $m = ${m}$ kg e $p = ${p}$ kg m/s, calcule $\\dot{q} = \\frac{\\partial H}{\\partial p}$ em m/s.`,
          value: qdot,
          explanation: `$\\dot{q} = \\frac{p}{m} = \\frac{${p}}{${m}} = ${qdot}$ m/s.`,
        }, {
          type: 'tf',
          statement: 'As equações de Hamilton são de primeira ordem no tempo e carregam a mesma informação dinâmica das equações de Euler–Lagrange.',
          answer: true,
          explanation: 'Com $2n$ variáveis $(q_i, p_i)$ no espaço de fase, as equações de Hamilton substituem as $n$ equações de segunda ordem de Lagrange.',
        }, {
          type: 'mc',
          statement: 'No espaço de fase $(q, p)$, o estado de um sistema é representado por:',
          correct: 'um ponto que evolui segundo as equações de Hamilton',
          wrong: [
            'duas posições independentes no espaço real',
            'um vetor de força e outro de posição',
            'apenas a energia e a temperatura',
          ],
          explanation: 'Cada ponto $(q,p)$ determina o estado; o fluxo hamiltoniano desenha as trajetórias no espaço de fase.',
        }];
      },
    },
    {
      id: 'fis-mecanica-analitica-parenteses-poisson',
      name: 'Parênteses de Poisson',
      description: 'Calcular parênteses de Poisson e usá-los para identificar constantes de movimento.',
      order: 306,
      prerequisites: ['fis-mecanica-analitica-equacoes-hamilton'],
      concepts: [
        ['Parênteses de Poisson', 'operação bilinear e antissimétrica entre funções no espaço de fase', 'produto escalar entre vetores de força e velocidade'],
        ['Identidade de Jacobi', 'relação cíclica satisfeita pelos parênteses de Poisson que garante consistência da álgebra', 'igualdade que afirma que todo parêntese é nulo'],
        ['Constante de movimento', 'função cujo parêntese de Poisson com a hamiltoniana se anula e que não depende explicitamente do tempo', 'função que cresce linearmente ao longo das trajetórias hamiltonianas'],
      ],
      formulas: ['$\\{f, g\\} = \\sum_i \\left( \\frac{\\partial f}{\\partial q_i}\\frac{\\partial g}{\\partial p_i} - \\frac{\\partial f}{\\partial p_i}\\frac{\\partial g}{\\partial q_i} \\right)$', '$\\dot{f} = \\{f, H\\} + \\frac{\\partial f}{\\partial t}$'],
      apps: ({ randint }) => {
        const a = randint(2, 6);
        const b = randint(2, 6);
        return [{
          type: 'numeric',
          statement: `Para $f = ${a} q$ e $g = ${b} p$, calcule o parêntese de Poisson $\\{f, g\\}$.`,
          value: a * b,
          explanation: `$\\{f, g\\} = \\frac{\\partial f}{\\partial q}\\frac{\\partial g}{\\partial p} - \\frac{\\partial f}{\\partial p}\\frac{\\partial g}{\\partial q} = ${a} \\cdot ${b} - 0 = ${a * b}$.`,
        }, {
          type: 'numeric',
          statement: `Para $q = ${a}$ m e $p$ qualquer, calcule o parêntese de Poisson $\\{q^2, p\\}$ em unidades do SI.`,
          value: 2 * a,
          explanation: `$\\{q^2, p\\} = \\frac{\\partial (q^2)}{\\partial q}\\frac{\\partial p}{\\partial p} - 0 = 2q = 2 \\cdot ${a} = ${2 * a}$.`,
        }, {
          type: 'mc',
          statement: 'Se $\\{f, H\\} = 0$ e $f$ não depende explicitamente do tempo, então $f$ é:',
          correct: 'constante de movimento',
          wrong: [
            'necessariamente nula',
            'igual à hamiltoniana',
            'uma transformação canônica',
          ],
          explanation: '$\\dot f = \\{f, H\\} + \\partial f/\\partial t = 0$: $f$ se conserva ao longo das trajetórias.',
        }];
      },
    },
    {
      id: 'fis-mecanica-analitica-transformacoes-canonicas',
      name: 'Transformações canônicas',
      description: 'Reconhecer e construir transformações que preservam a forma hamiltoniana.',
      order: 307,
      prerequisites: ['fis-mecanica-analitica-parenteses-poisson'],
      concepts: [
        ['Transformação canônica', 'mudança de variáveis no espaço de fase que preserva a forma das equações de Hamilton', 'qualquer mudança de coordenadas que conserva a energia'],
        ['Função geradora', 'função cujas derivadas parciais definem a transformação canônica', 'função que anula a hamiltoniana na nova base'],
        ['Parênteses fundamentais', 'relações $\\{Q_i, P_j\\} = \\delta_{ij}$ que testam a canonicidade', 'relações $\\{Q_i, Q_j\\} = \\delta_{ij}$ que testam a canonicidade'],
      ],
      formulas: ['$\\{Q_i, P_j\\} = \\delta_{ij}$', '$p = \\frac{\\partial F_1}{\\partial q}, \\quad Q = \\frac{\\partial F_1}{\\partial P}$'],
      apps: ({ pick, decimal }) => {
        const a = pick([2, 4, 5]);
        return [{
          type: 'numeric',
          statement: `A transformação $Q = ${a} q$ e $P = b p$ é canônica quando $\\{Q, P\\} = 1$. Qual é o valor de $b$?`,
          value: decimal(1 / a),
          explanation: `$\\{Q, P\\} = \\frac{\\partial Q}{\\partial q}\\frac{\\partial P}{\\partial p} = ${a} \\cdot b = 1$, logo $b = \\frac{1}{${a}} = ${decimal(1 / a)}$.`,
        }, {
          type: 'numeric',
          statement: `Para a transformação $Q = q$ e $P = ${a} p$, calcule o parêntese de Poisson $\\{Q, P\\}$.`,
          value: a,
          explanation: `$\\{Q, P\\} = \\frac{\\partial Q}{\\partial q}\\frac{\\partial P}{\\partial p} - \\frac{\\partial Q}{\\partial p}\\frac{\\partial P}{\\partial q} = 1 \\cdot ${a} - 0 = ${a}$; como ${a} \\neq 1$, essa transformação não é canônica.`,
        }, {
          type: 'tf',
          statement: 'Toda transformação canônica preserva os parênteses de Poisson entre quaisquer funções do espaço de fase.',
          answer: true,
          explanation: 'É a definição invariante: $\\{F, G\\}_{q,p} = \\{F, G\\}_{Q,P}$ para transformações canônicas.',
        }];
      },
    },
    {
      id: 'fis-mecanica-analitica-equacao-hamilton-jacobi',
      name: 'Equação de Hamilton–Jacobi',
      description: 'Formular a dinâmica hamiltoniana como uma equação diferencial parcial.',
      order: 308,
      prerequisites: ['fis-mecanica-analitica-transformacoes-canonicas'],
      concepts: [
        ['Equação de Hamilton–Jacobi', 'equação diferencial parcial para a função principal de Hamilton', 'equação de autovalores da hamiltoniana independente do tempo'],
        ['Função principal de Hamilton', 'ação calculada ao longo da trajetória como função das coordenadas finais e do tempo', 'hamiltoniana expressa em função do ângulo'],
        ['Variáveis de ação–ângulo', 'coordenadas canônicas com momento de ação constante e ângulo variando linearmente no tempo', 'coordenadas cartesianas de um sistema periódico'],
      ],
      formulas: ['$H\\left(q, \\frac{\\partial S}{\\partial q}, t\\right) + \\frac{\\partial S}{\\partial t} = 0$'],
      apps: ({ randint }) => {
        const e = randint(1, 5);
        const t = randint(1, 4);
        return [{
          type: 'numeric',
          statement: `Para $S = W(q) - E t$ com $E = ${e}$ J e $t = ${t}$ s, calcule o módulo $|\\partial S/\\partial t|$ em J.`,
          value: e,
          explanation: `$\\frac{\\partial S}{\\partial t} = -E$, logo $|\\partial S/\\partial t| = ${e}$ J.`,
        }, {
          type: 'mc',
          statement: 'Na equação de Hamilton–Jacobi, o gradiente da função principal de Hamilton em relação às coordenadas corresponde a quê?',
          correct: 'aos momentos conjugados',
          wrong: ['às velocidades generalizadas', 'aos ângulos de Euler', 'às forças generalizadas'],
          explanation: 'Com $S(q, t)$, $\\partial S/\\partial q_i = p_i$: a solução completa gera a família de trajetórias.',
        }, {
          type: 'tf',
          statement: 'Se a hamiltoniana não depende explicitamente do tempo, pode-se separar $S = W(q) - E t$ na equação de Hamilton–Jacobi.',
          answer: true,
          explanation: 'A separação reduz a equação a $H(q, \\partial W/\\partial q) = E$, a forma estacionária de Hamilton–Jacobi.',
        }];
      },
    },
    {
      id: 'fis-mecanica-analitica-simetrias-teorema-noether',
      name: 'Simetrias e teorema de Noether',
      description: 'Ligar simetrias contínuas da ação às quantidades conservadas correspondentes.',
      order: 309,
      prerequisites: ['fis-mecanica-analitica-equacao-hamilton-jacobi'],
      concepts: [
        ['Teorema de Noether', 'cada simetria contínua da ação gera uma quantidade conservada', 'cada quantidade conservada gera uma força generalizada'],
        ['Simetria contínua', 'família de transformações parametrizadas de forma contínua que deixa a ação invariante', 'transformação discreta como uma reflexão espacial'],
        ['Carga de Noether', 'quantidade conservada associada a uma simetria contínua', 'parâmetro da transformação de simetria'],
        ['Translação no tempo', 'simetria que corresponde à conservação da energia', 'simetria que corresponde à conservação do momento linear'],
      ],
      formulas: ['$Q = \\sum_i p_i \\, \\delta q_i$'],
      apps: ({ randint, decimal }) => {
        const m = randint(2, 8);
        const v = randint(1, 9);
        return [{
          type: 'numeric',
          statement: `Uma partícula de massa $m = ${m}$ kg se move com velocidade $v = ${v}$ m/s. Pela simetria de translação espacial, calcule o momento linear conservado em kg m/s.`,
          value: m * v,
          explanation: `$p = m v = ${m} \\cdot ${v} = ${m * v}$ kg m/s.`,
        }, {
          type: 'numeric',
          statement: `Para a mesma partícula ($m = ${m}$ kg, $v = ${v}$ m/s), calcule a energia cinética conservada $E = \\frac{1}{2} m v^2$ em joules.`,
          value: decimal((m * v * v) / 2),
          explanation: `$E = \\frac{1}{2} m v^2 = \\frac{1}{2} \\cdot ${m} \\cdot ${v}^2 = ${decimal((m * v * v) / 2)}$ J.`,
        }, {
          type: 'mc',
          statement: 'A conservação do momento angular está associada, pelo teorema de Noether, a qual simetria?',
          correct: 'invariância sob rotações',
          wrong: [
            'invariância sob translações no tempo',
            'invariância sob translações espaciais',
            'invariância sob escala',
          ],
          explanation: 'Rotação global do sistema é a simetria contínua cuja carga de Noether é o momento angular.',
        }];
      },
    },
    {
      id: 'fis-mecanica-analitica-pequenas-oscilacoes',
      name: 'Pequenas oscilações',
      description: 'Linearizar a dinâmica em torno de equilíbrios estáveis com a aproximação harmônica.',
      order: 310,
      prerequisites: ['fis-mecanica-analitica-simetrias-teorema-noether'],
      concepts: [
        ['Aproximação harmônica', 'expansão do potencial até segunda ordem em torno de um equilíbrio estável', 'substituição do potencial por uma reta tangente em qualquer ponto'],
        ['Matriz hessiana', 'matriz das segundas derivadas do potencial que define as frequências', 'matriz das primeiras derivadas que define a força'],
        ['Equilíbrio estável', 'ponto em que a força se anula e o hessiano do potencial é definido positivo', 'ponto em que a velocidade do sistema se anula instantaneamente'],
      ],
      formulas: ['$V(q) \\approx V_0 + \\frac{1}{2}\\sum_{ij} V_{ij} \\, \\delta q_i \\, \\delta q_j$', '$M \\, \\ddot{\\delta q} + V \\, \\delta q = 0$'],
      apps: ({ randint, decimal }) => {
        const m = randint(1, 4);
        const s = randint(1, 5);
        const k = m * s * s;
        return [{
          type: 'numeric',
          statement: `Um oscilador linearizado tem massa $m = ${m}$ kg e rigidez $k = ${k}$ N/m. Calcule a frequência angular $\\omega = \\sqrt{k/m}$ em rad/s.`,
          value: s,
          explanation: `$\\omega = \\sqrt{k/m} = \\sqrt{${k}/${m}} = ${s}$ rad/s.`,
        }, {
          type: 'numeric',
          statement: `Para o mesmo oscilador ($\\omega = ${s}$ rad/s), calcule o período $T = 2\\pi/\\omega$ em segundos (use $\\pi \\approx 3{,}1416$).`,
          value: decimal((2 * Math.PI) / s),
          explanation: `$T = \\frac{2\\pi}{\\omega} = \\frac{2 \\cdot 3{,}1416}{${s}} = ${decimal((2 * Math.PI) / s)}$ s.`,
        }, {
          type: 'mc',
          statement: 'Num equilíbrio estável, o hessiano do potencial é:',
          correct: 'definido positivo',
          wrong: ['necessariamente nulo', 'indefinido', 'sempre diagonal'],
          explanation: 'A estabilidade exige segunda derivada positiva em todas as direções, o que caracteriza o mínimo do potencial.',
        }];
      },
    },
    {
      id: 'fis-mecanica-analitica-modos-normais',
      name: 'Modos normais',
      description: 'Diagonalizar sistemas acoplados e interpretar frequências e coordenadas normais.',
      order: 311,
      prerequisites: ['fis-mecanica-analitica-pequenas-oscilacoes'],
      concepts: [
        ['Modo normal', 'solução harmônica em que todas as coordenadas oscilam com a mesma frequência', 'movimento em que apenas uma coordenada se desloca, com as demais paradas'],
        ['Frequências normais', 'raízes do problema de autovalores $\\det(V - \\omega^2 M) = 0$', 'frequências obtidas apenas do traço da matriz de massa'],
        ['Coordenadas normais', 'combinação linear de coordenadas que desacopla as equações do movimento', 'coordenadas cartesianas originais do problema acoplado'],
      ],
      formulas: ['$\\det(V - \\omega^2 M) = 0$'],
      apps: ({ randint }) => {
        const m = randint(1, 4);
        const s = randint(1, 5);
        const k = m * s * s;
        return [{
          type: 'numeric',
          statement: `Duas massas iguais $m = ${m}$ kg ligadas por molas de rigidez $k = ${k}$ N/m apresentam um modo simétrico com $\\omega = \\sqrt{k/m}$. Calcule essa frequência em rad/s.`,
          value: s,
          explanation: `$\\omega = \\sqrt{${k}/${m}} = ${s}$ rad/s.`,
        }, {
          type: 'numeric',
          statement: `Para o modo de frequência $\\omega = ${s}$ rad/s, calcule o autovalor $\\lambda = \\omega^2$ em (rad/s)² da equação $\\det(V - \\lambda M) = 0$.`,
          value: s * s,
          explanation: `$\\lambda = \\omega^2 = ${s}^2 = ${s * s}$ (rad/s)².`,
        }, {
          type: 'mc',
          statement: 'Um sistema com $n$ graus de liberdade sujeito a pequenas oscilações tem quantos modos normais?',
          correct: '$n$ modos',
          wrong: ['$2n$ modos', '$n/2$ modos', 'infinitos para qualquer $n$'],
          explanation: 'O problema de autovalores de $M^{-1}V$ tem dimensão $n\\times n$, logo $n$ autovalores e $n$ modos.',
        }];
      },
    },
    {
      id: 'fis-mecanica-analitica-espaco-de-fases',
      name: 'Fluxo no espaço de fase',
      description: 'Interpretar trajetórias hamiltonianas, superfícies de energia e invariantes de Liouville.',
      order: 312,
      prerequisites: ['fis-mecanica-analitica-modos-normais'],
      concepts: [
        ['Fluxo hamiltoniano', 'família de trajetórias no espaço de fase gerada pelas equações de Hamilton', 'movimento de um fluido real nas coordenadas generalizadas'],
        ['Teorema de Liouville', 'a densidade de pontos no espaço de fase se conserva ao longo do fluxo hamiltoniano', 'a energia de um sistema isolado decresce ao longo do fluxo'],
        ['Superfície de energia', 'conjunto de pontos do espaço de fase com a mesma energia acessível a um sistema conservativo', 'curva no espaço de configuração onde o potencial é máximo'],
      ],
      formulas: ['$\\frac{\\partial \\rho}{\\partial t} + \\{\\rho, H\\} = 0$'],
      apps: ({ randint }) => {
        const q = randint(1, 6);
        const p = randint(1, 6);
        return [{
          type: 'numeric',
          statement: `Uma célula do espaço de fase tem lados $\\Delta q = ${q}$ m e $\\Delta p = ${p}$ kg m/s. Calcule sua área em kg m²/s.`,
          value: q * p,
          explanation: `$A = \\Delta q \\, \\Delta p = ${q} \\cdot ${p} = ${q * p}$ kg m²/s.`,
        }, {
          type: 'mc',
          statement: 'O teorema de Liouville afirma que, sob o fluxo hamiltoniano, a densidade de pontos no espaço de fase:',
          correct: 'se conserva ao longo do movimento',
          wrong: [
            'decresce sempre até zero',
            'cresce exponencialmente com o tempo',
            'só se conserva na presença de atrito',
          ],
          explanation: 'O fluxo hamiltoniano é incompressível no espaço de fase, pois $\\nabla \\cdot (\\dot q, \\dot p) = 0$.',
        }, {
          type: 'tf',
          statement: 'No retrato de fase do oscilador harmônico, as trajetórias são elipses em torno do equilíbrio.',
          answer: true,
          explanation: 'A energia $E = p^2/2m + kq^2/2$ define elipses concêntricas no plano $(q, p)$.',
        }];
      },
    },
    {
      id: 'fis-mecanica-analitica-teoria-classica-de-campos',
      name: 'Teoria clássica de campos',
      description: 'Generalizar o formalismo lagrangiano para campos contínuos e o tensor momento–energia.',
      order: 313,
      prerequisites: ['fis-mecanica-analitica-espaco-de-fases'],
      concepts: [
        ['Densidade lagrangiana', 'função cuja integral no espaço e no tempo define a ação de um campo', 'energia por unidade de volume de um campo conservativo'],
        ['Equação de Euler–Lagrange para campos', 'equação de movimento obtida variando o campo em cada ponto do espaço-tempo', 'equação que vale apenas para partículas puntiformes'],
        ['Tensor momento–energia', 'quantidade conservada associada à invariância por translações do campo', 'tensor que mede apenas a massa inercial de uma partícula'],
      ],
      formulas: ['$S = \\int \\mathcal{L}(\\phi, \\partial_\\mu \\phi) \\, d^4x$', '$\\partial_\\mu \\frac{\\partial \\mathcal{L}}{\\partial(\\partial_\\mu \\phi)} - \\frac{\\partial \\mathcal{L}}{\\partial \\phi} = 0$'],
      apps: ({ randint }) => {
        const l = randint(2, 8);
        const vol = randint(1, 5);
        return [{
          type: 'numeric',
          statement: `Um campo tem densidade lagrangiana uniforme $\\mathcal{L} = ${l}$ J/m³ em um volume $V = ${vol}$ m³. Calcule a lagrangiana total $L = \\int \\mathcal{L}\\, d^3x$ em joules.`,
          value: l * vol,
          explanation: `Com $\\mathcal{L}$ uniforme, $L = \\mathcal{L} V = ${l} \\cdot ${vol} = ${l * vol}$ J.`,
        }, {
          type: 'mc',
          statement: 'O tensor momento–energia é a corrente de Noether associada a qual simetria?',
          correct: 'translações no espaço-tempo',
          wrong: [
            'rotações do campo no espaço interno',
            'inversão temporal',
            'transformações de gauge',
          ],
          explanation: 'A invariância da ação por translações gera $T^{\\mu\\nu}$, cuja componente $T^{00}$ é a densidade de energia.',
        }, {
          type: 'tf',
          statement: 'Na formulação de campo, a equação de Euler–Lagrange envolve derivadas em relação ao campo e às suas derivadas espaço-temporais.',
          answer: true,
          explanation: 'Variar $\\phi(x)$ ponto a ponto gera $\\partial_\\mu \\frac{\\partial \\mathcal{L}}{\\partial(\\partial_\\mu \\phi)} - \\frac{\\partial \\mathcal{L}}{\\partial \\phi} = 0$.',
        }];
      },
    },
  ],
};
