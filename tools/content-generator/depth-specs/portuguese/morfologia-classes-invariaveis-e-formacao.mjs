const spec = {
  discipline: 'portuguese',
  subject: 'morfologia-classes-invariaveis-e-formacao',
  orderIndex: 11,
  title: 'Morfologia — classes invariáveis e formação de palavras',
  description: 'Trilha completa das classes invariáveis e dos processos de formação de palavras, do básico ao intermediário.',
  context: 'Este tema estuda advérbios, preposições, conjunções e interjeições, além dos processos que criam palavras novas no português.',
  resources: [
    { title: 'Wikipédia — Advérbio', url: 'https://pt.wikipedia.org/wiki/Adv%C3%A9rbio', kind: 'article' },
    { title: 'Wikipédia — Preposição', url: 'https://pt.wikipedia.org/wiki/Preposi%C3%A7%C3%A3o', kind: 'article' },
  ],
  skills: [
    {
      id: 'por-morf-adv',
      name: 'Advérbio',
      description: 'Reconhecer advérbios e locuções adverbiais por seus valores de circunstância.',
      order: 101,
      prerequisites: [],
      concepts: [
        ['Advérbio', 'palavra invariável que modifica verbo, adjetivo ou outro advérbio indicando circunstância', 'palavra variável que concorda em gênero e número com o substantivo'],
        ['Locução adverbial', 'conjunto de palavras com valor de advérbio, como às pressas e de manhã', 'expressão formada por artigo e substantivo que nomeia um ser'],
        ['Advérbio interrogativo', 'advérbio usado em perguntas, como onde e quando', 'advérbio que expressa certeza absoluta sem relação com pergunta'],
      ],
    },
    {
      id: 'por-morf-preposicao',
      name: 'Preposição',
      description: 'Identificar preposições essenciais, acidentais e locuções prepositivas.',
      order: 102,
      prerequisites: ['por-morf-adv'],
      concepts: [
        ['Preposição', 'palavra invariável que liga termos subordinando um ao outro', 'palavra que nomeia o ser sobre o qual se fala'],
        ['Preposição essencial', 'preposição que só funciona como tal, como a, de, em, para e por', 'palavra que sempre pertence à classe dos verbos'],
        ['Locução prepositiva', 'conjunto de palavras com valor de preposição, como por causa de', 'encontro de dois advérbios que indicam tempo'],
      ],
    },
    {
      id: 'por-morf-conjuncao',
      name: 'Conjunção',
      description: 'Diferenciar conjunções coordenativas e subordinativas e suas locuções.',
      order: 103,
      prerequisites: ['por-morf-preposicao'],
      concepts: [
        ['Conjunção coordenativa', 'conjunção que liga orações ou termos independentes, como e, mas e ou', 'conjunção que introduz uma oração dependente de outra'],
        ['Conjunção subordinativa', 'conjunção que introduz oração dependente, como porque, se e embora', 'conjunção que apenas enumera termos de uma lista'],
        ['Locução conjuntiva', 'conjunto de palavras com valor de conjunção, como no entanto e uma vez que', 'expressão formada por verbo e pronome que substitui o sujeito'],
      ],
    },
    {
      id: 'por-morf-interjeicao',
      name: 'Interjeição',
      description: 'Interpretar interjeições, locuções interjetivas e onomatopeias.',
      order: 104,
      prerequisites: ['por-morf-conjuncao'],
      concepts: [
        ['Interjeição', 'palavra invariável que expressa emoção, reação ou chamamento, como ai e olá', 'palavra variável que descreve uma ação do sujeito'],
        ['Locução interjetiva', 'conjunto de palavras com valor de interjeição, como que pena', 'grupo de verbos que expressa uma ação completa'],
        ['Onomatopeia', 'palavra que imita um som natural ou ruído, como tique-taque', 'figura que atribui sentimentos humanos a objetos'],
      ],
    },
    {
      id: 'por-morf-radical-afixos',
      name: 'Radical, prefixo e sufixo',
      description: 'Separar os elementos mórficos que compõem palavras derivadas.',
      order: 105,
      prerequisites: ['por-morf-interjeicao'],
      concepts: [
        ['Base lexical (radical)', 'elemento que concentra o sentido básico da palavra', 'elemento que só indica plural'],
        ['Prefixo', 'afixo colocado antes do radical, como em desfazer', 'afixo colocado depois do radical, como em felizmente'],
        ['Sufixo', 'afixo colocado depois do radical, como em pedreiro', 'afixo que se coloca antes do radical para negar o sentido'],
      ],
    },
    {
      id: 'por-morf-derivacao-prefixal-sufixal',
      name: 'Derivação prefixal e sufixal',
      description: 'Reconhecer a criação de palavras por acréscimo de prefixos ou sufixos.',
      order: 201,
      prerequisites: ['por-morf-radical-afixos'],
      concepts: [
        ['Derivação prefixal', 'formação de palavra pela adição de prefixo ao radical, como em infeliz', 'formação de palavra pela retirada de sufixo do radical'],
        ['Derivação sufixal', 'formação de palavra pela adição de sufixo ao radical, como em felizmente', 'formação de palavra pela mudança de classe sem alteração formal'],
        ['Alternância de sentido', 'mudança de significado provocada pelo afixo acrescentado, como em fazer e desfazer', 'conservação exata do significado original em qualquer derivação'],
      ],
    },
    {
      id: 'por-morf-derivacao-regressiva',
      name: 'Derivação regressiva',
      description: 'Identificar palavras formadas por redução do radical de outras.',
      order: 202,
      prerequisites: ['por-morf-derivacao-prefixal-sufixal'],
      concepts: [
        ['Derivação regressiva', 'formação de palavra por redução, como pesca a partir de pescar', 'formação de palavra por acréscimo de dois afixos simultâneos'],
        ['Derivado regressivo', 'palavra que resulta da supressão de elemento de outra, geralmente um verbo', 'palavra que resulta da união de dois radicais distintos'],
        ['Nominalização', 'processo de transformar verbo em nome, como em chorar e choro', 'processo de transformar nome em advérbio pelo acréscimo de -mente'],
      ],
    },
    {
      id: 'por-morf-parassintese',
      name: 'Parassíntese',
      description: 'Distinguir derivação simultânea de prefixo e sufixo da soma simples deles.',
      order: 203,
      prerequisites: ['por-morf-derivacao-regressiva'],
      concepts: [
        ['Parassíntese', 'derivação em que prefixo e sufixo são acrescentados simultaneamente, como em entardecer', 'derivação que usa apenas um afixo por vez'],
        ['Derivação prefixal e sufixal', 'derivação em que cada afixo pode ser retirado deixando ainda uma palavra existente', 'derivação que suprime o radical inteiro da palavra'],
        ['Teste da parassíntese', 'verificação que retira um afixo de cada vez para ver se o resultado existe', 'verificação que troca o radical por um sinônimo para medir o sentido'],
      ],
    },
    {
      id: 'por-morf-composicao',
      name: 'Composição por justaposição e aglutinação',
      description: 'Diferenciar os dois modos de composição de palavras.',
      order: 204,
      prerequisites: ['por-morf-parassintese'],
      concepts: [
        ['Composição por justaposição', 'os elementos se unem sem perda de som, como em guarda-roupa', 'os elementos se fundem com perda de som, como em pernalta'],
        ['Composição por aglutinação', 'os elementos se fundem com alteração fonética, como em planalto de plano alto', 'os elementos permanecem separados por hífen sem qualquer alteração'],
        ['Palavra composta', 'palavra formada por mais de um radical', 'palavra formada por um único radical mais desinência'],
      ],
    },
    {
      id: 'por-morf-hibridismo',
      name: 'Hibridismo, onomatopeia e sigla',
      description: 'Reconhecer formações especiais como hibridismos, onomatopeias e siglas.',
      order: 205,
      prerequisites: ['por-morf-composicao'],
      concepts: [
        ['Hibridismo', 'formação com elementos de línguas diferentes, como automóvel (grego + latim)', 'formação exclusiva com dois elementos da mesma língua antiga'],
        ['Onomatopeia', 'palavra criada pela imitação de um som, como miado', 'palavra formada pela abreviação de uma expressão longa'],
        ['Sigla', 'palavra formada pelas iniciais de uma expressão, como ENEM', 'palavra formada pela fusão de dois radicais com perda fonética'],
      ],
    },
    {
      id: 'por-morf-afixos-valores',
      name: 'Valores dos afixos',
      description: 'Interpretar o valor de sufixos nominais, verbais e prefixos de negação.',
      order: 206,
      prerequisites: ['por-morf-hibridismo'],
      concepts: [
        ['Sufixo nominal', 'sufixo que forma substantivos ou adjetivos, como -eiro em pedreiro', 'sufixo que indica apenas a pessoa do discurso no verbo'],
        ['Sufixo verbal', 'sufixo que forma verbos, como -izar em modernizar', 'sufixo que transforma verbo em artigo'],
        ['Prefixo de negação', 'prefixo que inverte o sentido da base, como in- em infeliz', 'prefixo que indica pluralidade de seres'],
      ],
    },
    {
      id: 'por-morf-familia-palavras',
      name: 'Família de palavras',
      description: 'Agrupar palavras cognatas em torno de uma palavra primitiva.',
      order: 207,
      prerequisites: ['por-morf-afixos-valores'],
      concepts: [
        ['Família de palavras', 'conjunto de palavras que compartilham o mesmo radical, como pedra, pedreiro e pedrada', 'conjunto de palavras que possuem significados idênticos, mas radicais diferentes'],
        ['Cognato', 'palavra que tem a mesma origem etimológica de outra', 'palavra que se escreve exatamente igual a outra, mas tem sentido oposto'],
        ['Palavra primitiva', 'palavra que não deriva de outra dentro da língua, como flor', 'palavra que sempre apresenta prefixo e sufixo simultâneos'],
      ],
    },
    {
      id: 'por-morf-abreviacao-sigla',
      name: 'Abreviação e siglas',
      description: 'Diferenciar redução, sigla e acrônimo na formação de palavras.',
      order: 208,
      prerequisites: ['por-morf-familia-palavras'],
      concepts: [
        ['Abreviação', 'redução da palavra, como moto a partir de motocicleta', 'ampliação da palavra pelo acréscimo de um prefixo'],
        ['Sigla', 'conjunto de iniciais pronunciado letra por letra, como ONU', 'palavra formada pela repetição de um som natural'],
        ['Acrônimo', 'sigla que passa a ser lida como palavra comum, como UNESCO', 'sigla que nunca pode ser escrita em maiúsculas'],
      ],
    },
    {
      id: 'por-morf-neologismo',
      name: 'Neologismo',
      description: 'Reconhecer neologismos, empréstimos linguísticos e gírias.',
      order: 209,
      prerequisites: ['por-morf-abreviacao-sigla'],
      concepts: [
        ['Neologismo', 'palavra ou sentido novo criado em determinado momento da língua', 'palavra antiga que já saiu de uso e só aparece em textos históricos'],
        ['Empréstimo linguístico', 'adoção de palavra estrangeira, como deletar do inglês', 'criação de uma palavra a partir de um radical latino já existente'],
        ['Gíria', 'vocabulário informal próprio de um grupo, marcado por contexto social', 'registro formal obrigatório em documentos oficiais'],
      ],
    },
  ],
};

