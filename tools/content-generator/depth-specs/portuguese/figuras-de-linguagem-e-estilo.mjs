const spec = {
  discipline: 'portuguese',
  subject: 'figuras-de-linguagem-e-estilo',
  orderIndex: 15,
  title: 'Figuras de linguagem e estilo',
  description: 'Trilha completa de figuras de linguagem, figuras de sintaxe e recursos de estilo, do básico ao intermediário.',
  context: 'Este tema estuda os recursos expressivos que desviam do uso literal e produzem efeitos de sentido no texto.',
  resources: [
    { title: 'Wikipédia — Figura de linguagem', url: 'https://pt.wikipedia.org/wiki/Figura_de_linguagem', kind: 'article' },
    { title: 'Wikipédia — Metáfora', url: 'https://pt.wikipedia.org/wiki/Met%C3%A1fora', kind: 'article' },
  ],
  skills: [
    {
      id: 'por-fig-metafora-comparacao',
      name: 'Metáfora e comparação',
      description: 'Diferenciar metáfora de comparação pelo uso de conectivo.',
      order: 101,
      prerequisites: [],
      concepts: [
        ['Metáfora', 'comparação implícita, sem conectivo, em que um termo é transferido para outro campo de sentido', 'comparação explícita com conectivo como, tal qual ou parecido'],
        ['Comparação explícita', 'aproximação explícita de dois termos por meio de conectivo comparativo', 'substituição de um termo pelo seu hiperônimo'],
        ['Comparação implícita', 'sentido figurado que depende do contexto sem marca formal de comparação', 'uso literal em que os dois termos pertencem ao mesmo campo'],
      ],
    },
    {
      id: 'por-fig-personificacao',
      name: 'Personificação, hipérbole e eufemismo',
      description: 'Reconhecer figuras que ampliam, suavizam ou animam o enunciado.',
      order: 102,
      prerequisites: ['por-fig-metafora-comparacao'],
      concepts: [
        ['Personificação', 'atribuição de traços humanos a seres inanimados ou a animais', 'representação de pessoas por meio de seu nome próprio'],
        ['Hipérbole (exagero)', 'exagero intencional de uma ideia, como em chorei rios de lágrimas', 'atenuação de uma ideia para não ferir o interlocutor'],
        ['Eufemismo', 'suavização de uma expressão considerada desagradável, como em ele nos deixou', 'repetição de uma mesma palavra no início de versos'],
      ],
    },
    {
      id: 'por-fig-antitese-paradoxo',
      name: 'Antítese e paradoxo',
      description: 'Distinguir oposição de ideias de contradição interna.',
      order: 103,
      prerequisites: ['por-fig-personificacao'],
      concepts: [
        ['Antítese', 'aproximação de termos ou ideias de sentidos opostos, como em amor e ódio', 'repetição da mesma ideia com palavras diferentes'],
        ['Paradoxo', 'enunciado que parece se contradizer internamente, como em é uma mentira verdadeira', 'enumeração crescente de ideias até um clímax'],
        ['Diferença entre antítese e paradoxo', 'a antítese opõe termos; o paradoxo une termos que se contradizem no mesmo enunciado', 'são figuras idênticas que só mudam de nome conforme o autor'],
      ],
    },
    {
      id: 'por-fig-hiperbole-eufemismo',
      name: 'Graus de intensidade',
      description: 'Diferenciar hipérbole, eufemismo e litote pela intensidade.',
      order: 104,
      prerequisites: ['por-fig-antitese-paradoxo'],
      concepts: [
        ['Hipérbole expressiva', 'exagero expressivo que amplia a ideia', 'redução que diminui a ideia ao mínimo'],
        ['Eufemismo', 'expressão atenuada que substitui outra mais dura', 'expressão exagerada que torna a ideia mais forte'],
        ['Litote', 'atenuação que afirma algo por meio da negação do contrário, como em não é inocente', 'afirmação direta sem qualquer recurso expressivo'],
      ],
    },
    {
      id: 'por-fig-metonimia-sinedoque',
      name: 'Metonímia e sinédoque',
      description: 'Distinguir substituições por contiguidade e por parte-todo.',
      order: 105,
      prerequisites: ['por-fig-hiperbole-eufemismo'],
      concepts: [
        ['Metonímia por contiguidade', 'substituição por proximidade de sentido, como autor pela obra', 'substituição apenas por relação de parte e todo'],
        ['Sinédoque', 'substituição por relação de inclusão, como a parte pelo todo', 'substituição por causa e consequência em qualquer caso'],
        ['Relação parte-todo', 'um termo mais específico ou mais amplo substitui o outro', 'dois termos opostos que se anulam no enunciado'],
      ],
    },
    {
      id: 'por-fig-ironia',
      name: 'Ironia',
      description: 'Identificar ironia e seu efeito de sentido pelo contexto.',
      order: 106,
      prerequisites: ['por-fig-metonimia-sinedoque'],
      concepts: [
        ['Ironia como figura', 'uso de expressão que diz o contrário do que se quer comunicar, com efeito crítico ou humorístico', 'afirmação literal reforçada por exclamação'],
        ['Antífrase', 'ironia que usa palavra de sentido oposto, como chamar de belo o que é feio', 'repetição de sons semelhantes em palavras vizinhas'],
        ['Efeito de sentido', 'interpretação pretendida que depende de contexto e entonação', 'sentido fixo que independe de contexto'],
      ],
    },
    {
      id: 'por-fig-anafora',
      name: 'Anáfora e epífora',
      description: 'Reconhecer repetições no início e no fim de enunciados.',
      order: 201,
      prerequisites: ['por-fig-ironia'],
      concepts: [
        ['Anáfora', 'repetição de palavra ou expressão no início de versos ou frases', 'omissão de um termo que se subentende'],
        ['Epífora', 'repetição de termo no fim de versos ou enunciados', 'repetição de termo no início de uma oração'],
        ['Repetição expressiva', 'recurso que enfatiza uma ideia por meio da reiteração', 'figura que suprime totalmente a ideia repetida'],
      ],
    },
    {
      id: 'por-fig-anacoluto',
      name: 'Anacoluto e pleonasmo',
      description: 'Identificar quebras de construção e redundâncias expressivas.',
      order: 202,
      prerequisites: ['por-fig-anafora'],
      concepts: [
        ['Anacoluto', 'quebra da estrutura sintática em que um termo fica solto, como em eu, isso não me diz respeito', 'repetição de um termo já expresso para reforçá-lo'],
        ['Pleonasmo vicioso', 'redundância desnecessária que prejudica o texto, como em subir para cima', 'uso expressivo de repetição com função estilística'],
        ['Zeugma', 'omissão de termo já mencionado, como em ele prefere cinema; ela, teatro', 'repetição de um termo em posições diferentes'],
      ],
    },
    {
      id: 'por-fig-elipse-zeugma',
      name: 'Elipse e zeugma',
      description: 'Diferenciar omissões de termos implícitos e de termos já ditos.',
      order: 203,
      prerequisites: ['por-fig-anacoluto'],
      concepts: [
        ['Elipse', 'omissão de um termo facilmente subentendido, como o sujeito em chegou tarde', 'repetição de um termo para tornar o texto mais longo'],
        ['Zeugma', 'omissão de termo que já apareceu antes, como em ele estuda inglês e ela, francês', 'inserção de termo novo no meio da oração'],
        ['Diferença entre elipse e zeugma', 'a elipse omite algo não expresso antes; o zeugma omite algo já mencionado', 'as duas figuras são idênticas em todos os contextos'],
      ],
    },
    {
      id: 'por-fig-hiperbato',
      name: 'Hipérbato e inversão',
      description: 'Reconhecer inversões sintáticas com valor expressivo.',
      order: 204,
      prerequisites: ['por-fig-elipse-zeugma'],
      concepts: [
        ['Hipérbato', 'inversão da ordem natural dos termos no enunciado, como em do que ele viu, nada disse', 'manutenção rígida da ordem direta sujeito, verbo e complemento'],
        ['Anástrofe', 'inversão de termos próximos, como em a bela da cidade paisagem', 'inserção de uma oração inteira entre dois termos'],
        ['Inversão expressiva', 'deslocamento usado para ênfase, ritmo ou efeito poético', 'erro de escrita que sempre deve ser corrigido'],
      ],
    },
    {
      id: 'por-fig-aliteracao-assonancia',
      name: 'Aliteração e assonância',
      description: 'Reconhecer repetições sonoras consonantais e vocálicas.',
      order: 205,
      prerequisites: ['por-fig-hiperbato'],
      concepts: [
        ['Aliteração', 'repetição de sons consonantais semelhantes, como em o rato roeu a roupa', 'repetição de ideias sem repetição de sons'],
        ['Assonância', 'repetição de sons vocálicos predominantes em um enunciado', 'repetição de consoantes idênticas em sílabas tônicas'],
        ['Onomatopeia', 'palavra que imita um som, como em zum-zum', 'figura que repete uma vogal em várias palavras'],
      ],
    },
    {
      id: 'por-estilo-concisao',
      name: 'Concisão e registro',
      description: 'Avaliar concisão, prolixidade e adequação de registro.',
      order: 206,
      prerequisites: ['por-fig-aliteracao-assonancia'],
      concepts: [
        ['Concisão', 'expressão de uma ideia com o mínimo de palavras necessário', 'uso de todas as palavras possíveis para alongar o texto'],
        ['Prolixidade', 'excesso de palavras que dificulta a clareza', 'economia máxima de palavras com clareza'],
        ['Registro formal', 'variedade adequada a contextos públicos e escritos monitorados', 'variedade que dispensa qualquer norma gramatical em textos oficiais'],
      ],
    },
    {
      id: 'por-fig-gradacao',
      name: 'Gradação',
      description: 'Reconhecer sequências graduadas de intensidade.',
      order: 207,
      prerequisites: ['por-estilo-concisao'],
      concepts: [
        ['Gradação', 'sequência de termos que aumentam ou diminuem em intensidade', 'repetição exata do mesmo termo sem progressão'],
        ['Clímax', 'ponto mais intenso de uma gradação ascendente', 'ponto mais fraco de uma gradação descendente'],
        ['Anticlímax', 'queda brusca de intensidade com efeito expressivo ou humorístico', 'momento de máxima tensão em qualquer texto'],
      ],
    },
    {
      id: 'por-estilo-figuras-funcao',
      name: 'Funções das figuras',
      description: 'Interpretar a função expressiva e argumentativa das figuras.',
      order: 208,
      prerequisites: ['por-fig-gradacao'],
      concepts: [
        ['Função expressiva', 'uso da figura para intensificar emoção ou imagem no texto', 'uso da figura apenas para cumprir regras ortográficas'],
        ['Função argumentativa', 'uso da figura para persuadir ou orientar a interpretação do leitor', 'uso da figura que impede qualquer interpretação'],
        ['Figura de estilo', 'recurso linguístico que desvia do uso neutro para produzir efeito de sentido', 'erro gramatical que deve ser evitado em qualquer texto'],
      ],
    },
  ],
};

