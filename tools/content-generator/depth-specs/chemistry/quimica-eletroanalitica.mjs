// Química eletroanalítica (orderIndex 29).
const S = (id, name, description, order, prerequisites, concepts, extra = {}) => ({
  id, name, description, order, prerequisites, concepts, ...extra,
});

const P = 'qui-quimica-eletroanalitica';

const spec = {
  discipline: 'chemistry',
  subject: 'quimica-eletroanalitica',
  orderIndex: 29,
  title: 'Química eletroanalítica — sensores, voltametria e impedância',
  description: 'Trilha completa de eletroanalítica: células, Nernst, potenciometria, voltametrias, sensores, coulometria, impedância, eletrodos modificados e corrosão.',
  context: 'Este tema percorre os métodos eletroanalíticos, das relações termodinâmicas básicas às técnicas voltamétricas e à caracterização de interfaces eletroquímicas.',
  resources: [
    { title: 'Wikipédia — Eletroquímica', url: 'https://pt.wikipedia.org/wiki/Eletroqu%C3%ADmica', kind: 'article' },
  ],
  skills: [
    S(`${P}-potenciais-celulas`, 'Potenciais de eletrodo e células',
      'Montar células galvânicas e calcular potenciais.',
      201, [], [
        ['Potencial de célula', 'E = E_cátodo - E_ânodo para a reação espontânea, que é positiva', 'E = E_ânodo - E_cátodo porque o ânodo é o polo positivo'],
        ['Ânodo', 'eletrodo em que ocorre oxidação e de onde saem elétrons', 'eletrodo em que ocorre redução e há entrada de elétrons'],
        ['Cátodo', 'eletrodo em que ocorre redução', 'eletrodo em que ocorre oxidação'],
        ['Potencial padrão', 'medido em atividades unitárias e 1 bar a 25 °C', 'valor constante em qualquer concentração'],
      ], {
        formulas: ['$E_{celula} = E_{catodo} - E_{anodo}$'],
      }),
    S(`${P}-nernst`, 'Equação de Nernst',
      'Calcular potenciais fora das condições padrão.',
      211, [`${P}-potenciais-celulas`], [
        ['Equação de Nernst', 'E = E° - (RT/nF) ln Q', 'E = E° + (RT/nF) ln Q sem o sinal negativo'],
        ['Potencial de equilíbrio', 'E é zero quando a célula está em equilíbrio, com Q = K', 'E é máximo quando a célula está em equilíbrio'],
        ['Atividade em Nernst', 'usa atividades, aproximadas por concentrações em soluções diluídas', 'usa massas molares em vez de concentrações'],
        ['Influência do pH', 'reações com H+ têm potencial dependente do pH', 'o potencial independe do pH porque só depende de elétrons'],
      ], {
        formulas: ['$E = E^\\circ - \\frac{0,0592}{n}\\log Q$'],
        apps: ({ pick }) => {
          const c = pick([1, 0.1, 0.01]);
          const E = Math.round((0.8 + 0.059 * Math.log10(c)) * 1000) / 1000;
          return [{
            type: 'numeric',
            statement: `Para o eletrodo Ag+/Ag com E° = 0,800 V, qual é o potencial, em V, em uma solução de Ag+ ${String(c).replace('.', ',')} mol/L a 25 °C?`,
            value: E,
            explanation: `E = E° + (0,0592/1) log[Ag+] = 0,800 + 0,0592 × log(${String(c).replace('.', ',')}) = ${String(E).replace('.', ',')} V.`,
          }];
        },
      }),
    S(`${P}-condutometria`, 'Condutometria',
      'Relacionar condutância, condutividade molar e titulações condutométricas.',
      301, [`${P}-nernst`], [
        ['Condutância', 'inverso da resistência, medido em siemens', 'igual à resistência medida em ohms'],
        ['Condutividade molar', 'condutância normalizada pela concentração, Λm = κ/c', 'concentração dividida pela condutância'],
        ['Lei de Kohlrausch', 'Λm = Λm° - K sqrt(c) em eletrólitos fortes', 'Λm cresce com a raiz da concentração'],
        ['Ponto final condutométrico', 'indicado pelo mínimo ou máximo da condutância na titulação', 'ponto em que a condutância sempre zera'],
      ]),
    S(`${P}-potenciometria`, 'Potenciometria e eletrodos',
      'Compor células potenciométricas com indicador e referência.',
      311, [`${P}-condutometria`], [
        ['Eletrodo indicador', 'responde ao analito com potencial dependente de sua atividade', 'eletrodo que mantém potencial constante durante a medida'],
        ['Eletrodo de referência', 'potencial constante e independente do analito', 'eletrodo que varia com o analito e define a resposta'],
        ['Eletrodo de prata/cloreto de prata', 'referência estável com potencial definido pelo equilíbrio Ag/AgCl', 'eletrodo indicador sensível a qualquer cátion'],
        ['Célula potenciométrica', 'o potencial medido é a diferença entre indicador e referência, incluindo a junção', 'o potencial medido é apenas o do eletrodo indicador'],
      ]),
    S(`${P}-eletrodos-membrana`, 'Eletrodos de membrana',
      'Interpretar eletrodos de vidro e íon-seletivos.',
      321, [`${P}-potenciometria`], [
        ['Eletrodo de vidro', 'membrana sensível a H+ com potencial logarítmico', 'membrana que responde apenas a cátions metálicos'],
        ['Equação do eletrodo de vidro', 'E = K + (2,303RT/F) pH', 'E = K - pH porque o potencial cresce quando o pH cai'],
        ['Eletrodo íon-seletivo', 'membrana com seletividade para um íon específico', 'membrana que responde igualmente a todos os íons'],
        ['Coeficiente de seletividade', 'descreve a resposta a interferentes em relação ao íon alvo', 'concentração do íon alvo na amostra'],
      ], {
        formulas: ['$E = K + \\frac{2,303RT}{F}pH$'],
      }),
    S(`${P}-titulacoes-potenciometricas`, 'Titulações potenciométricas',
      'Localizar equivalências por curvas e derivadas.',
      331, [`${P}-eletrodos-membrana`], [
        ['Curva E versus volume', 'o ponto final é o ponto de inflexão da curva', 'o ponto final é o início da queda do potencial'],
        ['Primeira derivada', 'o máximo da derivada indica o ponto de equivalência', 'o mínimo da derivada indica o ponto de equivalência'],
        ['Padronização do pHmetro', 'calibração com tampões de pH conhecido antes das leituras', 'uso de água destilada como tampão de calibração'],
        ['Erro de calibração', 'desvio sistemático que desloca a curva sem mudar sua forma', 'ruído aleatório que altera a forma da curva'],
      ]),
    S(`${P}-voltametria`, 'Fundamentos de voltametria',
      'Identificar componentes da célula e tipos de corrente.',
      341, [`${P}-titulacoes-potenciometricas`], [
        ['Voltametria', 'medida da corrente em função do potencial aplicado', 'medida do potencial em função do tempo, sem corrente'],
        ['Eletrodo de trabalho', 'eletrodo onde ocorre a reação de interesse', 'eletrodo que apenas fornece corrente de referência'],
        ['Corrente faradaica', 'corrente devida à transferência de elétrons no eletrodo', 'corrente devida apenas à carga da dupla camada'],
        ['Corrente capacitiva', 'corrente de carga da dupla camada que acompanha a varredura', 'corrente devida à oxidação do analito'],
      ]),
    S(`${P}-voltametria-ciclica`, 'Voltametria cíclica',
      'Interpretar picos, reversibilidade e dependência com a velocidade.',
      351, [`${P}-voltametria`], [
        ['Voltametria cíclica', 'varredura triangular de potencial com registro da corrente', 'varredura linear única sem retorno do potencial'],
        ['Processo eletroquímico reversível', 'par anódico/catódico com separação de 59/n mV e razão de correntes próxima de 1', 'pico único porque a reação é sempre irreversível'],
        ['Equação de Randles-Sevcik', 'a corrente de pico é proporcional a sqrt(v) e à concentração', 'a corrente de pico é proporcional ao inverso da raiz de v'],
        ['Difusão versus adsorção', 'a difusão dá ip proporcional a sqrt(v); a adsorção dá ip proporcional a v', 'adsorção e difusão têm a mesma dependência de v'],
      ], {
        formulas: ['$i_p = 2,69 \\times 10^5 n^{3/2} A D^{1/2} C v^{1/2}$'],
        apps: ({ pick }) => {
          const fator = pick([4, 9, 16]);
          const value = Math.sqrt(fator);
          return [{
            type: 'numeric',
            statement: `Em um processo controlado por difusão, ip é proporcional a sqrt(v). Ao multiplicar a velocidade de varredura por ${fator}, por qual fator a corrente de pico aumenta?`,
            value,
            explanation: `ip ∝ sqrt(v), então o fator é sqrt(${fator}) = ${value}.`,
          }];
        },
      }),
    S(`${P}-voltametria-pulso`, 'Voltametria de pulso',
      'Comparar técnicas pulsadas e sua sensibilidade.',
      361, [`${P}-voltametria-ciclica`], [
        ['Voltametria de pulso diferencial', 'aplica pulsos crescentes e mede a corrente antes e ao fim do pulso, reduzindo a capacitiva', 'mede a corrente contínua sem discriminar a capacitiva'],
        ['Voltametria de onda quadrada', 'pulsos simétricos com amostragem seletiva e alta sensibilidade', 'varredura linear lenta, sem pulsos'],
        ['Supressão da corrente capacitiva', 'a amostragem tardia reduz a contribuição da carga da dupla camada', 'a amostragem imediata amplifica a corrente capacitiva'],
        ['Limite de detecção em pulso', 'a maior sensibilidade leva a limites de detecção menores que na voltametria linear', 'mesmo limite porque o eletrodo é o mesmo'],
      ]),
    S(`${P}-amperometria-sensores`, 'Amperometria e sensores',
      'Medir corrente em potencial fixo com transporte controlado.',
      371, [`${P}-voltametria-pulso`], [
        ['Amperometria', 'medida de corrente em potencial fixo sob transporte controlado', 'medida de potencial em corrente nula'],
        ['Eletrodo de Clark', 'sensor amperométrico de O2 com membrana e eletrodo de ouro ou platina', 'sensor potenciométrico de pH sem membrana'],
        ['Limite de difusão', 'a corrente é proporcional à concentração quando o transporte é difusivo', 'a corrente independe da concentração em qualquer condição'],
        ['Sensor eletroquímico', 'combina eletrodo seletivo e transdução de corrente', 'dispositivo que apenas armazena moléculas, sem transdução'],
      ]),
    S(`${P}-coulometria`, 'Coulometria e leis de Faraday',
      'Relacionar carga, corrente e quantidade de matéria.',
      381, [`${P}-amperometria-sensores`], [
        ['Lei de Faraday da eletrólise', 'n mols de elétrons correspondem a Q = nF', 'Q = nF² porque a carga é o quadrado da constante'],
        ['Coulometria a potencial controlado', 'eletrólise completa com medida da carga total', 'medida de corrente sem integrar o tempo'],
        ['Coulometria a corrente constante', 'Q = i t, e o tempo determina a carga', 'Q = i/t porque a corrente divide o tempo'],
        ['Eficiência de corrente', 'fração da carga usada na reação desejada', 'carga total aplicada ao eletrodo'],
      ], {
        formulas: ['$Q = nF$', '$Q = i t$'],
        apps: ({ randint }) => {
          const i = randint(1, 5);
          const t = randint(60, 300);
          const Q = i * t;
          return [{
            type: 'numeric',
            statement: `Uma corrente de ${i} A flui por ${t} s em uma célula coulométrica. Qual é a carga total, em C?`,
            value: Q,
            explanation: `Q = i t = ${i} × ${t} = ${Q} C.`,
          }];
        },
      }),
    S(`${P}-eletrolise-transporte`, 'Eletrólise e transporte de massa',
      'Distinguir migração, difusão e convecção na eletrólise.',
      391, [`${P}-coulometria`], [
        ['Eletrólise', 'reação não espontânea forçada por corrente externa', 'reação espontânea que gera corrente sem fonte'],
        ['Número de transporte', 'fração da corrente carregada por um íon', 'carga total do eletrodo dividida pela massa'],
        ['Migração', 'transporte de íons sob campo elétrico', 'transporte apenas por gradiente de concentração'],
        ['Difusão', 'transporte por gradiente de concentração', 'transporte por campo elétrico'],
      ]),
    S(`${P}-impedancia`, 'Espectroscopia de impedância eletroquímica',
      'Interpretar diagramas de Nyquist e elementos de circuito.',
      401, [`${P}-eletrolise-transporte`], [
        ['Impedância', 'razão complexa entre potencial e corrente alternada', 'resistência medida apenas em corrente contínua'],
        ['Espectroscopia de impedância', 'mede Z em função da frequência', 'mede apenas a corrente em função do tempo'],
        ['Diagrama de Nyquist', 'plano -Zim versus Zre com semicírculos dos processos', 'gráfico de potencial versus corrente'],
        ['Elemento de fase constante', 'modelo empírico de superfície rugosa que substitui o capacitor ideal', 'capacitor ideal que não precisa de correção'],
      ]),
    S(`${P}-eletrodos-modificados`, 'Eletrodos modificados',
      'Reconhecer estratégias de modificação de superfícies.',
      411, [`${P}-impedancia`], [
        ['Monocamada automontada', 'organização espontânea de alcanotióis sobre ouro', 'filme depositado apenas por evaporação a vácuo'],
        ['Filme polimérico', 'recobrimento que imobiliza mediadores e aumenta a seletividade', 'material que dissolve o eletrodo e impede qualquer reação'],
        ['Mediador redox', 'espécie que transfere elétrons entre analito e eletrodo', 'eletrólito inerte que não troca elétrons'],
        ['Carbono vítreo', 'superfície muito usada, polida antes das modificações', 'eletrodo descartável que não pode ser polido'],
      ]),
    S(`${P}-biossensores`, 'Biossensores',
      'Combinar reconhecimento biológico e transdução.',
      421, [`${P}-eletrodos-modificados`], [
        ['Biossensor', 'dispositivo com elemento biológico e transdutor que gera sinal mensurável', 'bomba que apenas injeta amostra, sem reconhecimento'],
        ['Sensor de glicose', 'oxidase de glicose com transdução amperométrica de H2O2 ou mediador', 'sensor potenciométrico de pH sem enzima'],
        ['Imunossensor', 'reconhecimento anticorpo-antígeno combinado a um transdutor', 'sensor que depende apenas da oxidação do anticorpo'],
        ['Transdutor', 'converte o evento biológico em sinal elétrico ou óptico', 'enzima que reconhece o analito'],
      ]),
    S(`${P}-corrosao`, 'Corrosão eletroquímica',
      'Explicar potenciais mistos, passivação e proteção.',
      431, [`${P}-biossensores`], [
        ['Corrosão eletroquímica', 'oxidação do metal com redução de espécie do meio, formando pilhas locais', 'metal que se oxida sem contato com água'],
        ['Potencial de corrosão', 'potencial misto em que as correntes anódica e catódica se igualam', 'potencial de equilíbrio do metal puro em solução 1 M'],
        ['Passivação', 'filme de óxido que reduz drasticamente a velocidade de corrosão', 'dissolução completa do óxido, que acelera a corrosão'],
        ['Proteção catódica', 'impor potencial que torna o metal o cátodo da célula de corrosão', 'aplicar potencial que acelera a oxidação do metal'],
      ]),
  ],
};

