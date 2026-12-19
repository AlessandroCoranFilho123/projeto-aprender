const spec = {
  discipline: 'portuguese',
  subject: 'producao-textual-e-redacao',
  orderIndex: 16,
  title: 'Produção textual e redação',
  description: 'Trilha completa de produção textual, gêneros escolares e redação do ENEM, do básico ao intermediário.',
  context: 'Este tema estuda o planejamento, a escrita e a revisão de textos, com atenção especial à dissertação argumentativa e a outros gêneros cobrados na escola e no ENEM.',
  resources: [
    { title: 'Wikipédia — Redação', url: 'https://pt.wikipedia.org/wiki/Reda%C3%A7%C3%A3o', kind: 'article' },
    { title: 'Wikipédia — Exame Nacional do Ensino Médio', url: 'https://pt.wikipedia.org/wiki/Exame_Nacional_do_Ensino_M%C3%A9dio', kind: 'article' },
  ],
  skills: [
    {
      id: 'por-red-plano-texto',
      name: 'Estrutura do texto',
      description: 'Organizar um texto em introdução, desenvolvimento e conclusão.',
      order: 101,
      prerequisites: [],
      concepts: [
        ['Introdução', 'parte que situa o tema e anuncia a tese ou a direção do texto', 'parte que encerra o texto retomando tudo o que foi dito'],
        ['Desenvolvimento', 'parte em que os argumentos são explorados e sustentados', 'parte que apenas repete a tese sem acrescentar nada'],
        ['Conclusão', 'parte que retoma a discussão e fecha o raciocínio, podendo propor soluções', 'parte que introduz um tema novo sem relação com o texto'],
      ],
    },
    {
      id: 'por-red-paragrafo',
      name: 'Parágrafo',
      description: 'Construir parágrafos com tópico frasal e progressão.',
      order: 102,
      prerequisites: ['por-red-plano-texto'],
      concepts: [
        ['Parágrafo', 'bloco de texto organizado em torno de uma ideia principal', 'conjunto de frases sem relação de sentido entre si'],
        ['Tópico frasal', 'frase que anuncia a ideia central do parágrafo', 'frase final que cita a fonte bibliográfica'],
        ['Progressão', 'encadeamento que acrescenta informação ao longo do parágrafo', 'repetição da mesma ideia com palavras diferentes'],
      ],
    },
    {
      id: 'por-red-tese',
      name: 'Tese e argumento',
      description: 'Distinguir tese, argumento e conclusão em textos argumentativos.',
      order: 103,
      prerequisites: ['por-red-paragrafo'],
      concepts: [
        ['Tese', 'posição central que o texto defende e procura justificar', 'exemplo isolado que não expressa posição alguma'],
        ['Argumento', 'razão ou evidência usada para sustentar a tese', 'opinião contrária que o texto pretende refutar sem mencionar'],
        ['Conclusão', 'fechamento que decorre da discussão anterior', 'nova tese apresentada sem relação com os argumentos'],
      ],
    },
    {
      id: 'por-red-resumo',
      name: 'Resumo',
      description: 'Redigir resumos informativos fiéis ao texto-fonte.',
      order: 104,
      prerequisites: ['por-red-tese'],
      concepts: [
        ['Resumo', 'texto breve que conserva as ideias principais do original sem comentários pessoais', 'crítica avaliativa que acrescenta opiniões do leitor ao original'],
        ['Ideia principal', 'informação central que sustenta a organização do texto-fonte', 'detalhe ilustrativo dispensável para a compreensão global'],
        ['Fidelidade ao original', 'manutenção do sentido do texto resumido, sem distorção', 'liberdade para mudar dados e conclusões do autor'],
      ],
    },
    {
      id: 'por-red-carta',
      name: 'Carta',
      description: 'Diferenciar carta pessoal, carta formal e seus elementos.',
      order: 105,
      prerequisites: ['por-red-resumo'],
      concepts: [
        ['Carta pessoal', 'gênero dirigido a alguém próximo, com tom informal e marcas de subjetividade', 'documento oficial que segue fórmulas rígidas de tratamento'],
        ['Carta formal', 'gênero dirigido a instituições ou desconhecidos, com tratamento cerimonioso', 'mensagem breve enviada apenas a amigos íntimos'],
        ['Fórmula de saudação', 'expressão de abertura como Prezado senhor ou Querida amiga', 'assinatura final que identifica o remetente'],
      ],
    },
    {
      id: 'por-red-resenha',
      name: 'Resenha',
      description: 'Escrever resenhas que descrevem e avaliam uma obra.',
      order: 201,
      prerequisites: ['por-red-carta'],
      concepts: [
        ['Resenha', 'texto que apresenta uma obra e a comenta criticamente', 'mero resumo neutro sem posição do autor'],
        ['Referência da obra', 'identificação de autor, título e contexto da obra resenhada', 'opinião pessoal sobre o valor da obra'],
        ['Posição do resenhista', 'avaliação fundamentada da obra com critérios explícitos', 'lista de palavras-chave sem comentário'],
      ],
    },
    {
      id: 'por-red-dissertativo-argumentativo',
      name: 'Dissertação argumentativa',
      description: 'Estruturar uma dissertação argumentativa com tese e defesa.',
      order: 202,
      prerequisites: ['por-red-resenha'],
      concepts: [
        ['Dissertação argumentativa', 'gênero que defende uma tese por meio de argumentos e conclusão', 'gênero narrativo que conta uma história em primeira pessoa'],
        ['Introdução com tese', 'abertura que contextualiza o tema e expõe a posição defendida', 'parágrafo único que apenas lista exemplos sem posição'],
        ['Defesa da tese', 'desenvolvimento de razões e evidências que sustentam a posição', 'troca de tese no meio do texto sem justificativa'],
      ],
    },
    {
      id: 'por-red-enem-estrutura',
      name: 'Redação do ENEM',
      description: 'Aplicar as competências e a proposta de intervenção da redação do ENEM.',
      order: 203,
      prerequisites: ['por-red-dissertativo-argumentativo'],
      concepts: [
        ['Competências do ENEM', 'critérios de avaliação da redação, como domínio da norma, repertório e proposta de intervenção', 'notas dadas apenas pelo número de linhas escritas'],
        ['Proposta de intervenção', 'sugestão de ação que enfrenta o problema discutido, com agente, ação e finalidade', 'repetição da tese já apresentada na introdução'],
        ['Agente da intervenção', 'quem executa a ação proposta, como o Ministério da Educação', 'tema geral do texto sem relação com a solução'],
      ],
    },
    {
      id: 'por-red-argumentacao',
      name: 'Tipos de argumentação',
      description: 'Escolher estratégias de argumentação conforme o objetivo.',
      order: 204,
      prerequisites: ['por-red-enem-estrutura'],
      concepts: [
        ['Argumento de autoridade', 'apoio em fonte reconhecida ou especialista para sustentar a tese', 'opinião anônima sem credibilidade apresentada como prova'],
        ['Exemplificação', 'uso de casos concretos para ilustrar e sustentar o argumento', 'enumeração de ideias sem qualquer exemplo'],
        ['Contra-argumento', 'objeção ao próprio argumento, refutada em seguida', 'abandono da tese para adotar a posição contrária'],
      ],
    },
    {
      id: 'por-red-repertorio',
      name: 'Repertório sociocultural',
      description: 'Selecionar e usar repertório legitimado de forma produtiva.',
      order: 205,
      prerequisites: ['por-red-argumentacao'],
      concepts: [
        ['Repertório sociocultural', 'conhecimento externo, como dados, obras e fatos históricos, usado no texto', 'citação de frase genérica sem autoria e sem relação com o tema'],
        ['Repertório legitimado', 'repertório pertinente ao tema e associado à argumentação', 'repertório apenas decorado que não dialoga com a tese'],
        ['Uso produtivo', 'integração do repertório como argumento, explicado pelo autor', 'exibição de citação sem explicação nem conexão com o tema'],
      ],
    },
    {
      id: 'por-red-conectivos',
      name: 'Coesão e conectivos',
      description: 'Ligar parágrafos e ideias com conectivos adequados.',
      order: 206,
      prerequisites: ['por-red-repertorio'],
      concepts: [
        ['Conectivo', 'palavra ou expressão que articula ideias, como portanto e além disso', 'expressão que apenas repete o título do texto'],
        ['Coesão referencial', 'retomada de termos por pronomes, sinônimos ou elipse', 'ligação entre ideias feita apenas por adversativas'],
        ['Coesão sequencial', 'encadeamento lógico-temporal entre partes do texto', 'repetição de parágrafos idênticos'],
      ],
    },
    {
      id: 'por-red-relatorio',
      name: 'Relatório',
      description: 'Escrever relatórios objetivos sobre atividades realizadas.',
      order: 207,
      prerequisites: ['por-red-conectivos'],
      concepts: [
        ['Relatório', 'gênero que descreve atividades, resultados e conclusões de forma organizada', 'texto literário que explora emoções em linguagem figurada'],
        ['Descrição de atividades', 'registro do que foi feito, quando e por quem', 'opinião subjetiva sem qualquer registro do realizado'],
        ['Objetividade', 'uso de linguagem impessoal e factual nos relatórios', 'uso de exclamações e adjetivos emotivos em cada frase'],
      ],
    },
    {
      id: 'por-red-revisao',
      name: 'Revisão textual',
      description: 'Revisar e editar textos em busca de clareza e adequação.',
      order: 208,
      prerequisites: ['por-red-relatorio'],
      concepts: [
        ['Revisão textual', 'leitura crítica do texto para corrigir problemas de sentido, gramática e estrutura', 'reescrita aleatória que altera o tema sem justificativa'],
        ['Edição', 'ajuste de frases, parágrafos e vocabulário para melhorar o texto', 'publicação do texto sem qualquer leitura posterior'],
        ['Adequação da linguagem', 'ajuste do registro ao gênero, ao público e à situação', 'uso do mesmo registro em todos os gêneros possíveis'],
      ],
    },
    {
      id: 'por-red-citacao',
      name: 'Citação e referência',
      description: 'Integrar citações diretas e indiretas com referência adequada.',
      order: 209,
      prerequisites: ['por-red-revisao'],
      concepts: [
        ['Citação direta', 'transcrição literal da fala de outro autor, geralmente entre aspas', 'reformulação do texto alheio sem indicar a fonte'],
        ['Citação indireta', 'paráfrase da ideia de outro autor mantendo o sentido original', 'opinião própria apresentada como se fosse do autor citado'],
        ['Referência bibliográfica', 'identificação de autor, obra e dados de publicação de uma fonte', 'frase de efeito sem indicação de autoria'],
      ],
    },
  ],
};

