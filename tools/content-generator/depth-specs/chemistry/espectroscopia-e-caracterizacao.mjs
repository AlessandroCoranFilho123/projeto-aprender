// Espectroscopia e caracterização (orderIndex 30).
const S = (id, name, description, order, prerequisites, concepts, extra = {}) => ({
  id, name, description, order, prerequisites, concepts, ...extra,
});

const P = 'qui-espectroscopia-e-caracterizacao';

export default {
  discipline: 'chemistry',
  subject: 'espectroscopia-e-caracterizacao',
  orderIndex: 30,
  title: 'Espectroscopia e caracterização de moléculas e materiais',
  description: 'Trilha completa de caracterização: interação radiação-matéria, UV-Vis, IV, Raman, fluorescência, RMN 1D e 2D, massas, DRX, XPS e métodos atômicos.',
  context: 'Este tema reúne as principais técnicas espectroscópicas e de difração usadas para identificar, quantificar e caracterizar substâncias.',
  resources: [
    { title: 'Wikipédia — Espectroscopia', url: 'https://pt.wikipedia.org/wiki/Espectroscopia', kind: 'article' },
  ],
  skills: [
    S(`${P}-interacao-radiacao`, 'Interação radiação-matéria',
      'Relacionar absorção, emissão e energia do fóton.',
      201, [], [
        ['Absorção', 'transição entre estados cuja energia do fóton iguala ΔE', 'emissão de fóton com energia maior que a transição'],
        ['Emissão', 'decaimento de estado excitado com liberação de fóton', 'absorção de energia que leva a estado excitado'],
        ['Comprimento de onda e energia', 'E = hc/λ: menor comprimento de onda corresponde a maior energia', 'energia independente do comprimento de onda'],
        ['Espectro eletromagnético', 'ordenação das regiões de raios gama a rádio por frequência e comprimento de onda', 'regiões sem relação com a energia do fóton'],
      ], {
        formulas: ['$E = \\frac{hc}{\\lambda}$'],
      }),
    S(`${P}-beer-lambert`, 'Lei de Beer-Lambert',
      'Aplicar absorbância, transmitância e absortividade.',
      211, [`${P}-interacao-radiacao`], [
        ['Lei de Beer-Lambert', 'A = ε b c, com absorbância proporcional à concentração e ao caminho óptico', 'A = ε c/b porque o caminho óptico divide a absorbância'],
        ['Absorbância', 'A = -log(I/I0), grandeza adimensional', 'igual à transmitância percentual'],
        ['Transmitância', 'T = I/I0, fração da luz que atravessa a amostra', 'logaritmo negativo da absorbância'],
        ['Absortividade molar', 'ε, característica do analito no solvente e no comprimento de onda', 'constante universal independente de solvente e λ'],
      ], {
        formulas: ['$A = \\varepsilon b c$', '$A = -\\log T$'],
        apps: ({ randint, pick, decimal }) => {
          const eps = randint(1, 5) * 1000;
          const c = pick([0.001, 0.002, 0.005]);
          const A = Math.round(eps * 1 * c * 1000) / 1000;
          return [{
            type: 'numeric',
            statement: `Uma solução de concentração ${decimal(c)} mol/L tem absortividade molar ${eps} L/(mol·cm) e caminho óptico de 1,00 cm. Qual é a absorbância?`,
            value: A,
            explanation: `A = ε b c = ${eps} × 1,00 × ${decimal(c)} = ${decimal(A)}.`,
          }];
        },
      }),
    S(`${P}-uv-vis`, 'Espectroscopia UV-Vis',
      'Interpretar transições eletrônicas e cromóforos.',
      301, [`${P}-beer-lambert`], [
        ['Transições eletrônicas', 'absorções de elétrons pi, n ou d entre orbitais', 'transições apenas vibracionais no ultravioleta'],
        ['Cromóforo', 'grupo que absorve luz na região UV-Vis', 'grupo que não absorve luz mas sempre emite no infravermelho'],
        ['Auxocromo', 'grupo que desloca ou intensifica a absorção do cromóforo', 'átomo que apaga toda a absorção do cromóforo'],
        ['Deslocamento hipsocrômico', 'deslocamento da absorção para menor comprimento de onda', 'deslocamento para maior comprimento de onda'],
      ]),
    S(`${P}-infravermelho`, 'Espectroscopia no infravermelho',
      'Identificar grupos funcionais e modos vibracionais.',
      311, [`${P}-uv-vis`], [
        ['Número de onda', 'ν̄ = 1/λ em cm^-1, proporcional à energia', 'igual ao comprimento de onda em nm'],
        ['Modos normais', '3N - 6 vibrações para molécula não linear e 3N - 5 para linear', '3N vibrações sempre, inclusive para moléculas não lineares'],
        ['Absorção no infravermelho', 'requer mudança do momento de dipolo', 'requer apenas mudança de polarizabilidade'],
        ['Regiões do IV', 'grupos funcionais de 4000 a 1500 cm^-1 e impressão digital abaixo de 1500 cm^-1', 'toda a molécula absorve em uma única banda'],
      ], {
        apps: ({ randint }) => {
          const N = randint(2, 8);
          const modos = 3 * N - 6;
          return [{
            type: 'numeric',
            statement: `Quantos modos vibracionais normais tem uma molécula não linear com ${N} átomos?`,
            value: modos,
            explanation: `Para molécula não linear: 3N - 6 = 3 × ${N} - 6 = ${modos}.`,
          }];
        },
      }),
    S(`${P}-raman`, 'Espalhamento Raman',
      'Distinguir espalhamento Stokes, anti-Stokes e regras de seleção.',
      321, [`${P}-infravermelho`], [
        ['Espalhamento Raman', 'desvio de frequência por troca de energia vibracional com a molécula', 'absorção direta de fóton com a mesma energia do infravermelho'],
        ['Espalhamento Stokes', 'fóton espalhado com energia menor que a incidente', 'fóton espalhado com energia maior que a incidente'],
        ['Anti-Stokes', 'fóton espalhado com energia maior, menos intenso por partir de estado excitado', 'fóton com a mesma energia do incidente'],
        ['Regra de seleção Raman', 'mudança de polarizabilidade durante a vibração', 'mudança do dipolo permanente durante a vibração'],
      ]),
    S(`${P}-fluorescencia`, 'Fluorescência e luminescência molecular',
      'Diferenciar fluorescência, fosforescência e rendimento quântico.',
      331, [`${P}-raman`], [
        ['Fluorescência', 'emissão de singleto excitado com decaimento rápido permitido por spin', 'emissão de tripleto com vida longa proibida por spin'],
        ['Fosforescência', 'emissão de tripleto após cruzamento entre sistemas, mais lenta', 'emissão do mesmo singleto da fluorescência'],
        ['Deslocamento de Stokes', 'emissão em comprimento de onda maior que a excitação por relaxação vibracional', 'emissão em comprimento de onda menor que a excitação'],
        ['Rendimento quântico', 'fótons emitidos divididos por fótons absorvidos', 'número total de fótons absorvidos'],
      ], {
        apps: ({ randint }) => {
          const emitidos = randint(10, 90);
          const absorvidos = 100;
          const phi = Math.round((emitidos / absorvidos) * 1000) / 10;
          return [{
            type: 'numeric',
            statement: `Uma amostra absorveu ${absorvidos} fótons e emitiu ${emitidos}. Qual é o rendimento quântico de fluorescência, em %?`,
            value: phi,
            explanation: `Φ = emitidos/absorvidos = ${emitidos}/${absorvidos} = ${String(phi / 100).replace('.', ',')}, ou ${String(phi).replace('.', ',')}%.`,
          }];
        },
      }),
    S(`${P}-rmn-fundamentos`, 'Fundamentos de RMN',
      'Explicar spin nuclear, campo magnético e relaxação.',
      341, [`${P}-fluorescencia`], [
        ['Ressonância magnética nuclear', 'absorção de radiofrequência por núcleos com spin em campo magnético', 'absorção de UV por elétrons desemparelhados'],
        ['Núcleos ativos', 'núcleos com spin nuclear não nulo, como 1H e 13C', 'núcleos com spin zero, como 12C, são ativos'],
        ['Desdobramento em campo', 'em campo B0 os spins se orientam com pequena diferença de população de Boltzmann', 'todos os spins têm a mesma energia no campo'],
        ['Tempo de relaxação T1', 'retorno da magnetização longitudinal ao equilíbrio', 'tempo de precessão do spin em torno do campo'],
      ]),
    S(`${P}-rmn-deslocamento`, 'Deslocamento químico',
      'Relacionar blindagem e ambiente químico ao espectro de RMN.',
      351, [`${P}-rmn-fundamentos`], [
        ['Deslocamento químico', 'posição do sinal em ppm relativa a um padrão, dependente do ambiente magnético', 'altura do pico medida em centímetros'],
        ['Blindagem', 'densidade eletrônica que reduz o campo efetivo e desloca o sinal para menor ppm', 'retirada de elétrons que desloca para maior ppm'],
        ['Desblindagem', 'menor densidade eletrônica que aumenta o campo efetivo e o ppm', 'aumento de elétrons que desloca para menor ppm'],
        ['TMS', 'padrão em 0 ppm por ser muito blindado', 'referência em 10 ppm usada para calibrar'],
      ]),
    S(`${P}-rmn-acoplamento`, 'Acoplamento spin-spin',
      'Interpretar multiplicidade e constantes de acoplamento.',
      361, [`${P}-rmn-deslocamento`], [
        ['Acoplamento spin-spin', 'desdobramento por núcleos vizinhos com spin, medido por J em Hz', 'alargamento por relaxação sem relação com vizinhos'],
        ['Regra n + 1', 'número de picos de um sinal é n + 1 para n núcleos equivalentes vizinhos', 'número de picos igual a 2n sempre'],
        ['Constante de acoplamento', 'J medida em Hz, independente do campo aplicado', 'J medida em ppm, dependente do campo aplicado'],
        ['Acoplamento vicinal', 'J entre prótons separados por três ligações, dependente do ângulo diedro', 'J entre núcleos sem nenhuma ligação intermediária'],
      ]),
    S(`${P}-rmn-2d`, 'RMN bidimensional',
      'Reconhecer as correlações dos experimentos 2D.',
      371, [`${P}-rmn-acoplamento`], [
        ['COSY', 'correlação homonuclear de acoplamentos entre prótons vizinhos', 'correlação entre prótons e carbonos por deslocamento químico'],
        ['HSQC', 'correlação de um próton a um carbono a uma ligação de distância', 'correlação a longa distância entre próton e carbono distante'],
        ['HMBC', 'correlação de próton a carbono a duas ou três ligações', 'correlação direta de apenas uma ligação'],
        ['NOESY', 'correlação pelo efeito nuclear Overhauser, que indica proximidade espacial', 'correlação apenas por acoplamento escalar J'],
      ]),
    S(`${P}-espectrometria-massa`, 'Espectrometria de massa',
      'Interpretar ionização, íon molecular e fragmentação.',
      381, [`${P}-rmn-2d`], [
        ['Íon molecular', 'pico da molécula ionizada sem fragmentação', 'fragmento mais abundante do espectro'],
        ['Ionização por elétrons', 'bombardeamento com elétrons que gera íons e fragmentação energética', 'ionização branda que preserva o complexo intacto'],
        ['ESI', 'ionização branda a partir da solução, com íons multicarregados', 'ionização energética exclusiva de sólidos a vácuo'],
        ['MALDI', 'dessorção a laser com matriz para moléculas grandes', 'ionização por chama que oxida toda a amostra'],
      ]),
    S(`${P}-massas-tandem`, 'Espectrometria de massas em tandem',
      'Aplicar MS/MS a identificação e quantificação.',
      391, [`${P}-espectrometria-massa`], [
        ['Espectrometria em tandem', 'seleção de íon precursor, fragmentação e análise dos produtos', 'análise simultânea de todos os íons sem seleção'],
        ['Íon precursor', 'íon selecionado na primeira etapa do experimento', 'fragmento detectado ao final do experimento'],
        ['Transições MRM', 'pares precursor-produto usados em quantificação', 'número total de cargas da molécula'],
        ['Perfil isotópico', 'distribuição dos isótopos que auxilia na fórmula molecular', 'intensidade absoluta do pico base'],
      ]),
    S(`${P}-drx`, 'Difração de raios X',
      'Aplicar a lei de Bragg e interpretar difratogramas.',
      401, [`${P}-massas-tandem`], [
        ['Difração de raios X', 'interferência construtiva em ângulos determinados pelos planos do cristal', 'absorção de raios X sem relação com planos cristalinos'],
        ['Lei de Bragg', 'nλ = 2d senθ', 'nλ = d cosθ porque o ângulo é medido em relação à superfície'],
        ['Rede cristalina', 'periodicidade que produz máximos discretos de difração', 'arranjo aleatório que produz espectro contínuo'],
        ['Método do pó', 'diffratograma de amostra policristalina com picos em 2θ', 'espectro de absorção molecular em solução diluída'],
      ], {
        formulas: ['$n\\lambda = 2d\\sin\\theta$'],
      }),
    S(`${P}-espectroscopias-eletrons`, 'Espectroscopias de elétrons (XPS e Auger)',
      'Interpretar composição e estado de oxidação de superfícies.',
      411, [`${P}-drx`], [
        ['XPS', 'mede a energia de ligação de elétrons internos, dando composição e estado de oxidação', 'mede transições vibracionais de valência'],
        ['Auger', 'emissão de elétron Auger após relaxação de um buraco interno', 'emissão de fóton de raios X após excitação interna'],
        ['Energia de ligação', 'obtida da energia do fóton menos a energia cinética do elétron, com correções de função trabalho', 'igual à energia cinética do elétron medido'],
        ['Profundidade de análise', 'a cerca de 10 nm, limitada pelo livre caminho médio dos elétrons', 'atinge centímetros porque os elétrons atravessam toda a amostra'],
      ]),
    S(`${P}-aas-icp`, 'Métodos atômicos (AAS e ICP)',
      'Diferenciar absorção atômica, emissão e massa com plasma.',
      421, [`${P}-espectroscopias-eletrons`], [
        ['Absorção atômica', 'átomos gasosos no estado fundamental absorvem radiação de linha ressonante', 'moléculas em solução absorvem por transições vibracionais'],
        ['Atomização', 'chama ou forno que gera átomos gasosos a partir da amostra', 'etapa em que os átomos se condensam em sólidos'],
        ['ICP-OES', 'plasma que excita átomos e íons, medindo a emissão óptica', 'plasma que separa moléculas por massa sem ionizar'],
        ['ICP-MS', 'plasma que ioniza e um espectrômetro de massa separa por m/z', 'plasma que apenas aquece a amostra sem gerar íons'],
      ]),
    S(`${P}-determinacao-integrada`, 'Determinação estrutural integrada',
      'Combinar múltiplas técnicas para propor estruturas.',
      431, [`${P}-aas-icp`], [
        ['Integração de dados', 'combinar massa, IV, UV-Vis e RMN 1D/2D para propor a estrutura', 'usar apenas um espectro e ignorar as demais evidências'],
        ['Grau de insaturação', 'conta anéis e ligações pi a partir da fórmula molecular', 'número de ligações simples da molécula'],
        ['Teste de consistência', 'a estrutura proposta deve explicar todos os picos e não prever sinais ausentes', 'estrutura escolhida por semelhança visual com o espectro'],
        ['Estrutura provável', 'candidata que satisfaz todos os dados com o menor número de suposições', 'estrutura que explica apenas o pico mais intenso'],
      ]),
  ],
};
