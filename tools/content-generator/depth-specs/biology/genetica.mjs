// Genética (orderIndex 2).
const S = (id, name, description, order, prerequisites, concepts, extra = {}) => ({
  id, name, description, order, prerequisites, concepts, ...extra,
});

const P = 'bio-genetica';

const spec = {
  discipline: 'biology',
  subject: 'genetica',
  orderIndex: 2,
  title: 'Genética — hereditariedade, DNA e biotecnologia',
  description: 'Trilha completa de genética: leis de Mendel, padrões de herança, código genético, mutações, biotecnologia e genética de populações.',
  context: 'Este tema estuda como as características são transmitidas e como o DNA expressa e varia a informação genética.',
  resources: [
    { title: 'Wikipédia — Genética', url: 'https://pt.wikipedia.org/wiki/Gen%C3%A9tica', kind: 'article' },
    { title: 'Wikipédia — Leis de Mendel', url: 'https://pt.wikipedia.org/wiki/Leis_de_Mendel', kind: 'article' },
  ],
  skills: [
    S(`${P}-conceitos`, 'Genes, alelos, genótipo e fenótipo',
      'Reconhecer os conceitos básicos da hereditariedade.',
      101, [], [
        ['Gene', 'segmento de DNA que contém a informação para produzir uma proteína ou uma característica', 'estrutura celular responsável pela divisão do citoplasma'],
        ['Alelo', 'cada uma das formas alternativas de um mesmo gene', 'cromossomo duplicado ligado ao fuso mitótico'],
        ['Genótipo', 'conjunto de alelos que um indivíduo possui para uma ou mais características', 'característica observável resultante da interação entre genes e ambiente'],
        ['Fenótipo', 'característica observável resultante da interação entre genótipo e ambiente', 'conjunto de genes presentes nos cromossomos homólogos'],
      ], {
        apps: [
          {
            type: 'mc',
            statement: 'Duas plantas com genótipos diferentes têm flores brancas cultivadas no mesmo ambiente. O que isso ilustra?',
            correct: 'o fenótipo pode ser o mesmo mesmo com genótipos diferentes, pois o ambiente e a dominância influenciam a expressão',
            wrong: [
              'genótipo e fenótipo são sinônimos e sempre coincidem',
              'o fenótipo independe do genótipo e do ambiente',
              'plantas com genótipos diferentes nunca podem ter o mesmo fenótipo',
            ],
            explanation: 'O fenótipo resulta do genótipo em interação com o ambiente. Alelos diferentes podem produzir a mesma característica, por exemplo em heterozigotos com dominância completa.',
          },
          {
            type: 'tf',
            statement: 'Os alelos de um mesmo gene ocupam a mesma posição em cromossomos homólogos.',
            answer: true,
            explanation: 'Cromossomos homólogos carregam genes na mesma ordem; cada alelo ocupa um locus específico. Um indivíduo pode ser homozigoto ou heterozigoto para os alelos desse locus.',
          },
        ],
      }),
    S(`${P}-leis-mendel`, 'Leis de Mendel',
      'Aplicar a primeira e a segunda leis de Mendel e o teste de cruzamento.',
      111, [`${P}-conceitos`], [
        ['Primeira Lei de Mendel', 'cada característica é determinada por um par de fatores que se separam na formação dos gametas', 'os fatores que determinam uma característica se fundem permanentemente no descendente'],
        ['Segunda Lei de Mendel', 'alelos de genes diferentes segregam-se independentemente na formação dos gametas', 'todas as características são transmitidas sempre juntas como um único bloco'],
        ['Homozigoto', 'indivíduo que possui alelos iguais para um determinado gene', 'indivíduo que possui alelos diferentes para um determinado gene'],
        ['Heterozigoto', 'indivíduo que possui alelos diferentes para um determinado gene', 'indivíduo que possui alelos iguais para um determinado gene'],
        ['Teste de cruzamento', 'cruzamento com um indivíduo homozigoto recessivo para descobrir o genótipo do parceiro', 'cruzamento entre dois heterozigotos para contar o número de descendentes'],
      ], {
        apps: [
          {
            type: 'numeric',
            statement: 'No cruzamento entre dois indivíduos heterozigotos Aa × Aa, qual é a porcentagem esperada de descendentes com fenótipo recessivo?',
            value: 25,
            explanation: 'O quadro de Punnett de Aa × Aa gera AA, Aa, Aa e aa: 3/4 com fenótipo dominante e 1/4 (25%) com fenótipo recessivo.',
          },
          {
            type: 'mc',
            statement: 'Qual é a proporção fenotípica esperada do cruzamento Aa × Aa, com dominância completa?',
            correct: '3 dominantes para 1 recessivo',
            wrong: [
              '1 dominante para 1 recessivo',
              '1 dominante para 2 intermediários para 1 recessivo',
              '9 dominantes para 3 intermediários para 3 recessivos para 1',
            ],
            explanation: 'Aa × Aa produz 1 AA, 2 Aa e 1 aa. Com dominância completa, AA e Aa têm o mesmo fenótipo: 3:1.',
          },
        ],
      }),
    S(`${P}-padroes-heranca`, 'Padrões de herança e grupos sanguíneos',
      'Reconhecer dominância incompleta, codominância e herança ligada ao sexo.',
      201, [`${P}-leis-mendel`], [
        ['Dominância completa', 'o alelo dominante expressa o fenótipo mesmo em heterozigose', 'o fenótipo do heterozigoto é sempre intermediário entre os homozigotos'],
        ['Codominância', 'os dois alelos expressam-se simultaneamente e de forma distinta no heterozigoto', 'apenas o alelo recessivo se expressa no heterozigoto'],
        ['Dominância incompleta', 'o heterozigoto apresenta fenótipo intermediário entre os dois homozigotos', 'os dois alelos se manifestam separadamente no heterozigoto'],
        ['Herança ligada ao sexo', 'genes localizados no cromossomo X têm transmissão diferente entre homens e mulheres', 'genes do cromossomo X são transmitidos apenas de pai para filho homem'],
        ['Sistema ABO', 'herança de três alelos IA, IB e i em que IA e IB são codominantes e ambos dominam i', 'herança de dois alelos em que os quatro tipos de sangue são independentes'],
      ], {
        apps: [
          {
            type: 'mc',
            statement: 'Em um casal em que o pai é do grupo sanguíneo O e a mãe é AB, quais tipos sanguíneos podem ter os filhos?',
            correct: 'apenas A ou B',
            wrong: [
              'apenas O ou AB',
              'apenas AB',
              'A, B, AB ou O',
            ],
            explanation: 'O genótipo do pai é ii e o da mãe é IAIB. Os gametas do pai levam i; os da mãe levam IA ou IB, formando genótipos IAi (A) ou IBi (B).',
          },
          {
            type: 'tf',
            statement: 'Um homem afetado por daltonismo transmite o gene a todas as suas filhas e a nenhum de seus filhos.',
            answer: true,
            explanation: 'O pai fornece o cromossomo X às filhas e o Y aos filhos; o gene recessivo ligado ao X está no cromossomo passado às filhas, que se tornam portadoras se a mãe não o tiver.',
          },
        ],
      }),
    S(`${P}-molecular`, 'DNA, RNA e expressão gênica',
      'Relacionar transcrição, tradução, código genético e mutação.',
      211, [`${P}-padroes-heranca`], [
        ['DNA', 'polímero de nucleotídeos em dupla hélice que armazena a informação genética', 'polímero de aminoácidos que compõe as proteínas'],
        ['RNA', 'molécula de fita simples que participa da transmissão e da tradução da informação genética', 'molécula em dupla hélice que substitui o DNA nos cromossomos'],
        ['Transcrição genética', 'síntese de uma molécula de RNA a partir do molde de DNA', 'síntese de proteína nos ribossomos a partir do RNA mensageiro'],
        ['Tradução genética', 'leitura dos códons do RNA mensageiro pelos ribossomos e RNA transportadores', 'cópia do DNA em RNA mensageiro no núcleo da célula'],
        ['Código genético', 'correspondência entre trincas de bases e aminoácidos, com degeneração e universalidade', 'conjunto de genes que determinam a cor dos olhos e dos cabelos'],
        ['Mutação', 'alteração hereditária na sequência de nucleotídeos do DNA', 'troca de segmentos entre cromossomos homólogos na prófase I'],
      ], {
        apps: [
          {
            type: 'mc',
            statement: 'Qual é a sequência correta de etapas da expressão gênica em uma célula eucariótica?',
            correct: 'transcrição do DNA em RNA mensageiro no núcleo, seguida de tradução nos ribossomos',
            wrong: [
              'tradução do DNA em RNA no citoplasma, seguida de transcrição nos ribossomos',
              'duplicação do DNA nos ribossomos, seguida de transcrição na mitocôndria',
              'transcrição do RNA em DNA no ribossomo, seguida de tradução no núcleo',
            ],
            explanation: 'O DNA é transcrito em RNA mensageiro no núcleo; após o processamento, o RNAm vai ao citoplasma e é traduzido em proteína pelos ribossomos, com os RNAt entregando aminoácidos em correspondência aos códons.',
          },
          {
            type: 'tf',
            statement: 'O código genético é degenerado, ou seja, mais de um códon pode codificar o mesmo aminoácido.',
            answer: true,
            explanation: 'Com exceção da metionina e do triptofano, a maioria dos aminoácidos tem mais de um códon; por isso se diz que o código é degenerado (redundante), mas não ambíguo, pois cada códon define um único aminoácido.',
          },
          {
            type: 'numeric',
            statement: 'Uma proteína tem 40 aminoácidos. Quantos nucleotídeos da região codificadora do RNA mensageiro especificam essa sequência, considerando apenas códons de aminoácidos?',
            value: 120,
            explanation: 'Cada aminoácido é especificado por um códon de três bases; 40 × 3 = 120 nucleotídeos na região codificadora.',
          },
        ],
      }),
    S(`${P}-biotecnologia`, 'Biotecnologia e engenharia genética',
      'Explicar PCR, transgenia, clonagem e terapia gênica.',
      301, [`${P}-molecular`], [
        ['Reação em cadeia da polimerase', 'técnica que amplifica milhões de cópias de um trecho de DNA com primers, nucleotídeos e DNA polimerase', 'técnica que separa fragmentos de DNA por tamanho em um campo elétrico'],
        ['Transgenia', 'introdução de um gene de outra espécie no genoma de um organismo', 'cruzamento entre duas variedades da mesma espécie para obter híbridos'],
        ['Clonagem', 'produção de cópias geneticamente idênticas de um organismo ou de um gene', 'troca de um gene defeituoso por uma versão funcional nas células do paciente'],
        ['Terapia gênica', 'inserção ou correção de genes em células do paciente para tratar uma doença', 'produção de plantas resistentes a pragas pela seleção natural'],
      ], {
        apps: [
          {
            type: 'mc',
            statement: 'O que as técnicas de PCR e eletroforese em gel permitem, respectivamente?',
            correct: 'amplificar um trecho de DNA e separar fragmentos por tamanho',
            wrong: [
              'separar proteínas por carga e amplificar genes sem enzimas',
              'corrigir mutações diretamente no embrião e clonar tecidos adultos',
              'sequenciar RNA diretamente sem transcrição reversa e transformar bactérias',
            ],
            explanation: 'A PCR usa ciclos de desnaturação, pareamento de primers e extensão pela DNA polimerase para amplificar DNA. A eletroforese aplica um campo elétrico e separa os fragmentos conforme o tamanho, pois os menores migram mais rápido.',
          },
          {
            type: 'tf',
            statement: 'Organismos transgênicos recebem genes de outra espécie, o que é diferente do melhoramento genético por cruzamento.',
            answer: true,
            explanation: 'Na transgenia, um gene clonado de outra espécie é inserido no genoma do organismo receptor, técnica que não ocorre no cruzamento convencional entre indivíduos da mesma espécie.',
          },
        ],
      }),
    S(`${P}-populacoes`, 'Genética de populações',
      'Calcular frequências alélicas e aplicar o equilíbrio de Hardy-Weinberg.',
      311, [`${P}-biotecnologia`], [
        ['Frequência alélica', 'proporção de um alelo em relação ao total de alelos do mesmo gene na população', 'número total de indivíduos que apresentam o fenótipo dominante'],
        ['Frequência genotípica', 'proporção de indivíduos de cada genótipo em relação ao total da população', 'proporção de um alelo entre todos os gametas produzidos pela população'],
        ['Equilíbrio de Hardy-Weinberg', 'em populações grandes, sem seleção, migração, mutação ou deriva e com acasalamento aleatório, as frequências alélicas e genotípicas permanecem constantes', 'as frequências genotípicas mudam a cada geração quando a população é grande e o acasalamento é aleatório'],
      ], {
        apps: [
          {
            type: 'numeric',
            statement: 'Em uma população em equilíbrio de Hardy-Weinberg, a frequência do alelo recessivo q é 0,2. Qual é a frequência esperada de heterozigotos Aa?',
            value: 0.32,
            explanation: 'Com p = 1 − q = 0,8, a frequência de heterozigotos é 2pq = 2 × 0,8 × 0,2 = 0,32, ou 32% da população.',
          },
          {
            type: 'mc',
            statement: 'Quais condições são necessárias para que uma população permaneça em equilíbrio de Hardy-Weinberg?',
            correct: 'população grande, acasalamento aleatório e ausência de seleção, mutação, migração e deriva',
            wrong: [
              'população pequena, com seleção natural intensa e acasalamento preferencial',
              'presença de migração constante e de mutações que criam novos alelos',
              'acasalamento entre parentes e deriva genética forte',
            ],
            explanation: 'O teorema de Hardy-Weinberg vale para populações grandes, panmíticas, sem seleção, mutação, migração ou deriva. Se alguma dessas forças atua, as frequências mudam e a população evolui.',
          },
        ],
      }),
  ],
};

export default spec;
