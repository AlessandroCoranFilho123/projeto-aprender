const spec = {
  discipline: 'portuguese',
  subject: 'literatura-portuguesa',
  orderIndex: 20,
  title: 'Literatura portuguesa',
  description: 'Trilha completa de autores e obras da literatura portuguesa, do básico ao intermediário.',
  context: 'Este tema percorre a literatura portuguesa de Gil Vicente a Saramago, com foco em autores, obras e movimentos que marcaram a língua.',
  resources: [
    { title: 'Wikipédia — Literatura portuguesa', url: 'https://pt.wikipedia.org/wiki/Literatura_portuguesa', kind: 'article' },
    { title: 'Wikipédia — Fernando Pessoa', url: 'https://pt.wikipedia.org/wiki/Fernando_Pessoa', kind: 'article' },
    { title: 'Wikipédia — José Saramago', url: 'https://pt.wikipedia.org/wiki/Jos%C3%A9_Saramago', kind: 'article' },
  ],
  skills: [
    {
      id: 'por-litpt-gil-vicente',
      name: 'Gil Vicente',
      description: 'Reconhecer autos, farsas e a sátira de Gil Vicente.',
      order: 101,
      prerequisites: [],
      concepts: [
        ['Gil Vicente', 'dramaturgo português do início do século XVI, autor de autos e farsas', 'romancista do século XIX autor de Os Maias'],
        ['Auto', 'peça vicentina de caráter religioso, moral ou alegórico, como o Auto da Barca do Inferno', 'romance curto de temática amorosa'],
        ['Farsa', 'gênero cômico e satírico de Gil Vicente, como a Farsa de Inês Pereira', 'poema épico em oitava rima'],
      ],
    },
    {
      id: 'por-litpt-camoes',
      name: 'Luís de Camões',
      description: 'Reconhecer a obra épica e lírica de Camões.',
      order: 102,
      prerequisites: ['por-litpt-gil-vicente'],
      concepts: [
        ['Luís de Camões', 'poeta português do século XVI, autor de Os Lusíadas e de uma vasta obra lírica', 'dramaturgo do século XX autor de Auto da Compadecida'],
        ['Os Lusíadas', 'epopeia que celebra a expansão portuguesa em torno da viagem de Vasco da Gama', 'romance modernista sobre a seca no Nordeste'],
        ['Rimas', 'conjunto da produção lírica camoniana, com sonetos e canções', 'tratado gramatical em prosa sobre a sintaxe latina'],
      ],
    },
    {
      id: 'por-litpt-bocage',
      name: 'Bocage',
      description: 'Reconhecer a poesia satírica e lírica de Bocage.',
      order: 103,
      prerequisites: ['por-litpt-camoes'],
      concepts: [
        ['Bocage', 'poeta português do século XVIII conhecido por sonetos e sátiras', 'escritor moçambicano contemporâneo de Terra Sonâmbula'],
        ['Poesia satírica', 'produção que critica costumes e pessoas por meio do humor e da ironia', 'poema religioso de louvor sem crítica'],
        ['Soneto', 'forma fixa de catorze versos distribuídos em dois quartetos e dois tercetos', 'poema épico de dez cantos em oitava rima'],
      ],
    },
    {
      id: 'por-litpt-eca',
      name: 'Eça de Queirós',
      description: 'Reconhecer o realismo de Eça de Queirós.',
      order: 104,
      prerequisites: ['por-litpt-bocage'],
      concepts: [
        ['Eça de Queirós', 'romancista português do século XIX, autor de Os Maias e O Primo Basílio', 'poeta barroco autor de sonetos religiosos'],
        ['Os Maias', 'romance que retrata a decadência da aristocracia portuguesa', 'auto religioso do século XVI'],
        ['Realismo português', 'movimento literário que busca retratar a sociedade com crítica e observação', 'movimento que valoriza apenas a fantasia medieval'],
      ],
    },
    {
      id: 'por-litpt-fernando-pessoa',
      name: 'Fernando Pessoa',
      description: 'Diferenciar ortônimo e heterônimos de Fernando Pessoa.',
      order: 105,
      prerequisites: ['por-litpt-eca'],
      concepts: [
        ['Fernando Pessoa', 'poeta português do século XX, figura central do modernismo', 'romancista brasileiro do século XIX'],
        ['Heterônimo', 'personalidade poética com estilo próprio criada por Pessoa, como Caeiro, Reis e Campos', 'pseudônimo que apenas oculta o nome do autor sem estilo próprio'],
        ['Ortônimo', 'o próprio Fernando Pessoa como autor de seus poemas assinados com seu nome', 'autor que escreve apenas sob nomes falsos'],
      ],
    },
    {
      id: 'por-litpt-florbela',
      name: 'Florbela Espanca',
      description: 'Reconhecer a poesia intimista e os sonetos de Florbela.',
      order: 106,
      prerequisites: ['por-litpt-fernando-pessoa'],
      concepts: [
        ['Florbela Espanca', 'poetisa portuguesa do início do século XX, autora de Livro de Mágoas', 'romancista de Angola do pós-independência'],
        ['Poesia intimista', 'produção que expõe sentimentos pessoais, como saudade, amor e desilusão', 'poesia épica que narra eventos históricos coletivos'],
        ['Soneto', 'poema de catorze versos usado com frequência por Florbela', 'texto teatral com rubricas e diálogos'],
      ],
    },
    {
      id: 'por-litpt-alberto-caeiro',
      name: 'Alberto Caeiro',
      description: 'Reconhecer o sensacionismo e o mestre dos heterônimos.',
      order: 201,
      prerequisites: ['por-litpt-florbela'],
      concepts: [
        ['Alberto Caeiro', 'heterônimo de Pessoa apresentado como o mestre dos demais', 'heterônimo clássico que escreve odes em latim'],
        ['O Guardador de Rebanhos', 'obra de Caeiro com poemas de olhar simples sobre a natureza', 'peça de Gil Vicente sobre a barca do inferno'],
        ['Sensacionismo', 'estética que valoriza as sensações como base do conhecimento poético', 'doutrina que valoriza apenas a razão abstrata'],
      ],
    },
    {
      id: 'por-litpt-ricardo-reis',
      name: 'Ricardo Reis',
      description: 'Reconhecer o classicismo e as odes de Ricardo Reis.',
      order: 202,
      prerequisites: ['por-litpt-alberto-caeiro'],
      concepts: [
        ['Ricardo Reis', 'heterônimo classicista que escreve odes com métrica horaciana', 'heterônimo futurista autor do Manifesto Antropofágico'],
        ['Odes', 'composição lírica de herança clássica cultivada por Reis', 'romance de formação alemão'],
        ['Neoclassicismo', 'valorização de formas e temas da Antiguidade clássica', 'ruptura total com a tradição greco-latina'],
      ],
    },
    {
      id: 'por-litpt-bernardo-soares',
      name: 'Bernardo Soares',
      description: 'Reconhecer o Livro do Desassossego e o semi-heterônimo.',
      order: 203,
      prerequisites: ['por-litpt-ricardo-reis'],
      concepts: [
        ['Bernardo Soares', 'semi-heterônimo de Pessoa, autor do Livro do Desassossego', 'heterônimo clássico autor das odes'],
        ['Livro do Desassossego', 'obra em prosa fragmentária sobre tédio, sonho e vida urbana em Lisboa', 'epopeia em versos sobre a expansão marítima'],
        ['Semi-heterônimo', 'figura de estilo próximo ao de Pessoa, mas com identidade própria', 'autor que assina sem qualquer traço de Pessoa'],
      ],
    },
    {
      id: 'por-litpt-saramago',
      name: 'José Saramago',
      description: 'Reconhecer o estilo e os temas de Saramago.',
      order: 204,
      prerequisites: ['por-litpt-bernardo-soares'],
      concepts: [
        ['José Saramago', 'escritor português vencedor do Nobel de 1998, autor de Ensaio sobre a Cegueira', 'poeta moçambicano do século XX'],
        ['Ensaio sobre a Cegueira', 'romance alegórico sobre uma cegueira coletiva e a fragilidade social', 'peça teatral do século XVI sobre barcas'],
        ['Estilo sem pontuação', 'uso frequente de longos períodos com pouca marcação tradicional', 'escrita que abandona qualquer diálogo e narrativa'],
      ],
    },
    {
      id: 'por-litpt-camoes-epopeia',
      name: 'Os Lusíadas e a epopeia',
      description: 'Analisar elementos da epopeia camoniana.',
      order: 205,
      prerequisites: ['por-litpt-saramago'],
      concepts: [
        ['Epopeia camoniana', 'poema narrativo longo que celebra feitos heroicos de um povo', 'soneto breve de tema amoroso'],
        ['Proposição', 'parte inicial da epopeia que anuncia o assunto e os heróis', 'conclusão em que se propõe um novo tema'],
        ['Adamastor', 'figura gigantesca que representa as forças da natureza e os perigos do mar', 'personagem histórica que comandou a frota de Cabral'],
      ],
    },
    {
      id: 'por-litpt-garrett',
      name: 'Almeida Garrett',
      description: 'Reconhecer o romantismo português e Viagens na Minha Terra.',
      order: 206,
      prerequisites: ['por-litpt-camoes-epopeia'],
      concepts: [
        ['Almeida Garrett', 'escritor romântico português, autor de Viagens na Minha Terra', 'poeta barroco autor de sonetos religiosos'],
        ['Viagens na Minha Terra', 'obra híbrida que mistura relato de viagem, ensaio e romance', 'epopeia clássica em dez cantos'],
        ['Romantismo português', 'movimento do século XIX que valoriza subjetividade, história nacional e liberdade', 'movimento do século XX que rejeita qualquer emoção'],
      ],
    },
    {
      id: 'por-litpt-pessoa-mensagem',
      name: 'Mensagem',
      description: 'Interpretar o sebastianismo e o mito nacional em Mensagem.',
      order: 207,
      prerequisites: ['por-litpt-garrett'],
      concepts: [
        ['Mensagem', 'única obra de Pessoa publicada em livro, composta de poemas sobre a história de Portugal', 'romance picaresco espanhol do século XVI'],
        ['Sebastianismo', 'crença messiânica ligada ao retorno de D. Sebastião', 'movimento literário francês do século XIX'],
        ['Nacionalismo mítico', 'visão de Portugal fundada em mitos e símbolos heroicos', 'recusa de qualquer símbolo nacional na poesia'],
      ],
    },
    {
      id: 'por-litpt-prosa-contemporanea',
      name: 'Prosa portuguesa contemporânea',
      description: 'Reconhecer nomes e tendências da ficção portuguesa atual.',
      order: 208,
      prerequisites: ['por-litpt-pessoa-mensagem'],
      concepts: [
        ['António Lobo Antunes', 'romancista português contemporâneo, autor de O Manual dos Inquisidores', 'poeta do século XVI autor de Os Lusíadas'],
        ['Agustina Bessa-Luís', 'escritora portuguesa prolífica, autora de novelas e romances', 'escritora moçambicana da oralidade'],
        ['Lídia Jorge', 'romancista portuguesa que tematiza memória e pós-colonialismo', 'poetisa cabo-verdiana da Claridade'],
      ],
    },
  ],
};