const APPS = {
  'por-fig-metafora-comparacao': [
    {
      type: 'mc',
      statement: 'Em "Meu coração é um deserto", ocorre:',
      correct: 'metáfora, pois a comparação é implícita, sem conectivo',
      wrong: ['comparação explícita, por causa do verbo ser', 'metonímia, pois há relação de parte e todo', 'hipérbole, pois há exagero explícito'],
      explanation: 'A metáfora transfere um termo para outro campo de sentido sem conectivo comparativo; a comparação exigiria "como".',
    },
    {
      type: 'tf',
      statement: 'Em "Ele é forte como um touro", há comparação explícita, marcada pelo conectivo "como".',
      answer: true,
      explanation: 'A comparação aproxima dois termos por um conectivo comparativo, como como, tal qual ou parecido com.',
    },
  ],
  'por-fig-personificacao': [
    {
      type: 'mc',
      statement: 'Em "Chorei rios de lágrimas", ocorre:',
      correct: 'hipérbole, exagero intencional da ideia',
      wrong: ['eufemismo, atenuação da ideia', 'personificação, atribuição de traços humanos', 'antítese, oposição de ideias'],
      explanation: 'A hipérbole amplia a ideia para intensificar a expressão; "rios de lágrimas" é exagero figurado.',
    },
    {
      type: 'tf',
      statement: 'Em "O vento sussurrava segredos", há personificação, pois se atribuem traços humanos ao vento.',
      answer: true,
      explanation: 'A personificação dá características humanas a seres inanimados ou animais.',
    },
  ],
  'por-fig-antitese-paradoxo': [
    {
      type: 'mc',
      statement: 'Em "É uma mentira verdadeira", ocorre:',
      correct: 'paradoxo, união de termos que se contradizem no mesmo enunciado',
      wrong: ['antítese, oposição de termos em campos distintos', 'gradação, sequência crescente de ideias', 'pleonasmo, repetição redundante'],
      explanation: 'No paradoxo, os termos se contradizem internamente; na antítese, apenas se opõem sem contradição lógica.',
    },
    {
      type: 'tf',
      statement: 'Em "O amor e o ódio caminham juntos", há antítese, com a aproximação de ideias opostas.',
      answer: true,
      explanation: 'A antítese aproxima termos de sentidos contrários, como amor e ódio.',
    },
  ],
  'por-fig-hiperbole-eufemismo': [
    {
      type: 'mc',
      statement: 'Em "Ele não é nada inocente", a figura que afirma pela negação do contrário é:',
      correct: 'litote',
      wrong: ['hipérbole', 'eufemismo', 'gradação'],
      explanation: 'A litote atenua negando o contrário: "não é nada inocente" equivale a "é bastante astuto".',
    },
    {
      type: 'tf',
      statement: 'Em "Ele nos deixou" para dizer que alguém morreu, há eufemismo.',
      answer: true,
      explanation: 'O eufemismo suaviza uma expressão considerada desagradável ou dolorosa.',
    },
  ],
  'por-fig-metonimia-sinedoque': [
    {
      type: 'mc',
      statement: 'Em "Li Machado de Assis", a substituição do autor pela obra é:',
      correct: 'metonímia',
      wrong: ['sinédoque de parte pelo todo', 'metáfora explícita', 'anáfora'],
      explanation: 'A metonímia substitui por proximidade de sentido, como o autor pela obra.',
    },
    {
      type: 'tf',
      statement: 'Em "Preciso de uma mão para carregar as caixas", "uma mão" substitui "uma pessoa ajudante" por relação parte-todo, o que é sinédoque.',
      answer: true,
      explanation: 'A sinédoque substitui por inclusão: a parte (mão) pelo todo (pessoa).',
    },
  ],
  'por-fig-ironia': [
    {
      type: 'mc',
      statement: 'Em "Que belo trabalho!", dito diante de uma tarefa malfeita, ocorre:',
      correct: 'ironia, pois se diz o contrário do que se quer comunicar',
      wrong: ['afirmação literal de elogio', 'eufemismo, pois se atenua a crítica', 'hipérbole, pois se exagera a qualidade'],
      explanation: 'A ironia depende do contexto: o elogio aparente expressa crítica.',
    },
    {
      type: 'tf',
      statement: 'A ironia depende do contexto e da entonação para ser interpretada.',
      answer: true,
      explanation: 'Sem marcas contextuais, o enunciado irônico pode ser lido literalmente; a entonação e a situação orientam o sentido.',
    },
  ],
  'por-fig-anafora': [
    {
      type: 'mc',
      statement: 'Em "Tudo é escuro, tudo é frio, tudo é triste", a repetição de "tudo" no início dos segmentos é:',
      correct: 'anáfora',
      wrong: ['epífora', 'zeugma', 'anacoluto'],
      explanation: 'A anáfora repete um termo no início de versos, frases ou segmentos, enfatizando a ideia.',
    },
    {
      type: 'tf',
      statement: 'A epífora é a repetição de um termo no fim de versos ou enunciados.',
      answer: true,
      explanation: 'Enquanto a anáfora repete no início, a epífora repete no fim.',
    },
  ],
  'por-fig-anacoluto': [
    {
      type: 'mc',
      statement: 'Em "Eu, isso não me diz respeito", ocorre:',
      correct: 'anacoluto, com "eu" solto e retomado por "me"',
      wrong: ['zeugma, omissão de termo já mencionado', 'elipse, omissão de termo subentendido', 'hipérbato, inversão de termos'],
      explanation: 'No anacoluto, a estrutura sintática se quebra: o termo inicial fica suspenso e é retomado por outro.',
    },
    {
      type: 'tf',
      statement: 'Em "subir para cima", há pleonasmo vicioso, redundância desnecessária.',
      answer: true,
      explanation: 'O pleonasmo vicioso repete uma informação já contida no termo anterior, prejudicando o texto.',
    },
  ],
  'por-fig-elipse-zeugma': [
    {
      type: 'mc',
      statement: 'Em "Ele prefere cinema; ela, teatro", a omissão do verbo "prefere" na segunda parte é:',
      correct: 'zeugma, omissão de termo já mencionado',
      wrong: ['elipse de termo nunca expresso', 'anacoluto, quebra da estrutura', 'pleonasmo, repetição expressiva'],
      explanation: 'O zeugma omite um termo que já apareceu antes; a elipse omite algo não expresso previamente.',
    },
    {
      type: 'tf',
      statement: 'Em "Chegou tarde", o sujeito omitido é uma elipse, pois o termo não foi dito antes.',
      answer: true,
      explanation: 'A elipse suprime um termo facilmente subentendido pelo contexto ou pela desinência verbal.',
    },
  ],
  'por-fig-hiperbato': [
    {
      type: 'mc',
      statement: 'Em "Do que ele viu, nada disse", a ordem dos termos está:',
      correct: 'invertida (hipérbato), com o objeto deslocado para o início',
      wrong: ['direta, com sujeito, verbo e objeto', 'em anacoluto, com termo solto e retomado', 'em zeugma, com omissão de termo'],
      explanation: 'O hipérbato desloca termos em relação à ordem direta, muitas vezes com efeito expressivo.',
    },
    {
      type: 'tf',
      statement: 'A inversão expressiva pode ter função poética ou de ênfase, como em "Bateu o sino a meia-noite".',
      answer: true,
      explanation: 'A inversão não é erro: é recurso de estilo, ritmo ou destaque.',
    },
  ],
  'por-fig-aliteracao-assonancia': [
    {
      type: 'mc',
      statement: 'Em "O rato roeu a roupa do rei de Roma", predomina:',
      correct: 'aliteração, repetição da consoante r',
      wrong: ['assonância, repetição de vogais', 'anáfora, repetição no início', 'onomatopeia, imitação de som'],
      explanation: 'A aliteração repete sons consonantais; aqui o r se repete em quase todas as palavras.',
    },
    {
      type: 'tf',
      statement: 'Em "Sou um sonhador de sonhos", a repetição do som vocálico [o] exemplifica assonância.',
      answer: true,
      explanation: 'A assonância é a repetição de sons vocálicos predominantes no enunciado.',
    },
  ],
  'por-estilo-concisao': [
    {
      type: 'mc',
      statement: 'Qual reescrita é mais concisa para "Devido ao fato de que chovia, ele decidiu que não iria sair de casa"?',
      correct: 'Como chovia, decidiu não sair de casa.',
      wrong: ['Devido ao fato de que chovia, ele decidiu que não iria sair de casa mesmo assim.', 'Ele decidiu, por causa da chuva, que não sairia, mas saiu.', 'Ele não saiu porque chovia muito forte e decidiu ficar em casa.'],
      explanation: 'A concisão expressa a mesma ideia com menos palavras e sem redundâncias, como "devido ao fato de que".',
    },
    {
      type: 'tf',
      statement: 'A prolixidade é o excesso de palavras que pode dificultar a clareza do texto.',
      answer: true,
      explanation: 'Prolixidade alonga o texto sem acrescentar informação, prejudicando a leitura.',
    },
  ],
  'por-fig-gradacao': [
    {
      type: 'mc',
      statement: 'Em "Ficou surpreso, depois indignado, por fim furioso", ocorre:',
      correct: 'gradação ascendente, com clímax em "furioso"',
      wrong: ['antítese entre termos opostos', 'eufemismo que atenua a ideia', 'anáfora pela repetição inicial'],
      explanation: 'A gradação encadeia termos em intensidade crescente, culminando no clímax.',
    },
    {
      type: 'tf',
      statement: 'O anticlímax é a queda brusca de intensidade, muitas vezes com efeito humorístico.',
      answer: true,
      explanation: 'O anticlímax interrompe uma sequência intensa com um termo fraco ou inesperado, gerando contraste expressivo.',
    },
  ],
  'por-estilo-figuras-funcao': [
    {
      type: 'mc',
      statement: 'Em uma campanha contra o desperdício: "A água é o ouro invisível que escoa pelo ralo", a metáfora cumpre função:',
      correct: 'argumentativa, pois persuade ao valorizar o recurso perdido',
      wrong: ['apenas decorativa, sem relação com a mensagem', 'ortográfica, pois corrige a grafia das palavras', 'narrativa, pois conta um episódio completo'],
      explanation: 'A figura orienta a interpretação do leitor e reforça o argumento da campanha.',
    },
    {
      type: 'tf',
      statement: 'A figura de estilo é um desvio expressivo do uso neutro da língua, com função de produzir efeitos de sentido.',
      answer: true,
      explanation: 'As figuras exploram a expressividade da língua, com funções estéticas, argumentativas ou emotivas.',
    },
  ],
};

for (const skill of spec.skills) {
  const apps = APPS[skill.id];
  if (!apps) throw new Error(`apps ausentes para ${skill.id}`);
  skill.apps = apps;
}

export default spec;
