const spec = {
  discipline: 'portuguese',
  subject: 'semantica-e-pragmatica',
  orderIndex: 18,
  title: 'Semântica e pragmática',
  description: 'Trilha completa de semântica e pragmática do português, do básico ao intermediário.',
  context: 'Este tema estuda o significado das palavras e dos enunciados e o modo como o contexto e o uso determinam a interpretação.',
  resources: [
    { title: 'Wikipédia — Semântica', url: 'https://pt.wikipedia.org/wiki/Sem%C3%A2ntica', kind: 'article' },
    { title: 'Wikipédia — Pragmática', url: 'https://pt.wikipedia.org/wiki/Pragm%C3%A1tica', kind: 'article' },
  ],
  skills: [
    {
      id: 'por-sep-significado',
      name: 'Significado literal e figurado',
      description: 'Distinguir sentido literal de sentido figurado pelo contexto.',
      order: 101,
      prerequisites: [],
      concepts: [
        ['Significado literal', 'sentido básico e denotativo de uma palavra ou expressão', 'sentido figurado criado pelo contexto poético'],
        ['Significado figurado', 'sentido transferido por analogia, como em pé da montanha', 'sentido dicionarizado sem qualquer deslocamento'],
        ['Contexto', 'entorno linguístico e situacional que orienta a interpretação', 'lista de sinônimos sem relação com o uso'],
      ],
    },
    {
      id: 'por-sep-hiponimia',
      name: 'Relações de sentido entre palavras',
      description: 'Reconhecer hiperônimos, hipônimos e cohipônimos.',
      order: 102,
      prerequisites: ['por-sep-significado'],
      concepts: [
        ['Hipônimo', 'termo de sentido mais específico dentro de uma categoria, como rosa em relação a flor', 'termo de sentido mais geral que abrange outros, como flor'],
        ['Hiperônimo', 'termo de sentido mais amplo que inclui outros, como flor em relação a rosa', 'termo mais específico que está contido em outro'],
        ['Cohipônimo', 'termos do mesmo nível que compartilham um hiperônimo, como rosa e margarida', 'palavra com sentido oposto a outra'],
      ],
    },
    {
      id: 'por-sep-deixis',
      name: 'Dêixis',
      description: 'Identificar elementos que só se explicam pela situação da fala.',
      order: 103,
      prerequisites: ['por-sep-hiponimia'],
      concepts: [
        ['Dêixis pessoal', 'referência aos participantes do discurso, como eu e você', 'referência a um lugar distante do discurso'],
        ['Dêixis espacial (aqui/lá)', 'referência a lugares relativos à situação de fala, como aqui e lá', 'referência temporal a um fato passado'],
        ['Dêixis temporal', 'referência a momentos relativos ao ato de fala, como hoje e amanhã', 'referência a pessoas do discurso'],
      ],
    },
    {
      id: 'por-sep-atos-de-fala',
      name: 'Atos de fala',
      description: 'Diferenciar o que se diz, o que se faz e o efeito produzido.',
      order: 104,
      prerequisites: ['por-sep-deixis'],
      concepts: [
        ['Ato locucionário (o que se diz)', 'produção do enunciado com seu conteúdo proposicional', 'efeito emocional causado no ouvinte'],
        ['Ato ilocucionário (o que se faz)', 'ação realizada ao dizer algo, como prometer, pedir ou avisar', 'conteúdo literal da frase sem intenção'],
        ['Ato perlocucionário', 'efeito produzido no interlocutor pela fala, como convencer ou assustar', 'regra gramatical que organiza a frase'],
      ],
    },
    {
      id: 'por-sep-implicatura',
      name: 'Implicatura',
      description: 'Distinguir implicaturas, pressuposições e subentendidos.',
      order: 105,
      prerequisites: ['por-sep-atos-de-fala'],
      concepts: [
        ['Implicatura', 'sentido sugerido pela situação e que pode ser cancelado sem contradição', 'informação que o enunciado pressupõe obrigatoriamente'],
        ['Pressuposição', 'conteúdo implícito que se mantém mesmo sob negação', 'informação cancelável conforme a vontade do falante'],
        ['Subentendido', 'insinuação intencional que o falante pode negar ter dito', 'dedução lógica obrigatória de qualquer enunciado'],
      ],
    },
    {
      id: 'por-sep-relacoes-sentido',
      name: 'Paráfrase, contradição e acarretamento',
      description: 'Relacionar enunciados por equivalência, contradição ou consequência.',
      order: 106,
      prerequisites: ['por-sep-implicatura'],
      concepts: [
        ['Paráfrase (equivalência de sentido)', 'relação de equivalência de sentido entre enunciados', 'relação em que um enunciado nega o outro'],
        ['Contradição', 'relação em que dois enunciados não podem ser verdadeiros ao mesmo tempo', 'relação em que um enunciado implica o outro'],
        ['Acarretamento', 'relação em que a verdade de um enunciado garante a de outro', 'relação de oposição entre antônimos'],
      ],
    },
    {
      id: 'por-sep-maximas-grice',
      name: 'Máximas conversacionais',
      description: 'Reconhecer as máximas de Grice em diálogos.',
      order: 201,
      prerequisites: ['por-sep-relacoes-sentido'],
      concepts: [
        ['Máxima da quantidade', 'fornecer a informação necessária, nem mais nem menos', 'falar o máximo possível sem se importar com relevância'],
        ['Máxima da qualidade', 'dizer apenas o que se acredita ser verdadeiro e justificado', 'falar sempre em tom figurado para esconder fatos'],
        ['Máxima da relevância', 'contribuir com informação pertinente ao assunto', 'mudar de assunto sem motivo a cada frase'],
      ],
    },
    {
      id: 'por-sep-principio-cooperacao',
      name: 'Princípio da cooperação',
      description: 'Interpretar quebras intencionais das máximas.',
      order: 202,
      prerequisites: ['por-sep-maximas-grice'],
      concepts: [
        ['Princípio da cooperação', 'pressuposto de que os interlocutores colaboram para a comunicação', 'regra que obriga a concordar com todas as opiniões alheias'],
        ['Quebra intencional', 'violação de uma máxima para gerar sentido adicional, como a ironia', 'erro gramatical que impede a compreensão'],
        ['Ironia conversacional', 'dizer o contrário do que se acredita para criticar ou brincar', 'afirmação sempre sincera sobre o fato'],
      ],
    },
    {
      id: 'por-sep-referencia',
      name: 'Referência e sentido',
      description: 'Diferenciar sentido, referente e expressão referencial.',
      order: 203,
      prerequisites: ['por-sep-principio-cooperacao'],
      concepts: [
        ['Referente', 'objeto do mundo a que a expressão remete em um contexto', 'significado conceitual independente do mundo'],
        ['Sentido', 'conteúdo conceitual que permite identificar o referente', 'objeto físico apontado pelo dedo'],
        ['Expressão referencial', 'termo usado para identificar um ser, como o primeiro presidente do Brasil', 'conector que liga duas orações'],
      ],
    },
    {
      id: 'por-sep-vagueza',
      name: 'Vagueza e ambiguidade',
      description: 'Distinguir vagueza de ambiguidade lexical e polissemia.',
      order: 204,
      prerequisites: ['por-sep-referencia'],
      concepts: [
        ['Vagueza', 'falta de limites precisos do sentido, como em alto ou jovem', 'duas leituras possíveis bem definidas para a mesma frase'],
        ['Polissemia', 'mesma palavra com vários sentidos relacionados, como boca da pessoa e do rio', 'palavras diferentes com escrita e som iguais'],
        ['Ambiguidade lexical', 'palavra que admite mais de uma interpretação no contexto', 'frase com sentido único e preciso'],
      ],
    },
    {
      id: 'por-sep-variedade',
      name: 'Registro, dialeto e socioleto',
      description: 'Relacionar usos linguísticos a grupos e situações.',
      order: 205,
      prerequisites: ['por-sep-vagueza'],
      concepts: [
        ['Registro e formalidade', 'nível de formalidade adequado à situação comunicativa', 'variedade regional ligada a um território específico'],
        ['Dialeto regional', 'variedade regional de uma língua', 'modo formal de escrever documentos oficiais'],
        ['Socioleto', 'variedade associada a um grupo social', 'norma gramatical escrita única e universal'],
      ],
    },
    {
      id: 'por-sep-signo',
      name: 'Signo linguístico',
      description: 'Explicar significante, significado e arbitrariedade.',
      order: 206,
      prerequisites: ['por-sep-variedade'],
      concepts: [
        ['Significante', 'forma material do signo, sonora ou escrita', 'conceito imaterial associado ao signo'],
        ['Significado', 'conceito imaterial associado ao significante', 'objeto físico a que o signo se refere'],
        ['Arbitrariedade', 'ausência de relação natural entre significante e significado', 'relação obrigatória de imitação entre som e objeto'],
      ],
    },
    {
      id: 'por-sep-lingua-linguagem',
      name: 'Língua, linguagem e discurso',
      description: 'Diferenciar capacidade de linguagem, sistema e uso.',
      order: 207,
      prerequisites: ['por-sep-signo'],
      concepts: [
        ['Linguagem', 'capacidade humana de representar e comunicar por signos', 'sistema específico de uma comunidade, como o português'],
        ['Língua', 'sistema de signos compartilhado por uma comunidade linguística', 'uso individual concreto do sistema em uma situação'],
        ['Discurso', 'uso da língua em contexto, com interlocutores e intenções', 'conjunto fixo de regras gramaticais independentes do uso'],
      ],
    },
    {
      id: 'por-sep-uso-mudanca',
      name: 'Mudança de sentido',
      description: 'Reconhecer mudanças semânticas e neologias de sentido.',
      order: 208,
      prerequisites: ['por-sep-lingua-linguagem'],
      concepts: [
        ['Mudança de sentido', 'deslocamento histórico do significado de uma palavra, como em salário e sal', 'regra ortográfica que fixa a escrita das palavras'],
        ['Neologia semântica', 'criação de um sentido novo para uma palavra já existente', 'invenção de uma palavra totalmente nova por derivação'],
        ['Metáfora lexicalizada', 'metáfora incorporada ao léxico, como em cabeça do prego', 'comparação poética original que nunca se fixa no léxico'],
      ],
    },
  ],
};

