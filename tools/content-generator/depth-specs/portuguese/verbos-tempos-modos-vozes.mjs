const spec = {
  discipline: 'portuguese',
  subject: 'verbos-tempos-modos-vozes',
  orderIndex: 12,
  title: 'Verbos — tempos, modos e vozes',
  description: 'Trilha completa do estudo do verbo em português, do básico ao intermediário.',
  context: 'Este tema aprofunda a flexão verbal, os tempos e modos, as formas nominais, as vozes e as locuções verbais.',
  resources: [
    { title: 'Wikipédia — Verbo', url: 'https://pt.wikipedia.org/wiki/Verbo', kind: 'article' },
    { title: 'Wikipédia — Conjugação', url: 'https://pt.wikipedia.org/wiki/Conjuga%C3%A7%C3%A3o', kind: 'article' },
  ],
  skills: [
    {
      id: 'por-verbo-estrutura',
      name: 'Estrutura do verbo',
      description: 'Reconhecer radical, vogal temática e desinências na forma verbal.',
      order: 101,
      prerequisites: [],
      concepts: [
        ['Verbo', 'palavra que expressa ação, estado ou processo e varia em tempo, modo, pessoa e número', 'palavra que apenas nomeia seres sem indicar processo'],
        ['Radical verbal', 'parte que carrega o sentido básico do verbo, como cant- em cantar', 'parte final que indica apenas a pessoa do discurso'],
        ['Desinência modo-temporal', 'elemento que indica o modo e o tempo do verbo, como -va em cantava', 'elemento que indica o gênero do substantivo relacionado'],
      ],
    },
    {
      id: 'por-verbo-presente',
      name: 'Presente',
      description: 'Diferenciar presente habitual, presente histórico e presente atemporal.',
      order: 102,
      prerequisites: ['por-verbo-estrutura'],
      concepts: [
        ['Presente do indicativo', 'forma que situa o processo no momento da fala ou em verdades gerais', 'forma que obriga o processo a estar no passado distante'],
        ['Presente histórico', 'uso do presente para relatar fatos passados com mais vivacidade', 'uso do presente restrito a ações que acontecerão no futuro'],
        ['Presente atemporal', 'uso do presente em máximas e definições válidas em qualquer época', 'uso do presente apenas para descrever ações simultâneas ao passado'],
      ],
    },
    {
      id: 'por-verbo-preterito-perfeito',
      name: 'Pretérito perfeito',
      description: 'Interpretar o pretérito perfeito como ação concluída.',
      order: 103,
      prerequisites: ['por-verbo-presente'],
      concepts: [
        ['Pretérito perfeito', 'tempo que indica ação passada concluída, como em cheguei cedo', 'tempo que indica ação passada habitual e inconclusa'],
        ['Ação concluída', 'processo visto como encerrado no momento de referência', 'processo visto como repetido sem término definido'],
        ['Marcador temporal', 'expressão que ancora a ação num momento, como ontem e em 1990', 'palavra que nega o valor temporal do verbo'],
      ],
    },
    {
      id: 'por-verbo-preterito-imperfeito',
      name: 'Pretérito imperfeito',
      description: 'Reconhecer hábito passado e duração no pretérito imperfeito.',
      order: 104,
      prerequisites: ['por-verbo-preterito-perfeito'],
      concepts: [
        ['Pretérito imperfeito', 'tempo que apresenta a ação passada como durativa, habitual ou inconclusa', 'tempo que apresenta a ação passada como concluída de forma pontual'],
        ['Ação habitual no passado', 'processo que se repetia com regularidade, como em eu caminhava todo dia', 'processo que aconteceu uma única vez e terminou'],
        ['Aspecto durativo', 'visão da ação em seu desenrolar, sem foco no término', 'visão da ação com foco exclusivo em seu resultado final'],
      ],
    },
    {
      id: 'por-verbo-futuro',
      name: 'Futuro',
      description: 'Diferenciar futuro do presente, futuro do pretérito e futuro perifrástico.',
      order: 105,
      prerequisites: ['por-verbo-preterito-imperfeito'],
      concepts: [
        ['Futuro do presente', 'tempo que indica processo posterior ao momento da fala, como em irei', 'tempo que indica processo anterior ao momento da fala'],
        ['Futuro do pretérito', 'tempo que indica processo posterior a um ponto passado ou hipótese, como em iria', 'tempo que indica uma ordem direta ao interlocutor'],
        ['Futuro perifrástico', 'construção com auxiliar ir mais infinitivo, como vou estudar', 'construção com particípio passado isolado, como estudado'],
      ],
    },
    {
      id: 'por-verbo-indicativo',
      name: 'Modo indicativo',
      description: 'Interpretar o indicativo como modo do fato apresentado como real.',
      order: 201,
      prerequisites: ['por-verbo-futuro'],
      concepts: [
        ['Indicativo', 'modo que apresenta o processo como certo ou real do ponto de vista do falante', 'modo que apresenta o processo como desejo ou hipótese dependente'],
        ['Certeza enunciativa', 'atitude de quem afirma o conteúdo sem marcar dúvida gramatical', 'obrigação de o fato ter acontecido de verdade no mundo'],
        ['Tempos do indicativo', 'conjunto que inclui presente, pretéritos e futuros para fatos tomados como reais', 'conjunto limitado ao presente e ao imperativo'],
      ],
    },
    {
      id: 'por-verbo-subjuntivo',
      name: 'Modo subjuntivo',
      description: 'Reconhecer hipótese, desejo e dependência no subjuntivo.',
      order: 202,
      prerequisites: ['por-verbo-indicativo'],
      concepts: [
        ['Subjuntivo', 'modo que expressa hipótese, desejo, dúvida ou ação dependente de outra', 'modo que expressa certeza absoluta sobre o fato'],
        ['Que mais subjuntivo', 'estrutura em que a conjunção que introduz verbo no subjuntivo, como em espero que venha', 'estrutura em que que introduz verbo no imperativo afirmativo'],
        ['Hipótese', 'conteúdo possível ou imaginado, não apresentado como realizado', 'fato apresentado como já concluído no passado'],
      ],
    },
    {
      id: 'por-verbo-imperativo',
      name: 'Modo imperativo',
      description: 'Formar e interpretar o imperativo afirmativo e negativo.',
      order: 203,
      prerequisites: ['por-verbo-subjuntivo'],
      concepts: [
        ['Imperativo afirmativo', 'forma usada para ordens, pedidos ou conselhos, como fale e venha', 'forma usada para descrever fatos do passado'],
        ['Imperativo negativo', 'forma negativa de ordem ou pedido, como não fale', 'forma afirmativa de uma hipótese distante'],
        ['Tom do imperativo', 'efeito de sentido que varia de ordem a pedido conforme o contexto', 'efeito de sentido sempre neutro e descritivo'],
      ],
    },
    {
      id: 'por-verbo-formas-nominais',
      name: 'Formas nominais',
      description: 'Distinguir infinitivo, gerúndio e particípio em seus usos.',
      order: 204,
      prerequisites: ['por-verbo-imperativo'],
      concepts: [
        ['Infinitivo', 'forma nominal terminada em -r que nomeia o processo, como cantar', 'forma nominal que indica apenas a pessoa do discurso'],
        ['Gerúndio', 'forma nominal terminada em -ndo que indica processo em curso ou simultâneo', 'forma nominal que expressa a conclusão perfeita da ação'],
        ['Particípio', 'forma nominal com valor de estado resultante, como cantado e aberto', 'forma que expressa sempre uma ordem direta'],
      ],
    },
    {
      id: 'por-verbo-voz-ativa-passiva',
      name: 'Voz ativa e passiva',
      description: 'Converter enunciados entre voz ativa e passiva identificando papéis.',
      order: 205,
      prerequisites: ['por-verbo-formas-nominais'],
      concepts: [
        ['Voz ativa', 'construção em que o sujeito pratica a ação expressa pelo verbo', 'construção em que o sujeito sofre a ação sem praticá-la'],
        ['Voz passiva analítica', 'construção com ser mais particípio, em que o sujeito é paciente', 'construção em que o sujeito pratica obrigatoriamente a ação'],
        ['Agente da passiva', 'termo que pratica a ação na voz passiva, geralmente introduzido por por', 'termo que recebe a ação e ocupa o papel de objeto direto'],
      ],
    },
    {
      id: 'por-verbo-voz-reflexiva',
      name: 'Voz reflexiva e recíproca',
      description: 'Diferenciar ações reflexivas, recíprocas e passivas com pronome.',
      order: 206,
      prerequisites: ['por-verbo-voz-ativa-passiva'],
      concepts: [
        ['Voz reflexiva', 'construção em que o sujeito pratica e recebe a ação, como em penteei-me', 'construção em que o sujeito pratica a ação em outro ser'],
        ['Pronome reflexivo', 'pronome que retoma o sujeito como paciente da ação, como se e me', 'pronome que sempre indica posse do interlocutor'],
        ['Voz recíproca', 'ação praticada mutuamente entre sujeitos, como em abraçaram-se', 'ação praticada por um sujeito sobre si mesmo de forma única'],
      ],
    },
    {
      id: 'por-verbo-locucao-verbal',
      name: 'Locução verbal',
      description: 'Reconhecer auxiliares e verbos principais em locuções verbais.',
      order: 207,
      prerequisites: ['por-verbo-voz-reflexiva'],
      concepts: [
        ['Locução verbal', 'sequência de auxiliar e verbo principal que expressa um único processo', 'sequência de dois verbos plenos que expressam ações independentes'],
        ['Verbo auxiliar', 'verbo que aporta tempo, modo, aspecto ou voz ao principal, como ter e ser', 'verbo que carrega sozinho o sentido lexical da locução'],
        ['Verbo principal', 'verbo que carrega o sentido lexical na locução, geralmente em forma nominal', 'verbo que apenas flexiona a pessoa do discurso sem sentido'],
      ],
    },
    {
      id: 'por-verbo-irregularidades',
      name: 'Irregularidades verbais',
      description: 'Identificar verbos irregulares, defectivos e abundantes.',
      order: 208,
      prerequisites: ['por-verbo-locucao-verbal'],
      concepts: [
        ['Verbo irregular', 'verbo cujo radical ou desinências se alteram em relação ao modelo, como fazer', 'verbo que segue exatamente o paradigma regular sem alterações'],
        ['Verbo defectivo', 'verbo que não possui todas as formas de conjugação, como falir', 'verbo que possui duas formas diferentes para o mesmo tempo, como haver e houver'],
        ['Verbo abundante', 'verbo que apresenta mais de uma forma aceita para o mesmo valor, como impresso e imprimido', 'verbo que só existe no infinitivo e não expressa tempo'],
      ],
    },
    {
      id: 'por-verbo-aspecto',
      name: 'Aspecto verbal',
      description: 'Interpretar aspecto perfectivo, imperfectivo e iterativo.',
      order: 209,
      prerequisites: ['por-verbo-irregularidades'],
      concepts: [
        ['Aspecto perfectivo', 'visão do processo como fechado ou concluído', 'visão do processo em seu desenvolvimento sem término'],
        ['Aspecto imperfectivo', 'visão do processo em curso, sem foco no seu fim', 'visão do processo como resultado único e definitivo'],
        ['Aspecto iterativo', 'visão do processo como repetido várias vezes', 'visão do processo como realizado uma única vez'],
      ],
    },
  ],
};

