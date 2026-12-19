const spec = {
  discipline: 'portuguese',
  subject: 'sintaxe-periodo-simples',
  orderIndex: 14,
  title: 'Sintaxe do período simples',
  description: 'Trilha completa dos termos da oração e da estrutura do período simples, do básico ao intermediário.',
  context: 'Este tema estuda como se organizam os termos da oração, identificando funções sintáticas e a relação entre sujeito, predicado e complementos.',
  resources: [
    { title: 'Wikipédia — Sintaxe', url: 'https://pt.wikipedia.org/wiki/Sintaxe', kind: 'article' },
    { title: 'Wikipédia — Gramática', url: 'https://pt.wikipedia.org/wiki/Gram%C3%A1tica', kind: 'article' },
  ],
  skills: [
    {
      id: 'por-ps-frase-oracao-periodo',
      name: 'Frase, oração e período',
      description: 'Distinguir frase, oração e período em enunciados.',
      order: 101,
      prerequisites: [],
      concepts: [
        ['Frase', 'enunciado com sentido completo que pode ou não conter verbo', 'unidade que obrigatoriamente contém dois verbos'],
        ['Oração', 'enunciado organizado em torno de um verbo', 'qualquer sequência de palavras sem verbo'],
        ['Período', 'conjunto de uma ou mais orações delimitado por pontuação final', 'conjunto de palavras sem sentido completo que não forma oração'],
      ],
    },
    {
      id: 'por-ps-sujeito',
      name: 'Sujeito',
      description: 'Classificar sujeito simples, composto e oculto.',
      order: 102,
      prerequisites: ['por-ps-frase-oracao-periodo'],
      concepts: [
        ['Sujeito simples', 'sujeito com um único núcleo, como em o aluno estudou', 'sujeito com dois ou mais núcleos'],
        ['Sujeito composto', 'sujeito com dois ou mais núcleos, como em Ana e João chegaram', 'sujeito que nunca aparece na oração'],
        ['Sujeito oculto', 'sujeito não expresso, mas identificável pela desinência verbal ou pelo contexto', 'sujeito que existe apenas na voz passiva'],
      ],
    },
    {
      id: 'por-ps-predicado',
      name: 'Predicado',
      description: 'Diferenciar predicado verbal, nominal e verbo-nominal.',
      order: 103,
      prerequisites: ['por-ps-sujeito'],
      concepts: [
        ['Predicado verbal', 'predicado cujo núcleo é um verbo significativo, como em correu rápido', 'predicado cujo núcleo é um nome ligado por verbo de ligação'],
        ['Predicado nominal', 'predicado formado por verbo de ligação e predicativo, como em está feliz', 'predicado formado por verbo transitivo e objeto direto'],
        ['Predicado verbo-nominal', 'predicado com dois núcleos, um verbo significativo e um predicativo, como em chegou cansado', 'predicado formado apenas por um nome sem verbo'],
      ],
    },
    {
      id: 'por-ps-complementos-verbais',
      name: 'Complementos verbais',
      description: 'Reconhecer objeto direto e objeto indireto.',
      order: 104,
      prerequisites: ['por-ps-predicado'],
      concepts: [
        ['Objeto direto', 'complemento verbal sem preposição obrigatória, como em comprei o livro', 'complemento verbal sempre introduzido por preposição obrigatória'],
        ['Objeto indireto', 'complemento verbal regido por preposição, como em gosto de música', 'termo que pratica a ação verbal na voz ativa'],
        ['Complemento de verbo intransitivo', 'verbo que não exige objeto e pode vir seguido apenas de adjunto adverbial', 'verbo que obrigatoriamente exige dois objetos diretos'],
      ],
    },
    {
      id: 'por-ps-adjunto-adverbial',
      name: 'Adjunto adverbial',
      description: 'Identificar circunstâncias expressas por adjuntos adverbiais.',
      order: 105,
      prerequisites: ['por-ps-complementos-verbais'],
      concepts: [
        ['Adjunto adverbial', 'termo que expressa circunstância como tempo, lugar ou modo', 'termo que completa obrigatoriamente o sentido do verbo transitivo direto'],
        ['Adjunto adnominal no grupo nominal', 'termo que caracteriza ou determina um nome dentro do grupo nominal', 'termo que indica circunstância do verbo na oração'],
        ['Distinção de funções', 'o adjunto adverbial modifica o verbo, enquanto o adjunto adnominal acompanha o nome', 'ambos os termos são sempre equivalentes e intercambiáveis'],
      ],
    },
    {
      id: 'por-ps-verbo-intransitivo',
      name: 'Intransitivo, transitivo e de ligação',
      description: 'Classificar verbos quanto à necessidade de complemento.',
      order: 106,
      prerequisites: ['por-ps-adjunto-adverbial'],
      concepts: [
        ['Verbo intransitivo', 'verbo que não exige complemento objeto, como dormir e chegar', 'verbo que sempre exige dois objetos indiretos'],
        ['Verbo transitivo direto', 'verbo que pede complemento sem preposição obrigatória, como comprar', 'verbo que liga o sujeito a um predicativo sem ação'],
        ['Verbo de ligação', 'verbo que conecta sujeito e predicativo, como ser, estar e parecer', 'verbo de ação que nunca admite predicativo'],
      ],
    },
    {
      id: 'por-ps-predicativo',
      name: 'Predicativo',
      description: 'Diferenciar predicativo do sujeito e do objeto.',
      order: 201,
      prerequisites: ['por-ps-verbo-intransitivo'],
      concepts: [
        ['Predicativo do sujeito', 'termo que atribui qualidade ao sujeito, como em ele está cansado', 'termo que indica circunstância de modo do verbo'],
        ['Predicativo do objeto', 'termo que atribui qualidade ao objeto, como em considero o aluno dedicado', 'termo que sempre concorda com o verbo em número'],
        ['Diferença do predicado nominal', 'no predicado nominal o núcleo é o predicativo; no verbo-nominal há também verbo significativo', 'não há diferença real, pois os dois nomes são sinônimos'],
      ],
    },
    {
      id: 'por-ps-aposto',
      name: 'Aposto e vocativo',
      description: 'Reconhecer aposto e vocativo e não confundi-los com outros termos.',
      order: 202,
      prerequisites: ['por-ps-predicativo'],
      concepts: [
        ['Aposto', 'termo que explica, enumera ou resume outro termo, como em Pedro, meu vizinho, chegou', 'termo que completa um verbo transitivo direto'],
        ['Vocativo', 'termo que chama o interlocutor, como em Maria, venha aqui', 'termo que explica um nome já citado'],
        ['Aposição explicativa', 'tipo de aposto que detalha o termo anterior entre vírgulas', 'função de chamar diretamente o interlocutor'],
      ],
    },
    {
      id: 'por-ps-agente-passiva',
      name: 'Agente da passiva',
      description: 'Identificar o agente da passiva e converter vozes.',
      order: 203,
      prerequisites: ['por-ps-aposto'],
      concepts: [
        ['Agente da passiva', 'termo que pratica a ação em oração passiva, geralmente com por', 'termo que recebe a ação na voz ativa como objeto direto'],
        ['Paciente', 'termo que sofre a ação e ocupa a posição de sujeito na passiva', 'termo que pratica a ação em qualquer voz'],
        ['Conversão ativa-passiva', 'o objeto direto vira sujeito e o sujeito ativo vira agente da passiva', 'o sujeito ativo permanece sujeito sem mudança de voz'],
      ],
    },
    {
      id: 'por-ps-complemento-nominal',
      name: 'Complemento nominal',
      description: 'Distinguir complemento nominal de objeto indireto.',
      order: 204,
      prerequisites: ['por-ps-agente-passiva'],
      concepts: [
        ['Complemento nominal', 'termo preposicionado que completa um nome, como em medo do escuro', 'termo preposicionado que completa um verbo, como em gosto de música'],
        ['Nome que exige complemento', 'substantivo abstrato, adjetivo ou advérbio que pede complemento preposicionado', 'nome concreto que nunca admite qualquer complemento'],
        ['Diferença para objeto indireto', 'o complemento nominal integra um nome; o objeto indireto integra um verbo', 'os dois termos são idênticos e não há como distingui-los'],
      ],
    },
    {
      id: 'por-ps-adjunto-adnominal',
      name: 'Adjunto adnominal',
      description: 'Delimitar o adjunto adnominal dentro do grupo nominal.',
      order: 205,
      prerequisites: ['por-ps-complemento-nominal'],
      concepts: [
        ['Adjunto adnominal', 'termo que caracteriza ou determina um substantivo, como em o velho livro', 'termo que expressa circunstância de tempo do verbo'],
        ['Composição do sujeito', 'artigos, adjetivos e possessivos que acompanham o núcleo do sujeito', 'verbos que concordam com o objeto direto'],
        ['Diferença para complemento nominal', 'o adjunto adnominal é ativo ou caracterizador; o complemento nominal é alvo de uma relação', 'não há diferença, pois ambos modificam o verbo'],
      ],
    },
    {
      id: 'por-ps-oracao-sem-sujeito',
      name: 'Oração sem sujeito',
      description: 'Reconhecer orações sem sujeito com verbos impessoais.',
      order: 206,
      prerequisites: ['por-ps-adjunto-adnominal'],
      concepts: [
        ['Oração sem sujeito', 'oração cujo verbo é impessoal e não admite sujeito, como em choveu ontem', 'oração em que o sujeito está oculto pela desinência verbal'],
        ['Verbo impessoal', 'verbo que não estabelece relação com um sujeito, como haver no sentido de existir', 'verbo que concorda obrigatoriamente com o objeto direto'],
        ['Sujeito inexistente', 'situação em que o termo não existe nem oculto, como em há livros', 'situação em que o sujeito é sempre um pronome oblíquo'],
      ],
    },
    {
      id: 'por-ps-ordem-termos',
      name: 'Ordem dos termos',
      description: 'Reconhecer ordem direta, inversa e efeitos do deslocamento.',
      order: 207,
      prerequisites: ['por-ps-oracao-sem-sujeito'],
      concepts: [
        ['Ordem direta', 'disposição sujeito, verbo e complementos, como em o menino comprou o pão', 'disposição complemento, verbo e sujeito, sempre sem vírgulas'],
        ['Ordem inversa', 'deslocamento dos termos para ênfase ou estilo, como em comprou o pão o menino', 'ordem que exige duplicar todos os termos da oração'],
        ['Deslocamento com vírgula', 'o termo deslocado pode ser isolado por vírgula, como em o pão, o menino comprou', 'a vírgula nunca pode separar termos deslocados'],
      ],
    },
    {
      id: 'por-ps-objeto-preposicionado',
      name: 'Objeto preposicionado e pleonástico',
      description: 'Reconhecer objeto direto preposicionado e objeto pleonástico.',
      order: 208,
      prerequisites: ['por-ps-ordem-termos'],
      concepts: [
        ['Objeto direto preposicionado', 'objeto direto que recebe preposição, como em amar a Deus', 'objeto indireto que dispensa qualquer preposição'],
        ['Objeto pleonástico', 'repetição do objeto por meio de pronome, como em o livro, comprei-o', 'termo que substitui o sujeito por um adjetivo'],
        ['Pronome oblíquo como objeto', 'pronome como me, te, o e lhe que exerce função de complemento', 'pronome que sempre exerce função de sujeito da oração'],
      ],
    },
  ],
};

