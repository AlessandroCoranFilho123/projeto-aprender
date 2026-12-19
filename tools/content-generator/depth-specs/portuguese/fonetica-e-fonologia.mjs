const spec = {
  discipline: 'portuguese',
  subject: 'fonetica-e-fonologia',
  orderIndex: 9,
  title: 'Fonética e fonologia',
  description: 'Trilha completa de fonética e fonologia do português, do básico ao intermediário.',
  context: 'Este tema estuda os sons da fala e o modo como o português os organiza em fonemas, sílabas e padrões de acento.',
  resources: [
    { title: 'Wikipédia — Fonologia', url: 'https://pt.wikipedia.org/wiki/Fonologia', kind: 'article' },
    { title: 'Wikipédia — Fonética', url: 'https://pt.wikipedia.org/wiki/Fon%C3%A9tica', kind: 'article' },
  ],
  skills: [
    {
      id: 'por-fon-fonetica-fonologia',
      name: 'Fonética e fonologia',
      description: 'Distinguir o estudo dos sons concretos da fala do estudo dos fonemas de uma língua.',
      order: 101,
      prerequisites: [],
      concepts: [
        ['Fonética', 'estudo dos sons da fala em sua produção física, articulatória e acústica', 'estudo das funções sintáticas exercidas pelos termos da oração'],
        ['Fonologia', 'estudo da organização dos sons em unidades funcionais de cada língua, os fonemas', 'estudo da origem histórica e do significado das palavras'],
        ['Som da fala', 'unidade concreta produzida pelo aparelho fonador, variável entre falantes e contextos', 'unidade abstrata da escrita que se mantém idêntica em todas as pronúncias'],
      ],
    },
    {
      id: 'por-fon-fonema-alofone',
      name: 'Fonema e alofone',
      description: 'Reconhecer fonemas, alofones e pares mínimos em exemplos do português.',
      order: 102,
      prerequisites: ['por-fon-fonetica-fonologia'],
      concepts: [
        ['Fonema', 'menor unidade sonora capaz de distinguir significados numa língua', 'menor unidade gramatical dotada de significado próprio, como o sufixo -ção'],
        ['Alofone', 'uma das realizações concretas de um mesmo fonema conforme o contexto fonético', 'fonema diferente que só aparece em posição tônica'],
        ['Par mínimo', 'par de palavras que difere em apenas um som e tem significados distintos', 'par de palavras sinônimas que compartilham o mesmo radical'],
      ],
    },
    {
      id: 'por-fon-aparelho-fonador',
      name: 'Aparelho fonador',
      description: 'Identificar os órgãos que produzem e moldam os sons da fala.',
      order: 103,
      prerequisites: ['por-fon-fonema-alofone'],
      concepts: [
        ['Aparelho fonador', 'conjunto de órgãos que produzem a corrente de ar e a moldam em sons da fala', 'conjunto de órgãos responsáveis apenas pela audição dos sons'],
        ['Pregas vocais', 'estruturas da laringe que vibram ou não e diferenciam sons vozeados de surdos', 'músculos da língua que definem o ponto de articulação das vogais'],
        ['Ressonadores', 'cavidades como a oral e a nasal que amplificam e filtram o som produzido', 'órgãos que geram o fluxo de ar inicial vindo dos pulmões'],
      ],
    },
    {
      id: 'por-fon-vogais-consoantes',
      name: 'Vogais, consoantes e semivogais',
      description: 'Classificar os segmentos sonoros do português pelo tipo de passagem do ar.',
      order: 104,
      prerequisites: ['por-fon-aparelho-fonador'],
      concepts: [
        ['Vogal', 'som produzido sem obstrução significativa na passagem do ar e que ocupa o núcleo da sílaba', 'som sempre produzido com bloqueio total da passagem do ar'],
        ['Consoante', 'som em que a passagem do ar sofre obstrução ou estreitamento significativo', 'som que ocupa obrigatoriamente o núcleo da sílaba'],
        ['Semivogal', 'som vocálico átono que se associa a uma vogal formando ditongo', 'consoante oclusiva que inicia a sílaba'],
      ],
    },
    {
      id: 'por-fon-silaba',
      name: 'Sílaba',
      description: 'Reconhecer a estrutura interna da sílaba e seus constituintes obrigatórios.',
      order: 105,
      prerequisites: ['por-fon-vogais-consoantes'],
      concepts: [
        ['Sílaba', 'unidade sonora organizada em torno de um núcleo vocálico', 'unidade mínima de significado formada por radical e desinências'],
        ['Núcleo silábico', 'elemento obrigatório da sílaba, em português normalmente uma vogal', 'consoante final que fecha a sílaba'],
        ['Ataque e coda', 'posições consonantais antes do núcleo e depois dele, respectivamente', 'posições vocálicas que formam o núcleo e o tom da sílaba'],
      ],
    },
    {
      id: 'por-fon-ditongo-hiato',
      name: 'Ditongo, hiato e tritongo',
      description: 'Diferenciar encontros vocálicos pelo modo como se distribuem nas sílabas.',
      order: 106,
      prerequisites: ['por-fon-silaba'],
      concepts: [
        ['Ditongo', 'encontro de uma vogal com uma semivogal na mesma sílaba', 'encontro de duas vogais em sílabas diferentes'],
        ['Hiato', 'encontro de duas vogais que se separam em sílabas distintas', 'encontro de vogal e semivogal dentro da mesma sílaba'],
        ['Tritongo', 'sequência de semivogal, vogal e semivogal na mesma sílaba', 'encontro de três consoantes consecutivas na mesma sílaba'],
      ],
    },
    {
      id: 'por-fon-articulacao-consoantes',
      name: 'Articulação das consoantes',
      description: 'Classificar consoantes quanto ao modo, ao ponto de articulação e à sonoridade.',
      order: 201,
      prerequisites: ['por-fon-ditongo-hiato'],
      concepts: [
        ['Modo de articulação', 'maneira como o ar é obstruído ou liberado na produção da consoante', 'posição dos lábios que determina apenas o timbre da vogal'],
        ['Ponto de articulação', 'lugar do trato vocal onde ocorre o estreitamento ou contato na produção do som', 'tempo de vibração das pregas vocais durante a emissão'],
        ['Sonoridade', 'propriedade relacionada à vibração das pregas vocais na produção do som', 'intensidade emocional que o falante imprime ao enunciado'],
      ],
    },
    {
      id: 'por-fon-nasalidade',
      name: 'Nasalidade',
      description: 'Explicar como as vogais e consoantes nasais são produzidas no português.',
      order: 202,
      prerequisites: ['por-fon-articulacao-consoantes'],
      concepts: [
        ['Vogal nasal', 'vogal produzida com ressonância na cavidade nasal', 'vogal produzida com a cavidade nasal totalmente bloqueada'],
        ['Vogal oral', 'vogal produzida com o véu palatino levantado e o ar saindo pela boca', 'vogal que só ocorre em sílabas terminadas por consoante nasal'],
        ['Nasalização assimilatória', 'processo em que uma vogal se torna nasal por influência de consoante nasal vizinha', 'processo em que uma consoante nasal perde a ressonância e se torna oclusiva'],
      ],
    },
    {
      id: 'por-fon-acento-tonico',
      name: 'Acento tônico',
      description: 'Localizar a sílaba tônica e classificar palavras em oxítonas, paroxítonas e proparoxítonas.',
      order: 203,
      prerequisites: ['por-fon-nasalidade'],
      concepts: [
        ['Acento tônico', 'força maior na pronúncia de uma sílaba dentro da palavra', 'marca gráfica obrigatória em todas as palavras do português'],
        ['Oxítona', 'palavra cuja última sílaba é a tônica', 'palavra cuja primeira sílaba é a tônica'],
        ['Proparoxítona', 'palavra cuja antepenúltima sílaba é a tônica', 'palavra cuja penúltima sílaba é a tônica'],
      ],
    },
    {
      id: 'por-fon-acentuacao-grafica',
      name: 'Acentuação gráfica',
      description: 'Aplicar as regras que decidem quando o acento tônico recebe marca escrita.',
      order: 204,
      prerequisites: ['por-fon-acento-tonico'],
      concepts: [
        ['Acento gráfico', 'sinal escrito que indica tonicidade ou timbre em certas palavras', 'sinal que indica apenas a divisão silábica das palavras'],
        ['Monossílabo tônico', 'palavra de uma sílaba pronunciada com força, como pé e já', 'palavra de uma sílaba sempre átona, como o e de'],
        ['Paroxítona terminada em ditongo', 'palavra com tônica na penúltima sílaba e final em ditongo, caso em que recebe acento gráfico', 'palavra com tônica na última sílaba que nunca recebe acento gráfico'],
      ],
    },
    {
      id: 'por-fon-processos-fonologicos',
      name: 'Processos fonológicos',
      description: 'Reconhecer assimilação, elisão e epêntese em fenômenos de pronúncia.',
      order: 205,
      prerequisites: ['por-fon-acentuacao-grafica'],
      concepts: [
        ['Assimilação', 'processo em que um som adquire traços de um som vizinho', 'processo em que um som é inserido no meio de uma palavra'],
        ['Elisão', 'supressão de um som no encontro de palavras ou segmentos, como em de + água', 'inserção de vogal para desfazer um encontro consonantal difícil'],
        ['Epêntese', 'inserção de um som no interior de uma palavra ou encontro, como em pneu pronunciado p(i)neu', 'apagamento de uma sílaba inteira no fim da palavra'],
      ],
    },
    {
      id: 'por-fon-prosodia-entoacao',
      name: 'Prosódia e entoação',
      description: 'Perceber como a melodia e o ritmo da fala distinguem enunciados.',
      order: 206,
      prerequisites: ['por-fon-processos-fonologicos'],
      concepts: [
        ['Entoação', 'melodia do enunciado obtida pela variação de altura ao longo da fala', 'conjunto de gestos manuais que acompanha a fala'],
        ['Grupo prosódico', 'trecho da fala organizado em torno de um acento e de uma curva melódica', 'lista de palavras ordenadas alfabeticamente no dicionário'],
        ['Frase interrogativa', 'enunciado cuja entoação costuma subir no fim ou no pico para indicar pergunta', 'enunciado que obrigatoriamente termina com ponto final e entoação descendente'],
      ],
    },
    {
      id: 'por-fon-transcricao-fonetica',
      name: 'Transcrição fonética',
      description: 'Ler e usar notações que representam os sons efetivamente pronunciados.',
      order: 207,
      prerequisites: ['por-fon-prosodia-entoacao'],
      concepts: [
        ['Transcrição fonética', 'representação escrita dos sons produzidos, geralmente entre colchetes', 'tradução de um texto de uma língua para outra'],
        ['Alfabeto fonético internacional', 'sistema de símbolos que procura representar os sons de qualquer língua', 'código restrito às letras do alfabeto latino usadas na escrita comum'],
        ['Diacrítico', 'símbolo acrescentado a outro para indicar um detalhe fonético', 'letra do alfabeto que representa sozinha um fonema completo'],
      ],
    },
    {
      id: 'por-fon-letra-som',
      name: 'Relação entre letra e som',
      description: 'Explicar por que a escrita do português não corresponde sempre à pronúncia.',
      order: 208,
      prerequisites: ['por-fon-transcricao-fonetica'],
      concepts: [
        ['Relação letra-som', 'correspondência, nem sempre biunívoca, entre a escrita e os sons do português', 'regra fixa em que cada letra corresponde exatamente a um único som'],
        ['Dígrafo', 'duas letras que representam um único fonema, como ch, lh e nh', 'duas letras que representam sempre dois fonemas separados'],
        ['Letra muda', 'letra que não é pronunciada em determinada palavra, como o h inicial', 'letra que representa sempre uma vogal nasal'],
      ],
    },
  ],
};

