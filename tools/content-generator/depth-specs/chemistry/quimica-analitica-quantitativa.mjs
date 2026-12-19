// Química analítica quantitativa — métodos clássicos e estatística (orderIndex 23).
const S = (id, name, description, order, prerequisites, concepts, extra = {}) => ({
  id, name, description, order, prerequisites, concepts, ...extra,
});

const P = 'qui-quimica-analitica-quantitativa';

const spec = {
  discipline: 'chemistry',
  subject: 'quimica-analitica-quantitativa',
  orderIndex: 23,
  title: 'Química analítica quantitativa — métodos clássicos e estatística',
  description: 'Trilha completa de análise quantitativa: amostragem, estatística de medidas, calibração, volumetrias, complexometria e gravimetria em nível universitário.',
  context: 'Este tema percorre a base universitária da análise quantitativa, do plano de amostragem ao tratamento estatístico dos dados e aos métodos clássicos de titulação e pesagem.',
  resources: [
    { title: 'Wikipédia — Química analítica', url: 'https://pt.wikipedia.org/wiki/Qu%C3%ADmica_anal%C3%ADtica', kind: 'article' },
  ],
  skills: [
    S(`${P}-amostragem-e-preparo`, 'Amostragem e preparo da amostra',
      'Planejar a coleta e a redução da amostra bruta até a alíquota de ensaio.',
      201, [], [
        ['Amostragem representativa', 'conjunto de operações que retira do universo uma porção com composição média equivalente à do todo', 'escolher apenas a porção visualmente mais homogênea do recipiente'],
        ['Amostra composta', 'mistura de incrementos elementares coletados em pontos e momentos distintos do lote', 'porção única retirada do ponto mais acessível do lote'],
        ['Quarteamento', 'redução sucessiva da amostra por homogeneização e divisão em partes até a massa de ensaio', 'moer o material inteiro e tomar qualquer massa, sem divisão planejada'],
        ['Erro de amostragem', 'parcela da incerteza devida à heterogeneidade do material e ao plano de coleta', 'desvio que independe do procedimento de coleta e nunca pode ser reduzido'],
      ]),
    S(`${P}-estatistica-de-medidas`, 'Estatística de medidas',
      'Calcular média, dispersão e coeficiente de variação de réplicas.',
      211, [`${P}-amostragem-e-preparo`], [
        ['Média aritmética', 'soma das medidas dividida pelo número de medidas', 'valor central obtido descartando-se os extremos do conjunto'],
        ['Desvio padrão amostral', 'medida da dispersão em torno da média que usa n - 1 no denominador', 'diferença entre o maior e o menor valor medido'],
        ['Coeficiente de variação', 'desvio padrão expresso em porcentagem da média', 'desvio padrão na unidade original da grandeza'],
        ['Algarismos significativos', 'dígitos que expressam a precisão real da medida, incluindo o último duvidoso', 'todos os dígitos exibidos pela calculadora no resultado'],
      ], {
        apps: ({ randint }) => {
          const base = randint(20, 40);
          const vals = [base, base + 2, base + 4];
          const soma = vals[0] + vals[1] + vals[2];
          const media = soma / 3;
          return [{
            type: 'numeric',
            statement: `Três réplicas de massa foram ${vals[0]} g, ${vals[1]} g e ${vals[2]} g. Qual é a média, em g?`,
            value: media,
            explanation: `Média = (${vals[0]} + ${vals[1]} + ${vals[2]}) / 3 = ${soma} / 3 = ${media} g.`,
          }];
        },
      }),
    S(`${P}-erros-e-propagacao`, 'Erros e propagação de incertezas',
      'Distinguir erros sistemáticos de aleatórios e propagar incertezas.',
      221, [`${P}-estatistica-de-medidas`], [
        ['Erro sistemático', 'desvio que se repete na mesma direção por tendência do método, do equipamento ou do operador', 'flutuação imprevisível de sinal e magnitude entre repetições'],
        ['Erro aleatório', 'variação imprevisível das medidas que tende a se reduzir na média de repetições', 'erro constante causado por vidraria descalibrada'],
        ['Erro absoluto', 'diferença entre o valor medido e o valor de referência, na unidade da grandeza', 'razão percentual entre o desvio e o valor de referência'],
        ['Erro relativo', 'erro absoluto dividido pelo valor de referência, frequentemente expresso em porcentagem', 'desvio padrão de uma única medida repetida'],
      ], {
        apps: ({ pick, decimal }) => {
          const [u1, u2] = pick([[0.3, 0.4], [0.6, 0.8], [0.9, 1.2]]);
          const u = Math.round(Math.sqrt(u1 * u1 + u2 * u2) * 1000) / 1000;
          return [{
            type: 'numeric',
            statement: `Duas massas foram medidas com incertezas padrão independentes de ${decimal(u1)} g e ${decimal(u2)} g. Qual é a incerteza padrão combinada da soma, em g?`,
            value: u,
            explanation: `Para grandezas independentes somadas, u = sqrt(u1^2 + u2^2) = sqrt(${decimal(u1)}^2 + ${decimal(u2)}^2) = sqrt(${decimal(u1 * u1 + u2 * u2)}) = ${decimal(u)} g.`,
          }];
        },
      }),
    S(`${P}-calibracao-vidraria`, 'Calibração de vidraria e leitura de volume',
      'Reconhecer material volumétrico e os erros de leitura associados.',
      301, [`${P}-erros-e-propagacao`], [
        ['Calibração de vidraria', 'determinação experimental do volume contido ou entregue por uma peça volumétrica a dada temperatura', 'uso do volume nominal impresso como exato em qualquer temperatura'],
        ['Balão volumétrico aferido', 'material calibrado para conter um volume definido, usado no preparo de soluções', 'material calibrado para entregar volume variável, como a bureta'],
        ['Bureta', 'tubo graduado com torneira calibrado para entregar volumes variáveis em titulações', 'frasco calibrado apenas para conter um único volume'],
        ['Erro de paralaxe', 'leitura inclinada do menisco que desloca o valor lido em relação à marca real', 'erro causado apenas pela dilatação térmica do vidro'],
      ]),
    S(`${P}-volumetria-acido-base`, 'Volumetria ácido-base',
      'Distinguir equivalência, ponto final e os componentes de uma titulação.',
      311, [`${P}-calibracao-vidraria`], [
        ['Ponto de equivalência da titulação', 'condição estequiométrica em que ácido e base foram misturados em proporção exata', 'instante em que o pH vale 7 em qualquer titulação'],
        ['Ponto final', 'instante observado da viragem do indicador, próximo mas geralmente diferente da equivalência', 'sinônimo exato do ponto de equivalência, independentemente do indicador'],
        ['Titulante', 'solução de concentração conhecida adicionada da bureta ao analito', 'solução problema cuja concentração se quer determinar'],
        ['Analito', 'espécie cuja quantidade se determina durante a titulação', 'indicador usado para sinalizar o fim da titulação'],
      ], {
        formulas: ['$c_a V_a = c_b V_b$ na equivalência de ácido e base monopróticos'],
        apps: ({ pick, decimal }) => {
          const Va = pick([10, 20, 25]);
          const Vb = pick([10, 20, 25]);
          const cb = pick([0.1, 0.2]);
          const ca = Math.round((cb * Vb / Va) * 1000) / 1000;
          return [{
            type: 'numeric',
            statement: `Na titulação de ${Va} mL de HCl, gastaram-se ${Vb} mL de NaOH ${decimal(cb)} mol/L. Qual é a concentração do HCl, em mol/L?`,
            value: ca,
            explanation: `Na equivalência 1:1, c_a V_a = c_b V_b, logo c_a = c_b V_b / V_a = ${decimal(cb)} × ${Vb} / ${Va} = ${decimal(ca)} mol/L.`,
          }];
        },
      }),
    S(`${P}-padronizacao-solucoes`, 'Padronização e soluções padrão',
      'Preparar e padronizar soluções de concentração exata.',
      321, [`${P}-volumetria-acido-base`], [
        ['Padrão primário', 'substância pura, estável, não higroscópica e de massa molar bem conhecida usada para padronizar soluções', 'solução de concentração aproximada preparada pesando-se apenas o solvente'],
        ['Padronização', 'determinação da concentração exata de uma solução pela reação com um padrão confiável', 'ajuste da cor da solução pela adição de indicador'],
        ['Solução padrão', 'solução de concentração exatamente conhecida usada como referência', 'qualquer solução preparada em balão volumétrico, mesmo sem concentração exata'],
        ['Fator de correção', 'fator pelo qual se multiplica a concentração nominal para obter a concentração real', 'massa de soluto indicada na etiqueta do frasco'],
      ]),
    S(`${P}-curvas-de-titulacao`, 'Curvas de titulação',
      'Interpretar curvas de titulação ácido-base e localizar equivalência e tampão.',
      331, [`${P}-padronizacao-solucoes`], [
        ['Região tamponada', 'trecho anterior à equivalência em que ácido fraco e base conjugada coexistem e o pH varia pouco', 'trecho posterior à equivalência controlado pelo excesso de titulante'],
        ['Semiequivalência', 'ponto em que metade do ácido fraco foi neutralizada, onde $pH \\approx pK_a$', 'ponto em que o pH é sempre 7, qualquer que seja o ácido'],
        ['Excesso de titulante', 'região após a equivalência cujo pH é determinado pelo titulante forte que sobra', 'região tamponada em que o pH é fixado pela mistura ácido-base conjugada'],
        ['Salto de pH', 'variação abrupta de pH em torno da equivalência que permite escolher o indicador', 'faixa em que o pH permanece praticamente constante durante toda a titulação'],
      ], {
        formulas: ['$pH = pK_a + \\log\\frac{[A^-]}{[HA]}$'],
        apps: ({ pick, decimal }) => {
          const pKa = pick([4.76, 4.87, 5.2, 9.25]);
          return [{
            type: 'numeric',
            statement: `Um ácido fraco tem pKa = ${decimal(pKa)}. Qual é o pH no ponto de semiequivalência da titulação com base forte?`,
            value: pKa,
            explanation: `Na semiequivalência [HA] = [A^-]; pela equação de Henderson-Hasselbalch, pH = pKa + log(1) = pKa = ${decimal(pKa)}.`,
          }];
        },
      }),
    S(`${P}-indicadores-acido-base`, 'Indicadores ácido-base',
      'Escolher o indicador adequado à curva de titulação.',
      341, [`${P}-curvas-de-titulacao`], [
        ['Indicador ácido-base de viragem', 'ácido ou base fraca cujas formas protonada e desprotonada têm cores diferentes', 'eletrólito forte que apenas colore a solução sem participar do equilíbrio'],
        ['Zona de viragem', 'intervalo de pH de aproximadamente $pK_a \\pm 1$ em que a cor percebida muda', 'todo o intervalo de pH de 0 a 14 em que o indicador pode ser usado'],
        ['Escolha do indicador', 'uso do indicador cuja zona de viragem contém o pH do ponto de equivalência', 'escolha pela cor mais intensa observada no ponto final'],
        ['Fenolftaleína', 'indicador incolor em meio ácido e rosa em meio básico, com viragem próxima de pH 8 a 10', 'indicador que se torna vermelho em pH ácido próximo de 2'],
      ]),
    S(`${P}-volumetria-redox`, 'Volumetria redox',
      'Aplicar balanço de elétrons em titulações de oxirredução.',
      351, [`${P}-indicadores-acido-base`], [
        ['Agente oxidante', 'espécie que ganha elétrons e tem seu número de oxidação reduzido', 'espécie que cede elétrons ao par redox e sofre oxidação'],
        ['Agente redutor', 'espécie que perde elétrons e sofre oxidação', 'espécie que ganha elétrons e se reduz'],
        ['Equivalente redox', 'quantidade correspondente a um mol de elétrons transferidos, obtida dividindo os mols pela variação de elétrons por fórmula', 'massa molar sempre inteira, independente dos elétrons transferidos'],
        ['Permanganometria', 'volumetria redox com permanganato em meio ácido, autoindicada pela cor violeta persistente', 'volumetria ácido-base com fenolftaleína como titulante'],
      ], {
        formulas: ['elétrons ganhos = elétrons perdidos no ponto de equivalência'],
        apps: ({ randint, decimal }) => {
          const V = randint(10, 30);
          const c = 0.02;
          const nMn = c * V;
          const mmolFe = Math.round(5 * nMn * 1000) / 1000;
          return [{
            type: 'numeric',
            statement: `Em meio ácido, ${V} mL de KMnO4 0,0200 mol/L oxidam Fe2+ a Fe3+ segundo MnO4^- + 5 Fe2+ + 8 H+ -> Mn2+ + 5 Fe3+ + 4 H2O. Quantos milimols de Fe2+ reagem?`,
            value: mmolFe,
            explanation: `n(MnO4^-) = 0,0200 × ${V} = ${decimal(nMn)} mmol. Como 1 mol de MnO4^- consome 5 mol de Fe2+, n(Fe2+) = 5 × ${decimal(nMn)} = ${decimal(mmolFe)} mmol.`,
          }];
        },
      }),
    S(`${P}-volumetria-precipitacao`, 'Volumetria de precipitação',
      'Reconhecer os métodos argentométricos e o produto de solubilidade.',
      361, [`${P}-volumetria-redox`], [
        ['Precipitação quantitativa', 'formação de composto pouco solúvel que representa estequiometricamente o analito', 'dissolução completa do analito antes de qualquer medida'],
        ['Método de Mohr', 'titulação de haletos com nitrato de prata usando cromato como indicador em meio neutro', 'titulação redox com permanganato em meio ácido'],
        ['Método de Volhard', 'determinação do excesso de prata por titulação com tiocianato em meio ácido, com indicador férrico', 'titulação direta de haletos com prata sem indicador'],
        ['Produto de solubilidade', 'produto das concentrações molares dos íons, elevadas aos coeficientes estequiométricos, no equilíbrio com o precipitado', 'razão entre a concentração do precipitado sólido e a dos íons dissolvidos'],
      ]),
    S(`${P}-complexometria-edta`, 'Complexometria com EDTA',
      'Aplicar titulações complexométricas com EDTA.',
      371, [`${P}-volumetria-precipitacao`], [
        ['EDTA', 'ligante hexadentado que forma complexos 1:1 com a maioria dos íons metálicos', 'ligante monodentado que forma complexos de proporção variável com metais'],
        ['Constante de formação', 'constante de equilíbrio da associação entre o metal e o ligante', 'constante do produto de solubilidade do precipitado metálico'],
        ['Dureza da água', 'teor de cálcio e magnésio expresso em mg/L de CaCO3', 'concentração de cloreto de sódio dissolvida na água'],
        ['Indicador metalocrômico', 'corante que muda de cor quando o EDTA sequestra o metal no ponto final', 'indicador ácido-base cuja cor depende apenas do pH'],
      ], {
        formulas: ['$c_{Ca} V_{Ca} = c_{EDTA} V_{EDTA}$ para o complexo 1:1'],
        apps: ({ pick, decimal }) => {
          const Ve = pick([10, 20, 25]);
          const Va = pick([25, 50]);
          const ca = Math.round((0.01 * Ve / Va) * 1000) / 1000;
          return [{
            type: 'numeric',
            statement: `Na determinação de Ca2+ com EDTA 0,0100 mol/L, ${Va} mL de amostra consumiram ${Ve} mL do titulante. Qual é a concentração de Ca2+, em mol/L?`,
            value: ca,
            explanation: `O complexo é 1:1, então c_a V_a = c_e V_e, logo c_a = 0,0100 × ${Ve} / ${Va} = ${decimal(ca)} mol/L.`,
          }];
        },
      }),
    S(`${P}-gravimetria`, 'Gravimetria',
      'Executar e calcular análises gravimétricas por pesagem.',
      381, [`${P}-complexometria-edta`], [
        ['Forma de precipitação', 'composto pouco solúvel que carreia o analito de modo seletivo', 'forma pesada final, obrigatoriamente idêntica ao precipitado filtrado'],
        ['Forma de pesagem', 'sólido puro, estável e de composição definida que é pesado no cálculo final', 'precipitado úmido ainda sobre o papel de filtro'],
        ['Digestão do precipitado', 'aquecimento do precipitado na solução-mãe para crescer partículas e reduzir impurezas', 'dissolução total do precipitado antes da filtração'],
        ['Fator gravimétrico', 'razão entre a massa molar do analito e a da forma de pesagem, corrigida pela estequiometria', 'massa do cadinho vazio após a calcinação'],
      ], {
        apps: ({ randint, pick, decimal }) => {
          const m = randint(2, 8) / 10;
          const f = pick([0.125, 0.25, 0.5]);
          const ma = Math.round(m * f * 1000) / 1000;
          return [{
            type: 'numeric',
            statement: `Uma análise gravimétrica rendeu ${decimal(m)} g da forma de pesagem. Se o fator gravimétrico é ${decimal(f)}, qual é a massa do analito, em g?`,
            value: ma,
            explanation: `m(analito) = m(forma de pesagem) × fator gravimétrico = ${decimal(m)} × ${decimal(f)} = ${decimal(ma)} g.`,
          }];
        },
      }),
    S(`${P}-branco-e-controle`, 'Branco analítico e controle de qualidade',
      'Usar brancos, materiais de referência e recuperação no controle de resultados.',
      391, [`${P}-gravimetria`], [
        ['Branco analítico', 'medida obtida com todos os reagentes e etapas, exceto o analito', 'amostra real medida sem passar pela digestão'],
        ['Branco de campo', 'amostra coletada onde não há a fonte estudada, para avaliar contaminação de coleta e transporte', 'reagente puro medido depois da digestão no laboratório'],
        ['Material de referência certificado', 'material com concentração atribuída e incerteza rastreável, usado para controlar a exatidão', 'amostra interna sem valor atribuído usada apenas para repetibilidade'],
        ['Recuperação', 'porcentagem do analito adicionado que é medido após todo o procedimento', 'razão entre o valor medido e o volume final da solução'],
      ]),
    S(`${P}-validacao-de-metodos`, 'Validação de métodos analíticos',
      'Distinguir os parâmetros de validação de um método.',
      401, [`${P}-branco-e-controle`], [
        ['Exatidão', 'grau de concordância entre o resultado e o valor de referência', 'dispersão dos resultados repetidos em torno da média'],
        ['Precisão', 'grau de concordância entre medidas repetidas do mesmo material', 'diferença constante entre o resultado e o valor verdadeiro'],
        ['Limite de detecção', 'menor concentração distinguível do branco com dado nível de confiança', 'menor concentração quantificável com exatidão e precisão aceitáveis'],
        ['Seletividade', 'capacidade de medir o analito sem interferência de outras espécies da matriz', 'capacidade de manter o resultado quando muda o operador'],
      ], {
        formulas: ['$LD = 3,3\\sigma/S$', '$LQ = 10\\sigma/S$'],
      }),
    S(`${P}-tratamento-de-dados`, 'Tratamento estatístico de dados analíticos',
      'Aplicar testes estatísticos e regressão a resultados analíticos.',
      411, [`${P}-validacao-de-metodos`], [
        ['Teste t', 'teste que compara médias usando a dispersão e o tamanho das amostras', 'teste que compara variâncias de dois conjuntos'],
        ['Teste F', 'teste que compara as variâncias de dois conjuntos de medidas', 'teste que compara médias de dois laboratórios'],
        ['Teste Q de Dixon', 'teste para decidir se um valor extremo pode ser rejeitado', 'teste que avalia a normalidade de toda a distribuição'],
        ['Regressão linear', 'ajuste da reta de calibração pelo método dos mínimos quadrados', 'reta obtida ligando-se o primeiro e o último ponto da curva'],
      ]),
  ],
};