const APPS = {
  'por-ps-frase-oracao-periodo': [
    {
      type: 'mc',
      statement: 'Em "Socorro!" e "O menino correu", o que distingue os dois enunciados?',
      correct: '"Socorro!" é frase sem verbo, e "O menino correu" é frase com verbo, isto é, oração',
      wrong: ['"Socorro!" é oração e o outro é período composto', 'ambos são períodos compostos', 'nenhum dos dois tem sentido completo'],
      explanation: 'Frase é enunciado com sentido completo, com ou sem verbo; a oração se organiza em torno de um verbo.',
    },
    {
      type: 'tf',
      statement: 'Um período pode ser simples, com uma oração, ou composto, com duas ou mais orações.',
      answer: true,
      explanation: 'O período é delimitado por pontuação final e se classifica pelo número de orações que contém.',
    },
  ],
  'por-ps-sujeito': [
    {
      type: 'mc',
      statement: 'Em "Chegaram Ana e João", o sujeito é:',
      correct: 'composto, com dois núcleos: Ana e João',
      wrong: ['simples, com núcleo "Chegaram"', 'oculto, identificado pela desinência -ram', 'inexistente, pois o verbo é impessoal'],
      explanation: 'Sujeito composto tem dois ou mais núcleos, aqui Ana e João, com os quais o verbo concorda.',
    },
    {
      type: 'tf',
      statement: 'Em "Estudamos muito ontem", o sujeito é oculto (nós), identificável pela desinência -mos.',
      answer: true,
      explanation: 'O sujeito oculto não está expresso, mas a desinência verbal e o contexto o identificam.',
    },
  ],
  'por-ps-predicado': [
    {
      type: 'mc',
      statement: 'Em "A menina chegou cansada", o predicado é:',
      correct: 'verbo-nominal, pois tem o verbo "chegou" e o predicativo "cansada"',
      wrong: ['nominal, pois tem apenas verbo de ligação', 'verbal, pois só há um verbo', 'inexistente, pois não há sujeito'],
      explanation: 'O verbo-nominal tem dois núcleos: o verbo significativo e o predicativo.',
    },
    {
      type: 'tf',
      statement: 'Em "O céu está nublado", o predicado é nominal, formado por verbo de ligação e predicativo.',
      answer: true,
      explanation: 'No predicado nominal, o núcleo é o nome (predicativo), ligado ao sujeito por um verbo de ligação.',
    },
  ],
  'por-ps-complementos-verbais': [
    {
      type: 'mc',
      statement: 'Em "Entreguei o livro ao professor", os termos destacados são:',
      correct: '"o livro" é objeto direto e "ao professor" é objeto indireto',
      wrong: ['"o livro" é objeto indireto e "ao professor" é objeto direto', 'ambos são objetos diretos', 'ambos são adjuntos adverbiais'],
      explanation: 'O livro completa o verbo sem preposição obrigatória; ao professor é regido pela preposição a.',
    },
    {
      type: 'tf',
      statement: 'Em "Ele dormiu cedo", o verbo é intransitivo e "cedo" é adjunto adverbial, não objeto.',
      answer: true,
      explanation: 'O intransitivo não exige objeto; cedo indica circunstância de tempo.',
    },
  ],
  'por-ps-adjunto-adverbial': [
    {
      type: 'mc',
      statement: 'Em "Naquela manhã, os alunos estudaram com atenção", quais são adjuntos adverbiais?',
      correct: '"naquela manhã" (tempo) e "com atenção" (modo)',
      wrong: ['"os alunos" (sujeito) e "estudaram" (verbo)', '"naquela" (adjetivo) e "atenção" (objeto)', 'apenas "estudaram", que é verbo'],
      explanation: 'Adjuntos adverbiais expressam circunstâncias como tempo, lugar e modo, ligados ao verbo.',
    },
    {
      type: 'tf',
      statement: 'Em "O velho livro caiu no chão", "velho" é adjunto adnominal e "no chão" é adjunto adverbial.',
      answer: true,
      explanation: 'Velho acompanha o nome (adnominal); no chão indica lugar (adverbial).',
    },
  ],
  'por-ps-verbo-intransitivo': [
    {
      type: 'mc',
      statement: 'Em "Ele comprou pão", o verbo "comprar" é:',
      correct: 'transitivo direto, pois pede complemento sem preposição obrigatória',
      wrong: ['intransitivo, pois não pede complemento', 'de ligação, pois conecta sujeito e predicativo', 'transitivo indireto, pois exige preposição'],
      explanation: 'O verbo transitivo direto se liga ao objeto direto pão sem preposição obrigatória.',
    },
    {
      type: 'tf',
      statement: 'Em "Ela parece cansada", o "parecer" é verbo de ligação, pois conecta o sujeito ao predicativo.',
      answer: true,
      explanation: 'Verbos de ligação (ser, estar, parecer, ficar) não indicam ação, mas ligam sujeito e predicativo.',
    },
  ],
  'por-ps-predicativo': [
    {
      type: 'mc',
      statement: 'Em "Considero o projeto viável", o "viável" é:',
      correct: 'predicativo do objeto, pois atribui qualidade ao objeto "o projeto"',
      wrong: ['predicativo do sujeito, pois descreve quem fala', 'adjunto adverbial de modo', 'complemento nominal do verbo'],
      explanation: 'O predicativo do objeto caracteriza o objeto direto, com verbos como considerar, julgar e chamar.',
    },
    {
      type: 'tf',
      statement: 'Em "O aluno está dedicado", o "dedicado" é predicativo do sujeito.',
      answer: true,
      explanation: 'O predicativo do sujeito atribui qualidade ao sujeito, ligado por verbo de ligação.',
    },
  ],
  'por-ps-aposto': [
    {
      type: 'mc',
      statement: 'Em "Pedro, meu vizinho, chegou cedo", o termo "meu vizinho" é:',
      correct: 'aposto explicativo do sujeito Pedro',
      wrong: ['vocativo, pois chama o interlocutor', 'objeto direto de "chegou"', 'predicativo do sujeito'],
      explanation: 'O aposto explica ou identifica outro termo; aqui detalha quem é Pedro.',
    },
    {
      type: 'tf',
      statement: 'Em "Maria, venha aqui!", "Maria" é vocativo, pois chama o interlocutor.',
      answer: true,
      explanation: 'O vocativo não se liga sintaticamente ao resto da oração: chama ou interpela quem se dirige.',
    },
  ],
  'por-ps-agente-passiva': [
    {
      type: 'mc',
      statement: 'A passiva correspondente a "O vento derrubou a árvore" é:',
      correct: '"A árvore foi derrubada pelo vento"',
      wrong: ['"O vento foi derrubado pela árvore"', '"A árvore derrubou o vento"', '"O vento derrubou-se a árvore"'],
      explanation: 'O objeto direto vira sujeito paciente e o sujeito ativo vira agente da passiva.',
    },
    {
      type: 'tf',
      statement: 'Em "O livro foi lido pela turma", "pela turma" é agente da passiva e "o livro" é o paciente.',
      answer: true,
      explanation: 'Na passiva, o sujeito sofre a ação (paciente) e o agente a pratica, introduzido por por.',
    },
  ],
  'por-ps-complemento-nominal': [
    {
      type: 'mc',
      statement: 'Em "O medo do escuro afligia a criança", "do escuro" é:',
      correct: 'complemento nominal, pois completa o substantivo abstrato "medo"',
      wrong: ['objeto indireto, pois completa o verbo "afligia"', 'adjunto adnominal, pois caracteriza o substantivo', 'agente da passiva'],
      explanation: 'O complemento nominal completa um nome (medo de algo); o objeto indireto completa um verbo.',
    },
    {
      type: 'tf',
      statement: 'O complemento nominal liga-se a um nome (substantivo, adjetivo ou advérbio), enquanto o objeto indireto liga-se a um verbo.',
      answer: true,
      explanation: 'Essa é a diferença central entre os dois termos preposicionados.',
    },
  ],
  'por-ps-adjunto-adnominal': [
    {
      type: 'mc',
      statement: 'Em "Aqueles três meninos chegaram", os termos "aqueles" e "três" são:',
      correct: 'adjuntos adnominais do núcleo "meninos"',
      wrong: ['núcleos do sujeito', 'adjuntos adverbiais de tempo', 'objetos diretos do verbo'],
      explanation: 'Artigos, numerais, adjetivos e possessivos que acompanham o substantivo são adjuntos adnominais.',
    },
    {
      type: 'tf',
      statement: 'Em "A casa de madeira caiu", "de madeira" pode ser interpretado como adjunto adnominal, pois caracteriza o substantivo "casa".',
      answer: true,
      explanation: 'O termo preposicionado que caracteriza o nome, sem ser exigido por ele, funciona como adjunto adnominal.',
    },
  ],
  'por-ps-oracao-sem-sujeito': [
    {
      type: 'mc',
      statement: 'Em "Há livros na estante", a oração:',
      correct: 'não tem sujeito, pois "haver" no sentido de existir é impessoal',
      wrong: ['tem sujeito simples "livros"', 'tem sujeito oculto identificado pela desinência', 'tem sujeito composto "livros na estante"'],
      explanation: 'Haver impessoal não admite sujeito; livros é objeto direto.',
    },
    {
      type: 'tf',
      statement: 'Em "Choveu ontem", a oração é sem sujeito, pois o verbo "chover" é impessoal.',
      answer: true,
      explanation: 'Fenômenos da natureza com chover, nevar e trovejar formam orações sem sujeito.',
    },
  ],
  'por-ps-ordem-termos': [
    {
      type: 'mc',
      statement: 'Em "O pão, o menino comprou", a ordem é:',
      correct: 'inversa, com o objeto direto deslocado e isolado por vírgula',
      wrong: ['direta, com sujeito, verbo e objeto', 'direta, com objeto, verbo e sujeito sem vírgula', 'uma oração sem sujeito'],
      explanation: 'A ordem usual é sujeito-verbo-objeto; o deslocamento do objeto para o início, isolado por vírgula, é inversão com ênfase.',
    },
    {
      type: 'tf',
      statement: 'Na ordem direta, dispõem-se sujeito, verbo e complementos, como em "O menino comprou o pão".',
      answer: true,
      explanation: 'A ordem direta é a disposição canônica dos termos, sem deslocamentos expressivos.',
    },
  ],
  'por-ps-objeto-preposicionado': [
    {
      type: 'mc',
      statement: 'Em "Amar a Deus sobre todas as coisas", "a Deus" é:',
      correct: 'objeto direto preposicionado, pois o verbo é transitivo direto',
      wrong: ['objeto indireto, pois há preposição', 'sujeito do verbo amar', 'adjunto adverbial de lugar'],
      explanation: 'Amar é transitivo direto; a preposição diante do objeto ocorre por razões de ênfase ou clareza, sem tornar o termo objeto indireto.',
    },
    {
      type: 'tf',
      statement: 'Em "O livro, comprei-o ontem", o pronome "o" retoma "o livro" como objeto pleonástico.',
      answer: true,
      explanation: 'O objeto pleonástico repete o objeto já expresso, geralmente com um pronome.',
    },
  ],
};

for (const skill of spec.skills) {
  const apps = APPS[skill.id];
  if (!apps) throw new Error(`apps ausentes para ${skill.id}`);
  skill.apps = apps;
}

export default spec;
