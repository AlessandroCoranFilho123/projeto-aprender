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
      apps: [
        {
          type: 'mc',
          statement: 'Duas soluções de mesma molalidade, uma de glicose e outra de NaCl, apresentam efeitos coligativos diferentes. Por quê?',
          correct: 'O NaCl gera mais partículas por fórmula dissolvida',
          wrong: ['O NaCl tem maior massa molar', 'A glicose é um eletrólito forte', 'O efeito depende da cor do soluto'],
          explanation: 'O efeito coligativo depende do número de partículas; NaCl se dissocia em Na+ e Cl- (i ≈ 2), enquanto a glicose não se dissocia (i = 1).',
        },
        {
          type: 'tf',
          statement: 'Propriedades coligativas dependem do número de partículas de soluto, não de sua natureza química.',
          answer: true,
          explanation: 'É a definição de coligativa: o que importa é a quantidade de partículas, o que explica efeitos iguais para solutos diferentes na mesma proporção.',
        },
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
        ['Pressão de vapor do solvente', 'pressão exercida pelo vapor em equilíbrio com o líquido', 'pressão total exercida pelo líquido no fundo do recipiente'],
        ['Relação com a volatilidade', 'quanto menos volátil o solvente, menor sua pressão de vapor', 'quanto mais volátil, menor a pressão de vapor'],
      ],
      apps: [
        {
          type: 'mc',
          statement: 'Ao adicionar açúcar à água, o que acontece com a pressão de vapor da solução?',
          correct: 'Diminui em relação à da água pura',
          wrong: ['Aumenta em relação à da água pura', 'Não se altera', 'Vai a zero'],
          explanation: 'As partículas de soluto não volante ocupam a superfície e dificultam a saída de solvente: é a tonoscopia.',
        },
        {
          type: 'tf',
          statement: 'Quanto mais volátil o solvente, maior sua pressão de vapor.',
          answer: true,
          explanation: 'Volatilidade alta significa maior facilidade de escapar para o vapor e, portanto, maior pressão de vapor.',
        },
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
      apps: [
        {
          type: 'mc',
          statement: 'Por que a água com sal ferve acima de 100 °C ao nível do mar?',
          correct: 'A pressão de vapor diminui, e é preciso mais temperatura para igualar 1 atm',
          wrong: ['O sal libera calor ao se dissolver para sempre', 'A massa da solução é maior', 'O ponto de ebulição da água pura é menor que 100 °C'],
          explanation: 'Com a pressão de vapor reduzida pelo soluto, a ebulição (Pvapor = Pexterna) só ocorre em temperatura mais alta: ebulioscopia.',
        },
        {
          type: 'tf',
          statement: 'A constante ebulioscópica depende do solvente, não do soluto.',
          answer: true,
          explanation: 'Ke é propriedade do solvente (0,52 °C·kg/mol para a água); o soluto entra apenas pelo número de partículas.',
        },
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
      apps: ({ pick, decimal }) => {
        const m = pick([0.5, 1, 2]);
        const dtc = 1.86 * m;
        return [
          {
            type: 'mc',
            statement: 'Por que se joga sal no gelo das estradas no inverno?',
            correct: 'O sal abaixa o ponto de congelamento da água, derretendo o gelo',
            wrong: ['O sal aquece o gelo por reação exotérmica', 'O sal aumenta o ponto de congelamento', 'O sal evita que o gelo derreta'],
            explanation: 'A solução salina congela abaixo de 0 °C; o gelo derrete ao entrar em contato com ela, o que explica a crioscopia.',
          },
          {
            type: 'numeric',
            statement: `Uma solução aquosa tem molalidade ${decimal(m)} e i = 1 (Kc = 1,86 °C·kg/mol). Qual é o ponto de congelamento da solução em °C (responda apenas com o número)?`,
            value: -dtc,
            explanation: `ΔTc = Kc · m · i = 1,86 × ${decimal(m)} = ${decimal(dtc)} °C abaixo de 0; T = 0 - ${decimal(dtc)} = ${decimal(-dtc)} °C.`,
          },
        ];
      },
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
      apps: [
        {
          type: 'mc',
          statement: 'O que acontece com uma hemácia colocada em água destilada?',
          correct: 'Ganha água e pode romper (hemólise)',
          wrong: ['Perde água e murcha', 'Não sofre alteração', 'Precipita em cristais'],
          explanation: 'A água destilada é hipotônica em relação ao interior da célula; a água entra até a membrana se romper.',
        },
        {
          type: 'tf',
          statement: 'A pressão osmótica de uma solução diluída é dada por π = MRT.',
          answer: true,
          explanation: 'M é a molaridade, R a constante dos gases e T a temperatura absoluta; é a lei de van’t Hoff para a osmoscopia.',
        },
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
      apps: [
        {
          type: 'mc',
          statement: 'Duas soluções aquosas têm a mesma molalidade: NaCl 0,1 mol/kg e glicose 0,1 mol/kg. Qual tem maior elevação do ponto de ebulição?',
          correct: 'A de NaCl, pois gera mais partículas',
          wrong: ['A de glicose, pois é mais pesada', 'As duas, igualmente', 'Nenhuma, pois não há soluto volátil'],
          explanation: 'Com i ≈ 2 para o NaCl e i = 1 para a glicose, a solução salina tem maior número efetivo de partículas.',
        },
        {
          type: 'tf',
          statement: 'Para a mesma molalidade, o efeito coligativo depende do número de partículas geradas pelo soluto.',
          answer: true,
          explanation: 'É o que explica a diferença entre eletrólitos fortes (mais partículas) e não eletrólitos.',
        },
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
        }, {
          type: 'mc',
          statement: 'Em uma solução com soluto não volante, a pressão de vapor da solução é...',
          correct: 'menor que a do solvente puro, proporcional à fração molar do solvente',
          wrong: ['a soma das pressões do soluto e do solvente puros', 'igual à do solvente puro', 'maior que a do solvente puro'],
          explanation: 'Pela lei de Raoult, P = x(solvente) × P0; como x < 1, a pressão da solução é menor que P0.',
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
        }, {
          type: 'mc',
          statement: 'Para uma solução de NaCl com dissociação completa, o fator de van’t Hoff i vale aproximadamente...',
          correct: '2',
          wrong: ['1', '3', '0,5'],
          explanation: 'NaCl gera dois íons por fórmula (Na+ e Cl-), então i ≈ 2; i = 1 seria o caso de um não eletrólito.',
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
        }, {
          type: 'numeric',
          statement: `Uma solução aquosa de soluto não volante tem molalidade ${decimal(m)} e i = 1. Com Ke = 0,52 °C·kg/mol, qual é o ponto de ebulição da solução, em °C, ao nível do mar (responda apenas com o número)?`,
          value: 100 + dte,
          explanation: `ΔTe = 0,52 × ${decimal(m)} = ${decimal(dte)} °C; Te = 100 + ${decimal(dte)} = ${decimal(100 + dte)} °C.`,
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
        }, {
          type: 'numeric',
          statement: `Uma solução aquosa de soluto não volante tem molalidade ${decimal(m)} e i = 1. Com Kc = 1,86 °C·kg/mol, qual é o ponto de congelamento da solução em °C (responda apenas com o número)?`,
          value: -dtc,
          explanation: `ΔTc = 1,86 × ${decimal(m)} = ${decimal(dtc)} °C; Tc = 0 - ${decimal(dtc)} = ${decimal(-dtc)} °C.`,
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
      apps: [
        {
          type: 'mc',
          statement: 'Por que a salmoura conserva carne e outros alimentos?',
          correct: 'A alta concentração de sal reduz a atividade de água e inibe microrganismos',
          wrong: ['O sal nutre as bactérias presentes', 'A salmoura aquece o alimento', 'O sal aumenta a atividade de água'],
          explanation: 'Ambientes hipertônicos desidratam as células dos microrganismos, dificultando sua reprodução.',
        },
        {
          type: 'tf',
          statement: 'O etilenoglicol no radiador eleva o ponto de ebulição e abaixa o ponto de congelamento da água.',
          answer: true,
          explanation: 'É um soluto não volante: aumenta a temperatura de ebulição e reduz a de congelamento, protegendo o motor em ambos os extremos.',
        },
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
      apps: [
        {
          type: 'mc',
          statement: 'Uma célula vegetal colocada em meio hipertônico...',
          correct: 'perde água e murcha (plasmólise)',
          wrong: ['ganha água e rompe', 'não se altera', 'sintetiza mais soluto'],
          explanation: 'Se o meio tem maior concentração que a célula, a água sai por osmose e o citoplasma se retrai: plasmólise.',
        },
        {
          type: 'tf',
          statement: 'O soro fisiológico 0,9% é isotônico em relação ao sangue.',
          answer: true,
          explanation: 'A mesma concentração efetiva de partículas evita fluxo líquido de água para dentro ou para fora das hemácias.',
        },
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
      apps: [
        {
          type: 'mc',
          statement: 'Qual destas substâncias é um não eletrólito em água?',
          correct: 'Glicose',
          wrong: ['NaCl', 'HCl', 'KOH'],
          explanation: 'A glicose se dissolve molecularmente, sem gerar íons; as outras três liberam íons e conduzem corrente.',
        },
        {
          type: 'tf',
          statement: 'Soluções eletrolíticas apresentam efeito coligativo maior porque geram mais partículas.',
          answer: true,
          explanation: 'A dissociação iônica multiplica o número de partículas por fórmula (i > 1), intensificando os efeitos.',
        },
      ],
    },
    {
      id: 'qui-propriedades-coligativas-pressao-vapor',
      name: 'Pressão de vapor',
      description: 'Relacionar pressão de vapor, temperatura, volatilidade e ponto de ebulição.',
      order: 208,
      prerequisites: ['qui-propriedades-coligativas-eletroliticas'],
      concepts: [
        ['Pressão de vapor e temperatura', 'cresce com o aquecimento, pois mais moléculas adquirem energia para escapar do líquido', 'diminui com a temperatura, pois as moléculas ficam mais presas'],
        ['Líquido volátil', 'tem pressão de vapor alta e ferve a temperatura menor', 'tem pressão de vapor baixa e ferve a temperatura maior'],
        ['Pressão de vapor e ponto de ebulição', 'quanto maior a pressão de vapor, menor o ponto de ebulição', 'quanto maior a pressão de vapor, maior o ponto de ebulição'],
      ],
      apps: [
        {
          type: 'mc',
          statement: 'Dois líquidos: A tem pressão de vapor alta e B tem pressão de vapor baixa. Qual ferve a menor temperatura?',
          correct: 'A',
          wrong: ['B', 'Ambos fervem na mesma temperatura', 'Não é possível relacionar com a pressão de vapor'],
          explanation: 'Quanto maior a pressão de vapor, menos calor é preciso para igualá-la à pressão externa: A ferve primeiro.',
        },
        {
          type: 'tf',
          statement: 'A pressão de vapor de um líquido cresce quando ele é aquecido.',
          answer: true,
          explanation: 'Com mais energia cinética, mais moléculas escapam da superfície para o vapor.',
        },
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
      apps: [
        {
          type: 'mc',
          statement: 'Soluções 0,1 mol/kg de glicose, NaCl e CaCl2, com dissociação completa, qual terá o maior abaixamento crioscópico?',
          correct: 'CaCl2, que gera 3 partículas por fórmula',
          wrong: ['Glicose, que gera 1 partícula', 'NaCl, que gera 2 partículas', 'Todas iguais, pois a molalidade é a mesma'],
          explanation: 'O efeito cresce com o número de partículas: CaCl2 gera Ca2+ e dois Cl- (i = 3), NaCl gera 2 e a glicose 1.',
        },
        {
          type: 'tf',
          statement: 'A molalidade é usada nas fórmulas de Ke e Kc, e a molaridade na pressão osmótica.',
          answer: true,
          explanation: 'Ke e Kc são expressas em °C·kg/mol (por kg de solvente); π = MRT usa molaridade (mol/L).',
        },
      ],
    },
  ],
};
