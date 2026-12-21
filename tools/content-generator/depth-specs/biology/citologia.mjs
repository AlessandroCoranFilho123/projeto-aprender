// Citologia (orderIndex 1).
const S = (id, name, description, order, prerequisites, concepts, extra = {}) => ({
  id, name, description, order, prerequisites, concepts, ...extra,
});

const P = 'bio-citologia';

const spec = {
  discipline: 'biology',
  subject: 'citologia',
  orderIndex: 1,
  title: 'Citologia — estrutura e função da célula',
  description: 'Trilha completa de citologia: células procariontes e eucariontes, membrana, organelas, divisão celular, respiração e fotossíntese.',
  context: 'Este tema estuda a célula como unidade da vida, relacionando estrutura, transporte, divisão e metabolismo.',
  resources: [
    { title: 'Wikipédia — Citologia', url: 'https://pt.wikipedia.org/wiki/Citologia', kind: 'article' },
    { title: 'Wikipédia — Célula', url: 'https://pt.wikipedia.org/wiki/C%C3%A9lula', kind: 'article' },
  ],
  skills: [
    S(`${P}-celulas`, 'Células procarióticas e eucarióticas',
      'Diferenciar células procariontes e eucariontes e reconhecer a teoria celular.',
      101, [], [
        ['Teoria celular', 'todos os seres vivos são formados por células, que surgem de outras células preexistentes', 'as células podem surgir espontaneamente da matéria sem vida'],
        ['Célula procariótica', 'célula sem núcleo delimitado e sem organelas membranosas, com DNA no nucleoide', 'célula com núcleo delimitado por carioteca e retículo endoplasmático'],
        ['Célula eucariótica', 'célula com núcleo delimitado por carioteca e organelas membranosas no citoplasma', 'célula sem núcleo e sem qualquer membrana interna'],
        ['Nucleoide', 'região da célula procariótica onde fica o DNA circular, sem membrana envolvente', 'organela eucariótica que contém o material genético e o nucléolo'],
      ], {
        apps: [
          {
            type: 'tf',
            statement: 'As bactérias são formadas por células procarióticas, sem núcleo delimitado por carioteca.',
            answer: true,
            explanation: 'Procariontes têm o DNA em uma região chamada nucleoide, sem envoltório nuclear e sem organelas membranosas; as bactérias são o exemplo clássico.',
          },
          {
            type: 'mc',
            statement: 'Qual diferença entre células procarióticas e eucarióticas é correta?',
            correct: 'a célula procariótica não tem núcleo delimitado nem organelas membranosas; a eucariótica tem núcleo e organelas membranosas',
            wrong: [
              'a célula procariótica tem núcleo e a eucariótica não tem',
              'ambas têm núcleo, mas só a procariótica tem ribossomos',
              'a célula eucariótica não tem membrana plasmática, e a procariótica tem',
            ],
            explanation: 'Procariontes (bactérias e arqueias) têm DNA disperso no nucleoide e não possuem organelas membranosas. Eucariontes têm núcleo com carioteca e organelas membranosas; ambos os tipos possuem membrana plasmática e ribossomos.',
          },
        ],
      }),
    S(`${P}-membrana`, 'Membrana plasmática e transporte',
      'Explicar a organização da membrana e os tipos de transporte através dela.',
      111, [`${P}-celulas`], [
        ['Membrana plasmática', 'bicamada de fosfolipídios com proteínas que controla a entrada e a saída de substâncias', 'camada rígida de celulose que envolve todas as células animais'],
        ['Difusão simples', 'passagem do soluto do meio mais concentrado para o menos concentrado, sem gasto de ATP', 'transporte contra o gradiente de concentração com gasto de energia'],
        ['Osmose celular', 'passagem de água do meio menos concentrado para o mais concentrado, através de membrana semipermeável', 'passagem de sais do meio hipotônico para o hipertônico com gasto de ATP'],
        ['Transporte ativo', 'movimento de substâncias contra o gradiente de concentração com gasto de energia', 'passagem de substâncias a favor do gradiente sem proteína transportadora'],
      ], {
        apps: [
          {
            type: 'mc',
            statement: 'Uma célula animal é colocada em uma solução hipotônica. O que se espera que aconteça?',
            correct: 'entrada de água por osmose, podendo levar à lise celular',
            wrong: [
              'saída de água por osmose, com murchamento da célula',
              'equilíbrio imediato, sem fluxo de água',
              'entrada de solutos por transporte ativo, sem variação de volume',
            ],
            explanation: 'Solução hipotônica tem menor concentração de solutos que o citoplasma; a água entra por osmose, a célula incha e pode romper (lise). Em solução hipertônica, ocorre o contrário: saída de água e murchamento.',
          },
          {
            type: 'tf',
            statement: 'A difusão facilitada usa proteínas transportadoras da membrana e ocorre a favor do gradiente, sem gasto de ATP.',
            answer: true,
            explanation: 'Proteínas canal ou carreadoras ajudam substâncias polares a atravessar a bicamada lipídica a favor do gradiente de concentração; por não gastar ATP, é transporte passivo, diferente do transporte ativo.',
          },
        ],
      }),
    S(`${P}-organelas`, 'Organelas celulares e suas funções',
      'Relacionar cada organela à sua função na célula.',
      201, [`${P}-membrana`], [
        ['Mitocôndria', 'organela que realiza a respiração celular aeróbica e produz a maior parte do ATP da célula', 'organela que realiza a fotossíntese e armazena amido'],
        ['Ribossomo', 'estrutura que traduz o RNA mensageiro em cadeias de aminoácidos', 'organela que digere macromoléculas com enzimas hidrolíticas'],
        ['Complexo de Golgi', 'organela que modifica, empacota e exporta proteínas em vesículas', 'organela que oxida ácidos graxos e produz peróxido de hidrogênio'],
        ['Lisossomo', 'vesícula com enzimas hidrolíticas que digere material intracelular e externo', 'organela responsável pela síntese de lipídios da membrana'],
      ], {
        apps: [
          {
            type: 'mc',
            statement: 'Qual organela é especialmente abundante em células com alta demanda de síntese de proteínas para exportação, como as células pancreáticas?',
            correct: 'retículo endoplasmático rugoso, com ribossomos aderidos à membrana',
            wrong: [
              'lisossomo, rico em enzimas digestivas',
              'complexo de Golgi, que armazena lipídios',
              'vacúolo central, que regula a pressão osmótica',
            ],
            explanation: 'O retículo endoplasmático rugoso tem ribossomos aderidos que traduzem proteínas destinadas à secreção; elas são processadas no complexo de Golgi e exportadas em vesículas.',
          },
          {
            type: 'tf',
            statement: 'Os lisossomos participam da digestão intracelular e da autofagia, degradando organelas velhas.',
            answer: true,
            explanation: 'Lisossomos contêm hidrolases ácidas que digerem material fagocitado e organelas desgastadas (autofagia), reciclando moléculas; a fusão com vesículas forma o fagolisossomo.',
          },
        ],
      }),
    S(`${P}-divisao`, 'Mitose, meiose e ciclo celular',
      'Diferenciar mitose e meiose e acompanhar as fases da divisão celular.',
      211, [`${P}-organelas`], [
        ['Interfase', 'fase de crescimento e duplicação do DNA que antecede a divisão celular', 'fase em que os cromossomos são separados para os polos da célula'],
        ['Mitose', 'divisão que mantém o número de cromossomos e forma duas células geneticamente idênticas', 'divisão que reduz o número de cromossomos à metade e forma quatro células diferentes'],
        ['Meiose', 'duas divisões sucessivas que reduzem o número de cromossomos à metade e formam quatro células', 'divisão equacional que mantém o número de cromossomos e forma duas células idênticas'],
        ['Crossing-over', 'troca de segmentos entre cromátides homólogas na prófase I que gera variabilidade', 'separação das cromátides irmãs na anáfase da mitose'],
      ], {
        apps: [
          {
            type: 'numeric',
            statement: 'Uma célula humana diploide tem 46 cromossomos. Após uma meiose completa, quantos cromossomos tem cada célula-filha?',
            value: 23,
            explanation: 'A meiose reduz o número de cromossomos pela metade: 46/2 = 23 cromossomos em cada uma das quatro células-filhas haploides.',
          },
          {
            type: 'mc',
            statement: 'Qual é a principal diferença entre mitose e meiose?',
            correct: 'a mitose gera duas células idênticas com o mesmo número de cromossomos; a meiose gera quatro células haploides geneticamente diferentes',
            wrong: [
              'a mitose gera quatro células haploides; a meiose gera duas células diploides',
              'a mitose ocorre apenas em células sexuais; a meiose, apenas em células somáticas',
              'a mitose reduz o número de cromossomos; a meiose mantém esse número',
            ],
            explanation: 'Na mitose, uma célula diploide origina duas células com o mesmo número de cromossomos (2n para 2n), usadas no crescimento e na renovação de tecidos. Na meiose, duas divisões geram quatro células haploides (n), com crossing-over e segregação independente.',
          },
        ],
      }),
    S(`${P}-respiracao`, 'Respiração celular e fermentação',
      'Comparar as vias de obtenção de energia na presença e na ausência de oxigênio.',
      301, [`${P}-divisao`], [
        ['Respiração celular aeróbica', 'conjunto de reações que oxida a glicose com consumo de oxigênio, liberando gás carbônico, água e ATP', 'processo que converte energia luminosa em energia química nos cloroplastos'],
        ['Fermentação láctica', 'via anaeróbica que reduz o piruvato a lactato e regenera o NAD+ no citoplasma', 'via aeróbica que oxida a glicose na mitocôndria com consumo de oxigênio'],
        ['Respiração anaeróbica', 'produção de ATP usando aceptores finais de elétrons diferentes do oxigênio', 'produção de ATP que só acontece na presença de oxigênio molecular'],
        ['Rendimento energético', 'a respiração aeróbica rende muito mais ATP por molécula de glicose do que a fermentação', 'a fermentação rende mais ATP por glicose do que a respiração aeróbica'],
      ], {
        apps: [
          {
            type: 'mc',
            statement: 'Quando uma célula muscular trabalha intensamente e o oxigênio é insuficiente, qual processo garante a produção de ATP?',
            correct: 'fermentação láctica no citoplasma, que regenera NAD+ e reduz piruvato a lactato',
            wrong: [
              'respiração celular aeróbica na mitocôndria, que usa o próprio ATP',
              'fotossíntese, que repõe o oxigênio no citoplasma',
              'ciclo do nitrogênio, que transfere elétrons ao piruvato',
            ],
            explanation: 'Sem O2 suficiente, a cadeia respiratória para; o piruvato é reduzido a lactato pela lactato desidrogenase, regenerando NAD+ para que a glicólise continue. O rendimento de ATP é pequeno, mas rápido.',
          },
          {
            type: 'tf',
            statement: 'A respiração anaeróbica também pode produzir ATP usando aceptores finais de elétrons diferentes do oxigênio, como o nitrato.',
            answer: true,
            explanation: 'Algumas bactérias realizam respiração anaeróbica: a cadeia transportadora usa aceptores alternativos (nitrato, sulfato, fumarato) em vez do oxigênio, gerando ATP por quimiosmose.',
          },
        ],
      }),
    S(`${P}-fotossintese`, 'Fotossíntese e quimiossíntese',
      'Explicar as etapas da fotossíntese e diferenciá-la da quimiossíntese.',
      311, [`${P}-respiracao`], [
        ['Fotossíntese', 'síntese de matéria orgânica a partir de gás carbônico e água usando energia luminosa', 'degradação da glicose em piruvato com liberação de energia'],
        ['Fase clara', 'etapa dependente de luz que produz ATP e NADPH com a fotólise da água', 'etapa que fixa o gás carbônico em matéria orgânica sem depender de luz'],
        ['Ciclo de Calvin', 'etapa que fixa o gás carbônico e forma glicose usando ATP e NADPH', 'etapa que quebra a água e libera oxigênio no interior do tilacoide'],
        ['Clorofila', 'pigmento que absorve luz, principalmente nos comprimentos de onda azul e vermelho', 'proteína que transporta elétrons do NADPH para o oxigênio na mitocôndria'],
        ['Quimiossíntese', 'produção de matéria orgânica usando energia liberada por reações entre compostos inorgânicos, sem luz', 'produção de matéria orgânica usando exclusivamente a luz solar e clorofila'],
      ], {
        apps: [
          {
            type: 'tf',
            statement: 'Na fotossíntese, o oxigênio liberado tem origem na fotólise da água na fase clara.',
            answer: true,
            explanation: 'Na fase clara, a luz excita a clorofila e a fotólise da água fornece elétrons e prótons, liberando O2 como produto; o gás carbônico é usado apenas no ciclo de Calvin.',
          },
          {
            type: 'mc',
            statement: 'Em qual etapa da fotossíntese o gás carbônico é fixado em matéria orgânica?',
            correct: 'no ciclo de Calvin, com gasto de ATP e NADPH produzidos na fase clara',
            wrong: [
              'na fase clara, durante a fotólise da água',
              'na cadeia respiratória, dentro das mitocôndrias',
              'na fermentação, com redução do piruvato a lactato',
            ],
            explanation: 'O ciclo de Calvin ocorre no estroma do cloroplasto: a enzima RuBisCO incorpora o CO2 a uma cadeia carbônica, que é reduzida a glicose usando ATP e NADPH da fase clara.',
          },
        ],
      }),
  ],
};

export default spec;
