export default {
  discipline: 'physics',
  subject: 'fisica-termica-cotidiano',
  orderIndex: 21,
  title: 'Física térmica no cotidiano',
  description: 'Trilha completa de física térmica no cotidiano, do básico ao intermediário.',
  context: 'Mudanças de estado, umidade, geladeira e motores mostram a termodinâmica em situações reais, com rendimento e entropia.',
  resources: [
    { title: 'Wikipédia — Termodinâmica', url: 'https://pt.wikipedia.org/wiki/Termodin%C3%A2mica', kind: 'article' },
    { title: 'Wikipédia — Máquina térmica', url: 'https://pt.wikipedia.org/wiki/M%C3%A1quina_t%C3%A9rmica', kind: 'article' },
    { title: 'Wikipédia — Efeito estufa', url: 'https://pt.wikipedia.org/wiki/Efeito_estufa', kind: 'article' },
  ],
  skills: [
    {
      id: 'fis-tcot-mudancas-estado',
      name: 'Mudanças de estado',
      description: 'Identificar fusão, vaporização, solidificação e sublimação.',
      order: 101,
      prerequisites: [],
      concepts: [
        ['Fusão', 'passagem do sólido para o líquido, com absorção de calor', 'transformação que libera calor, como quando a água vira gelo'],
        ['Vaporização', 'passagem do líquido para o vapor, por evaporação ou ebulição', 'passagem do vapor para o líquido, chamada condensação'],
        ['Solidificação', 'passagem do líquido para o sólido, com liberação de calor', 'transformação que absorve calor, como quando o gelo derrete'],
        ['Sublimação', 'passagem direta entre sólido e vapor', 'passagem do vapor para o líquido por condensação'],
      ],
      apps: () => [
        {
          type: 'tf',
          statement: 'Durante a fusão do gelo à pressão constante, a temperatura permanece em 0 °C.',
          answer: true,
          explanation: 'Enquanto há gelo e água coexistindo, o calor recebido é latente e a temperatura não muda.',
        },
        {
          type: 'mc',
          statement: 'O orvalho nas plantas, no início da manhã, se forma pela:',
          correct: 'condensação do vapor de água ao resfriar a superfície',
          wrong: [
            'fusão do gelo da atmosfera sobre a folha',
            'solidificação da água líquida em cristais',
            'sublimação do vapor direto em gelo'
          ],
          explanation: 'A superfície fria reduz a temperatura do ar junto a ela abaixo do ponto de orvalho, e o vapor condensa em gotículas.',
        },
      ],
    },
    {
      id: 'fis-tcot-pressao-vapor',
      name: 'Pressão de vapor',
      description: 'Relacionar pressão de vapor, temperatura e volatilidade.',
      order: 102,
      prerequisites: ['fis-tcot-mudancas-estado'],
      concepts: [
        ['Pressão de vapor', 'pressão exercida pelo vapor em equilíbrio com o líquido a certa temperatura', 'pressão total do ar úmido, incluindo os gases secos'],
        ['Dependência da temperatura', 'aumenta com a temperatura, pois mais moléculas escapam do líquido', 'diminui com a temperatura, pois o líquido fica mais denso'],
        ['Líquido em recipiente fechado', 'atinge equilíbrio dinâmico entre evaporação e condensação', 'cessa a evaporação quando o vapor se forma'],
        ['Volatilidade', 'líquidos com maior pressão de vapor evaporam mais facilmente, como o álcool', 'líquidos com maior pressão de vapor evaporam mais devagar'],
      ],
      apps: () => [
        {
          type: 'tf',
          statement: 'A pressão de vapor de um líquido aumenta com a temperatura.',
          answer: true,
          explanation: 'Com mais energia térmica, mais moléculas vencem a atração do líquido e passam ao vapor.',
        },
        {
          type: 'mc',
          statement: 'Em um recipiente fechado com líquido e vapor, a evaporação:',
          correct: 'continua, mas é compensada pela condensação até o equilíbrio dinâmico',
          wrong: [
            'cessa assim que o vapor se forma',
            'só ocorre se o recipiente estiver aberto',
            'inverte-se em congelamento quando a pressão aumenta'
          ],
          explanation: 'O equilíbrio é dinâmico: moléculas continuam saindo e voltando do líquido na mesma taxa, com pressão de vapor constante.',
        },
      ],
    },
    {
      id: 'fis-tcot-ebulicao',
      name: 'Ebulição e influência da pressão',
      description: 'Explicar o ponto de ebulição e o efeito da altitude no cozimento.',
      order: 103,
      prerequisites: ['fis-tcot-pressao-vapor'],
      concepts: [
        ['Ebulição', 'passagem para vapor em toda a massa do líquido, com pressão de vapor igual à externa', 'evaporação que ocorre só na superfície, em qualquer temperatura'],
        ['Influência da pressão', 'quanto maior a pressão externa, maior o ponto de ebulição', 'quanto maior a pressão, menor o ponto de ebulição'],
        ['Ebulição a 100 °C', 'ocorre para a água apenas na pressão de 1 atm', 'ocorre para a água em qualquer pressão, pois é propriedade do líquido'],
        ['Altitude e cozimento', 'em grandes altitudes a água ferve abaixo de 100 °C e o alimento cozinha mais devagar', 'em grandes altitudes a água ferve acima de 100 °C, acelerando o cozimento'],
      ],
      apps: () => [
        {
          type: 'tf',
          statement: 'Em grandes altitudes, a água ferve a uma temperatura menor que 100 °C.',
          answer: true,
          explanation: 'A pressão atmosférica é menor, e o líquido ferve quando sua pressão de vapor iguala a pressão externa.',
        },
        {
          type: 'mc',
          statement: 'No topo de uma montanha, o alimento cozinha mais devagar em água fervente porque:',
          correct: 'a pressão menor reduz o ponto de ebulição da água',
          wrong: [
            'a água não ferve acima de 1000 m de altitude',
            'o fogo queima com menos oxigênio, produzindo menos calor sempre',
            'a água fica mais densa e demora a aquecer'
          ],
          explanation: 'Com pressão externa menor, a água ferve abaixo de 100 °C, e a temperatura do banho-maria é menor, atrasando o cozimento.',
        },
      ],
    },
    {
      id: 'fis-tcot-umidade',
      name: 'Umidade e ponto de orvalho',
      description: 'Distinguir umidade absoluta e relativa e prever condensação.',
      order: 104,
      prerequisites: ['fis-tcot-ebulicao'],
      concepts: [
        ['Umidade absoluta', 'massa de vapor por volume de ar, em g/m³', 'razão entre massa de ar seco e vapor, sem unidade'],
        ['Umidade relativa', 'razão percentual entre pressão de vapor atual e a de saturação na temperatura', 'quantidade total de água líquida presente no ar'],
        ['Ponto de orvalho', 'temperatura em que o vapor começa a condensar, com umidade relativa de 100%', 'temperatura máxima do dia, quando a umidade é mínima'],
        ['Saturação', 'limite de vapor que o ar pode conter a dada temperatura', 'quantidade de vapor constante em qualquer temperatura'],
      ],
      apps: ({ pick }) => {
        const es = pick([20, 40]);
        const ur = pick([0.25, 0.5, 0.75]);
        const e = es * ur;
        return [
          {
            type: 'tf',
            statement: 'Ao resfriar o ar até o ponto de orvalho, o vapor começa a condensar.',
            answer: true,
            explanation: 'No ponto de orvalho o ar está saturado; abaixo dele, o excesso de vapor condensa em gotículas.',
          },
          {
            type: 'numeric',
            statement: `A pressão de vapor atual do ar é ${e} hPa e a de saturação, na mesma temperatura, é ${es} hPa. Qual é a umidade relativa, em porcentagem?`,
            value: 100 * (e / es),
            explanation: `UR = 100·e/e_s = 100·${e}/${es} = ${100 * (e / es)}%.`,
          },
          {
            type: 'mc',
            statement: 'Em um dia quente e muito úmido, a sensação de abafamento ocorre porque:',
            correct: 'a alta umidade relativa reduz a evaporação do suor e a perda de calor pelo corpo',
            wrong: [
              'o ar úmido conduz mais calor para o corpo do que o seco',
              'o vapor de água aquece o corpo por radiação',
              'a umidade aumenta a temperatura do ar em vários graus'
            ],
            explanation: 'O suor resfria o corpo ao evaporar; com o ar saturado, a evaporação fica lenta e o corpo perde menos calor.',
          },
        ];
      },
    },
    {
      id: 'fis-tcot-geladeira',
      name: 'Geladeira e ar-condicionado',
      description: 'Explicar a refrigeração doméstica por ciclos de evaporação e compressão.',
      order: 105,
      prerequisites: ['fis-tcot-umidade'],
      concepts: [
        ['Geladeira', 'remove calor do interior e o libera no ambiente, gastando trabalho', 'cria frio do nada, sem transferir calor para fora'],
        ['Ciclo de refrigeração', 'evaporação absorve calor no interior; condensação libera calor na serpentina externa', 'compressão do líquido no congelador para retirar calor'],
        ['Papel do compressor', 'aumenta a pressão do fluido, permitindo que ele condense liberando calor', 'só empurra o ar frio para dentro da geladeira'],
        ['Segunda lei', 'o calor flui do frio para o quente apenas com trabalho externo', 'o calor flui espontaneamente do frio para o quente'],
      ],
      apps: () => [
        {
          type: 'tf',
          statement: 'A geladeira transfere calor do interior para o ambiente externo.',
          answer: true,
          explanation: 'Ela não cria frio: bombeia calor para fora, consumindo trabalho do compressor, por isso sua traseira esquenta.',
        },
        {
          type: 'mc',
          statement: 'Com a porta da geladeira aberta em uma cozinha fechada, a temperatura média da cozinha:',
          correct: 'não cai: o calor retirado do interior é liberado no ambiente, além da energia do compressor',
          wrong: [
            'cai, pois o frio escapa da geladeira',
            'permanece exatamente igual, pois a geladeira apenas circula o ar',
            'cai pela metade, pois a geladeira desumidifica o ar'
          ],
          explanation: 'A geladeira é bomba de calor: retira Q_fria de dentro, mas libera Q_fria + W atrás; com a porta aberta, o saldo é aquecimento.',
        },
      ],
    },
    {
      id: 'fis-tcot-maquina-termica',
      name: 'Máquinas térmicas e rendimento',
      description: 'Calcular rendimento e aplicar a segunda lei a máquinas reais.',
      order: 106,
      prerequisites: ['fis-tcot-geladeira'],
      concepts: [
        ['Máquina térmica', 'converte calor em trabalho entre fonte quente e fria', 'converte trabalho em calor sem fonte fria'],
        ['Rendimento da máquina', '$\\eta = 1 - \\frac{Q_{fria}}{Q_{quente}}$', '$\\eta = \\frac{Q_{quente}}{Q_{fria}}$, que passaria de 1'],
        ['Fonte quente e fria', 'a máquina recebe calor da quente, realiza trabalho e cede calor à fria', 'a máquina só precisa da fonte quente, pois a fria é opcional'],
        ['Segunda lei e rendimento', 'nenhuma máquina tem rendimento 100% operando em ciclo', 'máquinas ideais podem ter rendimento de 100% com muito tempo'],
      ],
      formulas: ['$\\eta = 1 - \\frac{Q_{fria}}{Q_{quente}}$'],
      apps: ({ pick }) => {
        const Qq = 1000;
        const Qf = pick([200, 400, 600]);
        const eta = 100 * (1 - Qf / Qq);
        return [
          {
            type: 'numeric',
            statement: `Uma máquina térmica recebe ${Qq} J da fonte quente e cede ${Qf} J à fonte fria. Qual é o rendimento, em porcentagem?`,
            value: eta,
            explanation: `η = 1 - Q_fria/Q_quente = 1 - ${Qf}/${Qq} = ${eta / 100}, ou ${eta}%.`,
          },
          {
            type: 'numeric',
            statement: `Uma máquina térmica recebe ${Qq} J da fonte quente e cede ${Qf} J à fonte fria. Qual é o trabalho realizado, em joules?`,
            value: Qq - Qf,
            explanation: `W = Q_quente - Q_fria = ${Qq} - ${Qf} = ${Qq - Qf} J.`,
          },
          {
            type: 'mc',
            statement: 'Nenhuma máquina térmica em ciclo tem rendimento de 100% porque:',
            correct: 'precisa ceder calor à fonte fria, como exige a segunda lei',
            wrong: [
              'o atrito sempre aquece a fonte quente',
              'a energia não se conserva nas máquinas',
              'o trabalho é sempre maior que o calor recebido'
            ],
            explanation: 'Para converter calor em trabalho continuamente em ciclo, parte do calor deve ir à fonte fria: só uma máquina de uma fonte (100%) violaria a segunda lei.',
          },
        ];
      },
    },
    {
      id: 'fis-tcot-ciclo-carnot',
      name: 'Ciclo de Carnot',
      description: 'Calcular o rendimento máximo entre duas temperaturas.',
      order: 201,
      prerequisites: ['fis-tcot-maquina-termica'],
      concepts: [
        ['Ciclo de Carnot', 'duas isotérmicas e duas adiabáticas reversíveis, com rendimento máximo', 'ciclo com duas isocóricas, que teria rendimento máximo'],
        ['Rendimento de Carnot', '$\\eta = 1 - \\frac{T_{fria}}{T_{quente}}$, temperaturas em kelvin', '$\\eta = 1 - \\frac{T_{quente}}{T_{fria}}$, invertendo as temperaturas'],
        ['Temperaturas em kelvin', 'obrigatórias na fórmula de Carnot', 'podem ser em Celsius, pois a razão não muda'],
        ['Teorema de Carnot', 'nenhuma máquina entre as mesmas temperaturas supera o rendimento de Carnot', 'máquinas reais podem superar Carnot com atrito menor'],
      ],
      formulas: ['$\\eta_{Carnot} = 1 - \\frac{T_f}{T_q}$'],
      apps: ({ pick }) => {
        const [Tf, Tq] = pick([[200, 400], [300, 400], [200, 500], [300, 500], [300, 600]]);
        const eta = (1 - Tf / Tq) * 100;
        return [
          {
            type: 'numeric',
            statement: `Qual é o rendimento máximo, em porcentagem, de uma máquina que opera entre ${Tf} K e ${Tq} K?`,
            value: eta,
            explanation: `η = 1 - T_fria/T_quente = 1 - ${Tf}/${Tq} = ${eta / 100}, ou ${eta}%.`,
          },
          {
            type: 'numeric',
            statement: `Uma máquina de Carnot opera entre ${Tq} K e uma fonte fria, com rendimento de ${eta}%. Qual é a temperatura da fonte fria, em K?`,
            value: Tq * (1 - eta / 100),
            explanation: `η = 1 - T_f/T_q, logo T_f = T_q·(1 - η) = ${Tq}·(1 - ${eta / 100}) = ${Tf} K.`,
          },
          {
            type: 'mc',
            statement: 'O ciclo de Carnot é composto por:',
            correct: 'duas isotérmicas e duas adiabáticas reversíveis',
            wrong: [
              'duas isotérmicas e duas isocóricas',
              'quatro adiabáticas',
              'duas isobáricas e duas isocóricas'
            ],
            explanation: 'Alternam-se trocas de calor reversíveis (isotérmicas) com expansões e compressões sem troca de calor (adiabáticas), o que maximiza o rendimento.',
          },
        ];
      },
    },
    {
      id: 'fis-tcot-entropia',
      name: 'Entropia e segunda lei',
      description: 'Interpretar entropia, irreversibilidade e equilíbrio térmico.',
      order: 202,
      prerequisites: ['fis-tcot-ciclo-carnot'],
      concepts: [
        ['Entropia', 'medida da dispersão de energia, que cresce em processos irreversíveis', 'energia total do sistema, que se conserva sempre'],
        ['Segunda lei da termodinâmica', 'a entropia do universo não diminui em processos espontâneos', 'a entropia do universo sempre diminui nos processos espontâneos'],
        ['Processo reversível', 'tem variação de entropia nula no universo, com $\\Delta S = Q/T$ nos caminhos', 'tem entropia sempre crescente, pois não pode ser desfeito'],
        ['Morte térmica', 'idealização de equilíbrio máximo em que não há mais trabalho útil disponível', 'estado em que a entropia se anula e tudo congela'],
      ],
      formulas: ['$\\Delta S = \\frac{Q}{T}$ (processo reversível)'],
      apps: ({ pick, decimal }) => {
        const Q = pick([200, 400, 600]);
        const T = pick([200, 400]);
        const dS = Q / T;
        return [
          {
            type: 'tf',
            statement: 'Em um sistema isolado, a entropia nunca diminui.',
            answer: true,
            explanation: 'A segunda lei garante ΔS ≥ 0 para o universo; em sistema isolado, a entropia só cresce ou se mantém em processos reversíveis.',
          },
          {
            type: 'numeric',
            statement: `Um sistema recebe ${Q} J de calor de forma reversível a ${T} K. Qual é a variação de entropia, em J/K?`,
            value: dS,
            explanation: `ΔS = Q/T = ${Q}/${T} = ${decimal(dS)} J/K.`,
          },
          {
            type: 'mc',
            statement: 'A segunda lei da termodinâmica afirma que, em processos espontâneos:',
            correct: 'a entropia total do universo aumenta (ou se mantém, em processos reversíveis)',
            wrong: [
              'a entropia total sempre diminui',
              'a energia total do universo aumenta',
              'a entropia se conserva em qualquer processo'
            ],
            explanation: 'Processos reais são irreversíveis e geram entropia: ΔS_universo ≥ 0, com igualdade apenas no limite reversível.',
          },
        ];
      },
    },
    {
      id: 'fis-tcot-conducao-casa',
      name: 'Condução térmica em paredes e roupas',
      description: 'Aplicar Fourier ao isolamento doméstico e ao vestuário.',
      order: 203,
      prerequisites: ['fis-tcot-entropia'],
      concepts: [
        ['Isolamento de paredes', 'reduz o fluxo de calor por condução com materiais de baixa condutividade', 'aumenta a condução para equilibrar a temperatura mais rápido'],
        ['Roupas de inverno', 'isolam o corpo e reduzem a perda de calor', 'produzem calor para aquecer o corpo'],
        ['Vidro duplo', 'a camada de ar reduz condução e convecção entre ambientes', 'aumenta a perda de calor por ter duas superfícies'],
        ['Condução em uma parede', '$\\Phi = \\frac{k A \\Delta T}{L}$, maior com maior área e menor espessura', '$\\Phi = \\frac{k A L}{\\Delta T}$, com espessura no numerador'],
      ],
      formulas: ['$\\Phi = \\frac{k A \\Delta T}{L}$'],
      apps: ({ randint, pick }) => {
        const A = randint(1, 4);
        const dT = randint(10, 40);
        const phi = 5 * A * dT;
        const k = pick([0.5, 1]);
        const L = pick([0.1, 0.2]);
        const phi2 = (k * A * dT) / L;
        return [
          {
            type: 'numeric',
            statement: `Uma janela de ${A} m², com condutividade 0,5 W/(m·K) e espessura 0,1 m, separa ambientes com diferença de ${dT} °C. Qual é o fluxo de calor, em watts?`,
            value: phi,
            explanation: `Φ = kAΔT/L = 0,5·${A}·${dT}/0,1 = ${phi} W.`,
          },
          {
            type: 'numeric',
            statement: `Uma parede de ${A} m² e ${String(L).replace('.', ',')} m de espessura, com condutividade ${String(k).replace('.', ',')} W/(m·K), separa ambientes com diferença de ${dT} °C. Qual é o fluxo de calor, em watts?`,
            value: phi2,
            explanation: `Φ = kAΔT/L = ${String(k).replace('.', ',')}·${A}·${dT}/${String(L).replace('.', ',')} = ${phi2} W.`,
          },
          {
            type: 'mc',
            statement: 'Para reduzir a perda de calor de uma casa no inverno, o mais eficaz é:',
            correct: 'usar isolantes de baixa condutividade e vedar frestas, reduzindo condução e convecção',
            wrong: [
              'aumentar a área de vidro simples nas janelas',
              'deixar janelas abertas para o ar circular',
              'pintar as paredes de preto para absorver mais calor'
            ],
            explanation: 'A perda ocorre por condução nas paredes e por convecção nas frestas; isolamento e vedação atacam as duas vias.',
          },
        ];
      },
    },
    {
      id: 'fis-tcot-efeito-estufa',
      name: 'Efeito estufa e balanço radiativo',
      description: 'Explicar o efeito estufa natural e sua intensificação antrópica.',
      order: 204,
      prerequisites: ['fis-tcot-conducao-casa'],
      concepts: [
        ['Efeito estufa', 'retenção de radiação infravermelha por gases como CO₂ e vapor de água', 'reflexão de toda a luz solar de volta ao espaço pelos gases'],
        ['Balanço radiativo', 'equilíbrio entre energia solar absorvida e energia emitida pela Terra', 'equilíbrio entre calor interno da Terra e radiação solar'],
        ['Gases de efeito estufa', 'absorvem e reemitem radiação infravermelha emitida pela superfície', 'absorvem apenas a luz visível e por isso aquecem a atmosfera'],
        ['Intensificação antrópica', 'o aumento de concentração de gases pela queima de combustíveis fósseis eleva a temperatura média', 'reduz a temperatura porque a fumaça bloqueia o Sol'],
      ],
      apps: () => [
        {
          type: 'tf',
          statement: 'O efeito estufa natural é essencial para manter a temperatura média da Terra habitável.',
          answer: true,
          explanation: 'Sem ele, a temperatura média seria dezenas de graus menor; o problema é a intensificação antrópica.',
        },
        {
          type: 'mc',
          statement: 'Os gases de efeito estufa atuam principalmente:',
          correct: 'absorvendo e reemitindo radiação infravermelha emitida pela superfície',
          wrong: [
            'refletindo toda a luz solar de volta ao espaço',
            'impedindo a entrada de qualquer radiação solar',
            'bloqueando o oxigênio da atmosfera'
          ],
          explanation: 'A superfície emite infravermelho, que é absorvido por CO₂, vapor de água e metano; parte dessa energia é reemitida para baixo, aquecendo a baixa atmosfera.',
        },
      ],
    },
    {
      id: 'fis-tcot-vapor-agua',
      name: 'Vapor de água e panelas',
      description: 'Analisar condensação, calor latente e panelas tampadas.',
      order: 205,
      prerequisites: ['fis-tcot-efeito-estufa'],
      concepts: [
        ['Vapor de água na cozinha', 'condensa nas superfícies frias liberando calor latente', 'não transfere calor, pois já é água'],
        ['Queimadura por vapor', 'é mais grave que por água fervente porque libera calor latente na condensação', 'é menos grave, pois o vapor tem menor densidade'],
        ['Panela tampada', 'retém vapor e reduz a perda de calor, acelerando o aquecimento', 'impede a troca de calor e por isso atrasa o cozimento'],
        ['Vapor em recipiente fechado', 'aumenta a pressão com a temperatura, como na panela de pressão', 'mantém a pressão sempre igual à atmosférica'],
      ],
      apps: () => [
        {
          type: 'tf',
          statement: 'Uma queimadura por vapor pode ser pior que por água fervente, pois a condensação libera calor latente.',
          answer: true,
          explanation: 'Além do calor sensível, o vapor cede calor latente ao condensar sobre a pele.',
        },
        {
          type: 'mc',
          statement: 'Tapar a panela acelera o aquecimento da água porque:',
          correct: 'retém o vapor, reduzindo a perda de calor por evaporação',
          wrong: [
            'duplica a pressão interna em qualquer panela',
            'impede a troca de calor e por isso atrasa o cozimento',
            'aumenta o calor específico da água'
          ],
          explanation: 'Sem tampa, parte da energia sai com o vapor; com tampa, o vapor condensa de volta e conserva energia no sistema, aquecendo mais rápido.',
        },
      ],
    },
    {
      id: 'fis-tcot-motores',
      name: 'Motores a combustão reais',
      description: 'Entender ciclos Otto, rendimento real e poluentes.',
      order: 206,
      prerequisites: ['fis-tcot-vapor-agua'],
      concepts: [
        ['Motor a combustão', 'queima combustível para gerar gases a alta pressão que realizam trabalho', 'usa a expansão magnética do combustível para girar o eixo'],
        ['Ciclo Otto', 'admissão, compressão, explosão e escape em motor a gasolina', 'ciclo de quatro tempos com dois tempos de compressão consecutivos'],
        ['Rendimento real', 'menor que o de Carnot, por perdas de calor, atrito e processos irreversíveis', 'maior que o de Carnot, pois usa explosões mais energéticas'],
        ['Escape e poluição', 'gases queimados liberam CO₂ e poluentes, reduzíveis com catalisador', 'o catalisador elimina todo o CO₂ produzido pelo motor'],
      ],
      apps: () => [
        {
          type: 'tf',
          statement: 'O rendimento de um motor a combustão real é menor que o de Carnot entre as mesmas temperaturas.',
          answer: true,
          explanation: 'Irreversibilidades, perdas de calor e atrito reduzem o rendimento real abaixo do limite teórico de Carnot.',
        },
        {
          type: 'mc',
          statement: 'O catalisador instalado no escapamento de um carro:',
          correct: 'converte poluentes em gases menos nocivos, mas não elimina o CO₂',
          wrong: [
            'elimina todo o CO₂ produzido pelo motor',
            'aumenta o rendimento do motor em 50%',
            'reduz a temperatura da explosão a zero'
          ],
          explanation: 'O catalisador acelera reações que transformam CO, NOₓ e hidrocarbonetos em CO₂, N₂ e água; o CO₂ continua sendo emitido.',
        },
      ],
    },
    {
      id: 'fis-tcot-refrigeracao',
      name: 'Refrigeração e coeficiente de desempenho',
      description: 'Calcular COP e comparar bomba de calor e refrigerador.',
      order: 207,
      prerequisites: ['fis-tcot-motores'],
      concepts: [
        ['Coeficiente de desempenho', '$COP = \\frac{Q_{fria}}{W}$, calor removido por trabalho', '$COP = \\frac{W}{Q_{fria}}$, invertendo a razão'],
        ['Bomba de calor', 'transfere calor do ambiente frio para o quente, podendo aquecer mais do que consome em trabalho', 'cria energia térmica do nada, violando a primeira lei'],
        ['Ciclo de refrigeração por compressão', 'compressor, condensador, válvula e evaporador movem o fluido', 'ciclo que dispensa trabalho, movido apenas pelo calor ambiente'],
        ['Relação COP e rendimento', 'para refrigerador entre Tf e Tq, $COP_{max} = \\frac{T_f}{T_q - T_f}$', '$COP_{max} = \\frac{T_q}{T_q - T_f}$, usando a fonte quente'],
      ],
      formulas: ['$COP = \\frac{Q_{fria}}{W}$'],
      apps: ({ pick, decimal }) => {
        const W = pick([50, 100, 200]);
        const k = pick([2, 3, 4]);
        const Qf = W * k;
        const cop = Qf / W;
        const Tf = pick([200, 250, 300]);
        const Tq = Tf + pick([100, 200]);
        const copMax = Tf / (Tq - Tf);
        return [
          {
            type: 'numeric',
            statement: `Um refrigerador remove ${Qf} J do ambiente frio consumindo ${W} J de trabalho. Qual é o coeficiente de desempenho (COP)?`,
            value: cop,
            explanation: `COP = Q_fria/W = ${Qf}/${W} = ${cop}.`,
          },
          {
            type: 'numeric',
            statement: `Um refrigerador ideal opera entre ${Tf} K (fonte fria) e ${Tq} K (fonte quente). Qual é o COP máximo?`,
            value: copMax,
            explanation: `COP_max = T_f/(T_q - T_f) = ${Tf}/(${Tq} - ${Tf}) = ${decimal(copMax)}.`,
          },
          {
            type: 'mc',
            statement: 'Uma bomba de calor pode aquecer mais do que consome em trabalho porque:',
            correct: 'transfere calor do ambiente frio para o quente, somando-o ao trabalho',
            wrong: [
              'cria energia térmica do nada',
              'viola a primeira lei para aquecer mais',
              'tem COP sempre menor que 1'
            ],
            explanation: 'A bomba de calor move Q_fria do lado frio e entrega Q_quente = Q_fria + W no lado quente: o calor útil é maior que o trabalho consumido.',
          },
        ];
      },
    },
    {
      id: 'fis-tcot-aplicacoes',
      name: 'Aplicações: cozimento, clima e energia',
      description: 'Integrar os conceitos térmicos em situações do dia a dia.',
      order: 208,
      prerequisites: ['fis-tcot-refrigeracao'],
      concepts: [
        ['Cozimento em panela de pressão', 'a pressão maior eleva a temperatura de ebulição e acelera a cocção', 'a pressão menor reduz a temperatura e acelera a cocção'],
        ['Sensação térmica corporal', 'depende de vento, umidade e radiação, não apenas da temperatura medida pelo termômetro', 'é medida diretamente por um termômetro comum'],
        ['Climatização', 'o ar-condicionado retira calor e umidade do ambiente interno', 'o ar-condicionado aquece o ambiente interno enquanto desumidifica'],
        ['Coleta de energia solar', 'painéis absorvem radiação e a convertem em calor ou eletricidade', 'painéis usam condução com o subsolo como fonte principal'],
      ],
      apps: () => [
        {
          type: 'mc',
          statement: 'Por que sentimos mais frio com vento em um dia gelado?',
          correct: 'o vento aumenta a taxa de perda de calor pela pele',
          wrong: [
            'o vento reduz a temperatura do corpo a zero',
            'o vento aquece o ar ao redor do corpo',
            'o vento impede a transpiração e congela a pele',
          ],
          explanation: 'A camada de ar aquecida junto à pele é renovada, aumentando a convecção e a perda de calor, o que reduz a sensação térmica.',
        },
        {
          type: 'mc',
          statement: 'Um ar-condicionado com a unidade condensadora instalada dentro do próprio quarto tende a:',
          correct: 'aquecer o quarto, pois libera no ar o calor retirado mais o trabalho do compressor',
          wrong: [
            'resfriar o quarto, pois produz frio',
            'não alterar a temperatura, apenas a umidade',
            'desligar automaticamente por segurança'
          ],
          explanation: 'Bomba de calor: Q_quente = Q_fria + W é liberado atrás da unidade; dentro do quarto, o saldo é aquecimento.',
        },
      ],
    },
  ],
};
