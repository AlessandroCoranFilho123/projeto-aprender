// Química orgânica avançada (orderIndex 24).
const S = (id, name, description, order, prerequisites, concepts, extra = {}) => ({
  id, name, description, order, prerequisites, concepts, ...extra,
});

const P = 'qui-quimica-organica-avancada';

const spec = {
  discipline: 'chemistry',
  subject: 'quimica-organica-avancada',
  orderIndex: 24,
  title: 'Química orgânica avançada — mecanismos, síntese e retrossíntese',
  description: 'Trilha completa de química orgânica universitária: estrutura, mecanismos, reações por classe funcional, síntese, retrossíntese e determinação estrutural.',
  context: 'Este tema aprofunda a química orgânica mecanística, conectando estrutura e reatividade à síntese planejada e à identificação de moléculas.',
  resources: [
    { title: 'Wikipédia — Química orgânica', url: 'https://pt.wikipedia.org/wiki/Qu%C3%ADmica_org%C3%A2nica', kind: 'article' },
  ],
  skills: [
    S(`${P}-estrutura-e-ligacao`, 'Estrutura e ligação em compostos orgânicos',
      'Relacionar hibridização, ressonância e polaridade à estrutura das moléculas.',
      201, [], [
        ['Hibridização', 'mistura de orbitais atômicos que gera orbitais equivalentes com geometria definida, como sp3 tetraédrica', 'arranjo em que os orbitais permanecem puros e a geometria fica indefinida'],
        ['Ressonância de Lewis', 'delocalização de elétrons pi descrita pela superposição de estruturas de Lewis equivalentes', 'equilíbrio rápido entre duas moléculas distintas que se interconvertem'],
        ['Eletronegatividade', 'tendência de um átomo em atrair elétrons de uma ligação', 'energia liberada ao ganhar um elétron isolado'],
        ['Polarizabilidade', 'facilidade com que a nuvem eletrônica se distorce sob um campo elétrico externo', 'capacidade de doar um próton a uma base'],
      ]),
    S(`${P}-acidez-basicidade`, 'Acidez e basicidade orgânica',
      'Comparar forças de ácidos e bases orgânicos por efeitos estruturais.',
      211, [`${P}-estrutura-e-ligacao`], [
        ['pKa de ácidos orgânicos', 'logaritmo negativo da constante de acidez, em que menor valor indica ácido mais forte', 'pH da solução saturada do composto'],
        ['Efeito indutivo', 'deslocamento de densidade eletrônica pela eletronegatividade dos grupos vizinhos', 'transferência de elétrons pi por conjugação entre orbitais'],
        ['Efeito de ressonância na acidez', 'estabilização da base conjugada por delocalização que aumenta a acidez', 'aumento da acidez apenas pela maior massa molar do ácido'],
        ['Basicidade de aminas', 'disponibilidade do par de elétrons do nitrogênio, reduzida pela conjugação com anel aromático', 'aumento da basicidade pela retirada de elétrons do nitrogênio'],
      ], {
        formulas: ['$HA \\rightleftharpoons H^+ + A^-$', '$pK_a = -\\log K_a$'],
      }),
    S(`${P}-mecanismos-sn1-sn2`, 'Mecanismos SN1 e SN2',
      'Diferenciar substituições nucleofílicas por mecanismo, cinética e estereoquímica.',
      301, [`${P}-acidez-basicidade`], [
        ['Mecanismo SN2', 'substituição concertada em um passo, com inversão de configuração', 'reação em dois passos com carbocátion intermediário'],
        ['Mecanismo SN1', 'substituição em dois passos, com carbocátion e mistura de configurações', 'ataque concertado do nucleófilo pelas costas, sem intermediário'],
        ['Nucleófilo', 'espécie rica em elétrons que ataca o carbono deficiente', 'espécie que sai levando o par de elétrons da ligação'],
        ['Carbocátion', 'intermediário deficiente em elétrons estabilizado por hiperconjugação e grupos doadores', 'ânion intermediário formado após a saída do grupo de saída'],
      ], {
        apps: ({ pick }) => {
          const a = pick([0.1, 0.2, 0.3]);
          const b = pick([0.2, 0.4]);
          const v = Math.round(a * b * 1000) / 1000;
          return [{
            type: 'numeric',
            statement: `Em uma substituição SN2 com k = 1 (unidades arbitrárias), [substrato] = ${String(a).replace('.', ',')} mol/L e [nucleófilo] = ${String(b).replace('.', ',')} mol/L. Qual é a velocidade v = k[substrato][nucleófilo]?`,
            value: v,
            explanation: `A SN2 é de segunda ordem: v = k[substrato][nucleófilo] = 1 × ${String(a).replace('.', ',')} × ${String(b).replace('.', ',')} = ${String(v).replace('.', ',')} (unidades arbitrárias).`,
          }];
        },
      }),
    S(`${P}-eliminacoes-e1-e2`, 'Eliminações E1 e E2',
      'Distinguir eliminações concertadas e por carbocátion e prever o alceno majoritário.',
      311, [`${P}-mecanismos-sn1-sn2`], [
        ['Regra de Zaitsev', 'predominância do alceno mais substituído na eliminação', 'formação preferencial do alceno menos estável por ser mais rápido'],
        ['Mecanismo E2', 'eliminação concertada em um passo, antiperiplanar, favorecida por base forte', 'eliminação em dois passos com carbocátion e base fraca'],
        ['Mecanismo E1', 'eliminação em dois passos via carbocátion, favorecida por substrato terciário e base fraca', 'eliminação concertada que exige base forte e geometria antiperiplanar'],
        ['Estabilidade de alcenos', 'alcenos mais substituídos são mais estáveis por hiperconjugação', 'alcenos menos substituídos são sempre mais estáveis por menor impedimento'],
      ]),
    S(`${P}-adicao-eletrofilica`, 'Adição eletrofílica a alcenos',
      'Prever produtos e estereoquímica da adição a duplas ligações.',
      321, [`${P}-eliminacoes-e1-e2`], [
        ['Regra de Markovnikov', 'o eletrófilo se adiciona de modo a formar o carbocátion mais estável', 'o nucleófilo se adiciona sempre ao carbono mais hidrogenado'],
        ['Mecanismo via halônio', 'ponte de halogênio que explica a adição anti de halogênios', 'carbocátion livre que explicaria adição syn de halogênios'],
        ['Hidrogenação catalítica', 'adição syn de H2 na superfície metálica', 'adição anti que gera uma mistura racêmica de alcanos'],
        ['Hidratação ácida', 'adição de água catalisada por ácido que segue Markovnikov', 'adição de água que gera sempre o álcool primário'],
      ]),
    S(`${P}-substituicao-aromatica`, 'Substituição eletrofílica aromática',
      'Aplicar efeitos de grupos ativantes e desativantes ao anel aromático.',
      331, [`${P}-adicao-eletrofilica`], [
        ['Complexo sigma (arenium)', 'intermediário catiônico estabilizado por ressonância após o ataque do eletrófilo', 'ânion aromático estável em que o eletrófilo sai do anel'],
        ['Grupos ativantes', 'doadores de elétrons que aumentam a velocidade e orientam orto/para', 'retiradores de elétrons que aceleram a substituição em meta'],
        ['Grupos desativantes', 'retiradores de elétrons que diminuem a velocidade e, salvo haletos, orientam meta', 'grupos que aumentam a velocidade e orientam orto/para'],
        ['Halobenzenos', 'halogênios desativam por indução, mas orientam orto/para por ressonância', 'halogênios ativam por indução e orientam meta'],
      ]),
    S(`${P}-adicao-nucleofilica-carbonilo`, 'Adição nucleofílica a carbonilados',
      'Prever produtos da adição de nucleófilos a aldeídos e cetonas.',
      341, [`${P}-substituicao-aromatica`], [
        ['Adição nucleofílica', 'ataque do nucleófilo ao carbono carbonílico, seguido de protonação do oxigênio', 'eliminação do grupo carbonila com perda de oxigênio'],
        ['Reatividade do carbonilo', 'aldeídos são mais reativos que cetonas por menor impedimento e menor doação alquílica', 'cetonas são mais reativas que aldeídos por maior estabilidade do produto'],
        ['Hemiacetal', 'produto da adição de álcool ao carbonilo, que pode avançar a acetal', 'produto de oxidação do álcool a ácido carboxílico'],
        ['Imínio (base de Schiff)', 'condensação de amina primária com carbonilo com perda de água', 'adição de amina sem eliminação de água sobre anel aromático'],
      ]),
    S(`${P}-substituicao-acila`, 'Substituição nucleofílica acila',
      'Ordenar a reatividade dos derivados de ácido carboxílico.',
      351, [`${P}-adicao-nucleofilica-carbonilo`], [
        ['Cloreto de acila', 'derivado altamente reativo que hidrolisa com facilidade', 'derivado menos reativo que uma amida por já possuir o grupo amino'],
        ['Anidrido', 'derivado reativo formado pela condensação de dois carboxilatos com perda de água', 'derivado inerte usado apenas como solvente'],
        ['Amida', 'derivado pouco reativo por doação do par do nitrogênio ao carbonilo', 'derivado mais reativo do grupo carboxila'],
        ['Hidrólise alcalina de éster', 'saponificação que consome a base e desloca o equilíbrio', 'hidrólise ácida que também consome todo o ácido formado'],
      ]),
    S(`${P}-enois-e-aldol`, 'Enois, enolatos e reações de aldol',
      'Usar enolatos como nucleófilos em condensações carbonílicas.',
      361, [`${P}-substituicao-acila`], [
        ['Enol', 'tautômero com dupla ligação e hidroxila gerado pela migração de um hidrogênio alfa', 'carbânion estável que nunca se protona'],
        ['Íon enolato', 'nucleófilo gerado pela desprotonação do carbono alfa', 'eletrófilo que ataca o oxigênio carbonílico'],
        ['Condensação aldólica', 'adição de enolato a carbonilo seguida de desidratação', 'adição do carbonilo ao anel aromático com substituição do hidrogênio'],
        ['Aldol cruzado', 'reação entre dois carbonilos diferentes, frequentemente controlada por adição lenta', 'reação intramolecular exclusiva de um único composto'],
      ]),
    S(`${P}-oxidacao-reducao`, 'Oxidação e redução orgânica',
      'Selecionar oxidantes e redutores para transformar funções orgânicas.',
      371, [`${P}-enois-e-aldol`], [
        ['Oxidação de álcool primário', 'conversão a aldeído com agentes brandos como PCC e a ácido carboxílico com agentes fortes', 'conversão direta do álcool a alcano com ganho de hidrogênio'],
        ['Redução de carbonilo', 'adição de hidreto que converte aldeído ou cetona em álcool', 'perda de hidreto que converte álcool em cetona'],
        ['Número de oxidação do carbono', 'varia com o número de ligações ao oxigênio e ao hidrogênio e permite balancear reações', 'é sempre zero porque o carbono está no centro da molécula'],
        ['Clivagem com permanganato', 'oxidação enérgica de alcenos que produz ácidos ou cetonas conforme a substituição', 'hidrogenação do alceno que preserva a dupla ligação'],
      ]),
    S(`${P}-retrossintese`, 'Retrossíntese e planejamento de síntese',
      'Desmontar moléculas-alvo em precursores por desconexões lógicas.',
      381, [`${P}-oxidacao-reducao`], [
        ['Retrossíntese', 'análise que desmonta a molécula por setas a partir de reações conhecidas', 'síntese direta que apenas copia a literatura sem análise'],
        ['Síntese', 'sequência planejada de reações que constrói a molécula a partir de precursores disponíveis', 'mistura simples dos reagentes, sem ordem planejada'],
        ['Intermediário sintético', 'estrutura hipotética obtida pela quebra de uma ligação na análise retrossintética', 'produto final isolado após a última etapa'],
        ['Desconexão', 'quebra formal de uma ligação que gera precursores comercialmente disponíveis', 'ligação que se forma obrigatoriamente no laboratório'],
      ]),
    S(`${P}-protecao-de-grupos`, 'Proteção de grupos funcionais',
      'Mascarar funções reativas durante uma sequência sintética.',
      391, [`${P}-retrossintese`], [
        ['Grupo protetor', 'derivado temporário que mascara uma função reativa e pode ser removido depois', 'reagente que altera permanentemente a molécula'],
        ['Éter de silila (TBS)', 'proteção de álcoois removida por fluoreto', 'proteção de aminas removida apenas por oxidação'],
        ['Acetal como proteção', 'mascara o carbonilo e é removido por hidrólise ácida', 'protege álcool e é removido apenas por base forte'],
        ['Ortogonalidade', 'escolha de protetores que se removem sob condições independentes', 'uso do mesmo protetor para todas as funções'],
      ]),
    S(`${P}-organometalicos-acoplamentos`, 'Organometálicos e acoplamentos',
      'Aplicar reagentes organometálicos e acoplamentos catalisados.',
      401, [`${P}-protecao-de-grupos`], [
        ['Grignard', 'organomagnésio nucleofílico que ataca carbonilos e haletos', 'eletrófilo que doa elétrons ao magnésio'],
        ['Acoplamento de Suzuki', 'formação de ligação C-C entre ácido borônico e haleto, catalisada por paládio', 'acoplamento que dispensa catalisador metálico'],
        ['Ciclo catalítico do paládio', 'etapas de adição oxidativa, transmetalação e eliminação redutiva', 'sequência de protonação, hidrólise e precipitação'],
        ['Organolítio', 'base e nucleófilo forte formado por troca com lítio', 'oxidante brando que converte haletos em álcoois'],
      ]),
    S(`${P}-periciclicas`, 'Reações pericíclicas',
      'Aplicar regras de simetria orbital a cicloadições e rearranjos.',
      411, [`${P}-organometalicos-acoplamentos`], [
        ['Reação pericíclica', 'reorganização concertada de elétrons pi com regras de simetria orbital', 'reação radicalar em cadeia com quebra homolítica'],
        ['Regra de Woodward-Hoffmann', 'prevê permissibilidade pela contagem de elétrons e pela geometria sob aquecimento ou luz', 'depende apenas da temperatura, sem contar elétrons'],
        ['Diels-Alder', 'cicloadição [4+2] que gera um anel de seis membros', 'substituição eletrofílica aromática com perda de H2'],
        ['Rearranjo de Cope', 'rearranjo [3,3] sigmatrópico de 1,5-dienos', 'reação de eliminação que forma um alceno isolado'],
      ]),
    S(`${P}-radicais-fotocatalise`, 'Radicais e fotocatálise',
      'Descrever reações radicalares e processos fotoinduzidos.',
      421, [`${P}-periciclicas`], [
        ['Radical livre', 'espécie com elétron desemparelhado que reage em cadeia', 'espécie estável com todos os elétrons emparelhados'],
        ['Iniciação de radicais', 'formação de radicais por quebra homolítica ou transferência de elétron', 'etapa em que dois radicais se combinam formando ligação'],
        ['Fotocatalisador', 'espécie que absorve luz e transfere energia ou elétron ao substrato', 'filtro que bloqueia a luz sem participar da reação'],
        ['Transferência de elétron fotoinduzida', 'processo em que o catalisador excitado oxida ou reduz o substrato', 'quebra térmica de ligação sem envolvimento de luz'],
      ]),
    S(`${P}-determinacao-estrutural`, 'Determinação estrutural de orgânicos',
      'Combinar espectroscopias para propor estruturas.',
      431, [`${P}-radicais-fotocatalise`], [
        ['Grau de insaturação pela fórmula molecular', 'índice calculado por C - H/2 + N/2 + 1 que conta anéis e ligações pi', 'número de ligações simples da molécula, sem contar anéis nem ligações pi'],
        ['Deslocamento químico em RMN', 'posição do sinal de RMN dependente do ambiente magnético local', 'altura do pico medida em centímetros no espectro'],
        ['Integração em RMN', 'área do sinal proporcional ao número de núcleos equivalentes', 'número de sinais visíveis, independente da área de cada um'],
        ['Íon molecular', 'pico que corresponde à massa da molécula intacta em espectrometria de massa', 'fragmento mais abundante formado após a quebra'],
      ], {
        formulas: ['$GI = C - \\frac{H}{2} + \\frac{N}{2} + 1$'],
        apps: ({ randint }) => {
          const C = randint(6, 12);
          const gi = randint(1, 4);
          const H = 2 * (C - gi + 1);
          const value = C - H / 2 + 1;
          return [{
            type: 'numeric',
            statement: `Um composto de fórmula molecular C${C}H${H} não contém nitrogênio. Qual é o grau de insaturação?`,
            value,
            explanation: `GI = C - H/2 + 1 = ${C} - ${H}/2 + 1 = ${value}.`,
          }];
        },
      }),
  ],
};

