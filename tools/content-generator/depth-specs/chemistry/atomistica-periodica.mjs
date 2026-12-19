// Spec do tema Atomística e propriedades periódicas.
export default {
  discipline: 'chemistry',
  subject: 'atomistica-periodica',
  orderIndex: 12,
  title: 'Atomística e propriedades periódicas',
  description: 'Do modelo atômico à tabela periódica: partículas subatômicas, distribuição eletrônica, números quânticos e tendências periódicas como raio, ionização, afinidade eletrônica e eletronegatividade.',
  context: 'Este tema conecta a estrutura do átomo à organização da tabela periódica e às tendências de propriedades.',
  resources: [
    { title: 'Wikipédia — Átomo', url: 'https://pt.wikipedia.org/wiki/%C3%81tomo', kind: 'article' },
    { title: 'Wikipédia — Tabela periódica', url: 'https://pt.wikipedia.org/wiki/Tabela_peri%C3%B3dica', kind: 'article' },
  ],
  skills: [
    {
      id: 'qui-atomistica-periodica-modelos-atomicos',
      name: 'Modelos atômicos',
      description: 'Reconhecer a evolução histórica dos modelos de Dalton, Thomson, Rutherford e Bohr e o que cada um explica.',
      order: 101,
      prerequisites: [],
      concepts: [
        ['Modelo de Dalton', 'o átomo é uma esfera maciça, indivisível e indestrutível, e cada elemento tem átomos iguais entre si', 'o átomo é divisível e formado por partículas menores com cargas elétricas'],
        ['Modelo de Thomson', 'o átomo é uma esfera de carga positiva com elétrons incrustados, comparada a um pudim com passas', 'o átomo tem um núcleo pequeno e denso com elétrons girando em órbitas'],
        ['Modelo de Rutherford', 'o átomo tem núcleo pequeno, denso e positivo, com elétrons na eletrosfera ao redor', 'o átomo é indivisível e não possui partículas subatômicas'],
        ['Modelo de Bohr', 'os elétrons ocupam níveis de energia quantizados e emitem energia ao saltar para um nível menor', 'os elétrons podem ocupar qualquer órbita contínua ao redor do núcleo, sem restrição de energia'],
      ],
      apps: [
        {
          type: 'mc',
          statement: 'No experimento de Rutherford, partículas alfa atravessavam uma fina folha de ouro e a maioria passava sem desvio. Qual conclusão foi tirada?',
          correct: 'O átomo é formado por um núcleo pequeno, denso e positivo, cercado de espaço vazio',
          wrong: ['O átomo é uma esfera maciça e indivisível', 'O átomo é uma esfera positiva com elétrons incrustados', 'Os elétrons ocupam níveis quantizados de energia'],
          explanation: 'A maioria das partículas atravessava o vazio da eletrosfera; as poucas desviadas indicavam um núcleo pequeno, denso e positivo. A esfera maciça é o modelo de Dalton e a esfera com elétrons incrustados é o de Thomson.',
        },
        {
          type: 'tf',
          statement: 'No modelo de Bohr, um elétron emite fóton ao saltar de um nível de maior para outro de menor energia.',
          answer: true,
          explanation: 'A diferença de energia entre os níveis é emitida como radiação eletromagnética; para ir a um nível mais alto, o elétron absorve energia.',
        },
      ],
    },
    {
      id: 'qui-atomistica-periodica-particulas-subatomicas',
      name: 'Partículas subatômicas',
      description: 'Identificar prótons, nêutrons e elétrons, suas cargas, massas e localização no átomo.',
      order: 102,
      prerequisites: ['qui-atomistica-periodica-modelos-atomicos'],
      concepts: [
        ['Próton', 'partícula do núcleo com carga positiva e massa aproximadamente 1 u', 'partícula do núcleo sem carga e com massa desprezível'],
        ['Nêutron', 'partícula do núcleo sem carga elétrica e massa aproximadamente 1 u', 'partícula negativa que orbita ao redor do núcleo'],
        ['Elétron', 'partícula de carga negativa e massa muito menor que a do próton, encontrada na eletrosfera', 'partícula positiva que fica no interior do núcleo'],
      ],
      apps: ({ randint }) => {
        const z = randint(3, 20);
        const a = z + randint(1, 20);
        return [
          {
            type: 'numeric',
            statement: `Um átomo tem número atômico Z = ${z} e número de massa A = ${a}. Quantos nêutrons há em seu núcleo?`,
            value: a - z,
            explanation: `n = A - Z = ${a} - ${z} = ${a - z} nêutrons.`,
          },
          {
            type: 'numeric',
            statement: `Um átomo neutro tem número atômico ${z}. Quantos elétrons ele possui?`,
            value: z,
            explanation: `Em um átomo neutro, o número de elétrons é igual ao de prótons: ${z} elétrons.`,
          },
        ];
      },
    },
    {
      id: 'qui-atomistica-periodica-numero-atomico-massa',
      name: 'Número atômico, massa e íons',
      description: 'Relacionar número atômico, número de massa, nêutrons, isótopos e carga de íons.',
      order: 103,
      prerequisites: ['qui-atomistica-periodica-particulas-subatomicas'],
      concepts: [
        ['Número atômico (Z)', 'número de prótons no núcleo, que identifica o elemento químico', 'soma de prótons e nêutrons do núcleo'],
        ['Número de massa (A)', 'soma das partículas do núcleo: prótons mais nêutrons', 'número de elétrons na eletrosfera'],
        ['Isótopos', 'átomos do mesmo elemento com o mesmo número de prótons e diferentes números de nêutrons', 'átomos de elementos diferentes com o mesmo número de massa'],
        ['Íon', 'espécie com carga elétrica por ganho ou perda de elétrons', 'átomo neutro com prótons e elétrons em igual número'],
      ],
      apps: ({ randint, pick }) => {
        const z = randint(3, 20);
        const carga = pick([1, 2, 3]);
        return [
          {
            type: 'numeric',
            statement: `Um cátion X${carga}+ tem número atômico ${z}. Quantos elétrons ele possui?`,
            value: z - carga,
            explanation: `O cátion perdeu ${carga} elétron(s): ${z} - ${carga} = ${z - carga} elétrons.`,
          },
          {
            type: 'mc',
            statement: `Dois átomos têm o mesmo número atômico ${z} e números de massa diferentes. Eles são...`,
            correct: 'isótopos do mesmo elemento',
            wrong: ['isóbaros, pois têm a mesma massa', 'átomos de elementos diferentes', 'íons com cargas opostas'],
            explanation: 'Mesmo número atômico significa mesmo número de prótons: são isótopos do mesmo elemento, diferindo no número de nêutrons.',
          },
        ];
      },
    },
    {
      id: 'qui-atomistica-periodica-distribuicao-eletronica',
      name: 'Distribuição eletrônica',
      description: 'Distribuir elétrons em subníveis pelo diagrama de Pauling usando Aufbau, Pauli e Hund.',
      order: 104,
      prerequisites: ['qui-atomistica-periodica-numero-atomico-massa'],
      concepts: [
        ['Diagrama de Pauling', 'ordem crescente de energia dos subníveis usada para distribuir os elétrons', 'ordem alfabética dos subníveis, começando em s e terminando em f'],
        ['Princípio de Aufbau', 'o elétron ocupa primeiro os subníveis de menor energia disponíveis', 'os elétrons ocupam primeiro os subníveis de maior energia'],
        ['Princípio de Pauli', 'cada orbital comporta no máximo dois elétrons, com spins opostos', 'cada orbital comporta até oito elétrons'],
        ['Regra de Hund', 'em orbitais de mesma energia, os elétrons se distribuem isolados antes de emparelhar', 'os elétrons sempre formam pares antes de ocupar novos orbitais de mesma energia'],
      ],
      apps: ({ randint }) => {
        const z = randint(11, 18);
        return [
          {
            type: 'numeric',
            statement: `Um átomo neutro tem número atômico ${z}. Quantos elétrons há em sua camada de valência (n = 3)?`,
            value: z - 10,
            explanation: `O gás nobre anterior é o neônio, com 10 elétrons. Logo, ${z} - 10 = ${z - 10} elétrons na camada n = 3.`,
          },
          {
            type: 'tf',
            statement: 'Segundo a regra de Hund, os elétrons ocupam orbitais de mesma energia em pares antes de se isolarem.',
            answer: false,
            explanation: 'A regra de Hund diz o contrário: em orbitais degenerados, os elétrons se distribuem isolados antes de se emparelharem.',
          },
        ];
      },
    },
    {
      id: 'qui-atomistica-periodica-tabela-periodica',
      name: 'Organização da tabela periódica',
      description: 'Interpretar períodos, grupos, metais, não metais e gases nobres na tabela.',
      order: 105,
      prerequisites: ['qui-atomistica-periodica-distribuicao-eletronica'],
      concepts: [
        ['Períodos', 'linhas horizontais da tabela, que indicam o número de camadas eletrônicas', 'colunas verticais que agrupam elementos de propriedades semelhantes'],
        ['Grupos ou famílias', 'colunas verticais que reúnem elementos com configurações de valência semelhantes', 'linhas horizontais que indicam a massa dos elementos'],
        ['Metais', 'elementos que perdem elétrons com facilidade e conduzem corrente elétrica no estado sólido', 'elementos que ganham elétrons com facilidade e são isolantes elétricos'],
        ['Gases nobres', 'elementos do grupo 18 com camada de valência completa e baixa reatividade', 'elementos do grupo 1 com um único elétron de valência'],
      ],
      apps: ({ randint }) => {
        const periodo = randint(2, 4);
        return [
          {
            type: 'mc',
            statement: 'Um elemento está no 3º período e no grupo 17 da tabela periódica. Qual é a configuração de valência dele?',
            correct: '3s2 3p5',
            wrong: ['2s2 2p5', '4s2 4p5', '3s2 3p6'],
            explanation: 'O período indica a camada mais externa (n = 3) e o grupo 17 indica 7 elétrons de valência: 3s2 3p5. O 3s2 3p6 seria um gás nobre do grupo 18.',
          },
          {
            type: 'numeric',
            statement: `Um elemento neutro tem configuração de valência ${periodo}s2. Em que período da tabela periódica ele está?`,
            value: periodo,
            explanation: `A camada mais externa é n = ${periodo}, portanto o elemento está no ${periodo}º período.`,
          },
        ];
      },
    },
    {
      id: 'qui-atomistica-periodica-raio-atomico',
      name: 'Raio atômico e raio iônico',
      description: 'Comparar raios de átomos e íons e reconhecer as tendências no grupo e no período.',
      order: 106,
      prerequisites: ['qui-atomistica-periodica-tabela-periodica'],
      concepts: [
        ['Raio atômico', 'distância média entre o núcleo e a camada de valência de um átomo', 'massa total do átomo dividida pelo número de camadas'],
        ['Raio de cátion', 'menor que o raio do átomo de origem, pois a perda de elétrons reduz a repulsão eletrônica', 'maior que o raio do átomo neutro, pois o íon ganhou massa'],
        ['Raio de ânion', 'maior que o raio do átomo de origem, pois o ganho de elétrons aumenta a repulsão eletrônica', 'menor que o raio do átomo neutro, pois o íon ficou negativo'],
        ['Tendência do raio', 'aumenta de cima para baixo no grupo e diminui da esquerda para a direita no período', 'aumenta da esquerda para a direita no período e diminui de cima para baixo no grupo'],
      ],
      apps: [
        {
          type: 'mc',
          statement: 'Qual dos átomos tem o maior raio atômico: Na, Mg, Cl ou Al?',
          correct: 'Na',
          wrong: ['Mg', 'Cl', 'Al'],
          explanation: 'Os quatro estão no 3º período; o raio diminui da esquerda para a direita porque a carga nuclear efetiva cresce. O Na é o mais à esquerda, logo o maior.',
        },
        {
          type: 'tf',
          statement: 'O raio do cátion Na+ é menor que o raio do átomo neutro de Na.',
          answer: true,
          explanation: 'Ao perder o elétron 3s, o Na+ fica com uma camada a menos e maior atração nuclear sobre os elétrons restantes, reduzindo o raio.',
        },
      ],
    },
    {
      id: 'qui-atomistica-periodica-energia-ionizacao',
      name: 'Energia de ionização',
      description: 'Definir energia de ionização e comparar primeiras e segundas ionizações e suas tendências.',
      order: 201,
      prerequisites: ['qui-atomistica-periodica-raio-atomico'],
      concepts: [
        ['Energia de ionização', 'energia mínima para retirar um elétron de um átomo isolado no estado gasoso', 'energia liberada quando um átomo gasoso ganha um elétron'],
        ['Primeira e segunda ionização', 'a segunda ionização é maior que a primeira, pois é mais difícil retirar elétron de um cátion', 'a segunda ionização é menor que a primeira, pois o átomo já está carregado'],
        ['Tendência da ionização', 'cresce da esquerda para a direita no período e diminui de cima para baixo no grupo', 'cresce de cima para baixo no grupo, acompanhando o raio atômico'],
      ],
      apps: [
        {
          type: 'tf',
          statement: 'A segunda energia de ionização do magnésio é maior que a primeira.',
          answer: true,
          explanation: 'Mg+ já é um cátion; retirar um elétron de uma espécie positiva exige mais energia do que retirar do átomo neutro.',
        },
        {
          type: 'mc',
          statement: 'Qual dessas espécies exige mais energia para perder um elétron?',
          correct: 'Ne',
          wrong: ['Na', 'Mg', 'Ar'],
          explanation: 'O Ne é gás nobre do 2º período, com raio menor que o do Ar e camada completa; sua primeira energia de ionização é a maior entre as opções.',
        },
      ],
    },
    {
      id: 'qui-atomistica-periodica-afinidade-eletronegatividade',
      name: 'Afinidade eletrônica e eletronegatividade',
      description: 'Distinguir afinidade eletrônica de eletronegatividade e reconhecer suas tendências.',
      order: 202,
      prerequisites: ['qui-atomistica-periodica-energia-ionizacao'],
      concepts: [
        ['Afinidade eletrônica', 'energia liberada quando um átomo gasoso neutro ganha um elétron', 'energia necessária para retirar um elétron de um átomo neutro'],
        ['Eletronegatividade', 'capacidade de um átomo atrair elétrons em uma ligação química', 'facilidade de um átomo perder elétrons em uma ligação'],
        ['Tendência da eletronegatividade', 'cresce para a direita e para cima na tabela, com o flúor entre os maiores valores', 'cresce para a esquerda e para baixo, com os metais alcalinos no topo'],
        ['Escala de Pauling', 'escala relativa de eletronegatividade em que o flúor vale 4,0', 'escala absoluta em que a eletronegatividade é medida em joules por mol'],
      ],
      apps: [
        {
          type: 'mc',
          statement: 'Segundo a escala de Pauling, qual elemento tem a maior eletronegatividade?',
          correct: 'F',
          wrong: ['O', 'Cl', 'Na'],
          explanation: 'O flúor vale 4,0 na escala de Pauling, o maior valor; a eletronegatividade cresce para a direita e para cima na tabela.',
        },
        {
          type: 'tf',
          statement: 'Afinidade eletrônica é a energia liberada quando um átomo gasoso neutro recebe um elétron.',
          answer: true,
          explanation: 'Ganhar um elétron em geral libera energia; a afinidade eletrônica mede essa energia, enquanto a eletronegatividade descreve a atração de elétrons em uma ligação.',
        },
      ],
    },
    {
      id: 'qui-atomistica-periodica-numeros-quanticos',
      name: 'Números quânticos e orbitais',
      description: 'Relacionar os quatro números quânticos à posição, forma, orientação e spin do elétron.',
      order: 203,
      prerequisites: ['qui-atomistica-periodica-afinidade-eletronegatividade'],
      concepts: [
        ['Número quântico principal (n)', 'indica o nível de energia ou camada do elétron', 'indica o subnível ocupado pelo elétron'],
        ['Número quântico secundário (l)', 'indica o subnível e a forma do orbital (s, p, d, f)', 'indica o spin do elétron'],
        ['Número quântico magnético (m)', 'indica a orientação espacial do orbital', 'indica o nível de energia do elétron'],
        ['Número quântico de spin (s)', 'indica o sentido de rotação do elétron, com valores +1/2 ou -1/2', 'indica a camada eletrônica ocupada'],
      ],
      apps: ({ pick }) => {
        const subs = ['s', 'p', 'd', 'f'];
        const sub = pick(subs);
        const l = subs.indexOf(sub);
        const n = 2 * l + 1;
        return [
          {
            type: 'numeric',
            statement: `Quantos orbitais existem em um subnível do tipo ${sub}?`,
            value: n,
            explanation: `Para o subnível ${sub}, l = ${l}; o número de orbitais é 2l + 1 = 2 × ${l} + 1 = ${n}.`,
          },
          {
            type: 'mc',
            statement: 'Para o nível n = 3, quais valores de número quântico secundário l são possíveis?',
            correct: '0, 1 e 2',
            wrong: ['1, 2 e 3', '0, 1, 2 e 3', '3 apenas'],
            explanation: 'l varia de 0 até n - 1; para n = 3, l pode ser 0 (s), 1 (p) ou 2 (d).',
          },
        ];
      },
    },
    {
      id: 'qui-atomistica-periodica-configuracao-ions',
      name: 'Configuração eletrônica de íons',
      description: 'Escrever a configuração de cátions e ânions e identificar a camada de valência.',
      order: 204,
      prerequisites: ['qui-atomistica-periodica-numeros-quanticos'],
      concepts: [
        ['Configuração de cátions', 'retiram-se elétrons da camada de valência, começando pelo subnível de maior energia', 'retiram-se elétrons do núcleo, reduzindo o número atômico'],
        ['Configuração de ânions', 'adicionam-se elétrons seguindo a ordem de energia dos subníveis', 'adicionam-se prótons, mudando o elemento químico'],
        ['Camada de valência', 'última camada da distribuição eletrônica, responsável pela maioria das propriedades químicas', 'primeira camada após o núcleo, que nunca participa de ligações'],
      ],
      apps: ({ randint, pick }) => {
        const z = randint(5, 10);
        const carga = pick([1, 2, 3]);
        return [
          {
            type: 'numeric',
            statement: `Um ânion X${carga}- tem número atômico ${z}. Quantos elétrons ele possui?`,
            value: z + carga,
            explanation: `O ânion ganhou ${carga} elétron(s): ${z} + ${carga} = ${z + carga} elétrons.`,
          },
          {
            type: 'mc',
            statement: 'Qual é a configuração eletrônica do íon Na+ (Z = 11)?',
            correct: '1s2 2s2 2p6',
            wrong: ['1s2 2s2 2p6 3s1', '1s2 2s2 2p5', '1s2 2s1 2p6'],
            explanation: 'O Na perde o elétron 3s e fica isoeletrônico do neônio: 1s2 2s2 2p6.',
          },
        ];
      },
    },
    {
      id: 'qui-atomistica-periodica-carater-metalico',
      name: 'Caráter metálico e semimetais',
      description: 'Comparar metais, não metais e semimetais e a tendência de perda de elétrons.',
      order: 205,
      prerequisites: ['qui-atomistica-periodica-configuracao-ions'],
      concepts: [
        ['Caráter metálico', 'tendência de um elemento perder elétrons, que cresce para baixo e para a esquerda na tabela', 'tendência de ganhar elétrons, que cresce para a direita no período'],
        ['Semimetais', 'elementos com propriedades intermediárias entre metais e não metais, como silício e germânio', 'elementos que só conduzem corrente quando estão dissolvidos em água'],
        ['Hidrogênio na tabela', 'elemento atípico que pode formar H+ como os metais alcalinos ou H- como os halogênios', 'metal alcalino típico que sempre forma o cátion H+'],
      ],
      apps: [
        {
          type: 'mc',
          statement: 'Entre K, Na, Mg e Ca, qual elemento apresenta o maior caráter metálico?',
          correct: 'K',
          wrong: ['Na', 'Mg', 'Ca'],
          explanation: 'O caráter metálico cresce para baixo e para a esquerda. O K está no 4º período e no grupo 1, abaixo do Na e à esquerda do Ca.',
        },
        {
          type: 'tf',
          statement: 'O hidrogênio forma apenas o cátion H+, como os metais alcalinos.',
          answer: false,
          explanation: 'O hidrogênio é atípico: forma H+ com não metais e H- com metais, como no hidreto de sódio (NaH).',
        },
      ],
    },
    {
      id: 'qui-atomistica-periodica-massa-atomica-media',
      name: 'Massa atômica média',
      description: 'Calcular a massa atômica média a partir das massas e abundâncias dos isótopos.',
      order: 206,
      prerequisites: ['qui-atomistica-periodica-carater-metalico'],
      concepts: [
        ['Massa atômica média', 'média ponderada das massas dos isótopos pelas suas abundâncias', 'média aritmética simples das massas isotópicas'],
        ['Abundância isotópica', 'fração percentual com que cada isótopo ocorre na natureza', 'massa do isótopo mais pesado dividida pela do mais leve'],
        ['Unidade de massa atômica (u)', 'um doze avos da massa do átomo de carbono-12', 'massa exata do átomo de hidrogênio'],
      ],
      apps: ({ randint, decimal }) => {
        const a1 = randint(1, 9) * 10;
        const m1 = randint(20, 60);
        const m2 = m1 + randint(1, 3);
        const media = (m1 * a1 + m2 * (100 - a1)) / 100;
        return [
          {
            type: 'numeric',
            statement: `Um elemento fictício tem dois isótopos: massa ${m1} u com abundância ${a1}% e massa ${m2} u com abundância ${100 - a1}%. Determine a massa atômica média em u (responda apenas com o número).`,
            value: media,
            explanation: `M = (${m1} × ${a1} + ${m2} × ${100 - a1}) / 100 = ${decimal(media)} u.`,
          },
          {
            type: 'mc',
            statement: 'A massa atômica média do cloro é 35,5 u. O que isso significa?',
            correct: 'É a média ponderada das massas do Cl-35 e do Cl-37 pelas abundâncias isotópicas',
            wrong: ['Todos os átomos de cloro têm massa exatamente 35,5 u', 'É a soma das massas dos dois isótopos', 'O isótopo Cl-37 é mais abundante que o Cl-35'],
            explanation: 'A média é ponderada pela abundância; o Cl-35 (~75%) é mais abundante que o Cl-37 (~25%), resultando em 35,5 u.',
          },
        ];
      },
    },
    {
      id: 'qui-atomistica-periodica-espectros',
      name: 'Espectros de emissão e absorção',
      description: 'Relacionar as linhas espectrais às transições de energia entre níveis atômicos.',
      order: 207,
      prerequisites: ['qui-atomistica-periodica-massa-atomica-media'],
      concepts: [
        ['Espectro de emissão', 'conjunto de radiações emitidas quando elétrons excitados retornam a níveis de menor energia', 'conjunto de radiações absorvidas quando o átomo é aquecido'],
        ['Espectro de absorção', 'linhas escuras correspondentes às radiações que o átomo absorve ao ser atravessado por luz', 'linhas coloridas emitidas por um gás aquecido sob baixa pressão'],
        ['Relação com o modelo de Bohr', 'cada linha espectral corresponde à diferença de energia entre dois níveis', 'cada linha espectral corresponde ao número de prótons do átomo'],
      ],
      apps: ({ pick }) => {
        const k = pick([3, 5, 6, 10]);
        const lambda = 3000 / k;
        return [
          {
            type: 'numeric',
            statement: `Uma radiação eletromagnética tem frequência ${k} × 10^14 Hz. Determine seu comprimento de onda em nanômetros (use c = 3 × 10^8 m/s; responda apenas com o número).`,
            value: lambda,
            explanation: `λ = c / f = (3 × 10^8) / (${k} × 10^14) = ${lambda} × 10^-9 m = ${lambda} nm.`,
          },
          {
            type: 'mc',
            statement: 'Cada linha colorida do espectro de emissão do hidrogênio corresponde a...',
            correct: 'uma transição entre dois níveis de energia do átomo',
            wrong: ['um número diferente de prótons do núcleo', 'uma impureza presente no gás', 'uma medida da massa do elétron'],
            explanation: 'Segundo o modelo de Bohr, a energia do fóton emitido é a diferença entre os níveis envolvidos na transição.',
          },
        ];
      },
    },
    {
      id: 'qui-atomistica-periodica-carga-nuclear-efetiva',
      name: 'Carga nuclear efetiva',
      description: 'Estimar a carga nuclear efetiva a partir do número atômico e da blindagem.',
      order: 208,
      prerequisites: ['qui-atomistica-periodica-espectros'],
      concepts: [
        ['Carga nuclear efetiva (Zef)', 'carga positiva líquida sentida por um elétron, igual a Z menos a blindagem', 'número total de prótons do núcleo, sem descontar a blindagem'],
        ['Blindagem eletrônica', 'repulsão dos elétrons internos que reduz a atração do núcleo sobre o elétron externo', 'atração extra do núcleo que aumenta a carga sentida pelo elétron externo'],
        ['Regra de Slater', 'método aproximado para estimar a blindagem a partir da configuração eletrônica', 'lei exata que determina a energia de ionização de qualquer elemento'],
      ],
      apps: ({ randint }) => {
        const z = randint(11, 20);
        const s = z - randint(1, 3);
        return [
          {
            type: 'numeric',
            statement: `Um elétron de valência de um átomo com Z = ${z} sofre blindagem S = ${s}. Determine a carga nuclear efetiva Zef (responda apenas com o número).`,
            value: z - s,
            explanation: `Zef = Z - S = ${z} - ${s} = ${z - s}.`,
          },
          {
            type: 'mc',
            statement: 'Por que o raio atômico diminui ao longo de um período, apesar do aumento do número de elétrons?',
            correct: 'A carga nuclear efetiva cresce e atrai a eletrosfera para mais perto do núcleo',
            wrong: ['A blindagem cresce mais rápido que a carga nuclear', 'A massa atômica diminui ao longo do período', 'Os elétrons passam a se repelir menos entre si'],
            explanation: 'No período, os elétrons entram na mesma camada: a blindagem aumenta pouco, mas Z cresce, elevando Zef e contraindo o raio.',
          },
        ];
      },
    },
    {
      id: 'qui-atomistica-periodica-excecoes-configuracao',
      name: 'Exceções da configuração eletrônica',
      description: 'Explicar as configurações especiais do cromo e do cobre pela estabilidade de subníveis d.',
      order: 209,
      prerequisites: ['qui-atomistica-periodica-carga-nuclear-efetiva'],
      concepts: [
        ['Configuração do cromo (Cr)', 'exceção com [Ar] 4s1 3d5, pois o subnível d semipreenchido é mais estável', 'o cromo tem [Ar] 4s2 3d4, pois o 4s deve ser sempre preenchido antes do 3d'],
        ['Configuração do cobre (Cu)', 'exceção com [Ar] 4s1 3d10, pois o subnível d completo é mais estável', 'o cobre tem [Ar] 4s2 3d9, pois os metais de transição nunca mudam de configuração'],
        ['Motivo das exceções', 'configurações com subníveis d semipreenchidos ou completos têm energia menor que a prevista pelo diagrama de Pauling', 'as exceções ocorrem porque o diagrama de Pauling está completamente errado'],
      ],
      apps: [
        {
          type: 'mc',
          statement: 'Quantos elétrons desemparelhados há no átomo de cromo (Z = 24) no estado fundamental?',
          correct: '6',
          wrong: ['4', '5', '1'],
          explanation: 'O Cr é [Ar] 4s1 3d5: um elétron em 4s e cinco em 3d, todos desemparelhados, total 6.',
        },
        {
          type: 'tf',
          statement: 'A configuração [Ar] 4s1 3d10 do cobre é explicada pela maior estabilidade do subnível d completo.',
          answer: true,
          explanation: 'O d completo (10 elétrons) e o 4s semipreenchido resultam em energia menor que [Ar] 4s2 3d9.',
        },
      ],
    },
  ],
};
