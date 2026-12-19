// Físico-química II — cinética química avançada (orderIndex 27).
const S = (id, name, description, order, prerequisites, concepts, extra = {}) => ({
  id, name, description, order, prerequisites, concepts, ...extra,
});

const P = 'qui-fisico-quimica-cinetica';

export default {
  discipline: 'chemistry',
  subject: 'fisico-quimica-cinetica',
  orderIndex: 27,
  title: 'Físico-química II — cinética química, catálise e dinâmica',
  description: 'Trilha completa de cinética avançada: leis de velocidade, mecanismos, teorias de colisão e do estado de transição, catálise e dinâmica molecular.',
  context: 'Este tema conecta dados experimentais de velocidade a mecanismos moleculares, passando por catálise homogênea, heterogênea e enzimática até a dinâmica de reações.',
  resources: [
    { title: 'Wikipédia — Cinética química', url: 'https://pt.wikipedia.org/wiki/Cin%C3%A9tica_qu%C3%ADmica', kind: 'article' },
  ],
  skills: [
    S(`${P}-lei-de-velocidade`, 'Lei de velocidade e ordens',
      'Distinguir lei experimental, ordem, molecularidade e constante de velocidade.',
      201, [], [
        ['Lei de velocidade', 'relação experimental entre a velocidade e as concentrações, v = k[A]^m[B]^n', 'relação deduzida apenas pela estequiometria da reação global'],
        ['Ordem de reação', 'expoente da concentração na lei de velocidade experimental', 'coeficiente estequiométrico da equação balanceada'],
        ['Constante de velocidade', 'fator de proporcionalidade k que depende da temperatura', 'concentração inicial dos reagentes'],
        ['Molecularidade', 'número de espécies que colidem em uma etapa elementar', 'soma dos expoentes da lei de velocidade global medida'],
      ], {
        formulas: ['$v = k[A]^m[B]^n$'],
      }),
    S(`${P}-ordem-meia-vida`, 'Ordem e meia-vida',
      'Identificar ordens pelas dependências temporais e pela meia-vida.',
      211, [`${P}-lei-de-velocidade`], [
        ['Ordem zero', 'a concentração diminui linearmente com o tempo e a meia-vida depende da concentração inicial', 'meia-vida constante, independente da concentração inicial'],
        ['Primeira ordem', 'ln[A] varia linearmente com o tempo e a meia-vida é constante', 'a concentração varia linearmente com o tempo'],
        ['Segunda ordem', '1/[A] varia linearmente com o tempo', 'meia-vida constante, independente da concentração inicial'],
        ['Meia-vida', 'tempo para a concentração cair à metade', 'tempo necessário para a reação terminar completamente'],
      ], {
        apps: ({ randint }) => {
          const n = randint(1, 4);
          const pct = 100 * Math.pow(0.5, n);
          return [{
            type: 'numeric',
            statement: `Após ${n} meias-vidas de uma reação de primeira ordem, qual porcentagem do reagente permanece?`,
            value: pct,
            explanation: `A cada meia-vida resta metade: (1/2)^${n} = ${String(Math.pow(0.5, n)).replace('.', ',')}, ou seja, ${String(pct).replace('.', ',')}%.`,
          }];
        },
      }),
    S(`${P}-metodos-experimentais`, 'Métodos experimentais de cinética',
      'Determinar ordens por métodos diferenciais, integrais e de isolamento.',
      301, [`${P}-ordem-meia-vida`], [
        ['Método diferencial', 'ajuste de ln v contra ln [A] para obter a ordem', 'ajuste de v contra t para obter a ordem diretamente'],
        ['Método integral', 'comparação da curva de concentração com as funções integradas de cada ordem', 'integração numérica da lei sem comparar modelos'],
        ['Método das velocidades iniciais', 'variação sistemática de concentrações para isolar ordens', 'uso de concentrações medidas no equilíbrio final'],
        ['Método do isolamento (excesso)', 'um reagente em grande excesso mantém concentração quase constante', 'todos os reagentes mantidos em excesso ao mesmo tempo'],
      ], {
        apps: ({ randint, pick }) => {
          const m = randint(1, 3);
          const fator = pick([2, 3]);
          const razao = Math.pow(fator, m);
          return [{
            type: 'numeric',
            statement: `Ao multiplicar [A] por ${fator}, a velocidade inicial de uma reação v = k[A]^m aumentou ${razao} vezes. Qual é a ordem m?`,
            value: m,
            explanation: `(${fator})^m = ${razao}, logo m = log(${razao})/log(${fator}) = ${m}.`,
          }];
        },
      }),
    S(`${P}-arrhenius`, 'Equação de Arrhenius',
      'Relacionar constante de velocidade, energia de ativação e temperatura.',
      311, [`${P}-metodos-experimentais`], [
        ['Equação de Arrhenius', 'k = A exp(-Ea/RT)', 'k = A + Ea T porque a velocidade cresce linearmente'],
        ['Energia de ativação', 'barreira mínima para a reação ocorrer', 'energia total liberada pela reação'],
        ['Gráfico de Arrhenius', 'ln k contra 1/T é reta com inclinação -Ea/R', 'ln k contra T é reta com inclinação Ea'],
        ['Fator pré-exponencial', 'frequência efetiva de colisões com orientação adequada', 'energia mínima para a reação acontecer'],
      ], {
        formulas: ['$k = A e^{-E_a/RT}$', '$\\ln\\frac{k_2}{k_1} = -\\frac{E_a}{R}\\left(\\frac{1}{T_2} - \\frac{1}{T_1}\\right)$'],
        apps: ({ pick, decimal }) => {
          const Ea = pick([8.314, 16.628, 41.57, 83.14]);
          const slope = Math.round(-(Ea * 1000) / 8.314);
          return [{
            type: 'numeric',
            statement: `Para uma reação com Ea = ${decimal(Ea)} kJ/mol, qual é a inclinação da reta de ln k contra 1/T, em K?`,
            value: slope,
            explanation: `De ln k = ln A - Ea/(RT), a inclinação é -Ea/R = -${decimal(Ea * 1000)}/8,314 = ${slope} K.`,
          }];
        },
      }),
    S(`${P}-teoria-de-colisoes`, 'Teoria de colisões',
      'Interpretar o fator estérico e a distribuição de energias.',
      321, [`${P}-arrhenius`], [
        ['Teoria de colisões', 'a velocidade é proporcional às colisões com energia suficiente', 'toda colisão gera produto porque as moléculas se tocam'],
        ['Fator estérico', 'probabilidade de orientação favorável no choque', 'energia extra necessária para as moléculas colidirem'],
        ['Frequência de colisões', 'número de encontros por unidade de tempo e volume', 'energia média das moléculas que colidem'],
        ['Distribuição de Maxwell-Boltzmann', 'a fração de moléculas acima de Ea cresce com a temperatura', 'distribuição em que todas as moléculas têm a mesma energia'],
      ]),
    S(`${P}-estado-de-transicao`, 'Teoria do estado de transição',
      'Aplicar a equação de Eyring e a entropia de ativação.',
      331, [`${P}-teoria-de-colisoes`], [
        ['Complexo ativado', 'espécie no topo da superfície de energia potencial, em equilíbrio com os reagentes', 'produto final isolado após a reação'],
        ['Energia de ativação de TST', 'diferença de energia entre o complexo ativado e os reagentes, incluindo energia de ponto zero', 'energia total dos produtos menos a dos reagentes'],
        ['Equação de Eyring', 'k = (kB T/h) exp(-ΔG‡/RT)', 'k = A exp(Ea/RT) com sinal positivo no expoente'],
        ['Entropia de ativação', 'negativa em mecanismos associativos que organizam o estado de transição', 'sempre positiva porque a reação se organiza'],
      ], {
        formulas: ['$k = \\frac{k_B T}{h} e^{-\\Delta G^{\\ddagger}/RT}$'],
      }),
    S(`${P}-mecanismos-etapa-lenta`, 'Mecanismos e etapa determinante',
      'Deduzir leis de velocidade de mecanismos em etapas.',
      341, [`${P}-estado-de-transicao`], [
        ['Etapa determinante', 'etapa mais lenta que controla a velocidade global', 'etapa com maior energia dos produtos'],
        ['Reação elementar', 'evento molecular único cuja lei de velocidade deriva da molecularidade', 'etapa global balanceada que nunca ocorre em um só evento'],
        ['Lei de velocidade do mecanismo', 'obtida substituindo intermediários por pré-equilíbrio ou estado estacionário', 'obtida diretamente pela soma das equações globais'],
        ['Pré-equilíbrio rápido', 'etapa reversível rápida antes da etapa lenta', 'etapa irreversível lenta antes de qualquer equilíbrio'],
      ]),
    S(`${P}-estado-estacionario`, 'Aproximação do estado estacionário',
      'Eliminar intermediários das expressões de velocidade.',
      351, [`${P}-mecanismos-etapa-lenta`], [
        ['Aproximação do estado estacionário', 'd[I]/dt é aproximadamente zero porque o intermediário é consumido tão rápido quanto formado', 'intermediário que se acumula na mesma concentração dos reagentes'],
        ['Intermediário de reação', 'espécie formada e consumida no mecanismo', 'reagente inicial que permanece até o fim'],
        ['Etapa limitante em cadeia', 'etapa que controla a concentração estacionária dos radicais', 'etapa que gera o produto final sem afetar radicais'],
        ['Expressão de velocidade derivada', 'lei obtida eliminando a concentração do intermediário da expressão', 'lei empírica ajustada sem relação com o mecanismo'],
      ]),
    S(`${P}-catalise-homogenea`, 'Catálise homogênea',
      'Descrever catálise ácido-base geral e o efeito no equilíbrio.',
      361, [`${P}-estado-estacionario`], [
        ['Catalisador homogêneo', 'espécie dissolvida que abre caminho de menor energia e é regenerada', 'reagente consumido que desloca o equilíbrio pela remoção de produto'],
        ['Catálise ácida geral', 'a transferência de próton do ácido participa da etapa lenta', 'apenas o pH controla a velocidade, sem transferência de próton'],
        ['Catálise básica geral', 'a transferência de próton para a base participa da etapa determinante', 'apenas o pOH controla a velocidade, sem a base atuando'],
        ['Efeito do catalisador no equilíbrio', 'não altera K nem ΔG, apenas reduz a barreira cinética', 'aumenta K porque acelera a reação direta'],
      ]),
    S(`${P}-catalise-heterogenea`, 'Catálise heterogênea',
      'Explicar adsorção, sítios ativos e desativação de catalisadores.',
      371, [`${P}-catalise-homogenea`], [
        ['Adsorção em catalisador', 'ligação do reagente à superfície ativa antes da reação', 'reação que ocorre apenas no seio da fase gasosa'],
        ['Sítios ativos', 'regiões da superfície com energia e geometria favoráveis', 'toda a área superficial com igual eficiência em qualquer material'],
        ['Modelo de Langmuir-Hinshelwood', 'velocidade proporcional à cobertura dos reagentes adsorvidos', 'velocidade independente da cobertura porque a superfície é grande'],
        ['Envenenamento do catalisador', 'perda de sítios por adsorção forte de impurezas', 'aumento da área ativa pela remoção de impurezas'],
      ]),
    S(`${P}-catalise-enzimatica`, 'Catálise enzimática',
      'Interpretar Michaelis-Menten e inibição enzimática.',
      381, [`${P}-catalise-heterogenea`], [
        ['Equação de Michaelis-Menten', 'v = Vmax[S]/(Km + [S]) para o mecanismo com complexo ES', 'v = Km[S]/(Vmax + [S]), que inverte os papéis das constantes'],
        ['Km', 'concentração de substrato que dá metade de Vmax, indicando afinidade inversa', 'velocidade máxima da enzima saturada'],
        ['Inibição competitiva', 'aumenta o Km aparente e mantém o Vmax', 'diminui o Vmax e mantém o Km'],
        ['Inibição não competitiva', 'diminui o Vmax sem alterar o Km', 'aumenta o Vmax sem alterar o Km'],
      ], {
        formulas: ['$v = \\frac{V_{max}[S]}{K_m + [S]}$'],
        apps: ({ pick, randint }) => {
          const Km = pick([2, 4, 5, 10]);
          const mult = randint(1, 3);
          const S0 = Km * mult;
          const v = Math.round((60 * S0) / (Km + S0) * 1000) / 1000;
          return [{
            type: 'numeric',
            statement: `Uma enzima tem Vmax = 60 µmol/min e Km = ${Km} mmol/L. Para [S] = ${S0} mmol/L, qual é a velocidade v, em µmol/min?`,
            value: v,
            explanation: `v = Vmax[S]/(Km + [S]) = 60 × ${S0}/(${Km} + ${S0}) = ${String(v).replace('.', ',')} µmol/min.`,
          }];
        },
      }),
    S(`${P}-reacoes-em-cadeia`, 'Reações em cadeia',
      'Descrever iniciação, propagação e terminação de radicais.',
      391, [`${P}-catalise-enzimatica`], [
        ['Iniciação', 'formação de radicais por quebra de ligação ou transferência de elétron', 'etapa em que radicais se combinam'],
        ['Propagação', 'etapas que regeneram radicais e formam produto', 'etapa que consome radicais sem regenerá-los'],
        ['Terminação', 'combinação de radicais que os remove da cadeia', 'etapa que multiplica o número de radicais'],
        ['Comprimento de cadeia cinético', 'número médio de eventos de propagação por radical iniciado', 'número de radicais formados por colisão'],
      ]),
    S(`${P}-polimerizacao`, 'Cinética de polimerização',
      'Comparar polimerização em cadeia e por etapas.',
      401, [`${P}-reacoes-em-cadeia`], [
        ['Polimerização em cadeia', 'centro ativo que cresce por adição rápida de monômeros', 'crescimento por reação entre monômeros aleatórios sem centro ativo'],
        ['Polimerização por etapas', 'reação entre grupos funcionais com grau de polimerização crescente', 'adição em cadeia de monômeros a um radical'],
        ['Grau de polimerização médio', 'número médio de unidades monoméricas por cadeia', 'massa molar do monômero isolado'],
        ['Transferência de cadeia', 'reação que encerra uma cadeia e inicia outra, controlando a massa molar', 'etapa que duplica a massa molar sem terminar a cadeia'],
      ]),
    S(`${P}-dinamica-molecular`, 'Dinâmica molecular',
      'Interpretar simulações de trajetórias e ensembles.',
      411, [`${P}-polimerizacao`], [
        ['Superfície de energia potencial', 'função da energia em relação às coordenadas nucleares', 'energia total do sistema independente da geometria'],
        ['Dinâmica molecular', 'integração das equações de movimento com um campo de força', 'cálculo apenas da energia mínima estática, sem movimento'],
        ['Trajetória', 'caminho no espaço de fases obtido pela integração temporal', 'energia de ativação obtida por mínimos quadrados'],
        ['Ensemble estatístico', 'conjunto de cópias do sistema com condições termodinâmicas definidas (NVE, NVT, NPT)', 'conjunto de moléculas diferentes em uma única simulação'],
      ]),
    S(`${P}-cinetica-eletroquimica`, 'Cinética eletroquímica',
      'Aplicar sobrepotencial, Butler-Volmer e Tafel.',
      421, [`${P}-dinamica-molecular`], [
        ['Sobrepotencial', 'diferença entre o potencial aplicado e o potencial de equilíbrio', 'corrente que atravessa o eletrodo'],
        ['Equação de Butler-Volmer', 'relação entre corrente e sobrepotencial com termos anódico e catódico', 'relação entre potencial e concentração no equilíbrio'],
        ['Equação de Tafel', 'região de alto sobrepotencial em que log|j| é linear com η', 'região em que a corrente independe do potencial'],
        ['Densidade de corrente de troca', 'j0 mede a atividade intrínseca do eletrodo no equilíbrio', 'corrente máxima antes da limitação por transporte'],
      ], {
        formulas: ['$\\eta = a + b \\log|j|$'],
        apps: ({ pick }) => {
          const E = pick([-0.5, -0.3, 0.2, 0.4]);
          const Eeq = pick([-0.7, -0.4, 0]);
          const eta = Math.round((E - Eeq) * 1000);
          return [{
            type: 'numeric',
            statement: `Um eletrodo está em E = ${String(E).replace('.', ',')} V e o potencial de equilíbrio da reação é ${String(Eeq).replace('.', ',')} V. Qual é o sobrepotencial, em mV?`,
            value: eta,
            explanation: `η = E - E_eq = ${String(E).replace('.', ',')} - (${String(Eeq).replace('.', ',')}) = ${String(eta / 1000).replace('.', ',')} V = ${eta} mV.`,
          }];
        },
      }),
  ],
};