const APPS = {
  'por-fon-fonetica-fonologia': [
    {
      type: 'mc',
      statement: 'Ao medir a duração do [a] de "casa" com um aparelho, o pesquisador faz um estudo ____; ao comparar /a/ e /ɐ/ para verificar se opõem palavras, faz um estudo ____.',
      correct: 'fonético; fonológico',
      wrong: ['fonológico; fonético', 'morfológico; sintático', 'sintático; morfológico'],
      explanation: 'A medição acústica do som concreto pertence à fonética; a análise de unidades distintivas e de sua função na língua pertence à fonologia.',
    },
    {
      type: 'tf',
      statement: 'A descrição de como a língua se posiciona ao produzir o [t] de "tia" é um estudo fonético, enquanto a análise de /t/ como fonema do português é um estudo fonológico.',
      answer: true,
      explanation: 'Fonética descreve a produção, a transmissão e a percepção dos sons; fonologia estuda os fonemas e as oposições funcionais que eles formam.',
    },
  ],
  'por-fon-fonema-alofone': [
    {
      type: 'mc',
      statement: 'Nas palavras "pata" e "bata", a troca de [p] por [b] evidencia que:',
      correct: '/p/ e /b/ são fonemas distintos no português, pois a troca muda o significado',
      wrong: ['[p] e [b] são alofones do mesmo fonema', 'a sílaba tônica de "pata" é a última', 'o português não possui consoantes oclusivas'],
      explanation: '"Pata" e "bata" formam um par mínimo: a única diferença sonora é o [p] inicial versus o [b], o que comprova que /p/ e /b/ opõem significados. Alofones são variações do mesmo fonema, o que não é o caso aqui.',
    },
    {
      type: 'tf',
      statement: 'Em dialetos que pronunciam "tia" como [ˈtʃiɐ], o [tʃ] pode ser considerado alofone do fonema /t/, pois a palatalização é condicionada pelo contexto da vogal [i].',
      answer: true,
      explanation: 'O alofone é a realização concreta de um fonema em um contexto; diante de [i], o /t/ pode realizar-se como [tʃ] sem criar oposição com [t].',
    },
  ],
  'por-fon-aparelho-fonador': [
    {
      type: 'mc',
      statement: 'Em "saia" e "zebra", o que essencialmente distingue o [s] inicial do [z]?',
      correct: 'a ausência de vibração das pregas vocais em [s] e a presença dela em [z]',
      wrong: ['o uso exclusivo da cavidade nasal em [z]', 'a interrupção total do ar nos pulmões em [s]', 'a vibração das pregas vocais apenas em [s]'],
      explanation: '[s] e [z] são fricativas alveolares que diferem pela sonoridade: [s] é surda e [z] é sonora.',
    },
    {
      type: 'tf',
      statement: 'No aparelho fonador, as cavidades oral e nasal funcionam como ressonadores, ampliando e filtrando o som produzido na laringe.',
      answer: true,
      explanation: 'A corrente de ar vem dos pulmões, vibra as pregas vocais e é moldada pelos articuladores; as cavidades faringal, oral e nasal ressoam e filtram esse som.',
    },
  ],
  'por-fon-vogais-consoantes': [
    {
      type: 'mc',
      statement: 'Na palavra "quadro", como se classificam os três primeiros segmentos [k], [w] e [a]?',
      correct: 'consoante, semivogal e vogal',
      wrong: ['vogal, consoante e vogal', 'consoante, vogal e semivogal', 'semivogal, consoante e vogal'],
      explanation: '[k] é consoante oclusiva no ataque; [w] é semivogal que forma ditongo com [a]; [a] é a vogal que ocupa o núcleo da sílaba.',
    },
    {
      type: 'tf',
      statement: 'Em "pai", o [a] é o núcleo da sílaba e o [i] final é uma semivogal.',
      answer: true,
      explanation: 'A vogal é o núcleo silábico; a semivogal é um som vocálico átono que se associa à vogal formando ditongo, como o [i] de "pai".',
    },
  ],
  'por-fon-silaba': [
    {
      type: 'mc',
      statement: 'Na palavra "mar", como se analisa a sílaba?',
      correct: 'ataque [m], núcleo [a] e coda [r]',
      wrong: ['ataque [a], núcleo [r] e coda [m]', 'núcleo [m] e coda [ar]', 'ataque [mr] e núcleo [a]'],
      explanation: 'O [m] precede o núcleo (ataque), o [a] é o núcleo obrigatório e o [r] fecha a sílaba (coda).',
    },
    {
      type: 'tf',
      statement: 'Toda sílaba do português tem núcleo, mas há sílabas sem ataque e sem coda.',
      answer: true,
      explanation: 'O núcleo vocálico é obrigatório; ataque e coda são posições consonantais opcionais, como em "é" (sem ataque nem coda) ou "mar" (com ambos).',
    },
  ],
  'por-fon-ditongo-hiato': [
    {
      type: 'mc',
      statement: 'Em qual palavra ocorre hiato?',
      correct: '"saída", pois o [a] e o [i] se separam em sílabas distintas',
      wrong: ['"pai", pois há encontro de vogal com semivogal', '"mãe", pois há duas vogais na mesma sílaba', '"quão", pois há três elementos vocálicos na mesma sílaba'],
      explanation: 'Em "sa-í-da", o [a] e o [i] pertencem a sílabas diferentes, o que caracteriza o hiato; em "pai" há ditongo.',
    },
    {
      type: 'tf',
      statement: '"Uruguai" termina em tritongo, com semivogal, vogal e semivogal na mesma sílaba.',
      answer: true,
      explanation: 'Em "u-ru-guai", a última sílaba apresenta [w]-[a]-[j] (semivogal + vogal + semivogal), o que define o tritongo.',
    },
  ],
  'por-fon-articulacao-consoantes': [
    {
      type: 'mc',
      statement: 'Em "família", qual consoante é uma fricativa labiodental surda?',
      correct: '[f]',
      wrong: ['[m]', '[l]', '[ɾ]'],
      explanation: 'O [f] é fricativo, pois o ar passa por um estreitamento entre o lábio inferior e os dentes superiores, e é surdo; [m] é nasal bilabial, [l] é lateral e [ɾ] é um tepe.',
    },
    {
      type: 'tf',
      statement: '[p] e [b] compartilham ponto e modo de articulação e se distinguem pela sonoridade.',
      answer: true,
      explanation: 'Ambos são oclusivas bilabiais: [p] é surdo e [b] é sonoro, pois as pregas vocais vibram apenas em [b].',
    },
  ],
  'por-fon-nasalidade': [
    {
      type: 'mc',
      statement: 'Na palavra "lã", o til sobre o a indica:',
      correct: 'que a vogal é nasal, produzida com ressonância na cavidade nasal',
      wrong: ['que a sílaba é átona', 'que há um hiato entre duas vogais', 'que a consoante final é uma oclusiva'],
      explanation: 'O til marca a nasalidade da vogal, produzida com o véu palatino abaixado, o que permite a passagem do ar pela cavidade nasal.',
    },
    {
      type: 'tf',
      statement: 'Em "cantar", a vogal de "can" é nasalizada pela consoante nasal que a segue.',
      answer: true,
      explanation: 'A consoante [n] em coda abaixa o véu palatino e faz o [a] realizar-se como [ɐ̃]; é um caso de nasalização assimilatória.',
    },
  ],
  'por-fon-acento-tonico': [
    {
      type: 'mc',
      statement: 'Qual sequência classifica corretamente "café", "casa" e "lâmpada"?',
      correct: 'oxítona, paroxítona e proparoxítona',
      wrong: ['paroxítona, oxítona e proparoxítona', 'proparoxítona, paroxítona e oxítona', 'oxítona, proparoxítona e paroxítona'],
      explanation: 'Café tem a tônica na última sílaba (oxítona), casa na penúltima (paroxítona) e lâmpada na antepenúltima (proparoxítona).',
    },
    {
      type: 'tf',
      statement: 'Em "sabiá", a sílaba tônica é a última, logo a palavra é oxítona.',
      answer: true,
      explanation: '"Sa-bi-á" tem o acento na sílaba final, o que caracteriza as oxítonas.',
    },
  ],
  'por-fon-acentuacao-grafica': [
    {
      type: 'mc',
      statement: 'Por que "café" recebe acento gráfico?',
      correct: 'porque é oxítona terminada em -e',
      wrong: ['porque é paroxítona terminada em -a', 'porque toda palavra terminada em vogal é proparoxítona', 'porque monossílabos átonos são sempre acentuados'],
      explanation: 'A regra acentua as oxítonas terminadas em a, e, o, em, ens; café termina em -e.',
    },
    {
      type: 'tf',
      statement: '"Pá" e "pé" são monossílabos tônicos e por isso recebem acento gráfico.',
      answer: true,
      explanation: 'Monossílabos tônicos terminados em a, e, o (seguidos ou não de s) são acentuados; "pá" e "pé" se enquadram nessa regra.',
    },
  ],
  'por-fon-processos-fonologicos': [
    {
      type: 'mc',
      statement: 'Na pronúncia [piˈnew] para "pneu", que processo fonológico ocorreu?',
      correct: 'epêntese, com a inserção do [i]',
      wrong: ['elisão, com a supressão do [p]', 'assimilação, com o [p] tornando-se nasal', 'metátese, com a troca de ordem dos segmentos'],
      explanation: 'A epêntese insere um som para desfazer um encontro consonantal difícil; o [i] não existe na escrita.',
    },
    {
      type: 'tf',
      statement: 'Em "de água" pronunciado rapidamente, a supressão da vogal de "de" é um caso de elisão.',
      answer: true,
      explanation: 'A elisão suprime um som no encontro de palavras ou segmentos, como o [e] de "de" diante de "água".',
    },
  ],
  'por-fon-prosodia-entoacao': [
    {
      type: 'mc',
      statement: 'Qual par de enunciados, com as mesmas palavras, se distingue apenas pela entoação?',
      correct: '"Ele chegou." e "Ele chegou?"',
      wrong: ['"Ele chegou." e "Ela chegou."', '"Ele partiu." e "Ele saiu."', '"Chegou ele." e "Ele chegou."'],
      explanation: 'O primeiro é declarativo, com curva descendente, e o segundo é interrogativo, com curva ascendente; nos demais pares mudam palavras ou a ordem.',
    },
    {
      type: 'tf',
      statement: 'Na pergunta do português falado, a entoação costuma apresentar subida no fim ou no pico do enunciado.',
      answer: true,
      explanation: 'A frase interrogativa tende a ter contorno ascendente, em contraste com a descendência típica da declarativa.',
    },
  ],
  'por-fon-transcricao-fonetica': [
    {
      type: 'mc',
      statement: 'Na transcrição /ˈkaza/, o símbolo ˈ indica:',
      correct: 'que a sílaba seguinte é tônica',
      wrong: ['que a palavra é uma pergunta', 'que o som seguinte é nasal', 'que a vogal final é muda'],
      explanation: 'O diacrítico ˈ marca o acento primário antes da sílaba tônica; o restante representa os fonemas da palavra.',
    },
    {
      type: 'tf',
      statement: 'Colchetes indicam transcrição fonética, enquanto barras inclinadas indicam transcrição fonológica.',
      answer: true,
      explanation: '[ ] registra os sons realizados, com detalhes concretos; / / registra os fonemas funcionais da língua.',
    },
  ],
  'por-fon-letra-som': [
    {
      type: 'mc',
      statement: 'Em "chave", as letras ch formam um dígrafo porque:',
      correct: 'representam um único fonema /ʃ/',
      wrong: ['representam duas consoantes pronunciadas separadamente', 'formam uma vogal nasal', 'indicam que a sílaba é átona'],
      explanation: 'Dígrafo é o encontro de duas letras para um só fonema; em "chave", o ch corresponde a /ʃ/.',
    },
    {
      type: 'tf',
      statement: 'O h inicial de "hotel" é uma letra muda em português, pois não corresponde a som.',
      answer: true,
      explanation: 'A letra h não representa fonema em posição inicial; é mantida apenas por razões etimológicas.',
    },
  ],
};

for (const skill of spec.skills) {
  const apps = APPS[skill.id];
  if (!apps) throw new Error(`apps ausentes para ${skill.id}`);
  skill.apps = apps;
}

export default spec;