const APPS = {
  'por-litpt-gil-vicente': [
    {
      type: 'mc',
      statement: 'Qual destas obras é de Gil Vicente?',
      correct: 'Auto da Barca do Inferno',
      wrong: ['Os Lusíadas', 'Os Maias', 'Mensagem'],
      explanation: 'O Auto da Barca do Inferno é um auto vicentino; as outras obras são de Camões, Eça e Pessoa.',
    },
    {
      type: 'tf',
      statement: 'Gil Vicente foi dramaturgo português do início do século XVI, autor de autos e farsas.',
      answer: true,
      explanation: 'Sua produção teatral inclui autos de caráter religioso, moral ou alegórico e farsas cômicas e satíricas.',
    },
  ],
  'por-litpt-camoes': [
    {
      type: 'mc',
      statement: 'Os Lusíadas, de Camões, é:',
      correct: 'uma epopeia que celebra a expansão portuguesa em torno da viagem de Vasco da Gama',
      wrong: ['um romance modernista sobre a seca no Nordeste', 'uma peça vicentina sobre barcas', 'um tratado de sintaxe latina'],
      explanation: 'A epopeia camoniana narrativa a viagem de Vasco da Gama e a história de Portugal.',
    },
    {
      type: 'tf',
      statement: 'As Rimas reúnem a produção lírica de Camões, com sonetos, canções e elegias.',
      answer: true,
      explanation: 'Além da epopeia, Camões produziu vasta lírica reunida nas Rimas.',
    },
  ],
  'por-litpt-bocage': [
    {
      type: 'mc',
      statement: 'Bocage é conhecido por:',
      correct: 'sonetos e sátiras, na poesia portuguesa do século XVIII',
      wrong: ['romances angolanos do pós-independência', 'autos religiosos do século XVI', 'heterônimos clássicos do século XX'],
      explanation: 'Bocage foi poeta neoclássico do século XVIII, com sonetos líricos e sátiras mordazes.',
    },
    {
      type: 'tf',
      statement: 'A poesia satírica de Bocage critica costumes e pessoas por meio do humor e da ironia.',
      answer: true,
      explanation: 'A sátira é produção que critica costumes e pessoas por meio do humor e da ironia.',
    },
  ],
  'por-litpt-eca': [
    {
      type: 'mc',
      statement: 'Os Maias, de Eça de Queirós, retrata:',
      correct: 'a decadência da aristocracia portuguesa, em perspectiva realista',
      wrong: ['a expansão marítima do século XVI', 'a guerra de libertação de Angola', 'a vida pastoral dos heterônimos'],
      explanation: 'O romance acompanha a família Maia e critica os costumes da alta sociedade lisboeta.',
    },
    {
      type: 'tf',
      statement: 'O realismo português busca retratar a sociedade com crítica e observação, como na obra de Eça.',
      answer: true,
      explanation: 'O realismo se opõe ao idealismo romântico, com observação crítica dos costumes.',
    },
  ],
  'por-litpt-fernando-pessoa': [
    {
      type: 'mc',
      statement: 'Os heterônimos de Fernando Pessoa são:',
      correct: 'personalidades poéticas com estilo próprio, como Caeiro, Reis e Campos',
      wrong: ['apenas pseudônimos sem estilo próprio', 'autores do século XIX que ele imitava', 'personagens de seus romances'],
      explanation: 'Cada heterônimo tem biografia e estilo próprios, distintos de um simples pseudônimo.',
    },
    {
      type: 'tf',
      statement: 'O ortônimo é o próprio Fernando Pessoa, que assina alguns poemas com seu nome.',
      answer: true,
      explanation: 'Ortônimo é o autor real, em oposição às personalidades criadas por ele.',
    },
  ],
  'por-litpt-florbela': [
    {
      type: 'mc',
      statement: 'A poesia de Florbela Espanca é marcada por:',
      correct: 'intimismo, com amor, saudade e desilusão em sonetos',
      wrong: ['epopeia histórica coletiva', 'sátira de costumes do século XVIII', 'prosa de viagem romântica'],
      explanation: 'A poesia intimista expõe sentimentos pessoais, marca da obra florbeliana.',
    },
    {
      type: 'tf',
      statement: 'Livro de Mágoas, de 1919, é obra de Florbela Espanca.',
      answer: true,
      explanation: 'É o primeiro livro da poetisa, que também usa com frequência a forma do soneto.',
    },
  ],
  'por-litpt-alberto-caeiro': [
    {
      type: 'mc',
      statement: 'Alberto Caeiro é apresentado como:',
      correct: 'o mestre dos demais heterônimos, com olhar simples sobre a natureza',
      wrong: ['heterônimo classicista que escreve odes em latim', 'semi-heterônimo autor do Livro do Desassossego', 'dramaturgo do século XVI'],
      explanation: 'No mundo heteronímico pessoano, Caeiro é o mestre de Reis e Campos.',
    },
    {
      type: 'tf',
      statement: 'O Guardador de Rebanhos é obra de Caeiro, com poemas de olhar simples sobre a natureza.',
      answer: true,
      explanation: 'A simplicidade sensorial é a marca do heterônimo bucólico.',
    },
  ],
  'por-litpt-ricardo-reis': [
    {
      type: 'mc',
      statement: 'Ricardo Reis cultiva:',
      correct: 'odes de métrica horaciana, em estilo classicista',
      wrong: ['futurismo e manifesto antropofágico', 'prosa de viagens romântica', 'teatro de moralidade'],
      explanation: 'Reis escreve odes clássicas, inspiradas em Horácio, com disciplina métrica.',
    },
    {
      type: 'tf',
      statement: 'O neoclassicismo valoriza formas e temas da Antiguidade clássica, como nas odes de Reis.',
      answer: true,
      explanation: 'A retomada de modelos greco-latinos define a estética neoclássica.',
    },
  ],
  'por-litpt-bernardo-soares': [
    {
      type: 'mc',
      statement: 'O Livro do Desassossego é atribuído a:',
      correct: 'Bernardo Soares, semi-heterônimo de Pessoa',
      wrong: ['Ricardo Reis, heterônimo classicista', 'Álvaro de Campos, heterônimo futurista', 'Alberto Caeiro, poeta da natureza'],
      explanation: 'Soares tem estilo próximo ao de Pessoa, mas identidade própria, sendo por isso semi-heterônimo.',
    },
    {
      type: 'tf',
      statement: 'O Livro do Desassossego é uma obra em prosa fragmentária sobre tédio, sonho e vida urbana em Lisboa.',
      answer: true,
      explanation: 'A obra reúne fragmentos de diário e meditação, sem enredo romanesco.',
    },
  ],
  'por-litpt-saramago': [
    {
      type: 'mc',
      statement: 'O estilo de Saramago é marcado por:',
      correct: 'longos períodos com pouca pontuação tradicional',
      wrong: ['versos rimados de forma fixa', 'diálogos teatrais em latim', 'sonetos barrocos religiosos'],
      explanation: 'Saramago usa períodos longos, com vírgulas em vez de muitos pontos e diálogos diluídos no texto.',
    },
    {
      type: 'tf',
      statement: 'Ensaio sobre a Cegueira, de Saramago, é uma alegoria sobre a fragilidade social, e o autor recebeu o Nobel de 1998.',
      answer: true,
      explanation: 'A cegueira coletiva expõe a fragilidade da organização social; Saramago foi Nobel de Literatura em 1998.',
    },
  ],
  'por-litpt-camoes-epopeia': [
    {
      type: 'mc',
      statement: 'A proposição de Os Lusíadas:',
      correct: 'anuncia o assunto e os heróis, no início do poema',
      wrong: ['encerra o poema com uma conclusão moral', 'é a parte em que o Adamastor aparece', 'é o episódio do Velho do Restelo'],
      explanation: 'A proposição é a parte inicial que apresenta o tema, os heróis e o propósito da epopeia.',
    },
    {
      type: 'tf',
      statement: 'O Adamastor representa as forças da natureza e os perigos do mar, no episódio do Gigante.',
      answer: true,
      explanation: 'O episódio alegoriza os riscos da navegação e a hostilidade do oceano.',
    },
  ],
  'por-litpt-garrett': [
    {
      type: 'mc',
      statement: 'Viagens na Minha Terra é:',
      correct: 'obra híbrida que mistura relato de viagem, ensaio e romance',
      wrong: ['epopeia clássica em dez cantos', 'auto religioso do século XVI', 'peça sobre heterônimos'],
      explanation: 'Garrett mistura gêneros no relato de sua viagem de Lisboa a Santarém, incluindo um romance.'
    },
    {
      type: 'tf',
      statement: 'O romantismo português do século XIX valoriza a subjetividade, a história nacional e a liberdade.',
      answer: true,
      explanation: 'São marcas do movimento, do qual Garrett foi nome central.',
    },
  ],
  'por-litpt-pessoa-mensagem': [
    {
      type: 'mc',
      statement: 'Mensagem, de Pessoa, é:',
      correct: 'sua única obra publicada em livro, com poemas sobre a história de Portugal',
      wrong: ['um romance picaresco espanhol', 'uma peça vicentina', 'um tratado de latim'],
      explanation: 'Publicada em 1934, reúne poemas sobre figuras e mitos portugueses.',
    },
    {
      type: 'tf',
      statement: 'O sebastianismo é a crença messiânica ligada ao retorno de D. Sebastião.',
      answer: true,
      explanation: 'A crença, alimentada após a derrota de Alcácer Quibir, aparece na Mensagem.'
    },
  ],
  'por-litpt-prosa-contemporanea': [
    {
      type: 'mc',
      statement: 'Qual escritora portuguesa contemporânea tematiza memória e pós-colonialismo em seus romances?',
      correct: 'Lídia Jorge',
      wrong: ['Florbela Espanca', 'Noémia de Sousa', 'Cecília Meireles'],
      explanation: 'Lídia Jorge é romancista portuguesa que aborda memória e o legado colonial; as demais são poetisas de outros contextos.',
    },
    {
      type: 'tf',
      statement: 'António Lobo Antunes é romancista português contemporâneo, autor de O Manual dos Inquisidores.',
      answer: true,
      explanation: 'Lobo Antunes integra a prosa portuguesa atual, marcada por memória e história recente.',
    },
  ],
};

for (const skill of spec.skills) {
  const apps = APPS[skill.id];
  if (!apps) throw new Error(`apps ausentes para ${skill.id}`);
  skill.apps = apps;
}

export default spec;
