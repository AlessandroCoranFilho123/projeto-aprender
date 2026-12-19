// Spec do tema Propriedades coligativas.
export default {
  discipline: 'chemistry',
  subject: 'propriedades-coligativas',
  orderIndex: 17,
  title: 'Propriedades coligativas',
  description: 'Tonoscopia, ebulioscopia, crioscopia e osmoscopia: por que o soluto altera pressão de vapor, ebulição, congelamento e osmose, com a lei de Raoult, o fator de van’t Hoff e cálculos.',
  context: 'Este tema explica por que soluções fervem mais alto, congelam mais baixo e exercem pressão osmótica.',
  resources: [
    { title: 'Wikipédia — Propriedades coligativas', url: 'https://pt.wikipedia.org/wiki/Propriedades_coligativas', kind: 'article' },
    { title: 'Wikipédia — Osmose', url: 'https://pt.wikipedia.org/wiki/Osmose', kind: 'article' },
  ],
  skills: [
    {
      id: 'qui-propriedades-coligativas-conceito',
      name: 'Conceito de propriedades coligativas',
      description: 'Definir propriedades coligativas e seu vínculo com o número de partículas de soluto.',
      order: 101,
      prerequisites: [],
      concepts: [
        ['Propriedades coligativas', 'dependem apenas do número de partículas de soluto, não de sua natureza', 'dependem da natureza química específica do soluto'],
        ['Solução diluída ideal', 'modelo em que o soluto é não volante e não reage com o solvente', 'solução em que o soluto se volatiliza mais que o solvente'],
        ['Soluto não volante', 'substância que não passa para o vapor nas condições do experimento', 'substância que evapora mais facilmente que o solvente'],
        ['Efeito coligativo e número de partículas', 'quanto mais partículas de soluto, maior o efeito coligativo', 'quanto mais partículas, menor o efeito coligativo'],
      ],
    },
    {
      id: 'qui-propriedades-coligativas-tonoscopia',
      name: 'Tonoscopia',
      description: 'Explicar o abaixamento da pressão de vapor pela adição de soluto não volante.',
      order: 102,
      prerequisites: ['qui-propriedades-coligativas-conceito'],
      concepts: [
        ['Tonoscopia', 'abaixamento da pressão de vapor do solvente pela adição de soluto não volante', 'aumento da pressão de vapor pela adição de soluto'],
        ['Pressão de vapor', 'pressão exercida pelo vapor em equilíbrio com o líquido', 'pressão total exercida pelo líquido no fundo do recipiente'],
        ['Relação com a volatilidade', 'quanto menos volátil o solvente, menor sua pressão de vapor', 'quanto mais volátil, menor a pressão de vapor'],
      ],
    },
    {
      id: 'qui-propriedades-coligativas-ebulioscopia',
      name: 'Ebulioscopia',
      description: 'Explicar a elevação do ponto de ebulição e o papel da constante ebulioscópica.',
      order: 103,
      prerequisites: ['qui-propriedades-coligativas-tonoscopia'],
      concepts: [
        ['Ebulioscopia', 'elevação do ponto de ebulição causada pela adição de soluto não volante', 'abaixamento do ponto de ebulição pela adição de soluto'],
        ['Constante ebulioscópica (Ke)', 'depende do solvente; para a água vale cerca de 0,52 °C·kg/mol', 'depende do soluto e vale sempre 1 °C·kg/mol'],
        ['Por que a ebulição aumenta', 'a pressão de vapor diminui, exigindo temperatura maior para igualar a pressão externa', 'a pressão de vapor aumenta, exigindo temperatura menor para ferver'],
      ],
    },
    {
      id: 'qui-propriedades-coligativas-crioscopia',
      name: 'Crioscopia',
      description: 'Explicar o abaixamento do ponto de congelamento e a aplicação do sal no gelo.',
      order: 104,
      prerequisites: ['qui-propriedades-coligativas-ebulioscopia'],
      concepts: [
        ['Crioscopia', 'abaixamento do ponto de congelamento pela adição de soluto', 'elevação do ponto de congelamento pela adição de soluto'],
        ['Constante crioscópica (Kc)', 'depende do solvente; para a água vale cerca de 1,86 °C·kg/mol', 'depende do soluto e vale sempre 0,52 °C·kg/mol'],
        ['Aplicação de sal no gelo', 'o sal abaixa o ponto de congelamento e derrete o gelo, formando uma mistura mais fria', 'o sal aumenta o ponto de congelamento e congela a água mais rápido'],
      ],
    },
    {
      id: 'qui-propriedades-coligativas-osmoscopia',
      name: 'Osmoscopia',
      description: 'Definir osmose, pressão osmótica e membrana semipermeável.',
      order: 105,
      prerequisites: ['qui-propriedades-coligativas-crioscopia'],
      concepts: [
        ['Osmose', 'passagem espontânea de solvente por membrana semipermeável para o lado mais concentrado', 'passagem de soluto pela membrana para o lado menos concentrado'],
        ['Pressão osmótica', 'pressão necessária para impedir a osmose, dada por π = MRT em soluções diluídas', 'pressão do vapor do solvente sobre a solução'],
        ['Membrana semipermeável', 'deixa passar o solvente e não o soluto', 'deixa passar apenas o soluto e bloqueia o solvente'],
      ],
    },
    {
      id: 'qui-propriedades-coligativas-comparacao',
      name: 'Comparação dos efeitos',
      description: 'Comparar efeitos coligativos de soluções com diferentes concentrações e números de partículas.',
      order: 106,
      prerequisites: ['qui-propriedades-coligativas-osmoscopia'],
      concepts: [
        ['Comparação de efeitos', 'para a mesma molalidade, soluções que geram mais partículas têm efeitos maiores', 'para a mesma molalidade, todas as soluções têm efeitos iguais'],
        ['Efeito da concentração', 'maior concentração de soluto gera maior efeito coligativo', 'maior concentração gera menor efeito coligativo'],
        ['Efeito do tipo de soluto', 'o efeito depende do número de partículas, não do tamanho da molécula', 'moléculas maiores sempre geram efeito maior'],
      ],
    },
    {
      id: 'qui-propriedades-coligativas-lei-raoult',
      name: 'Lei de Raoult',
      description: 'Calcular a pressão de vapor de uma solução pela fração molar do solvente.',
      order: 201,
      prerequisites: ['qui-propriedades-coligativas-comparacao'],
      concepts: [
        ['Lei de Raoult', 'a pressão de vapor da solução é a do solvente puro multiplicada pela fração molar do solvente', 'a pressão de vapor da solução é a soma das pressões do soluto e do solvente puros'],
        ['Fração molar do solvente', 'número de mols do solvente dividido pelo total de mols', 'massa do solvente dividida pela massa da solução'],
        ['Abaixamento relativo', 'ΔP/P0 é igual à fração molar do soluto', 'ΔP/P0 é igual à concentração em g/L do soluto'],
      ],
      apps: ({ randint, pick, decimal }) => {
        const x = pick([0.8, 0.9]);
        const p0 = randint(3, 9) * 10;
        const p = Math.round(x * p0);
        return [{
          type: 'numeric',
          statement: `A fração molar do solvente é ${decimal(x)} em uma solução cuja pressão de vapor do solvente puro é ${p0} mmHg. Qual é a pressão de vapor da solução em mmHg (responda apenas com o número)?`,
          value: p,
          explanation: `Lei de Raoult: P = x · P0 = ${decimal(x)} × ${p0} = ${decimal(p)} mmHg.`,
        }];
      },
    },
    {
      id: 'qui-propriedades-coligativas-fator-vant-hoff',
      name: 'Fator de van’t Hoff',
      description: 'Calcular o número de partículas efetivas de solutos eletrólitos e não eletrólitos.',
      order: 202,
      prerequisites: ['qui-propriedades-coligativas-lei-raoult'],
      concepts: [
        ['Fator de van’t Hoff (i)', 'número de partículas geradas por fórmula de soluto; vale 1 para não eletrólitos', 'número de mols de soluto adicionados à solução'],
        ['Cálculo com grau de dissociação', 'i = 1 + α(n - 1), em que n é o número de íons formados', 'i = 1 - α(n + 1), em que n é o número de moléculas'],
        ['i para NaCl', 'tende a 2, pois o sal se dissocia em Na+ e Cl-', 'tende a 1, pois o sal não se dissocia'],
      ],
      apps: ({ randint, pick, decimal }) => {
        const n = randint(2, 4);
        const alpha = pick([0.5, 0.8, 1]);
        const i = 1 + alpha * (n - 1);
        return [{
          type: 'numeric',
          statement: `Um eletrólito se dissocia em ${n} íons com grau de dissociação ${decimal(alpha)}. Calcule o fator de van’t Hoff i (responda apenas com o número).`,
          value: i,
          explanation: `i = 1 + α(n - 1) = 1 + ${decimal(alpha)} × (${n} - 1) = ${decimal(i)}.`,
        }];
      },
    },
    {
      id: 'qui-propriedades-coligativas-calculos-ebulioscopia',
      name: 'Cálculos de ebulioscopia',
      description: 'Aplicar ΔTe = Ke·m·i e obter o novo ponto de ebulição.',
      order: 203,
      prerequisites: ['qui-propriedades-coligativas-fator-vant-hoff'],
      concepts: [
        ['Fórmula ΔTe = Ke·m·i', 'elevação do ponto de ebulição igual a Ke vezes a molalidade vezes i', 'elevação igual a Kc vezes a molaridade dividida por i'],
        ['Molalidade', 'mols de soluto por quilograma de solvente', 'mols de soluto por litro de solução'],
        ['Ponto de ebulição final', 'soma o ponto do solvente puro e a elevação calculada', 'subtrai a elevação do ponto do solvente puro'],
      ],
      apps: ({ pick, decimal }) => {
        const m = pick([0.5, 1, 1.5, 2]);
        const dte = 0.52 * m;
        return [{
          type: 'numeric',
          statement: `Uma solução aquosa de soluto não volante tem molalidade ${decimal(m)} e i = 1. Com Ke = 0,52 °C·kg/mol, qual é a elevação do ponto de ebulição em °C (responda apenas com o número)?`,
          value: dte,
          explanation: `ΔTe = Ke · m · i = 0,52 × ${decimal(m)} × 1 = ${decimal(dte)} °C.`,
        }];
      },
    },
    {
      id: 'qui-propriedades-coligativas-calculos-crioscopia',
      name: 'Cálculos de crioscopia',
      description: 'Aplicar ΔTc = Kc·m·i e obter o novo ponto de congelamento.',
      order: 204,
      prerequisites: ['qui-propriedades-coligativas-calculos-ebulioscopia'],
      concepts: [
        ['Fórmula ΔTc = Kc·m·i', 'abaixamento do ponto de congelamento igual a Kc vezes a molalidade vezes i', 'abaixamento igual a Ke vezes a molaridade vezes i'],
        ['Ponto de congelamento final', 'ponto do solvente puro menos o abaixamento calculado', 'soma o abaixamento ao ponto do solvente puro'],
        ['Molalidade e molaridade', 'em soluções aquosas diluídas são próximas, mas molalidade é mols por kg de solvente', 'molalidade e molaridade são sempre exatamente iguais'],
      ],
      apps: ({ pick, decimal }) => {
        const m = pick([0.5, 1, 2]);
        const dtc = 1.86 * m;
        return [{
          type: 'numeric',
          statement: `Uma solução aquosa de soluto não volante tem molalidade ${decimal(m)} e i = 1. Com Kc = 1,86 °C·kg/mol, qual é o abaixamento do ponto de congelamento em °C (responda apenas com o número)?`,
          value: dtc,
          explanation: `ΔTc = Kc · m · i = 1,86 × ${decimal(m)} × 1 = ${decimal(dtc)} °C.`,
        }];
      },
    },
    {
      id: 'qui-propriedades-coligativas-aplicacoes',
      name: 'Aplicações das propriedades coligativas',
      description: 'Relacionar coligativas a estradas no inverno, radiadores e conservação de alimentos.',
      order: 205,
      prerequisites: ['qui-propriedades-coligativas-calculos-crioscopia'],
      concepts: [
        ['Sal em estradas no inverno', 'abaixa o ponto de congelamento da água e derrete o gelo', 'aumenta o ponto de congelamento e forma mais gelo'],
        ['Anticongelante no radiador', 'o etilenoglicol eleva o ponto de ebulição e abaixa o de congelamento', 'o etilenoglicol apenas colore o líquido do radiador'],
        ['Conservação de alimentos em salmoura', 'a alta concentração de sal reduz a atividade de água e inibe microrganismos', 'a salmoura hidrata e acelera o crescimento de bactérias'],
      ],
    },
    {
      id: 'qui-propriedades-coligativas-osmose-biologia',
      name: 'Osmose em células',
      description: 'Classificar meios hipertônico, hipotônico e isotônico e seus efeitos nas células.',
      order: 206,
      prerequisites: ['qui-propriedades-coligativas-aplicacoes'],
      concepts: [
        ['Meio hipertônico', 'mais concentrado que a célula, faz a célula perder água e murchar', 'menos concentrado que a célula, faz a célula ganhar água'],
        ['Meio hipotônico', 'menos concentrado que a célula, faz a célula ganhar água e pode rompê-la', 'mais concentrado que a célula, faz a célula murchar'],
        ['Meio isotônico', 'mesma concentração que a célula, sem fluxo líquido de água', 'concentração duas vezes maior que a da célula'],
        ['Soro fisiológico', 'solução 0,9% de NaCl, isotônica em relação ao sangue', 'solução hipertônica que desidrata as células do sangue'],
      ],
    },
    {
      id: 'qui-propriedades-coligativas-eletroliticas',
      name: 'Soluções eletrolíticas',
      description: 'Distinguir eletrólitos de não eletrólitos e seu efeito no número de partículas.',
      order: 207,
      prerequisites: ['qui-propriedades-coligativas-osmose-biologia'],
      concepts: [
        ['Eletrólito', 'substância que libera íons em água e conduz corrente', 'substância que nunca forma íons em água'],
        ['Não eletrólito', 'dissolve-se sem formar íons, como a glicose', 'libera muitos íons e conduz bem corrente'],
        ['Efeito coligativo de eletrólitos', 'é maior porque cada fórmula gera mais de uma partícula', 'é menor porque os íons se neutralizam entre si'],
      ],
    },
    {
      id: 'qui-propriedades-coligativas-pressao-vapor',
      name: 'Pressão de vapor',
      description: 'Relacionar pressão de vapor, temperatura, volatilidade e ponto de ebulição.',
      order: 208,
      prerequisites: ['qui-propriedades-coligativas-eletroliticas'],
      concepts: [
        ['Pressão de vapor e temperatura', 'aumenta com a temperatura, pois mais moléculas escapam do líquido', 'diminui com a temperatura, pois as moléculas ficam mais presas'],
        ['Líquido volátil', 'tem pressão de vapor alta e ferve a temperatura menor', 'tem pressão de vapor baixa e ferve a temperatura maior'],
        ['Pressão de vapor e ponto de ebulição', 'quanto maior a pressão de vapor, menor o ponto de ebulição', 'quanto maior a pressão de vapor, maior o ponto de ebulição'],
      ],
    },
    {
      id: 'qui-propriedades-coligativas-problemas-mistos',
      name: 'Problemas mistos',
      description: 'Comparar soluções e integrar as quatro propriedades coligativas.',
      order: 209,
      prerequisites: ['qui-propriedades-coligativas-pressao-vapor'],
      concepts: [
        ['Cálculo comparativo', 'para a mesma molalidade, NaCl (i próximo de 2) gera efeito quase o dobro da glicose (i = 1)', 'para a mesma molalidade, glicose gera efeito maior que NaCl'],
        ['Relação entre as quatro propriedades', 'todas derivam do mesmo abaixamento da pressão de vapor', 'cada propriedade coligativa tem uma causa totalmente independente'],
        ['Unidades de concentração', 'usam-se molalidade nas fórmulas de Ke e Kc e molaridade na pressão osmótica', 'usa-se sempre percentagem em massa em todas as fórmulas'],
      ],
    },
  ],
};
