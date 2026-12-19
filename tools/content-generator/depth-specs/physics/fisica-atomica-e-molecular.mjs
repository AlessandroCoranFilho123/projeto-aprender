export default {
  discipline: 'physics',
  subject: 'fisica-atomica-e-molecular',
  orderIndex: 32,
  title: 'Física atômica e molecular',
  description: 'Trilha universitária de física atômica e molecular: espectros, momento angular, spin–órbita, estrutura fina e hiperfina, exclusão e configurações, Zeeman, Stark, transições e regras de seleção, largura de linha, espectroscopia laser, ligação química, orbitais moleculares, espectroscopia molecular, Lamb e resfriamento de átomos.',
  context: 'Este tema aplica a mecânica quântica a átomos e moléculas, ligando estrutura de níveis, espectroscopia e técnicas modernas de controle atômico.',
  resources: [
    { title: 'Wikipédia — Física atômica', url: 'https://pt.wikipedia.org/wiki/F%C3%ADsica_at%C3%B4mica', kind: 'article' },
  ],
  skills: [
    {
      id: 'fis-fisica-atomica-e-molecular-espectros-e-niveis',
      name: 'Espectros e níveis de energia',
      description: 'Relacionar linhas espectrais às transições entre níveis atômicos.',
      order: 201,
      prerequisites: [],
      concepts: [
        ['Espectro atômico', 'conjunto de frequências emitidas ou absorvidas em transições entre níveis', 'lista contínua de todas as frequências possíveis'],
        ['Nível de energia', 'autovalor da energia de um estado atômico estacionário', 'banda de energia permitida apenas para metais'],
        ['Transição atômica', 'mudança de estado com emissão ou absorção de fóton de energia igual à diferença', 'qualquer mudança de estado sem conservação de energia'],
      ],
      formulas: ['$h\\nu = E_i - E_f$'],
      apps: ({ pick }) => {
        const lambda = pick([248, 310, 620]);
        const e = 1240 / lambda;
        return [{
          type: 'numeric',
          statement: `Uma transição atômica emite luz de $\\lambda = ${lambda}$ nm. Com $hc = 1240$ eV nm, calcule a diferença de energia entre os níveis em eV.`,
          value: e,
          explanation: `$\\Delta E = \\frac{hc}{\\lambda} = \\frac{1240}{${lambda}} = ${e}$ eV.`,
        }, {
          type: 'numeric',
          statement: `Se a diferença de energia entre os níveis dobrasse, qual seria o novo comprimento de onda em nm (use $hc = 1240$ eV nm)?`,
          value: lambda / 2,
          explanation: `$\\lambda = \\frac{hc}{\\Delta E}$: dobrando $\\Delta E$, $\\lambda$ cai pela metade: $\\frac{${lambda}}{2} = ${lambda / 2}$ nm.`,
        }, {
          type: 'mc',
          statement: 'Cada linha do espectro atômico corresponde a:',
          correct: 'uma transição entre dois níveis, com $h\\nu = E_i - E_f$',
          wrong: [
            'uma frequência contínua sem relação com níveis',
            'a soma de todas as energias do átomo',
            'a massa do núcleo dividida por $h$',
          ],
          explanation: 'Os níveis são discretos; as linhas surgem das diferenças de energia entre eles.',
        }];
      },
    },
    {
      id: 'fis-fisica-atomica-e-molecular-momento-angular-atomico',
      name: 'Momento angular atômico',
      description: 'Combinar momentos orbitais e de spin e usar a notação de termos.',
      order: 202,
      prerequisites: ['fis-fisica-atomica-e-molecular-espectros-e-niveis'],
      concepts: [
        ['Momento angular orbital', 'quantizado com $L^2 = \\hbar^2 l(l+1)$', 'contínuo como na mecânica clássica'],
        ['Acoplamento LS', 'soma de momentos orbitais e de spin em $J = L + S$', 'produto escalar de $L$ e $S$ que nunca depende de $l$'],
        ['Termo espectroscópico', 'notação ${}^{2S+1}L_J$ que resume a configuração de momento angular', 'o número de elétrons do átomo dividido por dois'],
      ],
      formulas: ['$\\vec{J} = \\vec{L} + \\vec{S}$', '$|J| = \\hbar\\sqrt{j(j+1)}$'],
      apps: ({ randint }) => {
        const l = randint(1, 3);
        return [{
          type: 'numeric',
          statement: `Um elétron tem momento orbital $l = ${l}$ e spin $s = 1/2$, com $j = l + 1/2$. Quantos valores de $m_j$ existem nesse nível?`,
          value: 2 * l + 2,
          explanation: `Há $2j + 1 = 2\\left(${l} + \\frac{1}{2}\\right) + 1 = ${2 * l + 2}$ valores de $m_j$.`,
        }, {
          type: 'numeric',
          statement: `Para o mesmo $l = ${l}$, mas com $j = l - 1/2$, quantos valores de $m_j$ existem?`,
          value: 2 * l,
          explanation: `$2j + 1 = 2\\left(${l} - \\frac{1}{2}\\right) + 1 = ${2 * l}$ valores de $m_j$.`,
        }, {
          type: 'mc',
          statement: 'No acoplamento LS, o momento angular total $J$ assume:',
          correct: 'valores inteiros de $|L - S|$ até $L + S$',
          wrong: [
            'apenas o valor $J = L + S$',
            'valores de 0 até $L$',
            'apenas $J = L$',
          ],
          explanation: 'A soma vetorial de $\\vec L$ e $\\vec S$ permite $J = |L-S|, \\dots, L+S$.',
        }];
      },
    },
    {
      id: 'fis-fisica-atomica-e-molecular-acoplamento-spin-orbita',
      name: 'Acoplamento spin–órbita',
      description: 'Calcular o acoplamento entre spin e momento orbital.',
      order: 301,
      prerequisites: ['fis-fisica-atomica-e-molecular-momento-angular-atomico'],
      concepts: [
        ['Acoplamento spin–órbita', 'interação entre o momento magnético de spin e o campo magnético orbital', 'interação gravitacional entre o spin e a órbita do elétron'],
        ['Estrutura multipleta', 'separação dos níveis $J$ pela interação spin–órbita', 'o nível $J$ é sempre degenerado mesmo com spin–órbita'],
        ['Correção relativística', 'efeito da ordem de $\\alpha^2$ que desloca os níveis', 'efeito dominante da gravidade nuclear'],
      ],
      formulas: ['$\\Delta E_{SO} = \\xi(r)\\,\\vec{L}\\cdot\\vec{S}$', '$\\vec{L}\\cdot\\vec{S} = \\frac{1}{2}(J^2 - L^2 - S^2)$'],
      apps: () => [{
        type: 'numeric',
        statement: 'Para $l = 2$ e $s = 1/2$, calcule o valor máximo de $j = l + s$ como fração.',
        value: '5/2',
        explanation: '$j_{max} = 2 + \\frac{1}{2} = \\frac{5}{2}$.',
      }, {
        type: 'mc',
        statement: 'A estrutura multipleta dos níveis atômicos surge porque:',
        correct: 'a interação spin–órbita faz níveis com $J$ diferentes terem energias diferentes',
        wrong: [
          'todos os níveis com o mesmo $n$ têm a mesma energia sempre',
          'o spin nuclear domina a energia eletrônica',
          'a massa do elétron varia com $J$',
        ],
        explanation: '$\\Delta E_{SO} \\propto \\vec L \\cdot \\vec S = \\frac{1}{2}[J(J+1) - L(L+1) - S(S+1)]$, que depende de $J$.',
      }, {
        type: 'tf',
        statement: 'O acoplamento spin–órbita vem da interação do momento magnético de spin com o campo magnético associado ao movimento orbital.',
        answer: true,
        explanation: 'No referencial do elétron, o núcleo orbitando gera campo magnético que interage com o spin.',
      }],
    },
    {
      id: 'fis-fisica-atomica-e-molecular-estrutura-fina-e-hiperfina',
      name: 'Estrutura fina e hiperfina',
      description: 'Distinguir correções finas, hiperfinas e o acoplamento com o spin nuclear.',
      order: 302,
      prerequisites: ['fis-fisica-atomica-e-molecular-acoplamento-spin-orbita'],
      concepts: [
        ['Estrutura fina', 'correções relativística, spin–órbita e de Darwin da ordem de $\\alpha^2$', 'separação dos níveis devida apenas ao spin nuclear'],
        ['Estrutura hiperfina', 'interação entre momento magnético nuclear e campo eletrônico', 'separação devida à massa do elétron apenas'],
        ['Interação nuclear', 'acoplamento do spin nuclear $I$ com $J$ para formar $F$', 'momento angular total que ignora o spin nuclear'],
      ],
      formulas: ['$\\vec{F} = \\vec{J} + \\vec{I}$', '$\\Delta E_{hf} \\propto \\vec{I}\\cdot\\vec{J}$'],
      apps: () => [{
        type: 'numeric',
        statement: 'Para $J = 1$ e spin nuclear $I = 1/2$, quantos valores distintos de $F$ existem (de $|J-I|$ a $J+I$)?',
        value: 2,
        explanation: '$F$ pode ser $1/2$ ou $3/2$: dois valores, pois $F$ varia de $|J-I|$ a $J+I$ em passos de 1.',
      }, {
        type: 'mc',
        statement: 'A estrutura hiperfina é menor que a fina porque:',
        correct: 'envolve o momento magnético nuclear, cerca de mil vezes menor que o do elétron',
        wrong: [
          'depende apenas da gravidade',
          'não envolve spin',
          'é causada pela massa do elétron apenas',
        ],
        explanation: 'O magneton nuclear é $\\approx m_e/m_p$ vezes menor que o de Bohr, o que reduz a escala de energia hiperfina.',
      }, {
        type: 'tf',
        statement: 'A estrutura fina inclui as correções relativística, spin–órbita e de Darwin.',
        answer: true,
        explanation: 'As três correções são da ordem de $\\alpha^2$ em relação à energia de Bohr.',
      }],
    },
    {
      id: 'fis-fisica-atomica-e-molecular-principio-exclusao-e-configuracoes',
      name: 'Princípio de exclusão e configurações',
      description: 'Distribuir elétrons em orbitais com Pauli, Hund e camada de valência.',
      order: 303,
      prerequisites: ['fis-fisica-atomica-e-molecular-estrutura-fina-e-hiperfina'],
      concepts: [
        ['Princípio de exclusão de Pauli', 'dois férmions idênticos não ocupam o mesmo estado quântico completo', 'qualquer número de elétrons pode ocupar o mesmo orbital atômico'],
        ['Configuração eletrônica', 'distribuição dos elétrons nos orbitais respeitando Pauli e energia', 'ordem alfabética dos orbitais ocupados'],
        ['Regra de Hund', 'maximizar o spin total preenchendo orbitais degenerados com elétrons paralelos', 'minimizar o spin preenchendo primeiro com pares de spin opostos'],
        ['Camada de valência', 'elétrons mais externos que determinam propriedades químicas', 'elétrons do núcleo que participam das ligações'],
      ],
      apps: ({ randint }) => {
        const l = randint(0, 3);
        return [{
          type: 'numeric',
          statement: `Uma subcamada tem número quântico orbital $l = ${l}$. Qual é o número máximo de elétrons que ela pode acomodar?`,
          value: 2 * (2 * l + 1),
          explanation: `Há $2l + 1 = ${2 * l + 1}$ orbitais e cada um acomoda 2 elétrons: $2 \\cdot ${2 * l + 1} = ${2 * (2 * l + 1)}$.`,
        }, {
          type: 'numeric',
          statement: `Para o nível de número principal $n = ${l + 1}$, calcule a capacidade máxima da camada, $2n^2$.`,
          value: 2 * (l + 1) * (l + 1),
          explanation: `$2n^2 = 2 \\cdot ${l + 1}^2 = ${2 * (l + 1) * (l + 1)}$ elétrons.`,
        }, {
          type: 'mc',
          statement: 'A regra de Hund diz que, ao preencher orbitais degenerados:',
          correct: 'maximiza-se o spin total, colocando elétrons paralelos primeiro',
          wrong: [
            'preenche-se primeiro com pares de spins opostos',
            'minimiza-se o spin total',
            'preenche-se em ordem alfabética',
          ],
          explanation: 'Elétrons desemparelhados em orbitais distintos minimizam a repulsão coulombiana e maximizam $S$.',
        }];
      },
    },
    {
      id: 'fis-fisica-atomica-e-molecular-efeito-zeeman',
      name: 'Efeito Zeeman',
      description: 'Analisar o desdobramento de níveis em campo magnético.',
      order: 304,
      prerequisites: ['fis-fisica-atomica-e-molecular-principio-exclusao-e-configuracoes'],
      concepts: [
        ['Efeito Zeeman', 'desdobramento de níveis por campo magnético externo', 'deslocamento de níveis por pressão externa'],
        ['Fator de Landé', 'coeficiente $g_J$ que pondera o desdobramento pelo momento angular', 'constante que independe dos números quânticos'],
        ['Efeito Zeeman anômalo', 'desdobramento com mais componentes que o previsto clássico devido ao spin', 'desdobramento com exatamente três componentes em todo átomo'],
      ],
      formulas: ['$\\Delta E = m_J g_J \\mu_B B$', '$g_J = 1 + \\frac{J(J+1) + S(S+1) - L(L+1)}{2J(J+1)}$'],
      apps: () => [{
        type: 'numeric',
        statement: 'Com $m_J = 2$, $g_J = 1$ e $B = 1$ T, calcule o desdobramento Zeeman $\\Delta E = m_J g_J \\mu_B B$ em $\\mu$eV (use $\\mu_B = 57{,}9$ $\\mu$eV/T).',
        value: 115.8,
        explanation: '$\\Delta E = 2 \\cdot 1 \\cdot 57{,}9 \\cdot 1 = 115{,}8$ $\\mu$eV.',
      }, {
        type: 'mc',
        statement: 'O efeito Zeeman anômalo apresenta mais componentes que o previsto classicamente porque:',
        correct: 'o spin contribui com fator de Landé $g_J$ diferente de 1',
        wrong: [
          'não há campo magnético',
          'a carga do elétron varia',
          'o núcleo tem carga negativa',
        ],
        explanation: 'O acoplamento do spin ao campo magnético (com $g \\approx 2$) gera o padrão anômalo de linhas.',
      }, {
        type: 'tf',
        statement: 'O fator de Landé $g_J$ depende de $J$, $L$ e $S$.',
        answer: true,
        explanation: 'A fórmula de Landé mostrada na skill depende explicitamente dos três números quânticos.',
      }],
    },
    {
      id: 'fis-fisica-atomica-e-molecular-efeito-stark',
      name: 'Efeito Stark',
      description: 'Analisar desdobramento de níveis em campo elétrico.',
      order: 305,
      prerequisites: ['fis-fisica-atomica-e-molecular-efeito-zeeman'],
      concepts: [
        ['Efeito Stark', 'desdobramento de níveis por campo elétrico externo', 'desdobramento por campo magnético externo'],
        ['Efeito Stark linear', 'desdobramento proporcional ao campo em átomos com degenerescência de hidrogênio', 'desdobramento quadrático em qualquer átomo'],
        ['Efeito Stark quadrático', 'desdobramento proporcional ao quadrado do campo em átomos sem dipolo permanente', 'deslocamento independente do campo elétrico'],
      ],
      formulas: ['$\\Delta E \\approx -\\frac{1}{2}\\alpha_S E^2$'],
      apps: () => [{
        type: 'numeric',
        statement: 'No efeito Stark quadrático, $\\Delta E \\propto E^2$. Se o campo elétrico dobra, por qual fator o desdobramento se multiplica?',
        value: 4,
        explanation: '$(2E)^2 = 4E^2$: o desdobramento quadruplica.',
      }, {
        type: 'mc',
        statement: 'O efeito Stark linear aparece em átomos:',
        correct: 'com degenerescência, como o hidrogênio em $n \\ge 2$',
        wrong: [
          'sem nenhuma degenerescência',
          'apenas em metais',
          'apenas em núcleos atômicos',
        ],
        explanation: 'Sem dipolo permanente (átomos não degenerados), a primeira ordem se anula e sobra o termo quadrático; no hidrogênio a degenerescência permite o linear.',
      }, {
        type: 'tf',
        statement: 'O efeito Stark quadrático é proporcional ao quadrado do campo elétrico.',
        answer: true,
        explanation: '$\\Delta E \\approx -\\frac{1}{2}\\alpha_S E^2$: a primeira correção não nula em átomos sem dipolo é quadrática.',
      }],
    },
    {
      id: 'fis-fisica-atomica-e-molecular-transicoes-radiativas-e-regras-de-selecao',
      name: 'Transições radiativas e regras de seleção',
      description: 'Aplicar regras de seleção e coeficientes de Einstein.',
      order: 306,
      prerequisites: ['fis-fisica-atomica-e-molecular-efeito-stark'],
      concepts: [
        ['Regras de seleção de dipolo', '$\\Delta l = \\pm 1$ e $\\Delta m = 0, \\pm 1$ para transições de dipolo elétrico', '$\\Delta l = 0$ permitido para qualquer transição de dipolo'],
        ['Emissão espontânea', 'decaimento radiativo sem fóton externo estimulando', 'emissão que exige um fóton incidente para ocorrer'],
        ['Coeficientes de Einstein', '$A$ e $B$ relacionam emissão espontânea, estimulada e absorção', 'coeficientes que medem apenas a energia do fóton'],
      ],
      formulas: ['$h\\nu = E_2 - E_1$'],
      apps: () => [{
        type: 'numeric',
        statement: 'No hidrogênio, a transição $n = 2 \\to n = 1$ tem $h\\nu = E_2 - E_1 = -3{,}4 - (-13{,}6)$ eV. Calcule a energia do fóton emitido em eV.',
        value: 10.2,
        explanation: '$h\\nu = -3{,}4 + 13{,}6 = 10{,}2$ eV.',
      }, {
        type: 'mc',
        statement: 'A emissão espontânea ocorre:',
        correct: 'sem fóton externo estimulando o decaimento',
        wrong: [
          'somente com um fóton incidente',
          'apenas por colisão atômica',
          'apenas acima de 10 eV',
        ],
        explanation: 'Flutuações do vácuo do campo eletromagnético induzem a emissão espontânea (coeficiente $A$ de Einstein).',
      }, {
        type: 'tf',
        statement: 'As regras de seleção de dipolo elétrico exigem $\\Delta l = \\pm 1$.',
        answer: true,
        explanation: 'O elemento de matriz de dipolo é não nulo apenas entre estados com paridade oposta, o que, para um elétron, implica $\\Delta l = \\pm 1$.',
      }],
    },
    {
      id: 'fis-fisica-atomica-e-molecular-largura-de-linha',
      name: 'Largura de linha',
      description: 'Relacionar vida média e mecanismos de alargamento espectral.',
      order: 307,
      prerequisites: ['fis-fisica-atomica-e-molecular-transicoes-radiativas-e-regras-de-selecao'],
      concepts: [
        ['Largura natural', 'alargamento pela vida finita do estado excitado relacionada pela incerteza energia–tempo', 'largura devida ao tamanho físico do átomo'],
        ['Alargamento Doppler', 'alargamento pela distribuição de velocidades dos átomos', 'alargamento causado apenas por campos magnéticos'],
        ['Alargamento por colisões', 'alargamento devido a colisões que interrompem a coerência', 'alargamento que independe da pressão do gás'],
      ],
      formulas: ['$\\Delta E \\, \\Delta t \\approx \\hbar$', '$\\Gamma = \\frac{\\hbar}{\\tau}$'],
      apps: ({ pick }) => {
        const tau = pick([1, 2, 4]);
        return [{
          type: 'numeric',
          statement: `Um estado excitado tem vida média $\\tau = ${tau}$ ns. Calcule a largura natural $\\Gamma$ em unidades de $\\hbar$/ns.`,
          value: `1/${tau}`,
          explanation: `$\\Gamma = \\frac{\\hbar}{\\tau}$, logo em unidades de $\\hbar$/ns vale $\\frac{1}{${tau}}$.`,
        }, {
          type: 'numeric',
          statement: `Se a vida média fosse o dobro (${2 * tau} ns), qual seria a largura natural em unidades de $\\hbar$/ns (fração irredutível)?`,
          value: `1/${2 * tau}`,
          explanation: `$\\Gamma = \\frac{\\hbar}{${2 * tau}\\,ns} = \\frac{1}{${2 * tau}} \\hbar/ns$.`,
        }, {
          type: 'mc',
          statement: 'O alargamento Doppler de uma linha espectral vem:',
          correct: 'da distribuição de velocidades dos átomos',
          wrong: [
            'dos campos magnéticos externos',
            'da largura da fenda do espectrômetro',
            'do tamanho finito do átomo',
          ],
          explanation: 'Átomos com velocidades diferentes veem a frequência deslocada (efeito Doppler), alargando a linha observada.',
        }];
      },
    },
    {
      id: 'fis-fisica-atomica-e-molecular-espectroscopia-laser',
      name: 'Espectroscopia a laser',
      description: 'Interpretar técnicas laser, saturação e espectroscopia sem Doppler.',
      order: 308,
      prerequisites: ['fis-fisica-atomica-e-molecular-largura-de-linha'],
      concepts: [
        ['Espectroscopia a laser', 'uso de lasers estreitos para resolver transições atômicas', 'uso de luz branca para medir cada transição individualmente'],
        ['Saturação de transição', 'intensidade alta iguala populações e alarga a linha', 'intensidade alta aumenta indefinidamente a absorção'],
        ['Espectroscopia de absorção saturada', 'técnica que elimina o alargamento Doppler usando feixes contrapropagantes', 'técnica que aumenta o alargamento Doppler para medir melhor'],
      ],
      apps: () => [{
        type: 'mc',
        statement: 'A espectroscopia de absorção saturada elimina o alargamento Doppler usando:',
        correct: 'dois feixes contrapropagantes (bomba e sonda)',
        wrong: [
          'um campo magnético muito forte',
          'um único feixe contínuo de luz branca',
          'um filtro de cor na saída do laser',
        ],
        explanation: 'Átomos ressonantes com a bomba têm a velocidade seletada; a sonda contrapropagante mede a linha sem Doppler em primeira ordem.',
      }, {
        type: 'tf',
        statement: 'Na saturação, a intensidade alta iguala as populações dos níveis envolvidos.',
        answer: true,
        explanation: 'Com taxa de excitação comparável à de decaimento, $N_2 \\approx N_1$ e a absorção satura.',
      }],
    },
    {
      id: 'fis-fisica-atomica-e-molecular-ligacao-quimica-molecular',
      name: 'Ligação química molecular',
      description: 'Distinguir ligações covalente e iônica e calcular ordem de ligação.',
      order: 309,
      prerequisites: ['fis-fisica-atomica-e-molecular-espectroscopia-laser'],
      concepts: [
        ['Ligação covalente', 'compartilhamento de elétrons entre núcleos que reduz a energia do sistema', 'transferência total de elétrons com íons sempre formados'],
        ['Ligação iônica', 'atração eletrostática entre íons formados por transferência de carga', 'compartilhamento igual de elétrons entre dois átomos'],
        ['Ordem de ligação', 'diferença entre elétrons ligantes e antiligantes dividida por dois', 'número total de elétrons da molécula'],
      ],
      formulas: ['$BO = \\frac{N_{lig} - N_{antilig}}{2}$'],
      apps: ({ pick }) => {
        const [lig, anti] = pick([[8, 2], [8, 4], [2, 0], [2, 2], [6, 2]]);
        return [{
          type: 'numeric',
          statement: `Uma molécula diatômica tem ${lig} elétrons em orbitais ligantes e ${anti} em antiligantes. Calcule a ordem de ligação.`,
          value: (lig - anti) / 2,
          explanation: `$BO = \\frac{${lig} - ${anti}}{2} = ${(lig - anti) / 2}$.`,
        }, {
          type: 'numeric',
          statement: `Se dois elétrons fossem adicionados a orbitais ligantes da mesma molécula, qual seria a nova ordem de ligação?`,
          value: (lig - anti) / 2 + 1,
          explanation: `$BO' = \\frac{(${lig} + 2) - ${anti}}{2} = ${(lig - anti) / 2} + 1 = ${(lig - anti) / 2 + 1}$.`,
        }, {
          type: 'mc',
          statement: 'Uma ligação covalente se caracteriza por:',
          correct: 'compartilhamento de elétrons que reduz a energia do sistema',
          wrong: [
            'transferência total de elétrons entre os átomos',
            'atração entre íons de cargas opostas',
            'doação de prótons entre núcleos',
          ],
          explanation: 'Na covalência, os elétrons são compartilhados entre os núcleos, formando densidade eletrônica que os atrai.',
        }];
      },
    },
    {
      id: 'fis-fisica-atomica-e-molecular-orbitais-moleculares',
      name: 'Orbitais moleculares',
      description: 'Construir orbitais moleculares por combinação linear de orbitais atômicos.',
      order: 310,
      prerequisites: ['fis-fisica-atomica-e-molecular-ligacao-quimica-molecular'],
      concepts: [
        ['Orbital molecular', 'combinação linear de orbitais atômicos que descreve elétrons na molécula', 'orbital atômico isolado que não se combina'],
        ['Combinação linear de orbitais atômicos', 'método de construção de orbitais moleculares pela soma e subtração de orbitais atômicos', 'soma de funções de onda que não respeita simetria'],
        ['Orbital antiligante', 'combinação com plano nodal entre os núcleos que eleva a energia', 'combinação que sempre estabiliza a molécula'],
      ],
      formulas: ['$\\psi_{MO} = \\sum_i c_i \\phi_i$'],
      apps: () => [{
        type: 'numeric',
        statement: 'Quatro orbitais atômicos se combinam para formar a estrutura molecular. Quantos orbitais moleculares resultam?',
        value: 4,
        explanation: 'A combinação linear de $N$ orbitais atômicos gera exatamente $N$ orbitais moleculares.',
      }, {
        type: 'mc',
        statement: 'Um orbital antiligante caracteriza-se por:',
        correct: 'ter um plano nodal entre os núcleos e energia maior que o ligante',
        wrong: [
          'ter energia menor que o ligante',
          'ter a mesma energia do ligante',
          'concentrar densidade máxima entre os núcleos',
        ],
        explanation: 'A subtração de orbitais cria nó entre os núcleos, reduzindo a densidade ligante e elevando a energia.',
      }, {
        type: 'tf',
        statement: 'Na combinação linear de orbitais atômicos, a soma dos quadrados dos coeficientes é fixada pela normalização.',
        answer: true,
        explanation: '$\\langle\\psi|\\psi\\rangle = \\sum_i |c_i|^2 = 1$ para orbitais atômicos ortonormais.',
      }],
    },
    {
      id: 'fis-fisica-atomica-e-molecular-espectroscopia-molecular',
      name: 'Espectroscopia molecular',
      description: 'Interpretar níveis rotacionais, vibracionais e transições rovibracionais.',
      order: 311,
      prerequisites: ['fis-fisica-atomica-e-molecular-orbitais-moleculares'],
      concepts: [
        ['Rotação molecular', 'níveis de energia $E_J = B J(J+1)$ que descrevem a rotação rígida', 'níveis contínuos de energia de rotação'],
        ['Vibração molecular', 'modos harmônicos com níveis igualmente espaçados', 'níveis de energia contínuos para qualquer molécula'],
        ['Transição rovibracional', 'transição que combina mudança vibracional e rotacional', 'transição que só muda a orientação nuclear sem energia'],
      ],
      formulas: ['$E_J = \\frac{\\hbar^2}{2I} J(J+1)$', '$E_v = \\hbar\\omega\\left(v + \\frac{1}{2}\\right)$'],
      apps: ({ randint }) => {
        const j = randint(0, 4);
        return [{
          type: 'numeric',
          statement: `Em uma transição rotacional $J \\to J+1$ com $J = ${j}$, calcule a energia da transição em unidades da constante rotacional $B$.`,
          value: 2 * (j + 1),
          explanation: `$\\Delta E = B[(J+1)(J+2) - J(J+1)] = 2B(J+1) = 2 \\cdot ${j + 1} = ${2 * (j + 1)}$ em unidades de $B$.`,
        }, {
          type: 'numeric',
          statement: `Calcule a energia rotacional $E_J$ em unidades da constante rotacional $B$, isto é, $J(J+1)$, para $J = ${j}$.`,
          value: j * (j + 1),
          explanation: `$E_J/B = J(J+1) = ${j} \\cdot ${j + 1} = ${j * (j + 1)}$.`,
        }, {
          type: 'mc',
          statement: 'O espectro ro-vibracional de uma molécula diatômica aparece tipicamente:',
          correct: 'no infravermelho, com ramos P e R em torno da transição vibracional',
          wrong: [
            'no raio X duro apenas',
            'em micro-ondas como uma linha única',
            'no ultravioleta sem estrutura',
          ],
          explanation: 'A transição vibracional carrega a estrutura rotacional: $\\Delta J = \\pm 1$ gera os ramos P e R.',
        }];
      },
    },
    {
      id: 'fis-fisica-atomica-e-molecular-deslocamento-lamb-e-qed',
      name: 'Deslocamento de Lamb e QED',
      description: 'Explicar como correções de eletrodinâmica quântica removem degenerescências.',
      order: 312,
      prerequisites: ['fis-fisica-atomica-e-molecular-espectroscopia-molecular'],
      concepts: [
        ['Deslocamento de Lamb', 'diferença entre os níveis $2S_{1/2}$ e $2P_{1/2}$ devida à QED', 'deslocamento causado apenas pela gravidade nuclear'],
        ['Correções de QED', 'flutuações do vácuo e correções radiativas aos níveis', 'correções clássicas do campo eletrostático sem vácuo'],
        ['Estrutura de níveis do hidrogênio', 'correções finas, hiperfinas e Lamb removem degenerescências', 'todos os níveis de mesmo $n$ com diferentes $l$ têm sempre a mesma energia'],
      ],
      formulas: ['$E_{2S_{1/2}} \\neq E_{2P_{1/2}}$'],
      apps: () => [{
        type: 'numeric',
        statement: 'O deslocamento de Lamb do hidrogênio vale cerca de 1058 MHz. Calcule esse valor em GHz.',
        value: 1.058,
        explanation: '$1058$ MHz $= 1{,}058$ GHz.',
      }, {
        type: 'mc',
        statement: 'O deslocamento de Lamb remove a degenerescência entre:',
        correct: 'os níveis $2S_{1/2}$ e $2P_{1/2}$',
        wrong: [
          'dois estados idênticos $2S_{1/2}$',
          'níveis de $n$ diferentes apenas',
          'spin up e spin down do elétron no mesmo orbital'
        ],
        explanation: 'Correções de QED deslocam $2S_{1/2}$ em relação a $2P_{1/2}$, que seriam degenerados na teoria de Dirac.',
      }, {
        type: 'tf',
        statement: 'As correções de QED incluem flutuações do vácuo e correções radiativas.',
        answer: true,
        explanation: 'O deslocamento de Lamb é um dos efeitos mais diretos dessas correções, medidas com precisão.',
      }],
    },
    {
      id: 'fis-fisica-atomica-e-molecular-resfriamento-e-armadilhas-atomica',
      name: 'Resfriamento e armadilhas atômicas',
      description: 'Explicar resfriamento Doppler, armadilha magneto-óptica e condensados.',
      order: 313,
      prerequisites: ['fis-fisica-atomica-e-molecular-deslocamento-lamb-e-qed'],
      concepts: [
        ['Resfriamento Doppler', 'resfriamento por absorção de luz deslocada contra átomos que se aproximam', 'aquecimento por luz ressonante que aumenta a velocidade'],
        ['Armadilha magneto-óptica', 'combinação de campos magnéticos e lasers que resfria e confina átomos', 'campo elétrico estático que acelera os átomos'],
        ['Condensado de Bose–Einstein atômico', 'gás bosônico resfriado abaixo da temperatura crítica em que muitos átomos ocupam o estado fundamental', 'átomo único em estado excitado mantido por lasers'],
      ],
      apps: () => [{
        type: 'mc',
        statement: 'No resfriamento Doppler, os átomos absorvem luz:',
        correct: 'deslocada para o vermelho em relação à transição, quando se aproximam do feixe',
        wrong: [
          'ressonante em qualquer direção, sempre',
          'com frequência acima da transição sempre',
          'apenas na direção do movimento',
        ],
        explanation: 'Por efeito Doppler, átomos que se movem contra o feixe veem a luz mais próxima da ressonância e são freados ao absorvê-la.',
      }, {
        type: 'tf',
        statement: 'Em uma armadilha magneto-óptica, lasers resfriam e um gradiente de campo magnético confina os átomos.',
        answer: true,
        explanation: 'A combinação de pressão de radiação seletiva com o efeito Zeeman num gradiente de campo produz resfriamento e aprisionamento.',
      }],
    },
  ],
};
