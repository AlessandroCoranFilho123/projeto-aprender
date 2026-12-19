export default {
  discipline: 'physics',
  subject: 'eletromagnetismo-classico',
  orderIndex: 28,
  title: 'Eletromagnetismo clássico',
  description: 'Trilha universitária de eletromagnetismo: campos e potenciais, Gauss e Ampère, equações de Maxwell, ondas eletromagnéticas, gauges, multipolos, dielétricos, meios magnéticos, Poynting, momento do campo, tensor de Maxwell, indutância, condutores, radiação de dipolo e força de Lorentz.',
  context: 'Este tema consolida o eletromagnetismo clássico na forma vetorial e relativística, destacando as equações de Maxwell, a energia do campo e a radiação.',
  resources: [
    { title: 'Wikipédia — Eletromagnetismo', url: 'https://pt.wikipedia.org/wiki/Eletromagnetismo', kind: 'article' },
  ],
  skills: [
    {
      id: 'fis-eletromagnetismo-classico-campos-e-potenciais',
      name: 'Campos e potenciais',
      description: 'Relacionar campos elétrico e magnético aos potenciais escalar e vetor.',
      order: 201,
      prerequisites: [],
      concepts: [
        ['Campo elétrico', 'força por unidade de carga exercida em um ponto', 'energia potencial por unidade de carga armazenada no ponto'],
        ['Potencial elétrico', 'energia potencial por unidade de carga', 'campo elétrico multiplicado pela distância em qualquer direção'],
        ['Potencial vetor', 'campo vetorial cujo rotacional dá o campo magnético', 'campo escalar cujo gradiente dá o campo magnético'],
        ['Relação campo–potencial', '$\\vec{E} = -\\nabla \\phi - \\frac{\\partial \\vec{A}}{\\partial t}$', '$\\vec{E}$ é sempre o gradiente do potencial escalar, mesmo com campo magnético variável'],
      ],
      formulas: ['$\\vec{E} = -\\nabla \\phi - \\frac{\\partial \\vec{A}}{\\partial t}$', '$\\vec{B} = \\nabla \\times \\vec{A}$'],
      apps: ({ randint }) => {
        const q = randint(1, 5);
        const e = randint(2, 8);
        return [{
          type: 'numeric',
          statement: `Uma carga $q = ${q}$ C está em um ponto onde o campo elétrico vale $E = ${e}$ N/C. Calcule o módulo da força elétrica em newtons.`,
          value: q * e,
          explanation: `$F = qE = ${q} \\cdot ${e} = ${q * e}$ N.`,
        }, {
          type: 'numeric',
          statement: `A mesma carga $q = ${q}$ C atravessa uma diferença de potencial $\\Delta V = ${2 * e}$ V. Calcule o trabalho $W = q\\,\\Delta V$ em joules.`,
          value: 2 * q * e,
          explanation: `$W = q\\,\\Delta V = ${q} \\cdot ${2 * e} = ${2 * q * e}$ J.`,
        }, {
          type: 'mc',
          statement: 'A relação entre o potencial vetor e o campo magnético é:',
          correct: '$\\vec{B} = \\nabla \\times \\vec{A}$',
          wrong: [
            '$\\vec{B} = \\nabla \\cdot \\vec{A}$',
            '$\\vec{B} = -\\nabla \\phi$',
            '$\\vec{B} = \\frac{\\partial \\vec{A}}{\\partial t}$',
          ],
          explanation: 'O potencial vetor $\\vec A$ é definido de modo que seu rotacional dê $\\vec B$; $\\vec B$ é sempre solenoidal.',
        }];
      },
    },
    {
      id: 'fis-eletromagnetismo-classico-lei-de-gauss-e-ampere',
      name: 'Lei de Gauss e lei de Ampère',
      description: 'Aplicar as leis integrais de Gauss e Ampère–Maxwell com simetria.',
      order: 202,
      prerequisites: ['fis-eletromagnetismo-classico-campos-e-potenciais'],
      concepts: [
        ['Lei de Gauss', 'o fluxo de $\\vec{E}$ por uma superfície fechada é a carga interna dividida por $\\varepsilon_0$', 'o fluxo elétrico depende da carga externa à superfície'],
        ['Lei de Ampère', 'a circulação de $\\vec{B}$ é $\\mu_0$ vezes a corrente que atravessa a superfície, mais a corrente de deslocamento', 'a circulação magnética é nula sempre que há corrente'],
        ['Simetria de aplicação', 'superfícies gaussianas e amperianas são escolhidas para explorar a simetria do problema', 'a lei de Gauss só vale em esferas perfeitas'],
      ],
      formulas: ['$\\oint \\vec{E}\\cdot d\\vec{A} = \\frac{Q_{int}}{\\varepsilon_0}$', '$\\oint \\vec{B}\\cdot d\\vec{l} = \\mu_0 I + \\mu_0 \\varepsilon_0 \\frac{d\\Phi_E}{dt}$'],
      apps: ({ randint }) => {
        const q = randint(1, 9);
        return [{
          type: 'numeric',
          statement: `Uma superfície gaussiana fechada envolve uma carga de ${q} C. Se essa carga dobrar, por qual fator o fluxo elétrico através da superfície se multiplica?`,
          value: 2,
          explanation: 'O fluxo vale $Q_{int}/\\varepsilon_0$: dobrando a carga interna, o fluxo dobra.',
        }, {
          type: 'mc',
          statement: 'A lei de Gauss permite calcular o campo elétrico de forma simples quando:',
          correct: 'a distribuição de carga tem simetria esférica, cilíndrica ou plana',
          wrong: [
            'há cargas puntiformes em qualquer arranjo',
            'o campo elétrico é nulo em todo o espaço',
            'há correntes variáveis no tempo',
          ],
          explanation: 'A simetria permite tirar $\\vec E$ da integral $\\oint \\vec E \\cdot d\\vec A$ e usar apenas a carga interna.',
        }, {
          type: 'tf',
          statement: 'A lei de Ampère–Maxwell inclui a corrente de deslocamento, além da corrente de condução.',
          answer: true,
          explanation: 'O termo $\\mu_0\\varepsilon_0\\, d\\Phi_E/dt$ foi a correção de Maxwell que fecha a equação.',
        }];
      },
    },
    {
      id: 'fis-eletromagnetismo-classico-leis-de-maxwell',
      name: 'Leis de Maxwell',
      description: 'Interpretar as quatro equações de Maxwell e a corrente de deslocamento.',
      order: 301,
      prerequisites: ['fis-eletromagnetismo-classico-lei-de-gauss-e-ampere'],
      concepts: [
        ['Lei de Faraday–Lenz', 'a circulação do campo elétrico é o negativo da taxa de variação do fluxo magnético, com o sinal de Lenz', 'o campo elétrico induzido é proporcional ao fluxo magnético, sem derivada temporal'],
        ['Lei de Gauss magnética', 'não existem monopolos magnéticos, pois a divergência de $\\vec{B}$ é nula', 'o fluxo magnético por superfície fechada é proporcional à carga magnética interna'],
        ['Corrente de deslocamento', 'termo $\\varepsilon_0 \\frac{d\\Phi_E}{dt}$ que completa a lei de Ampère–Maxwell', 'corrente real de cargas que atravessa o dielétrico'],
        ['Estrutura das equações de Maxwell', 'quatro equações que relacionam campos e fontes e permitem ondas eletromagnéticas', 'duas equações apenas para campos estáticos'],
      ],
      formulas: ['$\\nabla \\cdot \\vec{E} = \\frac{\\rho}{\\varepsilon_0}$', '$\\nabla \\times \\vec{B} = \\mu_0 \\vec{J} + \\mu_0 \\varepsilon_0 \\frac{\\partial \\vec{E}}{\\partial t}$'],
      apps: ({ randint, pick }) => {
        const n = randint(1, 5);
        const dt = pick([1, 2, 4]);
        const slope = randint(1, 6);
        const dphi = slope * dt;
        return [{
          type: 'numeric',
          statement: `Uma bobina de $N = ${n}$ espiras sofre variação de fluxo $\\Delta \\Phi = ${dphi}$ Wb em $\\Delta t = ${dt}$ s. Calcule o módulo da força eletromotriz induzida em volts.`,
          value: n * slope,
          explanation: `$|\\varepsilon| = N \\frac{\\Delta \\Phi}{\\Delta t} = ${n} \\cdot \\frac{${dphi}}{${dt}} = ${n * slope}$ V.`,
        }, {
          type: 'numeric',
          statement: `Se a variação de fluxo dobrar ($\\Delta \\Phi = ${2 * dphi}$ Wb) no mesmo $\\Delta t = ${dt}$ s e com as mesmas ${n} espiras, calcule o novo módulo da fem induzida em volts.`,
          value: 2 * n * slope,
          explanation: `$|\\varepsilon| = N \\frac{\\Delta \\Phi}{\\Delta t} = ${n} \\cdot \\frac{${2 * dphi}}{${dt}} = ${2 * n * slope}$ V.`,
        }, {
          type: 'mc',
          statement: 'A corrente de deslocamento foi introduzida na lei de Ampère para:',
          correct: 'garantir a continuidade da corrente e permitir ondas eletromagnéticas',
          wrong: [
            'explicar a existência de monopolos magnéticos',
            'medir a carga estática de um capacitor',
            'substituir a lei de Faraday'
          ],
          explanation: 'Sem $\\varepsilon_0\\, d\\Phi_E/dt$ a lei falharia em capacitores em carga; com ela, Maxwell previu ondas eletromagnéticas.',
        }];
      },
    },
    {
      id: 'fis-eletromagnetismo-classico-equacao-de-onda-eletromagnetica',
      name: 'Equação de onda eletromagnética',
      description: 'Deduzir a equação de onda das equações de Maxwell e interpretar a velocidade da luz.',
      order: 302,
      prerequisites: ['fis-eletromagnetismo-classico-leis-de-maxwell'],
      concepts: [
        ['Equação de onda eletromagnética', 'derivada das equações de Maxwell no vácuo com $c = 1/\\sqrt{\\mu_0\\varepsilon_0}$', 'equação de difusão do calor para campos estáticos'],
        ['Relação entre frequência e comprimento de onda', '$c = \\lambda f$ para onda plana no vácuo', 'a velocidade da luz depende da amplitude do campo elétrico'],
        ['Transversalidade', 'campos $\\vec{E}$ e $\\vec{B}$ são perpendiculares à direção de propagação e entre si', 'campos $\\vec{E}$ e $\\vec{B}$ paralelos à direção de propagação'],
      ],
      formulas: ['$\\nabla^2 \\vec{E} = \\mu_0 \\varepsilon_0 \\frac{\\partial^2 \\vec{E}}{\\partial t^2}$', '$c = \\frac{1}{\\sqrt{\\mu_0 \\varepsilon_0}}$'],
      apps: ({ pick }) => {
        const lambda = pick([300, 150, 75, 60, 50]);
        const f = 300 / lambda;
        return [{
          type: 'numeric',
          statement: `Uma onda eletromagnética no vácuo tem comprimento de onda $\\lambda = ${lambda}$ m. Com $c = 3 \\times 10^8$ m/s, calcule a frequência em MHz.`,
          value: f,
          explanation: `$f = \\frac{c}{\\lambda} = \\frac{3 \\times 10^8}{${lambda}} = ${f} \\times 10^6$ Hz $= ${f}$ MHz.`,
        }, {
          type: 'numeric',
          statement: 'Se o comprimento de onda da mesma onda fosse reduzido à metade, qual seria a nova frequência em MHz?',
          value: 2 * f,
          explanation: `$f = c/\\lambda$: com $\\lambda$ pela metade, a frequência dobra: $2 \\cdot ${f} = ${2 * f}$ MHz.`,
        }, {
          type: 'mc',
          statement: 'No vácuo, a velocidade de uma onda eletromagnética:',
          correct: 'vale $1/\\sqrt{\\mu_0\\varepsilon_0} \\approx c$, independente da frequência',
          wrong: [
            'depende da amplitude do campo elétrico',
            'depende da frequência da onda',
            'é maior para ondas mais intensas',
          ],
          explanation: 'As equações de Maxwell no vácuo dão $c = 1/\\sqrt{\\mu_0\\varepsilon_0}$, constante para todas as frequências.',
        }];
      },
    },
    {
      id: 'fis-eletromagnetismo-classico-potenciais-e-gauge',
      name: 'Potenciais e transformações de gauge',
      description: 'Usar gauges de Coulomb e Lorentz e a invariância dos campos.',
      order: 303,
      prerequisites: ['fis-eletromagnetismo-classico-equacao-de-onda-eletromagnetica'],
      concepts: [
        ['Transformação de gauge', '$\\phi \\to \\phi - \\partial_t \\chi$ e $\\vec{A} \\to \\vec{A} + \\nabla \\chi$ deixam $\\vec{E}$ e $\\vec{B}$ invariantes', 'mudança de potencial que altera os campos físicos medidos'],
        ['Gauge de Coulomb', 'escolha em que $\\nabla \\cdot \\vec{A} = 0$', 'escolha em que o potencial escalar é nulo em todo o espaço'],
        ['Gauge de Lorentz', 'escolha em que $\\nabla \\cdot \\vec{A} + \\mu_0\\varepsilon_0 \\, \\partial_t \\phi = 0$', 'escolha em que os potenciais são sempre constantes'],
      ],
      formulas: ['$\\vec{A} \\to \\vec{A} + \\nabla \\chi, \\quad \\phi \\to \\phi - \\frac{\\partial \\chi}{\\partial t}$'],
      apps: ({ randint }) => {
        const a = randint(3, 9);
        const c = randint(1, 2);
        return [{
          type: 'numeric',
          statement: `Um potencial escalar $\\phi = ${a}$ V sofre uma transformação de gauge com $\\frac{\\partial \\chi}{\\partial t} = ${c}$ V. Calcule o novo potencial $\\phi' = \\phi - \\frac{\\partial \\chi}{\\partial t}$ em volts.`,
          value: a - c,
          explanation: `$\\phi' = ${a} - ${c} = ${a - c}$ V.`,
        }, {
          type: 'mc',
          statement: 'Uma transformação de gauge altera os potenciais e:',
          correct: 'deixa os campos $\\vec{E}$ e $\\vec{B}$ invariantes',
          wrong: [
            'altera também $\\vec{E}$ e $\\vec{B}$',
            'anula o campo magnético',
            'muda a carga elétrica total'
          ],
          explanation: 'As mudanças $\\phi - \\partial_t\\chi$ e $\\vec A + \\nabla\\chi$ se cancelam nas expressões dos campos físicos.',
        }, {
          type: 'tf',
          statement: 'No gauge de Coulomb, a divergência do potencial vetor é nula.',
          answer: true,
          explanation: 'O gauge de Coulomb impõe $\\nabla \\cdot \\vec A = 0$, útil em problemas magnetostáticos.',
        }];
      },
    },
    {
      id: 'fis-eletromagnetismo-classico-dipolos-e-multipolos',
      name: 'Dipolos e multipolos',
      description: 'Expandir potenciais em multipolos e tratar dipolos elétricos.',
      order: 304,
      prerequisites: ['fis-eletromagnetismo-classico-potenciais-e-gauge'],
      concepts: [
        ['Dipolo elétrico', 'par de cargas opostas separadas por uma distância que gera momento $\\vec{p} = q \\vec{d}$', 'carga total do sistema, que é sempre nula em um dipolo'],
        ['Expansão multipolar', 'aproximação do potencial por monopolo, dipolo, quadrupolo e ordens superiores', 'série que só vale para cargas puntiformes isoladas'],
        ['Momento de quadrupolo', 'termo que mede a anisotropia da distribuição de carga de segunda ordem', 'produto da carga total pela distância ao quadrado'],
      ],
      formulas: ['$\\phi(\\vec{r}) \\approx \\frac{1}{4\\pi\\varepsilon_0}\\left(\\frac{q}{r} + \\frac{\\vec{p}\\cdot \\hat{r}}{r^2} + \\dots\\right)$'],
      apps: ({ randint }) => {
        const p = randint(1, 6);
        const e = randint(1, 8);
        return [{
          type: 'numeric',
          statement: `Um dipolo de momento $p = ${p}$ C m está orientado perpendicularmente a um campo uniforme $E = ${e}$ N/C. Calcule o módulo do torque em N m.`,
          value: p * e,
          explanation: `$\\tau = pE \\sin 90^\\circ = ${p} \\cdot ${e} = ${p * e}$ N m.`,
        }, {
          type: 'numeric',
          statement: `Se a separação entre as cargas do dipolo dobrasse, mantendo a carga, por qual fator o módulo do torque no mesmo campo se multiplicaria?`,
          value: 2,
          explanation: '$p = q d$ dobra com $d$ dobrado; como $\\tau = pE$, o torque também dobra.',
        }, {
          type: 'mc',
          statement: 'O termo de monopolo é nulo para um dipolo puro porque:',
          correct: 'a carga total do dipolo é nula',
          wrong: [
            'o dipolo tem simetria esférica',
            'o potencial decai como $1/r^2$',
            'a distância entre as cargas é grande',
          ],
          explanation: 'A carga líquida $\\sum q_i = 0$ anula o termo $\\frac{1}{4\\pi\\varepsilon_0}\\frac{q}{r}$; sobra o termo de dipolo $\\propto 1/r^2$.',
        }];
      },
    },
    {
      id: 'fis-eletromagnetismo-classico-dieletricos-e-polarizacao',
      name: 'Dielétricos e polarização',
      description: 'Interpretar polarização, deslocamento elétrico e constante dielétrica.',
      order: 305,
      prerequisites: ['fis-eletromagnetismo-classico-dipolos-e-multipolos'],
      concepts: [
        ['Polarização elétrica', 'momento de dipolo por unidade de volume em um dielétrico', 'carga livre acumulada na superfície do condutor'],
        ['Deslocamento elétrico', '$\\vec{D} = \\varepsilon_0 \\vec{E} + \\vec{P}$', 'campo magnético induzido pela polarização'],
        ['Constante dielétrica', '$\\varepsilon_r$ que relaciona $\\vec{D}$ e $\\vec{E}$ em meio linear isotrópico', 'índice de refração elevado ao quadrado dividido pela permeabilidade'],
      ],
      formulas: ['$\\vec{D} = \\varepsilon_0 \\varepsilon_r \\vec{E}$', '$\\nabla \\cdot \\vec{D} = \\rho_{livre}$'],
      apps: ({ randint }) => {
        const er = randint(2, 5);
        const a = randint(1, 4);
        return [{
          type: 'numeric',
          statement: `Um capacitor plano tem área $A = ${a}$ m², separação $d = 1$ mm, dielétrico com $\\varepsilon_r = ${er}$ e $\\varepsilon_0 = 9 \\times 10^{-12}$ F/m. Calcule $C = \\varepsilon_0\\varepsilon_r A/d$ em pF.`,
          value: 9000 * er * a,
          explanation: `$C = \\frac{9 \\times 10^{-12} \\cdot ${er} \\cdot ${a}}{10^{-3}} = ${9000 * er * a} \\times 10^{-12}$ F $= ${9000 * er * a}$ pF.`,
        }, {
          type: 'mc',
          statement: 'O deslocamento elétrico $\\vec{D}$ depende diretamente:',
          correct: 'das cargas livres',
          wrong: [
            'apenas da polarização do meio',
            'apenas do campo magnético',
            'da magnetização do material',
          ],
          explanation: 'Pela lei de Gauss para $\\vec D$, $\\nabla \\cdot \\vec D = \\rho_{livre}$: a polarização já vem embutida na definição $\\vec D = \\varepsilon_0\\vec E + \\vec P$.',
        }, {
          type: 'tf',
          statement: 'Em um dielétrico linear, a polarização é proporcional ao campo elétrico aplicado.',
          answer: true,
          explanation: '$\\vec P = \\varepsilon_0 \\chi_e \\vec E$ em meio linear isotrópico, com $\\chi_e = \\varepsilon_r - 1$.',
        }];
      },
    },
    {
      id: 'fis-eletromagnetismo-classico-magnetismo-em-meios-materiais',
      name: 'Magnetismo em meios materiais',
      description: 'Relacionar magnetização, campo H e materiais ferromagnéticos.',
      order: 306,
      prerequisites: ['fis-eletromagnetismo-classico-dieletricos-e-polarizacao'],
      concepts: [
        ['Magnetização', 'momento magnético por unidade de volume', 'campo magnético externo dividido pela permeabilidade'],
        ['Campo magnético auxiliar', '$\\vec{H} = \\vec{B}/\\mu_0 - \\vec{M}$ que isola correntes livres', 'campo que substitui completamente o campo magnético em qualquer meio'],
        ['Material ferromagnético', 'material com magnetização espontânea e histerese abaixo da temperatura de Curie', 'material cuja magnetização é sempre proporcional ao campo aplicado sem memória'],
      ],
      formulas: ['$\\vec{B} = \\mu_0(\\vec{H} + \\vec{M})$', '$\\nabla \\times \\vec{H} = \\vec{J}_{livre}$'],
      apps: () => [{
        type: 'numeric',
        statement: 'Em um meio linear com permeabilidade relativa constante, se o campo $H$ dobra, por qual fator o campo $B$ se multiplica?',
        value: 2,
        explanation: 'Com $\\vec M = \\chi_m \\vec H$, $B = \\mu_0(1+\\chi_m)H$: $B$ é proporcional a $H$, então dobra junto.',
      }, {
        type: 'mc',
        statement: 'Materiais ferromagnéticos apresentam histerese porque:',
        correct: 'a magnetização depende da história do campo aplicado',
        wrong: [
          'a magnetização é sempre proporcional a $H$',
          'não respondem a campos externos',
          'têm permeabilidade relativa igual a 1',
        ],
        explanation: 'Domínios magnéticos e paredes de domínio guardam memória do campo aplicado, gerando o laço de histerese.',
      }, {
        type: 'tf',
        statement: 'O campo $\\vec{H}$ isola as correntes livres no magnetismo em meios materiais.',
        answer: true,
        explanation: '$\\nabla \\times \\vec H = \\vec J_{livre}$: as correntes de magnetização já estão incorporadas em $\\vec M$.',
      }],
    },
    {
      id: 'fis-eletromagnetismo-classico-vetor-de-poynting',
      name: 'Vetor de Poynting',
      description: 'Calcular fluxo e densidade de energia do campo eletromagnético.',
      order: 307,
      prerequisites: ['fis-eletromagnetismo-classico-magnetismo-em-meios-materiais'],
      concepts: [
        ['Vetor de Poynting', '$\\vec{S} = \\frac{1}{\\mu_0}\\vec{E} \\times \\vec{B}$ dá o fluxo de energia', 'densidade de energia armazenada no campo eletromagnético'],
        ['Densidade de energia', '$u = \\frac{\\varepsilon_0}{2}E^2 + \\frac{1}{2\\mu_0}B^2$', 'energia total transportada por unidade de área'],
        ['Conservação de energia eletromagnética', 'a variação de energia no volume mais o fluxo de Poynting é igual ao negativo do trabalho sobre cargas', 'a energia do campo não se conserva quando há ondas'],
      ],
      formulas: ['$\\vec{S} = \\frac{1}{\\mu_0}\\vec{E} \\times \\vec{B}$', '$\\frac{\\partial u}{\\partial t} + \\nabla \\cdot \\vec{S} = -\\vec{J}\\cdot \\vec{E}$'],
      apps: ({ randint }) => {
        const s = randint(1, 5);
        return [{
          type: 'numeric',
          statement: `Uma onda plana no vácuo tem amplitude $E = ${3000 * s}$ V/m. Com $c = 3 \\times 10^8$ m/s, calcule a amplitude de $B$ em microtesla ($\\mu$T).`,
          value: 10 * s,
          explanation: `$B = \\frac{E}{c} = \\frac{${3000 * s}}{3 \\times 10^8} = ${s} \\times 10^{-5}$ T $= ${10 * s}$ $\\mu$T.`,
        }, {
          type: 'numeric',
          statement: 'Se tanto $E$ quanto $B$ de uma onda dobram, por qual fator a magnitude do vetor de Poynting $|\\vec S| \\propto EB$ se multiplica?',
          value: 4,
          explanation: 'Com $E \\to 2E$ e $B \\to 2B$, $|S| \\to 2 \\cdot 2\\,|S| = 4\\,|S|$.',
        }, {
          type: 'mc',
          statement: 'O vetor de Poynting aponta na direção:',
          correct: 'de propagação da energia, dada por $\\vec{E} \\times \\vec{B}$',
          wrong: [
            'do campo elétrico',
            'oposta à propagação da energia',
            'do campo magnético',
          ],
          explanation: '$\\vec S = \\frac{1}{\\mu_0}\\vec E \\times \\vec B$: o produto vetorial é perpendicular a ambos os campos e dá o fluxo de energia.',
        }];
      },
    },
    {
      id: 'fis-eletromagnetismo-classico-momento-eletromagnetico-e-radiacao',
      name: 'Momento do campo e pressão de radiação',
      description: 'Relacionar densidade de momento, pressão de radiação e momento angular do campo.',
      order: 308,
      prerequisites: ['fis-eletromagnetismo-classico-vetor-de-poynting'],
      concepts: [
        ['Densidade de momento eletromagnético', '$\\vec{g} = \\varepsilon_0 \\vec{E} \\times \\vec{B}$', 'momento mecânico das cargas dividido pela velocidade'],
        ['Pressão de radiação', 'pressão exercida pela luz proporcional à intensidade dividida pela velocidade da luz', 'pressão nula porque a luz não tem momento'],
        ['Momento angular de campos', 'dado por $\\vec{r} \\times \\vec{g}$ integrado no volume', 'momento angular igual ao fluxo de energia'],
      ],
      formulas: ['$\\vec{g} = \\varepsilon_0 \\vec{E} \\times \\vec{B}$', '$p_{rad} = \\frac{I}{c}$'],
      apps: ({ randint }) => {
        const s = randint(1, 5);
        return [{
          type: 'numeric',
          statement: `Uma onda eletromagnética tem intensidade $I = ${3000 * s}$ W/m². Com $c = 3 \\times 10^8$ m/s, calcule a pressão de radiação em micropascal ($\\mu$Pa).`,
          value: 10 * s,
          explanation: `$p_{rad} = \\frac{I}{c} = \\frac{${3000 * s}}{3 \\times 10^8} = ${s} \\times 10^{-5}$ Pa $= ${10 * s}$ $\\mu$Pa.`,
        }, {
          type: 'numeric',
          statement: `Se a superfície for perfeitamente refletora, a pressão de radiação dobra em relação ao caso absorvedor. Para a mesma intensidade $I = ${3000 * s}$ W/m², calcule a pressão de radiação na reflexão em micropascal ($\\mu$Pa).`,
          value: 20 * s,
          explanation: `$p_{rad} = \\frac{2I}{c} = 2 \\cdot ${10 * s} = ${20 * s}$ $\\mu$Pa.`,
        }, {
          type: 'mc',
          statement: 'A pressão de radiação sobre uma superfície perfeitamente absorvedora, de intensidade $I$, vale:',
          correct: '$I/c$',
          wrong: ['$2I/c$', '$I c$', 'zero, pois a luz não tem momento'],
          explanation: 'A absorção transfere momento $I/c$ por unidade de tempo e área; na reflexão total é $2I/c$.',
        }];
      },
    },
    {
      id: 'fis-eletromagnetismo-classico-tensor-de-maxwell',
      name: 'Tensor de Maxwell',
      description: 'Reunir campos em forma covariante e reconhecer invariantes.',
      order: 309,
      prerequisites: ['fis-eletromagnetismo-classico-momento-eletromagnetico-e-radiacao'],
      concepts: [
        ['Tensor de Maxwell', 'tensor antissimétrico que reúne $\\vec{E}$ e $\\vec{B}$ de forma relativisticamente covariante', 'matriz de momentos de inércia do campo'],
        ['Tensor momento–energia do campo', '$T^{\\mu\\nu}$ que contém densidade de energia, fluxo e pressão do campo', 'tensor que contém apenas a carga elétrica'],
        ['Invariantes do campo', '$\\vec{E}\\cdot\\vec{B}$ e $E^2 - c^2 B^2$ são iguais em todo referencial inercial', 'a intensidade de $\\vec{E}$ é a mesma em todos os referenciais'],
      ],
      formulas: ['$F^{\\mu\\nu} = \\partial^\\mu A^\\nu - \\partial^\\nu A^\\mu$'],
      apps: () => [{
        type: 'numeric',
        statement: 'O tensor de Maxwell $F^{\\mu\\nu}$ é antissimétrico e tem índices $\\mu, \\nu \\in \\{0,1,2,3\\}$. Quantas componentes independentes ele tem?',
        value: 6,
        explanation: 'Em uma matriz $4 \\times 4$ antissimétrica, a diagonal é nula e sobram $\\frac{4 \\cdot 3}{2} = 6$ componentes independentes (3 de $\\vec E$ e 3 de $\\vec B$).',
      }, {
        type: 'mc',
        statement: 'Os invariantes do campo eletromagnético são:',
        correct: '$\\vec{E}\\cdot\\vec{B}$ e $E^2 - c^2 B^2$',
        wrong: [
          '$\\vec{E}\\cdot\\vec{B}$ e $E^2 + c^2 B^2$',
          'apenas $E^2$',
          'apenas $B^2$',
        ],
        explanation: 'Essas duas combinações são invariantes sob transformações de Lorentz e caracterizam o campo independentemente do referencial.',
      }, {
        type: 'tf',
        statement: 'Se $\\vec{E}\\cdot\\vec{B} = 0$ em um referencial inercial, o produto permanece nulo em todos os referenciais inerciais.',
        answer: true,
        explanation: 'Como $\\vec E\\cdot\\vec B$ é invariante de Lorentz, seu valor zero se preserva em qualquer referencial inercial.',
      }],
    },
    {
      id: 'fis-eletromagnetismo-classico-indutancia-e-circuitos-acoplados',
      name: 'Indutância e circuitos acoplados',
      description: 'Calcular indutância, indutância mútua e energia magnética.',
      order: 310,
      prerequisites: ['fis-eletromagnetismo-classico-tensor-de-maxwell'],
      concepts: [
        ['Indutância', 'razão entre o fluxo magnético concatenado e a corrente', 'energia dissipada em forma de calor no indutor'],
        ['Indutância mútua', 'fluxo em um circuito produzido pela corrente de outro dividido por essa corrente', 'capacitância compartilhada entre dois circuitos'],
        ['Energia magnética', '$U = \\frac{1}{2} L I^2$ armazenada no indutor', 'energia igual à tensão aplicada dividida pela corrente'],
      ],
      formulas: ['$U = \\frac{1}{2} L I^2$', '$\\varepsilon = -L \\frac{dI}{dt}$'],
      apps: ({ randint }) => {
        const l = 2 * randint(1, 5);
        const i = randint(1, 6);
        return [{
          type: 'numeric',
          statement: `Um indutor de $L = ${l}$ H conduz corrente $I = ${i}$ A. Calcule a energia magnética armazenada em joules.`,
          value: (l * i * i) / 2,
          explanation: `$U = \\frac{1}{2} L I^2 = \\frac{1}{2} \\cdot ${l} \\cdot ${i}^2 = ${(l * i * i) / 2}$ J.`,
        }, {
          type: 'numeric',
          statement: `Para o mesmo indutor ($L = ${l}$ H), se a corrente variar a $\\frac{dI}{dt} = ${i}$ A/s, calcule o módulo da fem autoinduzida $|\\varepsilon| = L\\frac{dI}{dt}$ em volts.`,
          value: l * i,
          explanation: `$|\\varepsilon| = L\\frac{dI}{dt} = ${l} \\cdot ${i} = ${l * i}$ V.`,
        }, {
          type: 'mc',
          statement: 'A indutância mútua entre dois circuitos depende:',
          correct: 'da geometria e da posição relativa dos circuitos',
          wrong: [
            'da corrente instantânea em cada circuito',
            'da resistência dos fios',
            'da tensão aplicada',
          ],
          explanation: '$M = \\Phi_{12}/I_1$ é uma propriedade geométrica do acoplamento (para meios lineares), não da corrente.',
        }];
      },
    },
    {
      id: 'fis-eletromagnetismo-classico-condutores-e-condicoes-de-contorno',
      name: 'Condutores e condições de contorno',
      description: 'Aplicar condições de contorno em condutores e efeito pelicular.',
      order: 311,
      prerequisites: ['fis-eletromagnetismo-classico-indutancia-e-circuitos-acoplados'],
      concepts: [
        ['Condição de contorno do condutor', 'componente tangencial de $\\vec{E}$ nula e campo elétrico normal proporcional à densidade superficial de carga', 'o campo elétrico dentro do condutor em equilíbrio é máximo'],
        ['Efeito pelicular', 'a corrente se concentra na superfície em altas frequências', 'a corrente se distribui uniformemente em qualquer frequência'],
        ['Blindagem eletrostática', 'cavidade em condutor isola o interior de campos externos em equilíbrio', 'cavidade condutora amplifica o campo externo'],
      ],
      formulas: ['$E_n = \\frac{\\sigma}{\\varepsilon_0}$', '$\\delta = \\sqrt{\\frac{2}{\\omega \\mu \\sigma}}$'],
      apps: ({ randint }) => {
        const c = randint(1, 9);
        const v = randint(1, 12);
        return [{
          type: 'numeric',
          statement: `Um capacitor de $C = ${c}$ $\\mu$F é carregado a $V = ${v}$ V. Calcule a carga armazenada em microcoulombs.`,
          value: c * v,
          explanation: `$Q = C V = ${c} \\cdot ${v} = ${c * v}$ $\\mu$C.`,
        }, {
          type: 'numeric',
          statement: `Se a tensão aplicada ao mesmo capacitor dobrar ($V = ${2 * v}$ V), qual será a nova carga armazenada em microcoulombs?`,
          value: 2 * c * v,
          explanation: `$Q' = C \\cdot ${2 * v} = ${2 * c * v}$ $\\mu$C, o dobro da anterior, pois $Q \\propto V$.`,
        }, {
          type: 'mc',
          statement: 'O efeito pelicular faz a corrente alternada:',
          correct: 'se concentrar junto à superfície em altas frequências',
          wrong: [
            'se distribuir uniformemente em qualquer frequência',
            'desaparecer em altas frequências',
            'fluir apenas no centro do condutor',
          ],
          explanation: 'Em alta frequência, a profundidade de penetração $\\delta = \\sqrt{2/(\\omega\\mu\\sigma)}$ fica pequena e a corrente se concentra na superfície.',
        }];
      },
    },
    {
      id: 'fis-eletromagnetismo-classico-radiacao-de-dipolo',
      name: 'Radiação de dipolo',
      description: 'Relacionar potência irradiada à frequência e ao momento de dipolo.',
      order: 312,
      prerequisites: ['fis-eletromagnetismo-classico-condutores-e-condicoes-de-contorno'],
      concepts: [
        ['Radiação de dipolo elétrico', 'potência irradiada proporcional ao quadrado do momento de dipolo e à quarta potência da frequência', 'potência irradiada independente da frequência'],
        ['Fórmula de Larmor', '$P = \\frac{q^2 a^2}{6\\pi\\varepsilon_0 c^3}$ para carga acelerada', 'potência proporcional à velocidade da carga'],
        ['Padrão de radiação', 'distribuição angular da potência irradiada, com nulo na direção do dipolo', 'distribuição isotrópica de um dipolo oscilante'],
      ],
      formulas: ['$P = \\frac{p_0^2 \\omega^4}{12\\pi\\varepsilon_0 c^3}$'],
      apps: ({ pick }) => {
        const m = pick([2, 3]);
        return [{
          type: 'numeric',
          statement: `A frequência de oscilação de um dipolo elétrico é multiplicada por ${m}. Por qual fator a potência irradiada se multiplica?`,
          value: m ** 4,
          explanation: `Como $P \\propto \\omega^4$, o fator é $${m}^4 = ${m ** 4}$.`,
        }, {
          type: 'numeric',
          statement: 'Se a frequência de oscilação do dipolo triplicar, por qual fator a potência irradiada se multiplica?',
          value: 81,
          explanation: `$P \\propto \\omega^4$, então o fator é $3^4 = 81$.`,
        }, {
          type: 'mc',
          statement: 'O padrão de radiação de um dipolo elétrico oscilante tem intensidade máxima:',
          correct: 'perpendicularmente ao eixo do dipolo',
          wrong: [
            'ao longo do eixo do dipolo',
            'de forma isotrópica em todas as direções',
            'apenas na direção do campo elétrico estático',
          ],
          explanation: 'A potência irradiada é proporcional a $\\sin^2\\theta$, com $\\theta$ medido em relação ao eixo do dipolo: é máxima em $\\theta = 90^\\circ$.',
        }];
      },
    },
    {
      id: 'fis-eletromagnetismo-classico-forca-de-lorentz-e-movimento',
      name: 'Força de Lorentz e movimento',
      description: 'Analisar movimento de cargas sob campos elétricos e magnéticos.',
      order: 313,
      prerequisites: ['fis-eletromagnetismo-classico-radiacao-de-dipolo'],
      concepts: [
        ['Força de Lorentz', '$\\vec{F} = q(\\vec{E} + \\vec{v}\\times\\vec{B})$', 'força igual a $q\\vec{E}$ mesmo com campo magnético'],
        ['Movimento circular magnético', 'carga em $\\vec{B}$ uniforme descreve hélice com raio $r = mv/(qB)$', 'carga em $\\vec{B}$ uniforme descreve parábola independente da velocidade'],
        ['Invariância da energia magnética', 'a força magnética é perpendicular à velocidade e não realiza trabalho', 'o campo magnético aumenta a energia cinética da carga'],
      ],
      formulas: ['$\\vec{F} = q(\\vec{E} + \\vec{v}\\times\\vec{B})$', '$r = \\frac{mv}{qB}$'],
      apps: ({ randint }) => {
        const q = randint(1, 4);
        const v = randint(1, 6);
        const b = randint(1, 5);
        return [{
          type: 'numeric',
          statement: `Uma carga $q = ${q}$ C se move com $v = ${v}$ m/s perpendicularmente a um campo $B = ${b}$ T. Calcule o módulo da força magnética em newtons.`,
          value: q * v * b,
          explanation: `$F = qvB = ${q} \\cdot ${v} \\cdot ${b} = ${q * v * b}$ N.`,
        }, {
          type: 'numeric',
          statement: `Agora a mesma carga $q = ${q}$ C, com massa $m = ${q * b}$ kg e velocidade $v = ${v}$ m/s, entra perpendicularmente ao mesmo campo $B = ${b}$ T. Calcule o raio da trajetória circular $r = \\frac{mv}{qB}$ em metros.`,
          value: v,
          explanation: `$r = \\frac{mv}{qB} = \\frac{${q * b} \\cdot ${v}}{${q} \\cdot ${b}} = ${v}$ m.`,
        }, {
          type: 'mc',
          statement: 'A força magnética sobre uma carga em movimento:',
          correct: 'é perpendicular à velocidade e não realiza trabalho',
          wrong: [
            'aumenta a energia cinética da carga',
            'é paralela à velocidade',
            'é sempre nula',
          ],
          explanation: '$\\vec F = q\\vec v \\times \\vec B$ é perpendicular a $\\vec v$, então $\\vec F \\cdot \\vec v = 0$ e a energia cinética não muda.',
        }];
      },
    },
  ],
};
