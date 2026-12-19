// Química eletroanalítica (orderIndex 29).
const S = (id, name, description, order, prerequisites, concepts, extra = {}) => ({
  id, name, description, order, prerequisites, concepts, ...extra,
});

const P = 'qui-quimica-eletroanalitica';

export default {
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
        ['Processo reversível', 'par anódico/catódico com separação de 59/n mV e razão de correntes próxima de 1', 'pico único porque a reação é sempre irreversível'],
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
        ['Lei de Faraday', 'n mols de elétrons correspondem a Q = nF', 'Q = nF² porque a carga é o quadrado da constante'],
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