const APPS = {
  'por-red-plano-texto': [
    {
      type: 'mc',
      statement: 'Qual sequência corresponde à estrutura básica da dissertação escolar?',
      correct: 'introdução, desenvolvimento e conclusão',
      wrong: ['conclusão, introdução e desenvolvimento', 'narrador, personagens e enredo', 'título, epígrafe e bibliografia'],
      explanation: 'A dissertação se organiza em introdução (tema e tese), desenvolvimento (argumentos) e conclusão (fechamento).',
    },
    {
      type: 'tf',
      statement: 'A introdução situa o tema e anuncia a tese; a conclusão retoma a discussão e fecha o raciocínio.',
      answer: true,
      explanation: 'São funções complementares: abertura com posição e fechamento que retoma o percurso.',
    },
  ],
  'por-red-paragrafo': [
    {
      type: 'mc',
      statement: 'Em "A leitura é essencial. Primeiro, amplia o vocabulário. Além disso, desenvolve a empatia. Por fim, melhora a escrita.", o tópico frasal é:',
      correct: '"A leitura é essencial."',
      wrong: ['"Primeiro, amplia o vocabulário."', '"Além disso, desenvolve a empatia."', '"Por fim, melhora a escrita."'],
      explanation: 'O tópico frasal anuncia a ideia central que os demais períodos desenvolvem.',
    },
    {
      type: 'tf',
      statement: 'Um parágrafo bem construído gira em torno de uma ideia principal e progride com informações que a sustentam.',
      answer: true,
      explanation: 'Unidade de ideia e progressão são as marcas do parágrafo eficiente.',
    },
  ],
  'por-red-tese': [
    {
      type: 'mc',
      statement: 'Em um texto que defende o transporte público gratuito, a tese é:',
      correct: 'a posição central de que o transporte deve ser gratuito',
      wrong: ['o dado isolado de que um ônibus leva 80 pessoas', 'a citação de um especialista sobre mobilidade', 'o exemplo de uma cidade que já testou o modelo'],
      explanation: 'A tese é a posição defendida; dados, citações e exemplos são argumentos que a sustentam.',
    },
    {
      type: 'tf',
      statement: 'O argumento é a razão ou evidência usada para sustentar a tese.',
      answer: true,
      explanation: 'Tese é o que se defende; argumento é o que se usa para justificar essa defesa.',
    },
  ],
  'por-red-resumo': [
    {
      type: 'mc',
      statement: 'Um bom resumo informativo deve:',
      correct: 'conservar as ideias principais do original, sem comentários pessoais',
      wrong: ['acrescentar críticas ao texto original', 'copiar integralmente o original com outras palavras', 'trocar as conclusões do autor pelas do leitor'],
      explanation: 'O resumo reduz o texto-fonte preservando suas ideias centrais, sem avaliação do resumidor.',
    },
    {
      type: 'tf',
      statement: 'A fidelidade ao original exige manter o sentido do texto-fonte, sem distorcer dados e conclusões.',
      answer: true,
      explanation: 'Resumir é condensar, não alterar: dados e conclusões do autor devem ser preservados.',
    },
  ],
  'por-red-carta': [
    {
      type: 'mc',
      statement: 'Em uma carta formal dirigida a uma instituição, é adequado o início:',
      correct: '"Prezados senhores," com tratamento cerimonioso',
      wrong: ['"Oi, gente!" com gírias', '"Querido amigo," com intimidade', '"Fala, diretor!" com tom coloquial'],
      explanation: 'A carta formal exige tratamento cerimonioso e fórmulas de saudação adequadas ao destinatário institucional.',
    },
    {
      type: 'tf',
      statement: 'A carta pessoal costuma ter tom informal e marcas de subjetividade, ao contrário da carta formal.',
      answer: true,
      explanation: 'O registro se ajusta ao destinatário: próximo e afetivo na pessoal, cerimonioso na formal.',
    },
  ],
  'por-red-resenha': [
    {
      type: 'mc',
      statement: 'Uma resenha se distingue de um resumo porque:',
      correct: 'apresenta a obra e a comenta criticamente, com posição fundamentada',
      wrong: ['apenas reduz o texto original sem avaliação', 'copia trechos da obra sem qualquer referência', 'é sempre escrita em primeira pessoa do plural'],
      explanation: 'A resenha descreve e avalia; o resumo apenas condensa.',
    },
    {
      type: 'tf',
      statement: 'A referência da obra resenhada identifica autor, título e contexto, e é diferente da opinião do resenhista.',
      answer: true,
      explanation: 'Referência é informação objetiva; posição do resenhista é a avaliação fundamentada.',
    },
  ],
  'por-red-dissertativo-argumentativo': [
    {
      type: 'mc',
      statement: 'Qual parágrafo funciona melhor como introdução com tese?',
      correct: '"O uso excessivo de telas por crianças é um problema de saúde pública que exige limites familiares e escolares."',
      wrong: ['"As telas existiram em vários tamanhos e modelos."', '"Primeiro, falarei de alguns exemplos; depois, de outros."', '"Conclui-se, portanto, que o tema é polêmico."'],
      explanation: 'A introdução com tese contextualiza o tema e expõe a posição que será defendida.',
    },
    {
      type: 'tf',
      statement: 'A defesa da tese se faz no desenvolvimento, com razões e evidências que sustentam a posição.',
      answer: true,
      explanation: 'O desenvolvimento explora argumentos; a introdução apenas anuncia a tese.',
    },
  ],
  'por-red-enem-estrutura': [
    {
      type: 'mc',
      statement: 'A proposta de intervenção completa na redação do ENEM deve conter:',
      correct: 'agente, ação, meio ou modo e finalidade, ligados ao problema discutido',
      wrong: ['apenas a repetição da tese inicial', 'somente uma citação de autor famoso', 'uma narrativa pessoal sem relação com o tema'],
      explanation: 'A intervenção propõe uma solução articulada ao tema, com elementos que a tornem viável e concreta.',
    },
    {
      type: 'tf',
      statement: 'As competências do ENEM avaliam, entre outros, domínio da norma, repertório e proposta de intervenção.',
      answer: true,
      explanation: 'As competências cobrem norma culta, compreensão do tema, argumentação, coesão e proposta de intervenção.',
    },
  ],
  'por-red-argumentacao': [
    {
      type: 'mc',
      statement: 'Ao citar um estudo de pesquisadores para sustentar uma opinião, usa-se:',
      correct: 'argumento de autoridade',
      wrong: ['contra-argumento refutado', 'exemplificação sem dados', 'eufemismo'],
      explanation: 'O argumento de autoridade se apoia em fonte reconhecida ou especialista.',
    },
    {
      type: 'tf',
      statement: 'No contra-argumento, o autor levanta uma objeção à própria posição e em seguida a refuta.',
      answer: true,
      explanation: 'Antecipar e refutar objeções fortalece a argumentação, mostrando que ela considerou o outro lado.',
    },
  ],
  'por-red-repertorio': [
    {
      type: 'mc',
      statement: 'Qual uso de repertório é mais produtivo em uma redação sobre mobilidade urbana?',
      correct: 'citar dados do IBGE sobre tempo de deslocamento e explicar como sustentam a tese',
      wrong: ['citar uma frase famosa sem relação com o tema', 'decorar uma lista de filósofos sem explicar', 'contar uma história pessoal sem vínculo com o problema'],
      explanation: 'O repertório legitimado é pertinente ao tema e está associado à argumentação, explicado pelo autor.',
    },
    {
      type: 'tf',
      statement: 'O repertório legitimado é pertinente ao tema e está associado à argumentação, em vez de apenas decorado.',
      answer: true,
      explanation: 'Não basta citar: é preciso integrar o conhecimento externo ao raciocínio do texto.',
    },
  ],
  'por-red-conectivos': [
    {
      type: 'mc',
      statement: 'Em "O projeto economiza água; ____, muitos ainda o ignoram", o conectivo adequado é:',
      correct: '"contudo", de oposição',
      wrong: ['"portanto", de conclusão', '"além disso", de adição', '"por exemplo", de exemplificação'],
      explanation: 'A relação entre economizar água e ser ignorado é de contraste, expressa por "contudo".',
    },
    {
      type: 'tf',
      statement: 'A coesão referencial retoma termos por pronomes, sinônimos ou elipse, evitando repetições desnecessárias.',
      answer: true,
      explanation: 'A retomada por diferentes recursos mantém o texto ligado e evita repetição.',
    },
  ],
  'por-red-relatorio': [
    {
      type: 'mc',
      statement: 'Um relatório de estágio deve conter, sobretudo:',
      correct: 'descrição objetiva das atividades, resultados e conclusões',
      wrong: ['poema lírico sobre as emoções do estagiário', 'opiniões sem registro do que foi feito', 'diálogo ficcional entre personagens'],
      explanation: 'O relatório organiza o que foi realizado, os resultados e as conclusões, com linguagem objetiva.',
    },
    {
      type: 'tf',
      statement: 'A objetividade, com linguagem impessoal e factual, é uma marca dos relatórios.',
      answer: true,
      explanation: 'Relatórios descrevem atividades e dados, não emoções; por isso evitam exclamações e adjetivos emotivos.',
    },
  ],
  'por-red-revisao': [
    {
      type: 'mc',
      statement: 'Na revisão de "Os aluno que estudou passaram", a correção adequada é:',
      correct: '"Os alunos que estudaram passaram"',
      wrong: ['"Os aluno que estudou passou"', '"Os alunos que estudou passaram"', '"O alunos que estudaram passou"'],
      explanation: 'Há concordância do artigo e do verbo com "alunos" (plural) e da oração relativa com "os alunos": estudaram.',
    },
    {
      type: 'tf',
      statement: 'A adequação da linguagem consiste em ajustar o registro ao gênero, ao público e à situação.',
      answer: true,
      explanation: 'O mesmo conteúdo pede registros diferentes em um ofício, uma crônica ou uma mensagem íntima.',
    },
  ],
  'por-red-citacao': [
    {
      type: 'mc',
      statement: 'Em "Como afirma Freire (1996, p. 25), "ensinar não é transferir conhecimento"", usa-se:',
      correct: 'citação direta, literal e entre aspas, com referência',
      wrong: ['citação indireta, parafraseada', 'plágio, por não indicar fonte', 'resenha crítica da obra'],
      explanation: 'A citação direta transcreve as palavras do autor entre aspas e indica a fonte.',
    },
    {
      type: 'tf',
      statement: 'A citação indireta reformula a ideia do autor com nossas palavras, mantendo o sentido original e indicando a fonte.',
      answer: true,
      explanation: 'A paráfrase fiel, com referência, distingue-se do plágio pela atribuição da ideia ao autor.',
    },
  ],
};

for (const skill of spec.skills) {
  const apps = APPS[skill.id];
  if (!apps) throw new Error(`apps ausentes para ${skill.id}`);
  skill.apps = apps;
}

export default spec;
