export default {
  discipline: 'physics',
  subject: 'astronomia-e-ceu',
  orderIndex: 22,
  title: 'Astronomia e fenômenos do céu',
  description: 'Trilha completa de astronomia e fenômenos do céu, do básico ao intermediário.',
  context: 'Da esfera celeste às galáxias distantes, a astronomia aplica gravitação, óptica e termodinâmica para explicar o céu observável.',
  resources: [
    { title: 'Wikipédia — Astronomia', url: 'https://pt.wikipedia.org/wiki/Astronomia', kind: 'article' },
    { title: 'Wikipédia — Esfera celeste', url: 'https://pt.wikipedia.org/wiki/Esfera_celeste', kind: 'article' },
    { title: 'Wikipédia — Sistema Solar', url: 'https://pt.wikipedia.org/wiki/Sistema_Solar', kind: 'article' },
  ],
  skills: [
    {
      id: 'fis-ast-esfera-celeste',
      name: 'Esfera celeste e coordenadas',
      description: 'Localizar astros usando horizonte, zênite e coordenadas celestes.',
      order: 101,
      prerequisites: [],
      concepts: [
        ['Esfera celeste', 'esfera imaginária de raio arbitrário centrada no observador, onde se projetam os astros', 'superfície física sólida em que as estrelas estão fixas'],
        ['Horizonte', 'círculo máximo que separa a parte visível do céu da parte abaixo do observador', 'linha que passa pelos polos celestes e pelo zênite'],
        ['Zênite', 'ponto da esfera celeste diretamente acima do observador', 'ponto diretamente abaixo do observador, no nadir'],
        ['Coordenadas celestes', 'sistemas como altitude-azimute ou ascensão reta e declinação para localizar astros', 'posições fixas no espaço medidas apenas em quilômetros'],
      ],
      apps: () => [
        {
          type: 'tf',
          statement: 'O zênite é o ponto da esfera celeste diretamente sobre o observador.',
          answer: true,
          explanation: 'A vertical do lugar corta a esfera celeste em dois pontos: zênite, acima, e nadir, abaixo.',
        },
      ],
    },
    {
      id: 'fis-ast-movimento-aparente-sol',
      name: 'Movimento aparente do Sol',
      description: 'Explicar nascer e pôr do Sol, meio-dia solar e variações anuais.',
      order: 102,
      prerequisites: ['fis-ast-esfera-celeste'],
      concepts: [
        ['Movimento aparente do Sol', 'o Sol parece nascer no leste e se pôr no oeste por causa da rotação da Terra', 'é o Sol que orbita a Terra a cada 24 horas'],
        ['Meio-dia solar', 'momento em que o Sol cruza o meridiano local, com a sombra mais curta do dia', 'momento em que o Sol está mais distante do horizonte, sempre às 12 horas do relógio oficial'],
        ['Analema', 'curva em forma de oito que registra a posição do Sol no mesmo horário ao longo do ano', 'linha reta que o Sol percorre a cada dia'],
        ['Solstícios e equinócios', 'marcam extremos e igualdade dos dias, com a posição do nascer do Sol variando no ano', 'o Sol nasce sempre exatamente no mesmo ponto do horizonte durante o ano'],
      ],
      apps: () => [
        {
          type: 'tf',
          statement: 'O Sol nasce no leste por causa da rotação da Terra de oeste para leste.',
          answer: true,
          explanation: 'A Terra gira de oeste para leste, por isso os astros parecem se mover de leste para oeste no céu.',
        },
      ],
    },
    {
      id: 'fis-ast-estacoes',
      name: 'Estações do ano',
      description: 'Relacionar inclinação do eixo, solstícios e equinócios às estações.',
      order: 103,
      prerequisites: ['fis-ast-movimento-aparente-sol'],
      concepts: [
        ['Estações do ano', 'causadas pela inclinação do eixo terrestre, com a luz solar variando ao longo do ano', 'causadas pela distância variável entre Terra e Sol ao longo da órbita'],
        ['Inclinação do eixo terrestre', 'cerca de 23,5° em relação à perpendicular ao plano orbital', 'cerca de 90° em relação ao plano orbital, causando dias iguais'],
        ['Solstício', 'quando a luz solar incide mais obliquamente em um hemisfério, com dias mais longos ou curtos', 'quando o dia e a noite têm exatamente a mesma duração'],
        ['Equinócio', 'quando dia e noite têm durações iguais, com o Sol sobre o equador celeste', 'quando um hemisfério recebe o máximo de luz e o outro o mínimo'],
      ],
      apps: () => [
        {
          type: 'tf',
          statement: 'As estações são causadas principalmente pela inclinação do eixo terrestre.',
          answer: true,
          explanation: 'A inclinação muda o ângulo de incidência e a duração do dia ao longo do ano; a distância Terra-Sol não é o fator principal.',
        },
      ],
    },
    {
      id: 'fis-ast-lua-fases',
      name: 'Lua: fases e eclipses',
      description: 'Distinguir fases de eclipses e prever alinhamentos.',
      order: 104,
      prerequisites: ['fis-ast-estacoes'],
      concepts: [
        ['Fases da Lua', 'resultam do ângulo entre Sol, Terra e Lua, não da sombra da Terra', 'causadas pela sombra da Terra projetada na Lua a cada fase'],
        ['Lua nova', 'fase em que a face visível não é iluminada, com a Lua entre Terra e Sol', 'fase em que a Lua está oposta ao Sol, totalmente iluminada'],
        ['Lua cheia', 'fase em que a face visível está totalmente iluminada, com a Lua oposta ao Sol', 'fase em que a Lua está entre a Terra e o Sol, invisível'],
        ['Eclipses', 'ocorrem quando Sol, Terra e Lua se alinham: solar na Lua nova, lunar na cheia', 'ocorrem em toda lua cheia e nova, sem depender da órbita inclinada'],
      ],
      apps: () => [
        {
          type: 'tf',
          statement: 'Um eclipse solar só pode ocorrer na fase de Lua nova.',
          answer: true,
          explanation: 'O eclipse solar exige a Lua entre Sol e Terra, o que corresponde à Lua nova (e alinhada ao plano da órbita).',
        },
      ],
    },
    {
      id: 'fis-ast-sistema-solar',
      name: 'Sistema solar e escalas',
      description: 'Reconhecer componentes do sistema solar e usar a unidade astronômica.',
      order: 105,
      prerequisites: ['fis-ast-lua-fases'],
      concepts: [
        ['Escala do sistema solar', 'unidades astronômicas medem distâncias; 1 UA é a distância média Terra-Sol', '1 UA é a distância da Terra à Lua, de cerca de 400 mil km'],
        ['Planetas rochosos', 'Mercúrio, Vênus, Terra e Marte, menores e mais próximos do Sol', 'Júpiter, Saturno, Urano e Netuno, os mais próximos do Sol'],
        ['Gigantes gasosos', 'Júpiter, Saturno, Urano e Netuno, maiores e mais distantes', 'os quatro planetas mais próximos do Sol'],
        ['Cinturão de asteroides', 'entre Marte e Júpiter, contém muitos corpos rochosos', 'além de Netuno, sendo a origem dos cometas periódicos'],
      ],
      apps: () => [
        {
          type: 'tf',
          statement: 'A Unidade Astronômica (UA) é a distância média entre a Terra e o Sol.',
          answer: true,
          explanation: '1 UA ≈ 150 milhões de km, usada principalmente para distâncias dentro do sistema solar.',
        },
      ],
    },
    {
      id: 'fis-ast-estrelas-brilho',
      name: 'Brilho e magnitude das estrelas',
      description: 'Distinguir magnitude aparente, absoluta e luminosidade.',
      order: 106,
      prerequisites: ['fis-ast-sistema-solar'],
      concepts: [
        ['Magnitude aparente', 'medida do brilho recebido na Terra; valores menores indicam mais brilho', 'medida do tamanho real da estrela em quilômetros'],
        ['Magnitude absoluta', 'medida do brilho intrínseco a uma distância padrão', 'brilho aparente medido da Terra, sem corrigir a distância'],
        ['Luminosidade', 'potência total irradiada pela estrela, em watts', 'brilho aparente multiplicado pela massa da estrela'],
        ['Escala de magnitudes', 'cada diferença de 5 magnitudes equivale a um fator 100 em brilho', 'cada magnitude equivale a um fator 100 em brilho'],
      ],
      apps: () => [
        {
          type: 'tf',
          statement: 'Uma estrela de magnitude aparente menor aparece mais brilhante no céu.',
          answer: true,
          explanation: 'A escala de magnitudes é invertida: quanto menor o número, maior o brilho aparente.',
        },
      ],
    },
    {
      id: 'fis-ast-kepler-aplicado',
      name: 'Leis de Kepler aplicadas',
      description: 'Usar T² ∝ a³ e as leis das órbitas elípticas e das áreas.',
      order: 201,
      prerequisites: ['fis-ast-estrelas-brilho'],
      concepts: [
        ['Terceira lei de Kepler', '$\\frac{T^2}{a^3} = constante$ para corpos orbitando o mesmo centro', '$T^2 a^3 = constante$, multiplicando em vez de dividir'],
        ['Órbitas elípticas', 'o Sol ocupa um dos focos, com a distância variando ao longo do ano', 'o Sol ocupa o centro exato da elipse, equidistante de todos os pontos'],
        ['Segunda lei de Kepler', 'o raio vetor varre áreas iguais em tempos iguais, com velocidade maior no periélio', 'o planeta se move com velocidade constante em toda a órbita'],
        ['Periélio e afélio', 'pontos de menor e maior distância ao Sol, com máxima e mínima velocidade', 'pontos de maior e menor velocidade, com distância constante'],
      ],
      formulas: ['$\\frac{T^2}{a^3} = constante$'],
      apps: ({ pick }) => {
        const a = pick([1, 4, 9, 16]);
        const T = Math.sqrt(a * a * a);
        return [
          {
            type: 'numeric',
            statement: `Um asteroide orbita o Sol com semieixo maior de ${a} UA. Qual é o período orbital, em anos? (use T² = a³, com T em anos e a em UA)`,
            value: T,
            explanation: `T = √(a³) = √(${a}³) = √${a * a * a} = ${T} anos.`,
          },
        ];
      },
    },
    {
      id: 'fis-ast-gravitacao-orbital',
      name: 'Gravitação e velocidade orbital',
      description: 'Relacionar gravitação, velocidade orbital, escape e órbitas especiais.',
      order: 202,
      prerequisites: ['fis-ast-kepler-aplicado'],
      concepts: [
        ['Velocidade orbital', '$v = \\sqrt{\\frac{G M}{r}}$ para órbita circular', '$v = \\sqrt{G M r}$, multiplicando pelo raio'],
        ['Força gravitacional como centrípeta', 'a gravidade fornece a força centrípeta da órbita: $\\frac{G M m}{r^2} = \\frac{m v^2}{r}$', 'a centrípeta é independente da gravitacional na órbita'],
        ['Velocidade de escape', '$v_{esc} = \\sqrt{\\frac{2GM}{r}}$, cerca de 11,2 km/s na Terra', '$v_{esc} = \\sqrt{\\frac{GM}{r}}$, igual à orbital'],
        ['Órbita geoestacionária', 'período de 24 h sobre o equador, com satélite parado em relação ao solo', 'órbita de 90 minutos usada por todos os satélites de comunicação'],
      ],
      formulas: ['$v = \\sqrt{\\frac{G M}{r}}$'],
      apps: () => [
        {
          type: 'tf',
          statement: 'A velocidade orbital de um satélite diminui quando aumenta o raio da órbita.',
          answer: true,
          explanation: 'v = √(GM/r): a velocidade é inversamente proporcional à raiz do raio orbital.',
        },
      ],
    },
    {
      id: 'fis-ast-distancias',
      name: 'Distâncias astronômicas',
      description: 'Usar ano-luz, UA e parsec e interpretar o passado da luz.',
      order: 203,
      prerequisites: ['fis-ast-gravitacao-orbital'],
      concepts: [
        ['Ano-luz', 'distância percorrida pela luz em um ano, cerca de 9,5 trilhões de km', 'tempo que a luz leva para chegar ao Sol, de 8 minutos'],
        ['Unidade astronômica', 'distância média Terra-Sol, cerca de 150 milhões de km', 'distância da Terra à estrela mais próxima'],
        ['Parsec', 'cerca de 3,26 anos-luz, usada em astronomia estelar', 'cerca de 1 ano-luz, definida pelo tempo de viagem'],
        ['Olhar para o passado', 'ver um astro distante é ver como ele era quando a luz partiu', 'ver o astro como ele é agora, em tempo real'],
      ],
      formulas: ['$d = v \\Delta t$'],
      apps: ({ randint }) => {
        const t = randint(1, 10);
        const d = 300000 * t;
        return [
          {
            type: 'numeric',
            statement: `Um pulso de luz leva ${t} s para ir da Terra à Lua. Com v = 300000 km/s, qual é a distância, em quilômetros?`,
            value: d,
            explanation: `d = v·Δt = 300000·${t} = ${d} km.`,
          },
        ];
      },
    },
    {
      id: 'fis-ast-radiacao-estelar',
      name: 'Radiação e corpo negro',
      description: 'Relacionar temperatura, cor e potência emitida por estrelas.',
      order: 204,
      prerequisites: ['fis-ast-distancias'],
      concepts: [
        ['Lei de Wien', 'o comprimento de onda de máximo obedece $\\lambda_{max} T = b$, constante', 'o comprimento de onda máximo cresce com a temperatura, em vez de diminuir'],
        ['Lei de Stefan-Boltzmann', 'a potência emitida é proporcional a $T^4$ e à área', 'potência proporcional a T, linearmente'],
        ['Cor das estrelas', 'estrelas quentes são azuis e frias são avermelhadas', 'estrelas vermelhas são as mais quentes, pois o vermelho indica fogo intenso'],
        ['Corpo negro', 'emissor e absorvedor ideal, cujo espectro depende só da temperatura', 'objeto que não emite radiação, por ser negro'],
      ],
      formulas: ['$\\lambda_{max} T = b$', '$P = \\sigma A T^4$'],
      apps: () => [
        {
          type: 'tf',
          statement: 'Quanto maior a temperatura de uma estrela, menor o comprimento de onda do pico de emissão.',
          answer: true,
          explanation: 'Pela lei de Wien, λ_max = b/T: temperatura e comprimento de onda máximo são inversamente proporcionais.',
        },
      ],
    },
    {
      id: 'fis-ast-expansao-universo',
      name: 'Expansão do universo',
      description: 'Aplicar Hubble, desvio para o vermelho e o modelo do Big Bang.',
      order: 205,
      prerequisites: ['fis-ast-radiacao-estelar'],
      concepts: [
        ['Lei de Hubble', '$v = H_0 d$, com a velocidade de afastamento proporcional à distância', '$v = d/H_0$, invertendo a relação'],
        ['Desvio para o vermelho', 'a luz de galáxias distantes se desloca para comprimentos de onda maiores', 'desvio para o azul, indicando aproximação das galáxias distantes'],
        ['Expansão do espaço', 'galáxias se afastam porque o espaço entre elas se expande, não porque viajam pelo espaço', 'as galáxias se movem como projéteis dentro de um espaço fixo'],
        ['Big Bang', 'modelo em que o universo era mais quente e denso no passado e se expandiu', 'explosão que ocorreu apenas em um ponto com matéria se movendo em espaço vazio fixo'],
      ],
      formulas: ['$v = H_0 d$'],
      apps: () => [
        {
          type: 'tf',
          statement: 'O desvio para o vermelho de galáxias distantes é evidência da expansão do universo.',
          answer: true,
          explanation: 'O alongamento dos comprimentos de onda indica afastamento crescente com a distância, conforme a lei de Hubble.',
        },
      ],
    },
    {
      id: 'fis-ast-observacao',
      name: 'Observação do céu e telescópios',
      description: 'Comparar refratores e refletores e avaliar aumento e resolução.',
      order: 206,
      prerequisites: ['fis-ast-expansao-universo'],
      concepts: [
        ['Refrator e refletor', 'refrator usa lentes; refletor usa espelho como objetiva', 'refletor usa lente e refrator usa espelho'],
        ['Aumento do telescópio', '$A = \\frac{f_{ob}}{f_{oc}}$', '$A = \\frac{f_{oc}}{f_{ob}}$, invertendo a razão'],
        ['Limite de resolução', 'depende do diâmetro da objetiva e do comprimento de onda', 'depende apenas do aumento da ocular'],
        ['Céu escuro', 'observações melhores longe de luz artificial, com pouca poluição luminosa', 'a poluição luminosa melhora a visibilidade das estrelas fracas'],
      ],
      formulas: ['$A = \\frac{f_{ob}}{f_{oc}}$'],
      apps: ({ pick }) => {
        const fob = pick([400, 600, 1000]);
        const foc = pick([10, 20, 25]);
        const A = fob / foc;
        return [
          {
            type: 'numeric',
            statement: `Um telescópio tem objetiva de ${fob} mm de focal e ocular de ${foc} mm. Qual é o aumento angular? (use A = f_ob/f_oc)`,
            value: A,
            explanation: `A = ${fob}/${foc} = ${A}.`,
          },
        ];
      },
    },
    {
      id: 'fis-ast-mares-navegacao',
      name: 'Marés e navegação',
      description: 'Explicar marés pela gravitação da Lua e do Sol e a orientação por estrelas.',
      order: 207,
      prerequisites: ['fis-ast-observacao'],
      concepts: [
        ['Maré alta e baixa', 'causadas principalmente pela atração gravitacional da Lua e, em menor grau, do Sol', 'causadas pelo vento que empurra a água do mar'],
        ['Marés de sizígia', 'ocorrem em lua nova e cheia, com Sol e Lua alinhados e amplitudes maiores', 'ocorrem nos quartos de lua, quando a amplitude é máxima'],
        ['Marés de quadratura', 'ocorrem nos quartos, com Sol e Lua perpendiculares e amplitudes menores', 'ocorrem na lua cheia, quando as forças se alinham'],
        ['Navegação por estrelas', 'usa posição de astros e referências como o Cruzeiro do Sul para orientação', 'usa apenas o brilho das estrelas para medir distância percorrida'],
      ],
      apps: () => [
        {
          type: 'tf',
          statement: 'As marés de sizígia, em lua nova e cheia, têm maior amplitude.',
          answer: true,
          explanation: 'Com Sol e Lua alinhados, as atrações se somam e produzem marés mais altas e baixas.',
        },
      ],
    },
    {
      id: 'fis-ast-calendario-gps',
      name: 'Calendário, GPS e tempo',
      description: 'Relacionar ano solar, ano bissexto, relógios atômicos e relatividade.',
      order: 208,
      prerequisites: ['fis-ast-mares-navegacao'],
      concepts: [
        ['Ano solar', 'baseado no ciclo das estações, com cerca de 365,24 dias', 'igual a 12 meses lunares exatos, sem ajuste'],
        ['Ano bissexto', 'compensa a fração de aproximadamente 0,24 dia do ano solar', 'existe porque a Terra acelera após cada ano'],
        ['Relógio atômico', 'padrão de tempo de altíssima estabilidade usado em GPS', 'relógio baseado nas fases da Lua, com precisão de minutos'],
        ['Relatividade no GPS', 'relógios a bordo precisam de correções relativísticas para a posição ser precisa', 'o GPS não precisa de correção porque a órbita é estável'],
      ],
      apps: () => [
        {
          type: 'tf',
          statement: 'Satélites de GPS precisam de correções relativísticas nos relógios.',
          answer: true,
          explanation: 'A velocidade orbital e o campo gravitacional mais fraco alteram a marcha dos relógios; sem correção, o erro de posição seria de quilômetros por dia.',
        },
      ],
    },
  ],
};
