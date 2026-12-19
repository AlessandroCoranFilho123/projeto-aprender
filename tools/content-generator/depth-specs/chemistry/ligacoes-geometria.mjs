// Spec do tema Ligações químicas e geometria molecular.
export default {
  discipline: 'chemistry',
  subject: 'ligacoes-geometria',
  orderIndex: 13,
  title: 'Ligações químicas e geometria molecular',
  description: 'Tipos de ligação, estruturas de Lewis, polaridade, forças intermoleculares, teoria VSEPR, hibridização, ressonância e a relação entre ligação e propriedades dos materiais.',
  context: 'Este tema mostra como os elétrons explicam as ligações, as formas das moléculas e as propriedades das substâncias.',
  resources: [
    { title: 'Wikipédia — Ligação química', url: 'https://pt.wikipedia.org/wiki/Liga%C3%A7%C3%A3o_qu%C3%ADmica', kind: 'article' },
    { title: 'Wikipédia — Geometria molecular', url: 'https://pt.wikipedia.org/wiki/Geometria_molecular', kind: 'article' },
  ],
  skills: [
    {
      id: 'qui-ligacoes-geometria-tipos-ligacao',
      name: 'Tipos de ligação química',
      description: 'Distinguir ligações iônica, covalente, metálica e dativa pela forma de compartilhamento de elétrons.',
      order: 101,
      prerequisites: [],
      concepts: [
        ['Ligação iônica (transferência de elétrons)', 'atração eletrostática entre íons formados por transferência de elétrons', 'compartilhamento de elétrons entre dois átomos'],
        ['Ligação covalente (compartilhamento de pares)', 'compartilhamento de pares de elétrons entre átomos', 'transferência completa de elétrons de um átomo para outro'],
        ['Ligação metálica', 'atração entre cátions fixos e elétrons livres, formando um mar de elétrons', 'ligação entre um metal e um não metal por transferência de elétrons'],
        ['Ligação dativa (coordenada)', 'um átomo fornece o par de elétrons compartilhado e o outro apenas o orbital vazio', 'ligação em que cada átomo fornece exatamente um elétron do par'],
      ],
      apps: [
        {
          type: 'mc',
          statement: 'O cloreto de sódio se forma pela combinação de Na (metal) com Cl (não metal). Que tipo de ligação predomina no NaCl?',
          correct: 'Iônica',
          wrong: ['Covalente apolar', 'Metálica', 'Covalente dativa'],
          explanation: 'Metal com não metal, com transferência de elétrons do Na para o Cl, origina íons Na+ e Cl- atraídos eletrostaticamente: ligação iônica.',
        },
        {
          type: 'tf',
          statement: 'Na ligação metálica, os elétrons de valência ficam deslocalizados entre os cátions.',
          answer: true,
          explanation: 'O chamado mar de elétrons explica a condutividade e a maleabilidade dos metais.',
        },
      ],
    },
    {
      id: 'qui-ligacoes-geometria-ligacao-ionica',
      name: 'Ligação iônica',
      description: 'Explicar a formação de íons, o retículo cristalino e as propriedades dos compostos iônicos.',
      order: 102,
      prerequisites: ['qui-ligacoes-geometria-tipos-ligacao'],
      concepts: [
        ['Formação da ligação iônica', 'ocorre entre metal e não metal, com transferência de elétrons e formação de íons', 'ocorre entre dois não metais, que compartilham elétrons'],
        ['Cátion', 'íon positivo formado pela perda de elétrons', 'íon que ganhou elétrons e ficou com carga negativa'],
        ['Ânion', 'íon negativo formado pelo ganho de elétrons', 'íon positivo resultante da perda de prótons'],
        ['Retículo cristalino iônico', 'arranjo tridimensional organizado de íons que explica os altos pontos de fusão', 'conjunto de moléculas discretas unidas por forças fracas'],
      ],
      apps: ({ randint, pick }) => {
        const z = randint(11, 20);
        const carga = pick([1, 2, 3]);
        const eletrons = z - carga;
        return [
          {
            type: 'mc',
            statement: 'Qual par de elementos tende a formar ligação iônica?',
            correct: 'Mg e O',
            wrong: ['O e F', 'H e H', 'C e O'],
            explanation: 'Mg é metal e O é não metal, combinação típica de ligação iônica por transferência de elétrons; os outros pares são de não metais.',
          },
          {
            type: 'numeric',
            statement: `Um cátion de um elemento com número atômico Z = ${z} possui ${eletrons} elétrons. Qual é a carga do cátion, em módulo?`,
            value: carga,
            explanation: `carga = Z - elétrons = ${z} - ${eletrons} = ${carga}.`,
          },
        ];
      },
    },
    {
      id: 'qui-ligacoes-geometria-ligacao-covalente',
      name: 'Ligação covalente',
      description: 'Reconhecer ligações simples, duplas e triplas e a relação entre ordem de ligação e comprimento.',
      order: 103,
      prerequisites: ['qui-ligacoes-geometria-ligacao-ionica'],
      concepts: [
        ['Ligação covalente simples', 'compartilhamento de um par de elétrons entre dois átomos', 'compartilhamento de dois pares de elétrons'],
        ['Ligação dupla', 'compartilhamento de dois pares de elétrons entre átomos', 'compartilhamento de um único par de elétrons'],
        ['Ligação tripla', 'compartilhamento de três pares de elétrons, como no N2', 'ligação de três átomos em cadeia linear'],
        ['Comprimento de ligação', 'diminui quando a ordem de ligação aumenta, como da simples para a tripla', 'aumenta quando a ordem de ligação aumenta'],
      ],
      apps: [
        {
          type: 'numeric',
          statement: 'Quantos pares de elétrons são compartilhados em uma ligação tripla?',
          value: 3,
          explanation: 'Ligação tripla é o compartilhamento de três pares de elétrons, como no N2.',
        },
        {
          type: 'mc',
          statement: 'Qual dessas moléculas apresenta ligação tripla?',
          correct: 'N2',
          wrong: ['O2', 'H2O', 'CO2'],
          explanation: 'O N2 tem ligação tripla (N≡N); O2 tem dupla, H2O tem simples e CO2 tem duas duplas.',
        },
      ],
    },
    {
      id: 'qui-ligacoes-geometria-estrutura-lewis',
      name: 'Estruturas de Lewis',
      description: 'Representar elétrons de valência, pares ligantes e não ligantes, e reconhecer exceções ao octeto.',
      order: 104,
      prerequisites: ['qui-ligacoes-geometria-ligacao-covalente'],
      concepts: [
        ['Estrutura de Lewis', 'representação com símbolos dos elementos, pares de elétrons e ligações', 'representação que mostra apenas núcleos e nêutrons'],
        ['Regra do octeto', 'os átomos tendem a ficar com oito elétrons na camada de valência', 'todos os átomos precisam ter exatamente oito ligações'],
        ['Par de elétrons não compartilhado', 'elétrons de valência que sobram na molécula e não formam ligação', 'elétrons do núcleo que participam das ligações'],
        ['Exceções ao octeto', 'espécies como BF3 (sexteto) e SF6 (hipervalentes) ficam fora da regra do octeto', 'nenhuma exceção existe: todos os compostos obedecem ao octeto'],
      ],
      apps: [
        {
          type: 'numeric',
          statement: 'Quantos elétrons de valência há no total na molécula de H2O (H: 1 elétron; O: 6 elétrons)?',
          value: 2 * 1 + 6,
          explanation: `Total = 2 × 1 (hidrogênios) + 6 (oxigênio) = ${2 * 1 + 6} elétrons de valência.`,
        },
        {
          type: 'mc',
          statement: 'Qual dessas espécies é uma exceção à regra do octeto por ficar com seis elétrons ao redor do átomo central?',
          correct: 'BF3',
          wrong: ['CH4', 'NH3', 'H2O'],
          explanation: 'No BF3 o boro fica com apenas três pares ligantes (sexteto); CH4, NH3 e H2O completam o octeto.',
        },
      ],
    },
    {
      id: 'qui-ligacoes-geometria-polaridade-ligacao',
      name: 'Polaridade de ligação',
      description: 'Classificar ligações em apolares e polares pela diferença de eletronegatividade.',
      order: 105,
      prerequisites: ['qui-ligacoes-geometria-estrutura-lewis'],
      concepts: [
        ['Ligação apolar', 'elétrons igualmente compartilhados entre átomos de mesma eletronegatividade', 'ligação entre átomos com eletronegatividades muito diferentes'],
        ['Ligação polar', 'elétrons deslocados para o átomo mais eletronegativo, criando polos parcialmente positivos e negativos', 'elétrons deslocados para o átomo menos eletronegativo'],
        ['Dipolo elétrico', 'separação de cargas com extremidades positiva e negativa representadas por vetores', 'atração entre dois átomos de carga idêntica'],
        ['Caráter iônico da ligação', 'quanto maior a diferença de eletronegatividade, maior o caráter iônico', 'quanto maior a diferença de eletronegatividade, maior o caráter covalente apolar'],
      ],
      apps: [
        {
          type: 'mc',
          statement: 'Considerando H-F, H-C, C-C e H-H, qual é a ligação mais polar?',
          correct: 'H-F',
          wrong: ['H-C', 'C-C', 'H-H'],
          explanation: 'A polaridade cresce com a diferença de eletronegatividade; F (4,0) e H (2,2) formam a maior diferença; C-C e H-H têm átomos iguais.',
        },
        {
          type: 'tf',
          statement: 'Uma ligação entre átomos do mesmo elemento, como C-C, é apolar.',
          answer: true,
          explanation: 'Átomos iguais têm a mesma eletronegatividade, então os elétrons são compartilhados igualmente.',
        },
      ],
    },
    {
      id: 'qui-ligacoes-geometria-forcas-intermoleculares',
      name: 'Forças intermoleculares',
      description: 'Comparar forças de London, dipolo-dipolo e ligações de hidrogênio.',
      order: 106,
      prerequisites: ['qui-ligacoes-geometria-polaridade-ligacao'],
      concepts: [
        ['Forças de London', 'interações fracas entre moléculas apolares por dipolos instantâneos e induzidos', 'ligações químicas fortes dentro da molécula'],
        ['Dipolo-dipolo', 'atração entre extremidades opostas de moléculas polares', 'atração fraca entre moléculas apolares, sem dipolos permanentes'],
        ['Ligação de hidrogênio', 'interação forte entre H ligado a F, O ou N e um par de elétrons vizinho', 'ligação covalente entre hidrogênio e carbono'],
        ['Influência na ebulição', 'quanto mais fortes as forças intermoleculares, maior o ponto de ebulição', 'quanto mais fortes as forças intermoleculares, menor o ponto de ebulição'],
      ],
      apps: [
        {
          type: 'mc',
          statement: 'Qual dessas substâncias tem o maior ponto de ebulição por formar ligações de hidrogênio?',
          correct: 'H2O',
          wrong: ['H2S', 'CH4', 'CO2'],
          explanation: 'A água forma ligações de hidrogênio (H ligado a O); H2S tem apenas dipolo-dipolo mais fraco, e CH4 e CO2 são apolares.',
        },
        {
          type: 'tf',
          statement: 'Entre moléculas apolares, as forças de London são as interações intermoleculares possíveis.',
          answer: true,
          explanation: 'Moléculas apolares não têm dipolo permanente; restam os dipolos instantâneos que geram as forças de London.',
        },
      ],
    },
    {
      id: 'qui-ligacoes-geometria-vsepr',
      name: 'Teoria VSEPR e geometria molecular',
      description: 'Prever a geometria a partir do número de domínios de elétrons ao redor do átomo central.',
      order: 201,
      prerequisites: ['qui-ligacoes-geometria-forcas-intermoleculares'],
      concepts: [
        ['Teoria VSEPR', 'os pares de elétrons ao redor do átomo central se repelem e se afastam ao máximo', 'os átomos ao redor do central se atraem e ficam o mais próximos possível'],
        ['Geometria linear', 'dois domínios ao redor do átomo central, com ângulo de 180°, como no CO2', 'quatro domínios ao redor do central, com ângulo de 109,5°'],
        ['Geometria trigonal plana', 'três domínios sem pares livres, com ângulos de 120°, como no BF3', 'três domínios com ângulo de 107°, como na amônia'],
        ['Geometria tetraédrica', 'quatro domínios, com ângulos de 109,5°, como no CH4', 'quatro domínios em um mesmo plano, com ângulo de 90°'],
      ],
      apps: [
        {
          type: 'mc',
          statement: 'Qual é a geometria molecular do metano (CH4)?',
          correct: 'Tetraédrica',
          wrong: ['Trigonal plana', 'Piramidal', 'Angular'],
          explanation: 'O carbono central tem quatro pares ligantes e nenhum par livre: os domínios se distribuem em tetraedro.',
        },
        {
          type: 'tf',
          statement: 'Em moléculas com pares de elétrons livres no átomo central, o ângulo entre as ligações pode ser menor que o da geometria ideal.',
          answer: true,
          explanation: 'Pares livres se repelem mais que pares ligantes, comprimindo os ângulos, como na água (104,5° em vez de 109,5°).',
        },
      ],
    },
    {
      id: 'qui-ligacoes-geometria-hibridizacao',
      name: 'Hibridização',
      description: 'Relacionar hibridizações sp, sp2 e sp3 às geometrias e aos exemplos comuns.',
      order: 202,
      prerequisites: ['qui-ligacoes-geometria-vsepr'],
      concepts: [
        ['Hibridização sp3', 'mistura de um orbital s com três p, com geometria tetraédrica, como no CH4', 'mistura de dois orbitais s com dois p, com geometria linear'],
        ['Hibridização sp2', 'mistura de um orbital s com dois p, com geometria trigonal plana, como no eteno', 'mistura de três orbitais p, com geometria tetraédrica'],
        ['Hibridização sp', 'mistura de um orbital s com um p, com geometria linear, como no etino', 'mistura de dois orbitais s, com geometria angular'],
        ['Orbitais híbridos', 'orbitais equivalentes resultantes da combinação de orbitais atômicos', 'orbitais idênticos aos originais que não se combinam'],
      ],
      apps: [
        {
          type: 'mc',
          statement: 'Qual é a hibridização do carbono em cada carbono do eteno (C2H4)?',
          correct: 'sp2',
          wrong: ['sp3', 'sp', 'sd2'],
          explanation: 'Cada carbono do eteno forma três domínios (duas ligações sigma e uma dupla) e usa orbitais sp2.',
        },
        {
          type: 'tf',
          statement: 'Na hibridização sp, os dois orbitais híbridos ficam alinhados a 180°, gerando geometria linear.',
          answer: true,
          explanation: 'Um orbital s combinado com um p gera dois híbridos sp opostos, com ângulo de 180°, como no etino.',
        },
      ],
    },
    {
      id: 'qui-ligacoes-geometria-polaridade-molecula',
      name: 'Polaridade molecular',
      description: 'Decidir se a molécula é polar ou apolar somando vetorialmente os dipolos de ligação.',
      order: 203,
      prerequisites: ['qui-ligacoes-geometria-hibridizacao'],
      concepts: [
        ['Molécula polar', 'soma vetorial dos dipolos de ligação diferente de zero', 'molécula com ligações polares que sempre resulta apolar'],
        ['Molécula apolar', 'dipolos de ligação que se cancelam pela geometria simétrica', 'molécula formada apenas por ligações apolares'],
        ['Geometria e polaridade', 'a geometria decide se os dipolos se cancelam, como no CO2 (apolar) e na água (polar)', 'basta haver ligações polares para a molécula ser polar'],
        ['Solubilidade e polaridade', 'semelhante dissolve semelhante: substâncias polares se dissolvem em solventes polares', 'substâncias polares se dissolvem melhor em solventes apolares'],
      ],
      apps: [
        {
          type: 'mc',
          statement: 'Qual dessas moléculas é apolar apesar de ter ligações polares?',
          correct: 'CO2',
          wrong: ['H2O', 'NH3', 'HCl'],
          explanation: 'No CO2, linear, os dois dipolos C=O se cancelam; na água, na amônia e no HCl a soma vetorial não é nula.',
        },
        {
          type: 'tf',
          statement: 'O CCl4 é apolar porque os dipolos das quatro ligações C-Cl se cancelam na geometria tetraédrica.',
          answer: true,
          explanation: 'A geometria tetraédrica distribui os quatro dipolos de forma simétrica, resultando em momento de dipolo nulo.',
        },
      ],
    },
    {
      id: 'qui-ligacoes-geometria-ressonancia',
      name: 'Ressonância',
      description: 'Interpretar formas de ressonância e o híbrido que representa a estrutura real.',
      order: 204,
      prerequisites: ['qui-ligacoes-geometria-polaridade-molecula'],
      concepts: [
        ['Ressonância', 'descrição de uma molécula por várias estruturas de Lewis equivalentes, sendo a real um híbrido', 'os elétrons saltam rapidamente entre as estruturas propostas'],
        ['Híbrido de ressonância', 'estrutura real intermediária entre as formas contribuintes', 'média aritmética das massas das estruturas de ressonância'],
        ['Exemplo do ozônio', 'a molécula tem duas ligações equivalentes, de comprimento intermediário entre simples e dupla', 'a molécula tem uma ligação simples mais curta que a dupla'],
      ],
      apps: [
        {
          type: 'mc',
          statement: 'Quantas formas de ressonância equivalentes tem o íon carbonato (CO3 2-)?',
          correct: '3',
          wrong: ['1', '2', '4'],
          explanation: 'A dupla ligação C=O pode estar em cada uma das três posições equivalentes, gerando três estruturas contribuintes.',
        },
        {
          type: 'tf',
          statement: 'No híbrido de ressonância do O3, as duas ligações têm o mesmo comprimento.',
          answer: true,
          explanation: 'As duas formas contribuintes são equivalentes; o híbrido tem ligações idênticas, intermediárias entre simples e dupla.',
        },
      ],
    },
    {
      id: 'qui-ligacoes-geometria-ligacao-metalica',
      name: 'Ligação metálica',
      description: 'Explicar o mar de elétrons e as propriedades dos metais: condutividade, maleabilidade e brilho.',
      order: 205,
      prerequisites: ['qui-ligacoes-geometria-ressonancia'],
      concepts: [
        ['Mar de elétrons', 'elétrons deslocalizados que se movem entre cátions metálicos', 'elétrons presos a um único par de átomos'],
        ['Condutividade dos metais', 'elétrons livres transportam carga, conduzindo corrente elétrica', 'os cátions fixos se deslocam para transportar corrente'],
        ['Maleabilidade dos metais', 'camadas de cátions deslizam sem quebrar a ligação metálica', 'os átomos metálicos são rígidos e quebram como cristais iônicos'],
      ],
      apps: [
        {
          type: 'mc',
          statement: 'Qual propriedade dos metais é explicada pelo mar de elétrons?',
          correct: 'Condutividade elétrica',
          wrong: ['Ponto de fusão nulo', 'Solubilidade em água na forma de íons', 'Fragilidade típica do vidro'],
          explanation: 'Os elétrons deslocalizados podem se mover sob a ação de um campo elétrico, conduzindo corrente; metais não se dissolvem como íons.',
        },
        {
          type: 'tf',
          statement: 'Metais são maleáveis porque as camadas de cátions podem deslizar mantendo a nuvem eletrônica.',
          answer: true,
          explanation: 'Diferente dos cristais iônicos, os cátions metálicos não têm íons opostos fixos que se repilam ao deslizar.',
        },
      ],
    },
    {
      id: 'qui-ligacoes-geometria-pontes-hidrogenio',
      name: 'Pontes de hidrogênio',
      description: 'Reconhecer as condições e os efeitos das ligações de hidrogênio em água, álcoois e biomoléculas.',
      order: 206,
      prerequisites: ['qui-ligacoes-geometria-ligacao-metalica'],
      concepts: [
        ['Condições da ponte de hidrogênio', 'H ligado a F, O ou N interage com par de elétrons de molécula vizinha', 'qualquer ligação C-H forma ponte de hidrogênio'],
        ['Ponte de hidrogênio na água', 'cada molécula de água pode formar até quatro pontes, explicando o alto ponto de ebulição', 'a água não forma pontes de hidrogênio, apenas dipolos fracos'],
        ['Consequências da ponte de hidrogênio', 'explicam o alto ponto de ebulição da água, a coesão líquida e o gelo menos denso que a água líquida', 'explicam por que o gelo é mais denso que a água líquida'],
      ],
      apps: [
        {
          type: 'mc',
          statement: 'Qual desses compostos NÃO forma ligação de hidrogênio intermolecular?',
          correct: 'CH4',
          wrong: ['NH3', 'H2O', 'HF'],
          explanation: 'A ponte de hidrogênio exige H ligado a F, O ou N; no CH4 o hidrogênio está ligado ao carbono.',
        },
        {
          type: 'numeric',
          statement: 'Quantas pontes de hidrogênio, no máximo, cada molécula de água pode formar no retículo do gelo?',
          value: 4,
          explanation: 'Cada oxigênio tem dois hidrogênios doadores e dois pares de elétrons aceptores, totalizando quatro pontes.',
        },
      ],
    },
    {
      id: 'qui-ligacoes-geometria-momento-dipolo',
      name: 'Momento de dipolo',
      description: 'Usar o momento de dipolo para comparar a polaridade e a intensidade das interações.',
      order: 207,
      prerequisites: ['qui-ligacoes-geometria-pontes-hidrogenio'],
      concepts: [
        ['Momento de dipolo (μ)', 'grandeza vetorial que mede a separação de carga, expressa em debye', 'grandeza escalar que mede a massa da molécula'],
        ['Soma vetorial de dipolos', 'dipolos se somam como vetores, podendo se cancelar em geometrias simétricas', 'dipolos sempre se somam em módulo, sem direção'],
        ['Aplicação do momento de dipolo', 'distingue molécula polar de apolar e compara a intensidade de atração', 'determina diretamente o número de ligações covalentes'],
      ],
      apps: [
        {
          type: 'mc',
          statement: 'Qual dessas moléculas tem momento de dipolo resultante nulo?',
          correct: 'CO2',
          wrong: ['H2O', 'NH3', 'HCl'],
          explanation: 'O CO2 é linear e os dipolos C=O se cancelam; a água é angular, a amônia é piramidal e o HCl é linear e heteronuclear, todos polares.',
        },
        {
          type: 'tf',
          statement: 'O momento de dipolo é uma grandeza vetorial medida em debye.',
          answer: true,
          explanation: 'Além do módulo, importa a direção do vetor; a unidade usual é o debye. A soma vetorial decide a polaridade da molécula.',
        },
      ],
    },
    {
      id: 'qui-ligacoes-geometria-orbitais-moleculares',
      name: 'Orbitais moleculares',
      description: 'Diferenciar orbitais ligantes e antiligantes e estimar a ordem de ligação.',
      order: 208,
      prerequisites: ['qui-ligacoes-geometria-momento-dipolo'],
      concepts: [
        ['Orbital ligante', 'combinação de orbitais atômicos que aumenta a densidade eletrônica entre os núcleos', 'orbital que diminui a densidade entre os núcleos e enfraquece a ligação'],
        ['Orbital molecular antiligante', 'combinação com nodo entre os núcleos que desestabiliza a ligação', 'orbital que sempre estabiliza a molécula'],
        ['Ordem de ligação', 'metade da diferença entre elétrons ligantes e antiligantes', 'soma de todos os elétrons da molécula'],
      ],
      apps: ({ randint, decimal }) => {
        const ligantes = randint(4, 10);
        const antiligantes = randint(0, ligantes);
        const ordem = (ligantes - antiligantes) / 2;
        return [
          {
            type: 'numeric',
            statement: `Uma molécula diatômica tem ${ligantes} elétrons em orbitais ligantes e ${antiligantes} em orbitais antiligantes. Qual é a ordem de ligação?`,
            value: ordem,
            explanation: `OL = (${ligantes} - ${antiligantes}) / 2 = ${decimal(ordem)}.`,
          },
          {
            type: 'mc',
            statement: 'Se a ordem de ligação de uma espécie diatômica resulta igual a zero, o que se espera?',
            correct: 'A espécie é instável e a ligação não se forma',
            wrong: ['A ligação é tripla', 'A molécula é muito estável', 'Há quatro elétrons ligantes'],
            explanation: 'Ordem zero significa que os elétrons antiligantes anulam o efeito dos ligantes: não há ganho de energia na formação da ligação.',
          },
        ];
      },
    },
    {
      id: 'qui-ligacoes-geometria-propriedades-materiais',
      name: 'Ligação e propriedades dos materiais',
      description: 'Relacionar tipo de ligação com ponto de fusão, solubilidade e condutividade.',
      order: 209,
      prerequisites: ['qui-ligacoes-geometria-orbitais-moleculares'],
      concepts: [
        ['Ponto de fusão e tipo de ligação', 'sólidos iônicos e metálicos têm pontos de fusão altos por causa dos retículos extensos', 'sólidos iônicos fundem facilmente porque têm forças fracas'],
        ['Solubilidade de compostos iônicos', 'em geral dissolvem-se em solventes polares, como a água, que separa os íons', 'dissolvem-se melhor em solventes apolares, como a gasolina'],
        ['Condutividade elétrica', 'iônicos conduzem fundidos ou dissolvidos; metais conduzem no estado sólido', 'compostos iônicos sólidos conduzem corrente melhor que os metais'],
      ],
      apps: [
        {
          type: 'mc',
          statement: 'Por que o NaCl sólido não conduz corrente, mas sua solução aquosa conduz?',
          correct: 'No sólido os íons estão fixos no retículo; em solução ficam livres para se mover',
          wrong: ['O NaCl sólido é covalente e a solução é metálica', 'A água fornece elétrons livres para a condução', 'O calor da solução transforma o sal em metal'],
          explanation: 'A condução iônica exige íons móveis; a água separa os íons do retículo, permitindo o transporte de carga.',
        },
        {
          type: 'tf',
          statement: 'Metais conduzem corrente elétrica tanto no estado sólido quanto fundidos.',
          answer: true,
          explanation: 'A nuvem de elétrons deslocalizados existe nas duas situações, o que garante a condutividade.',
        },
      ],
    },
    {
      id: 'qui-ligacoes-geometria-geometrias-derivadas',
      name: 'Geometrias derivadas do VSEPR',
      description: 'Reconhecer geometrias piramidal, angular, bipirâmide trigonal e octaédrica com seus ângulos.',
      order: 210,
      prerequisites: ['qui-ligacoes-geometria-propriedades-materiais'],
      concepts: [
        ['Geometria piramidal', 'três ligantes e um par livre no central, ângulo menor que 109,5°, como na NH3', 'quatro ligantes e nenhum par livre, com geometria tetraédrica'],
        ['Geometria angular', 'dois ligantes e dois pares livres, como na H2O, com ângulo próximo de 104,5°', 'dois ligantes e nenhum par livre, com geometria linear'],
        ['Bipirâmide trigonal', 'cinco domínios, como no PCl5, com ângulos de 90° e 120°', 'seis domínios em octaedro, com ângulos de 90°'],
        ['Octaédrica', 'seis domínios, como no SF6, com ângulos de 90°', 'cinco domínios com ângulos de 120°'],
      ],
      apps: [
        {
          type: 'mc',
          statement: 'Qual é a geometria molecular da amônia (NH3)?',
          correct: 'Piramidal',
          wrong: ['Trigonal plana', 'Tetraédrica', 'Angular'],
          explanation: 'O nitrogênio tem três pares ligantes e um par livre; a geometria dos átomos é piramidal, com ângulo um pouco menor que 109,5°.',
        },
        {
          type: 'mc',
          statement: 'Qual é o ângulo aproximado entre as ligações O-H na molécula de água?',
          correct: '104,5°',
          wrong: ['109,5°', '120°', '180°'],
          explanation: 'Os dois pares livres do oxigênio comprimem o ângulo tetraédrico ideal (109,5°) para cerca de 104,5°.',
        },
      ],
    },
  ],
};
