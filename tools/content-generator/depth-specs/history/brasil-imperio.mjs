// Brasil Império (orderIndex 6).
const S = (id, name, description, order, prerequisites, concepts, extra = {}) => ({
  id, name, description, order, prerequisites, concepts, ...extra,
});

const P = 'his-imperio';

const spec = {
  discipline: 'history',
  subject: 'brasil-imperio',
  orderIndex: 6,
  title: 'Brasil Império — independência, regências, Segundo Reinado e crise',
  description: 'Trilha do Brasil Imperial: independência, Primeiro Reinado, período regencial, Segundo Reinado, abolicionismo e crise que levou à República.',
  context: 'Este tema estuda a construção do Estado nacional brasileiro, as tensões políticas e sociais do século XIX e o fim da monarquia.',
  resources: [
    { title: 'Wikipédia — Império do Brasil', url: 'https://pt.wikipedia.org/wiki/Imp%C3%A9rio_do_Brasil', kind: 'article' },
    { title: 'Wikipédia — Independência do Brasil', url: 'https://pt.wikipedia.org/wiki/Independ%C3%AAncia_do_Brasil', kind: 'article' },
  ],
  skills: [
    S(`${P}-independencia`, 'Independência do Brasil', 'Explicar o processo de independência e seus desdobramentos iniciais.', 101, [], [
      ['Independência do Brasil', 'processo de ruptura política entre a colônia e Portugal, proclamada em 1822 por D. Pedro, que resultou na criação do Império do Brasil', 'acordo diplomático que tornou o Brasil uma república federalista em 1889'],
      ['Vinda da família real', 'transferência da corte portuguesa para o Rio de Janeiro em 1808, com a abertura dos portos e transformações administrativas', 'mudança da capital do Brasil para Salvador, realizada por D. Pedro I em 1824'],
      ['Dia do Fico', 'episódio de 1822 em que D. Pedro decidiu permanecer no Brasil, desobedecendo às Cortes portuguesas que exigiam seu retorno', 'data em que D. Pedro proclamou a independência às margens do rio Ipiranga'],
      ['Grito do Ipiranga', 'episódio de 7 de setembro de 1822, em que D. Pedro declarou a independência do Brasil às margens do rio Ipiranga', 'sessão do Senado que aprovou a abdicação de D. Pedro I em 1831'],
      ['Reconhecimento da independência', 'processo de negociação com Portugal, concluído em 1825 com o pagamento de indenização e mediação britânica', 'tratado de 1750 que definiu as fronteiras do Brasil colonial com a América espanhola'],
    ], {
      apps: [
        {
          type: 'mc',
          statement: 'Qual acontecimento de 1808 alterou profundamente a economia colonial e ajudou a criar condições para a independência?',
          correct: 'a transferência da Corte portuguesa para o Rio de Janeiro e a abertura dos portos às nações amigas',
          wrong: [
            'a assinatura do Tratado de Methuen com a Inglaterra e o fim do pacto colonial em 1822',
            'a criação do Governo-geral e a fundação da cidade de Salvador',
            'a proclamação da República e a convocação de uma assembleia constituinte',
          ],
          explanation: 'Em 1808, a Corte portuguesa transferiu-se para o Rio de Janeiro e D. João decretou a abertura dos portos às nações amigas, encerrando o exclusivo metropolitano. O fim do monopólio comercial e as novas relações econômicas com a Inglaterra criaram bases para a independência.',
        },
        {
          type: 'tf',
          statement: 'A independência do Brasil foi proclamada em 1822 por D. Pedro, que depois foi aclamado imperador com o título de D. Pedro I.',
          answer: true,
          explanation: 'Após o Dia do Fico e a aclamação do Ipiranga (7 de setembro de 1822), D. Pedro foi coroado imperador do Brasil. A independência manteve a monarquia e a estrutura social baseada na escravidão e na grande propriedade.',
        },
      ],
    }),
    S(`${P}-primeiro-reinado`, 'Primeiro Reinado', 'Caracterizar a Constituição de 1824 e os conflitos do reinado de D. Pedro I.', 111, [`${P}-independencia`], [
      ['Constituição de 1824', 'primeira constituição brasileira, outorgada por D. Pedro I, que criou o Poder Moderador e estabeleceu o voto censitário', 'constituição escrita pelos deputados eleitos em 1823 e aprovada sem a participação do imperador'],
      ['Confederação do Equador', 'movimento separatista e republicano de 1824 em Pernambuco, liderado por Frei Caneca, em reação à centralização e à outorga da Constituição', 'revolta de 1831 no Rio de Janeiro que exigiu a abdicação de D. Pedro I'],
      ['Guerra da Cisplatina', 'conflito entre o Brasil e as Províncias Unidas do Rio da Prata (1825-1828) que resultou na independência do Uruguai', 'guerra entre Brasil e Paraguai que resultou na perda de territórios da região Sul'],
      ['Noite da Agonia', 'sessão de 1831 em que o Senado e a Câmara se reuniram de madrugada para aprovar a abdicação de D. Pedro I', 'noite de 1822 em que D. Pedro liderou a aclamação da independência no Rio de Janeiro'],
    ], {
      apps: [
        {
          type: 'mc',
          statement: 'Qual foi a principal característica política da Constituição de 1824?',
          correct: 'a outorga feita pelo imperador e a criação do Poder Moderador, que subordinava os demais poderes à autoridade imperial',
          wrong: [
            'a limitação do poder do imperador por um parlamento forte e pelo voto universal',
            'o estabelecimento de uma república federativa presidencialista no Brasil',
            'a abolição do voto censitário e a garantia do direito de voto a todos os homens livres',
          ],
          explanation: 'D. Pedro I dissolveu a Assembleia Constituinte de 1823 e outorgou a Constituição de 1824. Ela criou o Poder Moderador, exclusivo do imperador, que podia dissolver a Câmara, nomear senadores e ministros, além de estabelecer o voto censitário baseado na renda.',
        },
        {
          type: 'tf',
          statement: 'A Guerra da Cisplatina e a Confederação do Equador desgastaram o governo de D. Pedro I, contribuindo para sua abdicação em 1831.',
          answer: true,
          explanation: 'A guerra contra as Províncias Unidas do Rio da Prata (1825-1828) terminou com a independência do Uruguai e alto custo para o Brasil; a repressão à Confederação do Equador (1824) e a impopularidade do imperador, visto como autoritário e ligado a Portugal, levaram à abdicação em 7 de abril de 1831.',
        },
      ],
    }),
    S(`${P}-regencias`, 'Período regencial', 'Explicar as regências, o Golpe da Maioridade e as revoltas regenciais.', 201, [`${P}-primeiro-reinado`], [
      ['Período regencial', 'fase de 1831 a 1840 em que o Brasil foi governado por regentes durante a menoridade de D. Pedro II, marcada por disputas entre grupos políticos e revoltas', 'período de 1840 a 1889 em que D. Pedro II governou diretamente o Império do Brasil'],
      ['Golpe da Maioridade', 'manobra política de 1840 que antecipou a maioridade de D. Pedro II, então com 14 anos, para encerrar as regências', 'movimento republicano que depôs D. Pedro II e proclamou a República em 1889'],
      ['Revolta dos Malês', 'revolta de escravizados africanos muçulmanos em Salvador em 1835, contra a escravidão e a opressão religiosa', 'revolta de paulistas e forasteiros pelo controle das minas de ouro em 1707'],
      ['Cabanagem', 'revolta popular e social ocorrida no Grão-Pará entre 1835 e 1840, com participação de indígenas, caboclos e escravizados', 'movimento separatista pernambucano de 1824 contra a Constituição de 1824'],
    ], {
      apps: [
        {
          type: 'mc',
          statement: 'Por que o período regencial foi marcado por tantas revoltas regionais?',
          correct: 'pela disputa entre grupos políticos (liberais e conservadores) e pela insatisfação social e econômica nas províncias, agravada pela fraqueza do governo central',
          wrong: [
            'pela ausência de disputas políticas e pela estabilidade administrativa do Império',
            'pelo apoio unânime das elites provinciais à centralização monárquica',
            'pela proibição de eleições e pela ausência de qualquer participação política provincial',
          ],
          explanation: 'As regências foram um período de instabilidade: liberais e conservadores disputaram o poder, e a descentralização estimulou conflitos provinciais. A Cabanagem, a Balaiada, a Sabinada e a Revolta dos Malês expressaram tensões sociais e políticas.',
        },
        {
          type: 'tf',
          statement: 'O Golpe da Maioridade antecipou a ascensão de D. Pedro II ao trono em 1840, quando ele tinha 14 anos, pondo fim ao período regencial.',
          answer: true,
          explanation: 'Os liberais articularam a antecipação da maioridade para conter conflitos políticos e instabilidade. D. Pedro II foi aclamado imperador em 23 de julho de 1840, iniciando o Segundo Reinado.',
        },
      ],
    }),
    S(`${P}-segundo-reinado`, 'Segundo Reinado', 'Caracterizar o Segundo Reinado, a Lei Eusébio de Queirós, a Guerra do Paraguai e a abolição.', 211, [`${P}-regencias`], [
      ['Segundo Reinado', 'período de 1840 a 1889 em que D. Pedro II governou o Brasil, marcado pela estabilidade política, pela economia cafeeira e por transformações sociais e urbanas', 'período de 1831 a 1840 em que o Brasil foi governado por regentes durante a menoridade do imperador'],
      ['Lei Eusébio de Queirós', 'lei de 1850 que proibiu o tráfico transatlântico de escravizados para o Brasil, após pressão inglesa', 'lei de 1888 que aboliu definitivamente a escravidão no Brasil'],
      ['Guerra do Paraguai', 'conflito entre Brasil, Argentina e Uruguai contra o Paraguai entre 1864 e 1870, que fortaleceu o Exército e abalou o Império', 'conflito entre Brasil e Portugal pelo reconhecimento da independência em 1825'],
      ['Abolição da escravidão', 'fim da escravidão no Brasil, concretizado pela Lei Áurea de 13 de maio de 1888, após longo processo de pressão social e política', 'proibição do tráfico de escravizados em 1850, que manteve intacta a escravidão existente'],
    ], {
      apps: [
        {
          type: 'mc',
          statement: 'Qual foi uma consequência da Guerra do Paraguai para o Império brasileiro?',
          correct: 'o fortalecimento do Exército, que passou a ter maior peso político e a se desgastar com a monarquia',
          wrong: [
            'a consolidação da monarquia e o fim das pressões republicanas no Exército',
            'a assinatura imediata da Lei Áurea e a abolição da escravidão durante a guerra',
            'a perda de territórios do Sul para o Paraguai e o fim da economia cafeeira',
          ],
          explanation: 'A Guerra do Paraguai (1864-1870) mobilizou grande contingente, inclusive ex-escravizados, e deixou o Exército mais profissional e influente. Oficiais passaram a criticar a monarquia, abrindo caminho para o movimento republicano e a Proclamação da República.',
        },
        {
          type: 'tf',
          statement: 'A Lei Eusébio de Queirós, de 1850, proibiu o tráfico transatlântico de escravizados, mas não aboliu a escravidão, que continuou por décadas.',
          answer: true,
          explanation: 'A lei atendeu à pressão inglesa (Bill Aberdeen) e proibiu a importação de africanos escravizados, mas a escravidão entre africanos e descendentes já no Brasil continuou até 1888. O fim do tráfico levou ao crescimento do tráfico interno, sobretudo para o sudeste cafeeiro.',
        },
      ],
    }),
    S(`${P}-abolicionismo`, 'Movimento abolicionista', 'Relacionar o movimento abolicionista e as leis abolicionistas.', 301, [`${P}-segundo-reinado`], [
      ['Movimento abolicionista', 'conjunto de campanhas e ações de intelectuais, grupos populares, imprensa e partidos que pressionaram pelo fim da escravidão no Brasil', 'movimento militar que derrubou a monarquia e proclamou a República em 1889'],
      ['Lei Áurea', 'lei de 13 de maio de 1888, assinada pela princesa Isabel, que aboliu a escravidão no Brasil', 'lei de 1871 que libertou os filhos de escravizados nascidos após sua vigência'],
      ['Lei do Ventre Livre', 'lei de 1871 que declarou livres os filhos de escravizados nascidos a partir de sua vigência', 'lei de 1885 que libertou escravizados com mais de 65 anos de idade'],
      ['Lei dos Sexagenários', 'lei de 1885 que libertou escravizados com mais de 65 anos, em meio a debates sobre a indenização dos senhores', 'lei de 1850 que proibiu o tráfico transatlântico de escravizados para o Brasil'],
    ], {
      apps: [
        {
          type: 'mc',
          statement: 'Qual foi uma característica do processo abolicionista brasileiro?',
          correct: 'a combinação de pressão popular, atuação de clubes abolicionistas, fugas e revoltas de escravizados com leis graduais aprovadas pelo Parlamento',
          wrong: [
            'a abolição ocorreu por decreto militar logo após a Proclamação da República',
            'os abolicionistas limitaram-se a pedir indenização aos senhores, sem apoio popular',
            'a Lei Áurea determinou a expropriação das fazendas e a partilha das terras entre os libertos',
          ],
          explanation: 'O abolicionismo envolveu imprensa, clubes, juristas, ativistas negros e revoltas de escravizados, além das leis do Ventre Livre (1871), dos Sexagenários (1885) e da Lei Áurea (1888). A abolição não veio acompanhada de políticas de inclusão social.',
        },
        {
          type: 'tf',
          statement: 'A Lei do Ventre Livre (1871) e a Lei dos Sexagenários (1885) foram medidas graduais que antecederam a abolição definitiva em 1888.',
          answer: true,
          explanation: 'A Lei do Ventre Livre libertou os filhos de escravizados nascidos a partir de 1871 (com obrigações de aprendizado ou indenização ao senhor), e a Lei dos Sexagenários libertou os maiores de 65 anos. A Lei Áurea (1888) aboliu a escravidão.',
        },
      ],
    }),
    S(`${P}-crise`, 'Crise do Império e Proclamação da República', 'Explicar as questões militar, religiosa e Christie e a Proclamação da República.', 311, [`${P}-abolicionismo`], [
      ['Crise do Império', 'conjunto de tensões políticas, sociais e institucionais das décadas de 1870 e 1880 que desgastaram a monarquia e culminaram na República', 'período de estabilidade política e econômica que consolidou o Segundo Reinado após 1840'],
      ['Questão Militar', 'série de atritos entre oficiais do Exército e o governo imperial no final do Império, que estimulou o republicanismo entre militares', 'conflito diplomático entre Brasil e Inglaterra no início do século XX, ligado à borracha'],
      ['Questão Religiosa', 'conflito entre a Coroa e setores da Igreja Católica na década de 1870, com a prisão de bispos que seguiam ordens do papa', 'disputa entre jesuítas e colonos pelo controle das aldeias indígenas no período colonial'],
      ['Questão Christie', 'crise diplomática entre Brasil e Inglaterra entre 1862 e 1865, ligada a incidentes no porto do Rio de Janeiro e à ruptura de relações', 'movimento republicano que derrubou D. Pedro II em 1889'],
      ['Proclamação da República', 'golpe militar de 15 de novembro de 1889, liderado pelo marechal Deodoro da Fonseca, que depôs D. Pedro II e instaurou a República', 'ato da princesa Isabel que aboliu a escravidão em 13 de maio de 1888'],
    ], {
      apps: [
        {
          type: 'mc',
          statement: 'Qual fator contribuiu decisivamente para a Proclamação da República em 1889?',
          correct: 'a desarticulação das bases de apoio da monarquia (exército, Igreja e elite escravista) após a Guerra do Paraguai, as questões militares e religiosas e a abolição',
          wrong: [
            'o apoio massivo da população urbana e dos ex-escravizados à monarquia',
            'a vitória do Brasil na Guerra do Paraguai e o fortalecimento da monarquia',
            'a união entre o imperador D. Pedro II e os líderes do movimento republicano',
          ],
          explanation: 'O Exército saiu descontente da Guerra do Paraguai e passou a sofrer atritos com o governo (Questão Militar); a Igreja reagiu à interferência do Estado (Questão Religiosa); e os fazendeiros escravistas ficaram insatisfeitos com a abolição sem indenização. Em 15 de novembro de 1889, um golpe militar proclamou a República.',
        },
        {
          type: 'tf',
          statement: 'A Proclamação da República no Brasil foi realizada por meio de um golpe militar, sem ampla participação popular.',
          answer: true,
          explanation: 'O movimento de 15 de novembro de 1889 foi liderado por militares, com apoio de setores republicanos civis. Foi um golpe que depôs D. Pedro II e instalou um governo provisório chefiado pelo marechal Deodoro da Fonseca.',
        },
      ],
    }),
  ],
};

export default spec;
