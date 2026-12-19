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
    },
  ],
};
