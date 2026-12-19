export default {
  discipline: 'physics',
  subject: 'mecanica-dos-fluidos',
  orderIndex: 25,
  title: 'Mecânica dos fluidos',
  description: 'Trilha universitária de mecânica dos fluidos: propriedades, cinemática euleriana, continuidade, Euler, Bernoulli, Navier–Stokes, regimes laminar e turbulento, Reynolds, escoamento potencial, vorticidade, camada limite, perda de carga, capilaridade, escoamento compressível e medidores.',
  context: 'Este tema trata fluidos como meios contínuos, passando da estática e da cinemática à dinâmica de Euler e Navier–Stokes e às aplicações em dutos, aerodinâmica e instrumentação.',
  resources: [
    { title: 'Wikipédia — Mecânica dos fluidos', url: 'https://pt.wikipedia.org/wiki/Mec%C3%A2nica_dos_fluidos', kind: 'article' },
  ],
  skills: [
    {
      id: 'fis-mecanica-dos-fluidos-propriedades-dos-fluidos',
      name: 'Propriedades dos fluidos',
      description: 'Caracterizar massa específica, pressão, viscosidade e comportamento newtoniano.',
      order: 201,
      prerequisites: [],
      concepts: [
        ['Fluido newtoniano', 'substância cuja tensão de cisalhamento é proporcional à taxa de deformação', 'fluido cuja viscosidade cresce sempre com a velocidade até se tornar infinita'],
        ['Massa específica', 'massa por unidade de volume', 'peso por unidade de volume'],
        ['Pressão', 'força normal por unidade de área exercida pelo fluido', 'energia por unidade de massa do fluido'],
        ['Viscosidade dinâmica', 'resistência interna ao escoamento medida pela razão entre tensão e taxa de deformação', 'grandeza com dimensão de pressão por metro cúbico'],
      ],
      formulas: ['$\\rho = \\frac{m}{V}$', '$p = \\frac{F}{A}$'],
      apps: ({ randint }) => {
        const v = randint(1, 5);
        const rho = randint(1, 10);
        return [{
          type: 'numeric',
          statement: `Uma amostra de fluido ocupa $V = ${v}$ m³ e tem massa específica $\\rho = ${rho}$ kg/m³. Calcule a massa em kg.`,
          value: rho * v,
          explanation: `$m = \\rho V = ${rho} \\cdot ${v} = ${rho * v}$ kg.`,
        }, {
          type: 'numeric',
          statement: `Para a mesma massa específica $\\rho = ${rho}$ kg/m³, calcule o peso específico $\\gamma = \\rho g$ em N/m³ (use $g = 10$ m/s²).`,
          value: rho * 10,
          explanation: `$\\gamma = \\rho g = ${rho} \\cdot 10 = ${rho * 10}$ N/m³.`,
        }, {
          type: 'mc',
          statement: 'A viscosidade cinemática $\\nu$ de um fluido é:',
          correct: 'a razão entre a viscosidade dinâmica e a massa específica',
          wrong: [
            'o produto entre a massa específica e a viscosidade dinâmica',
            'a tensão de cisalhamento dividida pela velocidade',
            'a vazão em massa por unidade de área',
          ],
          explanation: '$\\nu = \\mu/\\rho$; como é uma razão de difusividade de momento, tem dimensão de área por tempo (m²/s).',
        }];
      },
    },
    {
      id: 'fis-mecanica-dos-fluidos-cinematica-fluidica',
      name: 'Cinemática dos fluidos',
      description: 'Distinguir descrições euleriana e lagrangiana e interpretar linhas de corrente e derivada material.',
      order: 202,
      prerequisites: ['fis-mecanica-dos-fluidos-propriedades-dos-fluidos'],
      concepts: [
        ['Descrição euleriana', 'campo de velocidades fixo no espaço descreve o escoamento', 'acompanhar cada partícula material ao longo do tempo'],
        ['Linha de corrente', 'curva tangente em cada ponto ao vetor velocidade instantâneo', 'trajetória de uma partícula ao longo do tempo'],
        ['Linha de trajetória', 'caminho percorrido por uma partícula individual do fluido', 'curva tangente ao campo de velocidade em um instante'],
        ['Derivada material', 'taxa de variação acompanhando o fluido, soma da derivada local e do termo convectivo', 'derivada parcial no tempo em ponto fixo do espaço'],
      ],
      formulas: ['$\\frac{D}{Dt} = \\frac{\\partial}{\\partial t} + (\\vec{v} \\cdot \\nabla)$'],
      apps: ({ randint }) => {
        const k = randint(1, 4);
        const x = randint(1, 5);
        return [{
          type: 'numeric',
          statement: `Em regime permanente, o campo de velocidade é $v = ${k} x$ m/s. Calcule a aceleração convectiva $v\\frac{dv}{dx}$ em m/s² na posição $x = ${x}$ m.`,
          value: k * k * x,
          explanation: `$v\\frac{dv}{dx} = (${k}x) \\cdot ${k} = ${k}^2 x = ${k * k} \\cdot ${x} = ${k * k * x}$ m/s².`,
        }, {
          type: 'numeric',
          statement: `Se o campo depende do tempo, $v = ${k} x t$ m/s ($x$ em m, $t$ em s), calcule a derivada material $\\frac{Dv}{Dt} = \\frac{\\partial v}{\\partial t} + v\\frac{\\partial v}{\\partial x}$ em $x = ${x}$ m e $t = 1$ s, em m/s².`,
          value: k * x + k * k * x * x,
          explanation: `$\\frac{\\partial v}{\\partial t} = ${k}x = ${k * x}$ e $v\\frac{\\partial v}{\\partial x} = (${k}x) \\cdot ${k} = ${k * k * x}$; somando, $${k * x} + ${k * k * x} = ${k * x + k * k * x * x}$ m/s².`,
        }, {
          type: 'mc',
          statement: 'A derivada material difere da derivada parcial no tempo porque:',
          correct: 'acompanha uma partícula do fluido, somando o termo convectivo',
          wrong: [
            'despreza a dependência temporal do campo',
            'vale apenas em regime permanente',
            'é independente do campo de velocidade',
          ],
          explanation: '$\\frac{D}{Dt} = \\frac{\\partial}{\\partial t} + (\\vec{v}\\cdot\\nabla)$: a derivada material mede a variação vista por quem se move com o fluido.',
        }];
      },
    },
    {
      id: 'fis-mecanica-dos-fluidos-equacao-da-continuidade',
      name: 'Equação da continuidade',
      description: 'Aplicar a conservação de massa a escoamentos compressíveis e incompressíveis.',
      order: 301,
      prerequisites: ['fis-mecanica-dos-fluidos-cinematica-fluidica'],
      concepts: [
        ['Equação da continuidade', 'a taxa de variação da massa em um volume é o negativo do fluxo líquido de massa', 'a massa pode ser criada em regime estacionário'],
        ['Fluxo de massa', 'produto da massa específica pela velocidade e pela área', 'produto da pressão pela área'],
        ['Regime incompressível', 'densidade constante faz a vazão volumétrica se conservar', 'densidade que varia com a pressão em todo escoamento de líquidos'],
      ],
      formulas: ['$\\frac{\\partial \\rho}{\\partial t} + \\nabla \\cdot (\\rho \\vec{v}) = 0$', '$A_1 v_1 = A_2 v_2$'],
      apps: ({ randint }) => {
        const a1 = randint(1, 5);
        const a2 = randint(1, 5);
        const x = randint(1, 4);
        const v1 = a2 * x;
        return [{
          type: 'numeric',
          statement: `Um líquido incompressível escoa por um tubo com área $A_1 = ${a1}$ cm² e velocidade $v_1 = ${v1}$ m/s. Na saída a área é $A_2 = ${a2}$ cm². Calcule $v_2$ em m/s.`,
          value: a1 * x,
          explanation: `$A_1 v_1 = A_2 v_2$, logo $v_2 = \\frac{${a1} \\cdot ${v1}}{${a2}} = ${a1 * x}$ m/s.`,
        }, {
          type: 'mc',
          statement: 'Em regime permanente e incompressível, quando a área da seção de um tubo diminui, a velocidade do fluido:',
          correct: 'aumenta, pois a vazão volumétrica se conserva',
          wrong: [
            'diminui na mesma proporção',
            'permanece igual',
            'pode aumentar ou diminuir conforme a pressão',
          ],
          explanation: '$A v = const$: área menor exige velocidade maior para a mesma vazão.',
        }, {
          type: 'tf',
          statement: 'Em regime permanente e incompressível, a vazão volumétrica é a mesma em qualquer seção do tubo.',
          answer: true,
          explanation: 'A equação da continuidade $A_1 v_1 = A_2 v_2$ expressa a conservação de massa com $\\rho$ constante.',
        }];
      },
    },
    {
      id: 'fis-mecanica-dos-fluidos-equacao-de-euler',
      name: 'Equação de Euler',
      description: 'Aplicar a segunda lei a fluidos ideais com gradiente de pressão e gravidade.',
      order: 302,
      prerequisites: ['fis-mecanica-dos-fluidos-equacao-da-continuidade'],
      concepts: [
        ['Equação de Euler', 'forma da segunda lei para fluido ideal sem viscosidade', 'equação que vale apenas para fluidos em repouso'],
        ['Gradiente de pressão', 'força por unidade de volume que acelera o fluido das regiões de maior para as de menor pressão', 'força que empurra o fluido para as regiões de maior pressão'],
        ['Força gravitacional em fluidos', 'termo $\\rho \\vec{g}$ que representa o peso por unidade de volume', 'termo que representa a viscosidade do fluido'],
      ],
      formulas: ['$\\rho\\left(\\frac{\\partial \\vec{v}}{\\partial t} + (\\vec{v}\\cdot\\nabla)\\vec{v}\\right) = -\\nabla p + \\rho \\vec{g}$'],
      apps: ({ randint }) => {
        const h = randint(1, 10);
        const rho = randint(1, 3) * 100;
        return [{
          type: 'numeric',
          statement: `Em um líquido em repouso de massa específica $\\rho = ${rho}$ kg/m³, calcule a pressão hidrostática em Pa a $h = ${h}$ m de profundidade (use $g = 10$ m/s²).`,
          value: rho * 10 * h,
          explanation: `$p = \\rho g h = ${rho} \\cdot 10 \\cdot ${h} = ${rho * 10 * h}$ Pa.`,
        }, {
          type: 'numeric',
          statement: `Para o mesmo líquido ($\\rho = ${rho}$ kg/m³), calcule o módulo do gradiente vertical de pressão $|dp/dz| = \\rho g$ em Pa/m (use $g = 10$ m/s²).`,
          value: rho * 10,
          explanation: `$|dp/dz| = \\rho g = ${rho} \\cdot 10 = ${rho * 10}$ Pa/m.`,
        }, {
          type: 'mc',
          statement: 'A equação de Euler do movimento de fluidos supõe:',
          correct: 'fluido ideal, sem viscosidade',
          wrong: [
            'fluido com atrito interno dominante',
            'apenas fluidos em repouso',
            'apenas escoamentos compressíveis',
          ],
          explanation: 'Euler despreza a difusão viscosa de momento; os termos de viscosidade aparecem em Navier–Stokes.',
        }];
      },
    },
    {
      id: 'fis-mecanica-dos-fluidos-equacao-de-bernoulli',
      name: 'Equação de Bernoulli',
      description: 'Usar conservação de energia em linhas de corrente de fluidos ideais.',
      order: 303,
      prerequisites: ['fis-mecanica-dos-fluidos-equacao-de-euler'],
      concepts: [
        ['Equação de Bernoulli', 'ao longo de uma linha de corrente de fluido ideal em regime permanente a soma de pressão, energia cinética específica e potencial gravitacional é constante', 'a velocidade do fluido é sempre maior onde a pressão é maior'],
        ['Carga hidráulica', 'energia mecânica do fluido por unidade de peso expressa como altura', 'peso total do fluido contido no reservatório'],
        ['Efeito Venturi', 'redução de pressão em regiões onde a velocidade do fluido aumenta', 'aumento de pressão em regiões onde a velocidade aumenta'],
      ],
      formulas: ['$p + \\frac{1}{2}\\rho v^2 + \\rho g h = const$'],
      apps: ({ randint }) => {
        const s = randint(1, 4);
        const h = 5 * s * s;
        return [{
          type: 'numeric',
          statement: `Água escoa por um orifício a $h = ${h}$ m abaixo da superfície livre de um reservatório. Com $g = 10$ m/s², calcule a velocidade de saída em m/s (Torricelli).`,
          value: 10 * s,
          explanation: `$v = \\sqrt{2gh} = \\sqrt{2 \\cdot 10 \\cdot ${h}} = ${10 * s}$ m/s.`,
        }, {
          type: 'numeric',
          statement: `Para essa mesma velocidade de saída ($v = ${10 * s}$ m/s) em água de massa específica $1000$ kg/m³, calcule a pressão dinâmica $\\frac{1}{2}\\rho v^2$ em Pa.`,
          value: 500 * (10 * s) * (10 * s),
          explanation: `$\\frac{1}{2}\\rho v^2 = \\frac{1}{2} \\cdot 1000 \\cdot ${10 * s}^2 = ${500 * (10 * s) * (10 * s)}$ Pa.`,
        }, {
          type: 'mc',
          statement: 'Em um estreitamento horizontal de um tubo (efeito Venturi), a pressão no fluido:',
          correct: 'diminui onde a velocidade aumenta',
          wrong: [
            'aumenta onde a velocidade aumenta',
            'permanece constante ao longo da linha de corrente',
            'depende apenas da altura do tubo',
          ],
          explanation: 'Na linha de corrente, $p + \\frac{1}{2}\\rho v^2 = const$: velocidade maior implica pressão menor.',
        }];
      },
    },
    {
      id: 'fis-mecanica-dos-fluidos-equacao-de-navier-stokes',
      name: 'Equação de Navier–Stokes',
      description: 'Interpretar os termos viscosos, convectivos e de pressão na equação de Navier–Stokes.',
      order: 304,
      prerequisites: ['fis-mecanica-dos-fluidos-equacao-de-bernoulli'],
      concepts: [
        ['Equação de Navier–Stokes', 'equação do movimento de fluidos viscosos com termo difusivo de velocidade', 'equação válida apenas para fluidos ideais sem atrito'],
        ['Viscosidade cinemática', 'razão entre viscosidade dinâmica e massa específica', 'produto da massa específica pela viscosidade dinâmica'],
        ['Condição de não deslizamento', 'a velocidade do fluido na parede é igual à velocidade da parede', 'a velocidade do fluido é máxima na parede'],
      ],
      formulas: ['$\\rho\\left(\\frac{\\partial \\vec{v}}{\\partial t} + (\\vec{v}\\cdot\\nabla)\\vec{v}\\right) = -\\nabla p + \\mu \\nabla^2 \\vec{v} + \\rho \\vec{g}$'],
      apps: ({ randint }) => {
        const nu = randint(1, 4);
        const rho = randint(2, 5) * 100;
        const mu = rho * nu;
        return [{
          type: 'numeric',
          statement: `Um fluido tem viscosidade dinâmica $\\mu = ${mu}$ Pa s e massa específica $\\rho = ${rho}$ kg/m³. Calcule a viscosidade cinemática $\\nu$ em m²/s.`,
          value: nu,
          explanation: `$\\nu = \\frac{\\mu}{\\rho} = \\frac{${mu}}{${rho}} = ${nu}$ m²/s.`,
        }, {
          type: 'numeric',
          statement: `Para o mesmo fluido ($\\mu = ${mu}$ Pa s) escoando com gradiente de velocidade $du/dy = 1$ s⁻¹ junto à parede, calcule a tensão de cisalhamento $\\tau = \\mu\\, du/dy$ em Pa.`,
          value: mu,
          explanation: `$\\tau = \\mu \\frac{du}{dy} = ${mu} \\cdot 1 = ${mu}$ Pa.`,
        }, {
          type: 'mc',
          statement: 'A condição de não deslizamento na interface fluido–parede estabelece que:',
          correct: 'a velocidade do fluido na parede é igual à da parede',
          wrong: [
            'a velocidade do fluido é máxima na parede',
            'a velocidade do fluido é perpendicular à parede',
            'a velocidade do fluido é sempre nula, mesmo com parede móvel',
          ],
          explanation: 'Efeitos de aderência viscosa igualam as velocidades na interface; a parede arrasta o fluido vizinho.',
        }];
      },
    },
    {
      id: 'fis-mecanica-dos-fluidos-regime-laminar-e-turbulento',
      name: 'Regime laminar e turbulento',
      description: 'Diferenciar escoamentos laminares e turbulentos e reconhecer a transição.',
      order: 305,
      prerequisites: ['fis-mecanica-dos-fluidos-equacao-de-navier-stokes'],
      concepts: [
        ['Escoamento laminar', 'movimento ordenado em camadas paralelas sem mistura macroscópica', 'movimento caótico com vórtices que se misturam'],
        ['Escoamento turbulento', 'movimento caótico e tridimensional com mistura e flutuações de velocidade', 'movimento perfeitamente ordenado em camadas'],
        ['Transição de regime', 'mudança de laminar para turbulento quando o número de Reynolds cresce', 'mudança que ocorre apenas quando a temperatura muda'],
      ],
      apps: () => [{
        type: 'mc',
        statement: 'Em dutos, o escoamento laminar ocorre tipicamente para números de Reynolds:',
        correct: 'baixos, tipicamente abaixo de cerca de 2300',
        wrong: [
          'altos, acima de 10000',
          'exatamente iguais a 1',
          'irrelevantes, pois não há transição',
        ],
        explanation: 'Abaixo do Reynolds crítico a viscosidade estabiliza o escoamento em camadas; acima dele aparecem flutuações e turbulência.',
      }, {
        type: 'tf',
        statement: 'A turbulência se caracteriza por flutuações caóticas de velocidade e mistura entre as camadas do fluido.',
        answer: true,
        explanation: 'Vórtices tridimensionais e flutuações de velocidade distinguem o regime turbulento do laminar ordenado.',
      }],
    },
    {
      id: 'fis-mecanica-dos-fluidos-numero-de-reynolds',
      name: 'Número de Reynolds',
      description: 'Calcular e interpretar o número de Reynolds em dutos e escoamentos externos.',
      order: 306,
      prerequisites: ['fis-mecanica-dos-fluidos-regime-laminar-e-turbulento'],
      concepts: [
        ['Número de Reynolds', 'parâmetro adimensional que compara efeitos inerciais e viscosos', 'parâmetro com dimensão de velocidade que mede turbulência diretamente'],
        ['Interpretação do Reynolds', 'valores baixos indicam escoamento dominado pela viscosidade', 'valores baixos indicam escoamento turbulento'],
        ['Reynolds crítico', 'valor típico a partir do qual o escoamento em dutos se torna turbulento', 'valor exato igual em qualquer geometria e fluido'],
      ],
      formulas: ['$Re = \\frac{\\rho v D}{\\mu} = \\frac{v D}{\\nu}$'],
      apps: ({ randint, pick }) => {
        const nu = pick([1, 2, 4]);
        const d = nu * randint(1, 5);
        const v = randint(1, 6);
        const re = (v * d) / nu;
        return [{
          type: 'numeric',
          statement: `Um escoamento tem velocidade $v = ${v}$ m/s, diâmetro característico $D = ${d}$ m e viscosidade cinemática $\\nu = ${nu}$ m²/s. Calcule o número de Reynolds.`,
          value: re,
          explanation: `$Re = \\frac{v D}{\\nu} = \\frac{${v} \\cdot ${d}}{${nu}} = ${re}$.`,
        }, {
          type: 'numeric',
          statement: `Se o diâmetro característico fosse o dobro ($D = ${2 * d}$ m), mantendo $v = ${v}$ m/s e $\\nu = ${nu}$ m²/s, qual seria o novo número de Reynolds?`,
          value: 2 * re,
          explanation: `$Re' = \\frac{v \\cdot ${2 * d}}{\\nu} = 2 \\cdot \\frac{${v} \\cdot ${d}}{${nu}} = ${2 * re}$.`,
        }, {
          type: 'mc',
          statement: 'O número de Reynolds mede a razão entre:',
          correct: 'forças inerciais e forças viscosas',
          wrong: [
            'forças de pressão e gravitacionais',
            'velocidade e pressão',
            'energia e entropia',
          ],
          explanation: '$Re = \\rho v D/\\mu$ compara o termo convectivo (inércia) ao termo viscoso de Navier–Stokes.',
        }];
      },
    },
    {
      id: 'fis-mecanica-dos-fluidos-escoamento-potencial',
      name: 'Escoamento potencial',
      description: 'Descrever escoamentos irrotacionais e incompressíveis com potencial e função de corrente.',
      order: 307,
      prerequisites: ['fis-mecanica-dos-fluidos-numero-de-reynolds'],
      concepts: [
        ['Escoamento potencial', 'escoamento irrotacional com potencial de velocidade', 'escoamento em que a vorticidade é máxima'],
        ['Função de corrente', 'função cujas derivadas dão as componentes do escoamento e cujas linhas são linhas de corrente', 'potencial escalar cujo gradiente é a vorticidade'],
        ['Condição de Laplace', 'incompressibilidade e irrotacionalidade fazem o potencial obedecer à equação de Laplace', 'o potencial satisfaz a equação de onda em todo escoamento'],
      ],
      formulas: ['$\\vec{v} = \\nabla \\phi$', '$\\nabla^2 \\phi = 0$'],
      apps: ({ randint }) => {
        const x = randint(1, 5);
        return [{
          type: 'numeric',
          statement: `Um escoamento potencial tem $\\phi = x^2 - y^2$. Calcule a componente $v_x$ em m/s no ponto de coordenada $x = ${x}$ m.`,
          value: 2 * x,
          explanation: `$v_x = \\frac{\\partial \\phi}{\\partial x} = 2x = ${2 * x}$ m/s.`,
        }, {
          type: 'numeric',
          statement: `Ainda com $\\phi = x^2 - y^2$, calcule $v_x$ em m/s no ponto $x = ${2 * x}$ m.`,
          value: 4 * x,
          explanation: `$v_x = 2x = 2 \\cdot ${2 * x} = ${4 * x}$ m/s.`,
        }, {
          type: 'mc',
          statement: 'Em um escoamento potencial, a vorticidade é:',
          correct: 'nula, pois o campo é irrotacional',
          wrong: [
            'máxima no centro do escoamento',
            'igual à divergência da velocidade',
            'proporcional à velocidade',
          ],
          explanation: '$\\vec v = \\nabla\\phi$ implica $\\nabla \\times \\vec v = \\nabla \\times \\nabla\\phi = 0$.',
        }];
      },
    },
    {
      id: 'fis-mecanica-dos-fluidos-vorticidade-e-circulacao',
      name: 'Vorticidade e circulação',
      description: 'Calcular vorticidade e circulação e aplicar os teoremas de Stokes e Kelvin.',
      order: 308,
      prerequisites: ['fis-mecanica-dos-fluidos-escoamento-potencial'],
      concepts: [
        ['Vorticidade', 'rotacional do campo de velocidade', 'divergência do campo de velocidade'],
        ['Circulação', 'integral de linha da velocidade ao longo de um contorno fechado', 'fluxo de massa através de uma superfície fechada'],
        ['Teorema de Stokes', 'circulação igual ao fluxo da vorticidade através da superfície delimitada', 'circulação igual ao fluxo de massa'],
        ['Teorema de Kelvin', 'a circulação ao longo de um contorno material se conserva em fluido ideal barotrópico', 'a circulação cresce sempre que o fluido se move'],
      ],
      formulas: ['$\\vec{\\zeta} = \\nabla \\times \\vec{v}$', '$\\Gamma = \\oint \\vec{v}\\cdot d\\vec{l} = \\int (\\nabla \\times \\vec{v})\\cdot d\\vec{S}$'],
      apps: ({ randint }) => {
        const w = randint(1, 5);
        return [{
          type: 'numeric',
          statement: `Um fluido gira como corpo rígido com velocidade angular $\\omega = ${w}$ rad/s. Calcule o módulo da vorticidade em rad/s.`,
          value: 2 * w,
          explanation: `Para $\\vec{v} = \\vec{\\omega} \\times \\vec{r}$ a vorticidade vale $2\\vec{\\omega}$, logo $|\\zeta| = 2 \\cdot ${w} = ${2 * w}$ rad/s.`,
        }, {
          type: 'numeric',
          statement: `Para o mesmo fluido ($\\omega = ${w}$ rad/s), calcule a circulação $\\Gamma$ ao longo de um contorno quadrado de área $A = ${w * w}$ m² contido no escoamento, em m²/s.`,
          value: 2 * w * w * w,
          explanation: `$\\Gamma = \\int \\vec\\zeta \\cdot d\\vec S = |\\zeta| A = ${2 * w} \\cdot ${w * w} = ${2 * w * w * w}$ m²/s.`,
        }, {
          type: 'mc',
          statement: 'Pelo teorema de Kelvin, em fluido ideal barotrópico a circulação ao longo de um contorno material:',
          correct: 'se conserva ao longo do tempo',
          wrong: [
            'cresce sempre com o tempo',
            'só se conserva na presença de atrito',
            'é sempre nula',
          ],
          explanation: 'Sem difusão viscosa nem gradientes de densidade cruzados com pressão, $d\\Gamma/dt = 0$.',
        }];
      },
    },
    {
      id: 'fis-mecanica-dos-fluidos-camada-limite',
      name: 'Camada limite',
      description: 'Descrever a formação, espessura e separação da camada limite junto a superfícies.',
      order: 309,
      prerequisites: ['fis-mecanica-dos-fluidos-vorticidade-e-circulacao'],
      concepts: [
        ['Camada limite', 'região junto à parede onde os efeitos viscosos são relevantes', 'região central do escoamento onde a velocidade é máxima'],
        ['Espessura de camada limite', 'distância da parede em que a velocidade atinge cerca de 99 por cento da velocidade externa', 'distância em que a viscosidade se anula'],
        ['Separação da camada limite', 'descolamento da camada quando o gradiente adverso de pressão supera os efeitos inerciais', 'aumento da velocidade junto à parede por efeito viscoso'],
      ],
      formulas: ['$Re_x = \\frac{\\rho U x}{\\mu}$'],
      apps: ({ randint }) => {
        const u = 2;
        const nu = 1;
        const x = randint(1, 5);
        return [{
          type: 'numeric',
          statement: `Uma placa plana está imersa em escoamento com velocidade externa $U = ${u}$ m/s e viscosidade cinemática $\\nu = ${nu}$ m²/s. Calcule o Reynolds local $Re_x = Ux/\\nu$ em $x = ${x}$ m.`,
          value: (u * x) / nu,
          explanation: `$Re_x = \\frac{U x}{\\nu} = \\frac{${u} \\cdot ${x}}{${nu}} = ${(u * x) / nu}$.`,
        }, {
          type: 'mc',
          statement: 'A separação da camada limite ocorre quando:',
          correct: 'o gradiente adverso de pressão vence os efeitos inerciais junto à parede',
          wrong: [
            'a viscosidade se anula no fluido',
            'a velocidade externa é constante',
            'o número de Reynolds tende a zero',
          ],
          explanation: 'Com $dp/dx > 0$, o fluido próximo à parede desacelera até reverter, descolando da superfície e formando esteira.',
        }, {
          type: 'tf',
          statement: 'Dentro da camada limite o efeito viscoso é relevante e a velocidade vai de zero na parede ao valor externo.',
          answer: true,
          explanation: 'É a definição da camada limite: transição da condição de não deslizamento até $U$ em uma espessura $\\delta$.',
        }];
      },
    },
    {
      id: 'fis-mecanica-dos-fluidos-perda-de-carga',
      name: 'Perda de carga',
      description: 'Calcular a perda de carga por atrito em dutos com Darcy–Weisbach.',
      order: 310,
      prerequisites: ['fis-mecanica-dos-fluidos-camada-limite'],
      concepts: [
        ['Perda de carga', 'queda de pressão ao longo de um duto devida a atrito e acessórios', 'ganho de pressão produzido pelo atrito'],
        ['Fator de atrito', 'coeficiente adimensional que depende do Reynolds e da rugosidade relativa', 'viscosidade dinâmica do fluido'],
        ['Equação de Darcy–Weisbach', 'perda de carga proporcional ao quadrado da velocidade e ao comprimento', 'perda de carga proporcional à pressão atmosférica'],
      ],
      formulas: ['$h_f = f \\frac{L}{D} \\frac{v^2}{2g}$'],
      apps: ({ randint, decimal }) => {
        const n = randint(1, 5);
        const ratio = 100 * n;
        const v = randint(1, 4);
        const hf = (0.02 * ratio * v * v) / 20;
        return [{
          type: 'numeric',
          statement: `Em um duto com $L/D = ${ratio}$, fator de atrito $f = 0{,}02$ e velocidade $v = ${v}$ m/s, calcule a perda de carga $h_f$ em metros (use $g = 10$ m/s²).`,
          value: decimal(hf),
          explanation: `$h_f = f \\frac{L}{D} \\frac{v^2}{2g} = 0{,}02 \\cdot ${ratio} \\cdot \\frac{${v * v}}{20} = ${decimal(hf)}$ m.`,
        }, {
          type: 'numeric',
          statement: `Para o mesmo duto, se o fator de atrito dobrasse ($f = 0{,}04$), mantendo $L/D = ${ratio}$ e $v = ${v}$ m/s, qual seria a perda de carga em metros?`,
          value: decimal(2 * hf),
          explanation: `$h_f$ é proporcional a $f$: $2 \\cdot ${decimal(hf)} = ${decimal(2 * hf)}$ m.`,
        }, {
          type: 'mc',
          statement: 'Na equação de Darcy–Weisbach, a perda de carga $h_f$ é proporcional a:',
          correct: '$(L/D)$ e ao quadrado da velocidade',
          wrong: [
            'à pressão atmosférica local',
            'à raiz quadrada da velocidade',
            'apenas à viscosidade do fluido',
          ],
          explanation: '$h_f = f \\frac{L}{D}\\frac{v^2}{2g}$: proporcional ao comprimento relativo e a $v^2$ (para $f$ constante).',
        }];
      },
    },
    {
      id: 'fis-mecanica-dos-fluidos-tensao-superficial-e-capilaridade',
      name: 'Tensão superficial e capilaridade',
      description: 'Relacionar tensão superficial, pressão em interfaces curvas e ascensão capilar.',
      order: 311,
      prerequisites: ['fis-mecanica-dos-fluidos-perda-de-carga'],
      concepts: [
        ['Tensão superficial', 'energia por unidade de área ou força por unidade de comprimento na interface líquido-gás', 'pressão interna do líquido multiplicada pela área'],
        ['Capilaridade', 'ascensão ou depressão de líquido em tubos estreitos por efeito da tensão superficial', 'aumento da viscosidade em tubos muito finos'],
        ['Lei de Laplace para bolhas', 'a diferença de pressão através da interface é proporcional à tensão superficial e inversa ao raio', 'a pressão dentro da bolha é menor que fora para bolhas em equilíbrio'],
      ],
      formulas: ['$\\Delta p = \\frac{2\\gamma}{R}$'],
      apps: ({ randint, pick, decimal }) => {
        const g = randint(2, 8);
        const r = pick([1, 2, 4]);
        const dp = (2 * g) / r;
        return [{
          type: 'numeric',
          statement: `Uma bolha de sabão tem raio $R = ${r}$ m e a tensão superficial do filme vale $\\gamma = ${g}$ N/m. Calcule a diferença de pressão $\\Delta p$ em Pa.`,
          value: decimal(dp),
          explanation: `$\\Delta p = \\frac{2\\gamma}{R} = \\frac{2 \\cdot ${g}}{${r}} = ${decimal(dp)}$ Pa.`,
        }, {
          type: 'numeric',
          statement: `Uma película líquida de tensão superficial $\\gamma = ${g}$ N/m aumenta sua área em $\\Delta A = ${r}$ m². Calcule a energia superficial $W = \\gamma \\Delta A$ em joules.`,
          value: g * r,
          explanation: `$W = \\gamma \\Delta A = ${g} \\cdot ${r} = ${g * r}$ J.`,
        }, {
          type: 'mc',
          statement: 'A tensão superficial tem dimensão de:',
          correct: 'força por unidade de comprimento (ou energia por área)',
          wrong: [
            'pressão por unidade de volume',
            'massa por unidade de tempo',
            'aceleração por unidade de comprimento',
          ],
          explanation: 'N/m e J/m² são equivalentes: a tensão é a energia necessária para criar nova área de interface.',
        }];
      },
    },
    {
      id: 'fis-mecanica-dos-fluidos-escoamento-compressivel',
      name: 'Escoamento compressível',
      description: 'Interpretar número de Mach, regimes subsônico e supersônico e ondas de choque.',
      order: 312,
      prerequisites: ['fis-mecanica-dos-fluidos-tensao-superficial-e-capilaridade'],
      concepts: [
        ['Número de Mach', 'razão entre a velocidade do escoamento e a velocidade do som local', 'razão entre pressão e massa específica do fluido'],
        ['Escoamento subsônico', 'Mach menor que 1, em que perturbações podem se propagar a montante', 'Mach maior que 1, com ondas de choque obrigatórias'],
        ['Onda de choque', 'descontinuidade em que pressão e temperatura aumentam e a velocidade supersônica diminui', 'região onde a velocidade do som se torna infinita'],
      ],
      formulas: ['$M = \\frac{v}{c}$'],
      apps: ({ randint, decimal }) => {
        const v = 170 * randint(1, 6);
        return [{
          type: 'numeric',
          statement: `Um avião voa a $v = ${v}$ m/s. Com velocidade do som $c = 340$ m/s, calcule o número de Mach.`,
          value: decimal(v / 340),
          explanation: `$M = \\frac{v}{c} = \\frac{${v}}{340} = ${decimal(v / 340)}$.`,
        }, {
          type: 'numeric',
          statement: 'Se o avião voasse a Mach 3, com velocidade do som $c = 340$ m/s, qual seria sua velocidade em m/s?',
          value: 1020,
          explanation: `$v = M c = 3 \\cdot 340 = 1020$ m/s.`,
        }, {
          type: 'mc',
          statement: 'Uma onda de choque se forma quando:',
          correct: 'o escoamento é supersônico e há descontinuidade de pressão e temperatura',
          wrong: [
            'o escoamento é subsônico e lento',
            'a velocidade do som se torna infinita',
            'a massa específica do fluido é constante',
          ],
          explanation: 'Perturbações não conseguem se propagar a montante em $M > 1$; elas se acumulam numa descontinuidade (choque).',
        }];
      },
    },
    {
      id: 'fis-mecanica-dos-fluidos-medidores-e-instrumentacao',
      name: 'Medidores de vazão e pressão',
      description: 'Relacionar instrumentos como Pitot, Venturi e rotâmetro às grandezas medidas.',
      order: 313,
      prerequisites: ['fis-mecanica-dos-fluidos-escoamento-compressivel'],
      concepts: [
        ['Tubo de Pitot', 'mede a pressão de estagnação para determinar a velocidade local', 'mede diretamente a vazão em massa sem usar pressão'],
        ['Tubo de Venturi', 'estreitamento que gera diferença de pressão proporcional à vazão', 'dispositivo que mede a viscosidade do fluido'],
        ['Rotâmetro', 'medidor de área variável em que a altura do flutuador indica a vazão', 'manômetro que mede apenas a pressão estática'],
      ],
      formulas: ['$v = \\sqrt{\\frac{2 \\Delta p}{\\rho}}$'],
      apps: ({ randint }) => {
        const s = randint(1, 4);
        const dp = 500 * s * s;
        return [{
          type: 'numeric',
          statement: `Um tubo de Pitot mede $\\Delta p = ${dp}$ Pa em água de massa específica $\\rho = 1000$ kg/m³. Calcule a velocidade do escoamento em m/s.`,
          value: s,
          explanation: `$v = \\sqrt{\\frac{2\\Delta p}{\\rho}} = \\sqrt{\\frac{2 \\cdot ${dp}}{1000}} = ${s}$ m/s.`,
        }, {
          type: 'numeric',
          statement: `Se a pressão diferencial quadruplicasse ($\\Delta p = ${4 * dp}$ Pa), mantendo $\\rho = 1000$ kg/m³, qual seria a nova velocidade em m/s?`,
          value: 2 * s,
          explanation: `$v = \\sqrt{\\frac{2 \\cdot ${4 * dp}}{1000}} = 2\\sqrt{\\frac{2 \\cdot ${dp}}{1000}} = ${2 * s}$ m/s.`,
        }, {
          type: 'mc',
          statement: 'Um tubo de Pitot mede diretamente:',
          correct: 'a pressão de estagnação, da qual se obtém a velocidade',
          wrong: [
            'a vazão em massa sem usar pressão',
            'a viscosidade do fluido',
            'a tensão superficial da interface',
          ],
          explanation: 'A pressão de estagnação $p_0 = p + \\frac{1}{2}\\rho v^2$ permite obter $v = \\sqrt{2(p_0 - p)/\\rho}$.',
        }];
      },
    },
  ],
};
