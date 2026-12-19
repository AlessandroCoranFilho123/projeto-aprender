export default {
  discipline: 'physics',
  subject: 'materia-condensada-e-topicos-modernos',
  orderIndex: 34,
  title: 'Matéria condensada e tópicos modernos',
  description: 'Trilha universitária de matéria condensada: estrutura cristalina, gás de elétrons, bandas, semicondutores e junções p-n, supercondutividade, magnetismo, fônons, BCS, grafeno, nanociência, qubits, algoritmos quânticos, materiais correlacionados, efeito Hall quântico e isolantes topológicos.',
  context: 'Este tema final fecha a trilha aplicando a mecânica quântica a sólidos, da estrutura cristalina às fases topológicas e à informação quântica.',
  resources: [
    { title: 'Wikipédia — Física da matéria condensada', url: 'https://pt.wikipedia.org/wiki/F%C3%ADsica_da_mat%C3%A9ria_condensada', kind: 'article' },
  ],
  skills: [
    {
      id: 'fis-materia-condensada-e-topicos-modernos-estrutura-cristalina',
      name: 'Estrutura cristalina',
      description: 'Descrever redes, bases, células unitárias e planos cristalinos.',
      order: 201,
      prerequisites: [],
      concepts: [
        ['Rede de Bravais', 'conjunto de pontos gerado por vetores primitivos de translação', 'base de átomos dentro de cada célula unitária'],
        ['Base atômica', 'conjunto de átomos associado a cada ponto da rede', 'conjunto de vetores que geram a rede'],
        ['Célula unitária', 'unidade que se repete por translação para gerar o cristal', 'menor distância entre dois átomos do cristal'],
        ['Índices de Miller', 'três inteiros que identificam planos cristalinos', 'coordenadas fracionárias de um átomo na base'],
      ],
      formulas: ['$\\vec{R} = n_1 \\vec{a}_1 + n_2 \\vec{a}_2 + n_3 \\vec{a}_3$'],
      apps: ({ randint }) => {
        const a = randint(1, 5);
        return [{
          type: 'numeric',
          statement: `Uma célula unitária cúbica tem aresta $a = ${a}$ nm. Calcule seu volume em nm³.`,
          value: a ** 3,
          explanation: `$V = a^3 = ${a}^3 = ${a ** 3}$ nm³.`,
        }, {
          type: 'mc',
          statement: 'Os índices de Miller $(hkl)$ identificam:',
          correct: 'planos cristalinos da rede',
          wrong: [
            'posições de átomos dentro da base',
            'vetores de translação primitivos',
            'níveis de energia dos elétrons',
          ],
          explanation: 'Os índices são proporcionais aos recíprocos das interseções do plano com os eixos cristalográficos.',
        }, {
          type: 'tf',
          statement: 'A rede de Bravais é o conjunto de pontos gerado por translações com vetores primitivos.',
          answer: true,
          explanation: 'Por definição, todos os pontos da rede se obtêm de um ponto por combinações inteiras dos vetores primitivos.',
        }];
      },
    },
    {
      id: 'fis-materia-condensada-e-topicos-modernos-gas-de-eletrons',
      name: 'Gás de elétrons',
      description: 'Caracterizar o gás de Fermi de elétrons livres e sua densidade de estados.',
      order: 202,
      prerequisites: ['fis-materia-condensada-e-topicos-modernos-estrutura-cristalina'],
      concepts: [
        ['Gás de elétrons livres', 'elétrons de condução tratados como gás de Fermi sem potencial periódico', 'elétrons ligados aos núcleos sem mobilidade'],
        ['Energia de Fermi', 'último nível ocupado a temperatura zero no gás de Fermi', 'energia média dos elétrons em temperatura ambiente'],
        ['Densidade de estados', '$g(E)$ número de estados por intervalo de energia', 'número de elétrons por unidade de volume'],
      ],
      formulas: ['$E_F = \\frac{\\hbar^2}{2m}(3\\pi^2 n)^{2/3}$', '$g(E) = \\frac{V}{2\\pi^2}\\left(\\frac{2m}{\\hbar^2}\\right)^{3/2}\\sqrt{E}$'],
      apps: () => [{
        type: 'numeric',
        statement: 'A energia de Fermi de um gás de elétrons livres é multiplicada por qual fator quando a densidade de elétrons é multiplicada por 8?',
        value: 4,
        explanation: 'Como $E_F \\propto n^{2/3}$, multiplicar $n$ por 8 multiplica $E_F$ por $8^{2/3} = 4$.',
      }, {
        type: 'numeric',
        statement: 'A densidade de estados de um gás de elétrons livres é $g(E) \\propto \\sqrt{E}$. Se $E$ quadruplica, por qual fator $g$ se multiplica?',
        value: 2,
        explanation: '$g \\propto \\sqrt{E}$: quadruplicar $E$ multiplica $g$ por $\\sqrt{4} = 2$.',
      }, {
        type: 'mc',
        statement: 'A superfície de Fermi, a $T = 0$, separa:',
        correct: 'os estados ocupados dos estados vazios',
        wrong: [
          'elétrons ligados dos livres',
          'a região clássica da quântica',
          'spins up de spins down',
        ],
        explanation: 'Todos os estados com $E < E_F$ estão ocupados e os com $E > E_F$ estão vazios.',
      }],
    },
    {
      id: 'fis-materia-condensada-e-topicos-modernos-bandas-de-energia',
      name: 'Bandas de energia',
      description: 'Interpretar estrutura de bandas, gaps e bandas de valência e condução.',
      order: 301,
      prerequisites: ['fis-materia-condensada-e-topicos-modernos-gas-de-eletrons'],
      concepts: [
        ['Estrutura de bandas', 'faixas permitidas de energia separadas por gaps em sólidos periódicos', 'níveis discretos idênticos aos do átomo isolado'],
        ['Gap de energia', 'região proibida entre a banda de valência e a de condução', 'largura da banda de condução'],
        ['Banda de valência e de condução', 'última banda ocupada e primeira banda vazia ou parcialmente ocupada', 'bandas que existem apenas em metais'],
      ],
      apps: () => [{
        type: 'mc',
        statement: 'Um sólido se comporta como isolante quando:',
        correct: 'a banda de valência está cheia e separada da de condução por um gap',
        wrong: [
          'há elétrons na banda de condução',
          'o gap entre bandas é nulo',
          'a banda de valência está vazia',
        ],
        explanation: 'Sem portadores parciais e com gap grande, a condução elétrica é desprezível.',
      }, {
        type: 'tf',
        statement: 'Em um metal, a banda de condução está parcialmente ocupada.',
        answer: true,
        explanation: 'A ocupação parcial permite excitações de energia arbitrariamente pequenas, característica dos metais.',
      }],
    },
    {
      id: 'fis-materia-condensada-e-topicos-modernos-semicondutores-e-juncoes-pn',
      name: 'Semicondutores e junções p-n',
      description: 'Analisar dopagem, portadores e a barreira de potencial de junções p-n.',
      order: 302,
      prerequisites: ['fis-materia-condensada-e-topicos-modernos-bandas-de-energia'],
      concepts: [
        ['Semicondutor intrínseco', 'material com portadores gerados termicamente e iguais concentrações de elétrons e buracos', 'material com impurezas que dominam a condução'],
        ['Dopagem', 'introdução de impurezas doadoras ou aceitadoras que alteram a concentração de portadores', 'remoção de átomos que reduz o gap a zero'],
        ['Junção p-n', 'interface com barreira de potencial que retifica a corrente', 'contato ôhmico que conduz igualmente nos dois sentidos'],
        ['Buracos', 'quase-partículas que representam lacunas na banda de valência', 'elétrons com carga elétrica positiva real no vácuo'],
      ],
      formulas: ['$n_i^2 = n p$'],
      apps: ({ randint }) => {
        const a = randint(1, 6);
        const b = randint(1, 6);
        return [{
          type: 'numeric',
          statement: `Um semicondutor tem $n_i = ${a * b} \\times 10^{10}$ cm⁻³ e concentração de elétrons $n = ${a} \\times 10^{10}$ cm⁻³. Calcule a concentração de buracos $p$ em unidades de $10^{10}$ cm⁻³.`,
          value: b,
          explanation: `$p = \\frac{n_i^2}{n} = \\frac{(${a * b})^2}{${a}} \\times 10^{10} = ${b} \\times 10^{10}$ cm⁻³.`,
        }, {
          type: 'numeric',
          statement: `Se a concentração de elétrons fosse reduzida ao valor intrínseco, $n = n_i$, qual seria a concentração de buracos $p$ em unidades de $10^{10}$ cm⁻³?`,
          value: a * b,
          explanation: `Com $n = n_i$, o material é intrínseco e $p = n = n_i = ${a * b} \\times 10^{10}$ cm⁻³.`,
        }, {
          type: 'mc',
          statement: 'Em equilíbrio, a junção p-n apresenta:',
          correct: 'uma barreira de potencial que equilibra a difusão de portadores',
          wrong: [
            'condução idêntica nos dois sentidos',
            'ausência de campo elétrico interno',
            'a mesma concentração de portadores dos dois lados',
          ],
          explanation: 'A difusão de cargas cria a região de depleção com campo interno, cujo potencial retifica a corrente.',
        }];
      },
    },
    {
      id: 'fis-materia-condensada-e-topicos-modernos-supercondutividade',
      name: 'Supercondutividade',
      description: 'Descrever resistência nula, efeito Meissner e temperatura crítica.',
      order: 303,
      prerequisites: ['fis-materia-condensada-e-topicos-modernos-semicondutores-e-juncoes-pn'],
      concepts: [
        ['Supercondutividade', 'resistência elétrica nula e expulsão de campo magnético abaixo da temperatura crítica', 'resistência infinita abaixo da temperatura crítica'],
        ['Efeito Meissner', 'expulsão do campo magnético do interior do supercondutor', 'penetração total do campo magnético no supercondutor'],
        ['Temperatura crítica', 'temperatura abaixo da qual o material se torna supercondutor', 'temperatura em que a resistência se torna infinita'],
        ['Supercondutor tipo II', 'permite penetração parcial do campo em vórtices quantizados', 'material que nunca permite campo magnético interno'],
      ],
      apps: () => [{
        type: 'mc',
        statement: 'O efeito Meissner evidencia que um supercondutor:',
        correct: 'expulsa o campo magnético do seu interior',
        wrong: [
          'tem resistência infinita',
          'é sempre tipo II',
          'conduz apenas calor',
        ],
        explanation: 'Além da resistência nula, o supercondutor é um diamagneto perfeito abaixo de $T_c$ (expulsão do campo).',
      }, {
        type: 'tf',
        statement: 'A supercondutividade aparece abaixo de uma temperatura crítica.',
        answer: true,
        explanation: 'Abaixo de $T_c$, os pares de Cooper condensam e a fase supercondutora se estabelece.',
      }],
    },
    {
      id: 'fis-materia-condensada-e-topicos-modernos-magnetismo-em-solidos',
      name: 'Magnetismo em sólidos',
      description: 'Distinguir ferromagnetismo, antiferromagnetismo e domínios.',
      order: 304,
      prerequisites: ['fis-materia-condensada-e-topicos-modernos-supercondutividade'],
      concepts: [
        ['Ferromagnetismo', 'alinhamento espontâneo de momentos magnéticos abaixo da temperatura de Curie', 'desalinhamento total dos spins em qualquer temperatura'],
        ['Antiferromagnetismo', 'acoplamento antiparalelo de spins vizinhos', 'alinhamento paralelo de todos os spins'],
        ['Domínios magnéticos', 'regiões com magnetização uniforme separadas por paredes', 'campos magnéticos gerados apenas por cargas em movimento'],
      ],
      apps: () => [{
        type: 'mc',
        statement: 'No antiferromagnetismo, spins vizinhos:',
        correct: 'se acoplam antiparalelamente',
        wrong: [
          'se alinham paralelamente',
          'não interagem entre si',
          'giram todos juntos com a mesma fase',
        ],
        explanation: 'O acoplamento de troca negativo favorece spins antiparalelos, com magnetização líquida nula.',
      }, {
        type: 'tf',
        statement: 'O ferromagnetismo persiste abaixo da temperatura de Curie.',
        answer: true,
        explanation: 'Abaixo de $T_C$, a ordem ferromagnética espontânea sobrevive; acima, o material se torna paramagnético.',
      }],
    },
    {
      id: 'fis-materia-condensada-e-topicos-modernos-fonons-e-capacidade-termica',
      name: 'Fônons e capacidade térmica',
      description: 'Relacionar vibrações da rede, Debye e Dulong–Petit.',
      order: 305,
      prerequisites: ['fis-materia-condensada-e-topicos-modernos-magnetismo-em-solidos'],
      concepts: [
        ['Fônon', 'quantum de vibração coletiva da rede', 'elétron de condução que transporta carga'],
        ['Modelo de Debye', 'aproximação com densidade de estados quadrática e temperatura de Debye', 'modelo que prevê calor específico constante em toda temperatura'],
        ['Lei de Dulong–Petit', 'limite de alta temperatura $3R$ para a capacidade molar', 'limite de baixa temperatura em que $C$ tende a $3R$'],
      ],
      formulas: ['$C_V \\propto T^3$ a baixas temperaturas', '$\\Theta_D = \\frac{\\hbar \\omega_D}{k_B}$'],
      apps: ({ pick }) => {
        const m = pick([2, 3]);
        return [{
          type: 'numeric',
          statement: `A baixas temperaturas $C_V \\propto T^3$ (modelo de Debye). Se a temperatura é multiplicada por ${m}, por qual fator a capacidade térmica se multiplica?`,
          value: m ** 3,
          explanation: `$C_V \\propto T^3$, logo o fator é $${m}^3 = ${m ** 3}$.`,
        }, {
          type: 'numeric',
          statement: 'Se a temperatura triplica, por qual fator a capacidade térmica se multiplica no regime $C_V \\propto T^3$?',
          value: 27,
          explanation: 'A capacidade térmica de Debye varia com $T^3$: $3^3 = 27$ vezes.',
        }, {
          type: 'mc',
          statement: 'A lei de Dulong–Petit prevê, em altas temperaturas:',
          correct: '$3R$ por mol de sólido',
          wrong: [
            '$R$ por mol de sólido',
            '$C_V$ constante e igual a zero',
            '$C_V \\propto T^3$ em altas temperaturas',
          ],
          explanation: 'No limite clássico, cada grau de liberdade vibracional contribui $k_B$: $3Nk_B = 3R$ por mol.',
        }];
      },
    },
    {
      id: 'fis-materia-condensada-e-topicos-modernos-pares-de-cooper-e-teoria-bcs',
      name: 'Pares de Cooper e teoria BCS',
      description: 'Explicar o pareamento por fônons e o gap supercondutor.',
      order: 306,
      prerequisites: ['fis-materia-condensada-e-topicos-modernos-fonons-e-capacidade-termica'],
      concepts: [
        ['Par de Cooper', 'par de elétrons ligado indiretamente por fônons', 'par de prótons ligado pela força forte'],
        ['Teoria BCS', 'explica supercondutividade pela condensação de pares e gap de energia', 'teoria que explica a magnetização espontânea de ferromagnetos'],
        ['Gap supercondutor', 'intervalo de energia em torno de $E_F$ sem estados', 'energia cinética total dos pares'],
      ],
      formulas: ['$\\Delta \\approx 1{,}76\\, k_B T_c$'],
      apps: () => [{
        type: 'numeric',
        statement: 'Com $\\Delta \\approx 1{,}76\\, k_B T_c$, se a temperatura crítica dobra, por qual fator o gap supercondutor se multiplica?',
        value: 2,
        explanation: '$\\Delta$ é proporcional a $T_c$: dobrando $T_c$, $\\Delta$ dobra.',
      }, {
        type: 'mc',
        statement: 'O par de Cooper é formado por:',
        correct: 'dois elétrons ligados indiretamente por fônons',
        wrong: [
          'dois prótons',
          'um elétron e um buraco',
          'dois fótons',
        ],
        explanation: 'A atração efetiva mediada pela rede (fônons) liga dois elétrons de momento e spin opostos.',
      }, {
        type: 'tf',
        statement: 'Na teoria BCS, o gap supercondutor abre em torno da energia de Fermi.',
        answer: true,
        explanation: 'A condensação de pares remove estados em torno de $E_F$, abrindo o gap $2\\Delta$.',
      }],
    },
    {
      id: 'fis-materia-condensada-e-topicos-modernos-grafeno-e-materiais-bidimensionais',
      name: 'Grafeno e materiais bidimensionais',
      description: 'Caracterizar grafeno, dicalcogenetos e heteroestruturas de van der Waals.',
      order: 307,
      prerequisites: ['fis-materia-condensada-e-topicos-modernos-pares-de-cooper-e-teoria-bcs'],
      concepts: [
        ['Grafeno', 'monocamada de carbono em rede hexagonal com elétrons tipo Dirac', 'camada de carbono com gap grande e elétrons massivos'],
        ['Dicalcogenetos de metais de transição', 'materiais bidimensionais semicondutores com gap direto', 'materiais 2D que sempre têm gap nulo'],
        ['Heteroestrutura de van der Waals', 'empilhamento de camadas 2D ligadas por forças de van der Waals', 'liga metálica formada por fusão das camadas'],
      ],
      apps: () => [{
        type: 'mc',
        statement: 'No grafeno, os elétrons de baixa energia comportam-se como:',
        correct: 'férmions de Dirac sem massa, com dispersão linear em cones',
        wrong: [
          'elétrons massivos parabólicos com gap grande',
          'elétrons localizados sem mobilidade',
          'partículas com spin 1',
        ],
        explanation: 'Os cones de Dirac dão $E \\propto |\\vec k|$, com velocidade de Fermi constante.',
      }, {
        type: 'tf',
        statement: 'Heteroestruturas de van der Waals empilham camadas 2D mantidas por forças fracas.',
        answer: true,
        explanation: 'As camadas se mantêm unidas por van der Waals, o que permite combinar materiais distintos sem ligação covalente entre elas.',
      }],
    },
    {
      id: 'fis-materia-condensada-e-topicos-modernos-nanomateriais-e-nanociencia',
      name: 'Nanomateriais e nanociência',
      description: 'Interpretar confinamento quântico, nanotubos e razão superfície-volume.',
      order: 308,
      prerequisites: ['fis-materia-condensada-e-topicos-modernos-grafeno-e-materiais-bidimensionais'],
      concepts: [
        ['Ponto quântico', 'nanocristal com confinamento quântico que ajusta o gap pelo tamanho', 'partícula macroscópica com níveis de energia contínuos'],
        ['Nanotubo de carbono', 'folha de grafeno enrolada com propriedades dependentes da quiralidade', 'fio metálico com resistência sempre nula em qualquer temperatura'],
        ['Razão superfície-volume', 'cresce com a redução do tamanho e domina propriedades em nanoescala', 'diminui quando a partícula encolhe'],
      ],
      apps: ({ pick }) => {
        const l = pick([2, 3, 6]);
        return [{
          type: 'numeric',
          statement: `Um nanocubo tem lado $L = ${l}$ nm. Calcule a razão superfície/volume $6/L$ em nm⁻¹.`,
          value: 6 / l,
          explanation: `$\\frac{A}{V} = \\frac{6L^2}{L^3} = \\frac{6}{${l}} = ${6 / l}$ nm⁻¹.`,
        }, {
          type: 'numeric',
          statement: 'Se o lado do nanocubo fosse reduzido à metade, qual seria a razão superfície/volume em nm⁻¹?',
          value: 12 / l,
          explanation: `$\\frac{6}{L/2} = \\frac{12}{${l}} = ${12 / l}$ nm⁻¹: a razão dobra quando o tamanho cai pela metade.`,
        }, {
          type: 'mc',
          statement: 'O confinamento quântico em um ponto quântico faz com que o gap de energia:',
          correct: 'aumente quando o tamanho diminui',
          wrong: [
            'não dependa do tamanho',
            'diminua quando o tamanho diminui',
            'só exista em metais macroscópicos',
          ],
          explanation: 'Níveis confinados escalam com $1/L^2$: partículas menores têm espaçamento maior entre níveis.',
        }];
      },
    },
    {
      id: 'fis-materia-condensada-e-topicos-modernos-informacao-quantica-e-qubits',
      name: 'Informação quântica e qubits',
      description: 'Descrever qubits, superposição, portas e a esfera de Bloch.',
      order: 309,
      prerequisites: ['fis-materia-condensada-e-topicos-modernos-nanomateriais-e-nanociencia'],
      concepts: [
        ['Qubit', 'sistema quântico de dois níveis que generaliza o bit', 'bit clássico que só pode valer zero ou um'],
        ['Superposição', 'estado linear combinado de zero e um', 'mistura estatística clássica de zero e um'],
        ['Porta quântica', 'operador unitário que transforma estados de qubits', 'operação não unitária que mede o qubit'],
        ['Esfera de Bloch', 'representação geométrica dos estados puros de um qubit', 'espaço tridimensional de todos os estados mistos de muitos qubits'],
      ],
      formulas: ['$|\\psi\\rangle = \\alpha|0\\rangle + \\beta|1\\rangle$', '$|\\alpha|^2 + |\\beta|^2 = 1$'],
      apps: ({ randint }) => {
        const n = randint(1, 6);
        return [{
          type: 'numeric',
          statement: `Um registrador tem $n = ${n}$ qubits. Qual é a dimensão do espaço de Hilbert, isto é, quantos coeficientes complexos tem o estado geral?`,
          value: 2 ** n,
          explanation: `Cada qubit dobra a dimensão: $2^{${n}} = ${2 ** n}$.`,
        }, {
          type: 'numeric',
          statement: `O estado puro geral de ${n} qubits é descrito por quantos parâmetros reais, descontando norma e fase global ($2 \\cdot 2^n - 2$)?`,
          value: 2 * 2 ** n - 2,
          explanation: `$2 \\cdot 2^{${n}} - 2 = ${2 * 2 ** n - 2}$ parâmetros reais.`,
        }, {
          type: 'mc',
          statement: 'Uma porta quântica é:',
          correct: 'um operador unitário que transforma estados de qubits',
          wrong: [
            'uma medida irreversível',
            'um operador não unitário',
            'uma mistura estatística clássica',
          ],
          explanation: 'A evolução quântica sem medida é unitária, preservando a norma do estado.',
        }];
      },
    },
    {
      id: 'fis-materia-condensada-e-topicos-modernos-emaranhamento-e-algoritmos-quanticos',
      name: 'Emaranhamento e algoritmos quânticos',
      description: 'Reconhecer estados emaranhados, Bell e algoritmos quânticos.',
      order: 310,
      prerequisites: ['fis-materia-condensada-e-topicos-modernos-informacao-quantica-e-qubits'],
      concepts: [
        ['Emaranhamento', 'estado de dois ou mais sistemas que não fatora em estados individuais', 'produto simples de estados independentes de cada parte'],
        ['Desigualdade de Bell', 'limite para correlações clássicas violado por estados emaranhados', 'afirmação de que todo estado quântico é local'],
        ['Algoritmo de Shor', 'algoritmo quântico para fatoração exponencialmente mais rápido em princípio', 'algoritmo clássico de busca em listas desordenadas'],
      ],
      formulas: ['$|\\Phi^+\\rangle = \\frac{1}{\\sqrt{2}}(|00\\rangle + |11\\rangle)$'],
      apps: () => [{
        type: 'numeric',
        statement: 'Para o estado de Bell $|\\Phi^+\\rangle = \\frac{1}{\\sqrt{2}}(|00\\rangle + |11\\rangle)$, calcule a probabilidade de medir $|00\\rangle$.',
        value: 0.5,
        explanation: 'Os coeficientes ao quadrado valem $1/2$ para cada termo: $P(00) = \\frac{1}{2}$.',
      }, {
        type: 'mc',
        statement: 'A desigualdade de Bell:',
        correct: 'é violada por estados emaranhados, revelando correlações não clássicas',
        wrong: [
          'vale para todo estado quântico',
          'é uma identidade da relatividade',
          'só se aplica a qubits não interagentes',
        ],
        explanation: 'Medidas em estados emaranhados excedem o limite clássico de Bell, confirmado experimentalmente.',
      }, {
        type: 'tf',
        statement: 'O algoritmo de Shor oferece aceleração exponencial para a fatoração.',
        answer: true,
        explanation: 'A transformada quântica de Fourier permite fatorar números com complexidade polinomial, contra métodos clássicos subexponenciais conhecidos.',
      }],
    },
    {
      id: 'fis-materia-condensada-e-topicos-modernos-materiais-quanticos-e-correlacoes',
      name: 'Materiais quânticos e correlações',
      description: 'Descrever correlações fortes, líquidos de spin e transição de Mott.',
      order: 311,
      prerequisites: ['fis-materia-condensada-e-topicos-modernos-emaranhamento-e-algoritmos-quanticos'],
      concepts: [
        ['Correlações fortes', 'interações comparáveis à energia cinética que invalidam a imagem de partícula independente', 'sistema não interagente com elétrons independentes'],
        ['Líquido de spin', 'estado magnético desordenado com emaranhamento e excitações fracionárias', 'ordem ferromagnética convencional'],
        ['Transição de Mott', 'transição metal–isolante induzida por interação entre elétrons', 'transição induzida apenas por temperatura em um gás ideal'],
      ],
      apps: () => [{
        type: 'mc',
        statement: 'A transição de Mott é:',
        correct: 'uma transição metal–isolante induzida por interação entre elétrons',
        wrong: [
          'uma fusão induzida por temperatura',
          'uma transição puramente magnética',
          'uma transição que só existe em gases ideais',
        ],
        explanation: 'Com repulsão coulombiana forte, elétrons se localizam e abrem gap, transformando metal em isolante.',
      }, {
        type: 'tf',
        statement: 'Correlações fortes invalidam a imagem de partícula independente em sólidos.',
        answer: true,
        explanation: 'Quando a interação é comparável à energia cinética, o comportamento coletivo não se reduz a elétrons independentes.',
      }],
    },
    {
      id: 'fis-materia-condensada-e-topicos-modernos-efeito-hall-quantico',
      name: 'Efeito Hall quântico',
      description: 'Interpretar o efeito Hall clássico, sua quantização e níveis de Landau.',
      order: 312,
      prerequisites: ['fis-materia-condensada-e-topicos-modernos-materiais-quanticos-e-correlacoes'],
      concepts: [
        ['Efeito Hall', 'tensão transversal surgida quando corrente atravessa um condutor em campo magnético perpendicular', 'corrente longitudinal que duplica com o campo magnético'],
        ['Efeito Hall quântico', 'quantização da condutância Hall em múltiplos de $e^2/h$ em gases de elétrons bidimensionais', 'condutância Hall contínua dependente do campo magnético'],
        ['Níveis de Landau', 'níveis discretos de energia de elétrons em campo magnético', 'bandas contínuas de energia sem quantização'],
      ],
      formulas: ['$\\sigma_{xy} = \\nu \\frac{e^2}{h}$', '$E_n = \\hbar\\omega_c\\left(n + \\frac{1}{2}\\right)$'],
      apps: ({ randint }) => {
        const nu = randint(1, 5);
        return [{
          type: 'numeric',
          statement: `Em um gás bidimensional de elétrons o fator de preenchimento é $\\nu = ${nu}$. Calcule a condutância Hall $\\sigma_{xy}$ em unidades de $e^2/h$.`,
          value: nu,
          explanation: `$\\sigma_{xy} = \\nu \\frac{e^2}{h} = ${nu} \\frac{e^2}{h}$.`,
        }, {
          type: 'numeric',
          statement: `Se o fator de preenchimento triplicasse, qual seria a nova condutância Hall em unidades de $e^2/h$?`,
          value: 3 * nu,
          explanation: `$\\sigma_{xy}' = ${3 * nu} \\frac{e^2}{h}$.`,
        }, {
          type: 'mc',
          statement: 'O efeito Hall quântico mostra que:',
          correct: 'a condutância Hall é quantizada em múltiplos de $e^2/h$ com precisão excepcional',
          wrong: [
            'a condutância varia continuamente com o campo',
            'a resistência longitudinal diverge sempre',
            'o campo magnético não influencia o sistema',
          ],
          explanation: 'Em gases bidimensionais a baixas temperaturas e campos altos, a condutância Hall é quantizada, servindo de padrão metrológico.',
        }];
      },
    },
    {
      id: 'fis-materia-condensada-e-topicos-modernos-isolantes-topologicos',
      name: 'Isolantes topológicos',
      description: 'Explicar estados de superfície protegidos e invariantes topológicos.',
      order: 313,
      prerequisites: ['fis-materia-condensada-e-topicos-modernos-efeito-hall-quantico'],
      concepts: [
        ['Isolante topológico', 'material com gap no bulk e estados metálicos protegidos na superfície', 'material sem gap no interior e isolante na superfície'],
        ['Invariante topológico', 'número inteiro que classifica a fase e não muda sem fechar o gap', 'número que depende continuamente dos parâmetros sem quantização'],
        ['Proteção por reversão temporal', 'estados de borda protegidos enquanto a simetria é mantida', 'estados de superfície que desaparecem ao ligar qualquer campo'],
      ],
      apps: () => [{
        type: 'mc',
        statement: 'Um isolante topológico tem:',
        correct: 'gap no bulk e estados metálicos protegidos na superfície',
        wrong: [
          'ausência de gap no bulk',
          'superfície isolante e bulk metálico',
          'gap que varia continuamente sem fechamento',
        ],
        explanation: 'O invariante topológico força estados de borda dentro do gap, protegidos por simetrias como a reversão temporal.',
      }, {
        type: 'tf',
        statement: 'O invariante topológico é um número inteiro que não muda sem fechar o gap.',
        answer: true,
        explanation: 'Enquanto o gap permanece aberto, deformações contínuas não alteram o invariante: fases topológicas distintas exigem fechar o gap na transição.',
      }],
    },
  ],
};
