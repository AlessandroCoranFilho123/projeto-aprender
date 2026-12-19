const spec = {
  discipline: 'portuguese',
  subject: 'concordancia-e-regencia',
  orderIndex: 13,
  title: 'Concordância e regência',
  description: 'Trilha completa de concordância nominal e verbal e de regência nominal e verbal, do básico ao intermediário.',
  context: 'Este tema estuda as relações de ajuste entre palavras e as exigências que verbos, nomes e preposições impõem aos termos que os acompanham.',
  resources: [
    { title: 'Wikipédia — Concordância (gramática)', url: 'https://pt.wikipedia.org/wiki/Concord%C3%A2ncia_(gram%C3%A1tica)', kind: 'article' },
    { title: 'Wikipédia — Crase', url: 'https://pt.wikipedia.org/wiki/Crase', kind: 'article' },
  ],
  skills: [
    {
      id: 'por-conc-nominal',
      name: 'Concordância nominal',
      description: 'Ajustar adjetivos, artigos e numerais ao substantivo em gênero e número.',
      order: 101,
      prerequisites: [],
      concepts: [
        ['Concordância nominal', 'ajuste de gênero e número entre o substantivo e os termos que o determinam', 'ajuste entre o sujeito e o verbo em pessoa e número'],
        ['Adjetivo com um substantivo', 'o adjetivo concorda com o único substantivo a que se refere', 'o adjetivo permanece invariável mesmo havendo um só substantivo'],
        ['Adjetivo após vários substantivos', 'em geral o adjetivo vai para o plural concordando com o conjunto', 'o adjetivo obrigatoriamente fica no singular concordando com o último substantivo'],
      ],
    },
    {
      id: 'por-conc-verbal-sujeito',
      name: 'Concordância verbal',
      description: 'Ajustar o verbo ao sujeito em pessoa e número.',
      order: 102,
      prerequisites: ['por-conc-nominal'],
      concepts: [
        ['Concordância verbal', 'ajuste entre o verbo e o sujeito em pessoa e número', 'ajuste entre o verbo e o objeto direto em gênero e número'],
        ['Sujeito simples na concordância', 'sujeito com um só núcleo, que determina a flexão do verbo', 'sujeito com vários núcleos que exige sempre verbo no singular'],
        ['Sujeito composto', 'sujeito com mais de um núcleo, que em geral leva o verbo ao plural', 'sujeito oculto que nunca pode ser identificado pela desinência'],
      ],
    },
    {
      id: 'por-reg-verbal',
      name: 'Regência verbal',
      description: 'Reconhecer a preposição exigida por cada verbo no contexto.',
      order: 103,
      prerequisites: ['por-conc-verbal-sujeito'],
      concepts: [
        ['Regência verbal', 'relação de dependência entre o verbo e seus complementos com ou sem preposição', 'relação de concordância entre o verbo e o sujeito'],
        ['Verbo transitivo direto e regência', 'verbo que se liga ao complemento sem preposição obrigatória', 'verbo que exige dois objetos diretos ao mesmo tempo'],
        ['Objeto indireto', 'complemento regido por preposição, como em obedecer aos pais', 'complemento que se liga ao verbo sem qualquer preposição'],
      ],
    },
    {
      id: 'por-reg-nominal',
      name: 'Regência nominal',
      description: 'Identificar a preposição que acompanha nomes e adjetivos.',
      order: 104,
      prerequisites: ['por-reg-verbal'],
      concepts: [
        ['Regência nominal', 'exigência de preposição por parte de substantivos, adjetivos e advérbios', 'flexão de número que o nome impõe ao adjetivo'],
        ['Nome mais preposição', 'relação em que o nome pede um complemento preposicionado, como assistência a', 'relação em que o nome dispensa qualquer complemento por natureza'],
        ['Exemplo de regência nominal', 'obediência ao regulamento, em que a preposição a acompanha o nome', 'obedecer o regulamento, em que o nome funciona como verbo'],
      ],
    },
    {
      id: 'por-crase',
      name: 'Crase',
      description: 'Aplicar o teste da crase antes de palavras femininas.',
      order: 105,
      prerequisites: ['por-reg-nominal'],
      concepts: [
        ['Crase', 'fusão da preposição a com o artigo a ou com o demonstrativo aquele', 'encontro de duas preposições de em uma só palavra'],
        ['A mais a', 'ocorre quando uma construção pede a preposição e a outra admite o artigo feminino', 'ocorre quando há apenas um artigo masculino seguido de verbo'],
        ['Teste do para a', 'troca-se a construção por uma equivalente masculina para confirmar a crase', 'troca-se o termo por uma forma verbal para eliminar o artigo'],
      ],
    },
    {
      id: 'por-conc-casos-especiais',
      name: 'Casos especiais de concordância',
      description: 'Diferenciar haver, fazer e existir em relação ao sujeito.',
      order: 201,
      prerequisites: ['por-crase'],
      concepts: [
        ['Haver impessoal', 'no sentido de existir, permanece no singular porque não tem sujeito', 'flexiona normalmente em plural quando indica existência de vários seres'],
        ['Fazer impessoal', 'no sentido de tempo decorrido, permanece no singular', 'concorda em número com o tempo indicado, como em fazem dois anos'],
        ['Existir pessoal', 'possui sujeito e concorda com ele, como em existiam vidas', 'não tem sujeito e por isso permanece sempre no singular'],
      ],
    },
    {
      id: 'por-conc-expressoes-partitivas',
      name: 'Expressões partitivas',
      description: 'Resolver concordância com expressões como a maioria de.',
      order: 202,
      prerequisites: ['por-conc-casos-especiais'],
      concepts: [
        ['Expressão partitiva', 'construção como a maioria dos alunos, que admite verbo no singular ou plural', 'construção que obriga o verbo a ficar sempre no plural'],
        ['Concordância com o núcleo', 'possibilidade de o verbo concordar com o núcleo da expressão no singular', 'regra que proíbe qualquer concordância com o núcleo'],
        ['Concordância com o especificador', 'possibilidade de o verbo concordar com o termo plural que completa a expressão', 'regra que obriga o verbo a concordar com o artigo inicial'],
      ],
    },
    {
      id: 'por-conc-pronome-se',
      name: 'Usos do pronome se',
      description: 'Distinguir se reflexivo, apassivador e índice de indeterminação.',
      order: 203,
      prerequisites: ['por-conc-expressoes-partitivas'],
      concepts: [
        ['Se reflexivo', 'pronome que indica que o sujeito pratica e recebe a ação, como em feriu-se', 'pronome que indica que o sujeito pratica a ação em outro ser'],
        ['Se apassivador', 'acompanha verbo transitivo direto e forma voz passiva sintética, como em vendem-se casas', 'acompanha verbo intransitivo e indetermina o sujeito'],
        ['Se índice de indeterminação', 'acompanha verbo transitivo indireto ou de ligação e mantém o verbo no singular sem sujeito identificado', 'acompanha verbo transitivo direto e concorda com o objeto'],
      ],
    },
    {
      id: 'por-reg-preposicoes',
      name: 'Preposições e mudança de sentido',
      description: 'Perceber como a preposição altera o sentido do complemento.',
      order: 204,
      prerequisites: ['por-conc-pronome-se'],
      concepts: [
        ['Preposição exigida', 'preposição determinada pela regência do verbo ou nome', 'preposição escolhida livremente sem relação com o verbo'],
        ['Mudança de sentido pela preposição', 'troca da preposição que altera o significado, como em assistir ao filme e assistir o paciente', 'troca da preposição que nunca afeta o significado'],
        ['Assistir', 'no sentido de ver, exige a preposição a; no sentido de ajudar, dispensa-a', 'exige sempre a preposição a em qualquer sentido'],
      ],
    },
    {
      id: 'por-reg-verbos-sentido',
      name: 'Verbos de regência variável',
      description: 'Aplicar a regência de aspirar, visar e assistir conforme o sentido.',
      order: 205,
      prerequisites: ['por-reg-preposicoes'],
      concepts: [
        ['Aspirar', 'com sentido de desejar, exige a; com sentido de sorver, é transitivo direto', 'exige sempre a preposição a em todos os sentidos'],
        ['Visar', 'com sentido de almejar ou mirar, admite a; com sentido de visa rubrica, dispensa-a', 'nunca admite preposição em nenhum sentido'],
        ['Assistir', 'no sentido de estar presente, exige a; no sentido de ajudar, é transitivo direto', 'concorda sempre em número com o objeto indireto'],
      ],
    },
    {
      id: 'por-reg-relativos',
      name: 'Regência dos relativos',
      description: 'Escolher preposição e pronome relativo em orações adjetivas.',
      order: 206,
      prerequisites: ['por-reg-verbos-sentido'],
      concepts: [
        ['Regência do relativo', 'o pronome relativo herda a exigência prepositiva do termo que retoma', 'o relativo sempre dispensa preposição porque já é pronome'],
        ['Com quem', 'forma usada quando o antecedente é pessoa e o verbo exige com', 'forma usada para lugar, com sentido de direção'],
        ['Em que', 'forma usada para retomar lugar ou tempo com preposição em', 'forma usada apenas para pessoas em qualquer contexto'],
      ],
    },
    {
      id: 'por-reg-crase-casos',
      name: 'Casos especiais de crase',
      description: 'Decidir quando a crase é obrigatória, facultativa ou proibida.',
      order: 207,
      prerequisites: ['por-reg-relativos'],
      concepts: [
        ['Crase proibida antes de verbo', 'não há crase diante de formas verbais, como em começou a falar', 'há crase obrigatória diante de qualquer verbo no infinitivo'],
        ['Crase facultativa', 'pode ocorrer antes de pronomes possessivos femininos e de nomes próprios femininos', 'ocorre obrigatoriamente antes de substantivos masculinos'],
        ['Crase em locuções', 'é comum em locuções femininas como às vezes e à noite', 'é vedada em locuções femininas de tempo'],
      ],
    },
    {
      id: 'por-conc-silepse',
      name: 'Silepse',
      description: 'Reconhecer concordâncias por ideia em vez de por forma.',
      order: 208,
      prerequisites: ['por-reg-crase-casos'],
      concepts: [
        ['Silepse de número', 'concordância feita com a ideia de plural embora a forma esteja no singular', 'concordância rigorosa entre forma do sujeito e do verbo'],
        ['Silepse de gênero', 'concordância com o sexo do referente e não com o gênero gramatical do termo', 'concordância que ignora completamente o referente'],
        ['Silepse de pessoa', 'concordância que mistura a pessoa do discurso, como em os brasileiros somos', 'erro de digitação que deve ser sempre evitado na escrita'],
      ],
    },
    {
      id: 'por-conc-participio',
      name: 'Concordância do particípio',
      description: 'Aplicar regras do particípio com os auxiliares ter, haver e ser.',
      order: 209,
      prerequisites: ['por-conc-silepse'],
      concepts: [
        ['Particípio com ter e haver', 'fica invariável quando o auxiliar é ter ou haver, como em havia chegado as cartas', 'concorda obrigatoriamente com o sujeito em todos os casos'],
        ['Particípio com ser', 'concorda com o sujeito da voz passiva, como em as cartas foram entregues', 'permanece invariável em qualquer construção passiva'],
        ['Concordância do infinitivo', 'o infinitivo pode ou não flexionar conforme o contexto e a clareza', 'o infinitivo nunca admite flexão de número'],
      ],
    },
  ],
};