const APPS = {
  'por-morf-adv': [
    {
      type: 'mc',
      statement: 'Em "Ele correu muito rapidamente", como se classificam "muito" e "rapidamente"?',
      correct: '"muito" modifica "rapidamente", e "rapidamente" modifica "correu": ambos são advérbios',
      wrong: ['"muito" é adjetivo e "rapidamente" é substantivo', '"muito" é pronome e "rapidamente" é adjetivo', '"muito" é advérbio e "rapidamente" é conjunção'],
      explanation: 'O advérbio é invariável e modifica verbo, adjetivo ou outro advérbio; aqui muito intensifica rapidamente, que por sua vez modifica o verbo correr.',
    },
    {
      type: 'tf',
      statement: 'Em "Ele saiu às pressas", a expressão destacada é uma locução adverbial de modo.',
      answer: true,
      explanation: 'Locuções adverbiais são conjuntos de palavras com valor de advérbio; "às pressas" equivale a "apressadamente".',
    },
  ],
  'por-morf-preposicao': [
    {
      type: 'mc',
      statement: 'Em "Ele agiu por causa do atraso", a expressão "por causa de" é:',
      correct: 'locução prepositiva, com valor de preposição',
      wrong: ['conjunção coordenativa aditiva', 'advérbio de tempo', 'pronome indefinido'],
      explanation: 'A locução prepositiva é um conjunto de palavras que liga termos como uma preposição; "por causa de" expressa causa.',
    },
    {
      type: 'tf',
      statement: 'Em "Veio de Lisboa", o "de" é uma preposição essencial.',
      answer: true,
      explanation: 'Preposições essenciais são as que só funcionam como preposição, como de, em, para e por; as acidentais são palavras de outra classe usadas como preposição.',
    },
  ],
  'por-morf-conjuncao': [
    {
      type: 'mc',
      statement: 'Em "Estudou muito, mas não passou", o "mas" é conjunção:',
      correct: 'coordenativa adversativa',
      wrong: ['subordinativa causal', 'coordenativa aditiva', 'subordinativa condicional'],
      explanation: 'O "mas" liga orações independentes contrapondo ideias, o que define a coordenativa adversativa.',
    },
    {
      type: 'tf',
      statement: 'Em "Se chover, não iremos", o "se" é conjunção subordinativa condicional.',
      answer: true,
      explanation: 'A conjunção subordinativa introduz uma oração dependente; neste caso, "se chover" expressa a condição para não ir.',
    },
  ],
  'por-morf-interjeicao': [
    {
      type: 'mc',
      statement: 'Em "Ufa! Terminei o trabalho", a palavra "Ufa!" expressa:',
      correct: 'alívio, como interjeição',
      wrong: ['dúvida, como advérbio interrogativo', 'ordem, como verbo no imperativo', 'negação, como conjunção adversativa'],
      explanation: 'A interjeição é invariável e expressa emoções ou reações, como alívio em "Ufa!".',
    },
    {
      type: 'tf',
      statement: '"Tique-taque" e "miau" são onomatopeias, palavras que imitam sons.',
      answer: true,
      explanation: 'Onomatopeias reproduzem sons naturais ou ruídos e podem funcionar como interjeições ou substantivos.',
    },
  ],
  'por-morf-radical-afixos': [
    {
      type: 'mc',
      statement: 'Na palavra "deslealdade", qual é o radical que concentra o sentido básico?',
      correct: 'leal',
      wrong: ['des-', '-dade', 'desdade'],
      explanation: 'O radical leal carrega o sentido básico; des- é prefixo e -dade é sufixo.',
    },
    {
      type: 'tf',
      statement: 'Em "felizmente", o -mente é um sufixo, pois vem depois do radical.',
      answer: true,
      explanation: 'Sufixo é o afixo colocado após o radical; em felizmente, -mente forma um advérbio a partir do adjetivo.',
    },
  ],
  'por-morf-derivacao-prefixal-sufixal': [
    {
      type: 'mc',
      statement: 'A palavra "infelizmente" resulta de:',
      correct: 'derivação prefixal e sufixal, com in- e -mente',
      wrong: ['parassíntese, pois os afixos são simultâneos e nenhum pode sair', 'derivação regressiva, por redução do radical', 'composição por aglutinação'],
      explanation: 'Existem "infeliz" e "felizmente", logo cada afixo pode ser retirado deixando uma palavra existente: é derivação prefixal e sufixal, não parassíntese.',
    },
    {
      type: 'tf',
      statement: 'Em "desfazer", o prefixo des- altera o sentido do radical, indicando negação ou inversão.',
      answer: true,
      explanation: 'Prefixos como des- mudam o sentido da base, como em fazer e desfazer.',
    },
  ],
  'por-morf-derivacao-regressiva': [
    {
      type: 'mc',
      statement: 'Qual par ilustra derivação regressiva?',
      correct: '"pesca" a partir de "pescar"',
      wrong: ['"pedreiro" a partir de "pedra"', '"infeliz" a partir de "feliz"', '"guarda-roupa" a partir de "guardar roupa"'],
      explanation: 'A derivação regressiva reduz a palavra: de pescar surge pesca; os demais exemplos são derivação sufixal, prefixal e composição.',
    },
    {
      type: 'tf',
      statement: 'O substantivo "choro", formado a partir do verbo "chorar", é um derivado regressivo.',
      answer: true,
      explanation: 'O derivado regressivo resulta da supressão de elemento da palavra de origem, geralmente um verbo, como chorar → choro.',
    },
  ],
  'por-morf-parassintese': [
    {
      type: 'mc',
      statement: 'Qual palavra exemplifica parassíntese?',
      correct: 'entardecer',
      wrong: ['infelizmente', 'desleal', 'pedreiro'],
      explanation: 'Em entardecer não existem "tardecer" nem "entarde": os afixos entram simultaneamente, o que caracteriza a parassíntese.',
    },
    {
      type: 'tf',
      statement: 'No teste da parassíntese, retira-se um afixo de cada vez: se nenhum dos resultados existir como palavra, trata-se de parassíntese.',
      answer: true,
      explanation: 'Se ao retirar o prefixo ou o sufixo o resultado não existir, os afixos são simultâneos, e não apenas somados.',
    },
  ],
  'por-morf-composicao': [
    {
      type: 'mc',
      statement: 'Qual par de palavras exemplifica, respectivamente, justaposição e aglutinação?',
      correct: '"guarda-roupa" e "planalto"',
      wrong: ['"planalto" e "guarda-roupa"', '"pedreiro" e "infeliz"', '"entardecer" e "desfazer"'],
      explanation: 'Na justaposição os elementos mantêm sua integridade sonora (guarda-roupa); na aglutinação há fusão com alteração fonética (plano alto → planalto).',
    },
    {
      type: 'tf',
      statement: 'Em "pernalta" (de "perna alta"), os elementos se fundem com alteração fonética, o que caracteriza a aglutinação.',
      answer: true,
      explanation: 'A perda de som na fronteira dos elementos é marca da aglutinação; na justaposição eles se conservam.',
    },
  ],
  'por-morf-hibridismo': [
    {
      type: 'mc',
      statement: 'A palavra "automóvel" é um hibridismo porque:',
      correct: 'une o elemento grego auto- ao latino móvel',
      wrong: ['repete o mesmo radical duas vezes', 'é formada apenas por elementos gregos', 'resulta de uma sigla'],
      explanation: 'Hibridismo combina elementos de línguas diferentes; em automóvel, auto- vem do grego e móvel, do latim.',
    },
    {
      type: 'tf',
      statement: 'A sigla "ENEM" é formada pelas iniciais de uma expressão longa.',
      answer: true,
      explanation: 'Siglas condensam as iniciais dos termos de uma expressão, como Exame Nacional do Ensino Médio.',
    },
  ],
  'por-morf-afixos-valores': [
    {
      type: 'mc',
      statement: 'Na palavra "modernizar", o sufixo -izar:',
      correct: 'forma um verbo a partir do adjetivo moderno',
      wrong: ['forma um substantivo a partir de um verbo', 'indica negação do radical', 'marca apenas o plural'],
      explanation: 'Sufixos verbais como -izar criam verbos: moderno (adjetivo) → modernizar (verbo).',
    },
    {
      type: 'tf',
      statement: 'Em "infeliz", o prefixo in- inverte o sentido da base "feliz".',
      answer: true,
      explanation: 'O prefixo de negação in- (com variantes im-, i-) opõe o sentido da base, como feliz e infeliz.',
    },
  ],
  'por-morf-familia-palavras': [
    {
      type: 'mc',
      statement: 'Qual conjunto forma uma família de palavras?',
      correct: '"pedra, pedreiro, pedrada"',
      wrong: ['"pedra, rocha, laje"', '"feliz, alegre, contente"', '"livro, obra, texto"'],
      explanation: 'A família reúne palavras do mesmo radical (pedr-); os outros conjuntos são sinônimos ou termos próximos, sem radical comum.',
    },
    {
      type: 'tf',
      statement: 'Palavras cognatas compartilham a mesma origem etimológica, ainda que tenham significados diferentes.',
      answer: true,
      explanation: 'Cognatas derivam de uma base histórica comum, como pedra e pedreiro, mesmo que o sentido se especialize.',
    },
  ],
  'por-morf-abreviacao-sigla': [
    {
      type: 'mc',
      statement: 'A palavra "moto", usada em lugar de "motocicleta", exemplifica:',
      correct: 'abreviação',
      wrong: ['sigla', 'acrônimo', 'parassíntese'],
      explanation: 'A abreviação é a redução da palavra (motocicleta → moto); a sigla usa iniciais de uma expressão.',
    },
    {
      type: 'tf',
      statement: '"UNESCO" é um acrônimo, pois é lido como palavra comum, e não letra por letra.',
      answer: true,
      explanation: 'O acrônimo é a sigla que passa a ser pronunciada como palavra, como UNESCO e ENEM.',
    },
  ],
  'por-morf-neologismo': [
    {
      type: 'mc',
      statement: 'A palavra "deletar", incorporada do inglês, é um exemplo de:',
      correct: 'empréstimo linguístico',
      wrong: ['sigla', 'onomatopeia', 'derivação regressiva'],
      explanation: 'Empréstimos adotam palavras estrangeiras; deletar veio do inglês delete e se integrou ao português.',
    },
    {
      type: 'tf',
      statement: 'Expressões informais próprias de grupos sociais, como "foi mal", ilustram gírias, marcadas por contexto social.',
      answer: true,
      explanation: 'A gíria é vocabulário informal de um grupo, distinto do registro formal exigido em documentos oficiais.',
    },
  ],
};

for (const skill of spec.skills) {
  const apps = APPS[skill.id];
  if (!apps) throw new Error(`apps ausentes para ${skill.id}`);
  skill.apps = apps;
}

export default spec;
