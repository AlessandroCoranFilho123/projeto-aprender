export default {
  discipline: 'physics',
  subject: 'fisica-nuclear-e-particulas',
  orderIndex: 33,
  title: 'Física nuclear e de partículas',
  description: 'Trilha universitária de física nuclear e de partículas: propriedades do núcleo, radioatividade, modelos nucleares, reações, fissão e fusão, seções de choque, quarks e hádrons, Modelo Padrão, interações fundamentais, simetrias, detectores, aceleradores, neutrinos, Higgs e física além do Modelo Padrão.',
  context: 'Este tema conecta a estrutura do núcleo atômico às partículas elementares, cobrindo decaimentos, reações, aceleradores e o Modelo Padrão.',
  resources: [
    { title: 'Wikipédia — Física nuclear', url: 'https://pt.wikipedia.org/wiki/F%C3%ADsica_nuclear', kind: 'article' },
    { title: 'Wikipédia — Física de partículas', url: 'https://pt.wikipedia.org/wiki/F%C3%ADsica_de_part%C3%ADculas', kind: 'article' },
  ],
  skills: [
    {
      id: 'fis-fisica-nuclear-e-particulas-propriedades-do-nucleo',
      name: 'Propriedades do núcleo',
      description: 'Relacionar número atômico, número de massa, isótopos e energia de ligação.',
      order: 201,
      prerequisites: [],
      concepts: [
        ['Número atômico', 'número de prótons do núcleo que define o elemento', 'número total de nucleons do núcleo'],
        ['Número de massa', 'soma de prótons e nêutrons do núcleo', 'massa do núcleo em quilogramas dividida pela massa do próton'],
        ['Isótopo', 'núcleos com mesmo número de prótons e diferente número de nêutrons', 'núcleos com mesma massa total e diferente número de prótons'],
        ['Energia de ligação', 'energia necessária para separar o núcleo em nucleons livres', 'energia liberada apenas na fissão nuclear'],
      ],
      formulas: ['$A = Z + N$', '$E_B = (Z m_p + N m_n - m_{nucleo})c^2$'],
      apps: ({ randint }) => {
        const a = randint(4, 20);
        const z = randint(1, a - 1);
        return [{
          type: 'numeric',
          statement: `Um núcleo tem número de massa $A = ${a}$ e número atômico $Z = ${z}$. Calcule o número de nêutrons $N$.`,
          value: a - z,
          explanation: `$N = A - Z = ${a} - ${z} = ${a - z}$.`,
        }, {
          type: 'numeric',
          statement: 'O núcleo de hélio-4 tem energia de ligação de 28,3 MeV. Calcule a energia por núcleon $E_B/A$ em MeV (use $A = 4$).',
          value: 28.3 / 4,
          explanation: `$E_B/A = \\frac{28{,}3}{4} = 7{,}075$ MeV por núcleon.`,
        }, {
          type: 'mc',
          statement: 'Dois isótopos do mesmo elemento têm:',
          correct: 'o mesmo número de prótons e diferentes números de nêutrons',
          wrong: [
            'o mesmo número de nêutrons e diferentes prótons',
            'sempre o mesmo número de massa',
            'números atômicos diferentes',
          ],
          explanation: 'Isótopos compartilham $Z$ (o elemento) e diferem em $N$, logo em $A = Z + N$.',
        }];
      },
    },
    {
      id: 'fis-fisica-nuclear-e-particulas-decaimento-radioativo',
      name: 'Decaimento radioativo',
      description: 'Aplicar as leis de decaimento alfa, beta e a meia-vida.',
      order: 202,
      prerequisites: ['fis-fisica-nuclear-e-particulas-propriedades-do-nucleo'],
      concepts: [
        ['Decaimento alfa', 'emissão de núcleo de hélio que reduz $A$ em 4 e $Z$ em 2', 'emissão de elétron que aumenta $Z$ em 1'],
        ['Decaimento beta', 'transformação de nêutron ou próton com emissão de elétron/antineutrino ou pósitron/neutrino', 'emissão de um núcleo de hélio do núcleo pai'],
        ['Lei de decaimento', '$N(t) = N_0 e^{-\\lambda t}$ com meia-vida $t_{1/2} = \\frac{\\ln 2}{\\lambda}$', 'número de núcleos constante no tempo'],
        ['Atividade', 'número de decaimentos por unidade de tempo $A = \\lambda N$', 'energia total liberada em cada decaimento'],
      ],
      formulas: ['$N(t) = N_0 e^{-\\lambda t}$', '$t_{1/2} = \\frac{\\ln 2}{\\lambda}$'],
      apps: ({ randint }) => {
        const n = randint(1, 4);
        return [{
          type: 'numeric',
          statement: `Uma amostra radioativa de meia-vida $T$ é observada após $n = ${n}$ meias-vidas. Que fração dos núcleos iniciais resta?`,
          value: `1/${2 ** n}`,
          explanation: `A cada meia-vida a população cai pela metade: fração = $\\left(\\frac{1}{2}\\right)^{${n}} = \\frac{1}{${2 ** n}}$.`,
        }, {
          type: 'numeric',
          statement: `Se a constante de decaimento $\\lambda$ dobra, por qual fator a atividade $A = \\lambda N$ se multiplica (com $N$ fixo)?`,
          value: 2,
          explanation: 'A atividade é linear em $\\lambda$: dobrando $\\lambda$, $A$ dobra.',
        }, {
          type: 'mc',
          statement: 'No decaimento $\\beta^-$, o núcleo:',
          correct: 'transforma um nêutron em próton, emitindo elétron e antineutrino',
          wrong: [
            'diminui $Z$ em 1',
            'aumenta $A$ em 1',
            'emite uma partícula alfa',
          ],
          explanation: '$n \\to p + e^- + \\bar\\nu_e$: $Z$ aumenta em 1 e $A$ permanece constante.',
        }];
      },
    },
    {
      id: 'fis-fisica-nuclear-e-particulas-modelos-nucleares',
      name: 'Modelos nucleares',
      description: 'Comparar o modelo da gota líquida e o modelo de camadas.',
      order: 301,
      prerequisites: ['fis-fisica-nuclear-e-particulas-decaimento-radioativo'],
      concepts: [
        ['Modelo da gota líquida', 'núcleo tratado como líquido incompressível com energia de volume, superfície, Coulomb e assimetria', 'núcleo descrito como gás ideal sem interação'],
        ['Modelo de camadas', 'nêutrons e prótons ocupam níveis quantizados gerando números mágicos', 'modelo que ignora completamente o princípio de Pauli'],
        ['Números mágicos', 'contagens de nucleons com núcleos especialmente estáveis', 'números de quark do núcleo de hélio'],
      ],
      formulas: ['$E_B \\approx a_V A - a_S A^{2/3} - a_C \\frac{Z^2}{A^{1/3}} - a_A \\frac{(A-2Z)^2}{A}$'],
      apps: () => [{
        type: 'numeric',
        statement: 'No modelo da gota líquida, o termo de superfície é proporcional a $A^{2/3}$. Se $A$ é multiplicado por 8, por qual fator o termo de superfície se multiplica?',
        value: 4,
        explanation: '$8^{2/3} = (2^3)^{2/3} = 2^2 = 4$.',
      }, {
        type: 'mc',
        statement: 'Os números mágicos (2, 8, 20, 28, 50, 82, 126) correspondem a:',
        correct: 'fechamentos de camada que dão estabilidade extra aos núcleos',
        wrong: [
          'números de prótons apenas',
          'múltiplos de 10 sempre',
          'números de quarks de valência',
        ],
        explanation: 'No modelo de camadas, esses números fecham camadas nucleares, gerando núcleos especialmente estáveis.',
      }, {
        type: 'tf',
        statement: 'No modelo da gota líquida, o termo de Coulomb reduz a energia de ligação para núcleos com $Z$ grande.',
        answer: true,
        explanation: 'A repulsão entre prótons contribui negativamente ($-a_C Z^2/A^{1/3}$), competindo com a atração nuclear.',
      }],
    },
    {
      id: 'fis-fisica-nuclear-e-particulas-reacoes-nucleares',
      name: 'Reações nucleares',
      description: 'Aplicar conservações e calcular o valor Q de uma reação.',
      order: 302,
      prerequisites: ['fis-fisica-nuclear-e-particulas-modelos-nucleares'],
      concepts: [
        ['Reação nuclear', 'processo que altera número de nucleons ou identidade dos núcleos', 'colisão elástica em que os núcleos permanecem idênticos'],
        ['Conservação de carga e nucleons', 'carga elétrica e número de massa total se conservam na reação', 'número de nucleons pode aumentar sem fonte externa'],
        ['Valor Q', '$Q = (m_{iniciais} - m_{finais})c^2$ mede a energia liberada ou absorvida', 'Q igual à soma das massas em repouso'],
      ],
      formulas: ['$Q = (m_i - m_f)c^2$'],
      apps: ({ randint }) => {
        const before = randint(20, 60);
        const q = randint(1, 10);
        const after = before - q;
        return [{
          type: 'numeric',
          statement: `Em uma reação nuclear a massa em repouso total vale ${before} MeV/$c^2$ antes e ${after} MeV/$c^2$ depois. Calcule o valor $Q$ em MeV.`,
          value: q,
          explanation: `$Q = (m_i - m_f)c^2 = ${before} - ${after} = ${q}$ MeV.`,
        }, {
          type: 'numeric',
          statement: `Se a massa final aumentasse em 1 MeV/$c^2$, quanto valeria o novo $Q$ em MeV?`,
          value: q - 1,
          explanation: `$Q' = (${before} - ${after + 1}) = ${q - 1}$ MeV: mais massa final significa menos energia liberada.`,
        }, {
          type: 'mc',
          statement: 'Em uma reação nuclear, conservam-se:',
          correct: 'a carga elétrica e o número total de nucleons',
          wrong: [
            'apenas a massa em repouso',
            'apenas a energia cinética',
            'o número de elétrons atômicos',
          ],
          explanation: '$Z$ e $A$ se conservam (além de energia, momento e carga bariônica); a massa em repouso pode variar, virando energia cinética.',
        }];
      },
    },
    {
      id: 'fis-fisica-nuclear-e-particulas-fissao-e-fusao-nuclear',
      name: 'Fissão e fusão nuclear',
      description: 'Interpretar fissão, fusão, reação em cadeia e massa crítica.',
      order: 303,
      prerequisites: ['fis-fisica-nuclear-e-particulas-reacoes-nucleares'],
      concepts: [
        ['Fissão nuclear', 'divisão de núcleo pesado em fragmentos com liberação de energia e nêutrons', 'junção de núcleos leves que absorve energia'],
        ['Fusão nuclear', 'junção de núcleos leves que libera energia por núcleon', 'divisão de núcleo pesado em fragmentos'],
        ['Reação em cadeia', 'nêutrons liberados em fissão induzem novas fissões', 'processo em que cada fissão consome todos os nêutrons produzidos'],
        ['Massa crítica', 'mínima quantidade de material físsil para sustentar a reação em cadeia', 'massa total de combustível usada em um reator'],
      ],
      formulas: ['$^{235}U + n \\to ^{141}Ba + ^{92}Kr + 3n$'],
      apps: ({ randint }) => {
        const n = randint(2, 10);
        return [{
          type: 'numeric',
          statement: `Cada fissão de urânio libera cerca de 200 MeV. Calcule a energia liberada por $n = ${n}$ fissões em MeV.`,
          value: 200 * n,
          explanation: `$E = 200 \\cdot ${n} = ${200 * n}$ MeV.`,
        }, {
          type: 'numeric',
          statement: `Se o número de fissões dobrasse, qual seria a energia liberada em MeV?`,
          value: 400 * n,
          explanation: `$E = 200 \\cdot ${2 * n} = ${400 * n}$ MeV.`,
        }, {
          type: 'mc',
          statement: 'A massa crítica é:',
          correct: 'a massa mínima de material físsil que sustenta a reação em cadeia',
          wrong: [
            'a massa total de combustível de um reator',
            'a massa de nêutrons necessária para iniciar a fissão',
            'a massa em que a fissão deixa de ocorrer',
          ],
          explanation: 'Abaixo dela, nêutrons escapam mais do que induzem novas fissões; acima, a reação em cadeia se sustenta.',
        }];
      },
    },
    {
      id: 'fis-fisica-nuclear-e-particulas-seccao-de-choque-e-espalhamento-nuclear',
      name: 'Seção de choque e espalhamento nuclear',
      description: 'Interpretar seção de choque, livre caminho médio e espalhamento Rutherford.',
      order: 304,
      prerequisites: ['fis-fisica-nuclear-e-particulas-fissao-e-fusao-nuclear'],
      concepts: [
        ['Seção de choque nuclear', 'área efetiva de interação entre projétil e núcleo-alvo, medida em barns', 'área geométrica do alvo independente do processo'],
        ['Livre caminho médio nuclear', 'distância média até interação $\\lambda = 1/(n\\sigma)$', 'tempo médio entre decaimentos'],
        ['Espalhamento Rutherford', 'distribuição angular devida ao potencial coulombiano do núcleo', 'espalhamento independente do ângulo de incidência'],
      ],
      formulas: ['$\\lambda = \\frac{1}{n \\sigma}$'],
      apps: ({ randint, decimal }) => {
        const n = randint(1, 5);
        return [{
          type: 'numeric',
          statement: `Um feixe atravessa um meio com densidade de alvos $n = ${n}$ m⁻³ e seção de choque $\\sigma = 1$ m². Calcule o livre caminho médio $\\lambda = 1/(n\\sigma)$ em metros.`,
          value: 1 / n,
          explanation: `$\\lambda = \\frac{1}{n\\sigma} = \\frac{1}{${n} \\cdot 1} \\approx ${decimal(1 / n)}$ m.`,
        }, {
          type: 'mc',
          statement: 'O espalhamento Rutherford revela:',
          correct: 'a distribuição angular devida ao potencial coulombiano do núcleo',
          wrong: [
            'independência total do ângulo de espalhamento',
            'apenas espalhamento frontal',
            'dependência da cor dos quarks',
          ],
          explanation: 'A fórmula de Rutherford descreve o desvio coulombiano dos projéteis pelo núcleo, concentrando a carga numa região pequena.',
        }, {
          type: 'tf',
          statement: 'A seção de choque mede a probabilidade efetiva de interação.',
          answer: true,
          explanation: 'Ela é a área efetiva que, multiplicada pelo fluxo incidente, dá a taxa de interações.',
        }];
      },
    },
    {
      id: 'fis-fisica-nuclear-e-particulas-estrutura-de-quarks-e-hadrons',
      name: 'Quarks e hádrons',
      description: 'Classificar quarks, hádrons, bárions e mésons.',
      order: 305,
      prerequisites: ['fis-fisica-nuclear-e-particulas-seccao-de-choque-e-espalhamento-nuclear'],
      concepts: [
        ['Quark', 'constituinte elementar com carga de cor que forma hádrons', 'partícula composta por prótons e nêutrons'],
        ['Hádron', 'partícula composta de quarks ligados pela interação forte', 'partícula elementar sem estrutura interna'],
        ['Bárions e mésons', 'bárions têm três quarks e mésons um quark e um antiquark', 'mésons têm três quarks e bárions dois quarks'],
        ['Confinamento de cor', 'quarks não são observados isolados e formam estados sem cor', 'quarks livres em qualquer temperatura e densidade'],
      ],
      apps: () => [{
        type: 'mc',
        statement: 'Um méson é composto por:',
        correct: 'um quark e um antiquark',
        wrong: ['três quarks', 'dois quarks e um antiquark', 'apenas glúons'],
        explanation: 'Mésons têm número bariônico 0 e são, tipicamente, estados $q\\bar q$.',
      }, {
        type: 'tf',
        statement: 'Bárions têm três quarks e são férmions.',
        answer: true,
        explanation: 'Três quarks de spin 1/2 compõem um estado de spin semi-inteiro, obedecendo a estatística de Fermi–Dirac.',
      }],
    },
    {
      id: 'fis-fisica-nuclear-e-particulas-modelo-padrao-particulas',
      name: 'Modelo Padrão das partículas',
      description: 'Organizar quarks, léptons e o conteúdo do Modelo Padrão.',
      order: 306,
      prerequisites: ['fis-fisica-nuclear-e-particulas-estrutura-de-quarks-e-hadrons'],
      concepts: [
        ['Modelo Padrão', 'teoria que descreve quarks, léptons e as interações eletrofraca e forte', 'modelo que já inclui a gravidade como força quântica'],
        ['Lépton', 'partícula sem carga de cor, como o elétron e o neutrino', 'partícula composta de quarks'],
        ['Geração de férmions', 'três famílias de quarks e léptons com a mesma estrutura de interações', 'número de famílias igual ao número de cores'],
      ],
      apps: () => [{
        type: 'mc',
        statement: 'Os léptons se distinguem dos quarks por:',
        correct: 'não carregarem carga de cor',
        wrong: [
          'terem sempre massa maior',
          'serem sempre neutros',
          'não sentirem interação fraca',
        ],
        explanation: 'Léptons são singletes de cor; quarks carregam cor e sentem a interação forte.',
      }, {
        type: 'tf',
        statement: 'O Modelo Padrão tem três gerações de quarks e léptons.',
        answer: true,
        explanation: 'São três famílias com a mesma estrutura de interações, diferindo apenas pelas massas.',
      }],
    },
    {
      id: 'fis-fisica-nuclear-e-particulas-interacoes-fundamentais',
      name: 'Interações fundamentais',
      description: 'Distinguir alcance e papel das interações forte, eletrofraca e gravitacional.',
      order: 307,
      prerequisites: ['fis-fisica-nuclear-e-particulas-modelo-padrao-particulas'],
      concepts: [
        ['Interação forte', 'responsável pela ligação de quarks e núcleos, mediada por glúons', 'interação que governa decaimentos beta'],
        ['Interação eletrofraca', 'unifica interação eletromagnética e fraca, mediada por fóton, W e Z', 'interação que mantém quarks confinados'],
        ['Gravidade', 'interação de longo alcance, a mais fraca entre partículas elementares', 'interação que domina em escala nuclear'],
      ],
      apps: () => [{
        type: 'mc',
        statement: 'A interação forte é mediada por:',
        correct: 'glúons',
        wrong: ['fótons', 'bósons W e Z', 'grávitons já confirmados'],
        explanation: 'Glúons carregam cor e são os mediadores da interação forte entre quarks.',
      }, {
        type: 'tf',
        statement: 'A gravidade é a mais fraca das interações entre partículas elementares.',
        answer: true,
        explanation: 'Em escalas de partículas, a gravidade é desprezível frente às demais forças; ela domina apenas em escalas astronômicas.',
      }],
    },
    {
      id: 'fis-fisica-nuclear-e-particulas-simetrias-e-numeros-quanticos',
      name: 'Simetrias e números quânticos',
      description: 'Usar números bariônico e leptônico e carga de cor.',
      order: 308,
      prerequisites: ['fis-fisica-nuclear-e-particulas-interacoes-fundamentais'],
      concepts: [
        ['Número bariônico', 'diferença entre bárions e antibárions, conservada no Modelo Padrão', 'número de quarks sem distinção de sabor'],
        ['Número leptônico', 'diferença entre léptons e antiléptons, conservada perturbativamente no Modelo Padrão', 'carga elétrica do lépton'],
        ['Carga de cor', 'número quântico da interação forte com três valores e anticores', 'carga elétrica fracionária do quark'],
      ],
      formulas: ['$B = \\frac{1}{3}(n_q - n_{\\bar{q}})$'],
      apps: () => [{
        type: 'numeric',
        statement: 'Calcule o número bariônico total de um sistema com 3 bárions e 1 antibárion.',
        value: 2,
        explanation: '$B = 3 \\cdot 1 + 1 \\cdot (-1) = 2$.',
      }, {
        type: 'mc',
        statement: 'A carga de cor tem quantos valores (mais anticores)?',
        correct: 'três cores (r, g, b) e três anticores',
        wrong: ['duas cores', 'uma única cor', 'seis cores sem anticores'],
        explanation: 'A interação forte se baseia no grupo $SU(3)$ de cor: três cores e três anticores.',
      }, {
        type: 'tf',
        statement: 'O número bariônico se conserva no Modelo Padrão.',
        answer: true,
        explanation: '$B = (n_q - n_{\\bar q})/3$ se conserva nas interações do Modelo Padrão.',
      }],
    },
    {
      id: 'fis-fisica-nuclear-e-particulas-deteccao-de-particulas',
      name: 'Detecção de partículas',
      description: 'Distinguir detectores de traços, calorímetros e câmaras.',
      order: 309,
      prerequisites: ['fis-fisica-nuclear-e-particulas-simetrias-e-numeros-quanticos'],
      concepts: [
        ['Detector de partículas', 'dispositivo que mede traços, energia ou tempo de partículas', 'máquina que acelera partículas para altas energias'],
        ['Câmara de bolhas', 'detector de traços em meio líquido supersaturado', 'acelerador linear de prótons'],
        ['Calorímetro', 'dispositivo que mede a energia depositada por partículas', 'detector que mede apenas a carga elétrica'],
      ],
      apps: () => [{
        type: 'mc',
        statement: 'Um calorímetro em um experimento de partículas mede:',
        correct: 'a energia depositada pela partícula',
        wrong: [
          'a carga elétrica apenas',
          'a massa de repouso diretamente',
          'a polarização do feixe',
        ],
        explanation: 'Calorímetros absorvem a partícula e convertem sua energia em sinal proporcional à energia depositada.',
      }, {
        type: 'tf',
        statement: 'Uma câmara de bolhas registra traços de partículas em um líquido supersaturado.',
        answer: true,
        explanation: 'A ionização ao longo da trajetória forma bolhas no líquido supersaturado, revelando o traço.',
      }],
    },
    {
      id: 'fis-fisica-nuclear-e-particulas-aceleradores-e-colisoes',
      name: 'Aceleradores e colisões',
      description: 'Interpretar aceleradores, colisores e energia de centro de massa.',
      order: 310,
      prerequisites: ['fis-fisica-nuclear-e-particulas-deteccao-de-particulas'],
      concepts: [
        ['Acelerador de partículas', 'dispositivo que acelera cargas com campos eletromagnéticos', 'detector que mede a massa em repouso das partículas'],
        ['Colisor', 'acelerador em que feixes se cruzam e as colisões produzem novas partículas', 'acelerador em que apenas um feixe atinge um alvo fixo'],
        ['Energia de centro de massa', 'energia disponível para produzir partículas no referencial de centro de massa', 'energia total somada no laboratório sem correção do referencial'],
      ],
      formulas: ['$s = (p_1 + p_2)^2$', '$E_{cm} = \\sqrt{s}$'],
      apps: ({ randint }) => {
        const e = randint(1, 10) * 10;
        return [{
          type: 'numeric',
          statement: `Dois feixes se colidem frontalmente com momentos opostos e energia $E = ${e}$ GeV cada. Desprezando as massas, calcule $E_{cm} = \\sqrt{s}$ em GeV.`,
          value: 2 * e,
          explanation: `$\\sqrt{s} = E_1 + E_2 = ${e} + ${e} = ${2 * e}$ GeV.`,
        }, {
          type: 'numeric',
          statement: `Se as energias dos dois feixes frontais fossem $3E$ e $E$ ($E = ${e}$ GeV), qual seria $E_{cm}$ em GeV, desprezando as massas?`,
          value: 4 * e,
          explanation: `$E_{cm} = 3E + E = 4E = ${4 * e}$ GeV.`,
        }, {
          type: 'mc',
          statement: 'A energia de centro de massa em um colisor:',
          correct: 'é a energia disponível para criar partículas no referencial do centro de massa',
          wrong: [
            'é a soma das energias cinéticas no laboratório sem correção',
            'é sempre maior que a energia total',
            'depende apenas da massa do alvo',
          ],
          explanation: '$E_{cm} = \\sqrt{s}$ é a energia invariante disponível para produção de partículas.',
        }];
      },
    },
    {
      id: 'fis-fisica-nuclear-e-particulas-oscilacao-de-neutrinos',
      name: 'Oscilação de neutrinos',
      description: 'Explicar mistura e oscilação de sabor de neutrinos.',
      order: 311,
      prerequisites: ['fis-fisica-nuclear-e-particulas-aceleradores-e-colisoes'],
      concepts: [
        ['Oscilação de neutrinos', 'mudança de sabor devido a mistura e diferenças de massa', 'neutrinos que não se misturam e mantêm o sabor'],
        ['Ângulo de mistura', 'parâmetro que mede a probabilidade de troca de sabor', 'massa do neutrino dividida pela massa do elétron'],
        ['Sabores de neutrino', 'três sabores se misturam com três massas', 'apenas um sabor de neutrino existe no Modelo Padrão estendido'],
      ],
      formulas: ['$P(\\nu_\\alpha \\to \\nu_\\beta) = \\sin^2(2\\theta) \\sin^2\\left(\\frac{\\Delta m^2 L}{4E}\\right)$'],
      apps: ({ pick }) => {
        const theta = pick([30, 45]);
        const value = theta === 45 ? '1' : '3/4';
        return [{
          type: 'numeric',
          statement: `Um ângulo de mistura vale $\\theta = ${theta}^\\circ$. Calcule $\\sin^2(2\\theta)$ como fração irredutível.`,
          value: String(value),
          explanation: `$\\sin(2\\theta) = \\sin(${2 * theta}^\\circ)$, logo $\\sin^2(2\\theta) = ${value === '1' ? '1' : '3/4'}$.`,
        }, {
          type: 'numeric',
          statement: 'O comprimento de oscilação vale $L_{osc} = 4\\pi E/\\Delta m^2$. Se a energia do neutrino dobra, por qual fator $L_{osc}$ se multiplica?',
          value: 2,
          explanation: '$L_{osc}$ é linear em $E$: dobrando $E$, o comprimento de oscilação dobra.',
        }, {
          type: 'mc',
          statement: 'A oscilação de neutrinos evidencia:',
          correct: 'que neutrinos têm massa, com pelo menos duas massas distintas',
          wrong: [
            'que neutrinos não têm massa',
            'que a carga elétrica do neutrino oscila',
            'que o número leptônico nunca se conserva',
          ],
          explanation: 'Oscilação exige mistura entre sabores e massas diferentes, o que requer neutrinos massivos fora do Modelo Padrão mínimo.',
        }];
      },
    },
    {
      id: 'fis-fisica-nuclear-e-particulas-quebra-de-simetria-e-massa',
      name: 'Quebra de simetria e massa',
      description: 'Explicar o mecanismo de Higgs e a quebra espontânea de simetria.',
      order: 312,
      prerequisites: ['fis-fisica-nuclear-e-particulas-oscilacao-de-neutrinos'],
      concepts: [
        ['Mecanismo de Higgs', 'campo escalar com potencial de quebra espontânea gera massa para W, Z e férmions', 'campo que gera massa apenas para o fóton'],
        ['Quebra espontânea de simetria', 'estado fundamental escolhe uma direção apesar da simetria da ação', 'simetria quebrada explicitamente por um termo da lagrangiana'],
        ['Bóson de Higgs', 'excitação escalar em torno do vácuo que confere massa às partículas', 'fóton massivo que carrega a carga elétrica'],
      ],
      apps: () => [{
        type: 'mc',
        statement: 'O mecanismo de Higgs confere massa a:',
        correct: 'bósons W e Z e férmions, mantendo o fóton sem massa',
        wrong: [
          'apenas ao fóton',
          'apenas aos quarks',
          'apenas aos neutrinos',
        ],
        explanation: 'A quebra eletrofraca dá massa a W e Z (e aos férmions via acoplamentos de Yukawa), mas a simetria residual mantém o fóton sem massa.',
      }, {
        type: 'tf',
        statement: 'A quebra espontânea de simetria ocorre quando o estado fundamental escolhe uma direção.',
        answer: true,
        explanation: 'A ação pode ser simétrica enquanto o vácuo (estado fundamental) seleciona um ponto particular, quebrando a simetria espontaneamente.',
      }],
    },
    {
      id: 'fis-fisica-nuclear-e-particulas-fisica-alem-do-modelo-padrao',
      name: 'Física além do Modelo Padrão',
      description: 'Discutir matéria escura, supersimetria e grande unificação.',
      order: 313,
      prerequisites: ['fis-fisica-nuclear-e-particulas-quebra-de-simetria-e-massa'],
      concepts: [
        ['Matéria escura de partículas', 'componente não luminosa que interage gravitacionalmente e talvez fracamente', 'poeira comum que absorve luz visível'],
        ['Supersimetria', 'simetria que relaciona bósons e férmions e prevê parceiros de cada partícula', 'simetria que dobra o número de quarks mantendo os spins'],
        ['Grande unificação', 'ideia de uma única interação em altas energias unificando as forças do Modelo Padrão', 'unificação que já inclui a gravidade quântica de forma comprovada'],
      ],
      apps: () => [{
        type: 'mc',
        statement: 'A supersimetria relaciona:',
        correct: 'bósons e férmions',
        wrong: [
          'quarks e léptons apenas',
          'prótons e nêutrons',
          'nêutrons e neutrinos',
        ],
        explanation: 'SUSY transforma bósons em férmions e vice-versa, prevendo parceiros supersimétricos para cada partícula.',
      }, {
        type: 'tf',
        statement: 'A grande unificação busca unificar as interações do Modelo Padrão em altas energias.',
        answer: true,
        explanation: 'GUTs buscam um grupo único que contenha as interações forte, fraca e eletromagnética em escalas muito altas.',
      }],
    },
  ],
};
