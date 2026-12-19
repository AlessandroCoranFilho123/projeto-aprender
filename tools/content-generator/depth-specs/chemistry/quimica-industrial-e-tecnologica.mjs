// Química industrial e tecnológica (orderIndex 34).
const S = (id, name, description, order, prerequisites, concepts, extra = {}) => ({
  id, name, description, order, prerequisites, concepts, ...extra,
});

const P = 'qui-quimica-industrial-e-tecnologica';

const spec = {
  discipline: 'chemistry',
  subject: 'quimica-industrial-e-tecnologica',
  orderIndex: 34,
  title: 'Química industrial e tecnológica',
  description: 'Trilha completa de processos químicos industriais: balanços, reatores, Haber-Bosch, contato, petróleo, petroquímica, polímeros, fármacos, catálise, separação, segurança, risco, controle, economia e alimentos.',
  context: 'Este tema percorre a cadeia industrial química, dos balanços e reatores aos processos consolidados, à segurança e às métricas de sustentabilidade.',
  resources: [
    { title: 'Wikipédia — Engenharia química', url: 'https://pt.wikipedia.org/wiki/Engenharia_qu%C3%ADmica', kind: 'article' },
  ],
  skills: [
    S(`${P}-balancos`, 'Balanços de massa e energia',
      'Calcular conversão, seletividade e rendimento de processos.',
      201, [], [
        ['Balanço de massa', 'acúmulo = entrada - saída + geração - consumo', 'entrada sempre igual à saída, mesmo com reação'],
        ['Conversão', 'fração do reagente limitante convertida em produto', 'fração de produto recuperada após a separação'],
        ['Seletividade', 'fração do reagente convertido que vai para o produto desejado', 'fração de reagente não convertido'],
        ['Rendimento global', 'produto obtido em relação ao máximo teórico, incluindo separação e reciclo', 'apenas a conversão do reator'],
      ], {
        apps: ({ pick }) => {
          const n0 = pick([100, 200]);
          const X = pick([0.5, 0.6, 0.75, 0.8]);
          const reagido = Math.round(n0 * X);
          return [{
            type: 'numeric',
            statement: `Em um reator alimentado com ${n0} mol de A e conversão de ${String(X * 100).replace('.', ',')}%, quantos mol de A reagiram?`,
            value: reagido,
            explanation: `n_reagido = n0 × X = ${n0} × ${String(X).replace('.', ',')} = ${reagido} mol.`,
          }];
        },
      }),
    S(`${P}-reatores`, 'Reatores químicos',
      'Comparar batelada, CSTR e PFR e calcular tempo de residência.',
      211, [`${P}-balancos`], [
        ['Reator batelada', 'sem entrada ou saída durante a reação, operação descontínua', 'reator com fluxo contínuo permanente'],
        ['CSTR', 'mistura perfeita com saída de composição igual à do tanque', 'reator sem mistura, com gradiente de concentração ao longo do volume'],
        ['PFR', 'fluxo em pistão com gradiente axial de concentração', 'reator perfeitamente misturado com composição uniforme'],
        ['Tempo de residência', 'volume do reator dividido pela vazão volumétrica', 'massa do reator dividida pela massa de catalisador'],
      ], {
        apps: ({ randint, pick }) => {
          const tau = randint(2, 10);
          const v0 = pick([10, 20, 50]);
          const V = tau * v0;
          return [{
            type: 'numeric',
            statement: `Um CSTR de ${V} L opera com vazão de ${v0} L/min. Qual é o tempo de residência, em min?`,
            value: tau,
            explanation: `τ = V/v0 = ${V}/${v0} = ${tau} min.`,
          }];
        },
      }),
    S(`${P}-haber-bosch`, 'Processo Haber-Bosch',
      'Analisar o compromisso cinética-equilíbrio na síntese de amônia.',
      301, [`${P}-reatores`], [
        ['Síntese de amônia', 'N2 + 3H2 -> 2NH3, exotérmica e com redução do número de mols', 'N2 + H2 -> NH3, endotérmica e sem variação de volume'],
        ['Compromisso cinética-equilíbrio', 'temperatura moderada e pressão alta favorecem o rendimento sem congelar a cinética', 'temperatura altíssima favorece tanto a cinética quanto o equilíbrio'],
        ['Catalisador de ferro', 'Fe com promotores como K2O e Al2O3 acelera a aproximação do equilíbrio', 'catalisador que desloca o equilíbrio para mais amônia'],
        ['Le Chatelier aplicado', 'aumentar a pressão e retirar NH3 deslocam para os produtos', 'aumentar a temperatura desloca para os produtos na reação exotérmica'],
      ], {
        formulas: ['$N_2 + 3H_2 \\rightleftharpoons 2NH_3$'],
        apps: ({ randint }) => {
          const n = randint(1, 5);
          const nh3 = 2 * n;
          return [{
            type: 'numeric',
            statement: `Em um reator alimentado com ${n} mol de N2 em excesso de H2, qual o número máximo de mol de NH3 formados?`,
            value: nh3,
            explanation: `Pela estequiometria N2 + 3H2 -> 2NH3, ${n} mol de N2 rendem 2 × ${n} = ${nh3} mol de NH3.`,
          }];
        },
      }),
    S(`${P}-contato`, 'Processo de contato',
      'Produzir ácido sulfúrico a partir de SO2.',
      311, [`${P}-haber-bosch`], [
        ['Oxidação de SO2', '2 SO2 + O2 -> 2 SO3, exotérmica e catalisada por V2O5', 'SO2 + H2O -> H2SO4 em uma única etapa sem catalisador'],
        ['Absorção em H2SO4', 'SO3 é absorvido em ácido sulfúrico concentrado formando oleum, depois diluído', 'SO3 hidratado diretamente com água sem formar névoa'],
        ['Névoa de ácido', 'a hidratação direta do SO3 com água gera névoa difícil de condensar', 'produto desejado que sempre aumenta o rendimento'],
        ['Leitos catalíticos', 'múltiplos leitos com troca de calor entre eles para controlar a temperatura', 'temperatura mantida no máximo para favorecer o equilíbrio exotérmico'],
      ]),
    S(`${P}-petroleo`, 'Petróleo e refino',
      'Distinguir destilação, craqueamento, reforma e hidrotratamento.',
      321, [`${P}-contato`], [
        ['Destilação fracionada', 'separa frações por faixa de ebulição e massa molar', 'separa por densidade em um único tanque'],
        ['Craqueamento', 'quebra de moléculas grandes em menores de maior valor', 'união de moléculas pequenas em cadeias maiores'],
        ['Reforma catalítica', 'melhora a octanagem por isomerização, ciclização e desidrogenação', 'remoção de enxofre com hidrogênio'],
        ['Hidrotratamento', 'remove enxofre e nitrogênio com H2 e catalisador', 'aumenta a octanagem por reforma'],
      ]),
    S(`${P}-petroquimica`, 'Petroquímica',
      'Ligar nafta, eteno e gás de síntese aos derivados.',
      331, [`${P}-petroleo`], [
        ['Nafta como matéria-prima', 'fração usada para produzir eteno e propeno por craqueamento a vapor', 'resíduo sem valor que só se queima'],
        ['Eteno', 'monômero central para polietileno e outros derivados', 'produto final que não se polimeriza'],
        ['Reforma de metano', 'CH4 + H2O -> CO + 3H2 gera gás de síntese', 'CH4 + O2 -> CO2 + H2O é o único processo de síntese'],
        ['Gás de síntese', 'mistura de CO e H2 usada em metanol e Fischer-Tropsch', 'mistura apenas de N2 e O2 do ar'],
      ], {
        formulas: ['$CH_4 + H_2O \\rightarrow CO + 3H_2$'],
      }),
    S(`${P}-polimeros-industriais`, 'Polímeros industriais',
      'Comparar poliolefinas e seus processos de produção.',
      341, [`${P}-petroquimica`], [
        ['PEAD', 'polietileno de alta densidade, semicristalino e rígido', 'polietileno amorfo e muito flexível'],
        ['PEBD', 'polietileno ramificado, menos cristalino e mais flexível', 'polietileno linear de alta cristalinidade'],
        ['Catalisador de Ziegler-Natta', 'controla a estereoquímica e a distribuição das poliolefinas', 'catalisador ácido que degrada o monômero'],
        ['PVC', 'policloreto de vinila obtido por polimerização radicalar do cloreto de vinila', 'poliamida obtida por condensação de diaminas'],
      ]),
    S(`${P}-farmacos`, 'Síntese de fármacos',
      'Aplicar quiralidade, GMP e química medicinal.',
      351, [`${P}-polimeros-industriais`], [
        ['Intermediário avançado', 'molécula próxima do princípio ativo no esquema sintético', 'produto final já formulado em comprimidos'],
        ['Quiralidade do fármaco', 'enantiômeros podem ter atividades farmacológicas distintas', 'enantiômeros sempre têm a mesma atividade'],
        ['GMP', 'boas práticas de fabricação com rastreabilidade e validação', 'regras opcionais que não afetam a qualidade'],
        ['Química medicinal', 'otimiza potência, seletividade, ADME e toxicidade', 'etapa de embalagem do medicamento'],
      ]),
    S(`${P}-catalise-industrial`, 'Catálise industrial',
      'Relacionar catalisador sólido, desativação e regeneração.',
      361, [`${P}-farmacos`], [
        ['Catalisador heterogêneo industrial', 'sólido poroso que permite separação fácil e regeneração', 'gás dissolvido que não pode ser separado da mistura'],
        ['Desativação por coque', 'deposição de carbono que bloqueia sítios ativos', 'ganho de área ativa pela queima do carbono'],
        ['Regeneração', 'queima do coque ou tratamento que restaura a atividade', 'descarte imediato do catalisador após cada ciclo'],
        ['Leito fluidizado', 'partículas em suspensão com melhor transferência de calor', 'catalisador imóvel sem mistura de partículas'],
      ]),
    S(`${P}-separacao`, 'Separação e purificação',
      'Escolher destilação, extração, cristalização e adsorção.',
      371, [`${P}-catalise-industrial`], [
        ['Destilação industrial', 'separação por volatilidade relativa em pratos ou recheios', 'separação apenas por tamanho de partícula'],
        ['Extração líquido-líquido', 'transferência de soluto entre solventes imiscíveis', 'separação de gases por membranas apenas'],
        ['Cristalização', 'purificação por formação de cristais com exclusão de impurezas', 'dissolução completa com impurezas no produto'],
        ['Razão de refluxo', 'afeta a pureza e o consumo de energia na destilação', 'vazão de produto destilado final sem retorno'],
      ]),
    S(`${P}-seguranca`, 'Segurança de processos',
      'Usar matriz de risco, fichas de segurança e camadas de proteção.',
      381, [`${P}-separacao`], [
        ['Matriz de risco', 'probabilidade vezes severidade de um cenário', 'mitigação calculada apenas pela frequência'],
        ['FISPQ', 'ficha com perigos, primeiros socorros e orientações de manuseio', 'certificado de qualidade do lote produzido'],
        ['LOPA', 'camadas de proteção que reduzem o risco a níveis toleráveis', 'lista de equipamentos sem avaliação de risco'],
        ['Zona classificada', 'área com risco de atmosfera explosiva', 'local onde qualquer equipamento elétrico pode ser usado'],
      ]),
    S(`${P}-hazop`, 'Análise de risco e HAZOP',
      'Conduzir análises sistemáticas de desvios de processo.',
      391, [`${P}-seguranca`], [
        ['HAZOP', 'análise sistemática de desvios por palavras-guia nas variáveis de processo', 'lista de acidentes históricos sem análise do processo'],
        ['Palavra-guia', 'termo como mais, menos ou inverso aplicado a parâmetros do processo', 'nome do equipamento analisado'],
        ['Nó de estudo', 'trecho definido da planta com limites claros', 'produto final da análise de risco'],
        ['Causa-consequência-salvaguarda', 'cada desvio é avaliado com causas, consequências e proteções existentes', 'apenas a consequência final é registrada, sem causas'],
      ]),
    S(`${P}-controle`, 'Controle de processos',
      'Descrever malhas, PID e variáveis controladas.',
      401, [`${P}-hazop`], [
        ['Malha de controle', 'sensor, controlador e elemento final em ciclo fechado', 'apenas o operador ajustando manualmente'],
        ['PID', 'proporcional corrige o erro, integral elimina o offset e derivativo antecipa tendências', 'integral que elimina a ação proporcional'],
        ['Setpoint', 'valor desejado da variável controlada', 'medida instantânea do sensor'],
        ['Malha aberta', 'ação de controle sem realimentação', 'ciclo com sensor e atuador realimentados'],
      ]),
    S(`${P}-economia`, 'Economia de processos e química verde',
      'Avaliar utilidades, intensificação e métricas de resíduos.',
      411, [`${P}-controle`], [
        ['Custo de utilidades', 'vapor, eletricidade e água pesam na operação', 'custos que não afetam o processo'],
        ['Intensificação de processos', 'reduzir equipamentos e resíduos aumentando a eficiência', 'aumento do tamanho dos equipamentos sem ganho de eficiência'],
        ['Fator E', 'massa de resíduos dividida pela massa de produto', 'massa de produto dividida pela massa de reagentes'],
        ['Payback', 'tempo de retorno do investimento', 'lucro total do projeto em toda a vida útil'],
      ]),
    S(`${P}-alimentos`, 'Química de alimentos industrial',
      'Controlar atividade de água, aditivos e reações de deterioração.',
      421, [`${P}-economia`], [
        ['Conservação de alimentos', 'controle de atividade de água, pH, temperatura e oxigênio', 'apenas a embalagem define a validade'],
        ['Atividade de água', 'disponibilidade de água para reações e micro-organismos, diferente do teor total', 'teor total de água do alimento'],
        ['Aditivos alimentares', 'função tecnológica definida e regulada, como conservantes e emulsificantes', 'substâncias sem função tecnológica'],
        ['Reação de Maillard', 'escurecimento não enzimático entre açúcares redutores e aminoácidos', 'oxidação de lipídios com formação de peróxidos'],
      ]),
  ],
};