const APPS = {
  'por-sep-significado': [
    {
      type: 'mc',
      statement: 'Em "Ele é um leão nas negociações", "leão" está em sentido:',
      correct: 'figurado, por analogia com a força do animal',
      wrong: ['literal, pois se refere a um animal real', 'dicionarizado, sem deslocamento de sentido', 'ambíguo, sem relação com o contexto'],
      explanation: 'O contexto transfere traços do animal (força, ferocidade) ao comportamento humano, o que caracteriza o sentido figurado.',
    },
    {
      type: 'tf',
      statement: 'O contexto orienta a interpretação: em "pé da montanha", "pé" tem sentido figurado, não anatômico.',
      answer: true,
      explanation: 'A combinação com "montanha" indica a base do relevo, por analogia com a parte inferior do corpo.',
    },
  ],
  'por-sep-hiponimia': [
    {
      type: 'mc',
      statement: 'Em relação a "flor", a palavra "rosa" é:',
      correct: 'hipônimo, termo mais específico dentro da categoria',
      wrong: ['hiperônimo, termo mais geral', 'cohipônimo de "flor"', 'antônimo de "flor"'],
      explanation: 'O hipônimo está contido no hiperônimo: rosa é uma flor.',
    },
    {
      type: 'tf',
      statement: '"Rosa" e "margarida" são cohipônimos, pois compartilham o hiperônimo "flor".',
      answer: true,
      explanation: 'Cohipônimos ocupam o mesmo nível de especificidade sob um mesmo hiperônimo.',
    },
  ],
  'por-sep-deixis': [
    {
      type: 'mc',
      statement: 'Em "Eu chego aí amanhã", os termos que dependem da situação de fala são:',
      correct: '"eu" (pessoal), "aí" (espacial) e "amanhã" (temporal)',
      wrong: ['"chego" apenas, pois é verbo', '"eu" e "chego" apenas', 'nenhum termo depende do contexto'],
      explanation: 'Dêiticos remetem aos participantes, ao lugar e ao momento do ato de fala.',
    },
    {
      type: 'tf',
      statement: 'A dêixis temporal marca momentos relativos ao ato de fala, como "hoje" e "amanhã".',
      answer: true,
      explanation: '"Hoje" e "amanhã" só têm valor quando se sabe quando o enunciado foi produzido.',
    },
  ],
  'por-sep-atos-de-fala': [
    {
      type: 'mc',
      statement: 'Ao dizer "Prometo entregar o trabalho amanhã", a promessa é o:',
      correct: 'ato ilocucionário, ação realizada ao dizer',
      wrong: ['ato perlocucionário, efeito no ouvinte', 'ato locucionário, apenas o conteúdo literal', 'pressuposição do enunciado'],
      explanation: 'Prometer é uma ação feita pelo próprio ato de dizer, o que caracteriza o ilocucionário.',
    },
    {
      type: 'tf',
      statement: 'Se a fala "Está frio aqui" faz alguém fechar a janela, fechar a janela é o efeito perlocucionário.',
      answer: true,
      explanation: 'O perlocucionário é o efeito produzido no interlocutor, como convencer, assustar ou levar a uma ação.',
    },
  ],
  'por-sep-implicatura': [
    {
      type: 'mc',
      statement: 'Em "A: Vamos jantar? B: Estou sem dinheiro", a resposta sugere que B não pode ir. Essa sugestão é:',
      correct: 'implicatura, pois é sugerida sem ser dita e pode ser cancelada',
      wrong: ['pressuposição obrigatória, que se mantém sob negação', 'contradição lógica entre os enunciados', 'dêixis espacial'],
      explanation: 'A implicatura nasce do contexto e pode ser desfeita ("mas eu pago com o cartão"), diferentemente da pressuposição.',
    },
    {
      type: 'tf',
      statement: 'A pressuposição se mantém mesmo sob negação: em "Ele parou de mentir" e "Ele não parou de mentir", pressupõe-se que mentia antes.',
      answer: true,
      explanation: 'A negação atinge o conteúdo afirmado, não o pressuposto.',
    },
  ],
  'por-sep-relacoes-sentido': [
    {
      type: 'mc',
      statement: 'Os enunciados "O cachorro correu" e "O cão correu" mantêm relação de:',
      correct: 'paráfrase, equivalência de sentido',
      wrong: ['contradição, pois não podem ser verdadeiros ao mesmo tempo', 'acarretamento, pois um garante o outro pela ordem', 'antonímia'],
      explanation: '"Cachorro" e "cão" são sinônimos no contexto, e os enunciados dizem o mesmo.',
    },
    {
      type: 'tf',
      statement: '"Ele comprou um carro" acarreta "Ele adquiriu um veículo", pois a verdade do primeiro garante a do segundo.',
      answer: true,
      explanation: 'O acarretamento é a relação em que não se pode ter o primeiro verdadeiro e o segundo falso.',
    },
  ],
  'por-sep-maximas-grice': [
    {
      type: 'mc',
      statement: 'Na conversa "A: Você viu meu livro? B: Está na estante, na segunda prateleira, encostado no romance azul que comprei em 2019, quando eu morava em Recife...", o excesso de detalhes viola principalmente:',
      correct: 'a máxima da quantidade',
      wrong: ['a máxima da qualidade', 'a máxima da relevância apenas', 'nenhuma máxima'],
      explanation: 'Fala-se mais do que o necessário, ferindo a quantidade; o núcleo relevante estava no início da resposta.',
    },
    {
      type: 'tf',
      statement: 'Segundo a máxima da qualidade, deve-se dizer apenas o que se acredita ser verdadeiro e justificado.',
      answer: true,
      explanation: 'A qualidade orienta a sinceridade e o respaldo do que se afirma.',
    },
  ],
  'por-sep-principio-cooperacao': [
    {
      type: 'mc',
      statement: 'Em "Que lindo dia!", dito sob chuva forte, o falante espera que o ouvinte:',
      correct: 'perceba a quebra intencional e infira ironia, pelo princípio da cooperação',
      wrong: ['acredite literalmente no elogio ao sol', 'ignore o contexto e siga a regra gramatical', 'corrija o erro de ortografia'],
      explanation: 'O princípio da cooperação leva o ouvinte a buscar o sentido pretendido quando a literalidade é implausível.',
    },
    {
      type: 'tf',
      statement: 'O princípio da cooperação assume que os interlocutores colaboram para a comunicação, o que permite inferir sentidos de quebras intencionais.',
      answer: true,
      explanation: 'A violação perceptível de uma máxima sinaliza que há um sentido adicional a inferir, como na ironia.',
    },
  ],
  'por-sep-referencia': [
    {
      type: 'mc',
      statement: '"O primeiro presidente do Brasil" e "Deodoro da Fonseca" têm:',
      correct: 'mesmo referente, mas sentidos diferentes',
      wrong: ['mesmo sentido e mesmo referente em qualquer contexto', 'sentidos iguais, referentes diferentes', 'nenhuma relação entre si'],
      explanation: 'Ambas identificam a mesma pessoa, mas por conteúdos conceituais distintos (descrever o cargo e nomear o indivíduo).',
    },
    {
      type: 'tf',
      statement: 'O sentido é o conteúdo conceitual que permite identificar o referente, como "a capital do Brasil" identifica Brasília.',
      answer: true,
      explanation: 'O sentido funciona como um critério de identificação do objeto no mundo.',
    },
  ],
  'por-sep-vagueza': [
    {
      type: 'mc',
      statement: 'A palavra "jovem" em "ela é jovem" é:',
      correct: 'vaga, pois não tem limite preciso de idade',
      wrong: ['ambígua, com duas leituras bem definidas', 'polissêmica, com sentidos relacionados', 'homônima, com som igual e sentido diferente'],
      explanation: 'A vagueza é a falta de fronteira nítida, não a multiplicidade de sentidos bem definidos.',
    },
    {
      type: 'tf',
      statement: '"Boca" aplicada à pessoa e ao rio é um caso de polissemia, com sentidos relacionados pela metáfora.',
      answer: true,
      explanation: 'Na polissemia, uma mesma palavra tem sentidos relacionados, ao contrário da homonímia, em que são acidentalmente iguais.',
    },
  ],
  'por-sep-variedade': [
    {
      type: 'mc',
      statement: 'Em uma petição judicial, espera-se o registro:',
      correct: 'formal, adequado à situação comunicativa',
      wrong: ['regional, próprio de um território', 'informal, típico de conversa', 'gírio, próprio de um grupo'],
      explanation: 'Registro é o nível de formalidade adequado à situação; documentos oficiais exigem o formal.',
    },
    {
      type: 'tf',
      statement: 'Dialeto é variedade regional de uma língua, e socioleto é variedade associada a um grupo social.',
      answer: true,
      explanation: 'Ambos são variedades: o dialeto se liga ao território, o socioleto ao grupo social.',
    },
  ],
  'por-sep-signo': [
    {
      type: 'mc',
      statement: 'No signo linguístico "casa", o significante é:',
      correct: 'a forma material, sonora ou escrita: [ˈkazɐ] / c-a-s-a',
      wrong: ['o conceito de moradia', 'o prédio em que se mora', 'a pessoa que mora nele'],
      explanation: 'Significante é a forma; significado é o conceito; o prédio é o referente.',
    },
    {
      type: 'tf',
      statement: 'A arbitrariedade é a ausência de relação natural entre significante e significado, como mostra a diversidade de palavras para "água" nas línguas.',
      answer: true,
      explanation: 'Se o signo fosse motivado naturalmente, todas as línguas usariam a mesma forma para o mesmo conceito.',
    },
  ],
  'por-sep-lingua-linguagem': [
    {
      type: 'mc',
      statement: 'A capacidade de representar e comunicar por signos, comum aos humanos, é:',
      correct: 'linguagem',
      wrong: ['língua', 'discurso', 'dialeto'],
      explanation: 'Linguagem é a capacidade geral; a língua é um sistema particular; o discurso é o uso em contexto.',
    },
    {
      type: 'tf',
      statement: 'Língua é o sistema compartilhado pela comunidade, enquanto discurso é o uso do sistema em contexto.',
      answer: true,
      explanation: 'A distinção separa o código socialmente partilhado de sua realização situada.',
    },
  ],
  'por-sep-uso-mudanca': [
    {
      type: 'mc',
      statement: 'Em "cabeça do prego", "cabeça" é exemplo de:',
      correct: 'metáfora lexicalizada, incorporada ao léxico',
      wrong: ['neologia formal por derivação', 'regra ortográfica', 'contradição semântica'],
      explanation: 'A analogia com a parte superior do corpo se fixou no léxico, gerando um sentido estável da palavra.',
    },
    {
      type: 'tf',
      statement: 'A palavra "teclado", usada para o instrumento musical e para o dispositivo do computador, mostra extensão de sentido por analogia.',
      answer: true,
      explanation: 'O sentido novo se apoia no antigo (conjunto de teclas), num processo de neologia semântica.',
    },
  ],
};

for (const skill of spec.skills) {
  const apps = APPS[skill.id];
  if (!apps) throw new Error(`apps ausentes para ${skill.id}`);
  skill.apps = apps;
}

export default spec;
