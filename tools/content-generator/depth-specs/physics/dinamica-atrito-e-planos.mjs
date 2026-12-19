export default {
  discipline: 'physics',
  subject: 'dinamica-atrito-e-planos',
  orderIndex: 12,
  title: 'Dinâmica, atrito e planos inclinados',
  description: 'Trilha completa de dinâmica, atrito e planos inclinados, do básico ao intermediário.',
  context: 'As leis de Newton explicam por que os corpos aceleram; atrito e planos inclinados mostram como as forças se combinam em situações reais.',
  resources: [
    { title: 'Wikipédia — Atrito', url: 'https://pt.wikipedia.org/wiki/Atrito', kind: 'article' },
    { title: 'Wikipédia — Plano inclinado', url: 'https://pt.wikipedia.org/wiki/Plano_inclinado', kind: 'article' },
    { title: 'Wikipédia — Leis de Newton', url: 'https://pt.wikipedia.org/wiki/Leis_de_Newton', kind: 'article' },
  ],
  skills: [
    {
      id: 'fis-din-forcas-natureza',
      name: 'Tipos de forças e diagrama de corpo livre',
      description: 'Reconhecer forças de contato e à distância e montar diagramas de corpo livre.',
      order: 101,
      prerequisites: [],
      concepts: [
        ['Força', 'interação capaz de alterar o estado de movimento ou deformar um corpo, medida em newtons', 'apenas aquilo que um corpo em movimento possui, como a velocidade'],
        ['Força de contato', 'interação exercida quando os corpos se tocam, como normal, atrito e tração', 'ação à distância que dispensa contato, como a gravidade'],
        ['Força à distância', 'interação entre corpos separados, como peso, força elétrica e magnética', 'força que só existe quando há contato entre as superfícies'],
        ['Diagrama de corpo livre', 'esquema com o corpo isolado e todas as forças aplicadas nele', 'desenho que inclui as forças que o corpo exerce sobre outros'],
      ],
      formulas: ['$\\vec{F}_R = \\sum \\vec{F}$'],
      apps: () => [
        {
          type: 'tf',
          statement: 'A força é uma grandeza escalar, medida apenas por seu módulo.',
          answer: false,
          explanation: 'Força é uma grandeza vetorial: tem módulo, direção e sentido, e por isso se representa por setas.',
        },
      ],
    },
    {
      id: 'fis-din-newton-leis',
      name: 'Leis de Newton aplicadas',
      description: 'Aplicar as três leis de Newton à análise de movimentos e ao conceito de inércia.',
      order: 102,
      prerequisites: ['fis-din-forcas-natureza'],
      concepts: [
        ['Primeira lei de Newton', 'sem força resultante, um corpo permanece em repouso ou em MRU', 'todo corpo em movimento tende naturalmente a parar mesmo sem forças dissipativas'],
        ['Segunda lei de Newton', '$\\vec{F}_R = m \\vec{a}$, com força resultante e aceleração na mesma direção', 'a aceleração é proporcional à massa quando a força é constante'],
        ['Terceira lei de Newton', 'forças de ação e reação têm mesmo módulo, mesma direção e sentidos opostos, em corpos diferentes', 'ação e reação se equilibram no mesmo corpo e por isso se cancelam sempre'],
        ['Inércia', 'propriedade de resistir a mudanças de velocidade, medida pela massa inercial', 'força que o corpo exerce para continuar em movimento'],
      ],
      formulas: ['$\\vec{F}_R = m \\vec{a}$'],
      apps: ({ randint }) => {
        const m = randint(2, 20);
        const a = randint(2, 10);
        const F = m * a;
        return [
          {
            type: 'numeric',
            statement: `Uma força resultante constante age sobre um corpo de massa ${m} kg e produz aceleração de ${a} m/s². Qual é o módulo da força resultante, em newtons?`,
            value: F,
            explanation: `F = m a = ${m}·${a} = ${F} N.`,
          },
        ];
      },
    },
    {
      id: 'fis-din-peso-normal',
      name: 'Peso, normal e tração',
      description: 'Distinguir massa e peso e identificar normal e tração em situações simples.',
      order: 103,
      prerequisites: ['fis-din-newton-leis'],
      concepts: [
        ['Peso', 'força gravitacional $P = m g$ dirigida ao centro da Terra', 'massa do corpo, medida em quilogramas'],
        ['Massa', 'grandeza escalar que mede a inércia, invariável com o local', 'força com que a Terra atrai o corpo, que varia com a gravidade'],
        ['Normal', 'força perpendicular à superfície de contato que impede a interpenetração', 'sempre igual ao peso, mesmo em planos inclinados ou com aceleração vertical'],
        ['Tração', 'força transmitida por corda ou cabo ao longo de sua extensão', 'força que só pode empurrar o corpo preso ao cabo'],
      ],
      formulas: ['$P = m g$'],
      apps: ({ randint }) => {
        const m = randint(5, 80);
        const P = m * 10;
        return [
          {
            type: 'numeric',
            statement: `Qual é o peso, em newtons, de um corpo de massa ${m} kg na superfície da Terra? (use g = 10 m/s²)`,
            value: P,
            explanation: `P = m g = ${m}·10 = ${P} N.`,
          },
        ];
      },
    },
    {
      id: 'fis-din-plano-inclinado',
      name: 'Plano inclinado sem atrito',
      description: 'Decompor o peso em um plano inclinado e calcular a aceleração de descida.',
      order: 104,
      prerequisites: ['fis-din-peso-normal'],
      concepts: [
        ['Decomposição do peso no plano inclinado', '$P_x = P \\sin\\theta$ ao longo do plano e $P_y = P \\cos\\theta$ perpendicular', 'trocar seno e cosseno entre as componentes paralela e perpendicular'],
        ['Normal no plano inclinado', 'perpendicular ao plano e de módulo $m g \\cos\\theta$ sem outras forças nessa direção', 'igual a $m g$ porque o plano não muda a força normal'],
        ['Aceleração no plano sem atrito', '$a = g \\sin\\theta$, independente da massa', 'proporcional à massa, pois corpos mais pesados descem mais rápido'],
        ['Ângulo de inclinação', 'ângulo entre o plano e a horizontal, que determina as componentes do peso', 'ângulo entre o plano e a vertical, igual em todos os casos'],
      ],
      formulas: ['$P_x = m g \\sin\\theta$', '$a = g \\sin\\theta$'],
      apps: ({ randint }) => {
        const m = randint(2, 20);
        const Px = 5 * m;
        return [
          {
            type: 'numeric',
            statement: `Um bloco de ${m} kg está em um plano inclinado de 30° sem atrito. Qual é o módulo da componente do peso ao longo do plano, em newtons? (use g = 10 m/s²)`,
            value: Px,
            explanation: `P_x = m g sen30° = ${m}·10·0,5 = ${Px} N.`,
          },
        ];
      },
    },
    {
      id: 'fis-din-atrito-conceitos',
      name: 'Atrito estático e cinético',
      description: 'Distinguir atrito estático e cinético e usar o coeficiente de atrito.',
      order: 105,
      prerequisites: ['fis-din-plano-inclinado'],
      concepts: [
        ['Atrito estático', 'força que se opõe ao início do escorregamento, com módulo até $\\mu_e N$', 'força sempre igual a $\\mu_e N$, mesmo quando o corpo está em repouso sob força pequena'],
        ['Atrito cinético', 'força oposta ao deslizamento, de módulo aproximadamente $\\mu_c N$', 'força que aumenta com o aumento da velocidade de deslizamento'],
        ['Coeficiente de atrito', 'grandeza adimensional que depende dos materiais e do acabamento das superfícies', 'depende da área de contato macroscópica entre as superfícies'],
        ['Força de atrito', 'resultante tangente à superfície de contato que dissipa energia mecânica', 'força perpendicular à superfície, que equivale à normal'],
      ],
      formulas: ['$f_{at} = \\mu N$'],
      apps: ({ pick }) => {
        const mu = pick([0.2, 0.4, 0.5]);
        const m = pick([5, 10, 20]);
        const fat = mu * m * 10;
        return [
          {
            type: 'numeric',
            statement: `Um bloco de ${m} kg desliza sobre uma superfície horizontal com coeficiente de atrito cinético ${String(mu).replace('.', ',')}. Qual é o módulo da força de atrito cinético, em newtons? (use g = 10 m/s²)`,
            value: fat,
            explanation: `N = m g = ${m}·10 = ${m * 10} N; f_at = μN = ${String(mu).replace('.', ',')}·${m * 10} = ${fat} N.`,
          },
        ];
      },
    },
    {
      id: 'fis-din-equilibrio-corpo',
      name: 'Equilíbrio de um corpo',
      description: 'Reconhecer equilíbrio estático e dinâmico e a condição de resultante nula.',
      order: 106,
      prerequisites: ['fis-din-atrito-conceitos'],
      concepts: [
        ['Equilíbrio de translação', 'resultante das forças nula, com aceleração do centro de massa zero', 'velocidade nula, mesmo quando há aceleração constante'],
        ['Equilíbrio estático', 'corpo em repouso e com resultante de forças nula', 'corpo em movimento uniforme, que não é equilíbrio estático'],
        ['Equilíbrio dinâmico', 'corpo em movimento com velocidade constante e resultante nula', 'corpo parado sob ação de forças que se anulam parcialmente'],
        ['Resultante', 'soma vetorial de todas as forças que atuam no corpo', 'força de maior módulo entre as forças aplicadas'],
      ],
      formulas: ['$\\sum \\vec{F} = 0$'],
      apps: () => [
        {
          type: 'mc',
          statement: 'Um bloco sobe um plano inclinado em linha reta com velocidade constante. Qual é a sua aceleração?',
          correct: 'nula, pois a resultante das forças é nula',
          wrong: [
            'igual a g senθ apontando para baixo do plano',
            'constante e para cima do plano, na direção do movimento',
            'igual a g, independente do plano',
          ],
          explanation: 'Velocidade constante significa aceleração nula, o que exige resultante nula: o atrito e a componente do peso se equilibram com a força aplicada.',
        },
      ],
    },
    {
      id: 'fis-din-atrito-plano-inclinado',
      name: 'Plano inclinado com atrito',
      description: 'Determinar quando um corpo escorrega e calcular a aceleração com atrito cinético.',
      order: 201,
      prerequisites: ['fis-din-equilibrio-corpo'],
      concepts: [
        ['Condição de escorregamento', 'desce se $m g \\sin\\theta > \\mu_e m g \\cos\\theta$, isto é, $\\tan\\theta > \\mu_e$', 'desce sempre que o plano tem qualquer inclinação, independentemente do atrito'],
        ['Aceleração com atrito cinético', '$a = g(\\sin\\theta - \\mu_c \\cos\\theta)$ descendo o plano', '$a = g \\sin\\theta$ somando o atrito à componente do peso'],
        ['Ângulo limite', 'inclinação máxima com equilíbrio estático, dada por $\\tan\\theta = \\mu_e$', 'ângulo em que a normal se anula sobre o plano'],
        ['Atrito em subida', 'aponta para baixo do plano, em sentido contrário ao movimento, quando o corpo sobe', 'aponta no sentido do movimento para ajudar o corpo a subir'],
      ],
      formulas: ['$a = g(\\sin\\theta - \\mu_c \\cos\\theta)$', '$\\tan\\theta_{lim} = \\mu_e$'],
      apps: () => [
        {
          type: 'tf',
          statement: 'O ângulo limite de escorregamento em um plano inclinado depende da massa do bloco.',
          answer: false,
          explanation: 'No ângulo limite, m g senθ = μ m g cosθ; a massa se cancela e resta tanθ = μ.',
        },
      ],
    },
    {
      id: 'fis-din-tensao-polia',
      name: 'Tração, polias e sistemas de corpos',
      description: 'Analisar cordas ideais, polias fixas e móveis e corpos ligados.',
      order: 202,
      prerequisites: ['fis-din-atrito-plano-inclinado'],
      concepts: [
        ['Tração ideal', 'em corda ideal a tração é a mesma ao longo de toda a corda e transmite força', 'a tração é maior no lado da corda que puxa mais, mesmo com corda ideal'],
        ['Polia fixa', 'muda a direção da força, mas não reduz o esforço necessário', 'multiplica por dois a força aplicada, reduzindo o esforço pela metade'],
        ['Polia móvel', 'pode dividir a força necessária pelo número de segmentos de corda que sustentam a carga', 'mantém a força igual e só muda a direção do esforço'],
        ['Sistemas de corpos ligados', 'corpos ligados por corda têm mesma aceleração em módulo quando a corda é inextensível', 'cada corpo tem aceleração independente porque as massas são diferentes'],
      ],
      apps: ({ randint, pick }) => {
        const total = pick([4, 5, 10]);
        const m1 = randint(1, total - 1);
        const m2 = total - m1;
        const a = randint(2, 10);
        const F = a * total;
        return [
          {
            type: 'numeric',
            statement: `Dois blocos de massas ${m1} kg e ${m2} kg, ligados por uma corda ideal, são puxados por uma força horizontal de ${F} N sobre uma superfície sem atrito. Qual é a aceleração do conjunto, em m/s²?`,
            value: a,
            explanation: `a = F/(m₁ + m₂) = ${F}/${total} = ${a} m/s².`,
          },
        ];
      },
    },
    {
      id: 'fis-din-forca-centripeta',
      name: 'Força centrípeta e curvas',
      description: 'Identificar a força centrípeta em curvas planas e inclinadas e calcular a velocidade máxima.',
      order: 203,
      prerequisites: ['fis-din-tensao-polia'],
      concepts: [
        ['Força centrípeta', 'resultante radial, dirigida ao centro, responsável por mudar a direção da velocidade', 'força extra que se soma ao peso e à normal, independente delas'],
        ['Força centrípeta em curvas planas', 'o atrito estático fornece a resultante centrípeta $m v^2/R$', 'a normal é a força centrípeta em pista plana horizontal'],
        ['Velocidade máxima em curva', '$v_{max} = \\sqrt{\\mu R g}$ para curva plana', '$v_{max} = \\mu R g$, esquecendo a raiz'],
        ['Curva inclinada', 'a componente da normal ajuda a fornecer a força centrípeta', 'a inclinação anula a necessidade de atrito em qualquer velocidade'],
      ],
      formulas: ['$F_c = \\frac{m v^2}{R}$', '$v_{max} = \\sqrt{\\mu R g}$'],
      apps: ({ pick }) => {
        const R = pick([10, 20, 50]);
        const v = pick([10, 20]);
        const m = pick([1, 2, 5]);
        const Fc = (m * v * v) / R;
        return [
          {
            type: 'numeric',
            statement: `Um carrinho de ${m} kg percorre uma curva circular de raio ${R} m a ${v} m/s. Qual é o módulo da força centrípeta, em newtons?`,
            value: Fc,
            explanation: `F_c = m v²/R = ${m}·${v}²/${R} = ${Fc} N.`,
          },
        ];
      },
    },
    {
      id: 'fis-din-mola-hooke',
      name: 'Força elástica e Lei de Hooke',
      description: 'Aplicar a Lei de Hooke e analisar associações de molas em série e paralelo.',
      order: 204,
      prerequisites: ['fis-din-forca-centripeta'],
      concepts: [
        ['Lei de Hooke', '$F = k x$ para forças dentro do limite elástico', '$F = k/x$ porque a mola encurta ao ser esticada'],
        ['Constante elástica', 'mede a rigidez da mola, em N/m, e depende do material e da geometria', 'mede a deformação da mola em metros'],
        ['Associação de molas em paralelo', 'constantes se somam: $k_{eq} = k_1 + k_2$', 'constantes se somam em série, e não em paralelo'],
        ['Associação de molas em série', '$1/k_{eq} = 1/k_1 + 1/k_2$', '$k_{eq} = k_1 + k_2$ para molas em série'],
      ],
      formulas: ['$F = k x$'],
      apps: ({ randint, pick }) => {
        const k = randint(2, 10) * 10;
        const x = pick([0.1, 0.2, 0.5]);
        const F = k * x;
        return [
          {
            type: 'numeric',
            statement: `Uma mola de constante elástica ${k} N/m é distendida em ${String(x).replace('.', ',')} m. Qual é o módulo da força elástica, em newtons?`,
            value: F,
            explanation: `F = k x = ${k}·${String(x).replace('.', ',')} = ${F} N.`,
          },
        ];
      },
    },
    {
      id: 'fis-din-peso-aparente',
      name: 'Peso aparente e elevadores',
      description: 'Calcular a normal sentida em elevadores com aceleração vertical.',
      order: 205,
      prerequisites: ['fis-din-mola-hooke'],
      concepts: [
        ['Peso aparente', 'força normal sentida pelo corpo, que difere do peso quando há aceleração vertical', 'peso real do corpo, que muda dentro do elevador'],
        ['Elevador acelerando para cima', '$N = m(g + a)$, maior que o peso', 'a normal diminui, como se o peso da pessoa fosse menor'],
        ['Elevador acelerando para baixo', '$N = m(g - a)$, menor que o peso', 'a normal aumenta, como se o peso da pessoa fosse maior'],
        ['Imponderabilidade aparente', 'N = 0 quando a aceleração para baixo é igual a g', 'N = 0 apenas fora da atmosfera, no espaço'],
      ],
      formulas: ['$N = m(g \\pm a)$'],
      apps: ({ randint, pick }) => {
        const m = randint(2, 10);
        const a = randint(1, 5);
        const sobe = pick([true, false]);
        const N = sobe ? m * (10 + a) : m * (10 - a);
        return [
          {
            type: 'numeric',
            statement: `Uma pessoa de ${m} kg está em um elevador que acelera ${sobe ? 'para cima' : 'para baixo'} a ${a} m/s². Qual é a força normal que o piso exerce sobre ela, em newtons? (use g = 10 m/s²)`,
            value: N,
            explanation: sobe
              ? `N - m g = m a, então N = m(g + a) = ${m}·(10 + ${a}) = ${N} N.`
              : `m g - N = m a, então N = m(g - a) = ${m}·(10 - ${a}) = ${N} N.`,
          },
        ];
      },
    },
    {
      id: 'fis-din-sistemas-ligados',
      name: 'Sistemas de corpos ligados',
      description: 'Resolver sistemas com polias e corpos de massas diferentes.',
      order: 206,
      prerequisites: ['fis-din-peso-aparente'],
      concepts: [
        ['Aceleração comum', 'em corda inextensível, corpos ligados têm acelerações de mesmo módulo ao longo da corda', 'corpos de massas diferentes têm acelerações proporcionais às massas'],
        ['Máquina de Atwood', 'dois corpos pendurados por polia: $a = \\frac{(m_1 - m_2)g}{m_1 + m_2}$', '$a = \\frac{(m_1 + m_2)g}{m_1 - m_2}$ invertendo numerador e denominador'],
        ['Tração no sistema', 'calculada isolando um corpo: $T - m_2 g = m_2 a$', 'sempre igual ao peso do corpo mais pesado'],
        ['Corpo sobre mesa ligado a pendurado', 'a aceleração usa o peso do pendurado dividido pela massa total: $a = \\frac{m_p g}{m_m + m_p}$', 'a aceleração é g porque o pendurado cai livremente'],
      ],
      formulas: ['$a = \\frac{(m_1 - m_2)g}{m_1 + m_2}$'],
      apps: ({ pick }) => {
        const [m1, m2] = pick([[6, 4], [8, 2], [9, 3], [6, 2]]);
        const a = ((m1 - m2) * 10) / (m1 + m2);
        return [
          {
            type: 'numeric',
            statement: `Em uma máquina de Atwood, corpos de ${m1} kg e ${m2} kg estão pendurados por uma polia ideal. Qual é o módulo da aceleração dos corpos, em m/s²? (use g = 10 m/s²)`,
            value: a,
            explanation: `a = (m₁ - m₂)g/(m₁ + m₂) = (${m1} - ${m2})·10/${m1 + m2} = ${a} m/s².`,
          },
        ];
      },
    },
    {
      id: 'fis-din-velocidade-terminal',
      name: 'Resistência do ar e velocidade terminal',
      description: 'Entender a força de arrasto e a velocidade terminal em quedas.',
      order: 207,
      prerequisites: ['fis-din-sistemas-ligados'],
      concepts: [
        ['Força de arrasto', 'oposição do ar que cresce com a velocidade', 'força constante, independente da velocidade'],
        ['Velocidade terminal', 'velocidade em que o peso iguala a resistência do ar e a aceleração se anula', 'velocidade em que o peso se torna maior que a resistência do ar'],
        ['Queda com resistência do ar', 'a aceleração diminui até zero enquanto a velocidade cresce', 'a aceleração permanece igual a g durante toda a queda'],
        ['Dependência da área', 'a velocidade terminal diminui com o aumento da área do paraquedas', 'a velocidade terminal não depende da forma do corpo'],
      ],
      apps: () => [
        {
          type: 'tf',
          statement: 'Ao abrir o paraquedas, a velocidade terminal do paraquedista diminui.',
          answer: true,
          explanation: 'A área e o coeficiente de arrasto aumentam, então a resistência do ar cresce e a nova velocidade terminal é menor.',
        },
      ],
    },
    {
      id: 'fis-din-aplicacoes-veiculos',
      name: 'Aplicações: freios, curvas e segurança',
      description: 'Aplicar dinâmica a frenagem, tempo de reação e segurança viária.',
      order: 208,
      prerequisites: ['fis-din-velocidade-terminal'],
      concepts: [
        ['Distância de frenagem', 'proporcional ao quadrado da velocidade: $d = \\frac{v^2}{2 a}$', 'proporcional à velocidade, dobrando ao dobrar v'],
        ['Tempo de reação', 'distância percorrida antes de o freio atuar, igual a $v \\cdot t_r$', 'tempo em que o carro já está freando com atrito máximo'],
        ['Força de atrito na frenagem', 'é a força que desacelera o veículo: $F = \\mu N$', 'força que empurra o carro no sentido do movimento'],
        ['Segurança em curvas', 'a velocidade segura depende do atrito e do raio: $v_{max} = \\sqrt{\\mu R g}$', 'curvas mais fechadas permitem velocidades maiores'],
      ],
      formulas: ['$d = \\frac{v^2}{2 a}$', '$v_{max} = \\sqrt{\\mu R g}$'],
      apps: ({ pick }) => {
        const v = pick([10, 20]);
        const mu = pick([0.2, 0.5]);
        const a = mu * 10;
        const d = (v * v) / (2 * a);
        return [
          {
            type: 'numeric',
            statement: `Um carro a ${v} m/s freia até parar com desaceleração constante de ${a} m/s². Qual é a distância de frenagem, em metros?`,
            value: d,
            explanation: `Torricelli: 0 = v² - 2 a d, logo d = v²/(2a) = ${v * v}/${2 * a} = ${d} m.`,
          },
        ];
      },
    },
  ],
};