const APPS = {
  'por-conc-nominal': [
    {
      type: 'mc',
      statement: 'Em "Comprei livros e revistas usados", o adjetivo vai ao plural masculino porque:',
      correct: 'concorda com o conjunto de substantivos de gêneros diferentes, prevalecendo o masculino',
      wrong: ['concorda apenas com o último substantivo, sempre no feminino', 'permanece invariável quando há dois substantivos', 'concorda com o artigo inicial, que é masculino'],
      explanation: 'Com substantivos de gêneros diferentes, o adjetivo posposto vai ao plural masculino: livros e revistas usados.',
    },
    {
      type: 'tf',
      statement: 'Em "É proibido entrada", "proibido" fica invariável porque não há artigo antes de "entrada"; com "É proibida a entrada", o artigo faz a concordância.',
      answer: true,
      explanation: 'A presença do artigo determina a concordância: sem artigo, o termo funciona como expressão invariável.',
    },
  ],
  'por-conc-verbal-sujeito': [
    {
      type: 'mc',
      statement: 'Em "Os alunos chegou atrasado" há um erro porque:',
      correct: 'o verbo deve concordar com o sujeito plural: "chegaram"',
      wrong: ['o adjetivo deveria estar no singular', 'o sujeito está oculto e o verbo deveria estar no imperativo', 'não há erro, pois o verbo pode ficar no singular'],
      explanation: 'A concordância verbal ajusta o verbo ao sujeito em pessoa e número: "os alunos chegaram".',
    },
    {
      type: 'tf',
      statement: 'Em "Fui eu que fiz o bolo", o verbo "fiz" concorda com o sujeito "eu".',
      answer: true,
      explanation: 'O pronome relativo "que" assume a função do antecedente, e o verbo concorda com ele: eu fiz.',
    },
  ],
  'por-reg-verbal': [
    {
      type: 'mc',
      statement: 'Assinale a frase correta quanto à regência do verbo "obedecer":',
      correct: 'Devemos obedecer às regras.',
      wrong: ['Devemos obedecer as regras.', 'Devemos obedecer das regras.', 'Devemos obedecer nas regras.'],
      explanation: 'Obedecer é transitivo indireto e exige a preposição a: obedecer a algo → obedecer às regras.',
    },
    {
      type: 'tf',
      statement: 'Em "Preciso de ajuda", o complemento é objeto indireto, pois o verbo precisar exige a preposição de.',
      answer: true,
      explanation: 'Regência verbal é a relação entre o verbo e seus complementos; precisar rege a preposição de.',
    },
  ],
  'por-reg-nominal': [
    {
      type: 'mc',
      statement: 'Complete corretamente: "Ele demonstrou obediência ____ regulamento."',
      correct: 'ao',
      wrong: ['o', 'do', 'no'],
      explanation: 'O substantivo obediência rege a preposição a: obediência a algo → ao regulamento.',
    },
    {
      type: 'tf',
      statement: 'A regência nominal é a exigência de preposição por parte de substantivos, adjetivos e advérbios, como em "assistência a".',
      answer: true,
      explanation: 'Nomes como assistência, obediência e favorável impõem preposições aos seus complementos.',
    },
  ],
  'por-crase': [
    {
      type: 'mc',
      statement: 'Em "Vou à escola", a crase ocorre porque:',
      correct: 'há a preposição "a" exigida por "ir" fundida com o artigo feminino "a" de "escola"',
      wrong: ['há apenas o artigo feminino, sem preposição', 'há a preposição "a" diante de verbo', 'há um artigo masculino antes de substantivo feminino'],
      explanation: 'Crase é a fusão de duas vogais idênticas: a preposição a + o artigo a.',
    },
    {
      type: 'tf',
      statement: 'O teste da crase pode ser feito substituindo a palavra feminina por uma masculina: "Vou ao mercado" confirma "à escola".',
      answer: true,
      explanation: 'Se a construção masculina equivalente aceita "ao", a feminina aceita "à".',
    },
  ],
  'por-conc-casos-especiais': [
    {
      type: 'mc',
      statement: 'Em "Havia muitos problemas na empresa", o verbo "haver" fica no singular porque:',
      correct: 'no sentido de existir, é impessoal e não tem sujeito',
      wrong: ['concorda com "muitos problemas"', 'está no imperfeito por indicar ação futura', 'é transitivo direto e o objeto obriga o plural'],
      explanation: 'Haver impessoal permanece na terceira pessoa do singular, pois "muitos problemas" é objeto direto, não sujeito.',
    },
    {
      type: 'tf',
      statement: 'Em "Faz dois anos que ele saiu", o "fazer" fica no singular por ser impessoal, mas em "Existem dois anos de garantia", o "existir" vai ao plural porque tem sujeito.',
      answer: true,
      explanation: 'Haver e fazer, quando impessoais, não flexionam; existir é pessoal e concorda com o sujeito.',
    },
  ],
  'por-conc-expressoes-partitivas': [
    {
      type: 'mc',
      statement: 'Em "A maioria dos alunos passou/passaram", o que é correto dizer?',
      correct: 'ambas as formas são aceitas: concordância com o núcleo (singular) ou com o especificador (plural)',
      wrong: ['apenas a forma singular é aceita', 'apenas a forma plural é aceita', 'o verbo deveria ficar no imperativo'],
      explanation: 'Expressões partitivas admitem as duas concordâncias, embora a do núcleo seja considerada preferível.',
    },
    {
      type: 'tf',
      statement: 'Com expressões partitivas, como "a maioria de", o verbo pode concordar com o núcleo singular ou com o termo plural que completa a expressão.',
      answer: true,
      explanation: 'A norma admite dupla concordância nesse caso, desde que a escolha seja coerente.',
    },
  ],
  'por-conc-pronome-se': [
    {
      type: 'mc',
      statement: 'Em "Vendem-se casas", o "se" é:',
      correct: 'apassivador, e o verbo concorda com "casas", sujeito paciente',
      wrong: ['índice de indeterminação, e o verbo fica no singular', 'reflexivo, pois a ação recai no sujeito', 'conjunção subordinativa integrante'],
      explanation: 'Com verbo transitivo direto, o se forma passiva sintética: "casas são vendidas".',
    },
    {
      type: 'tf',
      statement: 'Em "Precisa-se de médicos", o "se" indetermina o sujeito e o verbo permanece no singular.',
      answer: true,
      explanation: 'Com verbo transitivo indireto, o se é índice de indeterminação, e não há sujeito para concordar.',
    },
  ],
  'por-reg-preposicoes': [
    {
      type: 'mc',
      statement: 'Qual frase mostra mudança de sentido provocada pela troca de preposição?',
      correct: '"Assistimos ao filme" (vimos) e "Assistimos o paciente" (ajudamos)',
      wrong: ['"Fui ao mercado" e "Fui no mercado"', '"Gosto de música" e "Gosto de dança"', '"Ele saiu de casa" e "Ele saiu da casa"'],
      explanation: 'Assistir muda de sentido (ver/ajudar) e de regência; nos demais pares a preposição varia sem criar sentidos verbais distintos.',
    },
    {
      type: 'tf',
      statement: 'No par "assistir ao filme" e "assistir o paciente", a preposição distingue os sentidos de ver e de ajudar.',
      answer: true,
      explanation: 'A regência pode ser o próprio marcador do sentido do verbo.',
    },
  ],
  'por-reg-verbos-sentido': [
    {
      type: 'mc',
      statement: 'Em "Aspiro ao cargo de diretor", o verbo "aspirar" significa:',
      correct: 'desejar, sentido em que exige a preposição a',
      wrong: ['sorver, sentido em que é transitivo direto', 'inspirar ar, sentido físico obrigatório', 'ajudar, sentido transitivo direto'],
      explanation: 'Com o sentido de desejar ou almejar, aspirar é transitivo indireto e pede a.',
    },
    {
      type: 'tf',
      statement: 'Em "Aspirei o perfume", o verbo "aspirar" tem o sentido de sorver e dispensa preposição.',
      answer: true,
      explanation: 'No sentido físico de cheirar ou sorver, aspirar é transitivo direto.',
    },
  ],
  'por-reg-relativos': [
    {
      type: 'mc',
      statement: 'Em "O livro ___ eu gosto é este", a forma correta é:',
      correct: '"de que", pois gostar exige a preposição de',
      wrong: ['"que", pois o relativo dispensa preposição', '"a que", pois gostar exige a', '"com que", pois gostar exige com'],
      explanation: 'O relativo herda a regência do verbo: gostar de algo → de que.',
    },
    {
      type: 'tf',
      statement: 'Em "A pessoa com quem falei chegou", o relativo "quem" vem precedido da preposição "com", exigida pelo verbo falar no sentido de conversar.',
      answer: true,
      explanation: 'A preposição exigida pelo verbo acompanha o pronome relativo que retoma o antecedente.',
    },
  ],
  'por-reg-crase-casos': [
    {
      type: 'mc',
      statement: 'Em "Começou a falar", não há crase porque:',
      correct: 'não se usa crase antes de verbo',
      wrong: ['há crase obrigatória diante de infinitivo', 'o verbo é feminino', 'falta o artigo depois da preposição'],
      explanation: 'A crase pressupõe artigo feminino; diante de verbo, há apenas a preposição a.',
    },
    {
      type: 'tf',
      statement: 'Em "Entreguei o presente à Maria", a crase é facultativa, pois se trata de nome próprio feminino; já em "Vou à festa" ela é obrigatória.',
      answer: true,
      explanation: 'Nomes próprios femininos admitem o artigo ou não (crase facultativa); com substantivo feminino determinado, a fusão é obrigatória.',
    },
  ],
  'por-conc-silepse': [
    {
      type: 'mc',
      statement: 'Em "Os brasileiros somos otimistas", a concordância com "somos" exemplifica:',
      correct: 'silepse de pessoa, misturando a terceira pessoa do sujeito com a primeira do verbo',
      wrong: ['silepse de gênero', 'concordância regular entre sujeito e verbo', 'erro de regência verbal'],
      explanation: 'A silepse concorda com a ideia, não com a forma: o falante se inclui no grupo.',
    },
    {
      type: 'tf',
      statement: 'Em "Vossa Majestade está cansada", a concordância exemplifica silepse de gênero, pois segue o referente e não o gênero gramatical do tratamento.',
      answer: true,
      explanation: 'O tratamento é formalmente feminino, mas a concordância acompanha o sexo de quem é designado.',
    },
  ],
  'por-conc-participio': [
    {
      type: 'mc',
      statement: 'Em "Havia entregado as cartas", o particípio "entregado" permanece invariável porque:',
      correct: 'o auxiliar é "haver", caso em que o particípio não concorda',
      wrong: ['concorda com o sujeito em gênero e número', 'o verbo está na voz passiva com "ser"', 'o particípio concorda com o objeto direto obrigatoriamente'],
      explanation: 'Com ter e haver, o particípio fica invariável; com ser, concorda com o sujeito.',
    },
    {
      type: 'tf',
      statement: 'Na voz passiva com "ser", o particípio concorda com o sujeito, como em "As cartas foram entregues".',
      answer: true,
      explanation: 'Com o auxiliar ser, o particípio se comporta como adjetivo predicativo e concorda com o sujeito paciente.',
    },
  ],
};

for (const skill of spec.skills) {
  const apps = APPS[skill.id];
  if (!apps) throw new Error(`apps ausentes para ${skill.id}`);
  skill.apps = apps;
}

export default spec;