// Aplicações autorais adicionais por skill (as declaradas acima são preservadas).
const EXTRA_APPS = {
  'qui-quimica-eletroanalitica-potenciais-celulas': ({ decimal }) => {
    const Ecat = 0.34;
    const Ean = -0.76;
    const Ecell = Math.round((Ecat - Ean) * 1000) / 1000;
    return [
      {
        type: 'numeric',
        statement: `Na pilha de Daniell, E°(Cu2+/Cu) = ${decimal(Ecat)} V e E°(Zn2+/Zn) = ${decimal(Ean)} V. Qual é o potencial padrão da célula, em V?`,
        value: Ecell,
        explanation: `E°_célula = E_cátodo − E_ânodo = ${decimal(Ecat)} − (${decimal(Ean)}) = ${decimal(Ecell)} V (o cobre é o cátodo, o zinco o ânodo).`,
      },
      {
        type: 'mc',
        statement: 'Na pilha de Daniell (Zn/Cu), qual eletrodo é o ânodo e por quê?',
        correct: 'o zinco, porque se oxida e libera elétrons para o circuito',
        wrong: [
          'o cobre, porque se oxida e libera elétrons',
          'o zinco, porque recebe elétrons e se reduz',
          'o cobre, porque é o polo negativo da pilha',
        ],
        explanation: 'O zinco tem menor potencial de redução e se oxida (Zn → Zn2+ + 2e−): é o ânodo, polo negativo da célula galvânica. O cobre, cátodo, é onde ocorre a redução.',
      },
      {
        type: 'tf',
        statement: 'O potencial padrão do eletrodo padrão de hidrogênio é definido como 0,00 V.',
        answer: true,
        explanation: 'O SHE é a referência convencional: Pt em H2 a 1 bar e H+ em atividade unitária, com E° = 0,00 V por definição, e os demais potenciais padrão são relativos a ele.',
      },
    ];
  },
  'qui-quimica-eletroanalitica-nernst': ({ pick, decimal }) => {
    const Q = pick([0.01, 0.1, 10]);
    const E = Math.round((1.1 - (0.0592 / 2) * Math.log10(Q)) * 1000) / 1000;
    return [
      {
        type: 'numeric',
        statement: `Para a pilha de Daniell (n = 2), E° = 1,100 V e Q = [Zn2+]/[Cu2+] = ${decimal(Q)}. Qual é o potencial da célula a 25 °C, em V?`,
        value: E,
        explanation: `E = E° − (0,0592/n) log Q = 1,100 − (0,0592/2) × log(${decimal(Q)}) = 1,100 − ${decimal(0.0296 * Math.log10(Q))} = ${decimal(E)} V.`,
      },
      {
        type: 'mc',
        statement: 'Para o par H+/H2, como o potencial de redução varia quando o pH aumenta uma unidade?',
        correct: 'diminui cerca de 59 mV, pois E depende linearmente do pH com inclinação negativa',
        wrong: [
          'aumenta cerca de 59 mV, pois menos H+ favorece a redução',
          'permanece constante, pois o par envolve apenas elétrons',
          'dobra, pois a concentração de H+ cai por fator 10',
        ],
        explanation: '2H+ + 2e− → H2: E = E° − (0,0592/2)·log(P_H2/[H+]²) = E° − 0,0592·pH. Aumentar o pH em 1 unidade reduz E em aproximadamente 59 mV.',
      },
    ];
  },
  'qui-quimica-eletroanalitica-condutometria': ({ pick, decimal }) => {
    const kappa = pick([0.012, 0.006]);
    const c = pick([0.1, 0.05]);
    const Lm = Math.round(((1000 * kappa) / c) * 1000) / 1000;
    return [
      {
        type: 'numeric',
        statement: `Uma solução tem condutividade κ = ${decimal(kappa)} S/cm e concentração ${decimal(c)} mol/L. Qual é a condutividade molar Λm = 1000κ/c, em S·cm²/mol?`,
        value: Lm,
        explanation: `Λm = 1000 × ${decimal(kappa)} / ${decimal(c)} = ${decimal(Lm)} S·cm²/mol (o fator 1000 passa L a cm³).`,
      },
      {
        type: 'mc',
        statement: 'Na titulação condutométrica de HCl com NaOH, o que ocorre com a condutância antes da equivalência?',
        correct: 'diminui, pois o H+ (muito móvel) é substituído por Na+ (menos móvel)',
        wrong: [
          'aumenta, pois se formam mais íons em solução',
          'permanece constante até o ponto de equivalência',
          'cai a zero, pois o NaCl precipita',
        ],
        explanation: 'Antes da equivalência: H+ + Cl− + Na+ + OH− → Na+ + Cl− + H2O. O H+ de alta mobilidade é trocado por Na+, reduzindo a condutância; após a equivalência, o excesso de OH− (também móvel) a faz crescer.',
      },
    ];
  },
  'qui-quimica-eletroanalitica-potenciometria': ({ pick, decimal }) => {
    const Eind = pick([0.25, 0.3]);
    const Eref = 0.197;
    const Ecell = Math.round((Eind - Eref) * 1000) / 1000;
    return [
      {
        type: 'numeric',
        statement: `Em uma célula potenciométrica, o eletrodo indicador está a ${decimal(Eind)} V e a referência de Ag/AgCl a ${decimal(Eref)} V. Qual é o potencial medido, em V?`,
        value: Ecell,
        explanation: `E_célula = E_indicador − E_referência = ${decimal(Eind)} − ${decimal(Eref)} = ${decimal(Ecell)} V.`,
      },
      {
        type: 'mc',
        statement: 'Por que a medida potenciométrica é feita com corrente praticamente nula?',
        correct: 'para não polarizar os eletrodos e preservar o potencial de equilíbrio termodinâmico',
        wrong: [
          'para aumentar a corrente capacitiva da dupla camada',
          'porque a lei de Nernst só vale com corrente muito alta',
          'para aquecer a solução e acelerar a resposta',
        ],
        explanation: 'Com corrente desprezível, não há sobrepotencial nem queda ôhmica relevantes, e o potencial medido reflete a diferença de potenciais de equilíbrio dada por Nernst.',
      },
    ];
  },
  'qui-quimica-eletroanalitica-eletrodos-membrana': ({ pick, decimal }) => {
    const pH = pick([4, 5, 6, 7]);
    const K = 400;
    const E = Math.round((K + 59.2 * pH) * 1000) / 1000;
    return [
      {
        type: 'numeric',
        statement: `Um eletrodo de vidro tem E = K + 59,2 pH (mV), com K = ${K} mV a 25 °C. Qual é o potencial, em mV, em uma solução de pH ${pH}?`,
        value: E,
        explanation: `E = ${K} + 59,2 × ${pH} = ${decimal(E)} mV.`,
      },
      {
        type: 'mc',
        statement: 'O que limita a resposta de um eletrodo íon-seletivo em concentrações muito baixas do íon alvo?',
        correct: 'a interferência de outros íons e o limite de detecção da membrana',
        wrong: [
          'a alta concentração do íon alvo, que satura a membrana',
          'a corrente faradaica elevada, que aquece a membrana',
          'a ausência total de potencial de junção líquida',
        ],
        explanation: 'Em baixa atividade do alvo, o potencial da membrana fica comparável ao de interferentes e ao próprio limite da membrana (descrito pelo coeficiente de seletividade).',
      },
      {
        type: 'tf',
        statement: 'A 25 °C, o eletrodo de vidro responde ao pH com inclinação próxima de 59 mV por unidade.',
        answer: true,
        explanation: 'A equação do eletrodo de vidro tem inclinação 2,303RT/F, que a 25 °C vale cerca de 59,2 mV por unidade de pH.',
      },
    ];
  },
  'qui-quimica-eletroanalitica-titulacoes-potenciometricas': ({ pick, decimal }) => {
    const erro = pick([0.03, 0.05, 0.08]);
    return [
      {
        type: 'numeric',
        statement: `Na padronização de um pHmetro com tampão de pH 4,00, a leitura foi ${decimal(4 + erro)}. Qual é o erro de calibração, em unidades de pH, considerando leitura − valor nominal?`,
        value: erro,
        explanation: `Erro = leitura − nominal = ${decimal(4 + erro)} − 4,00 = +${decimal(erro)} unidades de pH (desvio sistemático que desloca toda a curva).`,
      },
      {
        type: 'mc',
        statement: 'Na curva potenciométrica E versus volume, onde se localiza a equivalência?',
        correct: 'no ponto de inflexão, que corresponde ao máximo da primeira derivada',
        wrong: [
          'no início da queda do potencial',
          'no mínimo da primeira derivada',
          'no maior valor absoluto de E medido',
        ],
        explanation: 'A maior variação de E por volume ocorre na equivalência: a primeira derivada tem máximo ali (e a segunda derivada cruza zero).',
      },
    ];
  },
  'qui-quimica-eletroanalitica-voltametria': () => [
    {
      type: 'mc',
      statement: 'Em uma célula voltamétrica de três eletrodos, qual é a função do contra-eletrodo?',
      correct: 'fechar o circuito, permitindo a passagem da corrente sem limitar a medida no eletrodo de trabalho',
      wrong: [
        'fornecer potencial constante de referência',
        'medir o pH da solução durante a varredura',
        'ser o eletrodo onde ocorre a reação de interesse',
      ],
      explanation: 'A corrente flui entre trabalho e contra-eletrodo; a referência apenas fixa o potencial do trabalho. Assim o contra-eletrodo pode ser polarizado sem afetar a referência.',
    },
    {
      type: 'tf',
      statement: 'A corrente capacitiva em uma varredura voltamétrica é proporcional à velocidade de varredura.',
      answer: true,
      explanation: 'i_c = C_dl × v (carga da dupla camada por unidade de tempo), enquanto a corrente faradaica de pico difusional cresce com sqrt(v); velocidades altas favorecem a contribuição capacitiva.',
    },
  ],
  'qui-quimica-eletroanalitica-voltametria-ciclica': ({ pick, decimal }) => {
    const n = pick([1, 2]);
    const dEp = Math.round((59 / n) * 1000) / 1000;
    return [
      {
        type: 'numeric',
        statement: `Em um processo eletroquímico reversível com n = ${n}, qual é a separação entre os picos anódico e catódico esperada, em mV?`,
        value: dEp,
        explanation: `ΔEp ≈ 59/n mV = 59/${n} = ${decimal(dEp)} mV (a 25 °C).`,
      },
      {
        type: 'mc',
        statement: 'Para um analito adsorvido na superfície do eletrodo, como a corrente de pico ip se relaciona com a velocidade de varredura v?',
        correct: 'ip é proporcional a v',
        wrong: [
          'ip é proporcional a sqrt(v)',
          'ip é independente de v',
          'ip é inversamente proporcional a v',
        ],
        explanation: 'Para espécies adsorvidas (sem difusão), i_p ∝ v; para transporte difusional, i_p ∝ sqrt(v) (Randles-Sevcik). Comparar as dependências identifica o regime.',
      },
    ];
  },
  'qui-quimica-eletroanalitica-voltametria-pulso': () => [
    {
      type: 'mc',
      statement: 'Por que a voltametria de pulso diferencial reduz a contribuição da corrente capacitiva?',
      correct: 'a corrente é amostrada ao final do pulso, quando a componente capacitiva já decaiu mais que a faradaica',
      wrong: [
        'o pulso elimina completamente qualquer reação faradaica',
        'a corrente capacitiva cresce com o tempo de pulso',
        'a técnica mede apenas o potencial, sem corrente',
      ],
      explanation: 'A corrente capacitiva decai exponencialmente após o pulso, enquanto a faradaica permanece relevante; amostrar tarde melhora a razão faradaica/capacitiva e a sensibilidade.',
    },
    {
      type: 'tf',
      statement: 'A amostragem tardia da corrente em técnicas pulsadas melhora a razão entre corrente faradaica e capacitiva.',
      answer: true,
      explanation: 'Como i_c decai mais rápido que i_f após a perturbação, medir atrasado aumenta a seletividade para o processo de interesse.',
    },
  ],
  'qui-quimica-eletroanalitica-amperometria-sensores': ({ pick, decimal }) => {
    const slope = pick([2, 5]);
    const c1 = pick([0.2, 0.4]);
    const c2 = Math.round((c1 + pick([0.3, 0.6])) * 10) / 10;
    const i2 = Math.round(slope * c2 * 1000) / 1000;
    return [
      {
        type: 'numeric',
        statement: `Um sensor amperométrico responde linearmente: ${decimal(c1)} mmol/L geram ${decimal(slope * c1)} µA. Qual é a corrente, em µA, para ${decimal(c2)} mmol/L?`,
        value: i2,
        explanation: `Sensibilidade = ${decimal(slope * c1)}/${decimal(c1)} = ${decimal(slope)} µA/(mmol/L); i = ${decimal(slope)} × ${decimal(c2)} = ${decimal(i2)} µA.`,
      },
      {
        type: 'mc',
        statement: 'No sensor de Clark para oxigênio dissolvido, qual é o papel da membrana permeável?',
        correct: 'permitir a difusão controlada do O2 e separar o eletrólito da amostra',
        wrong: [
          'impedir totalmente a entrada de oxigênio no sensor',
          'gerar corrente elétrica por si só',
          'fixar o potencial do eletrodo de referência',
        ],
        explanation: 'A membrana deixa o O2 difundir até o cátodo em taxa limitada por difusão, dando corrente proporcional à concentração, e impede que a amostra contamine o eletrólito interno.',
      },
    ];
  },
  'qui-quimica-eletroanalitica-coulometria': ({ pick, decimal }) => {
    const Q = pick([193, 482, 965]);
    const n = Math.round((Q / 96485) * 1000) / 1000;
    return [
      {
        type: 'numeric',
        statement: `Em uma eletrólise de Ag+ (n = 1), passaram ${Q} C pela célula. Quantos mols de prata foram depositados? (F = 96 485 C/mol)`,
        value: n,
        explanation: `Pela lei de Faraday, n(Ag) = Q/F = ${Q}/96 485 = ${decimal(n)} mol (com 1 elétron por Ag).`,
      },
      {
        type: 'mc',
        statement: 'Por que a coulometria a potencial controlado exige eletrólise exaustiva?',
        correct: 'para que toda a carga medida corresponda à conversão completa do analito',
        wrong: [
          'para que a corrente permaneça constante durante a medida',
          'para que o eletrodo de referência não seja polarizado',
          'para evitar a formação de qualquer produto na superfície',
        ],
        explanation: 'A carga só se relaciona estequiometricamente ao analito se ele for totalmente consumido; então Q = nF liga a carga à quantidade convertida.',
      },
    ];
  },
  'qui-quimica-eletroanalitica-eletrolise-transporte': ({ pick, decimal }) => {
    const uCat = pick([4, 7]);
    const uAn = pick([1, 3]);
    const t = Math.round((uCat / (uCat + uAn)) * 1000) / 1000;
    return [
      {
        type: 'numeric',
        statement: `Em uma solução, as mobilidades iônicas relativas são u(cátion) = ${uCat} e u(ânion) = ${uAn} (unidades arbitrárias). Qual é o número de transporte do cátion?`,
        value: t,
        explanation: `t+ = u+/(u+ + u−) = ${uCat}/(${uCat} + ${uAn}) = ${decimal(t)} (e t− = 1 − t+ = ${decimal(1 - t)}).`,
      },
      {
        type: 'mc',
        statement: 'Quais são os três mecanismos de transporte de massa em uma célula eletrolítica?',
        correct: 'migração (campo elétrico), difusão (gradiente de concentração) e convecção (agitação)',
        wrong: [
          'oxidação, redução e passivação',
          'resistência, capacitância e indutância',
          'adsorção, dessorção e sublimação',
        ],
        explanation: 'Íons e moléculas chegam ao eletrodo por migração sob o campo, difusão pelo gradiente e convecção pelo movimento do fluido; adiciona-se eletrólito suporte para minimizar a migração.',
      },
    ];
  },
  'qui-quimica-eletroanalitica-impedancia': ({ pick, decimal }) => {
    const R = pick([3, 6]);
    const X = pick([4, 8]);
    const Z = Math.round(Math.sqrt(R * R + X * X) * 1000) / 1000;
    return [
      {
        type: 'numeric',
        statement: `Uma impedância tem parte real ${R} Ω e parte imaginária (reatância) ${X} Ω. Qual é o módulo |Z|, em Ω?`,
        value: Z,
        explanation: `|Z| = √(R² + X²) = √(${R}² + ${X}²) = √${R * R + X * X} = ${decimal(Z)} Ω.`,
      },
      {
        type: 'mc',
        statement: 'No diagrama de Nyquist de uma interface eletroquímica simples, o que representa o diâmetro do semicírculo?',
        correct: 'a resistência de transferência de carga',
        wrong: [
          'a capacitância da dupla camada',
          'a resistência da solução',
          'a frequência em que Z é mínimo',
        ],
        explanation: 'No circuito de Randles, o semicírculo tem diâmetro Rct; a altura do arco se relaciona com a capacitância da dupla camada e o deslocamento inicial com Rs.',
      },
    ];
  },
  'qui-quimica-eletroanalitica-eletrodos-modificados': () => [
    {
      type: 'mc',
      statement: 'Como uma monocamada automontada de alcanotióis se organiza sobre ouro?',
      correct: 'o enxofre se liga à superfície do ouro e as cadeias se empacotam por interações de van der Waals',
      wrong: [
        'as cadeias se ligam ao ouro por hidrogênio e o enxofre fica voltado para a solução',
        'o filme se forma apenas por evaporação a vácuo, sem ligação química',
        'a monocamada cresce em multicamadas ilimitadas por ligação iônica',
      ],
      explanation: 'O tiolato se quimissorve no ouro (Au–S) formando monocamada densa e ordenada; o grupo terminal é escolhido para controlar molhabilidade, carga e função.',
    },
    {
      type: 'tf',
      statement: 'Um mediador redox pode transferir elétrons entre o analito e o eletrodo, reduzindo o sobrepotencial necessário.',
      answer: true,
      explanation: 'O mediador se oxida/reduz no eletrodo e troca elétrons com o analito por meio de um caminho mais rápido, abaixando a barreira cinética efetiva.',
    },
  ],
  'qui-quimica-eletroanalitica-biossensores': ({ pick, decimal }) => {
    const slope = pick([2, 5]);
    const c1 = pick([0.2, 0.4]);
    const c2 = Math.round((c1 + pick([0.3, 0.6])) * 10) / 10;
    const i2 = Math.round(slope * c2 * 1000) / 1000;
    return [
      {
        type: 'numeric',
        statement: `Em um biossensor amperométrico, ${decimal(c1)} mmol/L de analito geram ${decimal(slope * c1)} µA e a resposta é linear. Qual é a corrente, em µA, para ${decimal(c2)} mmol/L?`,
        value: i2,
        explanation: `Sensibilidade = ${decimal(slope * c1)}/${decimal(c1)} = ${decimal(slope)} µA/(mmol/L); i = ${decimal(slope)} × ${decimal(c2)} = ${decimal(i2)} µA.`,
      },
      {
        type: 'mc',
        statement: 'No sensor de glicose, por que a oxidase de glicose é acoplada a um eletrodo amperométrico?',
        correct: 'a enzima gera H2O2 (ou mediador reduzido) em quantidade proporcional à glicose, e sua oxidação gera corrente mensurável',
        wrong: [
          'a enzima transfere elétrons diretamente ao eletrodo sem produto químico',
          'a glicose é oxidada direto no eletrodo sem participação da enzima',
          'o eletrodo mede o pH que a glicose produz ao se dissolver',
        ],
        explanation: 'Glicose + O2 → ácido glucônico + H2O2. O H2O2 é oxidado no eletrodo (ou um mediador é reduzido), e a corrente é proporcional à glicose consumida.',
      },
    ];
  },
  'qui-quimica-eletroanalitica-corrosao': () => [
    {
      type: 'mc',
      statement: 'Por que o zinco protege o ferro galvanizado mesmo quando o revestimento é riscado?',
      correct: 'o zinco, menos nobre, se oxida preferencialmente, atuando como ânodo sacrificial',
      wrong: [
        'o zinco forma uma camada isolante que veda o risco',
        'o ferro passa a ser o ânodo e se oxida mais rápido',
        'o zinco aumenta o potencial de redução do ferro',
      ],
      explanation: 'Com o zinco exposto, a pilha local faz o Zn (E° mais negativo) se oxidar no lugar do Fe, protegendo-o catodicamente; é a proteção sacrificial.',
    },
    {
      type: 'tf',
      statement: 'A passivação do aço inoxidável se deve ao filme de óxido de cromo, que reduz drasticamente a velocidade de corrosão.',
      answer: true,
      explanation: 'O cromo forma uma camada fina e aderente de óxido que isola o metal do meio, diminuindo a dissolução anódica; se o filme é destruído (cloretos, por exemplo), a corrosão localizada pode acelerar.',
    },
  ],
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