// Aplicações autorais adicionais por skill (as declaradas acima são preservadas).
const EXTRA_APPS = {
  'qui-quimica-organica-avancada-estrutura-e-ligacao': ({ pick }) => {
    const dc = pick([346, 347]);
    const dcc = pick([600, 611]);
    const pi = dcc - dc;
    return [
      {
        type: 'numeric',
        statement: `A energia média da ligação C–C no etano é ${dc} kJ/mol e a da ligação C=C no eteno é ${dcc} kJ/mol. Qual é a energia aproximada da componente pi da dupla, em kJ/mol?`,
        value: pi,
        explanation: `A dupla é uma ligação sigma mais uma pi: E(pi) ≈ E(C=C) − E(C–C) = ${dcc} − ${dc} = ${pi} kJ/mol.`,
      },
      {
        type: 'mc',
        statement: 'Qual par de estruturas representa formas de ressonância da mesma espécie?',
        correct: 'as duas estruturas do íon acetato, com a carga negativa em cada oxigênio',
        wrong: [
          'as formas ceto e enol da acetona',
          'os confôrmeros cadeira e barco do cicloexano',
          'os isômeros cis e trans do 2-buteno',
        ],
        explanation: 'Formas de ressonância diferem apenas na distribuição de elétrons pi, com os mesmos átomos e mesma conectividade. Ceto/enol, conformeros e cis/trans envolvem mudança de conectividade, geometria ou posição de átomos.',
      },
    ];
  },
  'qui-quimica-organica-avancada-acidez-basicidade': ({ pick, decimal }) => {
    const [m, e] = pick([[1, -4], [1.8, -5], [1, -3]]);
    const pKa = Math.round(-(e + Math.log10(m)) * 1000) / 1000;
    return [
      {
        type: 'numeric',
        statement: `Um ácido carboxílico tem Ka = ${decimal(m)} × 10^${e}. Qual é o seu pKa?`,
        value: pKa,
        explanation: `pKa = −log Ka = −log(${decimal(m)} × 10^${e}) = ${-e} − log ${decimal(m)} = ${decimal(pKa)}.`,
      },
      {
        type: 'mc',
        statement: 'Entre o ácido acético e o ácido fluoroacético, qual é o mais forte e por quê?',
        correct: 'o fluoroacético, porque o flúor retira densidade eletrônica e estabiliza a base conjugada',
        wrong: [
          'o acético, porque o grupo metila doa elétrons e estabiliza o ânion',
          'o acético, porque o flúor torna o próton menos polarizável',
          'os dois têm a mesma força, pois ambos são carboxílicos',
        ],
        explanation: 'O efeito indutivo retirador do flúor estabiliza o carboxilato conjugado, aumentando a acidez; metila é doadora e desestabiliza o ânion.',
      },
      {
        type: 'tf',
        statement: 'A anilina é mais básica que a metilamina porque o anel aromático doa elétrons ao nitrogênio.',
        answer: false,
        explanation: 'É o contrário: o par do nitrogênio da anilina se conjuga com o anel, ficando menos disponível; a metilamina é mais básica, com pKb bastante menor.',
      },
    ];
  },
  'qui-quimica-organica-avancada-mecanismos-sn1-sn2': () => [
    {
      type: 'mc',
      statement: 'Qual substrato reage mais rapidamente por SN2 com um nucleófilo forte em solvente aprótico?',
      correct: 'brometo de metila',
      wrong: [
        'brometo de terc-butila',
        'brometo de isopropila',
        'brometo de neopentila',
      ],
      explanation: 'A SN2 depende do ataque pelas costas: quanto menor o impedimento estérico, mais rápida a reação. Metila é o caso menos impedido; terc-butila e neopentila praticamente só reagem por SN1 ou não reagem.',
    },
  ],
  'qui-quimica-organica-avancada-eliminacoes-e1-e2': () => [
    {
      type: 'mc',
      statement: 'Com substrato secundário, qual condição favorece E2 em vez de SN2?',
      correct: 'base forte e volumosa, como terc-butóxido de potássio',
      wrong: [
        'nucleófilo forte e pouco impedido, como iodeto',
        'solvente prótico muito polar e base fraca',
        'aquecimento em água neutra',
      ],
      explanation: 'Uma base volumosa ataca preferencialmente o hidrogênio beta, desfavorecendo a substituição; bases fortes favorecem a eliminação concertada E2.',
    },
    {
      type: 'tf',
      statement: 'Na eliminação E1, a velocidade depende apenas da concentração do substrato.',
      answer: true,
      explanation: 'A etapa determinante é a ionização do carbocátion, que envolve apenas o substrato; a base entra rapidamente na desprotonação seguinte.',
    },
  ],
  'qui-quimica-organica-avancada-adicao-eletrofilica': () => [
    {
      type: 'mc',
      statement: 'Qual é o produto majoritário da hidratação ácida do propeno?',
      correct: '2-propanol',
      wrong: [
        '1-propanol',
        'propanal',
        'acetona',
      ],
      explanation: 'A adição segue Markovnikov: o próton gera o carbocátion secundário mais estável e a água ataca esse carbono, dando 2-propanol.',
    },
    {
      type: 'tf',
      statement: 'A bromação de um alceno em CCl4 ocorre com adição anti, explicada pelo íon bromônio cíclico.',
      answer: true,
      explanation: 'O bromônio é atacado pelo brometo no carbono oposto, resultando em estereoquímica anti; a hidrogenação catalítica, por outro lado, é syn.',
    },
  ],
  'qui-quimica-organica-avancada-substituicao-aromatica': () => [
    {
      type: 'mc',
      statement: 'O nitrobenzeno sofre segunda substituição eletrofílica principalmente em qual posição?',
      correct: 'meta',
      wrong: [
        'orto',
        'para',
        'nas três posições com igual velocidade',
      ],
      explanation: 'O NO2 é retirador por indução e ressonância; os intermediários arenium por ataque orto/para têm carga positiva adjacente ao nitro, sendo menos estáveis. Por isso orienta meta.',
    },
    {
      type: 'tf',
      statement: 'Halogênios no anel aromático desativam o anel por indução, mas orientam orto/para por ressonância.',
      answer: true,
      explanation: 'O halogênio retira elétrons pelo efeito indutivo (desativando), mas doa por ressonância nos intermediários orto/para, que ficam menos desestabilizados que os meta.',
    },
  ],
  'qui-quimica-organica-avancada-adicao-nucleofilica-carbonilo': () => [
    {
      type: 'mc',
      statement: 'Qual carbonilo é mais reativo frente a um nucleófilo forte: formaldeído, acetaldeído ou acetona?',
      correct: 'formaldeído',
      wrong: [
        'acetaldeído',
        'acetona',
        'os três reagem com a mesma velocidade',
      ],
      explanation: 'Grupos alquila doam elétrons e estabilizam o carbono carbonílico parcialmente positivo, além de impedir o ataque; por isso a reatividade cai de formaldeído para cetona.',
    },
    {
      type: 'tf',
      statement: 'A adição de amina primária a um aldeído seguida de perda de água produz uma imina.',
      answer: true,
      explanation: 'Primeiro forma-se o carbinolamino (hemiaminal), que desidrata no pH ácido adequado, gerando a base de Schiff (imina) C=N.',
    },
  ],
  'qui-quimica-organica-avancada-substituicao-acila': () => [
    {
      type: 'mc',
      statement: 'Qual derivado de ácido carboxílico hidrolisa mais rapidamente em meio básico?',
      correct: 'cloreto de acila',
      wrong: [
        'anidrido acético',
        'acetato de metila',
        'acetamida',
      ],
      explanation: 'A reatividade cai na ordem cloreto de acila > anidrido > éster > amida, conforme a capacidade do grupo de saída e a doação do par do heteroátomo ao carbonilo.',
    },
    {
      type: 'tf',
      statement: 'Na saponificação de um éster, a base é consumida em quantidade estequiométrica.',
      answer: true,
      explanation: 'A hidrólise alcalina é irreversível porque o carboxilato formado não é atacado pela base conjugada; por isso a base é consumida e o equilíbrio é deslocado.',
    },
  ],
  'qui-quimica-organica-avancada-enois-e-aldol': () => [
    {
      type: 'mc',
      statement: 'Na condensação aldólica do benzaldeído com acetona em meio básico, qual espécie é o nucleófilo?',
      correct: 'o enolato gerado a partir da acetona',
      wrong: [
        'o benzaldeído protonado',
        'o enolato do benzaldeído',
        'o íon hidróxido',
      ],
      explanation: 'O benzaldeído não tem hidrogênio alfa; apenas a acetona pode ser desprotonada no carbono alfa, formando o enolato que ataca o carbonilo do benzaldeído.',
    },
    {
      type: 'tf',
      statement: 'A desidratação do produto aldólico leva a um composto α,β-insaturado.',
      answer: true,
      explanation: 'A perda de água remove H alfa e OH beta, gerando a dupla ligação conjugada com o carbonilo (enona).',
    },
  ],
  'qui-quimica-organica-avancada-oxidacao-reducao': () => [
    {
      type: 'mc',
      statement: 'O que o PCC produz ao oxidar um álcool primário em diclorometano?',
      correct: 'um aldeído, parando nesse estágio',
      wrong: [
        'um ácido carboxílico',
        'uma cetona',
        'um alceno por desidratação',
      ],
      explanation: 'O PCC é um oxidante brando em meio anidro: o aldeído formado não é oxidado ao ácido porque não há água suficiente para a segunda etapa.',
    },
    {
      type: 'tf',
      statement: 'O NaBH4 reduz ésteres a álcoois primários com a mesma facilidade com que reduz cetonas.',
      answer: false,
      explanation: 'O NaBH4 reduz aldeídos e cetonas, mas é geralmente ineficaz com ésteres; para reduzir ésteres usa-se LiAlH4 (ou redução catalítica especializada).',
    },
  ],
  'qui-quimica-organica-avancada-retrossintese': () => [
    {
      type: 'mc',
      statement: 'Ao planejar a síntese de um álcool secundário por adição de Grignard, qual desconexão é mais direta?',
      correct: 'a ligação C–C entre o carbono carbinólico e um dos grupos que ele carrega',
      wrong: [
        'a ligação C–H do carbono carbinólico',
        'a ligação O–H do álcool',
        'a ligação C–O do álcool, gerando um alcano',
      ],
      explanation: 'A análise retrossintética busca o último passo formador de ligação: no Grignard, o carbono carbinólico nasce da ligação entre o nucleófilo organometálico e o carbonilo.',
    },
    {
      type: 'tf',
      statement: 'Na retrossíntese, os precursores propostos devem ser comercialmente disponíveis ou acessíveis por poucas etapas.',
      answer: true,
      explanation: 'Uma rota útil termina em materiais de partida baratos e disponíveis; desconexões que geram intermediários exóticos não são boas estratégias.',
    },
  ],
  'qui-quimica-organica-avancada-protecao-de-grupos': () => [
    {
      type: 'mc',
      statement: 'Como remover um acetal de metila usado para proteger um carbonilo?',
      correct: 'hidrólise ácida aquosa',
      wrong: [
        'tratamento com fluoreto de tetrabutilamônio',
        'base forte aquosa',
        'hidrogenação catalítica',
      ],
      explanation: 'Acetais são estáveis em base e em nucleófilos, mas são clivados em meio ácido aquoso, regenerando o carbonilo.',
    },
    {
      type: 'tf',
      statement: 'Protetores ortogonais podem ser removidos em condições independentes e seletivas.',
      answer: true,
      explanation: 'A ortogonalidade é justamente a escolha de grupos removíveis por mecanismos distintos (ácido, base, fluoreto, hidrogenação), o que permite liberar uma função por vez.',
    },
  ],
  'qui-quimica-organica-avancada-organometalicos-acoplamentos': () => [
    {
      type: 'mc',
      statement: 'No acoplamento de Suzuki, em qual etapa do ciclo do paládio se forma a ligação C–C?',
      correct: 'na eliminação redutiva',
      wrong: [
        'na adição oxidativa do haleto',
        'na transmetalação com o borônico',
        'na coordenação inicial do alceno',
      ],
      explanation: 'O ciclo é adição oxidativa, transmetalação e eliminação redutiva; a última junta os dois fragmentos carbônicos e regenera o Pd(0).',
    },
    {
      type: 'tf',
      statement: 'O reagente de Grignard é incompatível com funções que tenham hidrogênios ácidos, como álcoois e ácidos carboxílicos.',
      answer: true,
      explanation: 'O Grignard é também base forte: reage com o próton ácido antes de atacar o carbonilo, consumindo o reagente. Por isso essas funções precisam ser protegidas.',
    },
  ],
  'qui-quimica-organica-avancada-periciclicas': () => [
    {
      type: 'mc',
      statement: 'Qual é o produto da cicloadição de Diels-Alder entre 1,3-butadieno e eteno?',
      correct: 'cicloexeno',
      wrong: [
        'cicloexano',
        'ciclobutano',
        '1,4-cicloexadieno',
      ],
      explanation: 'A cicloadição [4+2] usa quatro elétrons pi do dieno e dois do dienófilo, fechando um anel de seis membros com uma única dupla ligação: o cicloexeno.',
    },
    {
      type: 'tf',
      statement: 'Sob aquecimento, a cicloadição [4+2] é permitida de forma suprafacial nos dois componentes.',
      answer: true,
      explanation: 'Com 6 elétrons pi (4n+2), a regra de Woodward-Hoffmann prevê suprafacial/suprafacial no estado fundamental térmico.',
    },
  ],
  'qui-quimica-organica-avancada-radicais-fotocatalise': () => [
    {
      type: 'mc',
      statement: 'Na halogenação radicalar do metano com Cl2, qual etapa é de propagação?',
      correct: 'CH3· + Cl2 → CH3Cl + Cl·',
      wrong: [
        'Cl2 → 2 Cl· sob luz',
        'Cl· + CH4 → CH3· + HCl como etapa de terminação',
        '2 Cl· → Cl2',
      ],
      explanation: 'A propagação regenera o radical: Cl· abstrai H do metano e CH3· reage com Cl2 formando o produto e devolvendo Cl·. A fotólise inicia e a recombinação termina a cadeia.',
    },
    {
      type: 'tf',
      statement: 'Em fotocatálise com um complexo de irídio, o catalisador excitado pode transferir um elétron ao substrato.',
      answer: true,
      explanation: 'A excitação gera um estado com potencial redox muito mais forte, capaz de transferir elétron (ou energia) antes de retornar ao estado fundamental.',
    },
  ],
  'qui-quimica-organica-avancada-determinacao-estrutural': ({ randint }) => {
    const c = randint(6, 10);
    const h = 2 * c + 2;
    const mz = 12 * c + h;
    return [
      {
        type: 'numeric',
        statement: `Um alcano de fórmula molecular C${c}H${h} foi analisado por espectrometria de massas de baixa resolução. Qual é o m/z do íon molecular?`,
        value: mz,
        explanation: `m/z = 12 × C + 1 × H = 12 × ${c} + ${h} = ${mz}.`,
      },
      {
        type: 'mc',
        statement: 'Qual combinação de dados distingue melhor orto, meta e para-xileno?',
        correct: 'RMN de 1H, pelo padrão de acoplamento e pela simetria dos sinais aromáticos',
        wrong: [
          'espectrometria de massas de baixa resolução, pois a massa molecular difere',
          'espectroscopia no infravermelho da região de estiramento C–H',
          'absorção atômica do carbono',
        ],
        explanation: 'Os três são isômeros com a mesma massa e grupos iguais; a simetria distinta aparece no número e no desdobramento dos sinais de RMN (para: singleto; orto: padrão AB; meta: sinais mais separados).',
      },
    ];
  },
};
const skillById = new Map(spec.skills.map((skill) => [skill.id, skill]));
for (const [id, extra] of Object.entries(EXTRA_APPS)) {
  const skill = skillById.get(id);
  if (!skill) throw new Error(`EXTRA_APPS: skill inexistente ${id}`);
  const base = skill.apps;
  skill.apps = (ctx) => [
    ...(typeof base === 'function' ? base(ctx) : (base ?? [])),
    ...extra(ctx),
  ];
}

export default spec;
