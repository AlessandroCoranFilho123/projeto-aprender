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
      apps: ({ randint }) => {
        const m = randint(2, 8);
        const v = randint(1, 9);
        return [{
          type: 'numeric',
          statement: `Uma partícula de massa $m = ${m}$ kg se move com velocidade $v = ${v}$ m/s. Pela simetria de translação espacial, calcule o momento linear conservado em kg m/s.`,
          value: m * v,
          explanation: `$p = m v = ${m} \\cdot ${v} = ${m * v}$ kg m/s.`,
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
      apps: ({ randint }) => {
        const m = randint(1, 4);
        const s = randint(1, 5);
        const k = m * s * s;
        return [{
          type: 'numeric',
          statement: `Um oscilador linearizado tem massa $m = ${m}$ kg e rigidez $k = ${k}$ N/m. Calcule a frequência angular $\\omega = \\sqrt{k/m}$ em rad/s.`,
          value: s,
          explanation: `$\\omega = \\sqrt{k/m} = \\sqrt{${k}/${m}} = ${s}$ rad/s.`,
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
    },
  ],
};
