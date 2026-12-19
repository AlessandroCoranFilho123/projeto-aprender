export default {
  discipline: 'physics',
  subject: 'hidrostatica-e-hidrodinamica',
  orderIndex: 14,
  title: 'Hidrostática e hidrodinâmica',
  description: 'Trilha completa de hidrostática e hidrodinâmica, do básico ao intermediário.',
  context: 'Fluidos em repouso exercem pressão e empuxo; em movimento, vazão e energia explicam desde canudos até o tubo de Venturi.',
  resources: [
    { title: 'Wikipédia — Hidrostática', url: 'https://pt.wikipedia.org/wiki/Hidrost%C3%A1tica', kind: 'article' },
    { title: 'Wikipédia — Princípio de Arquimedes', url: 'https://pt.wikipedia.org/wiki/Princ%C3%ADpio_de_Arquimedes', kind: 'article' },
    { title: 'Wikipédia — Princípio de Bernoulli', url: 'https://pt.wikipedia.org/wiki/Princ%C3%ADpio_de_Bernoulli', kind: 'article' },
  ],
  skills: [
    {
      id: 'fis-hid-densidade-pressao',
      name: 'Densidade e pressão',
      description: 'Calcular densidade, densidade relativa e pressão em sólidos.',
      order: 101,
      prerequisites: [],
      concepts: [
        ['Densidade', 'razão entre massa e volume: $\\rho = m/V$, em kg/m³', 'produto entre massa e volume, em vez da razão'],
        ['Densidade relativa', 'razão entre a densidade do material e a da água, sem unidade', 'mesma coisa que a massa do corpo em quilogramas'],
        ['Pressão', 'razão entre a força perpendicular e a área: $p = F/A$, em pascal', 'força aplicada sobre o corpo, medida em newtons'],
        ['Pressão em sólidos', 'depende da força normal e da área de contato', 'independe da área, pois a força é a mesma'],
      ],
      formulas: ['$\\rho = \\frac{m}{V}$', '$p = \\frac{F}{A}$'],
      apps: ({ randint, pick }) => {
        const F = randint(10, 100);
        const A = pick([2, 4, 5, 10]);
        const p = F / A;
        return [
          {
            type: 'numeric',
            statement: `Uma força de ${F} N atua perpendicularmente sobre uma área de ${A} m². Qual é a pressão, em pascal?`,
            value: p,
            explanation: `p = F/A = ${F}/${A} = ${p} Pa.`,
          },
        ];
      },
    },
    {
      id: 'fis-hid-pressao-coluna',
      name: 'Pressão hidrostática e teorema de Stevin',
      description: 'Calcular pressão em colunas de líquido e distinguir pressão absoluta e relativa.',
      order: 102,
      prerequisites: ['fis-hid-densidade-pressao'],
      concepts: [
        ['Pressão hidrostática', '$p = \\rho g h$, dependendo da profundidade', 'aumenta com a profundidade porque a área do recipiente cresce'],
        ['Teorema de Stevin', 'a diferença de pressão entre dois pontos é $\\rho g \\Delta h$', 'a pressão é a mesma em todas as profundidades de um líquido'],
        ['Pressão absoluta', 'soma da pressão atmosférica com a hidrostática: $p = p_0 + \\rho g h$', 'é apenas a pressão do líquido, sem a atmosférica'],
        ['Superfície livre', 'pontos no mesmo líquido e mesma altura têm mesma pressão, igual à atmosférica na superfície', 'a pressão é maior onde o líquido está mais largo'],
      ],
      formulas: ['$p = \\rho g h$', '$p_{abs} = p_0 + \\rho g h$'],
      apps: ({ randint }) => {
        const h = randint(1, 10);
        const p = 1000 * 10 * h;
        return [
          {
            type: 'numeric',
            statement: `Qual é a pressão hidrostática, em pascal, a ${h} m de profundidade na água? (use ρ = 1000 kg/m³ e g = 10 m/s²)`,
            value: p,
            explanation: `p = ρ g h = 1000·10·${h} = ${p} Pa.`,
          },
        ];
      },
    },
    {
      id: 'fis-hid-empuxo',
      name: 'Empuxo e princípio de Arquimedes',
      description: 'Calcular empuxo a partir do volume submerso e da densidade do fluido.',
      order: 103,
      prerequisites: ['fis-hid-pressao-coluna'],
      concepts: [
        ['Empuxo', 'força vertical para cima igual ao peso do fluido deslocado: $E = \\rho_f g V_{sub}$', 'força igual ao peso do corpo, sempre'],
        ['Princípio de Arquimedes', 'o empuxo sobre um corpo submerso é o peso do fluido deslocado', 'o empuxo depende do peso do corpo, não do fluido deslocado'],
        ['Volume deslocado', 'igual ao volume submerso do corpo, não ao volume total quando ele flutua', 'sempre igual ao volume total do corpo, mesmo flutuando'],
        ['Dependência do empuxo', 'aumenta com a densidade do fluido e com o volume submerso', 'depende da massa do corpo, aumentando com ela'],
      ],
      formulas: ['$E = \\rho_f g V_{sub}$'],
      apps: ({ pick }) => {
        const V = pick([0.001, 0.002, 0.005]);
        const E = 1000 * 10 * V;
        return [
          {
            type: 'numeric',
            statement: `Um corpo com ${String(V).replace('.', ',')} m³ de volume está totalmente imerso na água. Qual é o empuxo, em newtons? (use ρ = 1000 kg/m³ e g = 10 m/s²)`,
            value: E,
            explanation: `E = ρ_f g V = 1000·10·${String(V).replace('.', ',')} = ${E} N.`,
          },
        ];
      },
    },
    {
      id: 'fis-hid-flutuacao',
      name: 'Flutuação e equilíbrio dos corpos',
      description: 'Decidir se um corpo flutua, afunda ou fica em equilíbrio e calcular a fração submersa.',
      order: 104,
      prerequisites: ['fis-hid-empuxo'],
      concepts: [
        ['Condição de flutuação', 'corpo flutua quando a densidade média é menor que a do fluido', 'flutua quando seu peso é maior que o empuxo'],
        ['Equilíbrio do corpo flutuante', 'no equilíbrio, empuxo iguala o peso do corpo', 'o empuxo é maior que o peso, por isso o corpo sobe e fica parado'],
        ['Volume submerso na flutuação', 'fração submersa igual à razão de densidades $\\rho_c/\\rho_f$', 'fração submersa igual à razão inversa $\\rho_f/\\rho_c$'],
        ['Corpo afundando', 'ocorre quando a densidade média é maior que a do fluido', 'ocorre sempre que o corpo é mais pesado em quilogramas, independentemente do volume'],
      ],
      formulas: ['$\\frac{V_{sub}}{V} = \\frac{\\rho_c}{\\rho_f}$'],
      apps: ({ pick }) => {
        const rho = pick([200, 400, 600, 800, 900]);
        const porcentagem = rho / 10;
        return [
          {
            type: 'numeric',
            statement: `Um corpo de densidade ${rho} kg/m³ flutua na água (1000 kg/m³). Qual é a porcentagem do volume que fica submersa?`,
            value: porcentagem,
            explanation: `V_sub/V = ρ_c/ρ_f = ${rho}/1000 = ${String(porcentagem / 100).replace('.', ',')}, ou seja, ${porcentagem}% do volume.`,
          },
        ];
      },
    },
    {
      id: 'fis-hid-pascal',
      name: 'Princípio de Pascal e prensa hidráulica',
      description: 'Aplicar Pascal a prensas, macacos e freios hidráulicos.',
      order: 105,
      prerequisites: ['fis-hid-flutuacao'],
      concepts: [
        ['Princípio de Pascal', 'acréscimo de pressão se transmite integralmente a todo o fluido', 'a pressão se multiplica na prensa hidráulica porque a área aumenta'],
        ['Prensa hidráulica', '$F_1/A_1 = F_2/A_2$, com vantagem igual à razão das áreas', '$F_1 A_1 = F_2 A_2$, multiplicando força por área'],
        ['Vantagem mecânica hidráulica', 'a força maior aparece no êmbolo de maior área, com deslocamento menor', 'a força maior aparece no êmbolo de menor área, que se desloca mais'],
        ['Macaco hidráulico', 'aplica Pascal para elevar cargas com força pequena em êmbolo pequeno', 'funciona porque o óleo comprime-se e libera energia acumulada'],
      ],
      formulas: ['$\\frac{F_1}{A_1} = \\frac{F_2}{A_2}$'],
      apps: ({ randint, pick }) => {
        const A1 = randint(1, 5);
        const k = pick([4, 5, 10]);
        const A2 = A1 * k;
        const F1 = randint(10, 100);
        const F2 = F1 * k;
        return [
          {
            type: 'numeric',
            statement: `Em uma prensa hidráulica, aplica-se ${F1} N no êmbolo de área ${A1} m². Qual é a força obtida no êmbolo de área ${A2} m², em newtons?`,
            value: F2,
            explanation: `F₁/A₁ = F₂/A₂, então F₂ = F₁·A₂/A₁ = ${F1}·${A2}/${A1} = ${F2} N.`,
          },
        ];
      },
    },
    {
      id: 'fis-hid-vazao',
      name: 'Vazão e equação da continuidade',
      description: 'Calcular vazão e aplicar a continuidade em tubos de seção variável.',
      order: 106,
      prerequisites: ['fis-hid-pascal'],
      concepts: [
        ['Vazão', '$Z = A v = \\Delta V/\\Delta t$, em m³/s', 'produto da área pela pressão do fluido'],
        ['Equação da continuidade', 'em regime estacionário, $A_1 v_1 = A_2 v_2$ para fluido incompressível', 'a velocidade é maior onde o tubo é mais largo'],
        ['Incompressibilidade', 'a densidade do fluido não muda ao longo do escoamento', 'o volume do fluido diminui quando a velocidade aumenta'],
        ['Unidades de vazão', 'litros por segundo podem ser convertidos para m³/s dividindo por 1000', 'litros por segundo se convertem multiplicando por 1000'],
      ],
      formulas: ['$Z = A v$', '$A_1 v_1 = A_2 v_2$'],
      apps: ({ randint, pick }) => {
        const A2 = pick([1, 2]);
        const k = pick([2, 5]);
        const A1 = A2 * k;
        const v1 = randint(2, 10);
        const v2 = k * v1;
        return [
          {
            type: 'numeric',
            statement: `Um tubo de área ${A1} m² transporta água a ${v1} m/s e estreita para ${A2} m². Qual é a velocidade na parte estreita, em m/s?`,
            value: v2,
            explanation: `A₁v₁ = A₂v₂, então v₂ = ${A1}·${v1}/${A2} = ${v2} m/s.`,
          },
        ];
      },
    },
    {
      id: 'fis-hid-bernoulli',
      name: 'Equação de Bernoulli',
      description: 'Aplicar a conservação de energia em escoamentos ideais.',
      order: 201,
      prerequisites: ['fis-hid-vazao'],
      concepts: [
        ['Equação de Bernoulli', '$p + \\frac{1}{2}\\rho v^2 + \\rho g h = constante$ ao longo de uma linha de corrente', '$p + \\rho v + \\rho g h = constante$, sem os quadrados'],
        ['Relação pressão-velocidade', 'onde a velocidade aumenta, a pressão diminui, em mesma altura', 'onde a velocidade aumenta, a pressão também aumenta'],
        ['Relação pressão-altura', 'subindo no fluido em repouso, a pressão diminui', 'a pressão aumenta com a altura porque o fluido pesa mais em cima'],
        ['Limitações de Bernoulli', 'vale para escoamento ideal, incompressível e em regime estacionário', 'vale para qualquer fluido, inclusive com viscosidade e turbulência'],
      ],
      formulas: ['$p + \\frac{1}{2}\\rho v^2 + \\rho g h = constante$'],
      apps: ({ pick }) => {
        const v1 = pick([2, 4]);
        const v2 = v1 + pick([2, 4]);
        const dp = 500 * (v2 * v2 - v1 * v1);
        return [
          {
            type: 'numeric',
            statement: `A água escoa horizontalmente e sua velocidade cresce de ${v1} m/s para ${v2} m/s. Qual é a queda de pressão, em pascal? (use ρ = 1000 kg/m³)`,
            value: dp,
            explanation: `p₁ + ½ρv₁² = p₂ + ½ρv₂², logo Δp = ½ρ(v₂² - v₁²) = 500·(${v2}² - ${v1}²) = ${dp} Pa.`,
          },
        ];
      },
    },
    {
      id: 'fis-hid-manometro',
      name: 'Manômetros e pressão atmosférica',
      description: 'Usar barômetros e manômetros em U e interpretar a pressão atmosférica.',
      order: 202,
      prerequisites: ['fis-hid-bernoulli'],
      concepts: [
        ['Pressão atmosférica', 'aproximadamente $10^5$ Pa ao nível do mar, equivalente a 760 mmHg', 'vale exatamente 1 Pa em qualquer altitude'],
        ['Barômetro de mercúrio', 'mede a pressão atmosférica pela altura da coluna de mercúrio', 'mede a umidade do ar pela altura da coluna'],
        ['Manômetro em U', 'mede diferença de pressão por $\\rho g \\Delta h$ entre os ramos', 'mede a pressão absoluta somando as alturas dos dois ramos'],
        ['Unidade mmHg', 'milímetros de mercúrio, unidade de pressão equivalente a torr', 'unidade de comprimento usada para alturas de qualquer líquido'],
      ],
      formulas: ['$\\Delta p = \\rho g \\Delta h$'],
      apps: ({ randint }) => {
        const h = randint(1, 10);
        const dp = 1000 * 10 * h;
        return [
          {
            type: 'numeric',
            statement: `Um manômetro em U com água apresenta um desnível de ${h} m entre os ramos. Qual é a diferença de pressão medida, em pascal? (use ρ = 1000 kg/m³ e g = 10 m/s²)`,
            value: dp,
            explanation: `Δp = ρ g Δh = 1000·10·${h} = ${dp} Pa.`,
          },
        ];
      },
    },
    {
      id: 'fis-hid-baloes',
      name: 'Empuxo em gases e balões',
      description: 'Explicar a sustentação de balões e dirigíveis pelo empuxo do ar.',
      order: 203,
      prerequisites: ['fis-hid-manometro'],
      concepts: [
        ['Balão aerostático', 'sobe quando o empuxo do ar excede o peso total do balão com o gás', 'sobe porque o gás dentro é mais pesado que o ar'],
        ['Empuxo em gases', 'peso do volume de ar deslocado, dado por $\\rho_{ar} g V$', 'peso do gás contido no balão, que é sempre igual ao empuxo'],
        ['Aquecimento do ar', 'reduz a densidade do ar interno e aumenta o empuxo líquido', 'aumenta a massa do ar interno e por isso o balão sobe'],
        ['Dirigível', 'controla a subida soltando lastro e a descida liberando gás', 'muda de direção apenas com o aquecimento do gás'],
      ],
      formulas: ['$E = \\rho_{ar} g V$'],
      apps: () => [
        {
          type: 'tf',
          statement: 'Um balão sobe quando o empuxo do ar sobre ele é maior que o peso total.',
          answer: true,
          explanation: 'A resultante para cima é empuxo menos peso; se for positiva, o balão acelera para cima.',
        },
      ],
    },
    {
      id: 'fis-hid-viscosidade',
      name: 'Viscosidade e lei de Poiseuille',
      description: 'Entender a resistência interna do fluido e a dependência da vazão com o raio.',
      order: 204,
      prerequisites: ['fis-hid-baloes'],
      concepts: [
        ['Viscosidade', 'resistência interna do fluido ao escoamento, medida em Pa·s', 'densidade do fluido, que mede sua massa por volume'],
        ['Lei de Poiseuille', 'vazão proporcional a $\\Delta p R^4$: $Z = \\frac{\\pi \\Delta p R^4}{8 \\eta L}$', 'vazão proporcional ao raio, e não à quarta potência'],
        ['Dependência do raio', 'reduzir o raio do tubo pela metade reduz a vazão por um fator 16', 'reduzir o raio pela metade reduz a vazão apenas pela metade'],
        ['Dependência da temperatura', 'em líquidos, a viscosidade em geral diminui quando a temperatura aumenta', 'a viscosidade dos líquidos independe da temperatura'],
      ],
      formulas: ['$Z = \\frac{\\pi \\Delta p R^4}{8 \\eta L}$'],
      apps: () => [
        {
          type: 'mc',
          statement: 'Se o raio de um tubo dobra, mantendo a mesma pressão e o mesmo comprimento, a vazão pela lei de Poiseuille:',
          correct: 'aumenta 16 vezes',
          wrong: ['aumenta 2 vezes', 'aumenta 4 vezes', 'permanece igual'],
          explanation: 'A vazão é proporcional a R⁴; com 2R, o fator é 2⁴ = 16.',
        },
      ],
    },
    {
      id: 'fis-hid-regimes',
      name: 'Escoamento laminar e turbulento',
      description: 'Classificar escoamentos pelo número de Reynolds e suas características.',
      order: 205,
      prerequisites: ['fis-hid-viscosidade'],
      concepts: [
        ['Escoamento laminar', 'camadas de fluido deslizam ordenadamente, sem mistura transversal', 'escoamento em que as partículas se cruzam e formam redemoinhos'],
        ['Escoamento turbulento', 'movimento caótico com vórtices e mistura intensa', 'movimento em camadas perfeitamente paralelas'],
        ['Número de Reynolds', '$Re = \\frac{\\rho v D}{\\eta}$, adimensional, que classifica o regime', 'produto entre pressão e velocidade, medido em pascal'],
        ['Transição de regime', 'ocorre quando Reynolds cresce acima de um valor crítico', 'ocorre quando a viscosidade do fluido se torna maior que a densidade'],
      ],
      formulas: ['$Re = \\frac{\\rho v D}{\\eta}$'],
      apps: () => [
        {
          type: 'tf',
          statement: 'O número de Reynolds é uma grandeza adimensional.',
          answer: true,
          explanation: 'As unidades de ρ v D/η se cancelam, restando um número puro que indica o regime de escoamento.',
        },
      ],
    },
    {
      id: 'fis-hid-venturi',
      name: 'Tubo de Venturi e pressão dinâmica',
      description: 'Relacionar velocidade e pressão em um estreitamento e calcular vazão.',
      order: 206,
      prerequisites: ['fis-hid-regimes'],
      concepts: [
        ['Tubo de Venturi', 'estreitamento que gera queda de pressão para medir vazão', 'estreitamento que aumenta a pressão porque a velocidade aumenta'],
        ['Pressão dinâmica', '$\\frac{1}{2}\\rho v^2$, parte da pressão associada à velocidade', 'pressão total do fluido parado, sem movimento'],
        ['Medidor de Venturi', 'relaciona diferença de pressão à velocidade: $v = \\sqrt{\\frac{2 \\Delta p}{\\rho}}$ em simplificação', 'velocidade proporcional à diferença de pressão, sem raiz'],
        ['Manômetro acoplado', 'mede a diferença entre a pressão da seção larga e a da estreita', 'mede a soma das pressões das duas seções'],
      ],
      formulas: ['$v = \\sqrt{\\frac{2 \\Delta p}{\\rho}}$'],
      apps: ({ pick }) => {
        const dp = pick([500, 2000, 4500]);
        const v = Math.sqrt((2 * dp) / 1000);
        return [
          {
            type: 'numeric',
            statement: `Em um tubo de Venturi, a diferença de pressão medida entre a seção larga e a estreita é de ${dp} Pa para a água. Qual é a velocidade na seção estreita, em m/s? (use ρ = 1000 kg/m³)`,
            value: v,
            explanation: `v = √(2Δp/ρ) = √(2·${dp}/1000) = ${v} m/s.`,
          },
        ];
      },
    },
    {
      id: 'fis-hid-aplicacoes',
      name: 'Aplicações: barragens, sifões e aspiradores',
      description: 'Explicar fenômenos cotidianos com hidrostática e hidrodinâmica.',
      order: 207,
      prerequisites: ['fis-hid-venturi'],
      concepts: [
        ['Barragens', 'a base é mais espessa porque a pressão cresce com a profundidade', 'a base é mais espessa porque o líquido fica mais denso embaixo'],
        ['Sifão', 'transfere líquido para nível mais baixo usando a pressão atmosférica', 'funciona apenas se o tubo estiver mergulhado nos dois lados acima do líquido'],
        ['Aspirador e canudo', 'a diferença de pressão entre o ambiente e a região de baixa pressão empurra o fluido', 'o canudo cria uma força de sucção que puxa o líquido sem pressão atmosférica'],
        ['Vasos comunicantes', 'em um mesmo líquido, a superfície se nivelha em recipientes ligados', 'a superfície fica mais alta no recipiente mais estreito'],
      ],
      apps: () => [
        {
          type: 'mc',
          statement: 'O líquido sobe pelo canudo quando se reduz a pressão na boca porque:',
          correct: 'a pressão atmosférica empurra o líquido para dentro do canudo',
          wrong: [
            'a sucção puxa o líquido sem depender da atmosfera',
            'o líquido perde peso dentro do canudo',
            'a gravidade inverte o sentido dentro do canudo',
          ],
          explanation: 'A boca reduz a pressão na extremidade superior; a pressão atmosférica maior sobre a superfície livre empurra o líquido para cima.',
        },
      ],
    },
    {
      id: 'fis-hid-hidrometro',
      name: 'Densímetros e densidade relativa',
      description: 'Interpretar a leitura de densímetros e sua aplicação em líquidos.',
      order: 208,
      prerequisites: ['fis-hid-aplicacoes'],
      concepts: [
        ['Densímetro', 'flutua com volume submerso inversamente proporcional à densidade do líquido', 'afunda mais em líquidos mais densos, pois é mais pesado'],
        ['Densidade relativa', 'compara a densidade de um líquido com a da água', 'é a massa total do líquido em gramas'],
        ['Leitura do densímetro', 'quanto maior a densidade do líquido, menor a parte submersa do instrumento', 'quanto maior a densidade, maior a parte submersa'],
        ['Aplicação em baterias e leite', 'a densidade indica estado de carga da bateria e adulteração do leite', 'a densidade indica apenas a temperatura do líquido'],
      ],
      apps: () => [
        {
          type: 'tf',
          statement: 'Um densímetro afunda mais em um líquido menos denso.',
          answer: true,
          explanation: 'Para o mesmo peso, o empuxo é menor em líquido menos denso, então é preciso deslocar mais volume para equilibrar.',
        },
      ],
    },
  ],
};
