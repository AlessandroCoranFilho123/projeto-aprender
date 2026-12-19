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
      apps: ({ randint }) => {
        const F1 = randint(50, 100);
        const F2 = randint(10, 40);
        const R = F1 - F2;
        return [
          {
            type: 'tf',
            statement: 'A força é uma grandeza escalar, medida apenas por seu módulo.',
            answer: false,
            explanation: 'Força é uma grandeza vetorial: tem módulo, direção e sentido, e por isso se representa por setas.',
          },
          {
            type: 'numeric',
            statement: `Duas forças de ${F1} N e ${F2} N atuam em sentidos opostos sobre um corpo. Qual é o módulo da força resultante, em newtons?`,
            value: R,
            explanation: `Sentidos opostos: R = ${F1} - ${F2} = ${R} N.`,
          },
          {
            type: 'mc',
            statement: 'Em um diagrama de corpo livre, o que deve ser representado?',
            correct: 'apenas as forças que atuam sobre o corpo analisado',
            wrong: [
              'também as forças que o corpo exerce sobre outros corpos',
              'apenas o peso do corpo',
              'as forças atuantes e os pares de reação, misturados no mesmo corpo',
            ],
            explanation: 'O diagrama isola o corpo: nele entram só as forças exercidas sobre ele por agentes externos, não as que ele exerce em outros corpos.',
          },
        ];
      },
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
      apps: ({ randint, pick }) => {
        const m = randint(2, 20);
        const a = randint(2, 10);
        const F = m * a;
        const a2 = randint(2, 10);
        const m2 = pick([2, 4, 5, 10]);
        const F2 = m2 * a2;
        return [
          {
            type: 'numeric',
            statement: `Uma força resultante constante age sobre um corpo de massa ${m} kg e produz aceleração de ${a} m/s². Qual é o módulo da força resultante, em newtons?`,
            value: F,
            explanation: `F = m a = ${m}·${a} = ${F} N.`,
          },
          {
            type: 'numeric',
            statement: `Uma força resultante de ${F2} N age sobre um corpo de ${m2} kg. Qual é a aceleração produzida, em m/s²?`,
            value: a2,
            explanation: `a = F/m = ${F2}/${m2} = ${a2} m/s².`,
          },
          {
            type: 'mc',
            statement: 'Uma patinadora empurra a parede e se afasta dela. Qual é a explicação correta pela terceira lei de Newton?',
            correct: 'a parede exerce sobre a patinadora uma força de mesmo módulo e sentido oposto à que ela aplicou',
            wrong: [
              'a patinadora é empurrada porque a parede tem mais massa',
              'a força que a patinadora faz na parede age sobre ela mesma, por inércia',
              'não há força sobre a patinadora: ela só mantém o movimento porque não há atrito',
            ],
            explanation: 'Ação e reação atuam em corpos diferentes, com mesmo módulo, mesma direção e sentidos opostos: a força da parede sobre a patinadora é o par oposto à força dela sobre a parede.',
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
          {
            type: 'numeric',
            statement: `Um corpo pesa ${P} N na superfície da Terra. Qual é a sua massa, em quilogramas? (use g = 10 m/s²)`,
            value: m,
            explanation: `P = m g, logo m = P/g = ${P}/10 = ${m} kg.`,
          },
          {
            type: 'mc',
            statement: 'Um livro está em repouso sobre uma mesa horizontal. A força normal exercida pela mesa:',
            correct: 'equilibra o peso do livro, com mesmo módulo e sentido oposto',
            wrong: [
              'é o par de ação e reação do peso, atuando no mesmo corpo',
              'é sempre maior que o peso para sustentar o livro',
              'só existe se o livro estiver acelerado',
            ],
            explanation: 'Em repouso na horizontal, N = P. Normal e peso não formam par ação-reação: ambos atuam no livro, enquanto o par do peso é a atração do livro sobre a Terra.',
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
          {
            type: 'numeric',
            statement: `Um bloco desce um plano inclinado de 30° sem atrito. Qual é a sua aceleração, em m/s²? (use g = 10 m/s²)`,
            value: 5,
            explanation: `a = g sen30° = 10·0,5 = 5 m/s²; a massa não influencia.`,
          },
          {
            type: 'mc',
            statement: 'Em um plano inclinado sem atrito, a aceleração de descida de um bloco depende de:',
            correct: 'g e do ângulo θ, mas não da massa do bloco',
            wrong: [
              'da massa do bloco, pois corpos mais pesados descem mais rápido',
              'apenas da massa do bloco',
              'do coeficiente de atrito, mesmo quando não há atrito',
            ],
            explanation: 'A componente do peso é m g senθ, e a segunda lei dá m a = m g senθ, logo a = g senθ: a massa se cancela.',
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
      apps: ({ pick, randint, decimal }) => {
        const mu = pick([0.2, 0.4, 0.5]);
        const m = pick([5, 10, 20]);
        const fat = mu * m * 10;
        const F = randint(5, 30);
        return [
          {
            type: 'numeric',
            statement: `Um bloco de ${m} kg desliza sobre uma superfície horizontal com coeficiente de atrito cinético ${String(mu).replace('.', ',')}. Qual é o módulo da força de atrito cinético, em newtons? (use g = 10 m/s²)`,
            value: fat,
            explanation: `N = m g = ${m}·10 = ${m * 10} N; f_at = μN = ${String(mu).replace('.', ',')}·${m * 10} = ${fat} N.`,
          },
          {
            type: 'numeric',
            statement: `Um bloco em repouso é empurrado horizontalmente com ${F} N e não se move. Qual é o módulo da força de atrito estático que age sobre ele, em newtons?`,
            value: F,
            explanation: `Enquanto não escorrega, o atrito estático equilibra a força aplicada: f_e = ${F} N (desde que não ultrapasse o limite μ_e N).`,
          },
          {
            type: 'mc',
            statement: 'Um caixote pesado permanece parado quando empurrado com força pequena. Isso ocorre porque:',
            correct: 'o atrito estático cresce até se equiparar à força aplicada, dentro do limite μe N',
            wrong: [
              'a força aplicada é sempre menor que o peso',
              'o atrito cinético é maior que o estático',
              'não há atrito enquanto o corpo não se move',
            ],
            explanation: 'O atrito estático é uma força variável de 0 até μe N: ele iguala a força aplicada enquanto o corpo não escorrega.',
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
        ['Equilíbrio estático de um ponto material', 'corpo em repouso e com resultante de forças nula', 'corpo em movimento uniforme, que não é equilíbrio estático'],
        ['Equilíbrio dinâmico', 'corpo em movimento com velocidade constante e resultante nula', 'corpo parado sob ação de forças que se anulam parcialmente'],
        ['Resultante', 'soma vetorial de todas as forças que atuam no corpo', 'força de maior módulo entre as forças aplicadas'],
      ],
      formulas: ['$\\sum \\vec{F} = 0$'],
      apps: ({ randint }) => {
        const F1 = randint(10, 50);
        const F2 = randint(10, 50);
        return [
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
          {
            type: 'numeric',
            statement: `Três forças colineares atuam sobre um corpo em equilíbrio: duas apontam para a direita, de ${F1} N e ${F2} N, e uma aponta para a esquerda. Qual é o módulo da terceira força, em newtons?`,
            value: F1 + F2,
            explanation: `Em equilíbrio, a resultante é nula: a força para a esquerda deve valer ${F1} + ${F2} = ${F1 + F2} N.`,
          },
          {
            type: 'mc',
            statement: 'Um corpo está em equilíbrio dinâmico quando:',
            correct: 'se move com velocidade vetorial constante, sob resultante nula',
            wrong: [
              'está em repouso absoluto',
              'tem aceleração crescente, mas velocidade nula',
              'possui apenas forças conservativas atuando',
            ],
            explanation: 'Equilíbrio dinâmico é velocidade constante (inclusive diferente de zero) com aceleração nula, portanto resultante nula.',
          },
        ];
      },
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
      apps: ({ pick }) => {
        const mu = pick([0.25, 0.5, 0.75]);
        const a = 10 * (0.6 - mu * 0.8);
        return [
          {
            type: 'tf',
            statement: 'O ângulo limite de escorregamento em um plano inclinado depende da massa do bloco.',
            answer: false,
            explanation: 'No ângulo limite, m g senθ = μ m g cosθ; a massa se cancela e resta tanθ = μ.',
          },
          {
            type: 'numeric',
            statement: `Um bloco desce um plano inclinado de 37° (sen 37° = 0,6; cos 37° = 0,8) com coeficiente de atrito cinético ${String(mu).replace('.', ',')}. Qual é a aceleração do bloco, em m/s²? (use g = 10 m/s²)`,
            value: a,
            explanation: `a = g(senθ - μ cosθ) = 10(0,6 - ${String(mu).replace('.', ',')}·0,8) = ${a} m/s².`,
          },
          {
            type: 'mc',
            statement: 'Quando um bloco sobe um plano inclinado com atrito, a força de atrito:',
            correct: 'aponta para baixo do plano, oposta ao movimento',
            wrong: [
              'aponta para cima do plano, no sentido do movimento',
              'é nula porque o bloco já está em movimento',
              'aponta para o centro da Terra, somando-se ao peso',
            ],
            explanation: 'O atrito cinético se opõe ao deslizamento: subindo o plano, ele aponta para baixo do plano, somando-se à componente do peso na desaceleração.',
          },
        ];
      },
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
        const pend = randint(2, 20);
        const carga = pick([60, 100, 120]);
        return [
          {
            type: 'numeric',
            statement: `Dois blocos de massas ${m1} kg e ${m2} kg, ligados por uma corda ideal, são puxados por uma força horizontal de ${F} N sobre uma superfície sem atrito. Qual é a aceleração do conjunto, em m/s²?`,
            value: a,
            explanation: `a = F/(m₁ + m₂) = ${F}/${total} = ${a} m/s².`,
          },
          {
            type: 'numeric',
            statement: `Um corpo de ${pend} kg está pendurado em repouso por uma corda ideal. Qual é a tração na corda, em newtons? (use g = 10 m/s²)`,
            value: pend * 10,
            explanation: `Em repouso, T = P = m g = ${pend}·10 = ${pend * 10} N.`,
          },
          {
            type: 'mc',
            statement: `Uma polia móvel ideal sustenta uma carga de ${carga} N usando dois segmentos de corda. Qual é o esforço necessário para mantê-la em equilíbrio?`,
            correct: `${carga / 2} N, pois dois segmentos dividem a carga`,
            wrong: [
              `${carga} N, pois a polia não altera a força`,
              `${carga * 2} N, pois a força é multiplicada`,
              '0 N, pois a carga se sustenta sozinha',
            ],
            explanation: `Cada segmento de corda sustenta metade da carga: F = ${carga}/2 = ${carga / 2} N. A polia móvel troca força por deslocamento, mas não muda o trabalho.`,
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
      apps: ({ pick, decimal }) => {
        const R = pick([10, 20, 50]);
        const v = pick([10, 20]);
        const m = pick([1, 2, 5]);
        const Fc = (m * v * v) / R;
        const [mu, Rc] = pick([[0.2, 50], [0.5, 20]]);
        return [
          {
            type: 'numeric',
            statement: `Um carrinho de ${m} kg percorre uma curva circular de raio ${R} m a ${v} m/s. Qual é o módulo da força centrípeta, em newtons?`,
            value: Fc,
            explanation: `F_c = m v²/R = ${m}·${v}²/${R} = ${Fc} N.`,
          },
          {
            type: 'numeric',
            statement: `Um carro faz uma curva plana de raio ${Rc} m com coeficiente de atrito estático ${decimal(mu)}. Qual é a velocidade máxima sem derrapar, em m/s? (use g = 10 m/s²)`,
            value: Math.sqrt(mu * Rc * 10),
            explanation: `v_max = √(μ R g) = √(${decimal(mu)}·${Rc}·10) = √${mu * Rc * 10} = ${decimal(Math.sqrt(mu * Rc * 10))} m/s.`,
          },
          {
            type: 'mc',
            statement: 'Em uma curva inclinada, a componente da normal que aponta para o centro da curva:',
            correct: 'ajuda a fornecer a força centrípeta, reduzindo a dependência do atrito',
            wrong: [
              'anula a força centrípeta',
              'aumenta a normal, mas não influencia a centrípeta',
              'substitui o peso na direção vertical',
            ],
            explanation: 'A normal é perpendicular à pista inclinada e sua componente horizontal aponta para o centro, somando-se ao atrito na resultante centrípeta.',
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
        const k1 = randint(2, 10) * 10;
        const k2 = randint(2, 10) * 10;
        return [
          {
            type: 'numeric',
            statement: `Uma mola de constante elástica ${k} N/m é distendida em ${String(x).replace('.', ',')} m. Qual é o módulo da força elástica, em newtons?`,
            value: F,
            explanation: `F = k x = ${k}·${String(x).replace('.', ',')} = ${F} N.`,
          },
          {
            type: 'numeric',
            statement: `Duas molas de constantes ${k1} N/m e ${k2} N/m são associadas em paralelo. Qual é a constante elástica equivalente, em N/m?`,
            value: k1 + k2,
            explanation: `Em paralelo as constantes se somam: k_eq = ${k1} + ${k2} = ${k1 + k2} N/m.`,
          },
          {
            type: 'mc',
            statement: 'Em uma associação de molas em série, a constante equivalente é:',
            correct: 'menor que a menor das constantes, pois a associação é menos rígida',
            wrong: [
              'a soma das constantes',
              'igual à média das constantes',
              'maior que a maior das constantes',
            ],
            explanation: 'Em série, 1/k_eq = 1/k₁ + 1/k₂, então k_eq é menor que qualquer uma das molas individuais.',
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
          {
            type: 'numeric',
            statement: `Uma pessoa de ${m} kg está em um elevador cujo cabo se rompeu e que cai com aceleração igual a g. Qual é a força normal do piso sobre ela, em newtons?`,
            value: 0,
            explanation: `N = m(g - a) com a = g, logo N = ${m}·(10 - 10) = 0 N: a pessoa e o piso caem juntos.`,
          },
          {
            type: 'mc',
            statement: 'Uma pessoa sente-se mais leve dentro de um elevador que:',
            correct: 'acelera para baixo, pois N = m(g - a)',
            wrong: [
              'acelera para cima, pois N = m(g + a)',
              'sobe em velocidade constante',
              'está parado no andar térreo',
            ],
            explanation: 'A normal sentida vale N = m(g - a) quando a aceleração aponta para baixo; acelerando para cima, N = m(g + a) e a sensação é de peso maior.',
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
        const [mm, mp] = pick([[4, 1], [8, 2], [6, 4]]);
        const am = (mp * 10) / (mm + mp);
        return [
          {
            type: 'numeric',
            statement: `Em uma máquina de Atwood, corpos de ${m1} kg e ${m2} kg estão pendurados por uma polia ideal. Qual é o módulo da aceleração dos corpos, em m/s²? (use g = 10 m/s²)`,
            value: a,
            explanation: `a = (m₁ - m₂)g/(m₁ + m₂) = (${m1} - ${m2})·10/${m1 + m2} = ${a} m/s².`,
          },
          {
            type: 'numeric',
            statement: `Um bloco de ${mm} kg apoia-se em uma mesa sem atrito, ligado por uma corda ideal a outro de ${mp} kg pendurado na borda. Qual é a aceleração do sistema, em m/s²? (use g = 10 m/s²)`,
            value: am,
            explanation: `a = m_p g/(m_m + m_p) = ${mp}·10/(${mm} + ${mp}) = ${am} m/s².`,
          },
          {
            type: 'mc',
            statement: 'Na máquina de Atwood, se os dois corpos pendurados têm massas iguais, o sistema:',
            correct: 'fica em equilíbrio ou em velocidade constante, pois a resultante é nula',
            wrong: [
              'acelera com a = g',
              'acelera com a = g/2',
              'oscila permanentemente em torno da polia',
            ],
            explanation: 'Com m1 = m2, a fórmula a = (m1 - m2)g/(m1 + m2) dá a = 0: os pesos se equilibram e o movimento, se houver, é uniforme.',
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
        {
          type: 'mc',
          statement: 'Um paraquedista atinge a velocidade terminal quando:',
          correct: 'a resistência do ar iguala o peso e a aceleração resultante se anula',
          wrong: [
            'a velocidade é máxima e a aceleração continua igual a g',
            'o peso desaparece durante a queda',
            'a resistência do ar é máxima e continua crescendo com a velocidade',
          ],
          explanation: 'Na velocidade terminal, P = F_arrasto, a resultante é nula e a velocidade para de crescer; a aceleração é zero, não g.',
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
        const tr = pick([0.5, 1, 2]);
        const dr = v * tr;
        return [
          {
            type: 'numeric',
            statement: `Um carro a ${v} m/s freia até parar com desaceleração constante de ${a} m/s². Qual é a distância de frenagem, em metros?`,
            value: d,
            explanation: `Torricelli: 0 = v² - 2 a d, logo d = v²/(2a) = ${v * v}/${2 * a} = ${d} m.`,
          },
          {
            type: 'numeric',
            statement: `Um motorista a ${v} m/s leva ${String(tr).replace('.', ',')} s para reagir antes de acionar o freio. Que distância percorre nesse tempo de reação, em metros?`,
            value: dr,
            explanation: `d_r = v·t_r = ${v}·${String(tr).replace('.', ',')} = ${dr} m.`,
          },
          {
            type: 'mc',
            statement: 'Em uma curva, a velocidade máxima segura sem derrapar:',
            correct: 'aumenta com o raio da curva e com o coeficiente de atrito',
            wrong: [
              'aumenta com o raio, mas diminui com o atrito',
              'não depende do raio da curva',
              'é maior quanto menor o raio da curva',
            ],
            explanation: 'v_max = √(μ R g): cresce com μ e com R. Curvas mais fechadas (R menor) exigem velocidade menor.',
          },
        ];
      },
    },
  ],
};