// Aplicações autorais adicionais por skill (as declaradas acima são preservadas).
const EXTRA_APPS = {
  'qui-quimica-industrial-e-tecnologica-balancos': ({ pick, decimal }) => {
    const X = pick([0.5, 0.8]);
    const Sel = pick([0.75, 0.9]);
    const R = Math.round(X * Sel * 100 * 1000) / 1000;
    return [
      {
        type: 'numeric',
        statement: `Um reator opera com conversão de ${decimal(X * 100)}% e seletividade de ${decimal(Sel * 100)}% para o produto desejado. Qual é o rendimento em relação ao reagente alimentado, em %?`,
        value: R,
        explanation: `Rendimento = conversão × seletividade = ${decimal(X * 100)}% × ${decimal(Sel * 100)}% = ${decimal(R)}%.`,
      },
    ];
  },
  'qui-quimica-industrial-e-tecnologica-reatores': () => [
    {
      type: 'mc',
      statement: 'Para uma reação de ordem positiva que se quer em alta conversão, qual reator tende a exigir menor volume?',
      correct: 'PFR, pois mantém a concentração alta ao longo do caminho',
      wrong: [
        'CSTR, pois opera em concentração uniforme e baixa',
        'batelada, pois não tem escoamento',
        'os dois exigem sempre o mesmo volume',
      ],
      explanation: 'A velocidade cresce com a concentração dos reagentes. No PFR a concentração cai gradualmente (média mais alta), resultando em menor volume para a mesma conversão; no CSTR a mistura opera na concentração de saída, a menor do sistema.',
    },
  ],
  'qui-quimica-industrial-e-tecnologica-haber-bosch': ({ pick, decimal }) => {
    const nH2 = pick([3, 6, 9]);
    const nh3 = Math.round(((2 / 3) * nH2) * 1000) / 1000;
    return [
      {
        type: 'numeric',
        statement: `No reator de síntese de amônia (N2 + 3H2 ⇌ 2NH3), há ${nH2} mol de H2 com N2 em excesso. Qual é o número máximo de mol de NH3 formados?`,
        value: nh3,
        explanation: `3 mol de H2 rendem 2 mol de NH3: n(NH3) = (2/3) × ${nH2} = ${decimal(nh3)} mol.`,
      },
      {
        type: 'mc',
        statement: 'Por que o processo Haber-Bosch não opera na menor temperatura possível, que favoreceria o equilíbrio?',
        correct: 'a baixa temperatura reduziria muito a velocidade, então se usa um compromisso com catalisador de ferro',
        wrong: [
          'porque a menor temperatura favorece a decomposição da amônia',
          'porque o catalisador de ferro só funciona acima de 1000 °C',
          'porque a reação é endotérmica e precisa de calor',
        ],
        explanation: 'A síntese é exotérmica (ΔH < 0), e o equilíbrio favorece baixas temperaturas. Porém a cinética exige temperatura maior; cerca de 400–500 °C com 150–300 bar e catalisador de ferro equilibram velocidade e conversão, com reciclo por condensação da amônia.',
      },
    ];
  },
  'qui-quimica-industrial-e-tecnologica-contato': ({ pick, decimal }) => {
    const n = pick([1, 2, 5]);
    const conv = pick([0.9, 0.95]);
    const massa = Math.round(n * conv * 98 * 1000) / 1000;
    return [
      {
        type: 'numeric',
        statement: `Em um processo de contato, ${n} mol de SO2 são convertidos com ${decimal(conv * 100)}% de conversão até H2SO4 (1 SO2 → 1 H2SO4, MM = 98 g/mol). Qual é a massa de ácido obtida, em g?`,
        value: massa,
        explanation: `n(SO2 convertido) = ${n} × ${decimal(conv)} = ${decimal(n * conv)} mol; m(H2SO4) = ${decimal(n * conv)} × 98 = ${decimal(massa)} g.`,
      },
      {
        type: 'mc',
        statement: 'Por que o SO3 é absorvido em H2SO4 concentrado em vez de água?',
        correct: 'em água forma névoa de ácido difícil de condensar; no ácido concentrado forma oleum, que é diluído controladamente',
        wrong: [
          'porque o SO3 não reage com água',
          'porque a água congelaria na torre de absorção',
          'porque o oleum é um produto sem uso posterior',
        ],
        explanation: 'A hidratação direta do SO3 é muito exotérmica e gera gotículas de névoa que escapam da torre. Absorver em H2SO4 concentrado forma H2S2O7 (oleum), que depois é diluído com controle.',
      },
    ];
  },
  'qui-quimica-industrial-e-tecnologica-petroleo': ({ pick, decimal }) => {
    const carga = pick([1000, 2000]);
    const rend = pick([0.2, 0.25, 0.3]);
    const massa = Math.round(carga * rend * 1000) / 1000;
    return [
      {
        type: 'numeric',
        statement: `Uma refinaria processa ${carga} kg de petróleo e obtém ${decimal(rend * 100)}% de gasolina. Qual é a massa de gasolina produzida, em kg?`,
        value: massa,
        explanation: `m = ${carga} × ${decimal(rend)} = ${decimal(massa)} kg.`,
      },
      {
        type: 'mc',
        statement: 'Qual processo converte frações pesadas do petróleo em frações mais leves e valiosas?',
        correct: 'craqueamento',
        wrong: [
          'destilação fracionada',
          'hidrotratamento',
          'reforma catalítica',
        ],
        explanation: 'O craqueamento quebra moléculas grandes em menores (mais leves). A destilação apenas separa; o hidrotratamento remove S/N; a reforma rearranja nafta para aumentar a octanagem.',
      },
    ];
  },
  'qui-quimica-industrial-e-tecnologica-petroquimica': ({ randint }) => {
    const n = randint(1, 5);
    const h2 = 3 * n;
    return [
      {
        type: 'numeric',
        statement: `Na reforma a vapor CH4 + H2O → CO + 3H2, ${n} mol de CH4 reagem completamente. Quantos mol de H2 são produzidos?`,
        value: h2,
        explanation: `Pela estequiometria, 1 mol de CH4 gera 3 mol de H2: ${n} × 3 = ${h2} mol.`,
      },
      {
        type: 'mc',
        statement: 'Quais são produtos típicos obtidos a partir do eteno na petroquímica?',
        correct: 'polietileno, óxido de eteno e etilenoglicol',
        wrong: [
          'polipropileno, acetona e fenol',
          'amônia e ureia',
          'ácido sulfúrico e oleum',
        ],
        explanation: 'O eteno é o monômero central das poliolefinas e precursor do óxido de eteno/etilenoglicol. Propeno dá polipropileno, acetona e fenol; amônia vem de N2/H2; H2SO4 vem do enxofre.',
      },
      {
        type: 'tf',
        statement: 'O craqueamento a vapor de nafta produz eteno e propeno como intermediários petroquímicos centrais.',
        answer: true,
        explanation: 'Nafta aquecida com vapor quebra hidrocarbonetos em alcenos leves, base das cadeias de polímeros e outros derivados.',
      },
    ];
  },
  'qui-quimica-industrial-e-tecnologica-polimeros-industriais': () => [
    {
      type: 'mc',
      statement: 'Qual aplicação é típica dos catalisadores Ziegler-Natta na indústria?',
      correct: 'produzir PEAD e polipropileno isotático com estereocontrole',
      wrong: [
        'oxidar SO2 a SO3 no processo de contato',
        'hidrotratar frações de petróleo',
        'sintetizar amônia a partir de N2 e H2',
      ],
      explanation: 'Ziegler-Natta polimeriza olefinas de forma coordenativa, controlando taticidade e distribuição, diferente dos catalisadores de outros processos citados.',
    },
    {
      type: 'tf',
      statement: 'O PEBD é mais ramificado e menos cristalino que o PEAD.',
      answer: true,
      explanation: 'As ramificações do PEBD (polimerização radicalar de alta pressão) impedem o empacotamento cristalino, tornando-o menos denso e mais flexível; o PEAD, mais linear, cristaliza mais.',
    },
  ],
  'qui-quimica-industrial-e-tecnologica-farmacos': () => [
    {
      type: 'mc',
      statement: 'Por que a talidomida é um exemplo clássico da importância da quiralidade em fármacos?',
      correct: 'um enantiômero tem efeito sedativo e o outro é teratogênico',
      wrong: [
        'os dois enantiômeros são inativos por igual',
        'o fármaco não tem centro estereogênico',
        'a quiralidade afeta apenas a cor do comprimido',
      ],
      explanation: 'Enantiômeros têm interações diferentes com alvos biológicos quirais; no caso da talidomida, um é sedativo e o outro causou malformações.',
    },
    {
      type: 'tf',
      statement: 'As boas práticas de fabricação (GMP) exigem rastreabilidade e validação dos processos farmacêuticos.',
      answer: true,
      explanation: 'GMP garante identidade, pureza, potência e segurança por documentação, validação, controle de qualidade e rastreabilidade de lotes.',
    },
  ],
  'qui-quimica-industrial-e-tecnologica-catalise-industrial': () => [
    {
      type: 'mc',
      statement: 'Como se regenera normalmente um catalisador desativado por deposição de coque?',
      correct: 'queimando o carbono depositado com ar controlado',
      wrong: [
        'lavando com água destilada a frio',
        'dissolvendo o catalisador em ácido forte',
        'adicionando mais coque para estabilizar os sítios',
      ],
      explanation: 'A queima controlada do coque remove o carbono dos poros e restaura a área ativa; temperaturas excessivas podem sinterizar o catalisador.',
    },
    {
      type: 'tf',
      statement: 'Leitos fluidizados melhoram a transferência de calor e permitem regeneração contínua do catalisador em processos como o craqueamento catalítico.',
      answer: true,
      explanation: 'As partículas suspensas circulam entre reator e regenerador, mantendo temperatura uniforme e permitindo queimar coque continuamente.',
    },
  ],
  'qui-quimica-industrial-e-tecnologica-separacao': ({ pick, decimal }) => {
    const carga = 100;
    const xf = pick([0.4, 0.5]);
    const dist = pick([50, 60]);
    const xd = pick([0.7, 0.8]);
    const rec = Math.round(((dist * xd) / (carga * xf)) * 100 * 1000) / 1000;
    return [
      {
        type: 'numeric',
        statement: `Uma coluna recebe ${carga} kg de alimentação com ${decimal(xf * 100)}% de A e produz ${dist} kg de destilado com ${decimal(xd * 100)}% de A. Qual é a recuperação de A no destilado, em %?`,
        value: rec,
        explanation: `Recuperação = A no destilado / A na alimentação × 100 = (${dist} × ${decimal(xd)}) / (${carga} × ${decimal(xf)}) × 100 = ${decimal(rec)}%.`,
      },
      {
        type: 'mc',
        statement: 'Quando a extração líquido-líquido é preferível à destilação?',
        correct: 'quando os componentes têm volatilidades próximas ou formam azeótropo',
        wrong: [
          'quando os componentes são gases permanentes',
          'quando se deseja apenas aquecer a mistura',
          'quando há uma única fase homogênea impossível de separar',
        ],
        explanation: 'A destilação depende de diferença de volatilidade; se ela é pequena ou há azeótropo, um solvente extrator seletivo pode separar o soluto por partição entre fases imiscíveis.',
      },
    ];
  },
  'qui-quimica-industrial-e-tecnologica-seguranca': () => [
    {
      type: 'mc',
      statement: 'Qual é o objetivo do LOPA em análise de risco?',
      correct: 'verificar se as camadas de proteção reduzem o risco de um cenário a nível tolerável',
      wrong: [
        'listar todos os equipamentos da planta por ordem de preço',
        'calcular a rentabilidade do projeto de segurança',
        'substituir o HAZOP por uma lista de acidentes históricos',
      ],
      explanation: 'O LOPA quantifica frequência de iniciação e probabilidades de falha das camadas independentes de proteção, comparando o risco final com o critério tolerável.',
    },
    {
      type: 'tf',
      statement: 'Zonas classificadas exigem equipamentos elétricos adequados para atmosferas potencialmente explosivas.',
      answer: true,
      explanation: 'A classificação de áreas define zonas (0, 1, 2 para gases) em que equipamentos com certificação Ex apropriada evitam fontes de ignição.',
    },
  ],
  'qui-quimica-industrial-e-tecnologica-hazop': () => [
    {
      type: 'mc',
      statement: 'Em um nó de estudo, a palavra-guia “nenhum” aplicada à variável vazão descreve qual desvio?',
      correct: 'ausência de vazão no trecho',
      wrong: [
        'vazão maior que a de projeto',
        'pressão invertida no trecho',
        'temperatura acima da especificada',
      ],
      explanation: '“Nenhum” indica ausência da variável; “mais” e “menos” indicam valores acima ou abaixo do projeto, e “inverso” indica sentido contrário.',
    },
    {
      type: 'tf',
      statement: 'O HAZOP exige equipe multidisciplinar e limites claros para cada nó de estudo.',
      answer: true,
      explanation: 'Engenheiros de processo, operação e segurança discutem sistematicamente desvios em trechos bem definidos, com causa, consequência e salvaguardas documentadas.',
    },
  ],
  'qui-quimica-industrial-e-tecnologica-controle': () => [
    {
      type: 'mc',
      statement: 'Qual ação do controlador PID elimina o offset em regime permanente?',
      correct: 'a ação integral',
      wrong: [
        'a ação proporcional',
        'a ação derivativa',
        'o ajuste do setpoint',
      ],
      explanation: 'A ação integral acumula o erro ao longo do tempo e move a saída até o erro ser nulo; a proporcional deixa erro residual e a derivativa só antecipa tendências.',
    },
    {
      type: 'tf',
      statement: 'A ação derivativa antecipa tendências do erro, mas pode amplificar ruído de medição.',
      answer: true,
      explanation: 'A derivada reage à taxa de variação do erro; como o ruído é rápido, sua diferenciação é amplificada, exigindo filtragem ou ganho derivativo moderado.',
    },
  ],
  'qui-quimica-industrial-e-tecnologica-economia': ({ pick, decimal }) => {
    const produto = pick([1000, 2000]);
    const residuo = pick([50, 100]);
    const fatorE = Math.round((residuo / produto) * 1000) / 1000;
    return [
      {
        type: 'numeric',
        statement: `Uma planta produz ${produto} kg/dia de produto e gera ${residuo} kg/dia de resíduos. Qual é o fator E (massa de resíduos por massa de produto)?`,
        value: fatorE,
        explanation: `Fator E = resíduos/produto = ${residuo}/${produto} = ${decimal(fatorE)}.`,
      },
      {
        type: 'mc',
        statement: 'O que um payback de 2 anos indica?',
        correct: 'que o investimento inicial é recuperado em 2 anos pelo fluxo de caixa do projeto',
        wrong: [
          'que o lucro total do projeto em toda a vida útil é 2 anos',
          'que o projeto dura apenas 2 anos',
          'que a taxa de desconto do projeto é 2% ao ano',
        ],
        explanation: 'Payback é o tempo até o fluxo de caixa acumulado igualar o investimento. Não mede a lucratividade total nem a vida do projeto, mas a rapidez de retorno.',
      },
    ];
  },
  'qui-quimica-industrial-e-tecnologica-alimentos': () => [
    {
      type: 'mc',
      statement: 'Por que reduzir a atividade de água conserva alimentos?',
      correct: 'a água disponível para reações e micro-organismos diminui, retardando deterioração',
      wrong: [
        'o teor total de água aumenta e mata bactérias',
        'a atividade de água mede apenas o sabor do alimento',
        'a redução de água elimina todos os nutrientes',
      ],
      explanation: 'Atividade de água é a fração de água disponível, diferente do teor total. Secagem, salga e adição de açúcar reduzem aw e inibem crescimento microbiano e reações.',
    },
    {
      type: 'tf',
      statement: 'A reação de Maillard ocorre entre açúcares redutores e grupos amino, sendo favorecida pelo calor.',
      answer: true,
      explanation: 'O grupo carbonila do açúcar redutor reage com aminoácidos/peptídeos, gerando produtos de escurecimento e aromas; temperatura, pH e atividade de água influenciam.',
    },
  ],
};
const skillById = new Map(spec.skills.map((skill) => [skill.id, skill]));
for (const [id, extra] of Object.entries(EXTRA_APPS)) {
  const skill = skillById.get(id);
  if (!skill) throw new Error(`EXTRA_APPS: skill inexistente ${id}`);
  const base = skill.apps;
  skill.apps = (ctx) => [
    ...(typeof base === 'function' ? base(ctx) : (base ?? [])),
    ...extra(ctx),
  ];
}

export default spec;
