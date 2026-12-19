export default {
  discipline: 'physics',
  subject: 'relatividade-e-cosmologia',
  orderIndex: 30,
  title: 'Relatividade especial, geral e cosmologia',
  description: 'Trilha universitária de relatividade: postulados de Einstein, cinemática relativística, intervalo e causalidade, quadrivetores, dinâmica, eletromagnetismo covariante, princípio da equivalência, métrica e curvatura, equação de Einstein, Schwarzschild, ondas gravitacionais, FRW, expansão e matéria/energia escura.',
  context: 'Este tema cobre a relatividade especial de forma covariante e introduz a relatividade geral como geometria do espaço-tempo, terminando em cosmologia relativística.',
  resources: [
    { title: 'Wikipédia — Relatividade restrita', url: 'https://pt.wikipedia.org/wiki/Relatividade_restrita', kind: 'article' },
    { title: 'Wikipédia — Relatividade geral', url: 'https://pt.wikipedia.org/wiki/Relatividade_geral', kind: 'article' },
  ],
  skills: [
    {
      id: 'fis-relatividade-e-cosmologia-postulados-e-transformacoes',
      name: 'Postulados e transformações de Lorentz',
      description: 'Aplicar os postulados de Einstein e as transformações de Lorentz.',
      order: 201,
      prerequisites: [],
      concepts: [
        ['Postulado da relatividade', 'as leis físicas são as mesmas em todos os referenciais inerciais', 'as leis da mecânica valem em todos os referenciais, mas as do eletromagnetismo só no éter'],
        ['Postulado da velocidade da luz', 'a velocidade da luz no vácuo é a mesma para todos os observadores inerciais', 'a velocidade da luz depende da velocidade da fonte e do observador'],
        ['Transformações de Lorentz', 'transformações que preservam o intervalo espaço-tempo entre referenciais inerciais', 'transformações de Galileu que somam velocidades linearmente'],
        ['Simultaneidade relativa', 'eventos simultâneos em um referencial podem não ser em outro', 'a simultaneidade é absoluta para eventos separados no espaço'],
      ],
      formulas: ['$x\' = \\gamma(x - vt)$', '$t\' = \\gamma\\left(t - \\frac{vx}{c^2}\\right)$', '$\\gamma = \\frac{1}{\\sqrt{1 - v^2/c^2}}$'],
      apps: ({ pick }) => {
        const [frac, gammaFrac] = pick([['0,6', '5/4'], ['0,8', '5/3']]);
        return [{
          type: 'numeric',
          statement: `Uma partícula se move a $v = ${frac}c$. Calcule o fator de Lorentz $\\gamma$ como fração irredutível.`,
          value: gammaFrac,
          explanation: `$\\gamma = \\frac{1}{\\sqrt{1 - v^2/c^2}} = \\frac{1}{\\sqrt{1 - ${frac}^2}} = ${gammaFrac}$.`,
        }, {
          type: 'mc',
          statement: 'Dois eventos simultâneos em um referencial inercial:',
          correct: 'podem não ser simultâneos em outro referencial',
          wrong: [
            'são sempre simultâneos em qualquer referencial',
            'nunca podem ser simultâneos',
            'só são simultâneos se tiverem a mesma posição',
          ],
          explanation: 'A simultaneidade é relativa para eventos com separação espacial: $t\' = \\gamma(t - vx/c^2)$ mistura tempo e posição.',
        }, {
          type: 'tf',
          statement: 'O fator de Lorentz $\\gamma$ é maior ou igual a 1 para velocidades sublumínicas.',
          answer: true,
          explanation: '$\\gamma = 1/\\sqrt{1 - v^2/c^2} \\ge 1$, com igualdade apenas em repouso.',
        }];
      },
    },
    {
      id: 'fis-relatividade-e-cosmologia-cinematica-relativistica',
      name: 'Cinemática relativística',
      description: 'Calcular dilatação do tempo, contração de comprimentos e composição de velocidades.',
      order: 202,
      prerequisites: ['fis-relatividade-e-cosmologia-postulados-e-transformacoes'],
      concepts: [
        ['Dilatação do tempo', 'o intervalo de tempo medido no referencial de repouso do evento (tempo próprio) é o menor possível', 'o tempo passa mais devagar para quem está em repouso'],
        ['Contração do comprimento', 'o comprimento medido em movimento é menor que o comprimento próprio', 'o comprimento aumenta com a velocidade relativa'],
        ['Tempo próprio', 'tempo medido por um relógio que acompanha a trajetória entre dois eventos', 'tempo coordenado medido por qualquer observador'],
        ['Adição relativística de velocidades', 'velocidades se compõem de forma que o resultado nunca excede $c$', 'velocidades se somam linearmente como na mecânica clássica'],
      ],
      formulas: ['$\\Delta t = \\gamma \\Delta \\tau$', '$L = \\frac{L_0}{\\gamma}$', '$u\' = \\frac{u - v}{1 - uv/c^2}$'],
      apps: ({ randint, pick }) => {
        const g = pick([2, 4, 5]);
        const tau = randint(1, 6);
        return [{
          type: 'numeric',
          statement: `Uma partícula instável tem tempo de vida próprio $\\tau = ${tau}$ $\\mu$s e se move com fator de Lorentz $\\gamma = ${g}$. Calcule o tempo de vida medido no laboratório em $\\mu$s.`,
          value: g * tau,
          explanation: `$\\Delta t = \\gamma \\tau = ${g} \\cdot ${tau} = ${g * tau}$ $\\mu$s.`,
        }, {
          type: 'numeric',
          statement: `Uma haste tem comprimento próprio $L_0 = ${g * tau}$ m e se move com fator de Lorentz $\\gamma = ${g}$. Calcule o comprimento medido no laboratório, $L = L_0/\\gamma$, em metros.`,
          value: tau,
          explanation: `$L = \\frac{L_0}{\\gamma} = \\frac{${g * tau}}{${g}} = ${tau}$ m.`,
        }, {
          type: 'mc',
          statement: 'A composição relativística de velocidades garante que a velocidade resultante:',
          correct: 'nunca excede $c$',
          wrong: [
            'pode exceder $c$ para velocidades altas',
            'é a soma aritmética das velocidades',
            'independe do valor de $c$',
          ],
          explanation: 'O denominador $1 - uv/c^2$ comprime a soma de modo que o resultado fique abaixo de $c$.',
        }];
      },
    },
    {
      id: 'fis-relatividade-e-cosmologia-intervalo-e-causalidade',
      name: 'Intervalo e causalidade',
      description: 'Classificar intervalos espaço-temporais e analisar conexões causais.',
      order: 301,
      prerequisites: ['fis-relatividade-e-cosmologia-cinematica-relativistica'],
      concepts: [
        ['Intervalo espaço-tempo', '$\\Delta s^2 = c^2\\Delta t^2 - \\Delta x^2$ é invariante sob Lorentz', 'distância euclidiana entre os eventos, dependente do referencial'],
        ['Intervalo tipo tempo', 'separação dominada pelo tempo, permitindo conexão causal entre os eventos', 'separação em que a luz não pode ligar os eventos'],
        ['Intervalo tipo espaço', 'separação dominada pelo espaço, sem relação causal possível', 'separação em que um sinal subluminal liga os eventos'],
        ['Cone de luz', 'conjunto de eventos que podem ser conectados por sinais luminosos', 'região do espaço-tempo onde a causalidade não se aplica'],
      ],
      formulas: ['$\\Delta s^2 = c^2 \\Delta t^2 - \\Delta x^2$'],
      apps: ({ randint }) => {
        const dt = randint(2, 6);
        const dx = randint(0, dt - 1);
        return [{
          type: 'numeric',
          statement: `Em unidades com $c = 1$, dois eventos têm separação temporal $\\Delta t = ${dt}$ e espacial $\\Delta x = ${dx}$. Calcule $\\Delta s^2$.`,
          value: dt * dt - dx * dx,
          explanation: `$\\Delta s^2 = \\Delta t^2 - \\Delta x^2 = ${dt}^2 - ${dx}^2 = ${dt * dt - dx * dx}$.`,
        }, {
          type: 'numeric',
          statement: `Ainda com $c = 1$ e $\\Delta t = ${dt}$, se a separação espacial aumentasse em 1 unidade ($\\Delta x = ${dx + 1}$), qual seria o novo $\\Delta s^2$?`,
          value: dt * dt - (dx + 1) * (dx + 1),
          explanation: `$\\Delta s^2 = ${dt}^2 - ${dx + 1}^2 = ${dt * dt - (dx + 1) * (dx + 1)}$.`,
        }, {
          type: 'mc',
          statement: 'Dois eventos com separação tipo espaço:',
          correct: 'não podem ser conectados causalmente',
          wrong: [
            'podem se influenciar com um sinal subluminal',
            'são sempre simultâneos em qualquer referencial',
            'têm $\\Delta s^2 > 0$',
          ],
          explanation: 'Com $\\Delta x > c\\Delta t$, nenhum sinal (mesmo luminoso) vai de um evento ao outro; a ordem temporal pode inverter entre referenciais.',
        }];
      },
    },
    {
      id: 'fis-relatividade-e-cosmologia-quadrivetores-e-covariancia',
      name: 'Quadrivetores e covariância',
      description: 'Manipular quadrivetores, produto de Minkowski e quadrivetor velocidade.',
      order: 302,
      prerequisites: ['fis-relatividade-e-cosmologia-intervalo-e-causalidade'],
      concepts: [
        ['Quadrivetor', 'objeto com quatro componentes que se transforma como o espaço-tempo sob Lorentz', 'par de vetores tridimensionais independentes do referencial'],
        ['Produto escalar de Minkowski', 'produto invariante $a^0 b^0 - \\vec{a}\\cdot\\vec{b}$ com métrica $\\eta$', 'produto que soma as quatro componentes com sinal positivo'],
        ['Tempo próprio como parâmetro', 'parâmetro escalar invariante ao longo da linha de mundo', 'coordenada temporal do referencial do laboratório'],
      ],
      formulas: ['$u^\\mu = \\frac{dx^\\mu}{d\\tau}$', '$a \\cdot b = \\eta_{\\mu\\nu} a^\\mu b^\\nu$'],
      apps: ({ pick, decimal }) => {
        const [e, pc] = pick([[5, 3], [5, 4], [13, 12], [13, 5], [10, 6], [10, 8]]);
        const mc2 = Math.sqrt(e * e - pc * pc);
        return [{
          type: 'numeric',
          statement: `Uma partícula tem energia $E = ${e}$ GeV e módulo do momento $pc = ${pc}$ GeV. Calcule a massa de repouso $mc^2$ em GeV.`,
          value: mc2,
          explanation: `$mc^2 = \\sqrt{E^2 - (pc)^2} = \\sqrt{${e}^2 - ${pc}^2} = ${mc2}$ GeV.`,
        }, {
          type: 'numeric',
          statement: `Para a mesma partícula ($E = ${e}$ GeV, $pc = ${pc}$ GeV), calcule $\\beta = v/c = pc/E$ com três casas decimais.`,
          value: decimal(pc / e),
          explanation: `$\\beta = \\frac{pc}{E} = \\frac{${pc}}{${e}} \\approx ${decimal(pc / e)}$.`,
        }, {
          type: 'mc',
          statement: 'Com a métrica de Minkowski $(+,-,-,-)$, o produto escalar de um quadrivetor tipo tempo consigo mesmo é:',
          correct: 'positivo',
          wrong: ['sempre nulo', 'negativo', 'igual à soma das componentes'],
          explanation: '$a \\cdot a = (a^0)^2 - |\\vec a|^2 > 0$ caracteriza vetores tipo tempo (dentro do cone de luz).',
        }, {
          type: 'tf',
          statement: 'O tempo próprio é invariante sob transformações de Lorentz.',
          answer: true,
          explanation: 'É o intervalo tipo tempo $d\\tau = ds/c$, e $ds^2$ não muda entre referenciais inerciais.',
        }];
      },
    },
    {
      id: 'fis-relatividade-e-cosmologia-dinamica-relativistica',
      name: 'Dinâmica relativística',
      description: 'Usar momento, energia e a relação energia–momento.',
      order: 303,
      prerequisites: ['fis-relatividade-e-cosmologia-quadrivetores-e-covariancia'],
      concepts: [
        ['Momento relativístico', '$\\vec{p} = \\gamma m \\vec{v}$', 'produto $m\\vec{v}$ independente da velocidade'],
        ['Energia relativística', '$E = \\gamma m c^2$ inclui repouso e movimento', 'energia cinética $\\frac{1}{2}mv^2$ exata em qualquer velocidade'],
        ['Energia de repouso', '$E_0 = mc^2$', 'energia nula para partícula em repouso'],
        ['Relação energia–momento', '$E^2 = p^2c^2 + m^2c^4$', '$E = pc$ para qualquer partícula massiva'],
      ],
      formulas: ['$E = \\gamma m c^2$', '$E^2 = p^2 c^2 + m^2 c^4$'],
      apps: ({ pick }) => {
        const [frac, gammaFrac, pFrac] = pick([['0,6', '5/4', '3/4'], ['0,8', '5/3', '4/3']]);
        return [{
          type: 'numeric',
          statement: `Uma partícula se move a $v = ${frac}c$. Calcule $E/(mc^2)$ como fração irredutível.`,
          value: gammaFrac,
          explanation: `$\\frac{E}{mc^2} = \\gamma = \\frac{1}{\\sqrt{1 - ${frac}^2}} = ${gammaFrac}$.`,
        }, {
          type: 'numeric',
          statement: `Para a mesma partícula ($v = ${frac}c$), calcule $p/(mc) = \\gamma \\frac{v}{c}$ como fração irredutível.`,
          value: pFrac,
          explanation: `$\\frac{p}{mc} = \\gamma \\beta = ${gammaFrac} \\cdot ${frac} = ${pFrac}$.`,
        }, {
          type: 'mc',
          statement: 'Para uma partícula massiva, a relação $E = pc$ vale:',
          correct: 'apenas no limite ultra-relativístico, aproximadamente',
          wrong: [
            'para qualquer velocidade',
            'apenas em repouso',
            'nunca, pois $E = mc^2$ sempre'
          ],
          explanation: 'De $E^2 = (pc)^2 + (mc^2)^2$, $E \\approx pc$ só quando $pc \\gg mc^2$.',
        }];
      },
    },
    {
      id: 'fis-relatividade-e-cosmologia-eletromagnetismo-covariante',
      name: 'Eletromagnetismo covariante',
      description: 'Escrever potenciais e campos eletromagnéticos em forma quadrivetorial.',
      order: 304,
      prerequisites: ['fis-relatividade-e-cosmologia-dinamica-relativistica'],
      concepts: [
        ['Quadripotencial', '$A^\\mu = (\\phi/c, \\vec{A})$ reúne os potenciais em um quadrivetor', 'par de campos elétricos independentes do referencial'],
        ['Tensor de campo', '$F^{\\mu\\nu} = \\partial^\\mu A^\\nu - \\partial^\\nu A^\\mu$ contém $\\vec{E}$ e $\\vec{B}$', 'tensor que contém apenas o campo elétrico'],
        ['Transformação de campos', '$\\vec{E}$ e $\\vec{B}$ se misturam sob mudança de referencial', '$\\vec{E}$ e $\\vec{B}$ são invariantes sob transformações de Lorentz'],
      ],
      formulas: ['$A^\\mu = \\left(\\frac{\\phi}{c}, \\vec{A}\\right)$', '$F^{\\mu\\nu} = \\partial^\\mu A^\\nu - \\partial^\\nu A^\\mu$'],
      apps: () => [{
        type: 'numeric',
        statement: 'Com $E_x = 300$ V/m e $c = 3 \\times 10^8$ m/s, calcule $|F^{01}| = E_x/c$ em microtesla ($\\mu$T).',
        value: 1,
        explanation: '$|F^{01}| = \\frac{300}{3 \\times 10^8} = 10^{-6}$ T $= 1$ $\\mu$T.',
      }, {
        type: 'mc',
        statement: 'Sob uma transformação de Lorentz, os campos $\\vec{E}$ e $\\vec{B}$:',
        correct: 'se misturam: um campo elétrico em um referencial pode ter componente magnética em outro',
        wrong: [
          'são invariantes separadamente',
          'são sempre perpendiculares entre si',
          'se anulam mutuamente'
        ],
        explanation: 'Eles são componentes do mesmo tensor $F^{\\mu\\nu}$; o que é elétrico em um referencial pode ser magnético em outro.',
      }, {
        type: 'tf',
        statement: 'O quadripotencial reúne o potencial escalar e o potencial vetor em um único quadrivetor.',
        answer: true,
        explanation: '$A^\\mu = (\\phi/c, \\vec A)$ se transforma como quadrivetor sob Lorentz.',
      }],
    },
    {
      id: 'fis-relatividade-e-cosmologia-principio-equivalencia',
      name: 'Princípio da equivalência',
      description: 'Interpretar a equivalência local entre gravidade e aceleração.',
      order: 305,
      prerequisites: ['fis-relatividade-e-cosmologia-eletromagnetismo-covariante'],
      concepts: [
        ['Princípio da equivalência', 'localmente um referencial acelerado é indistinguível de um campo gravitacional uniforme', 'gravidade é uma força como qualquer outra em todo o espaço-tempo'],
        ['Massa inercial e gravitacional', 'as duas são iguais, o que sustenta a equivalência', 'as duas são diferentes e isso explica a queda dos corpos'],
        ['Experimento mental do elevador', 'elevador acelerado e elevador em repouso num campo gravitacional produzem efeitos locais iguais', 'elevador acelerado pode ser distinguido localmente de um campo gravitacional'],
      ],
      apps: () => [{
        type: 'mc',
        statement: 'O princípio da equivalência afirma que, localmente:',
        correct: 'um referencial acelerado é indistinguível de um campo gravitacional uniforme',
        wrong: [
          'a gravidade é uma força newtoniana em todo o espaço-tempo',
          'massa inercial e massa gravitacional são diferentes',
          'a luz não sente gravidade',
        ],
        explanation: 'Localmente, a aceleração do referencial e o campo gravitacional têm o mesmo efeito sobre a matéria.',
      }, {
        type: 'tf',
        statement: 'A igualdade entre massa inercial e massa gravitacional sustenta o princípio da equivalência.',
        answer: true,
        explanation: 'Se $m_i = m_g$, a aceleração em queda livre independe da massa e é equivalente a um referencial acelerado.',
      }],
    },
    {
      id: 'fis-relatividade-e-cosmologia-metrica-e-geometria-curva',
      name: 'Métrica e geometria curva',
      description: 'Usar a métrica para medir intervalos e descrever geodésicas.',
      order: 306,
      prerequisites: ['fis-relatividade-e-cosmologia-principio-equivalencia'],
      concepts: [
        ['Métrica', '$g_{\\mu\\nu}$ define a distância entre eventos do espaço-tempo', 'matriz de transformação de Lorentz entre referenciais'],
        ['Intervalo em espaço curvo', '$ds^2 = g_{\\mu\\nu} dx^\\mu dx^\\nu$', 'soma euclidiana das coordenadas'],
        ['Geodésica', 'curva de extremo comprimento próprio que representa queda livre', 'linha de força do campo gravitacional'],
      ],
      formulas: ['$ds^2 = g_{\\mu\\nu} dx^\\mu dx^\\nu$'],
      apps: () => [{
        type: 'numeric',
        statement: 'Na métrica de Schwarzschild, $g_{00} = -(1 - r_s/r)$. Para $r = 2r_s$, calcule $|g_{00}|$.',
        value: 0.5,
        explanation: '$|g_{00}| = 1 - \\frac{r_s}{2r_s} = 1 - \\frac{1}{2} = 0{,}5$.',
      }, {
        type: 'mc',
        statement: 'Uma geodésica no espaço-tempo representa:',
        correct: 'a trajetória de queda livre, que extremiza o tempo próprio',
        wrong: [
          'a linha de força do campo gravitacional',
          'a trajetória de maior aceleração',
          'o caminho mais curto euclidiano',
        ],
        explanation: 'Partículas livres seguem geodésicas: curvas que extremizam $\\int ds$, generalizando a linha reta em espaço curvo.',
      }, {
        type: 'tf',
        statement: 'Em espaço-tempo curvo, o intervalo entre eventos próximos é $ds^2 = g_{\\mu\\nu} dx^\\mu dx^\\nu$.',
        answer: true,
        explanation: 'A métrica $g_{\\mu\\nu}$ generaliza o produto de Minkowski para coordenadas curvas.',
      }],
    },
    {
      id: 'fis-relatividade-e-cosmologia-curvatura-e-tensor-de-riemann',
      name: 'Curvatura e tensor de Riemann',
      description: 'Interpretar curvatura via derivadas covariantes e o tensor de Riemann.',
      order: 307,
      prerequisites: ['fis-relatividade-e-cosmologia-metrica-e-geometria-curva'],
      concepts: [
        ['Tensor de Riemann', 'mede a curvatura pela não comutação de derivadas covariantes', 'tensor que mede apenas a expansão do universo'],
        ['Tensor de Ricci', 'contração do Riemann que entra na equação de Einstein', 'tensor que mede a massa total do espaço-tempo'],
        ['Escalar de curvatura', 'traço do tensor de Ricci', 'determinante da métrica'],
      ],
      formulas: ['$R^\\rho{}_{\\sigma\\mu\\nu} = \\partial_\\mu \\Gamma^\\rho_{\\nu\\sigma} - \\partial_\\nu \\Gamma^\\rho_{\\mu\\sigma} + \\Gamma^\\rho_{\\mu\\lambda}\\Gamma^\\lambda_{\\nu\\sigma} - \\Gamma^\\rho_{\\nu\\lambda}\\Gamma^\\lambda_{\\mu\\sigma}$'],
      apps: () => [{
        type: 'numeric',
        statement: 'Em quatro dimensões, quantas componentes independentes tem o tensor de Riemann (com as simetrias de $R_{\\rho\\sigma\\mu\\nu}$)?',
        value: 20,
        explanation: '$\\frac{n^2(n^2-1)}{12}$ com $n = 4$: $\\frac{16 \\cdot 15}{12} = 20$.',
      }, {
        type: 'mc',
        statement: 'O tensor de Riemann mede:',
        correct: 'a curvatura pela não comutatividade das derivadas covariantes',
        wrong: [
          'apenas a expansão do universo',
          'a massa total do espaço-tempo',
          'o determinante da métrica',
        ],
        explanation: '$[\\nabla_\\mu, \\nabla_\\nu] V^\\rho = R^\\rho{}_{\\sigma\\mu\\nu} V^\\sigma$: a falha de comutação das derivadas covariantes é a curvatura.',
      }, {
        type: 'tf',
        statement: 'Se o tensor de Riemann é nulo em uma região, o espaço-tempo é localmente plano ali.',
        answer: true,
        explanation: 'Riemann nulo significa que existe um referencial local em que a métrica vira Minkowski (coordenadas normais de Riemann).',
      }],
    },
    {
      id: 'fis-relatividade-e-cosmologia-equacao-de-einstein',
      name: 'Equação de Einstein',
      description: 'Relacionar geometria e conteúdo de energia com a equação de Einstein.',
      order: 308,
      prerequisites: ['fis-relatividade-e-cosmologia-curvatura-e-tensor-de-riemann'],
      concepts: [
        ['Equação de Einstein', '$G_{\\mu\\nu} + \\Lambda g_{\\mu\\nu} = \\frac{8\\pi G}{c^4}T_{\\mu\\nu}$ relaciona geometria e energia', 'equação que determina a força gravitacional newtoniana local'],
        ['Tensor de Einstein', '$G_{\\mu\\nu} = R_{\\mu\\nu} - \\frac{1}{2}R\\, g_{\\mu\\nu}$', 'tensor que contém apenas a energia do campo eletromagnético'],
        ['Constante cosmológica', 'termo $\\Lambda$ que representa energia do vácuo e acelera a expansão', 'constante que fixa a velocidade da luz'],
      ],
      formulas: ['$G_{\\mu\\nu} + \\Lambda g_{\\mu\\nu} = \\frac{8\\pi G}{c^4} T_{\\mu\\nu}$'],
      apps: () => [{
        type: 'numeric',
        statement: 'Com $\\Lambda = 0$, se o tensor energia-momento $T_{\\mu\\nu}$ de um fluido dobra, por qual fator o tensor de Einstein $G_{\\mu\\nu}$ se multiplica?',
        value: 2,
        explanation: 'A equação é linear em $T_{\\mu\\nu}$: $G_{\\mu\\nu} = \\frac{8\\pi G}{c^4}T_{\\mu\\nu}$ dobra quando $T_{\\mu\\nu}$ dobra.',
      }, {
        type: 'mc',
        statement: 'A constante cosmológica $\\Lambda > 0$ produz:',
        correct: 'aceleração da expansão, por ter pressão efetiva negativa',
        wrong: [
          'freada da expansão',
          'mudança no valor da velocidade da luz',
          'criação de carga elétrica',
        ],
        explanation: 'O termo $\\Lambda g_{\\mu\\nu}$ age como energia do vácuo com pressão negativa, acelerando a expansão.',
      }, {
        type: 'tf',
        statement: 'A equação de Einstein relaciona a geometria ($G_{\\mu\\nu}$) ao conteúdo de energia-momento ($T_{\\mu\\nu}$).',
        answer: true,
        explanation: 'É exatamente a estrutura da equação: geometria do lado esquerdo, matéria-energia do lado direito.',
      }],
    },
    {
      id: 'fis-relatividade-e-cosmologia-schwarzschild-e-buracos-negros',
      name: 'Schwarzschild e buracos negros',
      description: 'Interpretar a solução de Schwarzschild, o horizonte e o raio gravitacional.',
      order: 309,
      prerequisites: ['fis-relatividade-e-cosmologia-equacao-de-einstein'],
      concepts: [
        ['Métrica de Schwarzschild', 'solução esférica no vácuo que descreve o exterior de corpos e buracos negros', 'solução que descreve o interior de uma estrela em equilíbrio'],
        ['Raio de Schwarzschild', '$r_s = \\frac{2GM}{c^2}$ define o horizonte de eventos', 'raio em que a densidade do buraco negro se torna infinita'],
        ['Horizonte de eventos', 'superfície a partir da qual nenhum sinal escapa', 'superfície onde a gravidade se anula'],
      ],
      formulas: ['$ds^2 = -\\left(1 - \\frac{r_s}{r}\\right)c^2 dt^2 + \\left(1 - \\frac{r_s}{r}\\right)^{-1} dr^2 + r^2 d\\Omega^2$', '$r_s = \\frac{2GM}{c^2}$'],
      apps: () => [{
        type: 'numeric',
        statement: 'O raio de Schwarzschild é proporcional à massa. Se a massa de um buraco negro dobra, por qual fator o raio do horizonte se multiplica?',
        value: 2,
        explanation: '$r_s = 2GM/c^2$ é linear em $M$: dobrando $M$, dobra $r_s$.',
      }, {
        type: 'mc',
        statement: 'No horizonte de eventos de Schwarzschild:',
        correct: 'nenhum sinal do interior escapa para fora',
        wrong: [
          'a gravidade se anula',
          'a métrica é plana',
          'o tempo coordenado é infinito para $r$ grande',
        ],
        explanation: 'Em $r = r_s$, o cone de luz se fecha: o horizonte é uma superfície de mão única para sinais.',
      }, {
        type: 'tf',
        statement: 'Para a massa do Sol, o raio de Schwarzschild seria de poucos quilômetros.',
        answer: true,
        explanation: '$r_s = \\frac{2GM}{c^2} \\approx \\frac{2 \\cdot 6{,}67 \\times 10^{-11} \\cdot 2 \\times 10^{30}}{9 \\times 10^{16}} \\approx 3$ km.',
      }],
    },
    {
      id: 'fis-relatividade-e-cosmologia-ondas-gravitacionais',
      name: 'Ondas gravitacionais',
      description: 'Descrever ondas gravitacionais, seus modos e a perda de energia orbital.',
      order: 310,
      prerequisites: ['fis-relatividade-e-cosmologia-schwarzschild-e-buracos-negros'],
      concepts: [
        ['Onda gravitacional', 'perturbação transversal da métrica que se propaga à velocidade da luz', 'onda de pressão sonora no meio intergaláctico'],
        ['Polarização de ondas gravitacionais', 'dois modos tensoriais (mais e cruz) deformam anéis de forma quadrupolar', 'modo escalar de compressão que altera o volume do anel'],
        ['Perda de energia por radiação', 'sistemas ligados emitem ondas gravitacionais e perdem energia orbital', 'sistemas ligados ganham energia por emissão gravitacional'],
      ],
      formulas: ['$h_{\\mu\\nu} = g_{\\mu\\nu} - \\eta_{\\mu\\nu}$'],
      apps: () => [{
        type: 'numeric',
        statement: 'A amplitude de uma onda gravitacional decai com $1/r$. Se a distância à fonte dobra, por qual fator a amplitude $h$ se multiplica?',
        value: 0.5,
        explanation: '$h \\propto 1/r$: dobrando $r$, a amplitude cai pela metade.',
      }, {
        type: 'mc',
        statement: 'Na relatividade geral, as ondas gravitacionais têm quantos modos de polarização?',
        correct: 'dois modos tensoriais (“mais” e “cruz”)',
        wrong: ['um modo escalar', 'três modos vetoriais', 'quatro modos tensoriais'],
        explanation: 'Os dois modos tensoriais deformam anéis de forma quadrupolar, alternando alongamento e compressão em direções ortogonais.',
      }, {
        type: 'tf',
        statement: 'Sistemas binários em órbita emitem ondas gravitacionais e perdem energia orbital.',
        answer: true,
        explanation: 'A variação do quadrupolo de massa irradia ondas gravitacionais; a órbita encolhe - efeito confirmado, por exemplo, no binário Hulse–Taylor.',
      }],
    },
    {
      id: 'fis-relatividade-e-cosmologia-cosmologia-relativistica-frw',
      name: 'Cosmologia relativística (FRW)',
      description: 'Interpretar a métrica FRW, o fator de escala e o desvio para o vermelho.',
      order: 311,
      prerequisites: ['fis-relatividade-e-cosmologia-ondas-gravitacionais'],
      concepts: [
        ['Métrica de Friedmann–Lemaître–Robertson–Walker', 'métrica homogênea e isotrópica que descreve o universo em expansão', 'métrica estática do sistema solar'],
        ['Fator de escala', '$a(t)$ escalona distâncias com a expansão', 'coordenada que mede a posição absoluta das galáxias'],
        ['Desvio para o vermelho cosmológico', 'alongamento do comprimento de onda proporcional ao fator de escala', 'mudança de cor causada apenas por poeira interestelar'],
      ],
      formulas: ['$ds^2 = -c^2 dt^2 + a(t)^2\\left[\\frac{dr^2}{1-kr^2} + r^2 d\\Omega^2\\right]$', '$1 + z = \\frac{a_0}{a}$'],
      apps: ({ randint, decimal }) => {
        const n = randint(2, 5);
        return [{
          type: 'numeric',
          statement: `Uma galáxia emitiu luz quando o fator de escala era $a = \\frac{1}{${n}}$ do valor atual ($a_0 = 1$). Calcule o desvio para o vermelho $z$.`,
          value: n - 1,
          explanation: `$1 + z = \\frac{a_0}{a} = ${n}$, logo $z = ${n} - 1 = ${n - 1}$.`,
        }, {
          type: 'numeric',
          statement: `Com o fator de escala atual normalizado em $a_0 = 1$, calcule o fator de escala $a = a_0/(1+z)$ para um desvio para o vermelho $z = ${n - 1}$.`,
          value: 1 / n,
          explanation: `$a = \\frac{1}{1 + ${n - 1}} = \\frac{1}{${n}} \\approx ${decimal(1 / n)}$.`,
        }, {
          type: 'mc',
          statement: 'A métrica FRW supõe, em larga escala:',
          correct: 'homogeneidade e isotropia do universo',
          wrong: [
            'a geometria estática do sistema solar',
            'anisotropia em todas as escalas',
            'um éter em escoamento turbulento',
          ],
          explanation: 'O princípio cosmológico (homogeneidade e isotropia média) leva à forma de Friedmann–Lemaître–Robertson–Walker.',
        }];
      },
    },
    {
      id: 'fis-relatividade-e-cosmologia-big-bang-e-expansao',
      name: 'Big Bang e expansão',
      description: 'Aplicar a lei de Hubble–Lemaître e interpretar evidências da expansão.',
      order: 312,
      prerequisites: ['fis-relatividade-e-cosmologia-cosmologia-relativistica-frw'],
      concepts: [
        ['Lei de Hubble–Lemaître', '$v = H_0 d$ para galáxias distantes', 'velocidade da luz depende da distância da galáxia'],
        ['Idade do universo', 'da ordem de $1/H_0$ em modelos simples', 'infinita em qualquer modelo cosmológico'],
        ['Radiação cósmica de fundo', 'radiação relicta do universo quente e denso, hoje em micro-ondas', 'radiação emitida apenas por estrelas atuais'],
      ],
      formulas: ['$v = H_0 d$', '$H^2 = \\frac{8\\pi G}{3}\\rho - \\frac{k c^2}{a^2} + \\frac{\\Lambda c^2}{3}$'],
      apps: ({ randint }) => {
        const d = randint(2, 9);
        return [{
          type: 'numeric',
          statement: `Uma galáxia está a $d = ${d}$ Mpc de nós. Com $H_0 = 70$ km/s/Mpc, calcule a velocidade de recessão em km/s.`,
          value: 70 * d,
          explanation: `$v = H_0 d = 70 \\cdot ${d} = ${70 * d}$ km/s.`,
        }, {
          type: 'numeric',
          statement: `Se a galáxia estivesse ao dobro da distância ($d = ${2 * d}$ Mpc), qual seria a velocidade de recessão em km/s, com $H_0 = 70$ km/s/Mpc?`,
          value: 140 * d,
          explanation: `$v = 70 \\cdot ${2 * d} = ${140 * d}$ km/s.`,
        }, {
          type: 'mc',
          statement: 'A radiação cósmica de fundo é:',
          correct: 'radiação relicta do universo quente e denso, hoje desviada para micro-ondas',
          wrong: [
            'radiação emitida apenas por estrelas atuais',
            'a luz das galáxias mais próximas',
            'radiação de buracos negros supermassivos',
          ],
          explanation: 'Ela é o resquício da era em que o universo se tornou transparente, resfriada pela expansão até ~2,7 K.',
        }];
      },
    },
    {
      id: 'fis-relatividade-e-cosmologia-energia-escura-e-materia-escura',
      name: 'Matéria escura e energia escura',
      description: 'Distinguir as componentes escuras e seu papel na dinâmica cósmica.',
      order: 313,
      prerequisites: ['fis-relatividade-e-cosmologia-big-bang-e-expansao'],
      concepts: [
        ['Matéria escura', 'componente não luminosa que explica curvas de rotação e lentes gravitacionais', 'poeira interestelar que absorve a luz de estrelas distantes'],
        ['Energia escura', 'componente com pressão negativa que acelera a expansão', 'energia produzida pela fusão das estrelas'],
        ['Parâmetro de densidade', '$\\Omega = \\rho/\\rho_c$ mede a fração da densidade crítica', 'fração da massa total convertida em energia'],
      ],
      formulas: ['$\\Omega = \\frac{\\rho}{\\rho_c}$', '$\\rho_c = \\frac{3H_0^2}{8\\pi G}$'],
      apps: () => [{
        type: 'numeric',
        statement: 'Se a densidade de matéria é 30% da densidade crítica, calcule o parâmetro de densidade $\\Omega_m$.',
        value: 0.3,
        explanation: '$\\Omega_m = \\rho_m/\\rho_c = 0{,}3$.',
      }, {
        type: 'mc',
        statement: 'A energia escura se distingue da matéria escura principalmente por:',
        correct: 'ter pressão negativa e acelerar a expansão',
        wrong: [
          'ter massa muito maior',
          'brilhar mais que as estrelas',
          'interagir fortemente com a luz',
        ],
        explanation: 'Ambas são “escuras”, mas a energia escura age como vácuo com pressão negativa ($w \\approx -1$), acelerando a expansão; a matéria escura atrai.',
      }, {
        type: 'tf',
        statement: 'A matéria escura não emite luz, mas contribui gravitacionalmente.',
        answer: true,
        explanation: 'Curvas de rotação de galáxias e lentes gravitacionais evidenciam massa que não brilha.',
      }],
    },
  ],
};
