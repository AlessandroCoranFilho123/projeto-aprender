// Fisiologia humana (orderIndex 5).
const S = (id, name, description, order, prerequisites, concepts, extra = {}) => ({
  id, name, description, order, prerequisites, concepts, ...extra,
});

const P = 'bio-fisiologia';

const spec = {
  discipline: 'biology',
  subject: 'fisiologia-humana',
  orderIndex: 5,
  title: 'Fisiologia humana — sistemas e homeostase',
  description: 'Trilha de fisiologia humana: digestão, circulação, respiração, excreção, sistema nervoso e sistema endócrino.',
  context: 'Este tema estuda como os sistemas do corpo humano trabalham integrados para manter a homeostase.',
  resources: [
    { title: 'Wikipédia — Fisiologia', url: 'https://pt.wikipedia.org/wiki/Fisiologia', kind: 'article' },
    { title: 'Wikipédia — Homeostase', url: 'https://pt.wikipedia.org/wiki/Homeostase', kind: 'article' },
  ],
  skills: [
    S(`${P}-digestao`, 'Sistema digestório', 'Explicar digestão mecânica e química e a absorção de nutrientes.', 101, [], [
      ['Sistema digestório', 'conjunto de órgãos que transformam o alimento em moléculas absorvíveis e eliminam resíduos', 'conjunto de órgãos que trocam gases entre o sangue e o ar atmosférico'],
      ['Enzima digestiva', 'proteína que acelera a quebra de macromoléculas em moléculas menores, como amido, proteínas e lipídios', 'hormônio que aumenta a glicemia e estimula a quebra do glicogênio hepático'],
      ['Vilosidade intestinal', 'dobra da mucosa do intestino delgado que amplia a superfície de absorção de nutrientes', 'estrutura do estômago que secreta ácido clorídrico e pepsina'],
      ['Peristalse', 'contrações coordenadas da musculatura lisa que empurram o alimento ao longo do tubo digestório', 'movimento passivo de água através da parede do intestino'],
    ], {
      apps: [
        {
          type: 'mc',
          statement: 'Qual é a função principal das vilosidades intestinais no intestino delgado?',
          correct: 'aumentar a superfície de absorção de nutrientes digeridos para o sangue',
          wrong: [
            'produzir bile para emulsificar gorduras',
            'secretar ácido clorídrico para digerir proteínas',
            'armazenar fezes até a eliminação pelo reto',
          ],
          explanation: 'As vilosidades são projeções da mucosa que multiplicam a área de contato; com microvilosidades nas células epiteliais, facilitam a absorção de glicose, aminoácidos, lipídios, vitaminas e minerais para o sangue e a linfa.',
        },
        {
          type: 'tf',
          statement: 'A bile, produzida pelo fígado, atua na emulsificação de gorduras no intestino delgado.',
          answer: true,
          explanation: 'A bile não contém enzimas, mas seus sais emulsificam as gorduras, dividindo-as em gotículas menores que aumentam a superfície de ação da lipase pancreática.',
        },
      ],
    }),
    S(`${P}-circulacao`, 'Sistema circulatório', 'Relacionar coração, vasos e circulação com pressão arterial e trocas capilares.', 111, [`${P}-digestao`], [
      ['Sistema circulatório', 'conjunto formado pelo coração e pelos vasos sanguíneos que transporta sangue pelo corpo', 'conjunto de órgãos responsáveis pela filtração do sangue e produção de urina'],
      ['Pressão arterial', 'força exercida pelo sangue contra as paredes das artérias, resultante da contração do coração', 'pressão exercida pelo ar dentro dos alvéolos pulmonares'],
      ['Capilar sanguíneo', 'vaso de parede fina com uma camada de células que permite trocas entre o sangue e os tecidos', 'vaso de parede espessa que transporta sangue do coração para os pulmões'],
      ['Ciclo cardíaco', 'sequência de contração e relaxamento das câmaras do coração que impulsiona o sangue', 'trajeto do sangue desde o átrio direito até o ventrículo direito'],
    ], {
      apps: [
        {
          type: 'mc',
          statement: 'Por que a parede do ventrículo esquerdo é mais espessa que a do ventrículo direito?',
          correct: 'porque o ventrículo esquerdo bombeia sangue para o corpo todo, com maior resistência, enquanto o direito o envia aos pulmões',
          wrong: [
            'porque o ventrículo esquerdo recebe sangue rico em gás carbônico vindo dos tecidos',
            'porque o ventrículo direito bombeia mais sangue por minuto que o esquerdo',
            'porque o ventrículo esquerdo armazena sangue para ser filtrado pelos rins',
          ],
          explanation: 'A contração do ventrículo esquerdo vence a resistência da circulação sistêmica e precisa gerar pressão maior; o ventrículo direito impulsiona o sangue pela circulação pulmonar, de menor resistência.',
        },
        {
          type: 'tf',
          statement: 'Nas artérias, o sangue é levado do coração para os tecidos; nas veias, retorna dos tecidos para o coração.',
          answer: true,
          explanation: 'Artérias saem do coração e veias chegam a ele, independentemente de o sangue ser arterial (rico em O2) ou venoso (rico em CO2): a artéria pulmonar, por exemplo, leva sangue venoso aos pulmões.',
        },
      ],
    }),
    S(`${P}-respiracao`, 'Sistema respiratório', 'Explicar ventilação pulmonar e hematose.', 201, [`${P}-circulacao`], [
      ['Sistema respiratório', 'conjunto de órgãos que conduzem o ar e realizam as trocas gasosas entre o organismo e o ambiente', 'conjunto de órgãos que digerem e absorvem os nutrientes da alimentação'],
      ['Inspiração e expiração', 'movimentos que enchem e esvaziam os pulmões pela contração do diafragma e dos músculos intercostais', 'passagem de gases entre os alvéolos e o sangue pela membrana respiratória'],
      ['Hematose', 'troca de gases entre o ar dos alvéolos e o sangue dos capilares pulmonares, com entrada de O2 e saída de CO2', 'transporte de oxigênio pela hemoglobina nos capilares dos tecidos'],
      ['Alvéolo pulmonar', 'pequena estrutura em forma de saco, de parede fina e úmida, onde ocorrem as trocas gasosas', 'estrutura que produz muco e filtra o ar na traqueia'],
    ], {
      apps: [
        {
          type: 'mc',
          statement: 'Durante a inspiração, o que acontece com o diafragma e com o volume da caixa torácica?',
          correct: 'o diafragma contrai-se e desce, aumentando o volume da caixa torácica e reduzindo a pressão interna',
          wrong: [
            'o diafragma relaxa e sobe, diminuindo o volume da caixa torácica',
            'o diafragma contrai-se e sobe, aumentando a pressão interna',
            'o diafragma fica imóvel e os pulmões se expandem ativamente',
          ],
          explanation: 'Na inspiração, o diafragma se contrai e desce, e os músculos intercostais elevam as costelas. O volume torácico aumenta, a pressão intrapulmonar cai abaixo da atmosférica e o ar entra.',
        },
        {
          type: 'tf',
          statement: 'A hematose ocorre nos alvéolos, onde o oxigênio passa para o sangue e o gás carbônico sai do sangue.',
          answer: true,
          explanation: 'Nos alvéolos, a membrana delgada e a rede de capilares favorecem a difusão: o O2 vai do ar alveolar (maior pressão parcial) para o sangue, e o CO2 segue do sangue para o alvéolo.',
        },
      ],
    }),
    S(`${P}-excrecao`, 'Sistema excretor e homeostase', 'Explicar a formação da urina e o papel dos rins na homeostase.', 211, [`${P}-respiracao`], [
      ['Sistema excretor', 'conjunto de órgãos que filtram o sangue e eliminam resíduos do metabolismo pela urina', 'conjunto de órgãos que produzem enzimas e hormônios para a digestão'],
      ['Nefrónio', 'unidade funcional do rim que filtra o sangue e forma a urina', 'vaso sanguíneo que leva sangue à pele para controle de temperatura'],
      ['Homeostase', 'manutenção do equilíbrio relativo do meio interno, como temperatura, pH e concentrações de água e solutos', 'aumento contínuo da temperatura corporal acima de 42 °C'],
      ['Filtração glomerular', 'passagem de água e pequenas moléculas do sangue para a cápsula renal, retendo células e proteínas', 'reabsorção de água e glicose dos túbulos renais para o sangue'],
      ['Regulação por retroalimentação', 'mecanismo em que o resultado de um processo regula o próprio processo, por feedback negativo ou positivo', 'processo em que a ação de um hormônio nunca altera a produção desse mesmo hormônio'],
    ], {
      apps: [
        {
          type: 'mc',
          statement: 'Qual fração do sangue não atravessa normalmente a membrana de filtração glomerular?',
          correct: 'células sanguíneas e proteínas plasmáticas de grande tamanho',
          wrong: [
            'água e sais minerais',
            'glicose e aminoácidos',
            'ureia e ácido úrico',
          ],
          explanation: 'A filtração glomerular é seletiva pelo tamanho e pela carga: água, sais, glicose, aminoácidos e excretas passam para a cápsula renal, enquanto células e proteínas grandes ficam no sangue.',
        },
        {
          type: 'tf',
          statement: 'O hormônio antidiurético (ADH) aumenta a reabsorção de água nos túbulos renais e concentra a urina.',
          answer: true,
          explanation: 'Quando a osmolaridade do sangue sobe, o hipotálamo libera ADH pela neuro-hipófise; o hormônio aumenta a permeabilidade à água nos túbulos distais e coletores, reduzindo o volume urinário e concentrando a urina.',
        },
      ],
    }),
    S(`${P}-nervoso`, 'Sistema nervoso', 'Explicar neurônio, sinapse, potencial de ação e arco reflexo.', 301, [`${P}-excrecao`], [
      ['Sistema nervoso', 'conjunto de órgãos formado por encéfalo, medula espinal e nervos que coordena as funções do corpo', 'conjunto de glândulas que liberam hormônios diretamente no sangue'],
      ['Neurônio', 'célula nervosa com dendritos, corpo celular e axônio, especializada em conduzir impulsos nervosos', 'célula muscular estriada que contrai em resposta a estímulos'],
      ['Sinapse', 'região de comunicação entre neurônios, onde o impulso é transmitido por neurotransmissores', 'região do neurônio onde ocorre a síntese de mielina'],
      ['Arco reflexo', 'circuito nervoso que produz resposta rápida e involuntária a um estímulo, como o reflexo patelar', 'conjunto de sinapses que leva uma decisão voluntária do cérebro ao músculo'],
      ['Potencial de ação', 'onda de despolarização e repolarização da membrana do neurônio que conduz o impulso nervoso', 'liberação de neurotransmissores na fenda sináptica sem alteração de membrana'],
    ], {
      apps: [
        {
          type: 'mc',
          statement: 'Na transmissão sináptica entre dois neurônios, qual é o papel dos neurotransmissores?',
          correct: 'atravessar a fenda sináptica e se ligar a receptores da membrana do neurônio seguinte, propagando ou inibindo o impulso',
          wrong: [
            'conduzir diretamente o potencial de ação ao longo do axônio do primeiro neurônio',
            'formar a bainha de mielina ao redor dos axônios',
            'produzir ATP para a bomba de sódio e potássio da membrana',
          ],
          explanation: 'Quando o potencial de ação chega ao terminal axônico, vesículas liberam neurotransmissores na fenda sináptica. Eles se ligam a receptores específicos do neurônio pós-sináptico, gerando despolarização excitatória ou hiperpolarização inibitória.',
        },
        {
          type: 'tf',
          statement: 'No arco reflexo, o impulso nervoso passa por neurônio sensitivo, centro integrador na medula espinal e neurônio motor, sem depender de decisão consciente do cérebro.',
          answer: true,
          explanation: 'O reflexo medular é uma resposta involuntária e rápida: o estímulo é captado por receptor, conduzido pelo neurônio sensitivo até a medula, processado por interneurônios e enviado pelo neurônio motor ao efetor, antes do cérebro tomar consciência.',
        },
      ],
    }),
    S(`${P}-endocrino`, 'Sistema endócrino', 'Relacionar glândulas, hormônios e controle da glicemia.', 311, [`${P}-nervoso`], [
      ['Sistema endócrino', 'conjunto de glândulas que produzem hormônios e os lançam na corrente sanguínea', 'conjunto de nervos que conduzem impulsos elétricos rapidamente entre órgãos'],
      ['Hormônio', 'mensageiro químico produzido por glândula endócrina e transportado pelo sangue até células-alvo', 'impulso elétrico transmitido entre neurônios na fenda sináptica'],
      ['Glicemia', 'concentração de glicose no sangue, mantida em faixa estreita pela ação de insulina e glucagon', 'concentração de gás carbônico no sangue arterial'],
      ['Glândula endócrina', 'glândula que não possui ducto e secreta hormônios diretamente no sangue', 'glândula que possui ducto e lança suas secreções sobre a superfície da pele'],
      ['Insulina', 'hormônio pancreático que reduz a glicemia estimulando a entrada de glicose nas células e a formação de glicogênio', 'hormônio pancreático que eleva a glicemia estimulando a quebra do glicogênio hepático'],
    ], {
      apps: [
        {
          type: 'mc',
          statement: 'Após uma refeição rica em carboidratos, qual resposta hormonal tende a manter a glicemia estável?',
          correct: 'aumento da secreção de insulina pelas células beta do pâncreas, reduzindo a glicemia',
          wrong: [
            'aumento da secreção de glucagon, elevando a glicemia',
            'aumento da secreção de adrenalina, quebrando glicogênio',
            'diminuição da insulina e aumento da absorção de glicose pelos rins',
          ],
          explanation: 'A elevação da glicemia após a refeição estimula as células beta do pâncreas a liberar insulina. A insulina promove captação de glicose pelo fígado, músculos e tecido adiposo e a síntese de glicogênio, baixando a glicemia.',
        },
        {
          type: 'tf',
          statement: 'A regulação da glicemia por insulina e glucagon é um exemplo de retroalimentação negativa.',
          answer: true,
          explanation: 'O aumento da glicemia estimula insulina, que reduz a glicemia; a queda da glicemia estimula glucagon, que a eleva. A resposta ao desvio opõe-se ao próprio desvio, caracterizando feedback negativo.',
        },
      ],
    }),
  ],
};

export default spec;
