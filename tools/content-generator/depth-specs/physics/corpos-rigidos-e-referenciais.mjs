export default {
  discipline: 'physics',
  subject: 'corpos-rigidos-e-referenciais',
  orderIndex: 24,
  title: 'Dinâmica de corpos rígidos e referenciais não inerciais',
  description: 'Trilha universitária sobre rotação de corpos rígidos, tensor de inércia, ângulos de Euler, equações de Euler, precessão giroscópica, referenciais não inerciais, forças fictícias, Coriolis, pêndulo de Foucault e estabilidade de atitude.',
  context: 'Este tema estuda a rotação de corpos extensos e a descrição do movimento em referenciais acelerados, conectando a cinemática vetorial da rotação à formulação lagrangiana e a aplicações de navegação e satélites.',
  resources: [
    { title: 'Wikipédia — Corpo rígido', url: 'https://pt.wikipedia.org/wiki/Corpo_r%C3%ADgido', kind: 'article' },
  ],
  skills: [
    {
      id: 'fis-corpos-rigidos-e-referenciais-cinematica-da-rotacao',
      name: 'Cinemática da rotação',
      description: 'Relacionar velocidade angular, aceleração angular e a velocidade de pontos de um corpo rígido.',
      order: 201,
      prerequisites: [],
      concepts: [
        ['Velocidade angular', 'vetor que descreve a taxa e o eixo de rotação', 'escalar igual à velocidade tangencial de um ponto'],
        ['Aceleração angular', 'derivada temporal da velocidade angular', 'aceleração centrípeta de um ponto do corpo'],
        ['Relação entre velocidade e rotação', 'a velocidade de um ponto do corpo é o produto vetorial da velocidade angular pela posição relativa', 'a velocidade é a velocidade angular multiplicada pelo raio em qualquer direção'],
      ],
      formulas: ['$\\vec{v} = \\vec{\\omega} \\times \\vec{r}$', '$\\vec{a} = \\vec{\\alpha} \\times \\vec{r} + \\vec{\\omega} \\times (\\vec{\\omega} \\times \\vec{r})$'],
      apps: ({ randint }) => {
        const w = randint(1, 6);
        const r = randint(1, 5);
        return [{
          type: 'numeric',
          statement: `Um ponto de um corpo rígido gira a $\\omega = ${w}$ rad/s a uma distância $r = ${r}$ m do eixo, com velocidade perpendicular ao raio. Calcule o módulo da velocidade tangencial em m/s.`,
          value: w * r,
          explanation: `$v = \\omega r = ${w} \\cdot ${r} = ${w * r}$ m/s.`,
        }, {
          type: 'numeric',
          statement: `No mesmo corpo, calcule o módulo da aceleração centrípeta de um ponto a $r = ${r}$ m do eixo, girando a $\\omega = ${w}$ rad/s, em m/s².`,
          value: w * w * r,
          explanation: `$a_{cp} = \\omega^2 r = ${w}^2 \\cdot ${r} = ${w * w * r}$ m/s².`,
        }, {
          type: 'mc',
          statement: 'Em um corpo rígido em rotação, a velocidade de um ponto situado sobre o eixo de rotação é:',
          correct: 'nula, pois o raio em relação ao eixo é zero',
          wrong: [
            'máxima, pois a velocidade angular é máxima no eixo',
            'igual à velocidade angular',
            'igual à do centro de massa',
          ],
          explanation: '$v = \\omega r$ e, no eixo, $r = 0$, logo $v = 0$.',
        }];
      },
    },
    {
      id: 'fis-corpos-rigidos-e-referenciais-tensor-de-inercia',
      name: 'Tensor de inércia',
      description: 'Calcular momentos de inércia, produtos de inércia e eixos principais de um corpo.',
      order: 202,
      prerequisites: ['fis-corpos-rigidos-e-referenciais-cinematica-da-rotacao'],
      concepts: [
        ['Tensor de inércia', 'matriz simétrica que relaciona momento angular e velocidade angular de um corpo', 'escalar único que não depende do eixo de rotação'],
        ['Momento de inércia', 'medida da resistência à rotação em torno de um eixo definido', 'massa total do corpo multiplicada pelo volume'],
        ['Eixos principais', 'eixos em que o tensor de inércia é diagonal', 'eixos em que a velocidade angular é sempre nula'],
        ['Teorema dos eixos paralelos', 'momento de inércia em torno de um eixo deslocado é o do centro de massa mais $m d^2$', 'o momento de inércia é o mesmo para qualquer eixo que atravessa o corpo'],
      ],
      formulas: ['$I = I_{cm} + m d^2$'],
      apps: ({ randint }) => {
        const icm = randint(1, 6);
        const m = randint(1, 4);
        const d = randint(1, 4);
        return [{
          type: 'numeric',
          statement: `Um corpo tem momento de inércia $I_{cm} = ${icm}$ kg m² em torno de um eixo que passa pelo centro de massa, massa $m = ${m}$ kg. Pelo teorema dos eixos paralelos, calcule $I$ em torno de um eixo paralelo a $d = ${d}$ m de distância.`,
          value: icm + m * d * d,
          explanation: `$I = I_{cm} + m d^2 = ${icm} + ${m} \\cdot ${d}^2 = ${icm + m * d * d}$ kg m².`,
        }, {
          type: 'numeric',
          statement: `Um anel fino de massa $m = ${m}$ kg e raio $d = ${d}$ m gira em torno do seu eixo de simetria. Com $I = m d^2$, calcule o momento de inércia em kg m².`,
          value: m * d * d,
          explanation: `$I = m d^2 = ${m} \\cdot ${d}^2 = ${m * d * d}$ kg m².`,
        }, {
          type: 'mc',
          statement: 'Os eixos principais de inércia de um corpo são aqueles em que:',
          correct: 'o tensor de inércia é diagonal, e $\\vec{L}$ é paralelo a $\\vec{\\omega}$',
          wrong: [
            'a velocidade angular é sempre nula',
            'o momento angular é sempre nulo',
            'a massa total do corpo se concentra',
          ],
          explanation: 'Nos eixos principais os produtos de inércia se anulam; girar em torno deles faz momento angular e velocidade angular serem paralelos.',
        }];
      },
    },
    {
      id: 'fis-corpos-rigidos-e-referenciais-angulos-de-euler',
      name: 'Ângulos de Euler',
      description: 'Parametrizar a orientação de um corpo rígido com precessão, nutação e rotação própria.',
      order: 301,
      prerequisites: ['fis-corpos-rigidos-e-referenciais-tensor-de-inercia'],
      concepts: [
        ['Ângulos de Euler', 'três parâmetros que descrevem a orientação de um corpo rígido', 'três coordenadas cartesianas do centro de massa'],
        ['Precessão', 'variação do ângulo em torno de um eixo fixo', 'rotação instantânea em torno do eixo próprio do corpo'],
        ['Nutação', 'oscilação do eixo de rotação em torno da direção de precessão', 'deslocamento linear do centro de massa'],
        ['Rotação própria', 'giro do corpo em torno de seu eixo de simetria', 'mudança de origem do referencial inercial'],
      ],
      formulas: ['$\\vec{\\omega} = \\dot{\\phi}\\,\\hat{z} + \\dot{\\theta}\\,\\hat{n} + \\dot{\\psi}\\,\\hat{e}_3$'],
      apps: ({ randint }) => {
        const a = randint(1, 4);
        const b = randint(2, 6);
        return [{
          type: 'mc',
          statement: 'A orientação de um corpo rígido é descrita pelos ângulos de Euler com quantos parâmetros independentes?',
          correct: 'três: precessão, nutação e rotação própria',
          wrong: [
            'dois: latitude e longitude do centro de massa',
            'quatro: os componentes do quaternion reduzido',
            'seis: posição e orientação do centro de massa',
          ],
          explanation: 'A rotação de um corpo rígido tem 3 graus de liberdade; os ângulos de Euler são uma parametrização deles.',
        }, {
          type: 'numeric',
          statement: `Um corpo gira em torno do eixo fixo com $\\dot\\phi = ${a}$ rad/s e em torno do próprio eixo de simetria com $\\dot\\psi = ${b}$ rad/s, com os eixos alinhados. Calcule o módulo da velocidade angular total em rad/s.`,
          value: a + b,
          explanation: `Com os eixos alinhados, $\\omega = \\dot\\phi + \\dot\\psi = ${a} + ${b} = ${a + b}$ rad/s.`,
        }, {
          type: 'tf',
          statement: 'Na parametrização de Euler, a nutação é o ângulo entre o eixo fixo e o eixo de simetria do corpo.',
          answer: true,
          explanation: '$\\theta$ (nutação) mede a inclinação do eixo do corpo em relação ao eixo fixo; $\\phi$ é a precessão e $\\psi$ a rotação própria.',
        }];
      },
    },
    {
      id: 'fis-corpos-rigidos-e-referenciais-equacoes-de-euler',
      name: 'Equações de Euler',
      description: 'Aplicar as equações de movimento da rotação nos eixos principais do corpo.',
      order: 302,
      prerequisites: ['fis-corpos-rigidos-e-referenciais-angulos-de-euler'],
      concepts: [
        ['Equações de Euler', 'equações do movimento de rotação escritas no referencial dos eixos principais do corpo', 'equações de Newton aplicadas apenas ao centro de massa'],
        ['Torque', 'taxa de variação do momento angular', 'produto da massa pela aceleração angular'],
        ['Efeito giroscópico', 'termo $\\vec{\\omega} \\times \\vec{L}$ que acopla as componentes do momento angular', 'força centrífuga que afasta o eixo de rotação'],
      ],
      formulas: ['$I_1 \\dot{\\omega}_1 + (I_3 - I_2)\\,\\omega_2 \\omega_3 = \\tau_1$', '$I_2 \\dot{\\omega}_2 + (I_1 - I_3)\\,\\omega_3 \\omega_1 = \\tau_2$'],
      apps: ({ randint }) => {
        const i = randint(1, 5);
        const alpha = randint(1, 4);
        return [{
          type: 'numeric',
          statement: `Um corpo com momento de inércia $I = ${i}$ kg m² em torno de um eixo principal sofre aceleração angular $\\alpha = ${alpha}$ rad/s². Calcule o torque resultante em N m.`,
          value: i * alpha,
          explanation: `$\\tau = I \\alpha = ${i} \\cdot ${alpha} = ${i * alpha}$ N m.`,
        }, {
          type: 'numeric',
          statement: `O mesmo torque $\\tau = ${i * alpha}$ N m atua durante $\\Delta t = ${alpha}$ s. Calcule o impulso angular transferido $\\tau \\Delta t$ em kg m²/s.`,
          value: i * alpha * alpha,
          explanation: `$\\tau \\Delta t = ${i * alpha} \\cdot ${alpha} = ${i * alpha * alpha}$ kg m²/s.`,
        }, {
          type: 'mc',
          statement: 'Nas equações de Euler, o termo que acopla as componentes $\\omega_2$ e $\\omega_3$ é:',
          correct: 'o termo giroscópico $(I_3 - I_2)\\,\\omega_2 \\omega_3$',
          wrong: [
            'o torque externo $\\tau_1$',
            'a derivada temporal $I_1 \\dot{\\omega}_1$',
            'a força centrípeta de translação',
          ],
          explanation: 'Mesmo sem torque, $(I_3 - I_2)\\omega_2\\omega_3$ acopla os eixos do corpo: é a origem do efeito giroscópico.',
        }];
      },
    },
    {
      id: 'fis-corpos-rigidos-e-referenciais-precessao-giroscopica',
      name: 'Precessão giroscópica',
      description: 'Relacionar torque, momento angular e taxa de precessão de um giroscópio.',
      order: 303,
      prerequisites: ['fis-corpos-rigidos-e-referenciais-equacoes-de-euler'],
      concepts: [
        ['Precessão giroscópica', 'variação lenta da direção do eixo de um giroscópio sob torque', 'queda livre do eixo na direção da gravidade'],
        ['Momento angular de spin', 'momento angular próprio em torno do eixo de simetria', 'momento linear do centro de massa'],
        ['Relação entre torque e precessão', 'o torque aplicado é igual à taxa de precessão vetorial cruzada com o momento angular', 'o torque é igual ao produto da precessão pelo momento de inércia'],
      ],
      formulas: ['$\\vec{\\tau} = \\vec{\\Omega} \\times \\vec{L}$'],
      apps: ({ randint, decimal }) => {
        const m = randint(1, 4);
        const d = randint(1, 5);
        return [{
          type: 'numeric',
          statement: `Um giroscópio de massa $m = ${m}$ kg tem o centro de massa a $d = ${d}$ m do apoio. Com $g = 10$ m/s², calcule o módulo do torque gravitacional em N m.`,
          value: 10 * m * d,
          explanation: `$\\tau = m g d = ${m} \\cdot 10 \\cdot ${d} = ${10 * m * d}$ N m.`,
        }, {
          type: 'numeric',
          statement: `Para o mesmo giroscópio, suponha momento angular $L = m d^2$. A taxa de precessão é $\\Omega = \\tau/L$. Calcule $\\Omega$ em rad/s.`,
          value: decimal(10 / d),
          explanation: `$\\Omega = \\frac{m g d}{m d^2} = \\frac{g}{d} = \\frac{10}{${d}} = ${decimal(10 / d)}$ rad/s.`,
        }, {
          type: 'mc',
          statement: 'Se o momento angular de um giroscópio dobra, mantido o mesmo torque, a taxa de precessão:',
          correct: 'cai pela metade, pois $\\Omega = \\tau/L$',
          wrong: [
            'dobra, pois $\\Omega$ é proporcional a $L$',
            'permanece igual',
            'quadruplica',
          ],
          explanation: '$\\Omega = \\tau/L$: com $\\tau$ fixo, dobrar $L$ divide $\\Omega$ por dois.',
        }];
      },
    },
    {
      id: 'fis-corpos-rigidos-e-referenciais-trompo-simetrico',
      name: 'Trompo simétrico',
      description: 'Analisar o movimento de um corpo com simetria axial sob gravidade.',
      order: 304,
      prerequisites: ['fis-corpos-rigidos-e-referenciais-precessao-giroscopica'],
      concepts: [
        ['Trompo simétrico', 'corpo com dois momentos de inércia iguais e um distinto', 'corpo com todos os momentos de inércia nulos'],
        ['Integrais primeiras', 'quantidades conservadas como energia e momento angular na direção fixa', 'equações diferenciais de segunda ordem sem constantes'],
        ['Precessão regular', 'precessão com ângulo de nutação constante', 'rotação com velocidade angular nula'],
      ],
      formulas: ['$E = \\frac{1}{2}\\left(I_1(\\dot{\\theta}^2 + \\dot{\\phi}^2\\sin^2\\theta) + I_3(\\dot{\\psi} + \\dot{\\phi}\\cos\\theta)^2\\right) + M g l \\cos\\theta$'],
      apps: ({ randint }) => {
        const i = randint(1, 5);
        const w = randint(1, 6);
        return [{
          type: 'numeric',
          statement: `Um trompo simétrico gira em torno do eixo de simetria com $I_3 = ${i}$ kg m² e $\\dot\\psi = ${w}$ rad/s. Calcule o momento angular de spin $L_3 = I_3 \\dot\\psi$ em kg m²/s.`,
          value: i * w,
          explanation: `$L_3 = I_3 \\dot\\psi = ${i} \\cdot ${w} = ${i * w}$ kg m²/s.`,
        }, {
          type: 'mc',
          statement: 'No trompo simétrico pesado, quais quantidades são integrais primeiras do movimento?',
          correct: 'a energia, $p_\\psi$ e $p_\\phi$',
          wrong: [
            'apenas a energia',
            'apenas $p_\\psi$',
            'nenhuma, pois o movimento é caótico',
          ],
          explanation: 'A lagrangiana não depende de $\\psi$ nem de $\\phi$ (coordenadas cíclicas) nem do tempo, o que conserva $p_\\psi$, $p_\\phi$ e $E$.',
        }, {
          type: 'tf',
          statement: 'Na precessão regular do trompo, o ângulo de nutação permanece constante.',
          answer: true,
          explanation: 'Precessão regular é o movimento em $\\theta = const$: o eixo descreve um cone sem nutar.',
        }];
      },
    },
    {
      id: 'fis-corpos-rigidos-e-referenciais-referenciais-nao-inerciais',
      name: 'Referenciais não inerciais',
      description: 'Transformar acelerações entre referenciais inerciais e acelerados.',
      order: 305,
      prerequisites: ['fis-corpos-rigidos-e-referenciais-trompo-simetrico'],
      concepts: [
        ['Referencial não inercial', 'referencial acelerado em relação a um referencial inercial', 'referencial que se move com velocidade constante em relação a outro inercial'],
        ['Aceleração de transporte', 'aceleração do referencial móvel em relação ao inercial', 'aceleração própria da partícula medida no referencial móvel'],
        ['Teorema de Coriolis', 'a aceleração inercial é a soma das acelerações relativa, de transporte, de Coriolis e centrípeta', 'a aceleração é a mesma em todos os referenciais'],
      ],
      formulas: ['$\\vec{a}_{in} = \\vec{a}_{rel} + \\vec{a}_{trans} + 2\\vec{\\omega} \\times \\vec{v}_{rel} + \\vec{\\omega} \\times (\\vec{\\omega} \\times \\vec{r})$'],
      apps: ({ randint }) => {
        const a = randint(1, 5);
        const m = randint(1, 4);
        return [{
          type: 'numeric',
          statement: `Um trem acelera a $a = ${a}$ m/s². Para um passageiro de massa $m = ${m}$ kg, calcule o módulo da força fictícia de transporte $F = m a$ em newtons.`,
          value: m * a,
          explanation: `$F_{trans} = m a = ${m} \\cdot ${a} = ${m * a}$ N.`,
        }, {
          type: 'mc',
          statement: 'Em um referencial que gira com velocidade angular constante, qual força fictícia aponta para fora do eixo de rotação?',
          correct: 'a força centrífuga',
          wrong: ['a força de Coriolis', 'a força de Euler', 'a força de Lorentz'],
          explanation: 'A centrífuga vale $-m\\vec\\omega \\times (\\vec\\omega \\times \\vec r)$ e aponta radialmente para fora; Coriolis depende de $\\vec v_{rel}$ e Euler de $\\dot{\\vec\\omega}$.',
        }, {
          type: 'tf',
          statement: 'Um referencial que gira com velocidade angular constante é não inercial.',
          answer: true,
          explanation: 'A rotação, mesmo uniforme, impõe aceleração de transporte; num inercial não há rotação nem aceleração do referencial.',
        }];
      },
    },
    {
      id: 'fis-corpos-rigidos-e-referenciais-forcas-ficticias',
      name: 'Forças fictícias',
      description: 'Identificar e calcular forças centrífuga, de Coriolis e de Euler.',
      order: 306,
      prerequisites: ['fis-corpos-rigidos-e-referenciais-referenciais-nao-inerciais'],
      concepts: [
        ['Força fictícia', 'termo inercial que aparece ao escrever a segunda lei em referencial não inercial', 'força real exercida por um agente físico adicional'],
        ['Força centrífuga', 'termo que aponta para fora do eixo de rotação do referencial', 'força que aponta para o centro de rotação'],
        ['Força de Euler', 'termo associado à aceleração angular do referencial', 'força viscosa proporcional à velocidade'],
      ],
      formulas: ['$\\vec{F}_{cf} = -m\\,\\vec{\\omega} \\times (\\vec{\\omega} \\times \\vec{r})$', '$\\vec{F}_{Euler} = -m\\,\\dot{\\vec{\\omega}} \\times \\vec{r}$'],
      apps: ({ randint }) => {
        const m = randint(1, 4);
        const w = randint(1, 3);
        const r = randint(1, 5);
        return [{
          type: 'numeric',
          statement: `Um objeto de massa $m = ${m}$ kg está em repouso a $r = ${r}$ m do eixo de um carrossel que gira a $\\omega = ${w}$ rad/s. Calcule o módulo da força centrífuga em newtons.`,
          value: m * w * w * r,
          explanation: `$F_{cf} = m \\omega^2 r = ${m} \\cdot ${w}^2 \\cdot ${r} = ${m * w * w * r}$ N.`,
        }, {
          type: 'numeric',
          statement: `Se o carrossel é freado com aceleração angular $\\alpha = 1$ rad/s², calcule o módulo da força de Euler sobre o mesmo objeto ($m = ${m}$ kg, $r = ${r}$ m) em newtons.`,
          value: m * r,
          explanation: `$F_{Euler} = m \\alpha r = ${m} \\cdot 1 \\cdot ${r} = ${m * r}$ N.`,
        }, {
          type: 'mc',
          statement: 'As forças fictícias aparecem nas equações porque:',
          correct: 'o referencial é acelerado; num referencial inercial elas desaparecem',
          wrong: [
            'um agente físico extra empurra o corpo',
            'a massa do corpo varia com a aceleração',
            'o atrito é sempre desprezado',
          ],
          explanation: 'Elas são termos inerciais da mudança de referencial, não interações reais entre corpos.',
        }];
      },
    },
    {
      id: 'fis-corpos-rigidos-e-referenciais-efeito-coriolis',
      name: 'Efeito Coriolis',
      description: 'Calcular a força de Coriolis e interpretar deflexões em referenciais em rotação.',
      order: 307,
      prerequisites: ['fis-corpos-rigidos-e-referenciais-forcas-ficticias'],
      concepts: [
        ['Força de Coriolis', 'termo $2m\\,\\vec{\\omega} \\times \\vec{v}_{rel}$ que desvia o movimento no referencial em rotação', 'força que empurra sempre para fora da trajetória circular'],
        ['Deflexão de Coriolis', 'desvio lateral aparente de um corpo em movimento num referencial em rotação', 'atração gravitacional exercida pela Terra em queda livre'],
        ['Sentido da deflexão', 'no hemisfério norte o desvio é para a direita do movimento e no hemisfério sul para a esquerda', 'no hemisfério norte o desvio é para a esquerda do movimento'],
      ],
      formulas: ['$\\vec{F}_{Cor} = 2m\\,\\vec{v}_{rel} \\times \\vec{\\omega}$'],
      apps: ({ randint }) => {
        const m = randint(1, 4);
        const w = randint(1, 3);
        const v = randint(1, 5);
        return [{
          type: 'numeric',
          statement: `Uma massa $m = ${m}$ kg se move a $v = ${v}$ m/s perpendicularmente ao eixo de rotação de um referencial com $\\omega = ${w}$ rad/s. Calcule o módulo da força de Coriolis em newtons.`,
          value: 2 * m * w * v,
          explanation: `$F_{Cor} = 2 m \\omega v = 2 \\cdot ${m} \\cdot ${w} \\cdot ${v} = ${2 * m * w * v}$ N.`,
        }, {
          type: 'numeric',
          statement: `Para o mesmo movimento ($v = ${v}$ m/s, $\\omega = ${w}$ rad/s, perpendicular), calcule o módulo da aceleração de Coriolis $a_{Cor} = 2\\omega v$ em m/s².`,
          value: 2 * w * v,
          explanation: `$a_{Cor} = 2\\omega v = 2 \\cdot ${w} \\cdot ${v} = ${2 * w * v}$ m/s².`,
        }, {
          type: 'mc',
          statement: 'No hemisfério sul, a deflexão de Coriolis de um corpo em movimento horizontal é:',
          correct: 'para a esquerda do movimento',
          wrong: [
            'para a direita do movimento',
            'sempre para cima',
            'sempre contra o movimento',
          ],
          explanation: 'O sinal de $\\vec\\omega$ invertido em relação ao hemisfério norte troca o sentido da deflexão lateral.',
        }];
      },
    },
    {
      id: 'fis-corpos-rigidos-e-referenciais-pendulo-de-foucault',
      name: 'Pêndulo de Foucault',
      description: 'Explicar a precessão do plano de oscilação de um pêndulo pela rotação da Terra.',
      order: 308,
      prerequisites: ['fis-corpos-rigidos-e-referenciais-efeito-coriolis'],
      concepts: [
        ['Pêndulo de Foucault', 'pêndulo que evidencia a rotação da Terra pela precessão do plano de oscilação', 'pêndulo que mede diretamente a aceleração da gravidade local'],
        ['Precessão de Foucault', 'taxa de rotação do plano de oscilação igual a $\\Omega \\sin\\lambda$', 'taxa constante independente da latitude'],
        ['Ângulo de latitude', 'parâmetro que reduz a precessão conforme o pêndulo se aproxima do equador', 'ângulo entre o plano do pêndulo e o eixo de rotação terrestre'],
      ],
      formulas: ['$\\Omega_{F} = \\Omega_{T} \\sin\\lambda$'],
      apps: ({ pick, decimal }) => {
        const lat = pick([30, 90]);
        const rate = 15 * Math.sin((lat * Math.PI) / 180);
        return [{
          type: 'numeric',
          statement: `Na latitude de ${lat} graus, calcule a taxa de precessão do plano de oscilação de um pêndulo de Foucault em graus por hora (use $\\Omega_T = 15$ graus/h).`,
          value: decimal(rate),
          explanation: `$\\Omega_F = 15 \\sin(${lat}^\\circ) = ${decimal(rate)}$ graus/h.`,
        }, {
          type: 'numeric',
          statement: `Na latitude de ${lat} graus, calcule o período de precessão do plano de oscilação do pêndulo de Foucault, $T = 24/\\sin\\lambda$, em horas.`,
          value: decimal(24 / Math.sin((lat * Math.PI) / 180)),
          explanation: `$T = \\frac{24}{\\sin(${lat}^\\circ)} = \\frac{24}{${decimal(Math.sin((lat * Math.PI) / 180))}} = ${decimal(24 / Math.sin((lat * Math.PI) / 180))}$ h.`,
        }, {
          type: 'mc',
          statement: 'A precessão do plano do pêndulo de Foucault é máxima:',
          correct: 'no polo, onde $\\sin\\lambda = 1$',
          wrong: [
            'no equador, onde $\\sin\\lambda = 0$',
            'a 45 graus de latitude',
            'em qualquer latitude, pois não depende dela',
          ],
          explanation: '$\\Omega_F = \\Omega_T \\sin\\lambda$ é máxima em $|\\sin\\lambda| = 1$, isto é, nos polos.',
        }];
      },
    },
    {
      id: 'fis-corpos-rigidos-e-referenciais-centro-de-massa-e-momentos',
      name: 'Centro de massa e momentos',
      description: 'Localizar centros de massa e usar o teorema do centro de massa.',
      order: 309,
      prerequisites: ['fis-corpos-rigidos-e-referenciais-pendulo-de-foucault'],
      concepts: [
        ['Centro de massa', 'ponto médio ponderado pelas massas de um sistema', 'ponto geométrico independente da distribuição de massa'],
        ['Primeiro momento de massa', 'soma dos produtos de massa por posição que localiza o centro de massa', 'produto da massa total pelo momento de inércia'],
        ['Teorema do centro de massa', 'o movimento do centro de massa depende só da resultante das forças externas', 'o centro de massa permanece em repouso mesmo sob forças externas'],
      ],
      formulas: ['$\\vec{R}_{cm} = \\frac{\\sum_i m_i \\vec{r}_i}{\\sum_i m_i}$'],
      apps: ({ randint, decimal }) => {
        const m = randint(1, 4);
        const d = 2 * randint(1, 6);
        return [{
          type: 'numeric',
          statement: `Duas massas iguais de ${m} kg estão sobre um eixo, uma na origem e outra em $x = ${d}$ m. Calcule a coordenada $x$ do centro de massa em metros.`,
          value: d / 2,
          explanation: `$x_{cm} = \\frac{${m} \\cdot 0 + ${m} \\cdot ${d}}{2 \\cdot ${m}} = ${d / 2}$ m.`,
        }, {
          type: 'numeric',
          statement: `Se a massa na origem valesse ${m} kg e a de $x = ${d}$ m valesse ${2 * m} kg, qual seria a nova coordenada $x$ do centro de massa em metros?`,
          value: decimal((2 * d) / 3),
          explanation: `$x_{cm} = \\frac{${m} \\cdot 0 + ${2 * m} \\cdot ${d}}{${3 * m}} = \\frac{2 \\cdot ${d}}{3} = ${decimal((2 * d) / 3)}$ m.`,
        }, {
          type: 'mc',
          statement: 'O centro de massa de um sistema de duas massas fica:',
          correct: 'mais próximo da massa maior',
          wrong: [
            'sempre no ponto médio entre elas',
            'mais próximo da massa menor',
            'fora do segmento que as une',
          ],
          explanation: '$x_{cm}$ é a média ponderada pelas massas, puxada para o lado da massa maior.',
        }];
      },
    },
    {
      id: 'fis-corpos-rigidos-e-referenciais-estatica-do-corpo-rigido',
      name: 'Estática do corpo rígido',
      description: 'Aplicar condições de equilíbrio de força e torque a corpos extensos.',
      order: 310,
      prerequisites: ['fis-corpos-rigidos-e-referenciais-centro-de-massa-e-momentos'],
      concepts: [
        ['Equilíbrio estático', 'resultante das forças e dos torques nula em relação a qualquer ponto', 'apenas a resultante das forças nula, sem condição sobre torques'],
        ['Condição de torque', 'soma dos momentos em relação a um ponto deve ser nula', 'torque medido apenas em relação ao centro de massa, nunca em outro ponto'],
        ['Centro de gravidade', 'ponto de aplicação do peso resultante usado na análise de equilíbrio', 'ponto onde toda a massa do corpo está concentrada'],
      ],
      formulas: ['$\\sum \\vec{F} = 0$', '$\\sum \\vec{\\tau} = 0$'],
      apps: ({ randint }) => {
        const d2 = randint(1, 4);
        const x = randint(1, 5);
        const f1 = d2 * x;
        const d1 = randint(1, 5);
        return [{
          type: 'numeric',
          statement: `Uma alavanca em equilíbrio tem força $F_1 = ${f1}$ N aplicada a $d_1 = ${d1}$ m do apoio. Qual é a força $F_2$ em newtons aplicada a $d_2 = ${d2}$ m do outro lado?`,
          value: x * d1,
          explanation: `$F_1 d_1 = F_2 d_2$, logo $F_2 = \\frac{${f1} \\cdot ${d1}}{${d2}} = ${x * d1}$ N.`,
        }, {
          type: 'numeric',
          statement: `Na mesma alavanca em equilíbrio ($F_1 = ${f1}$ N e $F_2 = ${x * d1}$ N), calcule a reação total no apoio em newtons.`,
          value: f1 + x * d1,
          explanation: `Sem outras forças verticais, $R = F_1 + F_2 = ${f1} + ${x * d1} = ${f1 + x * d1}$ N.`,
        }, {
          type: 'mc',
          statement: 'Para um corpo rígido em equilíbrio estático, a soma dos torques deve ser nula:',
          correct: 'em relação a qualquer ponto escolhido',
          wrong: [
            'apenas em relação ao centro de massa',
            'apenas em relação ao ponto de aplicação do peso',
            'apenas quando as forças resultantes são nulas',
          ],
          explanation: 'Se $\\sum \\vec F = 0$, o torque é o mesmo para qualquer polo; basta impor $\\sum \\vec\\tau = 0$ em um ponto conveniente.',
        }];
      },
    },
    {
      id: 'fis-corpos-rigidos-e-referenciais-lagrangiana-do-corpo-rigido',
      name: 'Lagrangiana do corpo rígido',
      description: 'Escrever a energia cinética de rotação e obter a lagrangiana em termos dos ângulos de Euler.',
      order: 311,
      prerequisites: ['fis-corpos-rigidos-e-referenciais-estatica-do-corpo-rigido'],
      concepts: [
        ['Lagrangiana de corpo rígido', 'expressão da energia cinética em termos de velocidades angulares e ângulos de Euler', 'energia potencial escrita apenas em função dos momentos'],
        ['Energia cinética de rotação', '$T = \\frac{1}{2}\\sum I_i \\omega_i^2$ nos eixos principais', 'energia cinética igual à metade do momento angular escalar'],
        ['Momento angular no corpo', '$L_i = I_i \\omega_i$ nos eixos principais', 'momento angular paralelo à velocidade angular em todo corpo'],
      ],
      formulas: ['$T = \\frac{1}{2}(I_1\\omega_1^2 + I_2\\omega_2^2 + I_3\\omega_3^2)$'],
      apps: ({ randint }) => {
        const i = 2 * randint(1, 4);
        const w = randint(1, 5);
        return [{
          type: 'numeric',
          statement: `Um corpo gira em torno de um eixo principal com $I = ${i}$ kg m² e $\\omega = ${w}$ rad/s. Calcule a energia cinética de rotação em joules.`,
          value: (i * w * w) / 2,
          explanation: `$T = \\frac{1}{2} I \\omega^2 = \\frac{1}{2} \\cdot ${i} \\cdot ${w}^2 = ${(i * w * w) / 2}$ J.`,
        }, {
          type: 'numeric',
          statement: `Ainda com $I = ${i}$ kg m² e $\\omega = ${w}$ rad/s, calcule o módulo do momento angular $L = I\\omega$ em kg m²/s.`,
          value: i * w,
          explanation: `$L = I\\omega = ${i} \\cdot ${w} = ${i * w}$ kg m²/s.`,
        }, {
          type: 'mc',
          statement: 'Para rotação em torno de um eixo principal de inércia, o momento angular $\\vec L$ e a velocidade angular $\\vec\\omega$ são:',
          correct: 'paralelos',
          wrong: ['sempre perpendiculares', 'sempre antiparalelos', 'paralelos apenas em esferas'],
          explanation: 'Em eixos principais, $L_i = I_i \\omega_i$ componente a componente, logo $\\vec L = I \\vec\\omega$.',
        }];
      },
    },
    {
      id: 'fis-corpos-rigidos-e-referenciais-aplicacoes-giroscopicas',
      name: 'Aplicações giroscópicas',
      description: 'Interpretar giroscópios em estabilização, girobússola e navegação inercial.',
      order: 312,
      prerequisites: ['fis-corpos-rigidos-e-referenciais-lagrangiana-do-corpo-rigido'],
      concepts: [
        ['Estabilização giroscópica', 'tendência do eixo do giroscópio a manter sua direção', 'aumento do peso aparente do giroscópio'],
        ['Girobússola', 'uso da precessão para alinhar o eixo com o norte', 'medidor de velocidade linear do veículo'],
        ['Navegação inercial', 'integração das medidas de giroscópios e acelerômetros para estimar atitude e posição', 'determinação da posição apenas pela rotação da Terra'],
      ],
      apps: () => [{
        type: 'mc',
        statement: 'A estabilização giroscópica de um drone se apoia em qual propriedade?',
        correct: 'a tendência do eixo do rotor a manter sua direção',
        wrong: [
          'o aumento do peso aparente do rotor',
          'a redução da inércia do rotor com a velocidade',
          'a medição do campo magnético terrestre',
        ],
        explanation: 'Com momento angular grande, o eixo resiste a mudanças de direção ($\\dot{\\vec L} = \\vec\\tau$), ajudando a manter a atitude.',
      }, {
        type: 'tf',
        statement: 'Uma girobússola usa a precessão do giroscópio para indicar o norte, sem depender do magnetismo local.',
        answer: true,
        explanation: 'Ela explora a rotação da Terra e um torque de restauração para alinhar o eixo ao meridiano, diferente da bússola magnética.',
      }],
    },
    {
      id: 'fis-corpos-rigidos-e-referenciais-atitude-e-estabilidade-de-satelites',
      name: 'Atitude e estabilidade de satélites',
      description: 'Analisar rotações estáveis de corpos com três momentos de inércia distintos.',
      order: 313,
      prerequisites: ['fis-corpos-rigidos-e-referenciais-aplicacoes-giroscopicas'],
      concepts: [
        ['Estabilidade de atitude', 'condição em que pequenas perturbações da orientação permanecem limitadas', 'garantia de que o satélite aponta sempre para a Terra'],
        ['Rotação em torno do eixo de maior inércia', 'rotação estável em torno do eixo principal de maior momento de inércia', 'rotação estável em torno de qualquer eixo principal'],
        ['Precessão do eixo de spin', 'giro do eixo de rotação em torno do momento angular total', 'mudança da massa do satélite por evaporação'],
      ],
      formulas: ['$I_1 \\dot{\\omega}_1 = (I_2 - I_3)\\,\\omega_2 \\omega_3$'],
      apps: ({ randint }) => {
        const i1 = randint(1, 4);
        const i2 = 2 * randint(1, 4);
        const i3 = 2 * i2;
        return [{
          type: 'numeric',
          statement: `Um satélite tem $I_1 = ${i1}$ kg m², $I_2 = ${i2}$ kg m² e $I_3 = ${i3}$ kg m², girando com $\\omega_2 = ${i1}$ rad/s e $\\omega_3 = 1$ rad/s. Calcule o módulo de $|\\dot{\\omega}_1| = |(I_2 - I_3)\\omega_2\\omega_3|/I_1$ em rad/s².`,
          value: i2,
          explanation: `$|\\dot{\\omega}_1| = \\frac{|(${i2} - ${i3}) \\cdot ${i1} \\cdot 1|}{${i1}} = \\frac{${i2} \\cdot ${i1}}{${i1}} = ${i2}$ rad/s².`,
        }, {
          type: 'mc',
          statement: 'A rotação livre de um corpo rígido é estável em torno:',
          correct: 'dos eixos de maior e de menor momento de inércia',
          wrong: [
            'apenas do eixo intermediário',
            'de qualquer eixo, com o mesmo tempo de estabilidade',
            'apenas do eixo de menor inércia',
          ],
          explanation: 'O eixo intermediário é instável (efeito Dzhanibekov); os extremos são estáveis.',
        }, {
          type: 'tf',
          statement: 'Pequenas perturbações em torno do eixo de inércia intermediário crescem, podendo inverter a atitude do corpo.',
          answer: true,
          explanation: 'É o efeito Dzhanibekov: a rotação em torno do eixo intermediário é instável a perturbações.',
        }];
      },
    },
  ],
};
