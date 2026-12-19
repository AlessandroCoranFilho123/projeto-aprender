const spec = {
  discipline: 'portuguese',
  subject: 'literaturas-africanas-e-diasporicas',
  orderIndex: 19,
  title: 'Literaturas africanas e diaspóricas em língua portuguesa',
  description: 'Trilha completa das literaturas africanas de língua portuguesa e das diásporas, do básico ao intermediário.',
  context: 'Este tema estuda autores e obras de Angola, Moçambique, Cabo Verde, Guiné-Bissau e São Tomé e Príncipe, além das diásporas negras de língua portuguesa.',
  resources: [
    { title: 'Wikipédia — Literatura africana', url: 'https://pt.wikipedia.org/wiki/Literatura_africana', kind: 'article' },
    { title: 'Wikipédia — Mia Couto', url: 'https://pt.wikipedia.org/wiki/Mia_Couto', kind: 'article' },
  ],
  skills: [
    {
      id: 'por-litafr-paises',
      name: 'Países africanos de língua portuguesa',
      description: 'Situar os países africanos lusófonos e suas literaturas.',
      order: 101,
      prerequisites: [],
      concepts: [
        ['Países africanos de língua portuguesa', 'Angola, Moçambique, Cabo Verde, Guiné-Bissau e São Tomé e Príncipe, além de Guiné Equatorial em contexto mais recente', 'apenas Brasil e Portugal, que não ficam na África'],
        ['Literatura lusófona africana', 'conjunto de obras escritas em português em diferentes países e comunidades', 'literatura escrita exclusivamente em latim medieval'],
        ['Língua oficial e literária', 'o português convive com línguas nacionais e crioulos nesses países', 'o português é a única língua falada em todos os territórios'],
      ],
    },
    {
      id: 'por-litafr-oratura',
      name: 'Oralidade e oralitura',
      description: 'Reconhecer a tradição oral africana e seu papel na literatura escrita.',
      order: 102,
      prerequisites: ['por-litafr-paises'],
      concepts: [
        ['Oralitura', 'transmissão literária pela oralidade, valorizada como tradição cultural', 'literatura exclusivamente impressa em livros técnicos'],
        ['Griot', 'contador de histórias e guardião da memória oral da África Ocidental', 'escritor contemporâneo que publica apenas em inglês'],
        ['Tradição oral', 'repertório de contos, provérbios e cantos transmitidos entre gerações', 'conjunto de documentos escritos arquivados em bibliotecas'],
      ],
    },
    {
      id: 'por-litafr-mocambique',
      name: 'Literatura moçambicana',
      description: 'Reconhecer nomes e temas da literatura de Moçambique.',
      order: 103,
      prerequisites: ['por-litafr-oratura'],
      concepts: [
        ['Literatura moçambicana', 'produção literária de Moçambique, marcada por guerra, oralidade e línguas locais', 'produção literária exclusiva de Portugal metropolitano'],
        ['Noémia de Sousa', 'poetisa moçambicana conhecida como Vera Micaia, voz da negritude e da resistência', 'romancista cabo-verdiana da geração Claridade'],
        ['Mia Couto', 'escritor moçambicano que mistura português com invenções e falares locais', 'poeta brasileiro do romantismo'],
      ],
    },
    {
      id: 'por-litafr-angola',
      name: 'Literatura angolana',
      description: 'Reconhecer nomes e temas da literatura de Angola.',
      order: 104,
      prerequisites: ['por-litafr-mocambique'],
      concepts: [
        ['Literatura angolana', 'produção literária de Angola, com forte marca de guerra, cidade e identidade nacional', 'produção literária restrita a autores portugueses do século XVI'],
        ['Pepetela, autor de Mayombe', 'escritor angolano, autor de Mayombe e Geração da Utopia', 'poeta moçambicano autor de Karingana ua Karingana'],
        ['Ondjaki', 'escritor angolano contemporâneo, autor de Bom Dia, Camaradas', 'crítico literário brasileiro do século XIX'],
      ],
    },
    {
      id: 'por-litafr-cabo-verde',
      name: 'Literatura cabo-verdiana',
      description: 'Reconhecer a geração Claridade e temas de Cabo Verde.',
      order: 105,
      prerequisites: ['por-litafr-angola'],
      concepts: [
        ['Literatura cabo-verdiana', 'produção de Cabo Verde, marcada por seca, emigração e crioulidade', 'literatura produzida apenas em Angola após a independência'],
        ['Claridade', 'revista e movimento literário cabo-verdiano iniciado em 1936', 'coletânea de poemas românticos portugueses do século XIX'],
        ['Crioulo cabo-verdiano', 'língua crioula de base portuguesa falada no arquipélago', 'dialeto do sul do Brasil'],
      ],
    },
    {
      id: 'por-litafr-negritude',
      name: 'Negritude',
      description: 'Situar o movimento da negritude e seus principais nomes.',
      order: 201,
      prerequisites: ['por-litafr-cabo-verde'],
      concepts: [
        ['Negritude', 'movimento literário e político que valoriza a cultura negra e combate o colonialismo', 'movimento que defendia a assimilação total da cultura europeia'],
        ['Aimé Césaire', 'poeta martinicano que cunhou o termo negritude no século XX', 'romancista português do realismo'],
        ['Léopold Sédar Senghor', 'poeta e político senegalês, importante formulador da negritude', 'escritor brasileiro do modernismo da primeira geração'],
      ],
    },
    {
      id: 'por-litafr-pan-africanismo',
      name: 'Pan-africanismo e independências',
      description: 'Relacionar literatura africana e processos de independência.',
      order: 202,
      prerequisites: ['por-litafr-negritude'],
      concepts: [
        ['Pan-africanismo', 'movimento de união e libertação dos povos africanos e da diáspora', 'política de partilha da África entre potências europeias'],
        ['Independências africanas', 'processos do século XX que encerraram o domínio colonial em vários países', 'período de colonização iniciado no século XV'],
        ['Literatura de combate', 'produção engajada na denúncia colonial e na construção nacional', 'literatura voltada apenas ao entretenimento cortesão'],
      ],
    },
    {
      id: 'por-litafr-mia-couto',
      name: 'Mia Couto',
      description: 'Interpretar traços da obra de Mia Couto.',
      order: 203,
      prerequisites: ['por-litafr-pan-africanismo'],
      concepts: [
        ['Mia Couto', 'escritor moçambicano nascido em Beira, autor de Terra Sonâmbula', 'escritor angolano autor de Mayombe'],
        ['Neologismo literário', 'criação de palavras novas, recurso frequente em Mia Couto', 'uso exclusivo de vocabulário arcaico sem alterações'],
        ['Terra Sonâmbula', 'romance que mistura guerra, oralidade e sonho em Moçambique', 'poema épico sobre a colonização do Brasil'],
      ],
    },
    {
      id: 'por-litafr-pepetela',
      name: 'Pepetela',
      description: 'Interpretar temas da obra de Pepetela.',
      order: 204,
      prerequisites: ['por-litafr-mia-couto'],
      concepts: [
        ['Pepetela', 'escritor angolano, pseudônimo de Artur Carlos Maurício Pestana dos Santos', 'poeta cabo-verdiano da geração Claridade'],
        ['Mayombe', 'romance de Pepetela ambientado na luta de libertação de Angola', 'peça teatral portuguesa do século XVI'],
        ['Engajamento', 'postura literária que se posiciona diante de questões políticas e sociais', 'recusa de qualquer tema político na ficção'],
      ],
    },
    {
      id: 'por-litafr-evaristo',
      name: 'Conceição Evaristo',
      description: 'Reconhecer a escrevivência e a literatura afro-brasileira.',
      order: 205,
      prerequisites: ['por-litafr-pepetela'],
      concepts: [
        ['Conceição Evaristo', 'escritora brasileira autora de Ponciá Vicêncio e Olhos D Água', 'poeta moçambicana da resistência colonial'],
        ['Escrevivência', 'conceito que une escrita e vivência de mulheres negras brasileiras', 'técnica de escrita automática surrealista'],
        ['Literatura afro-brasileira', 'produção de autores negros que tematiza ancestralidade, racismo e resistência', 'literatura escrita apenas por autores europeus no Brasil'],
      ],
    },
    {
      id: 'por-litafr-carolina',
      name: 'Carolina Maria de Jesus',
      description: 'Reconhecer a literatura de testemunho de Carolina Maria de Jesus.',
      order: 206,
      prerequisites: ['por-litafr-evaristo'],
      concepts: [
        ['Carolina Maria de Jesus', 'escritora negra brasileira, autora de Quarto de Despejo, publicado em 1960', 'romancista portuguesa do século XX'],
        ['Testemunho literário', 'narrativa que registra a experiência vivida como forma de denúncia', 'narrativa fantástica sem qualquer vínculo com a realidade'],
        ['Literatura marginal', 'produção associada a grupos excluídos que rompe com a norma editorial dominante', 'literatura oficial restrita às academias do século XIX'],
      ],
    },
    {
      id: 'por-litafr-sao-tome',
      name: 'São Tomé e Guiné-Bissau',
      description: 'Reconhecer autores e temas das literaturas são-tomense e guineense.',
      order: 207,
      prerequisites: ['por-litafr-carolina'],
      concepts: [
        ['Literatura são-tomense', 'produção insular de São Tomé e Príncipe, com forte presença de poemas e crônicas', 'produção continental de Angola marcada pela guerra civil'],
        ['Francisco José Tenreiro', 'poeta são-tomense autor de Ilha de Nome Santo', 'romancista moçambicano autor de Terra Sonâmbula'],
        ['Amílcar Cabral', 'líder e pensador guineense-cabo-verdiano da independência', 'escritor angolano do século XXI'],
      ],
    },
    {
      id: 'por-litafr-guerra-colonial',
      name: 'Guerra colonial e pós-independência',
      description: 'Interpretar temas de guerra e construção nacional na literatura.',
      order: 208,
      prerequisites: ['por-litafr-sao-tome'],
      concepts: [
        ['Guerra colonial', 'conflitos entre movimentos de libertação e potência colonial, encerrados na década de 1970', 'conflito europeu entre Portugal e Espanha no século XIX'],
        ['Literatura de testemunho', 'narrativa que relata vivências de guerra e opressão', 'ficção científica sem vínculo com a experiência'],
        ['Pós-independência', 'período seguinte às independências, marcado por projetos nacionais e crises', 'período anterior à chegada dos europeus à África'],
      ],
    },
    {
      id: 'por-litafr-temas',
      name: 'Temas recorrentes',
      description: 'Reconhecer resistência, identidade e memória nas obras estudadas.',
      order: 209,
      prerequisites: ['por-litafr-guerra-colonial'],
      concepts: [
        ['Resistência anticolonial', 'tema da luta cultural e política contra a opressão colonial', 'tema exclusivo do romantismo europeu'],
        ['Identidade', 'questão da construção do eu africano e diaspórico diante do colonialismo', 'norma gramatical que fixa a língua literária'],
        ['Memória', 'recurso de recuperação do passado e da ancestralidade na narrativa', 'esquecimento deliberado de toda a tradição oral'],
      ],
    },
  ],
};

