const spec = {
  discipline: 'portuguese',
  subject: 'leitura-e-interpretacao',
  orderIndex: 17,
  title: 'Leitura e interpretação de textos',
  description: 'Trilha completa de leitura e interpretação de textos, do básico ao intermediário.',
  context: 'Este tema estuda como localizar informações, inferir sentidos, reconhecer intenções e resolver questões de interpretação com apoio no texto.',
  resources: [
    { title: 'Wikipédia — Leitura', url: 'https://pt.wikipedia.org/wiki/Leitura', kind: 'article' },
    { title: 'Wikipédia — Texto', url: 'https://pt.wikipedia.org/wiki/Texto', kind: 'article' },
  ],
  skills: [
    {
      id: 'por-leit-tema',
      name: 'Tema e ideia central',
      description: 'Distinguir tema, assunto e ideia central de um texto.',
      order: 101,
      prerequisites: [],
      concepts: [
        ['Tema', 'assunto geral sobre o qual o texto trata', 'opinião específica que o autor defende sobre o assunto'],
        ['Assunto', 'conteúdo de que o texto fala de maneira ampla', 'conclusão que o autor tira ao final do texto'],
        ['Ideia central', 'ideia principal que organiza o texto em torno de si', 'detalhe periférico citado uma única vez'],
      ],
    },
    {
      id: 'por-leit-informacao-explicita',
      name: 'Informação explícita',
      description: 'Localizar informações diretamente ditas no texto.',
      order: 102,
      prerequisites: ['por-leit-tema'],
      concepts: [
        ['Informação explícita', 'informação declarada literalmente no texto', 'informação deduzida que o texto nunca afirma'],
        ['Localização no texto', 'busca de palavras-chave e trechos que respondem à pergunta', 'memorização do texto inteiro sem consulta'],
        ['Comando da questão', 'enunciado que delimita o que se pede na tarefa', 'alternativa que sempre repete o gabarito'],
      ],
    },
    {
      id: 'por-leit-inferencia',
      name: 'Inferência',
      description: 'Deduzir informações implícitas a partir de pistas textuais.',
      order: 103,
      prerequisites: ['por-leit-informacao-explicita'],
      concepts: [
        ['Inferência', 'conclusão obtida a partir de pistas do texto e de conhecimentos prévios', 'transcrição literal de uma frase do texto'],
        ['Dedução', 'raciocínio que parte do texto para uma conclusão necessária ou provável', 'chute aleatório sem vínculo com o texto'],
        ['Pressuposto', 'informação implícita tomada como dada pela própria formulação', 'informação que depende apenas da intenção oculta do autor'],
      ],
    },
    {
      id: 'por-leit-finalidade',
      name: 'Finalidade do texto',
      description: 'Reconhecer a intenção comunicativa predominante.',
      order: 104,
      prerequisites: ['por-leit-inferencia'],
      concepts: [
        ['Finalidade do texto', 'objetivo comunicativo que orienta o texto, como informar, convencer ou divertir', 'número de parágrafos que o texto contém'],
        ['Função comunicativa', 'papel que o texto cumpre na interação, como instruir ou criticar', 'classe gramatical da primeira palavra do texto'],
        ['Intenção do autor', 'efeito pretendido pelo enunciador, identificado por escolhas linguísticas', 'sentimento pessoal do leitor ao terminar a leitura'],
      ],
    },
    {
      id: 'por-leit-genero',
      name: 'Gênero discursivo',
      description: 'Relacionar características do texto a seu gênero e suporte.',
      order: 105,
      prerequisites: ['por-leit-finalidade'],
      concepts: [
        ['Gênero discursivo', 'forma relativamente estável de enunciado típica de uma situação social, como notícia ou receita', 'classe gramatical que organiza as palavras em orações'],
        ['Suporte', 'meio em que o texto circula, como jornal, site ou livro', 'autor que assina o texto'],
        ['Esfera de circulação', 'campo social em que o gênero atua, como jornalístico, escolar ou literário', 'número de linhas permitido pela prova'],
      ],
    },
    {
      id: 'por-leit-estrutura',
      name: 'Estrutura do texto',
      description: 'Analisar organização em parágrafos e marcadores gráficos.',
      order: 106,
      prerequisites: ['por-leit-genero'],
      concepts: [
        ['Estrutura textual', 'organização das partes que compõem o texto, como título, parágrafos e fecho', 'lista de palavras raras encontradas no texto'],
        ['Organização em parágrafos', 'divisão que agrupa ideias relacionadas em blocos', 'ordem alfabética obrigatória das frases'],
        ['Marcadores gráficos', 'recursos como títulos, negrito, listas e imagens que orientam a leitura', 'erros de impressão que devem ser ignorados'],
      ],
    },
    {
      id: 'por-leit-argumentacao',
      name: 'Argumentação no texto',
      description: 'Distinguir tese, argumento e evidência em textos opinativos.',
      order: 201,
      prerequisites: ['por-leit-estrutura'],
      concepts: [
        ['Tese no texto argumentativo', 'posição que o texto sustenta ao longo de sua argumentação', 'exemplo particular citado uma vez'],
        ['Argumento textual', 'razão apresentada para defender a tese', 'dado que contradiz a tese sem ser discutido'],
        ['Evidência', 'dado, exemplo ou fato que comprova um argumento', 'opinião sem fundamento que reforça o adversário'],
      ],
    },
    {
      id: 'por-leit-ironia-efeito',
      name: 'Ironia e efeito de sentido',
      description: 'Interpretar ironia e outros efeitos contextuais.',
      order: 202,
      prerequisites: ['por-leit-argumentacao'],
      concepts: [
        ['Ironia textual', 'sentido pretendido contrário ao literal, marcado pelo contexto', 'sentido literal sempre mantido em qualquer texto'],
        ['Efeito de sentido', 'impressão de significado produzida por escolhas linguísticas', 'regra ortográfica aplicada mecanicamente'],
        ['Inferência contextual', 'dedução baseada no entorno e no conhecimento compartilhado', 'leitura aleatória sem relação com o texto'],
      ],
    },
    {
      id: 'por-leit-coesao-lacunas',
      name: 'Coesão e lacunas',
      description: 'Reconhecer retomadas e conectivos em textos com lacunas.',
      order: 203,
      prerequisites: ['por-leit-ironia-efeito'],
      concepts: [
        ['Referência anafórica', 'retomada de termo anterior por pronome ou outro recurso', 'antecipação de termo ainda não mencionado'],
        ['Conector', 'elemento que expressa relação lógica entre partes do texto', 'substantivo que nomeia o tema do texto'],
        ['Lacuna coesiva', 'trecho omitido que precisa ser preenchido por retomada ou conexão', 'erro de ortografia que muda o sentido'],
      ],
    },
    {
      id: 'por-leit-intertexto',
      name: 'Intertextualidade',
      description: 'Reconhecer diálogos entre textos, paródia e paráfrase.',
      order: 204,
      prerequisites: ['por-leit-coesao-lacunas'],
      concepts: [
        ['Intertextualidade na leitura', 'referência ou diálogo de um texto com outro', 'texto escrito sem qualquer relação com outros textos'],
        ['Paráfrase', 'reformulação que mantém o sentido do texto de origem', 'imitação que inverte o sentido do texto de origem'],
        ['Paródia', 'retomada com transformação crítica ou humorística', 'cópia literal sem qualquer alteração'],
      ],
    },
    {
      id: 'por-leit-grafico-tabela',
      name: 'Gráficos e tabelas',
      description: 'Extrair dados de gráficos, tabelas e legendas.',
      order: 205,
      prerequisites: ['por-leit-intertexto'],
      concepts: [
        ['Dado em gráfico', 'valor representado visualmente por barras, linhas ou setores', 'opinião do autor sobre o tema do gráfico'],
        ['Legenda de gráfico', 'explicação dos símbolos e cores usados no gráfico', 'título obrigatório de todo parágrafo do texto'],
        ['Tendência', 'direção geral dos dados, como crescimento ou queda', 'valor exato de um único ponto isolado'],
      ],
    },
    {
      id: 'por-leit-comando',
      name: 'Comando da questão',
      description: 'Ler o enunciado e eliminar alternativas que fogem ao pedido.',
      order: 206,
      prerequisites: ['por-leit-grafico-tabela'],
      concepts: [
        ['Enunciado da questão', 'texto que define o que deve ser respondido', 'alternativa correta da questão'],
        ['Alternativa incorreta', 'opção que contradiz o texto, extrapola ou fica incompleta', 'opção que reproduz fielmente o texto'],
        ['Restrição do comando', 'limite imposto pelo enunciado, como a palavra exceto', 'tema geral da prova sem relação com a questão'],
      ],
    },
    {
      id: 'por-leit-pressuposicao',
      name: 'Pressuposto e subentendido',
      description: 'Diferenciar o que o texto pressupõe do que apenas sugere.',
      order: 207,
      prerequisites: ['por-leit-comando'],
      concepts: [
        ['Pressuposto', 'conteúdo implícito marcado por palavras como parou de ou ainda', 'informação afirmada literalmente no texto'],
        ['Subentendido', 'informação sugerida que depende do contexto e pode ser negada', 'informação obrigatória que não pode ser negada'],
        ['Marca linguística', 'palavra ou construção que sinaliza um implícito, como já não', 'figura de som que repete consoantes'],
      ],
    },
    {
      id: 'por-leit-eliminacao',
      name: 'Estratégia de eliminação',
      description: 'Eliminar alternativas por extrapolação, redução ou contradição.',
      order: 208,
      prerequisites: ['por-leit-pressuposicao'],
      concepts: [
        ['Eliminação de alternativas', 'descarte de opções incoerentes com o texto para chegar à correta', 'escolha final pela opção mais longa'],
        ['Extrapolação', 'conclusão que vai além do que o texto permite afirmar', 'resposta restrita ao que o texto diz'],
        ['Redução', 'resposta que restringe demais o sentido do texto', 'resposta que abrange todo o sentido do texto'],
      ],
    },
  ],
};

