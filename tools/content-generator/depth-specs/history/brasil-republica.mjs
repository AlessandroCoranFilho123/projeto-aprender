// Brasil República (orderIndex 7).
const S = (id, name, description, order, prerequisites, concepts, extra = {}) => ({
  id, name, description, order, prerequisites, concepts, ...extra,
});

const P = 'his-republica';

const spec = {
  discipline: 'history',
  subject: 'brasil-republica',
  orderIndex: 7,
  title: 'Brasil República — da República Velha à Nova República',
  description: 'Trilha da história republicana brasileira: República Velha, movimentos sociais e culturais, Era Vargas, ditadura militar, Nova República e desenvolvimentismo.',
  context: 'Este tema estuda a trajetória política, econômica e social do Brasil republicano, com ênfase nas rupturas e permanências institucionais.',
  resources: [
    { title: 'Wikipédia — Primeira República Brasileira', url: 'https://pt.wikipedia.org/wiki/Primeira_Rep%C3%BAblica_Brasileira', kind: 'article' },
    { title: 'Wikipédia — Era Vargas', url: 'https://pt.wikipedia.org/wiki/Era_Vargas', kind: 'article' },
  ],
  skills: [
    S(`${P}-velha`, 'Primeira República', 'Caracterizar a República Velha, a política dos governadores, o coronelismo e o café com leite.', 101, [], [
      ['Primeira República', 'período de 1889 a 1930 em que o Brasil foi uma república oligárquica, dominada por fazendeiros e políticos locais', 'período de 1930 a 1945 marcado pelo Estado Novo e pelo trabalhismo de Getúlio Vargas'],
      ['Política dos governadores', 'articulação entre o governo federal e os governos estaduais, que garantiam apoio mútuo e controle sobre as eleições', 'sistema de eleições diretas e secretas que garantia a alternância de partidos no poder'],
      ['Coronelismo', 'prática política baseada no poder dos coronéis, fazendeiros que controlavam votos, terras e empregos em troca de lealdade política', 'sistema de governo em que os militares controlavam diretamente os estados e municípios'],
      ['Café com leite', 'expressão que designa a alternância entre políticos de São Paulo e de Minas Gerais na Presidência da República durante a República Velha', 'política de incentivo à industrialização e à diversificação agrícola no governo Vargas'],
    ], {
      apps: [
        {
          type: 'mc',
          statement: 'Como funcionava o voto de cabresto na Primeira República?',
          correct: 'os coronéis controlavam os eleitores locais, que votavam conforme a orientação do chefe político em troca de favores e proteção',
          wrong: [
            'os eleitores escolhiam seus candidatos livremente por meio de voto secreto',
            'as mulheres e os analfabetos tinham voto garantido por lei nas eleições estaduais',
            'os militares fiscalizavam as urnas e garantiam a lisura do pleito em todo o país',
          ],
          explanation: 'O voto era aberto e restrito a homens alfabetizados. Os coronéis, donos de terras e de influência local, coagiam ou trocavam favores por votos, prática conhecida como voto de cabresto, que garantia a vitória dos candidatos apoiados pelas oligarquias.',
        },
        {
          type: 'tf',
          statement: 'Na República Velha, a economia era fortemente dependente das exportações de café, o que influenciava a política e o controle do poder pelas oligarquias rurais.',
          answer: true,
          explanation: 'O café era o principal produto de exportação, e os cafeicultores paulistas tinham enorme influência política. A política de valorização do café e a alternância entre São Paulo e Minas Gerais na Presidência expressavam essa dominação oligárquica.',
        },
      ],
    }),
    S(`${P}-movimentos`, 'Movimentos sociais, tenentismo e cultura', 'Relacionar Revolta da Vacina, Revolta da Chibata, Tenentismo, Coluna Prestes e Semana de Arte Moderna.', 111, [`${P}-velha`], [
      ['Revolta da Vacina', 'motim popular de 1904 no Rio de Janeiro contra a obrigatoriedade da vacina antivariólica e as reformas urbanas autoritárias', 'movimento militar de 1924 que exigiu o fim da República Velha e a instalação de um governo provisório'],
      ['Revolta da Chibata', 'motim de marinheiros em 1910 no Rio de Janeiro contra os castigos físicos e as condições de vida na Marinha', 'revolta de 1904 que protestava contra a vacinação obrigatória no Rio de Janeiro'],
      ['Tenentismo', 'movimento de jovens oficiais do Exército na década de 1920 que criticava a política oligárquica e defendia reformas e a moralização política', 'movimento cultural que valorizou as vanguardas europeias e a identidade nacional na arte'],
      ['Coluna Prestes', 'marcha de militares revoltosos liderada por Luís Carlos Prestes que percorreu o interior do Brasil entre 1924 e 1927', 'primeira campanha eleitoral de Getúlio Vargas à Presidência da República em 1930'],
      ['Semana de Arte Moderna', 'evento cultural realizado em São Paulo em 1922 que reuniu artistas e intelectuais e lançou o modernismo brasileiro', 'congresso político que fundou o Partido dos Trabalhadores e a Aliança Liberal'],
    ], {
      apps: [
        {
          type: 'mc',
          statement: 'Qual ponto em comum aproxima o tenentismo dos anos 1920 e a Revolução de 1930?',
          correct: 'a crítica à política oligárquica da República Velha e a defesa de reformas políticas e sociais, ainda que por meios autoritários',
          wrong: [
            'a defesa irrestrita do voto aberto e do poder dos coronéis no interior',
            'o apoio ao pacto Café com leite e à alternância entre São Paulo e Minas',
            'a proposta de restauração da monarquia e do imperador D. Pedro II',
          ],
          explanation: 'O tenentismo expressou o descontentamento de oficiais com a República Velha e a política dos governadores, defendendo reformas e moralização. Seus líderes apoiaram a Aliança Liberal e a Revolução de 1930, que levou Getúlio Vargas ao poder.',
        },
        {
          type: 'tf',
          statement: 'A Semana de Arte Moderna de 1922 propôs uma renovação estética e cultural, questionando os padrões acadêmicos e valorizando elementos da identidade brasileira.',
          answer: true,
          explanation: 'Realizada no Teatro Municipal de São Paulo, reuniu artistas como Mário de Andrade, Oswald de Andrade e Anita Malfatti. O evento misturou vanguardas europeias com temas nacionais, influenciando a cultura e a educação do período.',
        },
      ],
    }),
    S(`${P}-vargas`, 'Era Vargas', 'Explicar a Revolução de 1930, o Estado Novo, o trabalhismo e a CLT.', 201, [`${P}-movimentos`], [
      ['Era Vargas', 'período de 1930 a 1945 em que Getúlio Vargas governou o Brasil, marcado pela centralização política, por leis trabalhistas e pela industrialização', 'período de 1889 a 1930 caracterizado pela hegemonia das oligarquias rurais e pelo voto de cabresto'],
      ['Revolução de 1930', 'movimento político-militar que depôs o presidente Washington Luís e levou Getúlio Vargas ao poder, encerrando a República Velha', 'golpe militar de 1964 que instaurou a ditadura militar no Brasil por mais de vinte anos'],
      ['Estado Novo', 'fase ditatorial da Era Vargas entre 1937 e 1945, com censura, perseguição política e poder concentrado no presidente', 'período liberal da República Velha em que o Congresso Nacional tinha plenos poderes'],
      ['Trabalhismo', 'conjunto de políticas e discursos de Vargas voltados aos trabalhadores, que combinavam benefícios sociais com controle estatal dos sindicatos', 'doutrina que propunha a abolição das leis trabalhistas e do salário mínimo em nome do livre mercado'],
      ['CLT', 'Consolidação das Leis do Trabalho, de 1943, que reuniu e sistematizou os direitos trabalhistas criados no governo Vargas', 'conjunto de leis que instituiu o voto secreto e a criação do Tribunal Superior Eleitoral em 1932'],
    ], {
      apps: [
        {
          type: 'mc',
          statement: 'Qual foi uma característica do Estado Novo (1937-1945)?',
          correct: 'a ditadura do Estado Novo combinou censura, perseguição a opositores e controle dos sindicatos com propaganda e culto à imagem de Vargas',
          wrong: [
            'o pleno funcionamento do Congresso e a liberdade de imprensa garantida pela Constituição',
            'a alternância de partidos no poder e a realização de eleições presidenciais diretas em todos os anos',
            'a descentralização dos estados e o fim das leis trabalhistas criadas na década de 1930',
          ],
          explanation: 'Em novembro de 1937, Vargas fechou o Congresso e outorgou a Constituição do Estado Novo. O regime censurou a imprensa, perseguiu comunistas e opositores e usou o Departamento de Imprensa e Propaganda (DIP) para construir a imagem de Vargas como "pai dos pobres".',
        },
        {
          type: 'tf',
          statement: 'A CLT, de 1943, consolidou leis trabalhistas como jornada de oito horas, férias remuneradas e salário mínimo, ao mesmo tempo que mantinha o controle estatal sobre os sindicatos.',
          answer: true,
          explanation: 'A Consolidação das Leis do Trabalho sistematizou direitos como jornada de 8 horas, descanso semanal, férias e salário mínimo. O trabalhismo combinou esses benefícios com sindicatos atrelados ao Estado, controle sobre as greves e repressão a lideranças autônomas.',
        },
      ],
    }),
    S(`${P}-ditadura`, 'Ditadura Militar', 'Explicar a ditadura militar, o AI-5, o milagre econômico e as Diretas Já.', 211, [`${P}-vargas`], [
      ['Ditadura Militar', 'regime autoritário instaurado em 1964 e encerrado em 1985, com governos militares, censura e supressão de direitos políticos', 'período de 1945 a 1964 em que o Brasil teve governos civis democráticos e partidos políticos legalizados'],
      ['AI-5', 'Ato Institucional número 5, de 1968, que fechou o Congresso, suprimiu o habeas corpus e intensificou a repressão e a censura', 'lei de 1979 que concedeu anistia ampla e irrestrita a presos e perseguidos políticos'],
      ['Milagre econômico', 'período de alto crescimento econômico no início dos anos 1970, com expansão industrial, que ampliou a concentração de renda e a dívida externa', 'período de estagnação econômica e hiperinflação ocorrido entre 1964 e 1968'],
      ['Diretas Já', 'campanha popular de 1983-1984 que exigia eleições diretas para a Presidência da República', 'movimento armado contra o regime militar que resultou na eleição de Tancredo Neves'],
    ], {
      apps: [
        {
          type: 'mc',
          statement: 'Qual foi o impacto do AI-5 sobre o regime militar?',
          correct: 'aprofundou o autoritarismo, fechando o Congresso e ampliando a censura, a tortura e a perseguição a opositores',
          wrong: [
            'democratizou o país e restaurou as eleições diretas para presidente em 1970',
            'limitou o poder do Executivo e fortaleceu o estado de direito',
            'garantiu a anistia aos presos políticos e extinguiu os órgãos de repressão',
          ],
          explanation: 'Baixado em dezembro de 1968, o AI-5 permitiu ao presidente fechar o Congresso, cassar mandatos, suspender direitos políticos e o habeas corpus, além de intensificar a repressão e a tortura, inaugurando os "anos de chumbo".',
        },
        {
          type: 'tf',
          statement: 'A campanha das Diretas Já (1983-1984) mobilizou milhões de pessoas em todo o país, mas a emenda das eleições diretas foi derrotada no Congresso.',
          answer: true,
          explanation: 'A Emenda Dante de Oliveira, que propunha eleições diretas para presidente, foi rejeitada pela Câmara em abril de 1984. A presidência foi decidida pelo Colégio Eleitoral, que elegeu Tancredo Neves em 1985.',
        },
      ],
    }),
    S(`${P}-nova`, 'Nova República', 'Caracterizar a Nova República, a Constituição de 1988, o Plano Real e o impeachment de Collor.', 301, [`${P}-ditadura`], [
      ['Nova República', 'período iniciado em 1985 com a redemocratização do Brasil, marcado pela eleição indireta de Tancredo Neves e pela Constituição de 1988', 'regime autoritário instaurado em 1964, marcado pela censura e pela suspensão do habeas corpus'],
      ['Constituição de 1988', 'constituição cidadã que restabeleceu direitos individuais, definiu a república federativa e ampliou direitos sociais e políticos', 'constituição outorgada em 1937 pelo Estado Novo, que fechou o Congresso e instituiu a censura'],
      ['Plano Real', 'conjunto de medidas econômicas de 1994 que estabilizou a moeda, criou o real e domou a hiperinflação', 'programa de privatizações do governo Collor que aboliu a moeda nacional e adotou o dólar'],
      ['Impeachment de Collor', 'processo de 1992 que levou ao afastamento do presidente Fernando Collor de Mello, após denúncias de corrupção e mobilização popular', 'golpe militar de 1964 que depôs o presidente João Goulart e instaurou a ditadura'],
    ], {
      apps: [
        {
          type: 'mc',
          statement: 'Qual é a importância da Constituição de 1988 para a Nova República?',
          correct: 'garantiu direitos civis, políticos e sociais, a liberdade de expressão, o voto direto e a estrutura federativa democrática',
          wrong: [
            'instituiu o Estado Novo e consolidou a ditadura militar no Brasil',
            'estabeleceu o voto censitário e restringiu a participação popular nas eleições',
            'manteve o AI-5 e os mecanismos de censura prévia à imprensa',
          ],
          explanation: 'A Constituição de 1988, chamada Constituição Cidadã, foi elaborada por uma assembleia constituinte democrática. Garantiu amplos direitos fundamentais, universais de saúde e educação pública, liberdade de expressão e o voto direto e secreto para todos os cidadãos.',
        },
        {
          type: 'tf',
          statement: 'O Plano Real, de 1994, criou o real e estabilizou os preços, controlando o processo de hiperinflação que o país enfrentava.',
          answer: true,
          explanation: 'O Plano Real combinou ajuste fiscal, desindexação de preços e a criação da Unidade Real de Valor, até o lançamento do real em julho de 1994. A inflação caiu drasticamente, melhorando o poder de compra, especialmente dos mais pobres.',
        },
      ],
    }),
    S(`${P}-desenvolvimentismo`, 'Desenvolvimentismo e governo JK', 'Explicar o desenvolvimentismo, o Plano de Metas, o governo JK e as reformas de base.', 311, [`${P}-nova`], [
      ['Desenvolvimentismo', 'ideologia e conjunto de políticas que atribuíam ao Estado o papel de promover a industrialização e o crescimento econômico acelerado', 'política econômica que defendia a redução do Estado e a abertura indiscriminada ao capital estrangeiro'],
      ['Plano de Metas', 'programa do governo Juscelino Kubitschek (1956-1961) com objetivos de crescimento em áreas como energia, transporte e indústria automobilística', 'plano do governo Collor que determinou o confisco das poupanças e a privatização de empresas estatais'],
      ['Governo JK', 'governo de Juscelino Kubitschek (1956-1961), conhecido pelo lema "cinquenta anos em cinco", pela construção de Brasília e pela industrialização', 'governo de Getúlio Vargas no Estado Novo, marcado pela criação da CLT e pela censura'],
      ['Reformas de base', 'propostas de reformas agrária, urbana, educacional e tributária apresentadas por João Goulart, que enfrentaram forte oposição conservadora', 'conjunto de medidas do governo militar que ampliaram direitos políticos e a liberdade sindical'],
    ], {
      apps: [
        {
          type: 'mc',
          statement: 'Qual característica marcou o governo de Juscelino Kubitschek (1956-1961)?',
          correct: 'a combinação de abertura ao capital estrangeiro, industrialização acelerada e grandes investimentos em infraestrutura, com destaque para a construção de Brasília',
          wrong: [
            'o fechamento do Congresso, a censura à imprensa e a centralização política no Estado Novo',
            'a adoção de uma política econômica rigorosamente anti-industrializante e agrário-exportadora',
            'a promulgação do AI-5 e a instalação de um regime militar no país',
          ],
          explanation: 'JK governou com o lema "50 anos em 5", atraiu capital estrangeiro, investiu em rodovias, energia e indústria e construiu Brasília (inaugurada em 1960), transferindo a capital federal para o Planalto Central. O crescimento acelerado também gerou inflação e problemas estruturais.',
        },
        {
          type: 'tf',
          statement: 'As reformas de base propostas por João Goulart incluíam a reforma agrária e outras mudanças sociais, mas enfrentaram forte oposição de setores conservadores e foram interrompidas pelo golpe de 1964.',
          answer: true,
          explanation: 'Em 1964, Jango propôs reformas agrária, urbana, educacional e tributária em comícios públicos. A oposição de setores conservadores, da Igreja, da imprensa e dos militares culminou no golpe militar de 31 de março de 1964.',
        },
      ],
    }),
  ],
};

export default spec;
