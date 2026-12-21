// Pré-história e Antiguidade (orderIndex 1).
const S = (id, name, description, order, prerequisites, concepts, extra = {}) => ({
  id, name, description, order, prerequisites, concepts, ...extra,
});

const P = 'his-prehistoria';

const spec = {
  discipline: 'history',
  subject: 'pre-historia-antiguidade',
  orderIndex: 1,
  title: 'Pré-história e Antiguidade — do Paleolítico a Roma',
  description: 'Trilha da Pré-história e das civilizações antigas: Mesopotâmia, Egito, Grécia e Roma, incluindo crises e transformações políticas.',
  context: 'Este tema estuda o processo de sedentarização e a formação das primeiras civilizações, com ênfase nas instituições políticas e sociais da Antiguidade.',
  resources: [
    { title: 'Wikipédia — Pré-história', url: 'https://pt.wikipedia.org/wiki/Pr%C3%A9-hist%C3%B3ria', kind: 'article' },
    { title: 'Wikipédia — Roma Antiga', url: 'https://pt.wikipedia.org/wiki/Roma_Antiga', kind: 'article' },
  ],
  skills: [
    S(`${P}-periodos`, 'Pré-história e revolução neolítica', 'Diferenciar Paleolítico e Neolítico e caracterizar o nomadismo.', 101, [], [
      ['Pré-história', 'período anterior ao surgimento da escrita, estudado por vestígios materiais como instrumentos e pinturas rupestres', 'período histórico documentado por textos escritos produzidos por escribas'],
      ['Paleolítico', 'fase da pedra lascada, com economia de caça e coleta e grupos humanos nômades', 'fase da pedra polida, marcada pela agricultura e pela vida sedentária'],
      ['Neolítico', 'fase da pedra polida, marcada pela agricultura, pela domesticação de animais e pelo sedentarismo', 'fase da pedra lascada, com grupos nômades dedicados apenas à caça e à coleta'],
      ['Nomadismo', 'modo de vida em que grupos humanos se deslocam em busca de alimentos e água, sem fixação permanente', 'modo de vida em que o grupo se fixa em um único local e produz seu próprio alimento'],
    ], {
      apps: [
        {
          type: 'mc',
          statement: 'Qual mudança caracterizou a chamada revolução neolítica?',
          correct: 'a passagem da caça e coleta para a agricultura e a domesticação de animais, com sedentarização',
          wrong: [
            'o domínio do fogo e a fabricação dos primeiros instrumentos de pedra lascada',
            'o surgimento da escrita cuneiforme e das primeiras cidades-estado',
            'a invenção do arado de ferro e a expansão das rotas marítimas',
          ],
          explanation: 'No Neolítico, grupos humanos passaram a cultivar plantas e criar animais, o que permitiu fixação em aldeias, excedentes alimentares e crescimento populacional. O domínio do fogo e a pedra lascada são do Paleolítico.',
        },
        {
          type: 'tf',
          statement: 'A divisão entre Paleolítico e Neolítico se baseia principalmente no tipo de pedra trabalhada e no modo de vida dos grupos humanos.',
          answer: true,
          explanation: 'O Paleolítico corresponde à pedra lascada, com caça, coleta e nomadismo; o Neolítico, à pedra polida, com agricultura, domesticação de animais e sedentarismo.',
        },
      ],
    }),
    S(`${P}-mesopotamia-egito`, 'Mesopotâmia e Egito Antigo', 'Reconhecer características das civilizações hidráulicas do Oriente Próximo e do Egito.', 111, [`${P}-periodos`], [
      ['Mesopotâmia', 'região entre os rios Tigre e Eufrates onde se formaram cidades-estado como Suméria, Babilônia e Assíria', 'região do vale do rio Nilo, conhecida pela escrita hieroglífica e pela mumificação'],
      ['Antigo Egito', 'civilização do vale do Nilo, com economia agrícola dependente das cheias do rio e poder político centralizado no faraó', 'civilização da região entre Tigre e Eufrates, organizada em cidades-estado independentes'],
      ['Código de Hamurabi', 'conjunto de leis escritas da Babilônia baseado no princípio de talião, com penas proporcionais ao dano', 'conjunto de leis de Atenas que instituiu a democracia direta para todos os habitantes'],
      ['Escrita cuneiforme', 'escrita mesopotâmica gravada em placas de argila com hastes de junco em forma de cunha', 'escrita egípcia composta por sinais pictográficos usados principalmente em templos'],
    ], {
      apps: [
        {
          type: 'mc',
          statement: 'Qual característica aproxima a organização política do Egito Antigo e das cidades-estado mesopotâmicas?',
          correct: 'a agricultura dependia de rios e de obras de irrigação, o que favoreceu a centralização do poder e da cobrança de impostos',
          wrong: [
            'ambas eram democracias diretas em que todos os habitantes votavam nas leis',
            'ambas se organizavam em polis independentes governadas por assembleias de cidadãos',
            'ambas dependiam da navegação oceânica e do comércio com as Américas',
          ],
          explanation: 'Egito e Mesopotâmia eram civilizações hidráulicas: as cheias do Nilo, do Tigre e do Eufrates exigiam coordenação de obras de irrigação e canalização, o que fortalecia o poder central e a arrecadação de tributos.',
        },
        {
          type: 'tf',
          statement: 'No Egito Antigo, o faraó era considerado uma figura divina e concentrava autoridade política, religiosa e militar.',
          answer: true,
          explanation: 'O faraó era visto como divindade ou representante dos deuses na Terra, com poder teocrático; administrava o Exército, a justiça e os recursos do reino, apoiado por uma burocracia de escribas e sacerdotes.',
        },
      ],
    }),
    S(`${P}-grecia`, 'Grécia Antiga e o mundo helenístico', 'Caracterizar a pólis, a democracia ateniense e o helenismo.', 201, [`${P}-mesopotamia-egito`], [
      ['Grécia Antiga', 'civilização formada por cidades-estado independentes, as polis, unidas pela língua, religião e cultura', 'civilização formada por um único império centralizado governado por um faraó'],
      ['Democracia ateniense', 'regime em que os cidadãos homens livres e filhos de pais atenienses participavam diretamente das decisões na Eclésia', 'regime em que todos os habitantes de Atenas, incluindo mulheres, escravos e estrangeiros, votavam diretamente'],
      ['Pólis', 'cidade-estado grega autônoma, com centro urbano, território agrícola e instituições políticas próprias, como Atenas e Esparta', 'grande reino helenístico governado por um monarca absoluto e por uma burocracia imperial'],
      ['Helenismo', 'difusão da cultura grega pelo Oriente Próximo e pelo Egito após as conquistas de Alexandre, misturando-se às tradições locais', 'retomada da cultura grega limitada à cidade de Atenas após a derrota contra os persas'],
    ], {
      apps: [
        {
          type: 'mc',
          statement: 'Quais grupos eram excluídos da cidadania na democracia ateniense?',
          correct: 'mulheres, escravos e estrangeiros residentes, chamados metecos',
          wrong: [
            'apenas os camponeses pobres que não possuíam terras',
            'apenas os comerciantes estrangeiros e os sacerdotes',
            'somente os soldados que não haviam participado da guerra',
          ],
          explanation: 'A cidadania ateniense era restrita a homens livres, maiores de idade e filhos de pais atenienses. Mulheres, escravos e metecos (estrangeiros residentes) não participavam das assembleias nem podiam ocupar cargos públicos.',
        },
        {
          type: 'tf',
          statement: 'O helenismo resultou da expansão macedônica liderada por Alexandre, que difundiu a cultura grega e fundou cidades como Alexandria.',
          answer: true,
          explanation: 'Alexandre Magno, rei da Macedônia, conquistou o Império Persa e fundou cidades (Alexandria, entre elas), difundindo a língua e a cultura gregas; após sua morte, os territórios foram divididos em reinos helenísticos.',
        },
      ],
    }),
    S(`${P}-roma`, 'Roma Antiga: República e Império', 'Diferenciar a República Romana do Império Romano e caracterizar a Pax Romana.', 211, [`${P}-grecia`], [
      ['Roma Antiga', 'civilização que se expandiu da península Itálica pelo Mediterrâneo, passando de monarquia a república e depois a império', 'civilização formada por cidades-estado independentes durante toda a sua história'],
      ['República Romana', 'regime em que o poder era exercido por magistraturas eleitas, pelo Senado e por assembleias populares', 'regime em que todo o poder concentrava-se no imperador e no conselho de sacerdotes'],
      ['Império Romano', 'período iniciado com Augusto, marcado pelo poder centralizado do imperador e pela unificação do Mediterrâneo', 'período em que Roma foi governada por reis etruscos e depois por um senado republicano'],
      ['Pax Romana', 'longo período de relativa estabilidade interna e prosperidade do Império Romano nos dois primeiros séculos', 'período de guerras civis e invasões bárbaras que antecedeu a queda de Roma'],
    ], {
      apps: [
        {
          type: 'mc',
          statement: 'Qual foi uma das consequências da expansão territorial de Roma durante a República?',
          correct: 'o aumento da escravidão e o empobrecimento de pequenos camponeses, que migraram para as cidades',
          wrong: [
            'o fim imediato da escravidão e a distribuição igualitária de terras',
            'a transferência da capital do Império para Constantinopla',
            'o estabelecimento de uma democracia direta com voto universal',
          ],
          explanation: 'As conquistas trouxeram grandes contingentes de escravos e terras, concentradas nas mãos da aristocracia. Os pequenos camponeses foram para a cidade e engrossaram as camadas populares, gerando tensões sociais.',
        },
        {
          type: 'tf',
          statement: 'A Pax Romana foi caracterizada pela estabilidade das fronteiras, pelo comércio ativo e pela relativa tranquilidade interna do Império.',
          answer: true,
          explanation: 'Entre o final da República e o século II, Roma viveu um período de paz relativa no interior do Império, com crescimento urbano, comércio e integração do Mediterrâneo, apesar de conflitos pontuais e guerras de fronteira.',
        },
      ],
    }),
    S(`${P}-roma-crise`, 'Crise e queda do Império Romano do Ocidente', 'Explicar a crise do século III, o Édito de Milão e a queda de Roma no Ocidente.', 301, [`${P}-roma`], [
      ['Crise do século III', 'instabilidade política, pressão nas fronteiras, inflação e queda da arrecadação que abalaram o Império Romano a partir do século III', 'período de máxima expansão e estabilidade do Império Romano sob Augusto'],
      ['Édito de Milão', 'decreto de 313 que concedeu liberdade de culto aos cristãos no Império Romano', 'lei de 212 que concedeu cidadania romana a todos os habitantes livres do Império'],
      ['Queda do Império Romano do Ocidente', 'extinção do governo imperial romano no Ocidente em 476, após as invasões germânicas e a perda de autoridade de Roma', 'extinção do Império Romano do Oriente em 1453, com a conquista de Constantinopla pelos otomanos'],
    ], {
      apps: [
        {
          type: 'mc',
          statement: 'Qual fator contribuiu para a queda do Império Romano do Ocidente?',
          correct: 'as invasões de povos germânicos e a fragmentação política e econômica do Ocidente',
          wrong: [
            'a conquista de Roma pelos persas e a destruição da cidade em 476',
            'a proibição do cristianismo e o fechamento de todas as escolas do Império',
            'a descoberta das Américas e a transferência do comércio para o Atlântico',
          ],
          explanation: 'A queda do Império na Europa Ocidental resultou da combinação de crises econômicas, instabilidade política, dificuldades militares e invasões de povos germânicos e dos hunos, que pressionaram as fronteiras e levaram à deposição do último imperador em 476.',
        },
        {
          type: 'tf',
          statement: 'O Édito de Milão, assinado por Constantino em 313, reconheceu o direito dos cristãos de praticar seu culto no Império Romano.',
          answer: true,
          explanation: 'O Édito de Milão garantiu tolerância religiosa aos cristãos, após séculos de perseguições, e abriu caminho para que o cristianismo se tornasse a religião oficial do Império no final do século IV.',
        },
      ],
    }),
    S(`${P}-crise-republica`, 'Crise da República Romana', 'Relacionar as guerras púnicas, as reformas dos Gracos e a ascensão de Júlio César.', 311, [`${P}-roma-crise`], [
      ['Guerras Púnicas', 'confrontos entre Roma e Cartago pelo controle do Mediterrâneo ocidental', 'guerras entre Roma e os persas pela posse da Mesopotâmia'],
      ['Reforma dos Gracos', 'propostas de distribuição de terras e reformas sociais apresentadas pelos irmãos Tibério e Caio Graco', 'projeto de Augusto para reorganizar a administração das províncias e ampliar o exército'],
      ['Júlio César', 'general romano que conquistou a Gália, concentrou o poder após cruzar o Rubicão e foi assassinado em 44 a.C.', 'imperador que dividiu o Império Romano em duas partes e transferiu a capital para Constantinopla'],
      ['Triunvirato', 'acordo de divisão do poder entre três políticos, como o primeiro triunvirato de César, Pompeu e Crasso', 'assembleia popular romana formada por três tributos eleitos anualmente'],
    ], {
      apps: [
        {
          type: 'mc',
          statement: 'Qual relação existe entre as conquistas romanas, a crise da República e o advento do Império?',
          correct: 'a expansão gerou desigualdades sociais e disputas políticas que levaram à concentração de poder por generais, culminando em Augusto',
          wrong: [
            'a expansão reduziu a escravidão e fortaleceu o campesinato, garantindo estabilidade ao Senado',
            'a crise foi causada pela derrota de Roma nas Guerras Púnicas e pelo fim da escravidão',
            'a República se manteve intacta até 476, quando foi substituída por uma monarquia germânica',
          ],
          explanation: 'As conquistas enriqueceram a aristocracia e ampliaram a escravidão, empobrecendo camponeses e provando tensões. Reformas fracassaram, generais passaram a disputar o poder (Mário e Sula, triunviratos, César) e Augusto instaurou o Principado em 27 a.C.',
        },
        {
          type: 'tf',
          statement: 'A travessia do rio Rubicão por Júlio César em 49 a.C. marcou o início de uma guerra civil que culminou em sua ditadura.',
          answer: true,
          explanation: 'César desrespeitou a ordem do Senado de não cruzar o Rubicão com seu exército, desencadeando a guerra civil contra Pompeu. Venceu e assumiu o poder como ditador, sendo assassinado em 44 a.C. por senadores.',
        },
      ],
    }),
  ],
};

export default spec;
