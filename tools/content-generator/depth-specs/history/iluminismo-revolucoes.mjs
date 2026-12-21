// Iluminismo e revoluções (orderIndex 4).
const S = (id, name, description, order, prerequisites, concepts, extra = {}) => ({
  id, name, description, order, prerequisites, concepts, ...extra,
});

const P = 'his-revolucoes';

const spec = {
  discipline: 'history',
  subject: 'iluminismo-revolucoes',
  orderIndex: 4,
  title: 'Iluminismo, revoluções atlânticas e unificações',
  description: 'Trilha do século XVIII e XIX: Iluminismo, Revolução Francesa, Revolução Industrial, independências americanas, Restauração, Primavera dos Povos e unificações da Itália e da Alemanha.',
  context: 'Este tema estuda as ideias e os processos revolucionários que abalaram o Antigo Regime e redefiniram a política e a economia no mundo atlântico.',
  resources: [
    { title: 'Wikipédia — Iluminismo', url: 'https://pt.wikipedia.org/wiki/Iluminismo', kind: 'article' },
    { title: 'Wikipédia — Revolução Francesa', url: 'https://pt.wikipedia.org/wiki/Revolu%C3%A7%C3%A3o_Francesa', kind: 'article' },
  ],
  skills: [
    S(`${P}-iluminismo`, 'Iluminismo e liberalismo político', 'Reconhecer as ideias iluministas e o despotismo esclarecido.', 101, [], [
      ['Iluminismo', 'movimento intelectual do século XVIII que valorizava a razão, a ciência e a crítica ao Antigo Regime', 'movimento religioso que reafirmou a autoridade do papa e os dogmas do Concílio de Trento'],
      ['Contrato social', 'ideia de que a autoridade política nasce de um acordo entre os indivíduos, que aceitam limitar a liberdade em troca de proteção e ordem', 'ideia de que o poder dos reis é concedido diretamente por Deus, sem participação dos súditos'],
      ['Liberalismo político', 'doutrina que defende a limitação do poder estatal, a divisão de poderes e as liberdades individuais, como expressão, crença e propriedade', 'doutrina que defende o poder absoluto do monarca e a sociedade de ordens com privilégios hereditários'],
      ['Despotismo esclarecido', 'governo de monarcas absolutos que adotaram reformas inspiradas no Iluminismo sem abrir mão do poder autoritário', 'governo republicano em que os cidadãos elegem seus representantes e votam as leis'],
    ], {
      apps: [
        {
          type: 'mc',
          statement: 'Qual é a relação entre Iluminismo e a Revolução Francesa?',
          correct: 'as ideias iluministas de liberdade, igualdade e crítica ao absolutismo inspiraram os revolucionários franceses',
          wrong: [
            'os iluministas defenderam a manutenção da sociedade estamental e do direito divino dos reis',
            'a Revolução Francesa foi financiada pelos déspotas esclarecidos para expandir o absolutismo',
            'o Iluminismo surgiu depois da Revolução Francesa e condenou suas conquistas',
          ],
          explanation: 'Pensadores iluministas como Montesquieu, Voltaire e Rousseau criticaram os privilégios, o absolutismo e a intolerância religiosa. Suas ideias influenciaram a Declaração dos Direitos do Homem e do Cidadão e a organização política posterior.',
        },
        {
          type: 'tf',
          statement: 'O despotismo esclarecido combinou a manutenção do poder absoluto dos monarcas com reformas inspiradas no Iluminismo, como estímulo à educação e à economia.',
          answer: true,
          explanation: 'Reis como Frederico II da Prússia, Catarina II da Rússia e José II da Áustria promoveram reformas administrativas, religiosas e educacionais para modernizar o Estado, sem abrir mão do poder absoluto.',
        },
      ],
    }),
    S(`${P}-francesa`, 'Revolução Francesa', 'Explicar as fases da Revolução Francesa e seus documentos e marcos.', 111, [`${P}-iluminismo`], [
      ['Revolução Francesa', 'processo iniciado em 1789 que derrubou o Antigo Regime na França e proclamou os princípios de liberdade, igualdade e fraternidade', 'conflito entre França e Inglaterra ocorrido entre 1337 e 1453 pela sucessão ao trono francês'],
      ['Queda da Bastilha', 'tomada da fortaleza-prisão em 14 de julho de 1789, símbolo do início da revolução e do fim do despotismo monárquico', 'prisão de Napoleão Bonaparte em 1815 após a derrota na Batalha de Waterloo'],
      ['Declaração dos Direitos do Homem e do Cidadão', 'documento de 1789 que estabeleceu a igualdade jurídica, a propriedade, a liberdade e a soberania popular', 'documento de 1824 que outorgou a primeira constituição do Império do Brasil'],
      ['Fase do Terror', 'período entre 1793 e 1794 em que o Comitê de Salvação Pública e os jacobinos executaram milhares de opositores', 'período de restauração da monarquia absolutista após o Congresso de Viena'],
      ['Noite de 4 de agosto de 1789', 'sessão da Assembleia Nacional Constituinte em que foram abolidos os privilégios feudais e os direitos senhoriais', 'reunião dos três estados convocada por Luís XVI para aprovar novos impostos'],
    ], {
      apps: [
        {
          type: 'mc',
          statement: 'Qual grupo social formava o Terceiro Estado na França pré-revolucionária, responsável por quase todo o pagamento de impostos?',
          correct: 'burgueses, camponeses e trabalhadores urbanos, que não tinham privilégios de clero e nobreza',
          wrong: [
            'o clero, que possuía enormes propriedades e isenção fiscal',
            'a nobreza, que detinha privilégios e cargos exclusivos no reino',
            'os soldados profissionais que integravam o exército real permanente',
          ],
          explanation: 'O Terceiro Estado reunia mais de 95% da população: burgueses, camponeses e trabalhadores urbanos. Era ele que sustentava o Estado com impostos, enquanto clero e nobreza tinham privilégios fiscais e jurídicos.',
        },
        {
          type: 'tf',
          statement: 'A Declaração dos Direitos do Homem e do Cidadão, de 1789, afirmou a igualdade dos homens perante a lei e a soberania da nação.',
          answer: true,
          explanation: 'Inspirada no Iluminismo e na Declaração de Independência dos EUA, a declaração de 1789 proclamou que os homens nascem livres e iguais em direitos e que o poder político reside na nação.',
        },
      ],
    }),
    S(`${P}-industrial`, 'Revolução Industrial', 'Caracterizar a Revolução Industrial, o liberalismo econômico e as condições do proletariado.', 201, [`${P}-francesa`], [
      ['Revolução Industrial', 'conjunto de transformações econômicas e tecnológicas iniciadas na Inglaterra no século XVIII, com a mecanização da produção e a fábrica moderna', 'processo de reconstrução das cidades europeias após a Segunda Guerra Mundial, com foco em serviços'],
      ['Liberalismo econômico', 'doutrina que defende a livre concorrência, a propriedade privada e a mínima intervenção do Estado na economia', 'doutrina que defende o controle estatal da economia e a cobrança de tarifas alfandegárias'],
      ['Proletariado', 'classe formada por trabalhadores assalariados que vendem sua força de trabalho nas fábricas e minas', 'classe formada por pequenos camponeses proprietários de suas terras e de seus meios de produção'],
      ['Divisão do trabalho', 'separação do processo produtivo em tarefas simples e repetitivas, aumentando a produtividade industrial', 'entrega do poder de decisão sobre a produção aos trabalhadores organizados em sindicatos'],
    ], {
      apps: [
        {
          type: 'mc',
          statement: 'Qual foi uma consequência social da Revolução Industrial na Inglaterra?',
          correct: 'o crescimento urbano desordenado e a formação de uma classe de trabalhadores assalariados submetidos a longas jornadas',
          wrong: [
            'o fim imediato da propriedade privada e a coletivização das fábricas',
            'a diminuição da população urbana com o retorno em massa ao campo',
            'a proibição do trabalho infantil e a redução imediata da jornada para oito horas',
          ],
          explanation: 'A industrialização atraiu grande contingente populacional para as cidades, que cresceram sem infraestrutura. Operários, incluindo mulheres e crianças, enfrentavam jornadas de 12 a 16 horas, baixos salários e condições insalubres, gerando movimentos operários.',
        },
        {
          type: 'tf',
          statement: 'O liberalismo econômico, associado às ideias de Adam Smith, defendia que o mercado deveria regular-se pela livre concorrência, com pouca intervenção do Estado.',
          answer: true,
          explanation: 'Adam Smith, em "A Riqueza das Nações", defendeu a divisão do trabalho e a livre iniciativa. Sua metáfora da "mão invisível" sintetiza a confiança no mercado autorregulador, base do liberalismo econômico.',
        },
      ],
    }),
    S(`${P}-independencias`, 'Independências das Américas', 'Comparar a independência dos EUA, a independência da América Espanhola e a Revolução Haitiana.', 211, [`${P}-industrial`], [
      ['Independência dos Estados Unidos', 'processo de 1776 em que as Treze Colônias romperam com a Inglaterra, influenciado pelo Iluminismo e pela guerra', 'conflito ocorrido entre 1337 e 1453 entre França e Inglaterra pela sucessão ao trono'],
      ['Independência da América Espanhola', 'série de movimentos do início do século XIX que libertaram as colônias espanholas da América, liderados por figuras como Bolívar e San Martín', 'conflito entre Portugal e Espanha pela posse das terras do continente africano'],
      ['Revolução Haitiana', 'revolta de escravos e libertos iniciada em 1791 que culminou em 1804 na independência do Haiti e no fim da escravidão na colônia', 'processo de independência pacífica do Canadá em relação ao Reino Unido em 1867'],
    ], {
      apps: [
        {
          type: 'mc',
          statement: 'Qual diferença marcante distingue a Revolução Haitiana das demais independências das Américas?',
          correct: 'foi liderada por escravizados e libertos, resultando no fim da escravidão e na criação do primeiro Estado negro do mundo moderno',
          wrong: [
            'ocorreu sob liderança da elite criolla, que manteve a escravidão intacta após a independência',
            'foi realizada sem conflitos armados e sem participação popular',
            'manteve vínculos coloniais com a França até o século XX',
          ],
          explanation: 'Em São Domingos (Haiti), a revolta de escravos em 1791, conduzida por Toussaint L\'Ouverture e depois por Dessalines, aboliu a escravidão e declarou a independência em 1804, inspirando movimentos abolicionistas nas Américas.',
        },
        {
          type: 'tf',
          statement: 'A independência dos EUA foi influenciada por ideias iluministas e pelo liberalismo, além da insatisfação com a exploração colonial britânica.',
          answer: true,
          explanation: 'As Treze Colônias foram influenciadas pelo Iluminismo, pela tradição de autonomia local e pela insatisfação com impostos e restrições comerciais. A Declaração de Independência (1776) reflete essa combinação.',
        },
      ],
    }),
    S(`${P}-restauracao`, 'Restauração e Primavera dos Povos', 'Explicar o Congresso de Viena, a Santa Aliança, a Primavera dos Povos e o nacionalismo.', 301, [`${P}-independencias`], [
      ['Congresso de Viena', 'reunião de 1814-1815 entre as potências europeias para reorganizar a Europa após a derrota de Napoleão, restaurando monarquias e fronteiras', 'assembleia que aprovou a independência das colônias espanholas na América do Sul'],
      ['Santa Aliança', 'coligação formada em 1815 por Rússia, Áustria e Prússia para intervir contra revoluções liberais e nacionais na Europa', 'aliança militar entre França e Inglaterra contra os movimentos de independência das Américas'],
      ['Primavera dos Povos', 'onda de revoluções liberais e nacionais que abalou a Europa em 1848, derrubando monarquias e exigindo constituições', 'período de paz e estabilidade política na Europa após o Congresso de Viena'],
      ['Nacionalismo', 'ideologia que busca construir ou fortalecer a identidade de uma nação com base em língua, história, cultura e território comuns', 'doutrina que defendia a submissão de todas as nações europeias ao império de Napoleão Bonaparte'],
    ], {
      apps: [
        {
          type: 'mc',
          statement: 'Qual foi o objetivo principal do Congresso de Viena?',
          correct: 'restaurar as monarquias tradicionais e redesenhar as fronteiras europeias para impedir novas expansões francesas e conter o liberalismo',
          wrong: [
            'promover a unificação da Alemanha e da Itália em Estados nacionais',
            'confirmar as fronteiras napoleônicas e o Código Civil francês em toda a Europa',
            'estabelecer a independência de todas as colônias europeias na América',
          ],
          explanation: 'Liderado por Metternich, o Congresso de Viena buscou restaurar o equilíbrio de poder e os reis depostos por Napoleão. Suas decisões conservadoras e a Santa Aliança tentaram conter as ideias liberais e nacionais, que explodiram em 1848.',
        },
        {
          type: 'tf',
          statement: 'A Primavera dos Povos, em 1848, expressou a insatisfação com a ordem conservadora do Congresso de Viena e combinou reivindicações liberais e nacionais.',
          answer: true,
          explanation: 'Em 1848, revoluções em Paris, Viena, Berlim, Milão, Budapeste e outras cidades exigiam constituições, sufrágio e independência nacional. Apesar de derrotadas em parte, abalaram o sistema da Restauração e impulsionaram as unificações italianas e alemãs.',
        },
      ],
    }),
    S(`${P}-unificacoes`, 'Unificações da Itália e da Alemanha', 'Explicar a unificação italiana e a alemã e o papel de Bismarck e do Risorgimento.', 311, [`${P}-restauracao`], [
      ['Unificação da Itália', 'processo conduzido pelo Reino da Sardenha-Piemonte, com Cavour e Garibaldi, que unificou a península em 1861 sob a monarquia do rei Vítor Emanuel II', 'resultado de uma revolução socialista ocorrida na península em 1789, liderada por Garibaldi'],
      ['Unificação da Alemanha', 'processo concluído em 1871 sob a liderança da Prússia e de Otto von Bismarck, com a criação do Império Alemão', 'processo de rompimento das colônias alemãs na África em relação à metrópole europeia'],
      ['Otto von Bismarck', 'chanceler prussiano responsável pela unificação da Alemanha, conhecido pela sua política de "sangue e ferro"', 'líder italiano que comandou os camisas-vermelhas e conquistou o Reino das Duas Sicílias'],
      ['Risorgimento', 'movimento nacionalista italiano que buscava a unificação política da Itália e a expulsão do domínio estrangeiro', 'movimento cultural alemão ligado ao romantismo e à defesa das tradições locais'],
    ], {
      apps: [
        {
          type: 'mc',
          statement: 'Qual foi o papel de Bismarck na unificação da Alemanha?',
          correct: 'líder da Prússia, usou guerras contra Dinamarca, Áustria e França para consolidar a unificação sob o Império Alemão',
          wrong: [
            'comandou as tropas clericalistas que se opunham à unificação italiana',
            'liderou a unificação da Alemanha por meio de uma revolução popular e republicana',
            'foi o principal autor do Congresso de Viena, que dividiu a Alemanha em dezenas de reinos',
          ],
          explanation: 'Bismarck, chanceler prussiano, promoveu o unificação pelo alto, usando diplomacia e guerras (contra a Dinamarca, em 1864; a Áustria, em 1866; e a França, em 1870-71). Em 1871, foi proclamado o Império Alemão sob Guilherme I.',
        },
        {
          type: 'tf',
          statement: 'A unificação italiana contou com o Reino da Sardenha-Piemonte, com a diplomacia de Cavour e com a ação militar de Giuseppe Garibaldi.',
          answer: true,
          explanation: 'Cavour, primeiro-ministro piemontês, articulou alianças e conquistas diplomáticas; Garibaldi e seus camisas-vermelhas conquistaram o Reino das Duas Sicílias. Em 1861 foi proclamado o Reino da Itália com Vítor Emanuel II, completado com a anexação de Veneza (1866) e de Roma (1870).',
        },
      ],
    }),
  ],
};

export default spec;
