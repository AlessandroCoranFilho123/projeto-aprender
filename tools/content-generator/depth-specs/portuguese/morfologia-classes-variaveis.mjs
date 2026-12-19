const spec = {
  discipline: 'portuguese',
  subject: 'morfologia-classes-variaveis',
  orderIndex: 10,
  title: 'Morfologia — classes variáveis',
  description: 'Trilha completa das classes de palavras variáveis do português, do básico ao intermediário.',
  context: 'Este tema estuda as classes de palavras que flexionam em gênero, número, pessoa, tempo ou grau, com foco em seus empregos reais.',
  resources: [
    { title: 'Wikipédia — Morfologia (linguística)', url: 'https://pt.wikipedia.org/wiki/Morfologia_(lingu%C3%ADstica)', kind: 'article' },
    { title: 'Wikipédia — Substantivo', url: 'https://pt.wikipedia.org/wiki/Substantivo', kind: 'article' },
  ],
  skills: [
    {
      id: 'por-morf-morfema',
      name: 'Morfema, radical e desinência',
      description: 'Decompor palavras em unidades mínimas com significado ou função gramatical.',
      order: 101,
      prerequisites: [],
      concepts: [
        ['Morfema', 'menor unidade da língua portadora de significado ou função gramatical', 'menor som capaz de distinguir significados, como em pata e bata'],
        ['Radical da palavra', 'morfema que carrega o significado básico da palavra e se mantém em sua família', 'elemento final da palavra que indica apenas o plural'],
        ['Desinência', 'morfema que indica flexões como tempo, modo, pessoa, número e gênero', 'parte invariável da palavra que nunca expressa gramática'],
      ],
    },
    {
      id: 'por-morf-substantivo',
      name: 'Substantivo',
      description: 'Reconhecer o substantivo e suas principais subclasses em textos.',
      order: 102,
      prerequisites: ['por-morf-morfema'],
      concepts: [
        ['Substantivo', 'classe que nomeia seres, coisas, lugares, sentimentos e noções', 'classe que apenas modifica o substantivo indicando qualidade'],
        ['Substantivo próprio', 'substantivo que individualiza um ser ou lugar, como Brasil e Maria', 'substantivo que nomeia toda uma espécie, como rio e cidade'],
        ['Substantivo abstrato', 'nomeia sentimentos, estados, ações ou qualidades que não têm existência física própria', 'nomeia exclusivamente objetos que podem ser tocados'],
      ],
    },
    {
      id: 'por-morf-adjetivo',
      name: 'Adjetivo',
      description: 'Identificar adjetivos, locuções adjetivas e adjetivos pátrios.',
      order: 103,
      prerequisites: ['por-morf-substantivo'],
      concepts: [
        ['Adjetivo', 'palavra que caracteriza o substantivo, indicando qualidade, estado ou origem', 'palavra que substitui o substantivo indicando a pessoa do discurso'],
        ['Locução adjetiva', 'conjunto de palavras, geralmente preposição mais substantivo, com valor de adjetivo', 'expressão formada por dois verbos que equivalem a um só'],
        ['Adjetivo pátrio', 'adjetivo que indica origem ou nacionalidade, como brasileiro e português', 'adjetivo que expressa apenas número e quantidade'],
      ],
    },
    {
      id: 'por-morf-artigo',
      name: 'Artigo',
      description: 'Distinguir artigo definido, indefinido e seus efeitos de sentido.',
      order: 104,
      prerequisites: ['por-morf-adjetivo'],
      concepts: [
        ['Artigo definido', 'palavra que determina o substantivo de modo preciso, como o, a, os, as', 'palavra que apresenta o substantivo de modo vago, como um, uma'],
        ['Artigo indefinido', 'palavra que apresenta o substantivo de forma não específica, como um, uma', 'palavra que expressa sempre a ideia de pluralidade'],
        ['Substantivador', 'uso pelo qual o artigo transforma outra classe de palavra em substantivo', 'uso pelo qual o artigo modifica o tempo do verbo'],
      ],
    },
    {
      id: 'por-morf-pronome',
      name: 'Pronome',
      description: 'Reconhecer pronomes pessoais, de tratamento e seu papel no discurso.',
      order: 105,
      prerequisites: ['por-morf-artigo'],
      concepts: [
        ['Pronome', 'palavra que substitui ou acompanha o substantivo situando-o no discurso', 'palavra que nomeia diretamente os seres do mundo'],
        ['Pronome pessoal', 'pronome que indica as pessoas do discurso, como eu, tu, ele, nós', 'pronome que indica posse sem referir a pessoa do discurso'],
        ['Pronome de tratamento', 'forma usada para dirigir-se ao interlocutor conforme formalidade, como você e senhor', 'pronome que retoma termos já citados em uma oração'],
      ],
    },
    {
      id: 'por-morf-numeral',
      name: 'Numeral',
      description: 'Classificar numerais em cardinais, ordinais, multiplicativos e fracionários.',
      order: 106,
      prerequisites: ['por-morf-pronome'],
      concepts: [
        ['Numeral cardinal', 'numeral que indica quantidade exata, como um, dois, três', 'numeral que indica ordem ou posição em uma sequência'],
        ['Numeral ordinal', 'numeral que indica posição numa ordem, como primeiro, segundo, terceiro', 'numeral que indica quantidade aproximada, como muitos e poucos'],
        ['Numeral multiplicativo', 'numeral que expressa múltiplos, como dobro, triplo e quádruplo', 'numeral que expressa frações, como meio, terço e décimo'],
      ],
    },
    {
      id: 'por-morf-pronomes-pessoais',
      name: 'Pronomes pessoais e reflexivos',
      description: 'Diferenciar pronomes retos, oblíquos e reflexivos no uso da frase.',
      order: 201,
      prerequisites: ['por-morf-numeral'],
      concepts: [
        ['Pronome reto', 'pronome pessoal que funciona como sujeito, como eu, tu, ele e nós', 'pronome pessoal que sempre funciona como complemento verbal'],
        ['Pronome oblíquo', 'pronome pessoal que funciona como complemento ou objeto, como me, te, o, lhe', 'pronome pessoal que sempre ocupa a posição de sujeito'],
        ['Pronome reflexivo', 'pronome que indica que a ação recai sobre o próprio sujeito, como se e me em penteei-me', 'pronome que aponta para uma pessoa diferente do sujeito da ação'],
      ],
    },
    {
      id: 'por-morf-possessivos-demonstrativos',
      name: 'Possessivos e demonstrativos',
      description: 'Interpretar pronomes possessivos e demonstrativos e sua função referencial.',
      order: 202,
      prerequisites: ['por-morf-pronomes-pessoais'],
      concepts: [
        ['Pronome possessivo', 'pronome que indica posse em relação às pessoas do discurso, como meu e teu', 'pronome que localiza o referente no tempo do ato da fala'],
        ['Pronome demonstrativo', 'pronome que situa o referente em relação às pessoas e ao espaço do discurso, como este e aquele', 'pronome que expressa quantidade indefinida de seres'],
        ['Função anafórica', 'retomada de um termo já mencionado no texto', 'antecipação de um termo que ainda será mencionado'],
      ],
    },
    {
      id: 'por-morf-pronomes-relativos',
      name: 'Pronomes relativos',
      description: 'Usar que, cujo e o qual na conexão entre antecedente e oração adjetiva.',
      order: 203,
      prerequisites: ['por-morf-possessivos-demonstrativos'],
      concepts: [
        ['Pronome relativo', 'pronome que retoma um antecedente e introduz uma oração subordinada adjetiva', 'pronome que introduz uma oração coordenada independente sem antecedente'],
        ['Cujo', 'pronome relativo possessivo que liga dois substantivos sem preposição posterior', 'pronome relativo que substitui o sujeito e nunca expressa posse'],
        ['O qual', 'forma do pronome relativo que varia em gênero e número e costuma vir após preposição', 'pronome pessoal oblíquo usado apenas como objeto direto'],
      ],
    },
    {
      id: 'por-morf-indefinidos-interrogativos',
      name: 'Indefinidos e interrogativos',
      description: 'Identificar pronomes indefinidos, interrogativos e locuções pronominais.',
      order: 204,
      prerequisites: ['por-morf-pronomes-relativos'],
      concepts: [
        ['Pronome indefinido', 'pronome que se refere a seres de modo vago ou impreciso, como alguém e qualquer', 'pronome que indica exatamente a quantidade de um conjunto'],
        ['Pronome interrogativo', 'pronome usado para formular perguntas, como quem e que', 'pronome que retoma o antecedente em orações adjetivas'],
        ['Locução pronominal', 'conjunto de palavras com valor de pronome, como cada um e todo mundo', 'encontro de dois verbos que expressa ação recíproca'],
      ],
    },
    {
      id: 'por-morf-flexao-nominal',
      name: 'Flexão nominal',
      description: 'Analisar gênero, número e grau nos nomes e adjetivos.',
      order: 205,
      prerequisites: ['por-morf-indefinidos-interrogativos'],
      concepts: [
        ['Gênero', 'flexão que classifica os substantivos e adjetivos em masculino e feminino', 'flexão que indica apenas o tempo do verbo'],
        ['Número', 'flexão que indica singular ou plural em nomes, adjetivos e verbos', 'propriedade que define a pessoa do discurso no verbo'],
        ['Flexão de grau', 'variação que expressa intensidade ou comparação em adjetivos e alguns substantivos', 'variação que indica a origem geográfica de um nome'],
      ],
    },
    {
      id: 'por-morf-substantivo-classificacao',
      name: 'Classificação do substantivo',
      description: 'Diferenciar concreto, coletivo e composto com exemplos claros.',
      order: 206,
      prerequisites: ['por-morf-flexao-nominal'],
      concepts: [
        ['Substantivo concreto', 'substantivo que nomeia seres com existência própria, real ou imaginária', 'substantivo que nomeia apenas ações e estados'],
        ['Substantivo coletivo', 'substantivo singular que designa um conjunto de seres da mesma espécie, como matilha', 'substantivo que designa apenas um ser individual de uma espécie'],
        ['Substantivo composto', 'substantivo formado por mais de um radical, como guarda-chuva', 'substantivo formado por radical mais sufixo, como pedreiro'],
      ],
    },
    {
      id: 'por-morf-adjetivo-grau',
      name: 'Grau do adjetivo',
      description: 'Formar e reconhecer comparativos e superlativos do adjetivo.',
      order: 207,
      prerequisites: ['por-morf-substantivo-classificacao'],
      concepts: [
        ['Grau comparativo', 'grau do adjetivo que confronta qualidades, como mais alto que', 'grau que expressa a qualidade no seu mais alto nível absoluto'],
        ['Grau superlativo', 'grau que intensifica a qualidade, como altíssimo ou muito alto', 'grau que apenas compara duas qualidades de forma neutra'],
        ['Adjetivo biforme', 'adjetivo que flexiona em gênero com duas formas, como bonito e bonita', 'adjetivo que apresenta uma única forma para os dois gêneros'],
      ],
    },
    {
      id: 'por-morf-palavra-mudanca-classe',
      name: 'Mudança de classe da palavra',
      description: 'Reconhecer substantivação e derivação imprópria em usos correntes.',
      order: 208,
      prerequisites: ['por-morf-adjetivo-grau'],
      concepts: [
        ['Substantivação', 'processo de tornar substantivo um elemento de outra classe, geralmente com artigo', 'processo de transformar substantivo em verbo por sufixação'],
        ['Derivação imprópria', 'mudança de classe gramatical de uma palavra sem alteração de sua forma', 'criação de palavra nova pela junção de dois radicais'],
        ['Palavra denominal', 'palavra formada a partir de um substantivo ou adjetivo, como pedreiro de pedra', 'palavra formada a partir de uma interjeição'],
      ],
    },
  ],
};

