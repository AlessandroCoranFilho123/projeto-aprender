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
        {
          type: 'mc',
          statement: 'Ao longo de uma noite, as estrelas parecem girar em torno do polo celeste porque:',
          correct: 'a Terra gira em torno do próprio eixo',
          wrong: [
            'as estrelas orbitam a Terra em uma noite',
            'a esfera celeste é sólida e se move fisicamente',
            'o observador se move com a rotação do Sol'
          ],
          explanation: 'O movimento aparente é o inverso da rotação terrestre: a esfera celeste parece girar em torno do eixo do mundo, completando uma volta por dia sideral.',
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
        {
          type: 'mc',
          statement: 'A sombra de um gnômon (haste vertical) é mais curta:',
          correct: 'no meio-dia solar, quando o Sol cruza o meridiano local',
          wrong: [
            'ao nascer do Sol',
            'no pôr do Sol',
            'quando o Sol está no horizonte leste'
          ],
          explanation: 'A sombra é mínima quando o Sol atinge a maior altura do dia, o que ocorre na passagem pelo meridiano local (meio-dia solar).',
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
        {
          type: 'mc',
          statement: 'Em junho, é inverno no hemisfério sul porque:',
          correct: 'o polo sul está inclinado para longe do Sol, recebendo luz mais oblíqua',
          wrong: [
            'a Terra está mais longe do Sol nessa época',
            'o hemisfério sul gira mais devagar',
            'o Sol emite menos luz durante junho'
          ],
          explanation: 'A inclinação do eixo faz o hemisfério sul receber a luz solar mais obliquamente e por menos tempo em junho, enquanto o norte fica voltado ao Sol.',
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
        {
          type: 'mc',
          statement: 'Um eclipse lunar só pode ocorrer:',
          correct: 'na Lua cheia, quando a Terra fica entre o Sol e a Lua',
          wrong: [
            'na Lua nova, quando a Lua fica entre Sol e Terra',
            'em qualquer fase, desde que a noite esteja clara',
            'quando a Lua está no horizonte'
          ],
          explanation: 'No eclipse lunar, a sombra da Terra cobre a Lua, o que exige a Terra entre Sol e Lua: fase cheia, com alinhamento dos três corpos.',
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
        {
          type: 'mc',
          statement: 'A ordem dos planetas rochosos, a partir do Sol, é:',
          correct: 'Mercúrio, Vênus, Terra e Marte',
          wrong: [
            'Vênus, Mercúrio, Marte e Terra',
            'Marte, Terra, Vênus e Mercúrio',
            'Terra, Marte, Mercúrio e Vênus'
          ],
          explanation: 'Os quatro planetas rochosos são os mais internos: Mercúrio, Vênus, Terra e Marte; os gigantes gasosos vêm depois do cinturão de asteroides.',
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
        {
          type: 'mc',
          statement: 'Duas estrelas têm magnitudes aparentes 1 e 6. A estrela de magnitude 1 é mais brilhante que a outra por um fator de:',
          correct: '100, pois 5 magnitudes correspondem a um fator 100 em brilho',
          wrong: [
            '5, pois a diferença de magnitudes é 5',
            '6, pois a magnitude 6 é o valor da mais fraca',
            '2, pois a escala é logarítmica na base 2'
          ],
          explanation: 'Por definição da escala, uma diferença de 5 magnitudes equivale a 100 vezes em brilho; Δm = 5 → razão 10^(5/2,5) = 100.',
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
        const T2 = pick([8, 27]);
        const a2 = Math.round(Math.pow(T2, 2 / 3) * 1000) / 1000;
        return [
          {
            type: 'numeric',
            statement: `Um asteroide orbita o Sol com semieixo maior de ${a} UA. Qual é o período orbital, em anos? (use T² = a³, com T em anos e a em UA)`,
            value: T,
            explanation: `T = √(a³) = √(${a}³) = √${a * a * a} = ${T} anos.`,
          },
          {
            type: 'numeric',
            statement: `Um corpo orbita o Sol com período de ${T2} anos. Qual é o semieixo maior da órbita, em UA? (use T² = a³)`,
            value: a2,
            explanation: `a = T^(2/3) = ${T2}^(2/3) = ${a2} UA.`,
          },
          {
            type: 'mc',
            statement: 'A segunda lei de Kepler implica que um planeta:',
            correct: 'se move mais rápido no periélio, quando está mais perto do Sol',
            wrong: [
              'tem velocidade constante ao longo de toda a órbita',
              'se move mais rápido no afélio, quando está mais longe',
              'mantém a mesma distância ao Sol em todo o percurso'
            ],
            explanation: 'O raio vetor varre áreas iguais em tempos iguais; perto do Sol, o arco é maior para a mesma área, exigindo maior velocidade.',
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
      apps: ({ pick }) => {
        const k = pick([4, 16]);
        return [
          {
            type: 'tf',
            statement: 'A velocidade orbital de um satélite diminui quando aumenta o raio da órbita.',
            answer: true,
            explanation: 'v = √(GM/r): a velocidade é inversamente proporcional à raiz do raio orbital.',
          },
          {
            type: 'numeric',
            statement: `Um satélite em órbita circular tem velocidade v. Se o raio da órbita for multiplicado por ${k}, qual passa a ser a razão v'/v entre as velocidades? (responda apenas com o número)`,
            value: Math.sqrt(1 / k),
            explanation: `v ∝ 1/√r, logo v'/v = √(r/r') = √(1/${k}) = ${Math.sqrt(1 / k)}.`,
          },
          {
            type: 'mc',
            statement: 'A velocidade de escape de um corpo celeste depende:',
            correct: 'da massa do corpo central e do raio de partida: v_esc = √(2GM/r)',
            wrong: [
              'da massa do foguete que escapa',
              'apenas da massa do corpo central, não do raio',
              'da velocidade orbital, que é sempre maior que a de escape'
            ],
            explanation: 'Igualando a energia cinética à energia potencial gravitacional, v_esc = √(2GM/r): depende de M e de r, não da massa do veículo.',
          },
        ];
      },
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
      apps: ({ randint, pick }) => {
        const t = randint(1, 10);
        const d = 300000 * t;
        const tLy = 300000 * 3e7;
        return [
          {
            type: 'numeric',
            statement: `Um pulso de luz leva ${t} s para ir da Terra à Lua. Com v = 300000 km/s, qual é a distância, em quilômetros?`,
            value: d,
            explanation: `d = v·Δt = 300000·${t} = ${d} km.`,
          },
          {
            type: 'numeric',
            statement: 'Aproximando 1 ano por 3×10⁷ s e a velocidade da luz por 3×10⁵ km/s, qual é a distância de 1 ano-luz, em quilômetros?',
            value: tLy,
            explanation: `d = v·Δt = 3×10⁵·3×10⁷ = 9×10¹² km, ou ${tLy} km.`,
          },
          {
            type: 'mc',
            statement: 'A luz de uma estrela a 100 anos-luz chega à Terra:',
            correct: 'após 100 anos de viagem, mostrando a estrela como ela era há 100 anos',
            wrong: [
              'instantaneamente, pois a luz é rápida',
              'em 8 minutos, como a luz do Sol',
              'após 100 anos, mostrando a estrela como ela é agora'
            ],
            explanation: 'A luz viaja a ~9,5 trilhões de km por ano; a 100 anos-luz, o que vemos partiu há 100 anos, ou seja, é o passado da estrela.',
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
      apps: ({ pick }) => {
        const T = pick([3000, 6000, 10000]);
        const lambda = 3e6 / T;
        return [
          {
            type: 'tf',
            statement: 'Quanto maior a temperatura de uma estrela, menor o comprimento de onda do pico de emissão.',
            answer: true,
            explanation: 'Pela lei de Wien, λ_max = b/T: temperatura e comprimento de onda máximo são inversamente proporcionais.',
          },
          {
            type: 'numeric',
            statement: `Uma estrela tem temperatura de superfície de ${T} K. Pela lei de Wien (λ_max·T = 3×10⁶ nm·K), qual é o comprimento de onda do pico de emissão, em nanômetros?`,
            value: lambda,
            explanation: `λ_max = 3×10⁶/${T} = ${lambda} nm.`,
          },
          {
            type: 'mc',
            statement: 'Uma estrela azul é mais quente que uma vermelha porque:',
            correct: 'seu pico de emissão está em comprimento de onda menor, conforme a lei de Wien',
            wrong: [
              'o azul indica fogo mais fraco que o vermelho',
              'estrelas azuis são maiores em diâmetro apenas',
              'a cor depende da distância da estrela à Terra'
            ],
            explanation: 'Corpo negro mais quente emite o pico em λ menor: o azul (λ curto) corresponde a temperaturas mais altas que o vermelho.',
          },
        ];
      },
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
      apps: ({ pick }) => {
        const d = pick([100, 200]);
        const v = 70 * d;
        return [
          {
            type: 'tf',
            statement: 'O desvio para o vermelho de galáxias distantes é evidência da expansão do universo.',
            answer: true,
            explanation: 'O alongamento dos comprimentos de onda indica afastamento crescente com a distância, conforme a lei de Hubble.',
          },
          {
            type: 'numeric',
            statement: `Uma galáxia está a ${d} Mpc da Terra. Com H₀ = 70 km/s/Mpc, qual é a velocidade de afastamento, em km/s?`,
            value: v,
            explanation: `v = H₀·d = 70·${d} = ${v} km/s.`,
          },
          {
            type: 'mc',
            statement: 'O desvio para o vermelho das galáxias distantes indica:',
            correct: 'afastamento, com o espaço se expandindo entre elas',
            wrong: [
              'aproximação das galáxias em direção à Terra',
              'que a luz perde energia apenas por poeira',
              'que elas estão girando mais rápido que o esperado'
            ],
            explanation: 'Comprimentos de onda maiores (para o vermelho) significam fonte se afastando; a relação com a distância sustenta a expansão do espaço.',
          },
        ];
      },
    },
    {
      id: 'fis-ast-observacao',
      name: 'Observação do céu e telescópios',
      description: 'Comparar refratores e refletores e avaliar aumento e resolução.',
      order: 206,
      prerequisites: ['fis-ast-expansao-universo'],
      concepts: [
        ['Refrator e refletor', 'refrator usa lentes; refletor usa espelho como objetiva', 'refletor usa lente e refrator usa espelho'],
        ['Aumento angular da luneta', '$A = \\frac{f_{ob}}{f_{oc}}$, quanto a luneta amplia o ângulo aparente de objetos distantes', '$A = \\frac{f_{oc}}{f_{ob}}$, invertendo a razão'],
        ['Limite de resolução', 'depende do diâmetro da objetiva e do comprimento de onda', 'depende apenas do aumento da ocular'],
        ['Céu escuro', 'observações melhores longe de luz artificial, com pouca poluição luminosa', 'a poluição luminosa melhora a visibilidade das estrelas fracas'],
      ],
      formulas: ['$A = \\frac{f_{ob}}{f_{oc}}$'],
      apps: ({ pick }) => {
        const fob = pick([400, 600, 1000]);
        const foc = pick([10, 20, 25]);
        const A = fob / foc;
        const A2 = pick([20, 40]);
        const fob2 = pick([400, 600, 1000]);
        const foc2 = fob2 / A2;
        return [
          {
            type: 'numeric',
            statement: `Um telescópio tem objetiva de ${fob} mm de focal e ocular de ${foc} mm. Qual é o aumento angular? (use A = f_ob/f_oc)`,
            value: A,
            explanation: `Aumento do telescópio: A = f_objetiva/f_ocular = ${fob}/${foc} = ${A} vezes.`,
          },
          {
            type: 'numeric',
            statement: `Um telescópio tem aumento angular de ${A2} vezes e objetiva de ${fob2} mm de focal. Qual é a distância focal da ocular, em milímetros?`,
            value: foc2,
            explanation: `A = f_ob/f_oc, logo f_oc = f_ob/A = ${fob2}/${A2} = ${foc2} mm.`,
          },
          {
            type: 'mc',
            statement: 'A poluição luminosa prejudica a observação astronômica porque:',
            correct: 'aumenta o brilho de fundo do céu, reduzindo o contraste de estrelas fracas',
            wrong: [
              'aumenta o tamanho aparente das estrelas',
              'muda a cor das estrelas observadas',
              'faz os telescópios perderem focal'
            ],
            explanation: 'O céu iluminado artificialmente eleva o ruído de fundo; estrelas fracas deixam de se destacar dele.',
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
        {
          type: 'mc',
          statement: 'As marés de quadratura têm menor amplitude porque:',
          correct: 'as atrações do Sol e da Lua são perpendiculares e se compensam parcialmente',
          wrong: [
            'a Lua está mais longe da Terra nos quartos',
            'o Sol não exerce atração sobre os oceanos',
            'a rotação da Terra é mais lenta nesses dias'
          ],
          explanation: 'Nos quartos, Sol e Lua formam cerca de 90°, e as marés solar e lunar se atenuam mutuamente; na sizígia, elas se somam.',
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
        {
          type: 'mc',
          statement: 'O ano bissexto existe porque:',
          correct: 'o ano solar tem cerca de 365,24 dias, e a fração precisa ser compensada',
          wrong: [
            'a Terra acelera após cada ano',
            'o calendário lunar tem 13 meses',
            'a duração do dia varia com as marés'
          ],
          explanation: 'A fração de ~0,24 dia por ano se acumula; a cada quatro anos acrescenta-se um dia para manter as estações alinhadas ao calendário.',
        },
      ],
    },
  ],
};
