// Spec do tema Reações químicas e balanceamento.
export default {
  discipline: 'chemistry',
  subject: 'reacoes-balanceamento',
  orderIndex: 15,
  title: 'Reações químicas e balanceamento',
  description: 'Evidências de reações, escrita de equações, conservação da massa, tipos de reação, balanceamento por tentativa e por oxirredução, leis ponderais, equações iônicas e previsão de produtos.',
  context: 'Este tema ensina a reconhecer, representar e balancear reações químicas corretamente.',
  resources: [
    { title: 'Wikipédia — Reação química', url: 'https://pt.wikipedia.org/wiki/Rea%C3%A7%C3%A3o_qu%C3%ADmica', kind: 'article' },
    { title: 'Wikipédia — Estequiometria', url: 'https://pt.wikipedia.org/wiki/Estequiometria', kind: 'article' },
  ],
  skills: [
    {
      id: 'qui-reacoes-balanceamento-evidencias',
      name: 'Evidências de reações químicas',
      description: 'Reconhecer sinais observáveis de transformação: gás, precipitado, cor, calor e luz.',
      order: 101,
      prerequisites: [],
      concepts: [
        ['Formação de gás', 'aparecimento de bolhas ou liberação de gás indica reação, como zinco com HCl', 'bolhas sempre indicam ebulição da mistura, nunca reação'],
        ['Formação de precipitado', 'surgimento de sólido insolúvel indica reação, como AgNO3 com NaCl', 'precipitado é sempre um gás colorido'],
        ['Mudança de cor e de temperatura', 'alterações observáveis indicam transformação, como a liberação de calor na combustão', 'reação química sempre ocorre sem qualquer sinal visível'],
        ['Formação de luz', 'emissão de luz indica reação em combustões e oxidações vigorosas', 'luz indica apenas reflexo da luz ambiente'],
      ],
    },
    {
      id: 'qui-reacoes-balanceamento-equacoes',
      name: 'Escrevendo equações químicas',
      description: 'Montar equações com reagentes, produtos, seta, estados físicos e catalisador.',
      order: 102,
      prerequisites: ['qui-reacoes-balanceamento-evidencias'],
      concepts: [
        ['Equação química', 'representação com reagentes à esquerda, produtos à direita e seta entre eles', 'representação em que reagentes e produtos ficam do mesmo lado da seta'],
        ['Símbolos (s), (l), (g) e (aq)', 'indicam o estado físico: sólido, líquido, gás e dissolvido em água', 'indicam a quantidade de cada substância'],
        ['Reagentes e produtos', 'reagentes são as substâncias consumidas e produtos as formadas', 'produtos são consumidos para formar reagentes'],
        ['Catalisador na equação', 'indicado sobre a seta e não é consumido na reação', 'indicado entre os produtos e consumido durante a reação'],
      ],
    },
    {
      id: 'qui-reacoes-balanceamento-conservacao-massa',
      name: 'Conservação da massa',
      description: 'Aplicar a lei de Lavoisier e justificar a massa em sistemas abertos.',
      order: 103,
      prerequisites: ['qui-reacoes-balanceamento-equacoes'],
      concepts: [
        ['Lei de Lavoisier', 'a massa se conserva: a massa dos reagentes é igual à dos produtos', 'a massa diminui porque parte da matéria vira energia visível'],
        ['Balanceamento e átomos', 'cada elemento deve ter o mesmo número de átomos nos dois lados', 'basta igualar o número total de moléculas nos dois lados'],
        ['Massa em sistema aberto', 'a massa aparente diminui quando um gás escapa, como em efervescência', 'a massa se perde porque a lei de Lavoisier não vale em recipientes abertos'],
      ],
    },
    {
      id: 'qui-reacoes-balanceamento-tipos',
      name: 'Tipos de reações',
      description: 'Classificar reações em síntese, decomposição, simples troca e dupla troca.',
      order: 104,
      prerequisites: ['qui-reacoes-balanceamento-conservacao-massa'],
      concepts: [
        ['Síntese (composição)', 'duas ou mais substâncias formam uma única, como A + B -> AB', 'uma substância se divide em duas ou mais'],
        ['Decomposição (análise)', 'uma substância se divide em duas ou mais, como AB -> A + B', 'duas substâncias se unem formando uma'],
        ['Simples troca (deslocamento)', 'um elemento desloca outro em um composto, como A + BC -> AC + B', 'dois compostos trocam íons entre si'],
        ['Dupla troca', 'dois compostos trocam partes entre si, como AB + CD -> AD + CB', 'um elemento desloca outro dentro do mesmo composto'],
      ],
    },
    {
      id: 'qui-reacoes-balanceamento-tentativa',
      name: 'Balanceamento por tentativa',
      description: 'Ajustar coeficientes pelo método da tentativa e conferir o resultado.',
      order: 105,
      prerequisites: ['qui-reacoes-balanceamento-tipos'],
      concepts: [
        ['Método por tentativa', 'ajustam-se coeficientes até igualar os átomos, começando pelos compostos mais complexos', 'ajustam-se os subscritos das fórmulas até igualar os átomos'],
        ['Coeficiente e subscrito', 'só os coeficientes podem mudar; os subscritos das fórmulas são fixos', 'os subscritos podem ser alterados livremente para balancear'],
        ['Ordem prática', 'deixar hidrogênio e oxigênio por último costuma facilitar', 'começar sempre pelo oxigênio e ignorar os metais'],
        ['Menor conjunto inteiro', 'usa-se a menor proporção inteira de coeficientes, sem frações', 'pode-se usar coeficientes fracionários na equação final'],
      ],
    },
    {
      id: 'qui-reacoes-balanceamento-coeficientes',
      name: 'Coeficientes estequiométricos',
      description: 'Interpretar coeficientes como proporções em moléculas, mols e volumes gasosos.',
      order: 106,
      prerequisites: ['qui-reacoes-balanceamento-tentativa'],
      concepts: [
        ['Coeficiente estequiométrico', 'número escrito antes da fórmula que indica quantas entidades participam', 'número pequeno após o símbolo que indica os átomos do elemento'],
        ['Equação balanceada', 'todos os elementos têm igual número de átomos nos dois lados', 'equação em que todos os coeficientes valem 1'],
        ['Escala de uma equação', 'multiplicar todos os coeficientes por um mesmo fator mantém a proporção', 'multiplicar só um coeficiente mantém a proporção'],
        ['Interpretação em mols', 'coeficientes indicam proporção em mols, equivalente à proporção em moléculas', 'coeficientes indicam massas em gramas diretamente'],
      ],
      apps: ({ pick }) => {
        const combos = [[1, 4], [2, 4], [3, 8], [4, 8]];
        const [x, y] = pick(combos);
        const o2 = x + y / 4;
        const h2o = y / 2;
        const soma = 1 + o2 + x + h2o;
        return [{
          type: 'numeric',
          statement: `Considere a combustão completa C${x}H${y} + O2 -> CO2 + H2O. Com os menores coeficientes inteiros, qual é a soma de todos os coeficientes (responda apenas com o número)?`,
          value: soma,
          explanation: `Equação balanceada: C${x}H${y} + ${o2} O2 -> ${x} CO2 + ${h2o} H2O. Soma = 1 + ${o2} + ${x} + ${h2o} = ${soma}.`,
        }];
      },
    },
    {
      id: 'qui-reacoes-balanceamento-oxirreducao',
      name: 'Balanceamento por oxirredução',
      description: 'Determinar números de oxidação e balancear igualando a variação total de elétrons.',
      order: 201,
      prerequisites: ['qui-reacoes-balanceamento-coeficientes'],
      concepts: [
        ['Número de oxidação (NOx)', 'carga elétrica teórica do elemento em uma espécie química', 'número de ligações covalentes do elemento'],
        ['Oxidação', 'perda de elétrons, com aumento do número de oxidação', 'ganho de elétrons, com redução do número de oxidação'],
        ['Redução', 'ganho de elétrons, com diminuição do número de oxidação', 'perda de elétrons, com aumento do número de oxidação'],
        ['Agente oxidante', 'espécie que se reduz e provoca a oxidação de outra', 'espécie que se oxida e provoca a redução de outra'],
      ],
      apps: ({ pick }) => {
        const casos = [
          ['H2SO4', 'S', 2, 4],
          ['HNO3', 'N', 1, 3],
          ['H3PO4', 'P', 3, 4],
          ['H2CO3', 'C', 2, 3],
          ['HClO4', 'Cl', 1, 4],
        ];
        const [formula, el, h, o] = pick(casos);
        const nox = 2 * o - h;
        return [{
          type: 'numeric',
          statement: `Qual é o número de oxidação do ${el} em ${formula}? (H = +1, O = -2; responda apenas com o número)`,
          value: nox,
          explanation: `A soma dos NOx é zero: ${h}(+1) + x + ${o}(-2) = 0, logo x = ${2 * o} - ${h} = ${nox}.`,
        }];
      },
    },
    {
      id: 'qui-reacoes-balanceamento-precipitacao',
      name: 'Reações de precipitação',
      description: 'Prever precipitados usando regras de solubilidade e escrever a equação correspondente.',
      order: 202,
      prerequisites: ['qui-reacoes-balanceamento-oxirreducao'],
      concepts: [
        ['Reação de precipitação', 'formação de sólido insolúvel ao misturar soluções, como AgCl', 'formação de gás ao misturar soluções'],
        ['Solubilidade de nitratos', 'todos os nitratos são solúveis em água', 'nitratos de prata e de chumbo são insolúveis em água'],
        ['Cloretos insolúveis', 'AgCl e PbCl2 são exceções à solubilidade dos cloretos', 'todos os cloretos são insolúveis em água'],
        ['Equação molecular da precipitação', 'mostra as fórmulas completas: AgNO3 + NaCl -> AgCl + NaNO3', 'mostra apenas íons espectadores e omite o precipitado'],
      ],
    },
    {
      id: 'qui-reacoes-balanceamento-neutralizacao',
      name: 'Reações ácido-base',
      description: 'Prever sais e água na neutralização, incluindo sais ácidos e básicos.',
      order: 203,
      prerequisites: ['qui-reacoes-balanceamento-precipitacao'],
      concepts: [
        ['Reação ácido-base', 'ácido e base formam sal e água, como HCl + NaOH -> NaCl + H2O', 'ácido e base formam apenas gás carbônico'],
        ['Sal ácido', 'formado por neutralização parcial, como NaHSO4', 'sal formado por neutralização total de ácido monoprótico'],
        ['Sal básico', 'formado por neutralização parcial com excesso de base, como Ca(OH)Cl', 'sal que só contém cátions de metais alcalinos'],
        ['Neutralização exotérmica', 'libera calor porque a formação de água a partir de H+ e OH- é exotérmica', 'absorve calor porque a água se forma a partir de íons'],
      ],
    },
    {
      id: 'qui-reacoes-balanceamento-combustao',
      name: 'Reações de combustão',
      description: 'Diferenciar combustão completa e incompleta e escrever suas equações.',
      order: 204,
      prerequisites: ['qui-reacoes-balanceamento-neutralizacao'],
      concepts: [
        ['Combustão completa', 'forma CO2 e H2O com oxigênio suficiente', 'forma CO e fuligem mesmo com excesso de oxigênio'],
        ['Combustão incompleta', 'forma CO ou fuligem por falta de oxigênio', 'forma apenas CO2 e H2O, independentemente do oxigênio'],
        ['Combustível e comburente', 'combustível é o que queima, como o etanol; comburente é o O2', 'comburente é o combustível líquido e combustível é o oxigênio do ar'],
        ['Entalpia negativa da combustão', 'combustões são exotérmicas, com variação de entalpia negativa', 'combustões são endotérmicas e absorvem calor do ambiente'],
      ],
    },
    {
      id: 'qui-reacoes-balanceamento-leis-ponderais',
      name: 'Leis ponderais',
      description: 'Aplicar as leis de Lavoisier, Proust e Dalton e identificar reagente em excesso.',
      order: 205,
      prerequisites: ['qui-reacoes-balanceamento-combustao'],
      concepts: [
        ['Lei de Proust', 'proporções fixas e definidas de massas nas reações, independentemente da quantidade inicial', 'proporções variáveis conforme a quantidade inicial dos reagentes'],
        ['Lei de Dalton', 'quando elementos formam mais de um composto, as massas ficam em proporção de números inteiros pequenos', 'as massas combinadas são sempre iguais em qualquer composto'],
        ['Reagente em excesso', 'é a substância que sobra ao final, quando a outra é consumida', 'é a substância que se esgota primeiro, definindo o fim da reação'],
      ],
      apps: ({ randint }) => {
        const a = randint(2, 10);
        const b = a * randint(2, 5);
        const fator = randint(2, 4);
        return [{
          type: 'numeric',
          statement: `Em uma reação, ${a} g de A reagem completamente com ${b} g de B. Qual massa de B reage com ${a * fator} g de A (responda apenas com o número)?`,
          value: b * fator,
          explanation: `A proporção é ${b} / ${a} = ${b / a} g de B por g de A; assim, ${a * fator} × ${b / a} = ${b * fator} g de B.`,
        }];
      },
    },
    {
      id: 'qui-reacoes-balanceamento-reversibilidade',
      name: 'Reações reversíveis',
      description: 'Distinguir reações reversíveis e irreversíveis e o significado do equilíbrio químico.',
      order: 206,
      prerequisites: ['qui-reacoes-balanceamento-leis-ponderais'],
      concepts: [
        ['Reação irreversível', 'ocorre praticamente em um sentido, com consumo quase total dos reagentes', 'ocorre nos dois sentidos com a mesma velocidade sempre'],
        ['Reação reversível', 'ocorre nos dois sentidos simultaneamente até o equilíbrio', 'ocorre apenas no sentido dos produtos enquanto houver reagente'],
        ['Equilíbrio químico', 'estado em que as velocidades direta e inversa se igualam e as concentrações ficam constantes', 'estado em que as reações param completamente'],
        ['Seta dupla', 'indica reversibilidade da reação na equação', 'indica que a reação ocorre apenas no sentido dos produtos'],
      ],
    },
    {
      id: 'qui-reacoes-balanceamento-algebrico',
      name: 'Balanceamento algébrico',
      description: 'Resolver coeficientes com incógnitas e sistemas de conservação por elemento.',
      order: 207,
      prerequisites: ['qui-reacoes-balanceamento-reversibilidade'],
      concepts: [
        ['Balanceamento algébrico', 'atribuem-se incógnitas aos coeficientes e resolvem-se equações de conservação', 'usam-se incógnitas apenas nos subscritos das fórmulas'],
        ['Sistema de equações do balanceamento', 'cada elemento gera uma equação e escolhe-se um coeficiente como base', 'cada elemento gera duas incógnitas independentes sem relação entre si'],
        ['Relação com oxirredução', 'a variação total de NOx de oxidação é igual à de redução e determina os coeficientes', 'o NOx não tem relação com os coeficientes do balanceamento'],
      ],
    },
    {
      id: 'qui-reacoes-balanceamento-equacoes-ionicas',
      name: 'Equações iônicas',
      description: 'Escrever equações iônicas completas e simplificadas e identificar íons espectadores.',
      order: 208,
      prerequisites: ['qui-reacoes-balanceamento-algebrico'],
      concepts: [
        ['Equação iônica completa', 'todos os íons dissolvidos aparecem dissociados, incluindo os espectadores', 'apenas os íons que reagem aparecem na equação'],
        ['Íons espectadores', 'não participam da reação e são omitidos na equação iônica simplificada', 'são os íons que formam o precipitado'],
        ['Equação iônica simplificada', 'mostra apenas as espécies que realmente reagem', 'mostra todos os íons, inclusive os que não mudam'],
      ],
      apps: [
        {
          type: 'mc',
          statement: 'Qual é a equação iônica simplificada da precipitação entre AgNO3 e NaCl em solução?',
          correct: 'Ag+ + Cl- -> AgCl',
          wrong: ['Na+ + NO3- -> NaNO3', 'Ag+ + Na+ -> AgNa', 'AgNO3 + NaCl -> AgCl + NaNO3'],
          explanation: 'AgCl precipita; os íons Na+ e NO3- são espectadores e não aparecem na equação simplificada.',
        },
      ],
    },
    {
      id: 'qui-reacoes-balanceamento-previsao-produtos',
      name: 'Previsão de produtos',
      description: 'Prever produtos de dupla troca, deslocamento de metais e de hidrogênio.',
      order: 209,
      prerequisites: ['qui-reacoes-balanceamento-equacoes-ionicas'],
      concepts: [
        ['Dupla troca com precipitado', 'AB + CD -> AD + CB, com um produto insolúvel, como BaSO4', 'AB + CD -> AC + BD, com ambos os produtos solúveis obrigatoriamente'],
        ['Deslocamento de metal', 'metal mais reativo desloca o menos reativo de seu sal, como Zn em CuSO4', 'metal menos reativo desloca o mais reativo de seu sal'],
        ['Deslocamento de hidrogênio', 'metais como o zinco deslocam H2 de ácidos, como em Zn + HCl', 'metais nobres como o ouro deslocam H2 de ácidos comuns'],
      ],
    },
  ],
};