const APPS = {
  'por-verbo-estrutura': [
    {
      type: 'mc',
      statement: 'Na forma "cantávamos", o elemento -va- indica:',
      correct: 'desinência modo-temporal do pretérito imperfeito do indicativo',
      wrong: ['desinência de número e pessoa', 'vogal temática da segunda conjugação', 'radical do verbo'],
      explanation: 'O radical cant- carrega o sentido; -va- marca modo e tempo; -mos marca pessoa e número.',
    },
    {
      type: 'tf',
      statement: 'A vogal temática classifica o verbo em primeira (-a-), segunda (-e-) ou terceira (-i-) conjugação.',
      answer: true,
      explanation: 'Ela se liga ao radical antes das desinências: cant-a-r, vend-e-r, part-i-r.',
    },
  ],
  'por-verbo-presente': [
    {
      type: 'mc',
      statement: 'Em "D. Pedro proclama a Independência em 1822", o presente expressa:',
      correct: 'presente histórico, que atualiza um fato passado',
      wrong: ['presente atemporal, típico de definições científicas', 'futuro do presente, com valor de previsão', 'pretérito perfeito, com ação concluída'],
      explanation: 'O presente histórico narra fatos passados com vivacidade, como se ocorressem agora.',
    },
    {
      type: 'tf',
      statement: 'Em "A água ferve a 100 °C ao nível do mar", o presente é atemporal, pois enuncia uma verdade válida em qualquer época.',
      answer: true,
      explanation: 'O presente atemporal aparece em máximas e definições, sem vínculo com o momento da fala.',
    },
  ],
  'por-verbo-preterito-perfeito': [
    {
      type: 'mc',
      statement: 'Em "Ontem cheguei cedo", o pretérito perfeito indica:',
      correct: 'ação passada concluída, ancorada pelo marcador "ontem"',
      wrong: ['ação passada habitual e inconclusa', 'ação futura em relação ao presente', 'ordem dirigida ao interlocutor'],
      explanation: 'O perfeito apresenta o processo como encerrado; "ontem" ancora temporalmente a ação.',
    },
    {
      type: 'tf',
      statement: 'A diferença entre "cantei" e "cantava" é que o primeiro apresenta a ação como concluída e o segundo como durativa ou habitual.',
      answer: true,
      explanation: 'Perfeito focaliza o término; imperfeito mostra duração ou repetição no passado.',
    },
  ],
  'por-verbo-preterito-imperfeito': [
    {
      type: 'mc',
      statement: 'Em "Quando criança, eu caminhava todos os dias", o pretérito imperfeito expressa:',
      correct: 'ação habitual no passado, repetida com regularidade',
      wrong: ['ação passada pontual e concluída', 'ação futura hipotética', 'certeza sobre o presente'],
      explanation: 'O imperfeito apresenta o processo como durativo ou habitual, sem foco no término.',
    },
    {
      type: 'tf',
      statement: 'Em "Chovia muito quando chegamos", o imperfeito "chovia" apresenta o cenário em curso, enquanto "chegamos" marca o evento pontual.',
      answer: true,
      explanation: 'A oposição entre imperfeito (pano de fundo) e perfeito (evento concluído) é típica da narrativa.',
    },
  ],
  'por-verbo-futuro': [
    {
      type: 'mc',
      statement: 'Em "Se eu tivesse dinheiro, iria à praia", o "iria" é:',
      correct: 'futuro do pretérito, indicando hipótese posterior a um ponto passado',
      wrong: ['futuro do presente, indicando certeza do porvir', 'pretérito perfeito, indicando ação concluída', 'imperativo, indicando ordem'],
      explanation: 'O futuro do pretérito expressa hipótese ou consequência de uma condição não realizada.',
    },
    {
      type: 'tf',
      statement: 'A construção "vou estudar" é um futuro perifrástico, formado por ir + infinitivo.',
      answer: true,
      explanation: 'A locução ir + infinitivo expressa futuro, às vezes com nuance de intenção imediata.',
    },
  ],
  'por-verbo-indicativo': [
    {
      type: 'mc',
      statement: 'Em "Tenho certeza de que ele vem amanhã", o "vem" está no indicativo porque:',
      correct: 'apresenta o processo como certo do ponto de vista do falante',
      wrong: ['expressa desejo ou hipótese dependente', 'expressa uma ordem direta', 'indica ação passada e concluída'],
      explanation: 'O indicativo é o modo do fato tomado como real; a certeza enunciativa vem de "tenho certeza".',
    },
    {
      type: 'tf',
      statement: 'No indicativo encontram-se presente, pretéritos e futuros, usados para fatos apresentados como reais.',
      answer: true,
      explanation: 'O indicativo reúne os tempos que situam o processo tomado como certo ou real.',
    },
  ],
  'por-verbo-subjuntivo': [
    {
      type: 'mc',
      statement: 'Em "Espero que você venha", o subjuntivo expressa:',
      correct: 'desejo ou hipótese dependente do verbo "espero"',
      wrong: ['certeza absoluta sobre o fato', 'ordem afirmativa direta', 'ação passada concluída'],
      explanation: 'O subjuntivo marca o processo como desejado, hipotético ou dependente de outra oração.',
    },
    {
      type: 'tf',
      statement: 'Em "Se tivesse tempo, viajaria", o "tivesse" está no subjuntivo por expressar hipótese.',
      answer: true,
      explanation: 'O imperfeito do subjuntivo apresenta a condição como não realizada, e o futuro do pretérito, a consequência.',
    },
  ],
  'por-verbo-imperativo': [
    {
      type: 'mc',
      statement: 'Em "Não fale alto", a forma "não fale" é:',
      correct: 'imperativo negativo, emprestado do presente do subjuntivo',
      wrong: ['imperativo afirmativo regular', 'presente do indicativo', 'futuro do pretérito'],
      explanation: 'O imperativo negativo usa as formas do presente do subjuntivo, por isso "não fale" e não "não fala".',
    },
    {
      type: 'tf',
      statement: 'A mesma forma "venha" pode ser imperativo ("Venha cá!") ou subjuntivo ("Espero que venha"), conforme o contexto.',
      answer: true,
      explanation: 'O imperativo afirmativo aproveita algumas formas do subjuntivo; o contexto decide o valor.',
    },
  ],
  'por-verbo-formas-nominais': [
    {
      type: 'mc',
      statement: 'Em "Chegando todos, a reunião começou", o "chegando" é:',
      correct: 'gerúndio, indicando processo simultâneo ou anterior',
      wrong: ['particípio, com valor de estado resultante', 'infinitivo, com valor de nome', 'imperativo, com valor de ordem'],
      explanation: 'O gerúndio (-ndo) expressa o processo em curso, muitas vezes como circunstância da ação principal.',
    },
    {
      type: 'tf',
      statement: 'O particípio pode ter valor passivo, como em "A carta foi escrita por ela".',
      answer: true,
      explanation: 'Com ser, o particípio forma a voz passiva e indica o estado resultante de ação sofrida pelo sujeito.',
    },
  ],
  'por-verbo-voz-ativa-passiva': [
    {
      type: 'mc',
      statement: 'A transposição correta de "O menino chutou a bola" para a voz passiva é:',
      correct: '"A bola foi chutada pelo menino"',
      wrong: ['"O menino foi chutado pela bola"', '"A bola chutou o menino"', '"O menino chutou-se a bola"'],
      explanation: 'Na passiva, o objeto direto da ativa vira sujeito paciente e o sujeito da ativa vira agente da passiva.',
    },
    {
      type: 'tf',
      statement: 'Na passiva "O quadro foi pintado por Portinari", "por Portinari" é o agente da passiva.',
      answer: true,
      explanation: 'O agente da passiva pratica a ação expressa pelo verbo, geralmente introduzido por por.',
    },
  ],
  'por-verbo-voz-reflexiva': [
    {
      type: 'mc',
      statement: 'Em "As crianças abraçaram-se", o "se" indica:',
      correct: 'voz recíproca, pois a ação é mútua entre os sujeitos',
      wrong: ['voz reflexiva, pois cada uma abraça apenas a si mesma', 'índice de indeterminação do sujeito', 'partícula apassivadora com objeto direto'],
      explanation: 'O sujeito plural e o sentido mútuo indicam reciprocidade; a reflexiva pura aparece em "ela se abraçou" (a si mesma).',
    },
    {
      type: 'tf',
      statement: 'Em "Ela se olhou no espelho", o "se" é pronome reflexivo, pois o sujeito pratica e recebe a ação.',
      answer: true,
      explanation: 'O reflexivo retoma o sujeito como paciente da própria ação.',
    },
  ],
  'por-verbo-locucao-verbal': [
    {
      type: 'mc',
      statement: 'Em "Ele vai viajar amanhã", os verbos "vai" e "viajar" formam:',
      correct: 'locução verbal, com "vai" como auxiliar e "viajar" como principal',
      wrong: ['duas orações independentes', 'uma locução com "viajar" como auxiliar', 'voz passiva analítica'],
      explanation: 'A locução verbal reúne auxiliar (vai) e principal (viajar) expressando um único processo.',
    },
    {
      type: 'tf',
      statement: 'Em "Tenho estudado muito", "tenho" é auxiliar e "estudado" é o verbo principal na forma de particípio.',
      answer: true,
      explanation: 'Auxiliares como ter aportam tempo e aspecto; o principal carrega o sentido lexical em forma nominal.',
    },
  ],
  'por-verbo-irregularidades': [
    {
      type: 'mc',
      statement: 'Qual verbo é defectivo, pois não possui todas as formas de conjugação?',
      correct: 'falir, que não tem a 1ª pessoa do singular do presente do indicativo',
      wrong: ['cantar, que segue o paradigma regular', 'pôr, que é irregular mas possui todas as formas', 'amar, que pertence à primeira conjugação'],
      explanation: 'Defectivos não têm todas as formas; falir carece de algumas, como "eu falo" no presente do indicativo.',
    },
    {
      type: 'tf',
      statement: '"Impresso" e "imprimido" são formas aceitas do particípio de imprimir, o que faz dele um verbo abundante.',
      answer: true,
      explanation: 'Abundantes apresentam mais de uma forma aceita para o mesmo valor, como impresso e imprimido.',
    },
  ],
  'por-verbo-aspecto': [
    {
      type: 'mc',
      statement: 'A diferença entre "acordei às seis" e "acordava às seis" é que:',
      correct: 'a primeira apresenta o processo concluído (perfectivo) e a segunda, habitual ou em curso (imperfectivo)',
      wrong: ['a primeira é futuro e a segunda é presente', 'ambas são imperfectivas, variando apenas a pessoa', 'a primeira é subjuntiva e a segunda é imperativa'],
      explanation: 'O aspecto distingue a visão do processo: fechado no perfeito, em desenvolvimento ou repetido no imperfeito.',
    },
    {
      type: 'tf',
      statement: 'Em "Ele pulava a cerca repetidas vezes", o aspecto iterativo aparece marcado pela repetição do processo.',
      answer: true,
      explanation: 'O iterativo apresenta o processo como repetido várias vezes, efeito reforçado por "repetidas vezes".',
    },
  ],
};

for (const skill of spec.skills) {
  const apps = APPS[skill.id];
  if (!apps) throw new Error(`apps ausentes para ${skill.id}`);
  skill.apps = apps;
}

export default spec;
