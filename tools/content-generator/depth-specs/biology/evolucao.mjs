// Evolução (orderIndex 3).
const S = (id, name, description, order, prerequisites, concepts, extra = {}) => ({
  id, name, description, order, prerequisites, concepts, ...extra,
});

const P = 'bio-evolucao';

const spec = {
  discipline: 'biology',
  subject: 'evolucao',
  orderIndex: 3,
  title: 'Evolução — das ideias evolucionistas à genética de populações',
  description: 'Trilha completa de evolução: Lamarck e Darwin, evidências, neodarwinismo, especiação, adaptação e padrões de seleção.',
  context: 'Este tema estuda como as populações mudam ao longo das gerações e quais mecanismos explicam a diversidade da vida.',
  resources: [
    { title: 'Wikipédia — Evolução', url: 'https://pt.wikipedia.org/wiki/Evolu%C3%A7%C3%A3o', kind: 'article' },
    { title: 'Wikipédia — Seleção natural', url: 'https://pt.wikipedia.org/wiki/Sele%C3%A7%C3%A3o_natural', kind: 'article' },
  ],
  skills: [
    S(`${P}-ideias`, 'Das ideias fixistas a Darwin', 'Comparar fixismo, lamarckismo e darwinismo.', 101, [], [
      ['Fixismo', 'ideia de que as espécies foram criadas prontas e permanecem imutáveis ao longo do tempo', 'ideia de que as espécies se transformam lentamente ao longo das gerações'],
      ['Lamarckismo', 'teoria em que o uso e o desuso dos órgãos e a herança de caracteres adquiridos explicam a evolução', 'teoria em que a seleção natural elimina os menos aptos e preserva os mais adaptados'],
      ['Darwinismo', 'teoria da evolução por seleção natural, com descendência com modificação a partir de ancestrais comuns', 'teoria de que as espécies são imutáveis desde a criação'],
      ['Seleção natural', 'mecanismo em que indivíduos com características vantajosas sobrevivem e deixam mais descendentes', 'processo em que o ambiente induz mutações para atender às necessidades do organismo'],
      ['Ancestral comum', 'espécie ancestral da qual descendem, ao longo do tempo, linhagens diferentes', 'primeira célula que surgiu espontaneamente em cada continente separadamente'],
    ], {
      apps: [
        {
          type: 'mc',
          statement: 'Qual é a principal diferença entre o lamarckismo e o darwinismo?',
          correct: 'Lamarck defendia o uso e desuso e a herança de caracteres adquiridos; Darwin propôs a seleção natural sobre variações preexistentes',
          wrong: [
            'Lamarck defendia a seleção natural; Darwin, a herança dos caracteres adquiridos',
            'Lamarck acreditava na imutabilidade das espécies; Darwin, na criação divina',
            'Lamarck propunha a evolução por mutações; Darwin, por deriva genética',
          ],
          explanation: 'Para Lamarck, o ambiente induziria mudanças no corpo (uso e desuso), transmitidas aos descendentes. Para Darwin, as variações já existem ao acaso e o ambiente seleciona as mais vantajosas, que deixam mais descendentes.',
        },
        {
          type: 'tf',
          statement: 'Para Darwin, a seleção natural atua sobre a variabilidade já existente na população, e não criando variação sob demanda.',
          answer: true,
          explanation: 'A variabilidade genética surge por mutação e recombinação, sem relação com a necessidade do organismo; a seleção natural apenas altera a frequência das características já presentes.',
        },
      ],
    }),
    S(`${P}-evidencias`, 'Evidências da evolução', 'Reconhecer fósseis, homologias, analogias e órgãos vestigiais como evidências evolutivas.', 111, [`${P}-ideias`], [
      ['Fóssil', 'resto ou vestígio de organismo antigo preservado em rochas ou sedimentos', 'estrutura interna de um órgão atual comparada entre espécies'],
      ['Homologia', 'semelhança anatômica entre órgãos de mesma origem embrionária com funções possivelmente diferentes', 'semelhança de função entre órgãos com origens embrionárias diferentes'],
      ['Analogia', 'semelhança de função entre estruturas com origens embrionárias diferentes, resultante de convergência adaptativa', 'semelhança de origem entre órgãos que desempenham funções diferentes'],
      ['Órgão vestigial', 'estrutura reduzida que permanece no organismo sem exercer a função original', 'estrutura que surge por mutação para executar uma nova função'],
      ['Evidências da evolução', 'dados da paleontologia, anatomia comparada, embriologia, biogeografia e bioquímica que sustentam a descendência com modificação', 'provas de que cada espécie foi criada independentemente e não se relaciona com as demais'],
    ], {
      apps: [
        {
          type: 'mc',
          statement: 'As asas de um morcego e as asas de um inseto desempenham a mesma função, mas têm origens embrionárias diferentes. Como classificar essa semelhança?',
          correct: 'analogia, resultado de convergência adaptativa',
          wrong: [
            'homologia, por terem descendido de um ancestral alado comum',
            'órgão vestigial, por terem perdido a função original',
            'adaptação lamarckista, por terem surgido pelo uso do voo',
          ],
          explanation: 'Estruturas com a mesma função, mas origens embrionárias distintas, são análogas. Asas de morcego (mamífero) e de inseto evoluíram independentemente em resposta ao voo, exemplo de convergência adaptativa.',
        },
        {
          type: 'tf',
          statement: 'O registro fóssil mostra que formas de vida do passado diferem das atuais e aparece em camadas rochosas com distribuição compatível com a evolução.',
          answer: true,
          explanation: 'Os fósseis documentam linhagens extintas e intermediárias, e sua distribuição em rochas de diferentes idades é consistente com a origem comum e a mudança gradual ao longo do tempo geológico.',
        },
      ],
    }),
    S(`${P}-neodarwinismo`, 'Neodarwinismo e fontes de variação', 'Explicar a teoria sintética e os fatores que alteram frequências alélicas.', 201, [`${P}-evidencias`], [
      ['Neodarwinismo', 'teoria sintética que integra seleção natural com mutação, recombinação, deriva e fluxo gênico', 'teoria que retoma o uso e desuso como principal mecanismo evolutivo'],
      ['Variabilidade genética', 'diferença entre os genótipos dos indivíduos de uma população, gerada por mutação e recombinação', 'uniformidade genética dos indivíduos de uma população mantida pela seleção natural'],
      ['Recombinação gênica', 'troca e embaralhamento de segmentos de DNA, inclusive crossing-over e distribuição independente dos cromossomos na meiose', 'alteração espontânea de uma base do DNA em um único indivíduo'],
      ['Deriva genética', 'variação aleatória das frequências alélicas, mais intensa em populações pequenas', 'migração de indivíduos que introduz novos alelos em uma população'],
      ['Fluxo gênico', 'movimento de alelos entre populações pela migração e reprodução de indivíduos', 'mudança aleatória das frequências alélicas em populações pequenas'],
    ], {
      apps: [
        {
          type: 'mc',
          statement: 'Um pequeno grupo de aves é levado por uma tempestade a uma ilha isolada e funda uma nova população. Qual fator explica melhor as diferenças iniciais de frequências alélicas em relação à população original?',
          correct: 'efeito do fundador, um caso de deriva genética',
          wrong: [
            'seleção natural direcional, que favorece alelos específicos',
            'fluxo gênico contínuo entre a ilha e o continente',
            'recombinação gênica durante a meiose das aves fundadoras',
          ],
          explanation: 'Quando um pequeno número de indivíduos funda uma população, a amostra de alelos que eles carregam pode não representar a população original. Esse efeito aleatório é o efeito do fundador, tipo especial de deriva genética.',
        },
        {
          type: 'tf',
          statement: 'A deriva genética é aleatória e pode alterar frequências alélicas mesmo sem seleção natural.',
          answer: true,
          explanation: 'A deriva decorre da amostragem aleatória de gametas de uma geração para outra. Em populações pequenas, um alelo pode simplesmente se perder ou se fixar por acaso.',
        },
      ],
    }),
    S(`${P}-especiacao`, 'Especiação e conceitos de espécie', 'Diferenciar tipos de isolamento e vias de especiação.', 211, [`${P}-neodarwinismo`], [
      ['Especiação', 'processo de formação de novas espécies a partir de populações que passam a se isolar', 'extinção de espécies que não se adaptam às mudanças ambientais'],
      ['Isolamento geográfico', 'separação de populações por barreira física, como rios, montanhas ou oceanos', 'impossibilidade de cruzamento por diferenças de comportamento ou de gametas'],
      ['Isolamento reprodutivo', 'situações em que populações não produzem descendentes férteis entre si', 'separação física entre populações causada por um rio'],
      ['Anagênese', 'transformação gradual de uma linhagem ao longo do tempo, sem ramificação', 'divisão de uma linhagem em duas ou mais linhagens simultaneamente'],
      ['Cladogênese', 'ramificação de uma linhagem ancestral em duas ou mais linhagens distintas', 'transformação de uma linhagem única sem que surjam novas ramificações'],
    ], {
      apps: [
        {
          type: 'mc',
          statement: 'Duas populações de um mesmo animal ficam separadas por um rio por milênios; depois, mesmo reunidas, não produz em descendentes férteis. O que ocorreu?',
          correct: 'especiação alopátrica, com isolamento geográfico seguido de isolamento reprodutivo',
          wrong: [
            'especiação simpátrica, sem qualquer barreira geográfica',
            'deriva genética sem acúmulo de diferenças entre as populações',
            'fluxo gênico intenso entre as populações separadas pelo rio',
          ],
          explanation: 'A barreira geográfica (rio) interrompe o fluxo gênico; as populações acumulam diferenças genéticas por seleção, deriva e mutação. Ao se encontrarem, o isolamento reprodutivo já está estabelecido: é a especiação alopátrica.',
        },
        {
          type: 'tf',
          statement: 'Na especiação simpátrica, novas espécies surgem sem isolamento geográfico entre as populações.',
          answer: true,
          explanation: 'Na especiação simpátrica, a divergência ocorre em uma mesma área, geralmente por isolamento ecológico, comportamental ou reprodutivo, como na poliploidia em plantas ou na mudança de hospedeiro em insetos.',
        },
      ],
    }),
    S(`${P}-adaptacao`, 'Adaptação e padrões macroevolutivos', 'Reconhecer adaptação, convergência, irradiação e coevolução.', 301, [`${P}-especiacao`], [
      ['Adaptação evolutiva', 'característica herdável que aumenta a sobrevivência e o sucesso reprodutivo em um ambiente', 'mudança individual no corpo de um organismo ao longo da vida em resposta ao ambiente'],
      ['Convergência adaptativa', 'surgimento independente de características semelhantes em linhagens não relacionadas sujeitas a ambientes parecidos', 'diversificação de uma mesma linhagem em muitas formas diferentes em pouco tempo'],
      ['Irradiação adaptativa', 'diversificação de uma linhagem em várias espécies com adaptações distintas a ambientes diferentes', 'semelhança entre espécies não aparentadas que vivem em ambientes diferentes'],
      ['Coevolução', 'evolução recíproca de duas ou mais espécies que interagem, como flores e seus polinizadores', 'evolução de uma espécie isolada sem interação com outras'],
    ], {
      apps: [
        {
          type: 'mc',
          statement: 'Os tentilhões de Darwin, com bicos adaptados a diferentes tipos de alimento, são um exemplo clássico de qual processo?',
          correct: 'irradiação adaptativa a partir de um ancestral comum',
          wrong: [
            'convergência adaptativa entre espécies sem parentesco próximo',
            'herança de caracteres adquiridos pelo uso do bico',
            'deriva genética de uma única geração',
          ],
          explanation: 'As espécies de tentilhões descendem de um ancestral comum que colonizou as ilhas Galápagos e se diversificou em nichos diferentes, cada um com um formato de bico mais adequado ao alimento disponível: irradiação adaptativa.',
        },
        {
          type: 'tf',
          statement: 'A adaptação evolutiva resulta do processo histórico de seleção natural sobre variações herdáveis, e não de uma mudança intencional do indivíduo.',
          answer: true,
          explanation: 'Indivíduos não se adaptam por vontade própria; populações evoluem. Mutações e recombinações geram variação, e a seleção natural favorece os genótipos que deixam mais descendentes em um ambiente específico.',
        },
      ],
    }),
    S(`${P}-padroes`, 'Padrões de seleção natural', 'Diferenciar seleção direcional, estabilizadora e disruptiva e o equilíbrio pontuado.', 311, [`${P}-adaptacao`], [
      ['Seleção direcional', 'seleção que favorece um dos extremos da variação fenotípica, deslocando a média da população', 'seleção que elimina os dois extremos e mantém a média da população'],
      ['Seleção estabilizadora', 'seleção que favorece os fenótipos intermediários e reduz a variância', 'seleção que elimina os fenótipos intermediários e desloca a média para um extremo'],
      ['Seleção disruptiva', 'seleção que favorece os dois extremos e desfavorece os fenótipos intermediários', 'seleção que desloca a média para um dos extremos da distribuição'],
      ['Equilíbrio pontuado', 'modelo em que as espécies passam por longos períodos de estabilidade interrompidos por episódios rápidos de mudança', 'modelo em que a evolução ocorre sempre a taxa constante e lenta, sem episódios rápidos'],
    ], {
      apps: [
        {
          type: 'mc',
          statement: 'Em uma ilha, pássaros com bicos muito finos ou muito grossos conseguem explorar dois tipos de semente, enquanto os de bico intermediário têm dificuldade. Que padrão de seleção tende a ocorrer?',
          correct: 'seleção disruptiva, que favorece os dois extremos',
          wrong: [
            'seleção estabilizadora, que favorece o fenótipo intermediário',
            'seleção direcional, que desloca a média para um dos extremos',
            'deriva genética, que independe do fenótipo dos indivíduos',
          ],
          explanation: 'Quando os fenótipos intermediários são desfavorecidos e os dois extremos são favorecidos em nichos diferentes, a seleção é disruptiva e pode levar à formação de duas classes fenotípicas e, eventualmente, à especiação.',
        },
        {
          type: 'tf',
          statement: 'O equilíbrio pontuado propõe que a evolução combina longos períodos de estabilidade com episódios rápidos de mudança.',
          answer: true,
          explanation: 'Eldredge e Gould propuseram o equilíbrio pontuado em contraste com o gradualismo estrito: o registro fóssil mostra estases longas e mudanças concentradas em intervalos geológicos breves.',
        },
      ],
    }),
  ],
};

export default spec;
