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
      apps: ({ pick }) => {
        const [e, pc] = pick([[5, 3], [5, 4], [13, 12], [13, 5], [10, 6], [10, 8]]);
        const mc2 = Math.sqrt(e * e - pc * pc);
        return [{
          type: 'numeric',
          statement: `Uma partícula tem energia $E = ${e}$ GeV e módulo do momento $pc = ${pc}$ GeV. Calcule a massa de repouso $mc^2$ em GeV.`,
          value: mc2,
          explanation: `$mc^2 = \\sqrt{E^2 - (pc)^2} = \\sqrt{${e}^2 - ${pc}^2} = ${mc2}$ GeV.`,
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
        const [frac, gammaFrac] = pick([['0,6', '5/4'], ['0,8', '5/3']]);
        return [{
          type: 'numeric',
          statement: `Uma partícula se move a $v = ${frac}c$. Calcule $E/(mc^2)$ como fração irredutível.`,
          value: gammaFrac,
          explanation: `$\\frac{E}{mc^2} = \\gamma = \\frac{1}{\\sqrt{1 - ${frac}^2}} = ${gammaFrac}$.`,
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
      apps: ({ randint }) => {
        const n = randint(2, 5);
        return [{
          type: 'numeric',
          statement: `Uma galáxia emitiu luz quando o fator de escala era $a = \\frac{1}{${n}}$ do valor atual ($a_0 = 1$). Calcule o desvio para o vermelho $z$.`,
          value: n - 1,
          explanation: `$1 + z = \\frac{a_0}{a} = ${n}$, logo $z = ${n} - 1 = ${n - 1}$.`,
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
    },
  ],
};