const APPS = {
  'por-morf-morfema': [
    {
      type: 'mc',
      statement: 'Na palavra "meninas", como se decompõe em morfemas?',
      correct: 'menin- (radical) + -a (desinência de gênero) + -s (desinência de plural)',
      wrong: ['menina- (radical) + -s (sufixo diminutivo)', 'menin- (prefixo) + -as (desinência)', 'me- (radical) + -ninas (desinência)'],
      explanation: 'O radical menin- carrega o sentido básico; -a marca o feminino e -s marca o plural, ambas desinências.',
    },
    {
      type: 'tf',
      statement: 'Em "pedreiro", o elemento -eiro é um morfema que forma um substantivo a partir de "pedra".',
      answer: true,
      explanation: 'Morfema é a menor unidade com significado; -eiro é sufixo nominal com valor de agente ou ofício.',
    },
  ],
  'por-morf-substantivo': [
    {
      type: 'mc',
      statement: 'Qual destas palavras é um substantivo abstrato?',
      correct: 'saudade',
      wrong: ['mesa', 'pedra', 'cachorro'],
      explanation: '"Saudade" nomeia um sentimento, sem existência física própria; mesa, pedra e cachorro nomeiam seres concretos.',
    },
    {
      type: 'tf',
      statement: 'Em "Maria viajou para o Brasil", "Maria" e "Brasil" são substantivos próprios, pois individualizam um ser e um lugar.',
      answer: true,
      explanation: 'Substantivos próprios individualizam um ser ou lugar, em oposição aos comuns, que nomeiam toda uma espécie.',
    },
  ],
  'por-morf-adjetivo': [
    {
      type: 'mc',
      statement: 'Em "luz do sol", a expressão "do sol" equivale a qual adjetivo?',
      correct: 'solar',
      wrong: ['solene', 'solitário', 'sólido'],
      explanation: '"Do sol" é locução adjetiva, formada por preposição e substantivo, com o mesmo valor de "solar".',
    },
    {
      type: 'tf',
      statement: '"Brasileiro" e "português" são adjetivos pátrios, pois indicam origem ou nacionalidade.',
      answer: true,
      explanation: 'Adjetivos pátrios derivam de nomes de lugares e indicam procedência, como brasileiro (Brasil) e português (Portugal).',
    },
  ],
  'por-morf-artigo': [
    {
      type: 'mc',
      statement: 'Em "Um menino chegou à porta", o "um" classifica-se como:',
      correct: 'artigo indefinido, que apresenta o substantivo de forma não específica',
      wrong: ['artigo definido, que determina um menino já conhecido', 'numeral ordinal, que indica posição em uma ordem', 'pronome pessoal oblíquo, que complementa o verbo'],
      explanation: 'O artigo indefinido apresenta o substantivo de modo vago, como um, uma; o definido (o, a) o determina de modo preciso.',
    },
    {
      type: 'tf',
      statement: 'Em "O saber é um caminho", o artigo "o" substantiva o verbo "saber".',
      answer: true,
      explanation: 'O artigo pode substantivar palavras de outras classes, como o verbo saber em "O saber".',
    },
  ],
  'por-morf-pronome': [
    {
      type: 'mc',
      statement: 'Em "Vossa Excelência já chegou?", o termo em destaque é:',
      correct: 'pronome de tratamento, usado para dirigir-se formalmente ao interlocutor',
      wrong: ['pronome pessoal reto de primeira pessoa', 'pronome reflexivo que remete ao sujeito', 'artigo definido que determina um substantivo'],
      explanation: 'Pronomes de tratamento, como Vossa Excelência e senhor, dirigem-se ao interlocutor conforme a formalidade.',
    },
    {
      type: 'tf',
      statement: 'Em "Ela comprou o livro", o "ela" é pronome pessoal que substitui o nome da pessoa de quem se fala.',
      answer: true,
      explanation: 'O pronome pessoal reto ela ocupa o lugar do substantivo e indica a terceira pessoa do discurso.',
    },
  ],
  'por-morf-numeral': [
    {
      type: 'mc',
      statement: 'Em "Ele ficou em terceiro lugar", o numeral "terceiro" é:',
      correct: 'ordinal, pois indica posição em uma sequência',
      wrong: ['cardinal, pois indica quantidade exata', 'multiplicativo, pois indica múltiplos', 'fracionário, pois indica fração'],
      explanation: 'Numerais ordinais (primeiro, segundo, terceiro) indicam ordem ou posição; cardinais indicam quantidade.',
    },
    {
      type: 'tf',
      statement: 'Em "o dobro do esforço", o termo "dobro" é numeral multiplicativo.',
      answer: true,
      explanation: 'Os multiplicativos expressam múltiplos: dobro, triplo, quádruplo.',
    },
  ],
  'por-morf-pronomes-pessoais': [
    {
      type: 'mc',
      statement: 'Em "Entreguei-lhe o recado", o "lhe" é:',
      correct: 'pronome oblíquo, funcionando como complemento do verbo',
      wrong: ['pronome reto, funcionando como sujeito', 'pronome possessivo, indicando posse', 'pronome demonstrativo, situando o referente'],
      explanation: 'O pronome oblíquo lhe exerce função de complemento (objeto indireto), ao contrário do pronome reto, que é sujeito.',
    },
    {
      type: 'tf',
      statement: 'Em "Ela se penteou", o "se" é pronome reflexivo, pois a ação recai sobre o próprio sujeito.',
      answer: true,
      explanation: 'O pronome reflexivo indica que o agente e o paciente da ação são a mesma pessoa.',
    },
  ],
  'por-morf-possessivos-demonstrativos': [
    {
      type: 'mc',
      statement: 'Na frase "Minha mãe chegou; ela está na sala", a retomada de "minha mãe" por "ela" exemplifica:',
      correct: 'função anafórica',
      wrong: ['função catafórica, pois antecipa o termo', 'dêixis espacial', 'função fática'],
      explanation: 'A anáfora retoma um termo já mencionado; a catáfora faria o contrário, antecipando o termo.',
    },
    {
      type: 'tf',
      statement: 'Em "Este livro aqui é meu", o demonstrativo "este" situa o objeto perto de quem fala, e "meu" é possessivo.',
      answer: true,
      explanation: 'Este indica proximidade em relação ao falante (primeira pessoa), e meu expressa posse em relação a ele.',
    },
  ],
  'por-morf-pronomes-relativos': [
    {
      type: 'mc',
      statement: 'Em "O aluno cujo trabalho foi premiado chegou", o "cujo":',
      correct: 'liga dois substantivos indicando posse, sem preposição posterior',
      wrong: ['é pronome pessoal que substitui o sujeito', 'introduz uma oração coordenada sem antecedente', 'equivale ao artigo definido antes do substantivo'],
      explanation: 'Cujo é pronome relativo possessivo: retoma o antecedente (aluno) e se liga ao possuído (trabalho), sem preposição depois.',
    },
    {
      type: 'tf',
      statement: 'Em "A cidade onde nasci é pequena", o "onde" retoma o antecedente "cidade" e introduz uma oração adjetiva.',
      answer: true,
      explanation: 'O relativo onde retoma um antecedente de lugar e introduz a subordinada adjetiva que o caracteriza.',
    },
  ],
  'por-morf-indefinidos-interrogativos': [
    {
      type: 'mc',
      statement: 'Em "Alguém deixou este pacote", o "alguém" é:',
      correct: 'pronome indefinido, pois se refere a uma pessoa de modo impreciso',
      wrong: ['pronome interrogativo, pois introduz pergunta', 'pronome relativo, pois retoma antecedente', 'pronome pessoal reto de terceira pessoa'],
      explanation: 'Os indefinidos designam seres de modo vago (alguém, ninguém, qualquer); os interrogativos servem para perguntar (quem, que).',
    },
    {
      type: 'tf',
      statement: 'Em "Quem chegou?", o "quem" é pronome interrogativo; em "Cada um trouxe um prato", "cada um" é locução pronominal.',
      answer: true,
      explanation: 'Quem introduz pergunta sobre pessoa; cada um é uma locução com valor de pronome indefinido.',
    },
  ],
  'por-morf-flexao-nominal': [
    {
      type: 'mc',
      statement: 'Qual par mostra o gênero expresso por desinência?',
      correct: '"menino" e "menina"',
      wrong: ['"casa" e "casas"', '"feliz" e "felizes"', '"livro" e "livros"'],
      explanation: 'A oposição -o/-a marca masculino/feminino; os outros pares variam apenas em número.',
    },
    {
      type: 'tf',
      statement: 'A palavra "chão" é masculina, enquanto "flor" é feminina, mostrando que o gênero é uma propriedade gramatical dos substantivos.',
      answer: true,
      explanation: 'O gênero nem sempre deriva do sentido: é uma classificação gramatical, evidenciada pelo artigo e pela concordância.',
    },
  ],
  'por-morf-substantivo-classificacao': [
    {
      type: 'mc',
      statement: '"Matilha" é substantivo coletivo porque:',
      correct: 'designa, no singular, um conjunto de seres da mesma espécie',
      wrong: ['nomeia um único animal individual', 'indica uma ação praticada por animais', 'designa um lugar onde vivem animais'],
      explanation: 'Coletivos, como matilha (cães), enxame (abelhas) e cardume (peixes), são singulares de forma e plurais de sentido.',
    },
    {
      type: 'tf',
      statement: '"Guarda-chuva" é substantivo composto, pois reúne mais de um radical.',
      answer: true,
      explanation: 'Compostos têm mais de um radical (guarda + chuva); simples têm um só, como "chuva".',
    },
  ],
  'por-morf-adjetivo-grau': [
    {
      type: 'mc',
      statement: 'Em "Este livro é mais interessante que aquele", o adjetivo está no:',
      correct: 'grau comparativo de superioridade',
      wrong: ['grau superlativo absoluto', 'grau superlativo relativo', 'grau normal, sem intensificação'],
      explanation: 'O comparativo confronta qualidades (mais interessante que); o superlativo intensifica uma delas.',
    },
    {
      type: 'tf',
      statement: '"Altíssimo" e "muito alto" são formas de superlativo absoluto.',
      answer: true,
      explanation: 'O superlativo absoluto intensifica a qualidade sem relação com outro ser, sintética (altíssimo) ou analiticamente (muito alto).',
    },
  ],
  'por-morf-palavra-mudanca-classe': [
    {
      type: 'mc',
      statement: 'Em "Os olhos dela eram um azul profundo", a palavra "azul" passou a:',
      correct: 'substantivo, por substantivação marcada pelo artigo',
      wrong: ['advérbio, por modificar o verbo', 'verbo, por indicar estado', 'conjunção, por ligar termos'],
      explanation: 'O artigo "um" substantiva o adjetivo azul, que passa a nomear uma cor.',
    },
    {
      type: 'tf',
      statement: 'A palavra "pedreiro", formada a partir de "pedra", é um exemplo de palavra denominal.',
      answer: true,
      explanation: 'Palavras denominas derivam de substantivo ou adjetivo; pedreiro vem do substantivo pedra.',
    },
  ],
};

for (const skill of spec.skills) {
  const apps = APPS[skill.id];
  if (!apps) throw new Error(`apps ausentes para ${skill.id}`);
  skill.apps = apps;
}

export default spec;
