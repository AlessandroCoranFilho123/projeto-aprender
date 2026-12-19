// Química quântica (orderIndex 28).
const S = (id, name, description, order, prerequisites, concepts, extra = {}) => ({
  id, name, description, order, prerequisites, concepts, ...extra,
});

const P = 'qui-quimica-quantica';

export default {
  discipline: 'chemistry',
  subject: 'quimica-quantica',
  orderIndex: 28,
  title: 'Química quântica — fundamentos, orbitais e métodos computacionais',
  description: 'Trilha completa de química quântica: hipóteses da mecânica quântica, equação de Schrödinger, modelos solucionáveis, átomo de hidrogênio, métodos Hartree-Fock, pós-HF, DFT e espectroscopia.',
  context: 'Este tema parte das origens da teoria quântica e chega aos métodos computacionais que hoje descrevem estrutura e espectroscopia de moléculas.',
  resources: [
    { title: 'Wikipédia — Mecânica quântica', url: 'https://pt.wikipedia.org/wiki/Mec%C3%A2nica_qu%C3%A2ntica', kind: 'article' },
  ],
  skills: [
    S(`${P}-origens`, 'Origens da teoria quântica',
      'Situar quantização, corpo negro, fotoelétrico e modelo de Bohr.',
      201, [], [
        ['Quantização de Planck', 'energia trocada em múltiplos de hν', 'energia contínua emitida por osciladores clássicos'],
        ['Efeito fotoelétrico', 'elétrons ejetados quando fótons têm energia acima da função trabalho', 'ejeção que depende só da intensidade, não da frequência'],
        ['Radiação de corpo negro', 'espectro explicado pela distribuição de Planck, sem a catástrofe ultravioleta', 'espectro explicado pela equipartição clássica em todas as frequências'],
        ['Modelo de Bohr', 'órbitas quantizadas com momento angular múltiplo de ħ e níveis discretos', 'elétron com energia contínua e raio arbitrário'],
      ]),
    S(`${P}-dualidade`, 'Dualidade onda-partícula',
      'Aplicar de Broglie, Born e o princípio da incerteza.',
      211, [`${P}-origens`], [
        ['Hipótese de de Broglie', 'λ = h/p para toda partícula', 'onda apenas para a luz, sem relação com a matéria'],
        ['Princípio da incerteza', 'Δx Δp ≥ ħ/2 limita o conhecimento simultâneo de posição e momento', 'incerteza causada apenas por limitação dos instrumentos'],
        ['Função de onda', 'amplitude complexa cujo módulo ao quadrado dá a densidade de probabilidade', 'trajetória clássica exata da partícula'],
        ['Difração de elétrons', 'evidência experimental do comportamento ondulatório da matéria', 'fenômeno que comprova que elétrons são partículas clássicas'],
      ], {
        formulas: ['$\\lambda = \\frac{h}{p}$', '$\\Delta x \\, \\Delta p \\geq \\frac{\\hbar}{2}$'],
        apps: ({ pick }) => {
          const lambda = pick([124, 248, 310, 620]);
          const E = Math.round(1240 / lambda);
          return [{
            type: 'numeric',
            statement: `Um fóton tem comprimento de onda ${lambda} nm. Qual é a sua energia, em eV? Use hc = 1240 eV·nm.`,
            value: E,
            explanation: `E = hc/λ = 1240/${lambda} = ${E} eV.`,
          }];
        },
      }),
    S(`${P}-schrodinger`, 'Equação de Schrödinger',
      'Interpretar autofunções, operadores e a interpretação de Born.',
      301, [`${P}-dualidade`], [
        ['Equação de Schrödinger', 'equação de autovalor Hψ = Eψ que determina estados estacionários', 'equação que fornece posição e velocidade simultâneas da partícula'],
        ['Operador hamiltoniano', 'soma dos operadores de energia cinética e potencial', 'matriz de todas as posições possíveis da partícula'],
        ['Autofunção e autovalor', 'função que, sob o operador, retorna ela mesma multiplicada pela energia', 'função arbitrária que nunca é alterada pelo operador'],
        ['Interpretação de Born', '|ψ|² é a densidade de probabilidade de encontrar a partícula', 'ψ é a energia da partícula dividida por h'],
      ], {
        formulas: ['$\\hat{H}\\psi = E\\psi$', '$\\int |\\psi|^2 d\\tau = 1$'],
      }),
    S(`${P}-particula-caixa`, 'Partícula na caixa',
      'Resolver o modelo unidimensional e identificar ponto zero e nós.',
      311, [`${P}-schrodinger`], [
        ['Níveis de energia', 'E_n = n²h²/(8mL²), crescendo com n', 'energia contínua porque a partícula é livre'],
        ['Energia de ponto zero', 'a menor energia, n = 1, é maior que zero', 'a menor energia é zero, com a partícula em repouso'],
        ['Nós da função de onda', 'o número de nós internos é n - 1', 'o número de nós internos é n²'],
        ['Efeito do tamanho da caixa', 'quanto maior L, mais próximos os níveis', 'os níveis se afastam quando L aumenta'],
      ], {
        formulas: ['$E_n = \\frac{n^2 h^2}{8 m L^2}$'],
        apps: ({ randint }) => {
          const n1 = randint(1, 2);
          const n2 = n1 + randint(1, 2);
          const delta = n2 * n2 - n1 * n1;
          return [{
            type: 'numeric',
            statement: `Para uma partícula em uma caixa unidimensional, qual é ΔE = E${n2} - E${n1} em unidades de h²/(8mL²)?`,
            value: delta,
            explanation: `E_n = n²h²/(8mL²), logo ΔE = (${n2}² - ${n1}²) = ${delta} unidades.`,
          }];
        },
      }),
    S(`${P}-oscilador`, 'Oscilador harmônico',
      'Descrever níveis equidistantes e regras de seleção do oscilador.',
      321, [`${P}-particula-caixa`], [
        ['Níveis do oscilador', 'E_v = (v + 1/2)hν, equidistantes', 'níveis quadráticos como no átomo de hidrogênio'],
        ['Energia de ponto zero', 'hν/2 residual no estado fundamental', 'energia nula no estado fundamental'],
        ['Forma gaussiana', 'a função do estado fundamental decai gaussianamente longe do centro', 'a função do estado fundamental é constante em todo o espaço'],
        ['Regra de seleção', 'Δv = ±1 para transições dipolares no oscilador harmônico', 'qualquer Δv é permitido no oscilador harmônico'],
      ], {
        formulas: ['$E_v = \\left(v + \\frac{1}{2}\\right)h\\nu$'],
        apps: ({ randint }) => {
          const v = randint(0, 4);
          const value = v + 0.5;
          return [{
            type: 'numeric',
            statement: `Qual é a energia do nível v = ${v} do oscilador harmônico, em unidades de hν?`,
            value,
            explanation: `E = (v + 1/2)hν = (${v} + 1/2)hν = ${String(value).replace('.', ',')} hν.`,
          }];
        },
      }),
    S(`${P}-atomo-hidrogenio`, 'Átomo de hidrogênio',
      'Relacionar números quânticos, energias e orbitais do hidrogênio.',
      331, [`${P}-oscilador`], [
        ['Número quântico principal', 'define a energia -13,6/n² eV no hidrogênio', 'define a orientação do orbital no espaço'],
        ['Número quântico l', 'define o módulo do momento angular e o tipo de orbital', 'define a energia mesmo em átomos multieletrônicos'],
        ['Número quântico m', 'projeção do momento angular no eixo z', 'número de elétrons no orbital'],
        ['Densidade de probabilidade radial', 'probabilidade de encontrar o elétron em uma casca radial', 'trajetória circular determinística do elétron'],
      ], {
        formulas: ['$E_n = -\\frac{13,6}{n^2}\\,eV$'],
        apps: ({ pick }) => {
          const n = pick([1, 2]);
          const E = Math.round((-13.6 / (n * n)) * 1000) / 1000;
          return [{
            type: 'numeric',
            statement: `Qual é a energia do nível n = ${n} do átomo de hidrogênio, em eV?`,
            value: E,
            explanation: `E_n = -13,6/n² = -13,6/${n}² = ${String(E).replace('.', ',')} eV.`,
          }];
        },
      }),
    S(`${P}-momento-angular-spin`, 'Momento angular e spin',
      'Descrever quantização de L, S e o princípio de exclusão.',
      341, [`${P}-atomo-hidrogenio`], [
        ['Momento angular orbital', 'quantizado com |L| = sqrt(l(l+1)) ħ', 'igual a l ħ sem o fator de raiz'],
        ['Spin do elétron', 'momento angular intrínseco s = 1/2 com projeções ±ħ/2', 'rotação clássica de uma esfera eletrônica com velocidade definida'],
        ['Princípio de exclusão', 'dois elétrons não podem ter todos os números quânticos iguais', 'dois elétrons nunca podem ocupar o mesmo orbital'],
        ['Multiplicidade de spin', '2S + 1 estados possíveis de spin total', 'número total de elétrons da configuração'],
      ]),
    S(`${P}-variacional`, 'Métodos variacionais',
      'Aplicar o princípio variacional e bases de expansão.',
      351, [`${P}-momento-angular-spin`], [
        ['Princípio variacional', 'a energia de qualquer função de teste é maior ou igual à do estado fundamental', 'a energia de teste é sempre menor que a exata'],
        ['Função de teste', 'função normalizada parametrizada usada na minimização', 'solução exata do hamiltoniano, sem parâmetros'],
        ['Método de Rayleigh-Ritz', 'minimização da energia em relação aos parâmetros variacionais', 'maximização da energia para obter o estado fundamental'],
        ['Combinação linear de orbitais atômicos', 'expansão da função molecular em uma base atômica', 'uso obrigatório de uma única função atômica'],
      ]),
    S(`${P}-hartree-fock`, 'Método de Hartree-Fock',
      'Entender a aproximação orbital, o campo autoconsistente e a correlação.',
      361, [`${P}-variacional`], [
        ['Aproximação de Born-Oppenheimer', 'separa movimento nuclear e eletrônico porque os núcleos são muito mais pesados', 'aproximação que trata núcleos e elétrons com a mesma massa'],
        ['Determinante de Slater', 'antissimetriza a função de onda respeitando o princípio de exclusão', 'produto simples de orbitais que já obedece à antissimetria'],
        ['Campo autoconsistente', 'cada elétron sente o campo médio dos demais até convergir', 'campo instantâneo individual de cada elétron, sem média'],
        ['Energia de correlação', 'diferença entre a energia exata e a de Hartree-Fock', 'energia de repulsão nuclear total'],
      ], {
        formulas: ['$E_{corr} = E_{exata} - E_{HF}$'],
      }),
    S(`${P}-pos-hartree-fock`, 'Métodos pós-Hartree-Fock',
      'Recuperar correlação eletrônica com CI, MP2 e coupled cluster.',
      371, [`${P}-hartree-fock`], [
        ['Interação de configurações', 'expansão da função em determinantes excitados para recuperar correlação', 'uso de uma única configuração que já inclui toda a correlação'],
        ['MP2', 'correção perturbativa de segunda ordem', 'método variacional exato em segunda ordem'],
        ['Coupled cluster', 'exponencial de excitações que garante consistência de tamanho', 'produto linear apenas de excitações simples'],
        ['Tamanho-consistência', 'a energia de dois fragmentos separados é a soma das energias isoladas', 'energia que depende do número de moléculas no cálculo'],
      ]),
    S(`${P}-dft`, 'Teoria do funcional de densidade',
      'Interpretar Hohenberg-Kohn, funcionais de troca-correlação e aproximações.',
      381, [`${P}-pos-hartree-fock`], [
        ['Funcional de densidade', 'energia expressa em termos da densidade eletrônica', 'função de onda de 3N coordenadas usada como variável básica'],
        ['Teoremas de Hohenberg-Kohn', 'a densidade do estado fundamental determina o potencial e a energia', 'a energia determina a densidade de qualquer estado excitado obrigatoriamente'],
        ['Funcional de troca e correlação', 'parte desconhecida exata, aproximada em LDA, GGA e híbridos', 'termo que já é calculado exatamente na prática'],
        ['LDA', 'aproxima a energia usando a densidade local como em um gás uniforme', 'aproximação que depende do gradiente da densidade'],
      ], {
        formulas: ['$E[\\rho] = T[\\rho] + V_{ne}[\\rho] + J[\\rho] + E_{xc}[\\rho]$'],
      }),
    S(`${P}-ligacao-quantica`, 'Ligação química quântica',
      'Construir orbitais ligantes e antiligantes e ordem de ligação.',
      391, [`${P}-dft`], [
        ['Orbital molecular ligante', 'combinação em fase que concentra densidade entre os núcleos', 'combinação antiligante que estabiliza a molécula'],
        ['Orbital antiligante', 'combinação fora de fase com nó entre os núcleos e energia maior', 'orbital que sempre reduz a energia do sistema'],
        ['Ordem de ligação', 'metade da diferença entre elétrons ligantes e antiligantes', 'número total de elétrons ligantes'],
        ['Molécula de H2', 'dois elétrons no orbital sigma ligante geram uma ligação', 'dois elétrons no antiligante geram ligação estável'],
      ]),
    S(`${P}-orbitais-moleculares`, 'Orbitais moleculares e diagramas',
      'Montar diagramas e explicar propriedades como o paramagnetismo do O2.',
      401, [`${P}-ligacao-quantica`], [
        ['Teoria dos orbitais moleculares', 'os elétrons ocupam orbitais delocalizados por toda a molécula', 'elétrons confinados em ligações localizadas, sem delocalização'],
        ['Diagrama de orbitais', 'ordenação por energia dos orbitais ligantes e antiligantes', 'esquema que mostra apenas a massa dos átomos'],
        ['Orbital não ligante', 'energia igual à do orbital atômico de origem, sem caráter ligante', 'orbital que sempre estabiliza a molécula'],
        ['Paramagnetismo do O2', 'dois elétrons desemparelhados em orbitais pi* explicam o magnetismo', 'molécula diamagnética prevista pela teoria de ligação de valência'],
      ]),
    S(`${P}-espectroscopia-quantica`, 'Espectroscopia quântica',
      'Relacionar transições, dipolos e espectros vibracionais e rotacionais.',
      411, [`${P}-orbitais-moleculares`], [
        ['Regra de seleção dipolar', 'transição permitida quando o momento de transição é não nulo', 'toda transição entre estados é permitida só por existir'],
        ['Espectroscopia de micro-ondas', 'transições rotacionais em moléculas polares', 'transições vibracionais em moléculas apolares'],
        ['Espectroscopia de infravermelho', 'transições vibracionais que alteram o dipolo', 'transições em que o dipolo permanece constante'],
        ['Efeito Raman', 'transições com mudança de polarizabilidade', 'transições que exigem dipolo permanente constante em todo o processo'],
      ]),
    S(`${P}-computacional`, 'Química computacional na prática',
      'Interpretar otimizações, frequências, bases e termoquímica calculada.',
      421, [`${P}-espectroscopia-quantica`], [
        ['Geometria de equilíbrio', 'estrutura de energia mínima na superfície de potencial', 'último ponto calculado, sem otimização'],
        ['Frequência vibracional', 'autovalores da matriz hessiana, em que frequências imaginárias indicam estado de transição', 'energia total da molécula sem relação com a curvatura'],
        ['Base balanceada', 'conjunto de funções adequado ao método e ao sistema estudado', 'base menor é sempre melhor porque reduz o custo'],
        ['Termoquímica computacional', 'energias corrigidas por ponto zero e térmicas para obter ΔH e ΔG', 'energia eletrônica bruta é igual à energia livre de Gibbs'],
      ]),
    S(`${P}-relativisticos`, 'Efeitos relativísticos',
      'Explicar contração, spin-órbita e o par inerte em elementos pesados.',
      431, [`${P}-computacional`], [
        ['Contração relativística', 'orbitais s e p penetrantes se contraem quando a velocidade dos elétrons se aproxima de c', 'expansão de todos os orbitais pelo aumento da massa relativística'],
        ['Acoplamento spin-órbita', 'interação entre momento angular orbital e spin que separa níveis', 'interação entre spin nuclear e carga elétrica total'],
        ['Efeito do par inerte', 'estabilização dos elétrons 6s que reduz a tendência de oxidação de Tl, Pb e Bi', 'aumento da reatividade porque os orbitais 6s sobem de energia'],
        ['Funcionais relativísticos', 'pseudopotenciais ou bases que incorporam correções relativísticas', 'métodos que ignoram a velocidade da luz por serem quânticos'],
      ]),
  ],
};
