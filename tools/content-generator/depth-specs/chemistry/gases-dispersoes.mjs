// Spec do tema Gases, dispersões e coloides.
export default {
  discipline: 'chemistry',
  subject: 'gases-dispersoes',
  orderIndex: 16,
  title: 'Gases, dispersões e coloides',
  description: 'Leis dos gases (Boyle, Charles, Gay-Lussac e gás ideal), misturas gasosas, difusão, gases reais e a classificação de soluções, coloides e suspensões com suas propriedades.',
  context: 'Este tema liga o comportamento dos gases ao das dispersões, do ar atmosférico ao leite e ao refrigerante.',
  resources: [
    { title: 'Wikipédia — Gás', url: 'https://pt.wikipedia.org/wiki/G%C3%A1s', kind: 'article' },
    { title: 'Wikipédia — Coloide', url: 'https://pt.wikipedia.org/wiki/Coloide', kind: 'article' },
  ],
  skills: [
    {
      id: 'qui-gases-dispersoes-conceito-gas',
      name: 'Gás e vapor',
      description: 'Distinguir gás de vapor e reconhecer pressão e temperatura absoluta.',
      order: 101,
      prerequisites: [],
      concepts: [
        ['Gás', 'substância que se expande ocupando todo o recipiente, sem forma e volume próprios', 'substância com volume próprio que não se comprime'],
        ['Vapor', 'estado gasoso de algo que à temperatura ambiente é líquido ou sólido, como o vapor de água', 'gás que nunca pode condensar'],
        ['Pressão de um gás', 'força média exercida pelas colisões das partículas contra as paredes do recipiente', 'massa total das partículas dividida pela área'],
        ['Temperatura absoluta', 'medida em kelvin, proporcional à energia cinética média das partículas', 'medida em graus Celsius, que parte do zero absoluto'],
      ],
    },
    {
      id: 'qui-gases-dispersoes-lei-boyle',
      name: 'Lei de Boyle',
      description: 'Aplicar a relação inversa entre pressão e volume a temperatura constante.',
      order: 102,
      prerequisites: ['qui-gases-dispersoes-conceito-gas'],
      concepts: [
        ['Lei de Boyle', 'a pressão e o volume de um gás são inversamente proporcionais a temperatura constante', 'a pressão e o volume são diretamente proporcionais a temperatura constante'],
        ['Transformação isotérmica', 'ocorre a temperatura constante, como a compressão lenta de um gás', 'ocorre a pressão constante, com aquecimento'],
        ['Gráfico P × V', 'curva hiperbólica que representa a lei de Boyle', 'linha reta crescente passando pela origem'],
      ],
      apps: ({ randint, pick }) => {
        const p1 = pick([2, 3, 4, 5]);
        const v1 = randint(2, 10);
        const total = p1 * v1;
        const divisores = [2, 3, 4, 5].filter((d) => total % d === 0);
        const p2 = pick(divisores);
        return [{
          type: 'numeric',
          statement: `Um gás ocupa ${v1} L a ${p1} atm. Em uma transformação isotérmica, qual é o volume a ${p2} atm (responda apenas com o número)?`,
          value: total / p2,
          explanation: `P1V1 = P2V2, logo V2 = (${p1} × ${v1}) / ${p2} = ${total / p2} L.`,
        }];
      },
    },
    {
      id: 'qui-gases-dispersoes-lei-charles',
      name: 'Lei de Charles e Gay-Lussac',
      description: 'Relacionar volume, pressão e temperatura absoluta em transformações isobáricas e isocóricas.',
      order: 103,
      prerequisites: ['qui-gases-dispersoes-lei-boyle'],
      concepts: [
        ['Lei de Charles', 'volume e temperatura absoluta são diretamente proporcionais a pressão constante', 'volume e temperatura são inversamente proporcionais a pressão constante'],
        ['Lei de Gay-Lussac', 'pressão e temperatura absoluta são diretamente proporcionais a volume constante', 'pressão e temperatura são inversamente proporcionais a volume constante'],
        ['Transformação isobárica', 'ocorre a pressão constante, com variação de volume e temperatura', 'ocorre a volume constante, sem variação de pressão'],
        ['Zero absoluto', 'temperatura de 0 K (cerca de -273 °C) em que o volume ideal tenderia a zero', 'temperatura de 0 °C em que qualquer gás desaparece'],
      ],
      apps: ({ randint, pick }) => {
        const v1 = randint(2, 10);
        const t1 = pick([100, 200, 300]);
        const fator = pick([2, 3]);
        const t2 = t1 * fator;
        return [{
          type: 'numeric',
          statement: `A ${t1} K o volume de um gás é ${v1} L. A pressão constante, qual é o volume a ${t2} K (responda apenas com o número)?`,
          value: v1 * fator,
          explanation: `V/T é constante: V2 = ${v1} × ${t2} / ${t1} = ${v1 * fator} L.`,
        }];
      },
    },
    {
      id: 'qui-gases-dispersoes-equacao-geral',
      name: 'Equação geral dos gases',
      description: 'Combinar as leis dos gases em uma mesma massa de gás.',
      order: 104,
      prerequisites: ['qui-gases-dispersoes-lei-charles'],
      concepts: [
        ['Equação geral dos gases', 'P1V1/T1 = P2V2/T2 para uma massa fixa de gás', 'P1 + V1 + T1 = P2 + V2 + T2 para uma massa fixa'],
        ['Uso da equação geral', 'permite combinar variações de pressão, volume e temperatura de uma mesma massa de gás', 'só vale quando as três grandezas variam juntas ao mesmo tempo'],
        ['Temperatura em kelvin', 'a temperatura deve ser usada em kelvin nas leis dos gases', 'pode-se usar graus Celsius diretamente nas leis dos gases'],
      ],
    },
    {
      id: 'qui-gases-dispersoes-gases-ideais',
      name: 'Lei dos gases ideais',
      description: 'Usar PV = nRT e o volume molar nas CNTP.',
      order: 105,
      prerequisites: ['qui-gases-dispersoes-equacao-geral'],
      concepts: [
        ['Lei dos gases ideais', 'PV = nRT relaciona pressão, volume, quantidade de matéria e temperatura', 'PV = nRT relaciona apenas pressão e volume, sem temperatura'],
        ['Constante R', 'vale 0,082 atm·L/(mol·K) quando se usam essas unidades', 'é uma constante adimensional igual a 1 em qualquer unidade'],
        ['Gás ideal', 'modelo com partículas puntuais sem interação, exceto colisões elásticas', 'modelo em que as partículas se atraem com força constante'],
        ['Volume molar nas CNTP', '22,4 L por mol a 0 °C e 1 atm, no modelo de gás ideal', '22,4 L por mol a 25 °C e 2 atm'],
      ],
      apps: ({ randint, decimal }) => {
        const n = randint(1, 4);
        const v = 24.6 * n;
        return [{
          type: 'numeric',
          statement: `Calcule o volume ocupado por ${n} mol de gás ideal a 1 atm e 300 K (R = 0,082 atm·L/(mol·K); responda apenas com o número).`,
          value: v,
          explanation: `PV = nRT, logo V = nRT/P = ${n} × 0,082 × 300 / 1 = ${decimal(v)} L.`,
        }];
      },
    },
    {
      id: 'qui-gases-dispersoes-misturas-gasosas',
      name: 'Misturas gasosas',
      description: 'Aplicar pressões parciais de Dalton e fração em mol.',
      order: 106,
      prerequisites: ['qui-gases-dispersoes-gases-ideais'],
      concepts: [
        ['Lei de Dalton das pressões parciais', 'a pressão total é a soma das pressões parciais dos gases da mistura', 'a pressão total é o produto das pressões parciais'],
        ['Pressão parcial', 'pressão que o gás exerceria se ocupasse sozinho o mesmo volume', 'pressão do gás mais leve da mistura'],
        ['Fração em mol', 'razão entre mols do componente e mols totais, igual à fração da pressão', 'percentagem em massa que ignora o número de mols'],
      ],
      apps: ({ randint }) => {
        const p1 = randint(1, 4);
        const p2 = randint(1, 4);
        return [{
          type: 'numeric',
          statement: `Um recipiente contém dois gases com pressões parciais de ${p1} atm e ${p2} atm. Qual é a pressão total em atm (responda apenas com o número)?`,
          value: p1 + p2,
          explanation: `Pela lei de Dalton: P = ${p1} + ${p2} = ${p1 + p2} atm.`,
        }];
      },
    },
    {
      id: 'qui-gases-dispersoes-densidade-gases',
      name: 'Densidade dos gases',
      description: 'Calcular e interpretar densidade de gases e sua dependência de P e T.',
      order: 201,
      prerequisites: ['qui-gases-dispersoes-misturas-gasosas'],
      concepts: [
        ['Densidade de um gás', 'massa por volume, que depende de pressão e temperatura', 'massa por mol, independente de pressão e temperatura'],
        ['Densidade e temperatura', 'aumenta com a pressão e diminui com o aumento da temperatura', 'aumenta com a temperatura, pois o gás se expande'],
        ['Fórmula d = PM/RT', 'relaciona densidade, pressão, massa molar e temperatura', 'relaciona densidade apenas com a pressão, sem massa molar'],
      ],
      apps: ({ randint, pick }) => {
        const m = randint(2, 20);
        const v = pick([2, 4, 5, 10]);
        return [{
          type: 'numeric',
          statement: `Uma amostra de gás tem massa de ${m} g e ocupa ${v} L. Qual é a densidade em g/L (responda apenas com o número)?`,
          value: m / v,
          explanation: `d = m / V = ${m} / ${v} = ${String(Math.round((m / v) * 1000) / 1000).replace('.', ',')} g/L.`,
        }];
      },
    },
    {
      id: 'qui-gases-dispersoes-difusao-efusao',
      name: 'Difusão e efusão',
      description: 'Distinguir difusão de efusão e aplicar a lei de Graham.',
      order: 202,
      prerequisites: ['qui-gases-dispersoes-densidade-gases'],
      concepts: [
        ['Difusão', 'espalhamento espontâneo de um gás pelo movimento aleatório das partículas', 'movimento ordenado do gás em direção ao vácuo somente'],
        ['Efusão', 'passagem de um gás por um orifício pequeno para região de menor pressão', 'mistura lenta de dois gases em um mesmo recipiente'],
        ['Lei de Graham', 'a velocidade de difusão é inversamente proporcional à raiz da massa molar', 'a velocidade de difusão é diretamente proporcional à massa molar'],
      ],
      apps: () => {
        const m1 = 2;
        const m2 = 32;
        return [{
          type: 'numeric',
          statement: `Quantas vezes a velocidade de efusão do H2 (massa molar 2 g/mol) é maior que a do O2 (massa molar 32 g/mol)? (responda apenas com o número)`,
          value: Math.sqrt(m2 / m1),
          explanation: `Lei de Graham: v1/v2 = raiz(M2/M1) = raiz(32/2) = raiz(16) = 4.`,
        }];
      },
    },
    {
      id: 'qui-gases-dispersoes-gases-reais',
      name: 'Gases reais',
      description: 'Explicar desvios da idealidade e o fator de compressibilidade.',
      order: 203,
      prerequisites: ['qui-gases-dispersoes-difusao-efusao'],
      concepts: [
        ['Gás real', 'apresenta volume próprio das moléculas e interações entre elas', 'se comporta exatamente como o modelo ideal em qualquer condição'],
        ['Desvios da idealidade', 'são maiores em altas pressões e baixas temperaturas', 'são maiores em baixas pressões e altas temperaturas'],
        ['Fator de compressibilidade (Z)', 'Z = PV/(nRT), que vale 1 para o gás ideal', 'Z é sempre maior que 2 para qualquer gás'],
      ],
    },
    {
      id: 'qui-gases-dispersoes-classificacao-dispersoes',
      name: 'Classificação das dispersões',
      description: 'Diferenciar soluções, coloides e suspensões pelo tamanho das partículas.',
      order: 204,
      prerequisites: ['qui-gases-dispersoes-gases-reais'],
      concepts: [
        ['Solução', 'mistura homogênea com partículas menores que 1 nm, como água com sal', 'mistura heterogênea com partículas visíveis a olho nu'],
        ['Coloide', 'mistura com partículas de 1 nm a 1000 nm, que não sedimentam, como o leite', 'mistura homogênea com íons dissolvidos'],
        ['Suspensão', 'mistura heterogênea com partículas grandes que sedimentam, como areia na água', 'mistura homogênea de aspecto transparente'],
        ['Fase dispersa e dispersante', 'a fase dispersa é a partícula e o dispersante é o meio', 'a fase dispersa é o meio e o dispersante é a partícula'],
      ],
    },
    {
      id: 'qui-gases-dispersoes-coloides-propriedades',
      name: 'Propriedades dos coloides',
      description: 'Reconhecer efeito Tyndall, movimento browniano, diálise e coagulação.',
      order: 205,
      prerequisites: ['qui-gases-dispersoes-classificacao-dispersoes'],
      concepts: [
        ['Efeito Tyndall', 'dispersão da luz pelas partículas coloidais, tornando o feixe visível', 'absorção total da luz, sem espalhamento'],
        ['Movimento browniano', 'movimento aleatório das partículas coloidais por colisões com o meio', 'sedimentação ordenada das partículas por gravidade'],
        ['Diálise', 'separação de íons de coloides por membrana semipermeável', 'separação de coloides por evaporação total'],
        ['Coagulação', 'aglutinação das partículas coloidais por calor ou eletrólitos, separando as fases', 'dissolução completa do coloide em íons'],
      ],
    },
    {
      id: 'qui-gases-dispersoes-tipos-coloides',
      name: 'Tipos de coloides',
      description: 'Classificar aerossóis, emulsões, espumas e sóis pela fase dispersa e dispersante.',
      order: 206,
      prerequisites: ['qui-gases-dispersoes-coloides-propriedades'],
      concepts: [
        ['Aerossol', 'dispersão de líquido ou sólido em gás, como neblina e fumaça', 'dispersão de gás em líquido'],
        ['Emulsão', 'dispersão de líquido em líquido imiscível, como leite e maionese', 'dispersão de gás em sólido'],
        ['Espuma', 'dispersão de gás em líquido ou sólido, como chantilly e isopor', 'dispersão de sólido em líquido'],
        ['Sol coloidal', 'dispersão de sólido em líquido, como tinta e gelatina', 'dispersão de líquido em gás'],
      ],
    },
    {
      id: 'qui-gases-dispersoes-solubilidade-gases',
      name: 'Solubilidade de gases',
      description: 'Aplicar a lei de Henry e explicar refrigerantes e água quente.',
      order: 207,
      prerequisites: ['qui-gases-dispersoes-tipos-coloides'],
      concepts: [
        ['Lei de Henry', 'a solubilidade de um gás é proporcional à sua pressão parcial', 'a solubilidade de um gás não depende da pressão'],
        ['Solubilidade e temperatura', 'gases são menos solúveis em água quente', 'gases são mais solúveis em água quente'],
        ['Exemplo do refrigerante', 'o CO2 permanece dissolvido sob pressão e escapa ao abrir a garrafa', 'o CO2 se dissolve mais ao abrir a garrafa'],
      ],
      apps: ({ randint }) => {
        const k = randint(1, 4);
        const p = randint(1, 3);
        return [{
          type: 'numeric',
          statement: `A constante de Henry de um gás é ${k} g/(L·atm). Qual é a solubilidade em g/L sob pressão parcial de ${p} atm (responda apenas com o número)?`,
          value: k * p,
          explanation: `Lei de Henry: S = kH × P = ${k} × ${p} = ${k * p} g/L.`,
        }];
      },
    },
    {
      id: 'qui-gases-dispersoes-transformacoes',
      name: 'Transformações gasosas',
      description: 'Identificar transformações isotérmica, isobárica e isocórica em tabelas e gráficos.',
      order: 208,
      prerequisites: ['qui-gases-dispersoes-solubilidade-gases'],
      concepts: [
        ['Transformação isotérmica', 'temperatura constante; pressão e volume variam na proporção inversa', 'pressão constante; volume e temperatura variam juntos'],
        ['Transformação isobárica', 'pressão constante; volume e temperatura variam na proporção direta', 'volume constante; pressão e temperatura não variam'],
        ['Transformação isocórica (isométrica)', 'volume constante; pressão e temperatura variam na proporção direta', 'temperatura constante; pressão e volume variam inversamente'],
        ['Gráfico V × T (isobárica)', 'reta crescente que, prolongada, cruza a origem em 0 K', 'hipérbole decrescente com a temperatura'],
      ],
    },
    {
      id: 'qui-gases-dispersoes-aplicacoes',
      name: 'Aplicações dos gases',
      description: 'Relacionar gases a mergulho, pneus, respiração e outras situações do cotidiano.',
      order: 209,
      prerequisites: ['qui-gases-dispersoes-transformacoes'],
      concepts: [
        ['Mergulho e pressão', 'a pressão aumenta com a profundidade, exigindo descompressão cuidadosa', 'a pressão diminui com a profundidade, como na superfície'],
        ['Pneus e temperatura', 'a pressão aumenta com a temperatura a volume quase constante', 'a pressão não muda com a temperatura do pneu'],
        ['Respiração e gases', 'a troca gasosa depende de diferenças de pressão parcial de O2 e CO2', 'a troca gasosa depende só da massa total do ar'],
      ],
    },
  ],
};
