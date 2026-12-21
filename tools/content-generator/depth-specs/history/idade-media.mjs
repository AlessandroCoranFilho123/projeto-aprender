// Idade Média (orderIndex 2).
const S = (id, name, description, order, prerequisites, concepts, extra = {}) => ({
  id, name, description, order, prerequisites, concepts, ...extra,
});

const P = 'his-media';

const spec = {
  discipline: 'history',
  subject: 'idade-media',
  orderIndex: 2,
  title: 'Idade Média — feudalismo, Igreja, cidades e estados nacionais',
  description: 'Trilha da Idade Média: sociedade feudal, Igreja e Cruzadas, renascimento comercial, crises do século XIV, formação dos estados nacionais e Império Bizantino.',
  context: 'Este tema estuda as transformações da Europa medieval, da fragmentação feudal à centralização monárquica e ao surgimento dos estados nacionais.',
  resources: [
    { title: 'Wikipédia — Idade Média', url: 'https://pt.wikipedia.org/wiki/Idade_M%C3%A9dia', kind: 'article' },
    { title: 'Wikipédia — Feudalismo', url: 'https://pt.wikipedia.org/wiki/Feudalismo', kind: 'article' },
  ],
  skills: [
    S(`${P}-feudalismo`, 'Sociedade feudal', 'Caracterizar feudalismo, servidão, senhorio e relações de suserania e vassalagem.', 101, [], [
      ['Feudalismo', 'sistema político, econômico e social da Europa medieval baseado na posse da terra, no trabalho servil e em relações pessoais de fidelidade', 'sistema econômico baseado no comércio marítimo e na produção industrial em larga escala'],
      ['Servidão', 'condição do camponês preso à terra, obrigado a trabalho e tributos ao senhor feudal, sem ser propriedade do senhor', 'condição do trabalhador livre que recebe salário e pode escolher onde mora e trabalha'],
      ['Senhorio feudal', 'unidade econômica e social composta por terras senhoriais, mansos servis e terras comunais, sob domínio do senhor', 'associação de comerciantes e artesãos que controlava a produção e o comércio em uma cidade'],
      ['Suserania e vassalagem', 'relação em que o suserano concede terra (feudo) ao vassalo em troca de fidelidade e auxílio militar', 'relação em que o rei concede privilégios comerciais à burguesia em troca de empréstimos'] ,
    ], {
      apps: [
        {
          type: 'mc',
          statement: 'Qual é a diferença entre servidão e escravidão no feudalismo?',
          correct: 'o servo era preso à terra e devia tributos e trabalho ao senhor, mas não era propriedade de outra pessoa, como o escravo',
          wrong: [
            'o servo era propriedade do senhor e podia ser vendido separadamente da terra',
            'o servo era um trabalhador livre assalariado que vendia sua força de trabalho nas cidades',
            'o servo era um nobre que recebia terras do rei em troca de fidelidade militar',
          ],
          explanation: 'O servidor medieval estava juridicamente ligado à terra e sujeito a obrigações como a corveia e a talha, mas possuía personalidade jurídica e não podia ser comprado ou vendido como propriedade, diferentemente do escravo.',
        },
        {
          type: 'tf',
          statement: 'Na sociedade feudal, a terra era a principal fonte de riqueza e de poder, e sua posse definia a posição social dos grupos.',
          answer: true,
          explanation: 'A economia feudal era essencialmente agrária e voltada ao autoconsumo; o senhorio, com sua reserva, os mansos servis e as terras comunais, era a base da riqueza e das relações de poder.',
        },
      ],
    }),
    S(`${P}-igreja-cultura`, 'Igreja, cultura e Cruzadas', 'Reconhecer o papel da Igreja medieval, dos mosteiros, das peregrinações e das Cruzadas.', 111, [`${P}-feudalismo`], [
      ['Igreja medieval', 'instituição religiosa e política que organizava a vida cristã, possuía grandes propriedades e influenciava reis e senhores', 'assembleia de cidadãos que elegia os governantes das cidades medievais e cobrava impostos'],
      ['Mosteiro', 'comunidade religiosa onde monges dedicavam-se à oração, ao trabalho manual e à cópia de manuscritos', 'oficina urbana onde artesãos produziam e vendiam mercadorias em corporações de ofício'],
      ['Cruzadas', 'expedições militares organizadas sob orientação da Igreja com o objetivo de retomar Jerusalém e a Terra Santa', 'expedições marítimas financiadas por banqueiros genoveses para abrir rotas comerciais com a Índia'],
      ['Peregrinação', 'viagem religiosa a lugares santos, como Jerusalém, Roma e Santiago de Compostela, que movimentava pessoas e comércio', 'proibição imposta pela Igreja de qualquer deslocamento fora dos limites do senhorio'],
      ['Universidade medieval', 'instituição de ensino surgida nas cidades a partir do século XII, voltada ao estudo de teologia, direito, medicina e filosofia', 'escola mantida exclusivamente pelos senhores feudais para formar cavaleiros'],
    ], {
      apps: [
        {
          type: 'mc',
          statement: 'Qual foi um efeito das Cruzadas sobre a Europa Ocidental?',
          correct: 'o fortalecimento do comércio com o Oriente e o contato cultural com o mundo islâmico',
          wrong: [
            'o fim do feudalismo e a unificação imediata da Europa em um só império',
            'a proibição da Igreja de interferir nos assuntos políticos dos reinos',
            'o fechamento definitivo das rotas comerciais do Mediterrâneo',
          ],
          explanation: 'As Cruzadas reabriram o Mediterrâneo ao comércio, estimularam cidades italianas como Veneza e Gênova e ampliaram o contato com a ciência e a filosofia islâmicas, além de enfraquecerem a nobreza feudal e fortalecerem os reis.',
        },
        {
          type: 'tf',
          statement: 'Os mosteiros medievais foram importantes centros de preservação e cópia de textos da Antiguidade e da tradição cristã.',
          answer: true,
          explanation: 'Nos scriptoria dos mosteiros, monges copilavam manuscritos antigos e cristãos, contribuindo para a preservação da cultura escrita durante a Idade Média.',
        },
      ],
    }),
    S(`${P}-renascimento-comercial`, 'Renascimento comercial e urbano', 'Explicar o renascimento comercial, a burguesia e as corporações de ofício.', 201, [`${P}-igreja-cultura`], [
      ['Renascimento comercial', 'reaquecimento do comércio e das feiras na Europa a partir do século XI, com o crescimento das cidades', 'enfraquecimento do comércio e retorno à economia de subsistência no campo'],
      ['Burguesia', 'camada social urbana ligada ao comércio, às finanças e à produção artesanal, que enriqueceu com o renascimento comercial', 'grupo social rural formado por servos e camponeses que cultivavam a terra do senhor'],
      ['Corporação de ofício', 'associação de artesãos de um mesmo ofício que controlava a produção, os preços e a formação de aprendizes nas cidades', 'sociedade de comerciantes que monopolizava o comércio marítimo com as Índias Orientais'],
      ['Feira medieval', 'grande mercado periódico onde mercadores de diferentes regiões trocavam mercadorias, estimulando o comércio a longa distância', 'assembleia religiosa realizada nos mosteiros para julgar crimes cometidos por servos'],
    ], {
      apps: [
        {
          type: 'mc',
          statement: 'Qual relação existe entre renascimento comercial, crescimento das cidades e surgimento da burguesia?',
          correct: 'o comércio reativado atraiu pessoas para as cidades e enriqueceu mercadores e artesãos, formando a burguesia',
          wrong: [
            'o comércio enfraqueceu as cidades, que decaíram com a fuga dos senhores feudais para o campo',
            'a burguesia surgiu no campo, entre os servos que enriqueciam com a produção de excedentes agrícolas',
            'as cidades cresceram por causa do êxodo dos nobres, que buscavam trabalho nas corporações de ofício',
          ],
          explanation: 'Com as feiras e o comércio a longa distância, cidades cresceram e se tornaram centros de troca. Mercadores, banqueiros e artesãos enriqueceram e formaram a burguesia, grupo social que passou a influenciar a política urbana.',
        },
        {
          type: 'tf',
          statement: 'As corporações de ofício regulavam a produção artesanal urbana, estabelecendo regras sobre qualidade, preços e aprendizagem.',
          answer: true,
          explanation: 'Cada corporação reunia mestres, oficiais e aprendizes de um mesmo ofício. Ela controlava a qualidade dos produtos, os preços e o número de aprendizes, garantindo equilíbrio entre os associados.',
        },
      ],
    }),
    S(`${P}-crise-seculo-xiv`, 'Crise do século XIV', 'Relacionar Peste Negra, Guerra dos Cem Anos e revoltas camponesas à crise do século XIV.', 211, [`${P}-renascimento-comercial`], [
      ['Peste Negra', 'epidemia de peste bubônica que devastou a Europa a partir de 1348, reduzindo drasticamente a população', 'onda de fome causada pela escassez de sal e pela proibição do comércio de especiarias'],
      ['Crise do século XIV', 'conjunto de crises demográficas, econômicas e sociais que abalou a Europa Ocidental, com fome, peste, guerras e revoltas', 'período de estabilidade política e econômica que consolidou o feudalismo na Europa'],
      ['Guerra dos Cem Anos', 'conflito entre França e Inglaterra entre 1337 e 1453, que fortaleceu o poder real nos dois países', 'guerra entre o Império Romano do Ocidente e o Império Bizantino pela posse do Mediterrâneo'],
      ['Revolta camponesa', 'levante de servos e camponeses contra as condições de exploração e os tributos, como a Jacquerie na França', 'assembleia de nobres que decidia sobre a sucessão dos reis franceses e ingleses'],
    ], {
      apps: [
        {
          type: 'mc',
          statement: 'Qual foi uma consequência social da Peste Negra na Europa?',
          correct: 'a escassez de mão de obra no campo, que levou servos a exigir melhores condições e provocou revoltas camponesas',
          wrong: [
            'o aumento imediato da população rural e o fortalecimento da servidão',
            'o fim das relações comerciais entre as cidades europeias e o Oriente',
            'a proibição da Igreja de atuar em questões de saúde pública',
          ],
          explanation: 'A peste dizimou cerca de um terço da população europeia, gerando escassez de trabalhadores. Os camponeses passaram a reivindicar salários e liberdade, o que contribuiu para revoltas e para a desestruturação do sistema feudal.',
        },
        {
          type: 'tf',
          statement: 'A Guerra dos Cem Anos foi um conflito entre França e Inglaterra que terminou com a vitória francesa e o fortalecimento da monarquia francesa.',
          answer: true,
          explanation: 'A guerra (1337-1453) envolveu disputas dinásticas e territoriais. A vitória francesa, com destaque para Joana d\'Arc, consolidou o poder real e o exército permanente na França e na Inglaterra, contribuindo para a centralização política.',
        },
      ],
    }),
    S(`${P}-estados-nacionais`, 'Formação dos Estados nacionais', 'Explicar centralização monárquica, burocracia estatal e exército permanente.', 301, [`${P}-crise-seculo-xiv`], [
      ['Centralização monárquica', 'processo de concentração de poderes políticos e fiscais nas mãos do rei, reduzindo a autonomia dos senhores feudais', 'processo de fragmentação do poder real e fortalecimento das autonomias locais dos senhores'],
      ['Estado nacional', 'organização política com território definido, soberania, governo central e instituições comuns, consolidada no fim da Idade Média', 'organização política universal da cristandade sob autoridade única do papa e do imperador'],
      ['Burocracia estatal', 'conjunto de funcionários e instituições que administram o Estado, cobram impostos e aplicam a justiça real', 'conjunto de servos que administram o senhorio feudal e cobram a talha dos camponeses'],
      ['Exército permanente', 'força militar profissional e paga pelo poder central, diferente das hostes feudais convocadas para campanhas específicas', 'milícia formada por cavaleiros vassalos que serviam ao suserano por apenas quarenta dias ao ano'],
    ], {
      apps: [
        {
          type: 'mc',
          statement: 'Qual foi um dos fatores que favoreceram a centralização monárquica no fim da Idade Média?',
          correct: 'a aliança entre reis e burguesia urbana, interessada em impostos e segurança para o comércio',
          wrong: [
            'o fortalecimento da autonomia dos senhores feudais sobre seus territórios',
            'a descentralização política promovida pela Igreja nos reinos europeus',
            'o enfraquecimento do comércio e o retorno à economia de subsistência',
          ],
          explanation: 'Os reis buscavam recursos fiscais e apoio político; a burguesia queria uniformidade de leis, moeda e segurança para o comércio. Essa aliança permitiu a criação de exércitos permanentes e de uma burocracia estatal que reduziu o poder dos senhores feudais.',
        },
        {
          type: 'tf',
          statement: 'A Guerra dos Cem Anos e a crise do século XIV enfraqueceram a nobreza feudal e ajudaram a consolidar a autoridade dos reis.',
          answer: true,
          explanation: 'A guerra exigiu exércitos pagos e impostos regulares, fortalecendo o fisco e o exército real. As crises demográficas e as revoltas camponesas também abalaram as bases do feudalismo.',
        },
      ],
    }),
    S(`${P}-bizantino`, 'Império Bizantino', 'Caracterizar o Império Bizantino, o Cisma do Oriente e a herança de Constantinopla.', 311, [`${P}-estados-nacionais`], [
      ['Império Bizantino', 'império cristão com capital em Constantinopla, herdeiro do Império Romano do Oriente, que durou até 1453', 'império muçulmano fundado por Maomé com capital em Meca e Medina'],
      ['Cisma do Oriente', 'separação entre a Igreja Católica Romana e a Igreja Ortodoxa Grega em 1054, por disputas doutrinárias e políticas', 'união das Igrejas cristãs do Oriente e do Ocidente firmada no Concílio de Niceia'],
      ['Código de Justiniano', 'compilação do direito romano realizada durante o reinado de Justiniano, que serviu de base ao direito bizantino', 'conjunto de leis feudais que regulava as relações entre suseranos e vassalos na Europa Ocidental'],
      ['Constantinopla', 'capital do Império Bizantino, centro comercial e cultural, conquistada pelos turcos otomanos em 1453', 'capital do Sacro Império Romano-Germânico, eleita pelos príncipes alemães'],
    ], {
      apps: [
        {
          type: 'mc',
          statement: 'Qual é a importância da conquista de Constantinopla pelos turcos otomanos em 1453?',
          correct: 'marcou o fim do Império Bizantino e estimulou a busca de novas rotas marítimas pelo Ocidente',
          wrong: [
            'marcou o início da unificação da Europa sob o comando do imperador bizantino',
            'encerrou o Cisma do Oriente e reunificou as igrejas cristãs sob o papa',
            'iniciou a Guerra dos Cem Anos entre França e Inglaterra',
          ],
          explanation: 'A tomada de Constantinopla pelos otomanos pôs fim ao Império Bizantino. O fechamento do comércio tradicional com o Oriente incentivou europeus a buscar rotas alternativas para as Índias, motivando as grandes navegações.',
        },
        {
          type: 'tf',
          statement: 'O Império Bizantino preservou e transmitiu a herança cultural greco-romana e cristã oriental ao mundo medieval.',
          answer: true,
          explanation: 'Constantinopla preservou textos clássicos e o direito romano (Código de Justiniano), além da arte e da liturgia ortodoxa. A queda de 1453 levou estudiosos e manuscritos para a Itália, influenciando o Renascimento.',
        },
      ],
    }),
  ],
};

export default spec;