const APPS = {
  'por-leit-tema': [
    {
      type: 'mc',
      statement: 'No texto "A poluição dos rios urbanos: causas e soluções", o tema é:',
      correct: 'a poluição dos rios urbanos',
      wrong: ['a opinião de que as prefeituras são culpadas', 'o dado de que um rio tem 30 km', 'a conclusão de que a indústria polui mais'],
      explanation: 'Tema é o assunto geral; opiniões e dados particulares são o desenvolvimento que o autor faz dele.',
    },
    {
      type: 'tf',
      statement: 'A ideia central organiza o texto em torno de si, enquanto detalhes periféricos aparecem de passagem.',
      answer: true,
      explanation: 'A ideia central é o eixo do texto; detalhes ilustram sem organizar a argumentação.',
    },
  ],
  'por-leit-informacao-explicita': [
    {
      type: 'mc',
      statement: 'Leia: "A biblioteca abre de segunda a sexta, das 8h às 18h, e fecha aos sábados." Qual informação está explícita?',
      correct: 'A biblioteca fecha aos sábados.',
      wrong: ['A biblioteca tem mais de mil livros.', 'Os usuários preferem o turno da manhã.', 'A biblioteca foi reformada recentemente.'],
      explanation: 'Apenas a primeira informação está declarada literalmente; as demais não aparecem no texto.',
    },
    {
      type: 'tf',
      statement: 'Informação explícita é a que está declarada literalmente no texto, sem necessidade de dedução.',
      answer: true,
      explanation: 'O explícito está dito; o implícito exige inferência a partir de pistas.',
    },
  ],
  'por-leit-inferencia': [
    {
      type: 'mc',
      statement: 'Leia: "João pegou o guarda-chuva antes de sair." Pode-se inferir que:',
      correct: 'havia indícios de chuva ou tempo instável',
      wrong: ['João detesta chuva', 'o guarda-chuva era novo', 'João iria de bicicleta'],
      explanation: 'A inferência une a pista (pegar o guarda-chuva) ao conhecimento prévio (ele protege da chuva); as demais não se sustentam no texto.',
    },
    {
      type: 'tf',
      statement: 'A inferência é uma conclusão obtida a partir de pistas do texto e de conhecimentos prévios, e não a transcrição literal de uma frase.',
      answer: true,
      explanation: 'Inferir é ir além do dito, mas de modo sustentado pelo texto.',
    },
  ],
  'por-leit-finalidade': [
    {
      type: 'mc',
      statement: 'Um anúncio com "Tomem cuidado ao atravessar a rua" tem finalidade predominante de:',
      correct: 'alertar ou instruir, prevenindo o leitor',
      wrong: ['narrar uma história de acidente', 'convencer sobre a beleza da rua', 'divertir com humor'],
      explanation: 'O objetivo comunicativo do enunciado é a prevenção, típica de textos instrucionais e de alerta.',
    },
    {
      type: 'tf',
      statement: 'A intenção do autor se identifica por escolhas linguísticas, como o modo verbal e o tipo de texto, e não pelo sentimento do leitor.',
      answer: true,
      explanation: 'A análise parte do texto e de suas marcas, não da reação subjetiva de quem lê.',
    },
  ],
  'por-leit-genero': [
    {
      type: 'mc',
      statement: 'Qual conjunto de características corresponde à notícia?',
      correct: 'título chamativo, lead com o quê/quem/quando/onde e linguagem objetiva, em jornal ou site',
      wrong: ['instruções numeradas e lista de ingredientes, em embalagem', 'primeira pessoa, subjetividade e tom confessional, em diário', 'rimas e versos, em livro de poesia'],
      explanation: 'A notícia relata um fato atual de interesse público, com estrutura própria e circulação jornalística.',
    },
    {
      type: 'tf',
      statement: 'O suporte é o meio em que o texto circula, como jornal, site ou livro, e influencia sua forma.',
      answer: true,
      explanation: 'O mesmo gênero pode mudar conforme o suporte: uma notícia impressa difere de uma publicada em rede social.',
    },
  ],
  'por-leit-estrutura': [
    {
      type: 'mc',
      statement: 'Em um artigo de opinião com título, três parágrafos e assinatura, os marcadores gráficos que orientam a leitura são:',
      correct: 'título, divisão em parágrafos e assinatura',
      wrong: ['apenas o número de palavras', 'a lista de palavras raras', 'os erros de impressão'],
      explanation: 'Marcadores gráficos organizam visualmente o texto e guiam o leitor.',
    },
    {
      type: 'tf',
      statement: 'A divisão em parágrafos agrupa ideias relacionadas em blocos, facilitando a leitura.',
      answer: true,
      explanation: 'Cada parágrafo tende a desenvolver uma ideia principal, o que ajuda o leitor a acompanhar o texto.',
    },
  ],
  'por-leit-argumentacao': [
    {
      type: 'mc',
      statement: 'Em "As ciclovias devem ser ampliadas, pois reduzem acidentes e poluição", a tese é:',
      correct: 'as ciclovias devem ser ampliadas',
      wrong: ['os acidentes existem', 'a poluição é um problema', 'as bicicletas têm duas rodas'],
      explanation: 'A tese é a posição defendida; "reduzem acidentes e poluição" são os argumentos que a sustentam.',
    },
    {
      type: 'tf',
      statement: 'A evidência é o dado, exemplo ou fato que comprova um argumento, como uma estatística citada.',
      answer: true,
      explanation: 'Ela dá suporte concreto ao argumento, tornando-o verificável.',
    },
  ],
  'por-leit-ironia-efeito': [
    {
      type: 'mc',
      statement: 'Em uma crônica: "O prefeito, sempre tão pontual, chegou três horas atrasado e culpou o trânsito." O "sempre tão pontual" produz:',
      correct: 'ironia, já que o contexto mostra o contrário do elogio',
      wrong: ['elogio sincero à pontualidade', 'negação de que houvesse trânsito', 'hipérbole sem qualquer crítica'],
      explanation: 'O contraste entre o elogio aparente e o atraso evidente marca a ironia.',
    },
    {
      type: 'tf',
      statement: 'O efeito de sentido é a impressão de significado produzida por escolhas linguísticas do texto.',
      answer: true,
      explanation: 'Palavras, ordem, pontuação e entonação produzem efeitos como humor, crítica ou suspense.',
    },
  ],
  'por-leit-coesao-lacunas': [
    {
      type: 'mc',
      statement: 'Em "Comprei os ingressos. Entreguei-____ ao meu irmão", a lacuna se preenche com:',
      correct: '"os", retomando "os ingressos"',
      wrong: ['"lhe", retomando "os ingressos"', '"as", por causa de "ingressos" ser abstrato', '"se", por ser reflexivo'],
      explanation: 'O objeto direto é retomado pelo pronome "os"; como "ao meu irmão" já expressa o destinatário, "lhe" seria redundante.',
    },
    {
      type: 'tf',
      statement: 'Conectores expressam relações lógicas entre partes do texto, como adição, oposição ou conclusão.',
      answer: true,
      explanation: 'Eles orientam o encadeamento dos argumentos e das ideias.',
    },
  ],
  'por-leit-intertexto': [
    {
      type: 'mc',
      statement: 'Um poema moderno que retoma o soneto de Camões "Amor é fogo que arde sem se ver" com tom cômico realiza:',
      correct: 'paródia, retomada com transformação crítica ou humorística',
      wrong: ['paráfrase, reformulação que mantém o sentido', 'plágio, cópia sem indicação', 'citação direta obrigatória'],
      explanation: 'A paródia retoma o texto de origem transformando-o, muitas vezes com crítica ou humor.',
    },
    {
      type: 'tf',
      statement: 'A paráfrase reformula o texto de origem mantendo seu sentido, ao contrário da paródia, que o transforma com crítica ou humor.',
      answer: true,
      explanation: 'Paráfrase preserva o sentido; paródia o subverte ou transforma.',
    },
  ],
  'por-leit-grafico-tabela': [
    {
      type: 'mc',
      statement: 'Um gráfico de barras mostra vendas subindo de 10 para 30 entre janeiro e março. A tendência é:',
      correct: 'crescimento no período',
      wrong: ['queda no período', 'estabilidade total', 'impossível de ler por falta de legenda'],
      explanation: 'A tendência é a direção geral dos dados: os valores aumentam de janeiro a março.',
    },
    {
      type: 'tf',
      statement: 'A legenda explica os símbolos e cores usados no gráfico, e não é título de parágrafo do texto.',
      answer: true,
      explanation: 'A legenda é a chave de leitura visual do gráfico, tabela ou mapa.',
    },
  ],
  'por-leit-comando': [
    {
      type: 'mc',
      statement: 'Uma questão pede "o que NÃO se pode afirmar segundo o texto". A palavra "NÃO" indica que se deve:',
      correct: 'marcar a alternativa contrária ao texto, mesmo que três delas sejam verdadeiras',
      wrong: ['marcar a alternativa que o texto confirma', 'ignorar o texto e responder pela opinião', 'escolher a alternativa mais longa'],
      explanation: 'A restrição inverte o critério: três alternativas estarão de acordo com o texto, e a resposta é a que o contraria.',
    },
    {
      type: 'tf',
      statement: 'O enunciado delimita a tarefa, e restrições como "exceto", "não" e "incorreto" devem ser lidas com atenção.',
      answer: true,
      explanation: 'Ignorar a restrição do comando é um dos erros mais comuns em questões de interpretação.',
    },
  ],
  'por-leit-pressuposicao': [
    {
      type: 'mc',
      statement: 'Em "Ele parou de fumar", o pressuposto é:',
      correct: 'que ele fumava antes',
      wrong: ['que ele nunca fumou', 'que ele voltará a fumar', 'que fumar faz mal'],
      explanation: 'O verbo "parou de" pressupõe a ação anterior; o restante depende do contexto.',
    },
    {
      type: 'tf',
      statement: 'O subentendido depende do contexto e pode ser negado, ao contrário do pressuposto, tomado como dado pela formulação.',
      answer: true,
      explanation: 'O pressuposto está marcado na própria frase; o subentendido é uma sugestão contextual que o falante pode negar.',
    },
  ],
  'por-leit-eliminacao': [
    {
      type: 'mc',
      statement: 'Ao eliminar alternativas de uma questão sobre um texto, deve-se descartar:',
      correct: 'as que extrapolam, reduzem ou contradizem o texto',
      wrong: ['as que reproduzem fielmente o texto', 'as mais curtas em qualquer caso', 'as que citam palavras do texto'],
      explanation: 'Extrapolação, redução e contradição são os erros clássicos; citar o texto ou ser curta não é defeito por si.',
    },
    {
      type: 'tf',
      statement: 'Extrapolação é a alternativa que vai além do que o texto permite afirmar.',
      answer: true,
      explanation: 'Ela parece plausível, mas acrescenta conclusões que o texto não sustenta.',
    },
  ],
};

for (const skill of spec.skills) {
  const apps = APPS[skill.id];
  if (!apps) throw new Error(`apps ausentes para ${skill.id}`);
  skill.apps = apps;
}

export default spec;
