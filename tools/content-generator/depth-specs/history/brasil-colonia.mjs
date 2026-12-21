// Brasil Colônia (orderIndex 5).
const S = (id, name, description, order, prerequisites, concepts, extra = {}) => ({
  id, name, description, order, prerequisites, concepts, ...extra,
});

const P = 'his-colonia';

const spec = {
  discipline: 'history',
  subject: 'brasil-colonia',
  orderIndex: 5,
  title: 'Brasil Colônia — exploração, açúcar, ouro e revoltas',
  description: 'Trilha do Brasil colonial: administração portuguesa, economia açucareira, sociedade colonial, mineração, invasões estrangeiras e revoltas nativistas e separatistas.',
  context: 'Este tema estuda a formação da América portuguesa, sua organização econômica e social e as tensões que antecederam a independência.',
  resources: [
    { title: 'Wikipédia — Brasil Colônia', url: 'https://pt.wikipedia.org/wiki/Brasil_Col%C3%B4nia', kind: 'article' },
    { title: 'Wikipédia — Capitanias hereditárias', url: 'https://pt.wikipedia.org/wiki/Capitanias_heredit%C3%A1rias', kind: 'article' },
  ],
  skills: [
    S(`${P}-formacao`, 'Formação e administração colonial', 'Caracterizar a exploração do pau-brasil, as capitanias hereditárias, o Governo-geral e as sesmarias.', 101, [], [
      ['Pau-brasil', 'árvore nativa explorada pelos portugueses no litoral para extração de madeira e de tinta vermelha, primeira atividade econômica da colônia', 'mineral precioso encontrado nas Minas Gerais e explorado no século XVIII'],
      ['Capitanias hereditárias', 'divisão do território colonial em faixas de terra doadas pela Coroa a donatários, com poderes administrativos e econômicos hereditários', 'sistema de governo centralizado criado em 1548, com um governador-geral nomeado pelo rei'],
      ['Governo-geral', 'sistema de administração central da colônia criado em 1548 para coordenar a defesa, a justiça e a arrecadação de impostos', 'divisão territorial em capitanias doadas a nobres com caráter hereditário'],
      ['Sesmarias', 'grandes lotes de terra concedidos pela Coroa a colonos dispostos a cultivá-los, base da formação da grande propriedade', 'imposto cobrado sobre o ouro extraído nas minas coloniais'],
    ], {
      apps: [
        {
          type: 'mc',
          statement: 'Por que a Coroa portuguesa criou o Governo-geral em 1548?',
          correct: 'para centralizar a administração, coordenar a defesa contra invasões e melhorar a arrecadação, diante do fracasso de várias capitanias hereditárias',
          wrong: [
            'para descentralizar o poder e conceder autonomia administrativa aos donatários',
            'para abolir as capitanias hereditárias e criar um governo republicano na colônia',
            'para estimular a exploração de ouro nas Minas Gerais e a cobrança do quinto',
          ],
          explanation: 'Apenas Pernambuco e São Vicente prosperaram entre as capitanias. Para garantir o controle e a defesa do território, a Coroa criou o Governo-geral (1548), com sede primeiro em Salvador e depois no Rio de Janeiro, nomeando governadores-gerais.',
        },
        {
          type: 'tf',
          statement: 'As capitanias hereditárias foram doadas a donatários, que recebiam direitos sobre a terra, mas a propriedade última permanecia com a Coroa portuguesa.',
          answer: true,
          explanation: 'Os donatários recebiam a posse útil e poderes de administração, justiça e exploração, mas não a propriedade plena: a terra pertencia à Coroa, que podia retomá-la. Além disso, deviam fundar vilas, defender o território e pagar tributos.',
        },
      ],
    }),
    S(`${P}-acucar`, 'Economia açucareira e escravidão', 'Explicar a economia açucareira, o engenho, a escravidão africana e o tráfico negreiro.', 111, [`${P}-formacao`], [
      ['Economia açucareira', 'atividade baseada na produção de açúcar em latifúndios, voltada ao mercado externo europeu', 'atividade agrícola voltada ao abastecimento local, com pequenas propriedades e mão de obra familiar'],
      ['Engenho de açúcar', 'unidade produtiva que reunia casa-grande, senzala, canavial, moenda e capela, comandada pelo senhor de engenho', 'navio utilizado no transporte de escravos entre a África e a América'],
      ['Escravidão africana', 'sistema de trabalho forçado de africanos e seus descendentes, base da economia colonial e mantido até o século XIX no Brasil', 'sistema de trabalho assalariado livre empregado nas fábricas de tecido do Brasil colônia'],
      ['Tráfico negreiro', 'comércio de africanos escravizados entre a África e a América, controlado por comerciantes e pela Coroa e responsável por milhões de pessoas', 'comércio de especiarias entre o Brasil e as Índias portuguesas'],
    ], {
      apps: [
        {
          type: 'mc',
          statement: 'Quais fatores explicam a opção portuguesa pela escravidão africana na economia açucareira?',
          correct: 'o lucro do tráfico, a resistência indígena e o domínio europeu do comércio transatlântico de escravos',
          wrong: [
            'a proibição da escravidão indígena pela Igreja e a abundância de trabalhadores livres em Portugal',
            'a baixa rentabilidade da produção açucareira e a falta de rotas para a África',
            'a preferência dos africanos pela vida no Brasil e a inexistência de conflitos no continente',
          ],
          explanation: 'A escravidão africana foi adotada devido à alta lucratividade do tráfico negreiro, às redes comerciais dos europeus na África e à resistência e à mortalidade dos indígenas, considerados menos "dóceis" pelos colonizadores, além da proibição da escravização de indígenas por pressão da Igreja.',
        },
        {
          type: 'tf',
          statement: 'A economia açucareira brasileira organizou-se em latifúndios, com escravidão africana, produção voltada à exportação e estrutura social hierárquica.',
          answer: true,
          explanation: 'O engenho articulou o latifúndio monocultor (canavial), a mão de obra escrava, a casa-grande e a senzala, orientado ao mercado europeu controlado pelos holandeses no transporte e na distribuição.',
        },
      ],
    }),
    S(`${P}-sociedade`, 'Sociedade colonial', 'Caracterizar a sociedade patriarcal, os quilombos, o sincretismo religioso e os cristãos-novos.', 201, [`${P}-acucar`], [
      ['Sociedade patriarcal', 'organização social em que o senhor de engenho ou patriarca exercia autoridade sobre a família, os agregados e os escravizados', 'organização social igualitária em que mulheres e homens exerciam os mesmos direitos políticos'],
      ['Quilombo', 'comunidade formada por escravizados fugidos, com organização social própria e resistência armada, como o Quilombo dos Palmares', 'aldeia indígena organizada pelos jesuítas para a catequese e a exploração do trabalho indígena'],
      ['Sincretismo religioso', 'mistura de elementos de religiões africanas com o catolicismo, dando origem a práticas como o candomblé e a umbanda', 'proibição das religiões africanas pela Inquisição, que implantou a fé católica no Brasil'],
      ['Cristãos-novos', 'judeus convertidos ao cristianismo, em geral à força, que permaneceram no Brasil colonial e foram alvo da Inquisição', 'colonos portugueses que pertenciam à aristocracia nobiliárquica e tinham privilégios militares'],
      ['Justiça colonial', 'sistema jurídico herdado de Portugal, aplicado por ouvidores e senhores locais, marcado por desigualdades e pela escravidão', 'conjunto de leis criadas pelos pobres e escravizados nas cidades coloniais'],
    ], {
      apps: [
        {
          type: 'mc',
          statement: 'Como os quilombos representaram uma forma de resistência à escravidão?',
          correct: 'eram comunidades independentes formadas por escravizados fugidos, que preservavam culturas africanas e resistiam a ataques de tropas coloniais',
          wrong: [
            'eram aldeias controladas por senhores de engenho para evitar revoltas',
            'eram grupos formados por brancos pobres em busca de terras nas fronteiras',
            'eram organizações criadas pela Igreja para catequizar africanos escravizados',
          ],
          explanation: 'Os quilombos eram povoados de escravizados fugidos que buscavam liberdade e reconstruíam formas de organização social africana. Palmares, na Serra da Barriga (AL), foi o maior e mais duradouro, resistindo por décadas sob a liderança de Zumbi.',
        },
        {
          type: 'tf',
          statement: 'O sincretismo religioso no Brasil colonial resultou da resistência cultural e da fusão de tradições africanas e indígenas com o catolicismo imposto pelos colonizadores.',
          answer: true,
          explanation: 'Impedidos de praticar livremente suas religiões, africanos associaram orixás e entidades a santos católicos, por meio dos quais mantinham suas tradições. Essa fusão também se expressou na música, na culinária e nas festas.',
        },
      ],
    }),
    S(`${P}-ouro`, 'Mineração e ciclo do ouro', 'Explicar o ciclo do ouro, o bandeirantismo e a cobrança do quinto.', 211, [`${P}-sociedade`], [
      ['Ciclo do ouro', 'período de exploração das minas do interior, especialmente em Minas Gerais, Goiás e Mato Grosso no século XVIII, com grande afluxo populacional', 'período de expansão da produção açucareira no litoral nordestino durante o século XVII'],
      ['Bandeirantismo', 'expedições paulistas que adentravam o interior em busca de indígenas, ouro e pedras preciosas, ampliando as fronteiras coloniais', 'expedições organizadas pela Coroa para expulsar os holandeses do litoral nordestino'],
      ['Quinto', 'imposto de 20% sobre o ouro extraído, cobrado pela Coroa portuguesa por meio das casas de fundição', 'taxa cobrada pela Coroa sobre a produção de açúcar exportado para a Europa'],
      ['Derrama', 'medida que obrigava a população das Minas a completar a cota anual de impostos atrasados, cobrados sobre a mineração', 'imposto sobre o comércio de africanos escravizados no litoral'],
    ], {
      apps: [
        {
          type: 'mc',
          statement: 'Qual foi uma consequência do ciclo do ouro para a colônia?',
          correct: 'o aumento da fiscalização e da burocracia portuguesa nas Minas, com a criação de impostos, casas de fundição e cargos administrativos',
          wrong: [
            'o declínio das cidades mineiras e o retorno exclusivo à economia açucareira nordestina',
            'a independência imediata de Minas Gerais em relação a Portugal',
            'a proibição de entrada de imigrantes portugueses e a redução da população colonial',
          ],
          explanation: 'A exploração do ouro atraiu milhares de pessoas para as Minas e gerou grande arrecadação, mas também o aumento da vigilância tributária: casas de fundição, impostos como o quinto e a derrama, além de tensões que explodiram em revoltas.',
        },
        {
          type: 'tf',
          statement: 'Os bandeirantes foram importantes para a expansão territorial da colônia, ultrapassando os limites do Tratado de Tordesilhas em direção ao interior.',
          answer: true,
          explanation: 'Partindo de São Paulo, os bandeirantes (como Fernão Dias e Bartolomeu Bueno) desbravaram o interior em busca de ouro e indígenas, contribuindo para a efetiva ocupação portuguesa de regiões além da linha de Tordesilhas, no atual Centro-Oeste e Sul.',
        },
      ],
    }),
    S(`${P}-invasoes`, 'União Ibérica, invasões e conflitos territoriais', 'Relacionar a União Ibérica, as invasões holandesas, a Insurreição Pernambucana e a Guerra dos Emboabas.', 301, [`${P}-ouro`], [
      ['União Ibérica', 'período de 1580 a 1640 em que Portugal e Espanha compartilharam um mesmo monarca, após a crise dinástica portuguesa', 'período de 1808 a 1821 em que a corte portuguesa se transferiu para o Brasil'],
      ['Invasões holandesas', 'ocupação do Nordeste brasileiro pelos holandeses entre 1630 e 1654, com destaque para o governo de Maurício de Nassau', 'expedições francesas que fundaram o Rio de Janeiro e expulsaram os portugueses do litoral'],
      ['Insurreição Pernambucana', 'movimento de resistência luso-brasileiro que expulsou os holandeses de Pernambuco em 1654, após a Batalha dos Guararapes', 'revolta de escravizados na Bahia que levou à criação do Quilombo dos Palmares'],
      ['Guerra dos Emboabas', 'conflito entre paulistas e forasteiros pelo controle das minas de ouro em Minas Gerais, entre 1707 e 1709', 'guerra entre portugueses e espanhóis pela posse da região do Prata no século XIX'],
    ], {
      apps: [
        {
          type: 'mc',
          statement: 'Qual relação existe entre a União Ibérica e as invasões holandesas no Nordeste brasileiro?',
          correct: 'durante a União Ibérica, o Brasil passou a ser inimigo dos Países Baixos, que estavam em guerra contra a Espanha, estimulando a invasão do Nordeste',
          wrong: [
            'a União Ibérica ocorreu durante a ocupação holandesa, que apoiou a restauração portuguesa',
            'os holandeses invadiram o Brasil para apoiar Portugal contra a Espanha, durante a União Ibérica',
            'a União Ibérica pôs fim ao tráfico negreiro e abriu o comércio brasileiro aos holandeses',
          ],
          explanation: 'Com a União Ibérica (1580-1640), o Brasil passou a integrar o império espanhol. Os Países Baixos, em guerra com a Espanha, invadiram o Nordeste açucareiro (Bahia em 1624 e Pernambuco em 1630) e mantiveram a ocupação até 1654.',
        },
        {
          type: 'tf',
          statement: 'A Insurreição Pernambucana, com as Batalhas dos Guararapes, resultou na expulsão dos holandeses do Nordeste em 1654.',
          answer: true,
          explanation: 'Liderados por figuras como André Vidal de Negreiros, João Fernandes Vieira, Henrique Dias e Felipe Camarão, luso-brasileiros de diferentes origens resistiram e expulsaram os holandeses em 1654, em episódios como a Batalha dos Guararapes.',
        },
      ],
    }),
    S(`${P}-revoltas`, 'Revoltas nativistas e separatistas', 'Diferenciar as revoltas coloniais e seus objetivos.', 311, [`${P}-invasoes`], [
      ['Inconfidência Mineira', 'conjuração de 1789 em Minas Gerais, influenciada pelo Iluminismo, que pretendia separar a capitania de Portugal e abolir dívidas e impostos', 'conflito entre paulistas e forasteiros pelo controle das minas de ouro no início do século XVIII'],
      ['Conjuração Baiana', 'movimento de 1798 em Salvador, conhecido como Revolta dos Alfaiates, com forte participação popular e propostas de igualdade social e abolição da escravidão', 'conjuração de 1789 em Minas Gerais liderada pela elite e pelos poetas árcades'],
      ['Revolta de Vila Rica', 'levante de 1720 em Minas Gerais contra a criação das casas de fundição e a cobrança do quinto, liderado por Filipe dos Santos', 'revolta de 1798 em Salvador que exigia a independência da Bahia e a abolição da escravidão'],
      ['Conjuração Carioca', 'movimento de 1794 no Rio de Janeiro, inspirado no Iluminismo e na maçonaria, que pregava a república e a liberdade de comércio', 'revolta de 1654 em Pernambuco contra a ocupação holandesa no Nordeste'],
    ], {
      apps: [
        {
          type: 'mc',
          statement: 'Qual diferença social marcava a Conjuração Baiana em relação à Inconfidência Mineira?',
          correct: 'a Conjuração Baiana teve forte participação popular e propunha a abolição da escravidão e a igualdade social, enquanto a Mineira era liderada pela elite',
          wrong: [
            'a Conjuração Baiana era composta apenas por nobres e clérigos, enquanto a Mineira envolvia alfaiates e escravizados',
            'a Inconfidência Mineira propunha o fim da escravidão, enquanto a Baiana mantinha a escravidão',
            'ambas foram movimentos exclusivamente nativistas, sem caráter separatista',
          ],
          explanation: 'A Inconfidência Mineira (1789) reuniu poetas, militares e proprietários endividados, sem questionar a escravidão. A Conjuração Baiana (1798) envolveu alfaiates, soldados e mulatos, defendendo a república, a igualdade e o fim da escravidão, o que a tornou mais radical.',
        },
        {
          type: 'tf',
          statement: 'A Revolta de Vila Rica (1720) foi uma revolta nativista contra a cobrança de impostos sobre o ouro e a criação das casas de fundição em Minas Gerais.',
          answer: true,
          explanation: 'Liderada por Filipe dos Santos, a revolta mineira contestou a cobrança do quinto e a criação das casas de fundição impostas pela Coroa. Foi duramente reprimida, e Filipe dos Santos foi executado.',
        },
      ],
    }),
  ],
};

export default spec;