// Aplicações autorais adicionais por skill (as declaradas acima são preservadas).
const EXTRA_APPS = {
  'qui-quimica-analitica-quantitativa-amostragem-e-preparo': ({ pick }) => {
    const massa = pick([64, 128, 256]);
    const etapas = 3;
    const final = massa / 4 ** etapas;
    return [
      {
        type: 'numeric',
        statement: `Uma amostra bruta de ${massa} g passou por ${etapas} etapas de quarteamento: em cada uma, o material foi homogeneizado e dividido em quatro partes iguais, descartando-se três delas. Qual é a massa final de ensaio, em g?`,
        value: final,
        explanation: `Cada etapa reduz a massa a 1/4: ${massa} / 4^${etapas} = ${massa} / ${4 ** etapas} = ${final} g.`,
      },
      {
        type: 'mc',
        statement: 'Antes de reduzir uma amostra de minério heterogêneo por quarteamento, qual é a finalidade da britagem e da homogeneização?',
        correct: 'reduzir o tamanho de partícula e a segregação para que cada porção represente a composição média do lote',
        wrong: [
          'concentrar a fração visualmente mais rica do lote para diminuir a variância analítica',
          'dispensar a amostra composta, pois o material se torna perfeitamente homogêneo',
          'aumentar a massa de ensaio para eliminar a necessidade de secagem prévia',
        ],
        explanation: 'A heterogeneidade do lote é a fonte do erro de amostragem. Cominuir e homogeneizar reduz o efeito de segregação e de tamanho de partícula, de modo que a porção final mantenha a composição média do todo.',
      },
    ];
  },
  'qui-quimica-analitica-quantitativa-estatistica-de-medidas': ({ pick, decimal }) => {
    const media = pick([20, 25, 40, 50]);
    const s = pick([0.5, 1, 2]);
    const cv = Math.round((s / media) * 100 * 1000) / 1000;
    return [
      {
        type: 'numeric',
        statement: `O teor médio de um analito em réplicas foi ${decimal(media)} mg/L, com desvio padrão amostral de ${decimal(s)} mg/L. Qual é o coeficiente de variação, em %?`,
        value: cv,
        explanation: `CV = (s / média) × 100 = (${decimal(s)} / ${decimal(media)}) × 100 = ${decimal(cv)}%.`,
      },
    ];
  },
  'qui-quimica-analitica-quantitativa-erros-e-propagacao': ({ pick, decimal }) => {
    const ref = pick([10, 20, 50]);
    const erroAbs = pick([0.2, 0.4, 0.5]);
    const medido = ref - erroAbs;
    const erroRel = Math.round(((medido - ref) / ref) * 100 * 1000) / 1000;
    return [
      {
        type: 'numeric',
        statement: `O valor certificado de uma massa é ${decimal(ref)} g e a média medida foi ${decimal(medido)} g. Qual é o erro relativo percentual da medida?`,
        value: erroRel,
        explanation: `Erro relativo = (medido − referência) / referência × 100 = (${decimal(medido)} − ${decimal(ref)}) / ${decimal(ref)} × 100 = ${decimal(erroRel)}%.`,
      },
    ];
  },
  'qui-quimica-analitica-quantitativa-calibracao-vidraria': ({ randint, decimal }) => {
    const inicial = randint(0, 20) / 10;
    const entregue = randint(80, 250) / 10;
    const final = Math.round((inicial + entregue) * 10) / 10;
    return [
      {
        type: 'numeric',
        statement: `Em uma titulação, a bureta marcava ${decimal(inicial)} mL antes e ${decimal(final)} mL depois. Qual volume foi entregue, em mL?`,
        value: entregue,
        explanation: `Volume entregue = leitura final − leitura inicial = ${decimal(final)} − ${decimal(inicial)} = ${decimal(entregue)} mL.`,
      },
      {
        type: 'mc',
        statement: 'Qual material volumétrico é o mais adequado para entregar volumes variáveis com precisão durante uma titulação?',
        correct: 'bureta graduada com torneira',
        wrong: [
          'balão volumétrico de fundo chato',
          'pipeta volumétrica de um único traço',
          'picnômetro de volume fixo',
        ],
        explanation: 'A bureta é graduada ao longo do tubo e tem torneira, permitindo entregar volumes variáveis e conhecidos; o balão, a pipeta volumétrica e o picnômetro são calibrados para um volume definido.',
      },
    ];
  },
  'qui-quimica-analitica-quantitativa-volumetria-acido-base': ({ pick, decimal }) => {
    const Va = pick([10, 20, 25]);
    const ca = pick([0.05, 0.1]);
    const cb = pick([0.1, 0.2]);
    const Vb = Math.round(((2 * ca * Va) / cb) * 1000) / 1000;
    return [
      {
        type: 'numeric',
        statement: `Qual volume de NaOH ${decimal(cb)} mol/L neutraliza ${Va} mL de H2SO4 ${decimal(ca)} mol/L?`,
        value: Vb,
        explanation: `O H2SO4 é diprótico: n(NaOH) = 2 n(H2SO4), logo c_b V_b = 2 c_a V_a e V_b = 2 × ${decimal(ca)} × ${Va} / ${decimal(cb)} = ${decimal(Vb)} mL.`,
      },
      {
        type: 'mc',
        statement: 'Na titulação de ácido acético com NaOH, por que o pH no ponto de equivalência é maior que 7?',
        correct: 'porque o acetato formado hidrolisa e gera solução básica',
        wrong: [
          'porque o NaOH em excesso sempre define o pH antes da equivalência',
          'porque o ácido acético é um ácido forte e cede todo o próton',
          'porque a água autoioniza mais em presença de acetato neutro',
        ],
        explanation: 'Na equivalência todo o ácido fraco virou acetato, base conjugada que hidrolisa (CH3COO− + H2O ⇌ CH3COOH + OH−); por isso o pH é básico e a fenolftaleína é adequada.',
      },
    ];
  },
  'qui-quimica-analitica-quantitativa-padronizacao-solucoes': ({ pick, decimal }) => {
    const m = pick([2.04, 4.08, 8.16]);
    const vmL = pick([100, 200]);
    const MM = 204;
    const c = Math.round((m / MM / (vmL / 1000)) * 1000) / 1000;
    return [
      {
        type: 'numeric',
        statement: `Foram pesados ${decimal(m)} g de biftalato de potássio (MM = ${MM} g/mol), dissolvidos e completados a ${vmL} mL. Qual é a concentração da solução, em mol/L?`,
        value: c,
        explanation: `n = m / MM = ${decimal(m)} / ${MM} = ${decimal(m / MM)} mol; c = n / V = ${decimal(m / MM)} / ${decimal(vmL / 1000)} = ${decimal(c)} mol/L.`,
      },
      {
        type: 'mc',
        statement: 'Qual característica torna o biftalato de potássio adequado como padrão primário para padronizar NaOH?',
        correct: 'ser puro, estável, não higroscópico e ter massa molar bem conhecida',
        wrong: [
          'ser volátil, para que sua concentração seja fácil de ajustar',
          'reagir apenas com ácidos fortes em meio anidro',
          'ter massa molar elevada, o que dispensa a pesagem exata',
        ],
        explanation: 'Um padrão primário deve ser puro, estável, não higroscópico e de massa molar confiável, para que a massa pesada determine diretamente a quantidade de matéria.',
      },
    ];
  },
  'qui-quimica-analitica-quantitativa-curvas-de-titulacao': ({ pick, decimal }) => {
    const pKa = pick([4.76, 4.87, 5.2, 9.25]);
    const razao = pick([0.1, 1, 10]);
    const pH = Math.round((pKa + Math.log10(razao)) * 1000) / 1000;
    return [
      {
        type: 'numeric',
        statement: `Um tampão de ácido fraco (pKa = ${decimal(pKa)}) tem razão [A−]/[HA] = ${decimal(razao)}. Qual é o pH?`,
        value: pH,
        explanation: `Henderson-Hasselbalch: pH = pKa + log([A−]/[HA]) = ${decimal(pKa)} + log(${decimal(razao)}) = ${decimal(pKa)} + (${Math.round(Math.log10(razao) * 1000) / 1000}) = ${decimal(pH)}.`,
      },
      {
        type: 'mc',
        statement: 'Após o ponto de equivalência de uma titulação de ácido fraco com base forte, o que controla o pH?',
        correct: 'o excesso de base forte adicionado',
        wrong: [
          'a razão entre ácido fraco e sua base conjugada',
          'o ácido fraco restante, que tampona a solução',
          'apenas a constante de autoprotólise da água',
        ],
        explanation: 'Antes da equivalência há tampão; depois dela o ácido foi consumido e o excesso de NaOH (base forte) determina o pH, que sobe rapidamente no salto de pH.',
      },
    ];
  },
  'qui-quimica-analitica-quantitativa-indicadores-acido-base': () => [
    {
      type: 'mc',
      statement: 'Na titulação de amônia com HCl, o pH de equivalência é ácido (≈ 5). Qual indicador é mais adequado?',
      correct: 'vermelho de metila, com viragem entre pH 4,4 e 6,2',
      wrong: [
        'fenolftaleína, com viragem entre pH 8,2 e 10,0',
        'timolftaleína, com viragem entre pH 9,3 e 10,5',
        'alaranjado de metila em pH acima de 11',
      ],
      explanation: 'O sal formado (NH4Cl) hidrolisa gerando solução ácida; o indicador deve virar nessa faixa, como o vermelho de metila. Fenolftaleína e timolftaleína viram em meio básico.',
    },
    {
      type: 'tf',
      statement: 'Na titulação de ácido fraco com base forte, a fenolftaleína é adequada porque a equivalência ocorre em pH básico.',
      answer: true,
      explanation: 'Na equivalência há apenas a base conjugada do ácido fraco, que hidrolisa e deixa o pH acima de 7; a viragem da fenolftaleína em pH 8–10 cai dentro do salto de pH.',
    },
  ],
  'qui-quimica-analitica-quantitativa-volumetria-redox': ({ randint, pick, decimal }) => {
    const V = randint(10, 30);
    const c = pick([0.01, 0.02]);
    const nFe = Math.round(6 * c * V * 1000) / 1000;
    return [
      {
        type: 'numeric',
        statement: `Em meio ácido, Cr2O7^2− + 14 H+ + 6 e− → 2 Cr3+ + 7 H2O. Quantos milimols de Fe2+ são oxidados por ${V} mL de K2Cr2O7 ${decimal(c)} mol/L?`,
        value: nFe,
        explanation: `n(Cr2O7^2−) = ${decimal(c)} × ${V} = ${decimal(c * V)} mmol; cada dicromato recebe 6 elétrons, então n(Fe2+) = 6 × ${decimal(c * V)} = ${decimal(nFe)} mmol.`,
      },
      {
        type: 'mc',
        statement: 'O que caracteriza o ponto final em uma permanganometria?',
        correct: 'a persistência da cor violeta do permanganato em leve excesso',
        wrong: [
          'a viragem da fenolftaleína de rosa para incolor',
          'o aparecimento de precipitado branco de AgCl',
          'a mudança de cor do indicador férrico ao íon tiocianato',
        ],
        explanation: 'O permanganato é autoindicador: enquanto há Fe2+ (ou outro redutor) ele é consumido e se descora; o primeiro excesso persistente deixa a solução violeta.',
      },
    ];
  },
  'qui-quimica-analitica-quantitativa-volumetria-precipitacao': ({ randint, pick, decimal }) => {
    const VAg = randint(5, 25);
    const cAg = pick([0.01, 0.02, 0.05]);
    const Va = pick([10, 20, 25, 50]);
    const cCl = Math.round(((cAg * VAg) / Va) * 1000) / 1000;
    return [
      {
        type: 'numeric',
        statement: `Na argentometria de ${Va} mL de amostra de cloreto, gastaram-se ${VAg} mL de AgNO3 ${decimal(cAg)} mol/L. Qual é a concentração de Cl−, em mol/L?`,
        value: cCl,
        explanation: `Na equivalência 1:1, c_Cl V_a = c_Ag V_Ag, logo c_Cl = ${decimal(cAg)} × ${VAg} / ${Va} = ${decimal(cCl)} mol/L.`,
      },
      {
        type: 'mc',
        statement: 'Por que o método de Mohr exige meio aproximadamente neutro?',
        correct: 'em meio ácido o cromato se protona e em meio básico precipita hidróxido de prata',
        wrong: [
          'porque a prata metálica só se forma em pH ácido',
          'porque o cloreto de prata é solúvel em pH neutro',
          'porque o indicador cromato só existe em pH maior que 12',
        ],
        explanation: 'O indicador é o CrO4^2−: em pH ácido ele vira HCrO4−/Cr2O7^2− e o ponto final não aparece; em pH básico precipita Ag2O antes do Ag2CrO4.',
      },
    ];
  },
  'qui-quimica-analitica-quantitativa-complexometria-edta': ({ randint, pick, decimal }) => {
    const Vedta = randint(2, 20);
    const Vamostra = pick([25, 50, 100]);
    const dureza = Math.round(((0.01 * Vedta) / Vamostra) * 100000 * 1000) / 1000;
    return [
      {
        type: 'numeric',
        statement: `Na titulação de ${Vamostra},0 mL de água com EDTA 0,0100 mol/L, gastaram-se ${Vedta} mL. Qual é a dureza da água, em mg/L de CaCO3 (MM = 100 g/mol)?`,
        value: dureza,
        explanation: `n(Ca2+ + Mg2+) = 0,0100 × ${decimal(Vedta / 1000)} L = ${decimal(0.01 * Vedta / 1000)} mol; massa de CaCO3 = n × 100 g/mol = ${decimal(0.01 * Vedta / 1000 * 100)} g; dureza = ${decimal(0.01 * Vedta / 1000 * 100 * 1000)} mg / ${decimal(Vamostra / 1000)} L = ${decimal(dureza)} mg/L.`,
      },
      {
        type: 'mc',
        statement: 'Por que se adiciona tampão NH3/NH4Cl (pH 10) antes de titular Ca2+ e Mg2+ com EDTA?',
        correct: 'para desprotonar o EDTA e garantir a viragem do indicador metalocrômico',
        wrong: [
          'para precipitar todo o cálcio como carbonato antes da titulação',
          'para oxidar o magnésio a Mg3+ e facilitar o complexo 2:1',
          'para aumentar a concentração de H+ e deslocar a formação do complexo',
        ],
        explanation: 'O EDTA só coordena bem na forma Y4−, favorecida em pH alto, e o indicador metalocrômico (como o negro de eriocromo T) também depende do pH para mudar de cor ao ser deslocado do metal.',
      },
    ];
  },
  'qui-quimica-analitica-quantitativa-gravimetria': ({ pick, decimal }) => {
    const mAnalito = pick([0.1, 0.2, 0.25]);
    const mAmostra = pick([0.5, 1, 2]);
    const pct = Math.round((mAnalito / mAmostra) * 100 * 1000) / 1000;
    return [
      {
        type: 'numeric',
        statement: `Uma amostra de ${decimal(mAmostra)} g rendeu ${decimal(mAnalito)} g de forma de pesagem cujo fator gravimétrico é 1. Qual é o teor percentual (m/m) do analito?`,
        value: pct,
        explanation: `Teor = (m_analito / m_amostra) × 100 = (${decimal(mAnalito)} / ${decimal(mAmostra)}) × 100 = ${decimal(pct)}% (m/m).`,
      },
    ];
  },
  'qui-quimica-analitica-quantitativa-branco-e-controle': ({ pick, decimal }) => {
    const adicionado = pick([2, 5]);
    const recuperado = Math.round((adicionado - pick([0.1, 0.25, 0.5])) * 100) / 100;
    const pct = Math.round((recuperado / adicionado) * 100 * 1000) / 1000;
    return [
      {
        type: 'numeric',
        statement: `Em um ensaio de recuperação, foram adicionados ${decimal(adicionado)} mg de analito a uma amostra e recuperaram-se ${decimal(recuperado)} mg. Qual é a recuperação percentual?`,
        value: pct,
        explanation: `Recuperação = (recuperado / adicionado) × 100 = (${decimal(recuperado)} / ${decimal(adicionado)}) × 100 = ${decimal(pct)}%.`,
      },
      {
        type: 'mc',
        statement: 'Para que serve o branco analítico em uma determinação?',
        correct: 'descontar a contribuição de reagentes, vidraria e ambiente da resposta medida',
        wrong: [
          'estabelecer a identidade química do analito por espectrometria',
          'garantir que a amostra real tenha concentração conhecida',
          'servir como material de referência certificado do método',
        ],
        explanation: 'O branco percorre todas as etapas sem o analito; sua resposta é subtraída da amostra para corrigir contaminação e interferências do procedimento.',
      },
    ];
  },
  'qui-quimica-analitica-quantitativa-validacao-de-metodos': ({ pick, decimal }) => {
    const s1 = pick([0.2, 0.5, 1]);
    const S1 = pick([10, 20, 25]);
    const LD = Math.round(((3.3 * s1) / S1) * 1000) / 1000;
    const s2 = pick([0.2, 0.5, 1]);
    const S2 = pick([10, 20, 25]);
    const LQ = Math.round(((10 * s2) / S2) * 1000) / 1000;
    return [
      {
        type: 'numeric',
        statement: `Um método tem desvio padrão do branco σ = ${decimal(s1)} e sensibilidade S = ${decimal(S1)} (unidade de resposta por unidade de concentração). Qual é o limite de detecção LD = 3,3σ/S?`,
        value: LD,
        explanation: `LD = 3,3 × ${decimal(s1)} / ${decimal(S1)} = ${decimal(LD)} (unidade de concentração).`,
      },
      {
        type: 'numeric',
        statement: `Para o mesmo tipo de ensaio, σ = ${decimal(s2)} e S = ${decimal(S2)}. Qual é o limite de quantificação LQ = 10σ/S?`,
        value: LQ,
        explanation: `LQ = 10 × ${decimal(s2)} / ${decimal(S2)} = ${decimal(LQ)} (unidade de concentração).`,
      },
      {
        type: 'mc',
        statement: 'Um método apresenta réplicas muito próximas entre si, mas com desvio constante em relação ao material de referência. Como classificar o desempenho?',
        correct: 'boa precisão e baixa exatidão, indicando erro sistemático',
        wrong: [
          'baixa precisão e boa exatidão, indicando erro aleatório',
          'boa precisão e boa exatidão, pois as réplicas concordam',
          'baixa precisão e baixa exatidão, sem conclusão possível',
        ],
        explanation: 'Precisão é a concordância entre réplicas; exatidão é a concordância com o valor de referência. Réplicas próximas porém desviadas revelam erro sistemático (tendência).',
      },
    ];
  },
  'qui-quimica-analitica-quantitativa-tratamento-de-dados': ({ pick, decimal }) => {
    const base = pick([100, 101, 102]);
    const gap = pick([3, 4, 5]);
    const vals = [base, base + 1, base + 2, base + 2 + gap];
    const Q = Math.round((gap / (gap + 2)) * 1000) / 1000;
    return [
      {
        type: 'numeric',
        statement: `Quatro réplicas de massa deram ${decimal(vals[0] / 10)} g, ${decimal(vals[1] / 10)} g, ${decimal(vals[2] / 10)} g e ${decimal(vals[3] / 10)} g. Pelo teste Q de Dixon, qual é o Q calculado para o valor suspeito ${decimal(vals[3] / 10)} g?`,
        value: Q,
        explanation: `Q = |suspeito − vizinho| / (maior − menor) = (${decimal(vals[3] / 10)} − ${decimal(vals[2] / 10)}) / (${decimal(vals[3] / 10)} − ${decimal(vals[0] / 10)}) = ${decimal(gap / 10)} / ${decimal((gap + 2) / 10)} = ${decimal(Q)}.`,
      },
      {
        type: 'mc',
        statement: 'Uma curva de calibração linear apresentou r² = 0,9995. O que esse valor indica?',
        correct: 'boa linearidade dos padrões no intervalo estudado',
        wrong: [
          'exatidão comprovada em qualquer matriz de amostra',
          'limite de detecção igual a zero para o analito',
          'ausência de erros sistemáticos no método',
        ],
        explanation: 'r² mede o ajuste dos pontos à reta no intervalo calibrado; não prova exatidão, seletividade nem limite de detecção, que exigem outros experimentos de validação.',
      },
    ];
  },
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
