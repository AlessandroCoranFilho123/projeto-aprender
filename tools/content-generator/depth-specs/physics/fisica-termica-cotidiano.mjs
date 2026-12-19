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
      apps: () => [
        {
          type: 'tf',
          statement: 'Ao resfriar o ar até o ponto de orvalho, o vapor começa a condensar.',
          answer: true,
          explanation: 'No ponto de orvalho o ar está saturado; abaixo dele, o excesso de vapor condensa em gotículas.',
        },
      ],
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
      apps: () => [
        {
          type: 'tf',
          statement: 'Em um sistema isolado, a entropia nunca diminui.',
          answer: true,
          explanation: 'A segunda lei garante ΔS ≥ 0 para o universo; em sistema isolado, a entropia só cresce ou se mantém em processos reversíveis.',
        },
      ],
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
      apps: ({ randint }) => {
        const A = randint(1, 4);
        const dT = randint(10, 40);
        const phi = 5 * A * dT;
        return [
          {
            type: 'numeric',
            statement: `Uma janela de ${A} m², com condutividade 0,5 W/(m·K) e espessura 0,1 m, separa ambientes com diferença de ${dT} °C. Qual é o fluxo de calor, em watts?`,
            value: phi,
            explanation: `Φ = kAΔT/L = 0,5·${A}·${dT}/0,1 = ${phi} W.`,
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
      apps: ({ pick }) => {
        const W = pick([50, 100, 200]);
        const k = pick([2, 3, 4]);
        const Qf = W * k;
        const cop = Qf / W;
        return [
          {
            type: 'numeric',
            statement: `Um refrigerador remove ${Qf} J do ambiente frio consumindo ${W} J de trabalho. Qual é o coeficiente de desempenho (COP)?`,
            value: cop,
            explanation: `COP = Q_fria/W = ${Qf}/${W} = ${cop}.`,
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
        ['Sensação térmica', 'depende de vento, umidade e radiação, não só da temperatura do ar', 'é medida diretamente por um termômetro comum'],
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
      ],
    },
  ],
};
