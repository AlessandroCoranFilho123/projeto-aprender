// Expansão marítima e absolutismo (orderIndex 3).
const S = (id, name, description, order, prerequisites, concepts, extra = {}) => ({
  id, name, description, order, prerequisites, concepts, ...extra,
});

const P = 'his-moderna';

const spec = {
  discipline: 'history',
  subject: 'expansao-maritima-absolutismo',
  orderIndex: 3,
  title: 'Expansão marítima, Renascimento e Absolutismo',
  description: 'Trilha da Europa moderna: Renascimento, Reforma e Contrarreforma, Grandes Navegações, mercantilismo, absolutismo, revolução científica e Paz de Vestfália.',
  context: 'Este tema estuda as transformações culturais, religiosas, econômicas e políticas que marcaram a passagem da Idade Média para a Idade Moderna.',
  resources: [
    { title: 'Wikipédia — Renascimento', url: 'https://pt.wikipedia.org/wiki/Renascimento', kind: 'article' },
    { title: 'Wikipédia — Grandes Navegações', url: 'https://pt.wikipedia.org/wiki/Grandes_Navega%C3%A7%C3%B5es', kind: 'article' },
  ],
  skills: [
    S(`${P}-renascimento`, 'Renascimento e Humanismo', 'Caracterizar o Renascimento, o Humanismo, o antropocentrismo e o mecenato.', 101, [], [
      ['Renascimento', 'movimento cultural e artístico iniciado na Itália no século XIV que retomou valores da Antiguidade clássica', 'movimento religioso que proibiu a leitura de autores gregos e romanos na Europa'],
      ['Humanismo', 'corrente intelectual renascentista que valorizava o estudo dos textos clássicos e a dignidade humana', 'doutrina teológica que subordinava toda a vida humana à autoridade exclusiva do papa'],
      ['Antropocentrismo', 'concepção que coloca o ser humano no centro das preocupações intelectuais e artísticas', 'concepção que coloca Deus como única explicação para todos os fenômenos naturais'],
      ['Mecenato', 'patrocínio financeiro de artistas e intelectuais por famílias ricas, como os Médici, e por príncipes', 'conjunto de regras das corporações de ofício que controlava a produção artesanal urbana'],
    ], {
      apps: [
        {
          type: 'mc',
          statement: 'Qual característica do Renascimento se opõe à visão de mundo medieval?',
          correct: 'o antropocentrismo e a valorização da razão e da observação, em contraste com o teocentrismo escolástico',
          wrong: [
            'a defesa da imutabilidade das espécies e da criação divina do mundo',
            'a rejeição da Arte greco-romana e o retorno ao estilo gótico medieval',
            'a proibição do uso da perspectiva geométrica e das técnicas de óleo sobre tela',
          ],
          explanation: 'O Renascimento valorizou o ser humano, a razão e a observação da natureza, retomando a herança greco-romana; a mentalidade medieval era teocêntrica e baseada na escolástica.',
        },
        {
          type: 'tf',
          statement: 'O mecenato foi fundamental para o florescimento das artes renascentistas, financiando obras de artistas como Leonardo da Vinci e Michelangelo.',
          answer: true,
          explanation: 'Famílias ricas como os Médici, em Florença, e papas e príncipes patrocinavam artistas e intelectuais, encomendando obras-primas e estimulando o desenvolvimento cultural.',
        },
      ],
    }),
    S(`${P}-reforma`, 'Reforma e Contrarreforma', 'Diferenciar Luteranismo, Calvinismo e Contrarreforma.', 111, [`${P}-renascimento`], [
      ['Reforma Protestante', 'movimento religioso do século XVI que contestou abusos da Igreja Católica e originou novas igrejas cristãs', 'movimento de renovação interna da Igreja Católica que reafirmou os dogmas tradicionais'],
      ['Contrarreforma', 'conjunto de medidas da Igreja Católica para conter o avanço do protestantismo, incluindo o Concílio de Trento e a Companhia de Jesus', 'movimento que negava o papado e defendia a salvação pela fé e não pelas obras'],
      ['Luteranismo', 'doutrina de Martinho Lutero que defendia a salvação pela fé, a autoridade da Bíblia e o sacerdócio universal', 'doutrina de João Calvino que enfatizava a predestinação e a disciplina moral rigorosa'],
      ['Calvinismo', 'doutrina de João Calvino baseada na predestinação, na santificação pela disciplina e na valorização do trabalho', 'doutrina de Martinho Lutero que manteve todos os sacramentos e a autoridade do papa'],
      ['Concílio de Trento', 'assembleia da Igreja Católica realizada entre 1545 e 1563 que reafirmou dogmas e reorganizou a formação do clero', 'assembleia de príncipes alemães que decidiu pela liberdade religiosa completa em todos os territórios'],
      ['Companhia de Jesus', 'ordem religiosa fundada por Inácio de Loyola dedicada à educação e à expansão missionária católica, inclusive no Brasil', 'ordem militar criada pela Inglaterra para combater o catolicismo na Irlanda'],
    ], {
      apps: [
        {
          type: 'mc',
          statement: 'Qual diferença central separa o luteranismo do calvinismo?',
          correct: 'o calvinismo enfatiza a predestinação divina, enquanto o luteranismo destaca a salvação pela fé e o sacerdócio universal',
          wrong: [
            'o luteranismo nega a Bíblia e o calvinismo a considera a única fonte de fé',
            'o calvinismo manteve todos os sacramentos católicos e a hierarquia episcopal, enquanto o luteranismo os aboliu',
            'o luteranismo defendia o batismo apenas de adultos e o calvinismo apenas de crianças',
          ],
          explanation: 'Lutero insistiu na justificação pela fé, no sacerdócio universal dos crentes e na autoridade da Bíblia. Calvino desenvolveu a doutrina da predestinação e organizou comunidades religiosas com forte disciplina moral, com influência em Genebra, na Holanda e na Escócia.',
        },
        {
          type: 'tf',
          statement: 'A Companhia de Jesus atuou na educação e na catequese durante a Contrarreforma, incluindo a atuação missionária no Brasil colonial.',
          answer: true,
          explanation: 'Fundada em 1534 por Inácio de Loyola, a Companhia de Jesus fundou colégios e missões (reduções) em vários continentes, incluindo o Brasil, como parte dos esforços da Contrarreforma.',
        },
      ],
    }),
    S(`${P}-navegacoes`, 'Grandes Navegações e mercantilismo', 'Relacionar Grandes Navegações, Tratado de Tordesilhas, mercantilismo e pacto colonial.', 201, [`${P}-reforma`], [
      ['Grandes Navegações', 'expedições marítimas europeias dos séculos XV e XVI que buscaram novas rotas comerciais e terras, iniciadas por Portugal e Espanha', 'expedições militares organizadas pela Igreja para retomar Jerusalém e a Terra Santa'],
      ['Mercantilismo', 'conjunto de práticas econômicas da Idade Moderna que buscavam acumular metais preciosos e ampliar a balança comercial favorável', 'política econômica baseada no livre-comércio e na redução de tarifas alfandegárias'],
      ['Tratado de Tordesilhas', 'acordo de 1494 entre Portugal e Espanha que dividiu as terras desconhecidas por um meridiano a 370 léguas a oeste de Cabo Verde', 'acordo de 1494 que dividiu a América em duas porções iguais entre França e Inglaterra'],
      ['Pacto Colonial', 'sistema em que as colônias forneciam matérias-primas e consumiam manufaturas da metrópole, com exclusividade comercial', 'sistema em que as colônias tinham liberdade para comerciar com qualquer país europeu'],
    ], {
      apps: [
        {
          type: 'mc',
          statement: 'Qual é a relação entre o mercantilismo e o pacto colonial?',
          correct: 'o pacto colonial garantia à metrópole o monopólio do comércio com a colônia, assegurando superávit comercial e acúmulo de riquezas',
          wrong: [
            'o pacto colonial liberava o comércio das colônias para estimular o livre-mercado entre as nações',
            'o mercantilismo defendia a redução da intervenção do Estado na economia e o fim do exclusivo comercial',
            'o pacto colonial consistia na organização de missões religiosas nas colônias espanholas',
          ],
          explanation: 'Dentro da lógica mercantilista, a colônia deveria vender matérias-primas baratas e comprar manufaturados caros da metrópole. O pacto colonial (exclusivo metropolitano) garantia esse fluxo, gerando superávit para a metrópole.',
        },
        {
          type: 'tf',
          statement: 'O Tratado de Tordesilhas tentou resolver a disputa entre Portugal e Espanha pelas terras recém-descobertas, estabelecendo um limite de exploração.',
          answer: true,
          explanation: 'Após a chegada de Colombo à América, Portugal e Espanha disputaram as novas terras. Com mediação do papa, o Tratado de Tordesilhas (1494) traçou um meridiano: a oeste, exploração espanhola; a leste, portuguesa.',
        },
      ],
    }),
    S(`${P}-absolutismo`, 'Absolutismo e Antigo Regime', 'Caracterizar o absolutismo, a sociedade estamental e o direito divino dos reis.', 211, [`${P}-navegacoes`], [
      ['Absolutismo', 'regime político em que o monarca concentrava todos os poderes do Estado, apoiado em teoria de direito divino, burocracia e exército permanente', 'regime político em que o poder do rei era limitado por uma constituição e pelo parlamento'],
      ['Antigo Regime', 'ordem social, política e econômica da Europa moderna, marcada pela monarquia absoluta, pela sociedade estamental e pelo mercantilismo', 'sistema político e econômico que substituiu o absolutismo após a Revolução Francesa'],
      ['Sociedade estamental', 'organização social do Antigo Regime dividida em estados ou ordens (clero, nobreza e terceiro estado), com privilégios definidos pelo nascimento', 'organização social em que a posição dos indivíduos depende exclusivamente de sua renda e de seu mérito'],
      ['Direito divino dos reis', 'teoria que justificava o poder absoluto do monarca como vontade e missão recebidas diretamente de Deus', 'teoria que defendia que o poder do rei emanava de um contrato social firmado com o povo'],
    ], {
      apps: [
        {
          type: 'mc',
          statement: 'Qual característica define a sociedade estamental do Antigo Regime?',
          correct: 'a divisão em ordens com direitos e privilégios definidos pelo nascimento, sendo o terceiro estado obrigado a trabalhar e pagar impostos',
          wrong: [
            'a igualdade jurídica de todos os súditos perante a lei e o fim dos privilégios feudais',
            'a mobilidade social garantida pelo mérito individual e pela riqueza',
            'a divisão da sociedade em classes econômicas definidas exclusivamente pela renda',
          ],
          explanation: 'No Antigo Regime, clero e nobreza tinham privilégios fiscais e jurídicos hereditários; o terceiro estado (burguesia, camponeses e trabalhadores urbanos) sustentava o Estado com impostos e não tinha poder político proporcional.',
        },
        {
          type: 'tf',
          statement: 'O absolutismo monárquico apoiou-se na burocracia, em exércitos permanentes e na teoria do direito divino para centralizar o poder.',
          answer: true,
          explanation: 'Os reis absolutistas reduziram o poder dos senhores feudais e dos parlamentos, criaram funcionários e exércitos pagos pelo Estado e justificaram sua autoridade pela vontade divina, como fez Bossuet.',
        },
      ],
    }),
    S(`${P}-revolucao-cientifica`, 'Revolução Científica', 'Explicar o heliocentrismo e o método experimental.', 301, [`${P}-absolutismo`], [
      ['Revolução Científica', 'conjunto de transformações na forma de investigar a natureza nos séculos XVI e XVII, que consolidou a ciência moderna baseada na observação e na matemática', 'movimento artístico e literário que valorizou a imitação dos autores gregos e romanos'],
      ['Heliocentrismo', 'modelo astronômico que coloca o Sol no centro do sistema e a Terra girando ao seu redor, defendido por Copérnico e Galileu', 'modelo astronômico que coloca a Terra imóvel no centro do universo'],
      ['Método experimental', 'procedimento científico baseado na observação sistemática, na formulação de hipóteses e na experimentação controlada, sistematizado por Francis Bacon e Galileu', 'método baseado exclusivamente na autoridade dos textos de Aristóteles e da Bíblia'],
    ], {
      apps: [
        {
          type: 'mc',
          statement: 'Qual foi uma consequência da Revolução Científica para o pensamento europeu?',
          correct: 'a substituição da explicação baseada na autoridade e na tradição pela investigação racional e experimental da natureza',
          wrong: [
            'o fortalecimento da escolástica e o abandono da observação dos astros',
            'a proibição da matemática nas universidades europeias pelos reis absolutistas',
            'a afirmação de que a Terra era o centro imóvel do universo, confirmada por Galileu',
          ],
          explanation: 'A Revolução Científica rompeu com o argumento de autoridade e com a física aristotélica, valorizando observação, experimento e matematização. Suas bases influenciaram o Iluminismo e a filosofia moderna.',
        },
        {
          type: 'tf',
          statement: 'O heliocentrismo foi defendido por Copérnico e Galileu, mas encontrou resistência da Igreja Católica, que condenou Galileu por suas ideias.',
          answer: true,
          explanation: 'Copérnico apresentou o modelo heliocêntrico em 1543; Galileu o reforçou com observações telescópicas. A Inquisição condenou Galileu em 1633 por suspeita de heresia, obrigando-o a abjurar suas teses.',
        },
      ],
    }),
    S(`${P}-paz-vestfalia`, 'Guerra dos Trinta Anos e Paz de Vestfália', 'Relacionar a Guerra dos Trinta Anos à Paz de Vestfália e à noção de soberania estatal.', 311, [`${P}-revolucao-cientifica`], [
      ['Guerra dos Trinta Anos', 'conflito religioso e político ocorrido entre 1618 e 1648, inicialmente entre católicos e protestantes no Sacro Império, com participação de vários países europeus', 'guerra entre a Inglaterra e a França que durou de 1337 a 1453 e consolidou os estados nacionais'],
      ['Paz de Vestfália', 'conjunto de tratados de 1648 que encerrou a Guerra dos Trinta Anos e reconheceu a independência das Províncias Unidas e da Confederação Suíça', 'tratado de 1494 que dividiu as terras do Novo Mundo entre Portugal e Espanha'],
      ['Soberania estatal', 'princípio de que cada Estado tem autoridade suprema dentro de seu território e independência nas relações diplomáticas', 'princípio de que os Estados devem submeter suas decisões ao imperador do Sacro Império Romano-Germânico'],
    ], {
      apps: [
        {
          type: 'mc',
          statement: 'Qual foi uma consequência central da Paz de Vestfália para as relações internacionais?',
          correct: 'o reconhecimento do princípio de soberania dos Estados e da igualdade formal entre eles nas relações internacionais',
          wrong: [
            'a criação da Igreja Católica como religião obrigatória em todos os Estados europeus',
            'a restauração do poder universal do Sacro Império Romano-Germânico sobre a Europa',
            'a divisão da Europa em duas esferas de influência entre Espanha e Portugal',
          ],
          explanation: 'Os tratados de Vestfália (1648) encerraram as guerras religiosas e política que devastaram a Europa Central; consagraram a soberania dos Estados, a não intervenção em assuntos internos e a tolerância religiosa em alguns territórios.',
        },
        {
          type: 'tf',
          statement: 'A Guerra dos Trinta Anos começou com conflitos no Sacro Império Romano-Germânico, mas adquiriu dimensão europeia com a participação de potências como França e Suécia.',
          answer: true,
          explanation: 'Iniciou-se em 1618 na Boêmia, opondo católicos e protestantes, mas logo envolveu potências europeias interessadas em conter o poder dos Habsburgos, como França, Suécia, Dinamarca e Províncias Unidas.',
        },
      ],
    }),
  ],
};

export default spec;