const APPS = {
  'por-litafr-paises': [
    {
      type: 'mc',
      statement: 'Quais são os países africanos de língua oficial portuguesa?',
      correct: 'Angola, Moçambique, Cabo Verde, Guiné-Bissau e São Tomé e Príncipe',
      wrong: ['Brasil, Portugal e Timor-Leste apenas', 'Nigéria, Gana e Quênia', 'Senegal, Mali e Marrocos'],
      explanation: 'Os PALOP são os cinco países africanos de língua oficial portuguesa; Brasil e Portugal estão fora da África.',
    },
    {
      type: 'tf',
      statement: 'Nos países africanos lusófonos, o português é língua oficial e literária, mas convive com línguas nacionais e crioulos.',
      answer: true,
      explanation: 'A oficialidade não elimina as línguas nacionais e crioulos, presentes na vida social e na literatura.',
    },
  ],
  'por-litafr-oratura': [
    {
      type: 'mc',
      statement: 'A oralitura designa:',
      correct: 'a transmissão literária pela oralidade, valorizada como tradição cultural',
      wrong: ['a literatura impressa apenas em jornais', 'o texto escrito em latim medieval', 'o cânone de obras europeias traduzidas'],
      explanation: 'O termo une oralidade e literatura, reconhecendo o valor estético da tradição oral africana.',
    },
    {
      type: 'tf',
      statement: 'O griot é contador de histórias e guardião da memória oral na África Ocidental.',
      answer: true,
      explanation: 'Ele preserva contos, genealogias e cantos, transmitindo a tradição entre gerações.',
    },
  ],
  'por-litafr-mocambique': [
    {
      type: 'mc',
      statement: 'Qual destes autores é moçambicano?',
      correct: 'Mia Couto',
      wrong: ['Pepetela', 'Carolina Maria de Jesus', 'Aimé Césaire'],
      explanation: 'Mia Couto nasceu em Beira, Moçambique; Pepetela é angolano, Carolina é brasileira e Césaire é martinicano.',
    },
    {
      type: 'tf',
      statement: 'Noémia de Sousa, poetisa moçambicana conhecida como Vera Micaia, é voz da negritude e da resistência.',
      answer: true,
      explanation: 'Sua poesia denuncia o colonialismo e afirma a identidade negra moçambicana.',
    },
  ],
  'por-litafr-angola': [
    {
      type: 'mc',
      statement: 'Qual obra é de um autor angolano?',
      correct: 'Mayombe, de Pepetela',
      wrong: ['Terra Sonâmbula, de Mia Couto', 'Ilha de Nome Santo, de Tenreiro', 'Quarto de Despejo, de Carolina Maria de Jesus'],
      explanation: 'Mayombe é de Pepetela, angolano; as outras obras são moçambicana, são-tomense e brasileira.',
    },
    {
      type: 'tf',
      statement: 'Ondjaki é escritor angolano contemporâneo, autor de Bom Dia, Camaradas.',
      answer: true,
      explanation: 'Ondjaki integra a literatura angolana contemporânea, com prosa e poesia.',
    },
  ],
  'por-litafr-cabo-verde': [
    {
      type: 'mc',
      statement: 'A revista Claridade, iniciada em 1936, foi:',
      correct: 'movimento literário cabo-verdiano, marcado por crioulidade e temas insulares',
      wrong: ['movimento romântico português', 'grupo angolano de poesia de guerra', 'coletânea brasileira de contos modernistas'],
      explanation: 'Claridade é o marco do modernismo cabo-verdiano, com atenção à seca, à emigração e à cultura crioula.',
    },
    {
      type: 'tf',
      statement: 'O crioulo cabo-verdiano é uma língua crioula de base portuguesa falada no arquipélago.',
      answer: true,
      explanation: 'É uma das línguas nacionais de Cabo Verde, ao lado do português oficial.',
    },
  ],
  'por-litafr-negritude': [
    {
      type: 'mc',
      statement: 'A negritude é um movimento que:',
      correct: 'valoriza a cultura negra e combate o colonialismo e a assimilação',
      wrong: ['defende a assimilação total da cultura europeia', 'propõe o retorno à escrita exclusiva em latim', 'é um estilo arquitetônico gótico'],
      explanation: 'Surgido no século XX, afirma a identidade negra e critica a dominação colonial.',
    },
    {
      type: 'tf',
      statement: 'Aimé Césaire, poeta martinicano, cunhou o termo negritude no século XX, e Senghor foi um de seus formuladores.',
      answer: true,
      explanation: 'Césaire cunhou o termo e Senghor o desenvolveu como poeta e político senegalês.',
    },
  ],
  'por-litafr-pan-africanismo': [
    {
      type: 'mc',
      statement: 'O pan-africanismo propõe:',
      correct: 'união e libertação dos povos africanos e da diáspora',
      wrong: ['a partilha da África entre potências europeias', 'a restauração do império colonial português', 'a literatura apenas de entretenimento cortesão'],
      explanation: 'O movimento articula solidariedade e emancipação dos povos africanos e descendentes.',
    },
    {
      type: 'tf',
      statement: 'As independências africanas do século XX encerraram o domínio colonial em vários países e alimentaram a literatura de combate.',
      answer: true,
      explanation: 'Escritores engajaram-se na denúncia colonial e na construção das nações independentes.',
    },
  ],
  'por-litafr-mia-couto': [
    {
      type: 'mc',
      statement: 'Em que se destaca o estilo de Mia Couto?',
      correct: 'na invenção lexical (neologismos) e na mistura com falares moçambicanos',
      wrong: ['no uso exclusivo de vocabulário arcaico sem alterações', 'na escrita apenas em latim', 'na tradução literal do inglês'],
      explanation: 'Mia Couto reinventa palavras e incorpora a oralidade de Moçambique à sua prosa.',
    },
    {
      type: 'tf',
      statement: 'Terra Sonâmbula mistura guerra, oralidade e sonho no contexto moçambicano.',
      answer: true,
      explanation: 'O romance entrelaça narrativas e cadernos, retratando a guerra civil e a tradição oral.',
    },
  ],
  'por-litafr-pepetela': [
    {
      type: 'mc',
      statement: 'Mayombe, de Pepetela, tem como ambientação:',
      correct: 'a luta de libertação de Angola',
      wrong: ['a corte portuguesa do século XVI', 'as secas de Cabo Verde', 'o modernismo brasileiro'],
      explanation: 'O romance se passa em um acampamento guerrilheiro na fase da luta pela independência angolana.',
    },
    {
      type: 'tf',
      statement: 'Pepetela é o pseudônimo do escritor angolano Artur Carlos Maurício Pestana dos Santos.',
      answer: true,
      explanation: 'O angolano Pepetela é também autor de Geração da Utopia.',
    },
  ],
  'por-litafr-evaristo': [
    {
      type: 'mc',
      statement: 'O conceito de escrevivência, de Conceição Evaristo, une:',
      correct: 'escrita e vivência de mulheres negras brasileiras',
      wrong: ['escrita automática surrealista', 'tradução de poemas africanos', 'crônica de viagem europeia'],
      explanation: 'A escrevivência parte da experiência vivida como matéria e método da escrita.',
    },
    {
      type: 'tf',
      statement: 'Conceição Evaristo é autora de Ponciá Vicêncio e Olhos d\'água.',
      answer: true,
      explanation: 'As duas obras integram a literatura afro-brasileira contemporânea de autoria negra.',
    },
  ],
  'por-litafr-carolina': [
    {
      type: 'mc',
      statement: 'Quarto de Despejo, de Carolina Maria de Jesus, é exemplo de:',
      correct: 'literatura de testemunho, com registro da experiência vivida e denúncia social',
      wrong: ['romance fantástico sem vínculo com a realidade', 'poema épico da colonização', 'ensaio científico sobre urbanismo'],
      explanation: 'O diário narra a vida na favela e a fome, convertendo a vivência em denúncia.',
    },
    {
      type: 'tf',
      statement: 'Quarto de Despejo é um diário escrito por Carolina Maria de Jesus, publicado em 1960.',
      answer: true,
      explanation: 'A obra foi publicada em 1960 e a tornou uma das principais vozes da literatura marginal brasileira.',
    },
  ],
  'por-litafr-sao-tome': [
    {
      type: 'mc',
      statement: 'Francisco José Tenreiro é autor de:',
      correct: 'Ilha de Nome Santo, obra da literatura são-tomense',
      wrong: ['Terra Sonâmbula', 'Mayombe', 'Quarto de Despejo'],
      explanation: 'Tenreiro é o grande nome inicial da poesia são-tomense; as demais obras são de Mia Couto, Pepetela e Carolina.',
    },
    {
      type: 'tf',
      statement: 'Amílcar Cabral foi líder e pensador guineense-cabo-verdiano da independência.',
      answer: true,
      explanation: 'Cabral dirigiu a luta pela independência da Guiné-Bissau e de Cabo Verde e escreveu sobre cultura e libertação.',
    },
  ],
  'por-litafr-guerra-colonial': [
    {
      type: 'mc',
      statement: 'A guerra colonial envolveu:',
      correct: 'movimentos de libertação e a potência colonial, encerrando-se na década de 1970',
      wrong: ['Portugal e Espanha no século XIX', 'Brasil e Paraguai no século XIX', 'Angola e Congo em disputa territorial no século XXI'],
      explanation: 'Os conflitos de libertação contra Portugal se encerraram após 1974, com as independências em 1975.',
    },
    {
      type: 'tf',
      statement: 'O período pós-independência é marcado por projetos nacionais e crises, tema de várias obras literárias.',
      answer: true,
      explanation: 'A literatura posterior às independências também trata das guerras civis e dos desafios de construção nacional.',
    },
  ],
  'por-litafr-temas': [
    {
      type: 'mc',
      statement: 'Qual conjunto reúne temas recorrentes nessas literaturas?',
      correct: 'resistência, identidade e memória',
      wrong: ['paisagismo urbano, astronomia e esportes', 'norma gramatical, ortografia e métrica latina', 'moda, culinária francesa e turismo'],
      explanation: 'A luta contra a opressão, a construção da identidade e a recuperação do passado são eixos frequentes.',
    },
    {
      type: 'tf',
      statement: 'A memória é um recurso de recuperação do passado e da ancestralidade na narrativa africana e diaspórica.',
      answer: true,
      explanation: 'Ela reconecta os textos à tradição oral e às histórias silenciadas pelo colonialismo.',
    },
  ],
};

for (const skill of spec.skills) {
  const apps = APPS[skill.id];
  if (!apps) throw new Error(`apps ausentes para ${skill.id}`);
  skill.apps = apps;
}

export default spec;
