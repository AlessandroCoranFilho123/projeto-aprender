export default {
  discipline: 'physics',
  subject: 'termodinamica-avancada',
  orderIndex: 26,
  title: 'Termodinâmica avançada',
  description: 'Trilha universitária de termodinâmica: primeira e segunda leis, entropia, relações de Maxwell, gases reais, transições de fase, ponto crítico, ciclos e rendimento, terceira lei, potencial químico, máquinas térmicas, sistemas abertos, exergia, expansão térmica, capacidades caloríficas e termodinâmica magnética.',
  context: 'Este tema aprofunda a termodinâmica clássica com potenciais, relações formais entre derivadas e aplicações a máquinas, fases e sistemas abertos.',
  resources: [
    { title: 'Wikipédia — Termodinâmica', url: 'https://pt.wikipedia.org/wiki/Termodin%C3%A2mica', kind: 'article' },
  ],
  skills: [
    {
      id: 'fis-termodinamica-avancada-trabalho-e-calor',
      name: 'Trabalho, calor e primeira lei',
      description: 'Distinguir trabalho e calor como formas de transferência de energia e aplicar a primeira lei.',
      order: 201,
      prerequisites: [],
      concepts: [
        ['Trabalho termodinâmico', 'integral de $p \\, dV$ em processos quase estáticos', 'variação de entropia do sistema'],
        ['Calor', 'transferência de energia devida a diferença de temperatura', 'energia interna total armazenada no sistema'],
        ['Primeira lei', 'a variação da energia interna é o calor recebido menos o trabalho realizado', 'a energia interna de um ciclo fechado sempre aumenta'],
        ['Processo quase estático', 'sequência de estados de equilíbrio infinitamente próximos', 'processo irreversível que passa por estados de não equilíbrio'],
      ],
      formulas: ['$dU = \\delta Q - \\delta W$', '$W = \\int p \\, dV$'],
      apps: ({ randint }) => {
        const p = randint(1, 10);
        const dv = randint(1, 5);
        return [{
          type: 'numeric',
          statement: `Um gás se expande a pressão constante $p = ${p}$ Pa com variação de volume $\\Delta V = ${dv}$ m³. Calcule o trabalho realizado em joules.`,
          value: p * dv,
          explanation: `$W = p \\, \\Delta V = ${p} \\cdot ${dv} = ${p * dv}$ J.`,
        }];
      },
    },
    {
      id: 'fis-termodinamica-avancada-entropia-e-segunda-lei',
      name: 'Entropia e segunda lei',
      description: 'Calcular variações de entropia e aplicar o critério de reversibilidade.',
      order: 202,
      prerequisites: ['fis-termodinamica-avancada-trabalho-e-calor'],
      concepts: [
        ['Entropia', 'função de estado cuja variação em processo reversível é $dS = \\delta Q_{rev}/T$', 'quantidade de calor recebido dividida pela pressão'],
        ['Segunda lei', 'a entropia do universo não diminui em processos reais', 'a entropia do universo sempre diminui em processos irreversíveis'],
        ['Processo reversível', 'processo em que sistema e vizinhança podem ser restaurados ao estado inicial', 'processo com atrito em que o sistema nunca volta ao estado inicial'],
        ['Processo irreversível', 'processo que gera entropia e não pode ser revertido sem deixar marca na vizinhança', 'processo em que a entropia total se conserva exatamente'],
      ],
      formulas: ['$\\Delta S \\ge \\int \\frac{\\delta Q}{T}$'],
      apps: ({ randint }) => {
        const t = randint(2, 10) * 50;
        const q = t * randint(1, 6);
        return [{
          type: 'numeric',
          statement: `Um sistema recebe $Q = ${q}$ J de calor de forma reversível e isotérmica a $T = ${t}$ K. Calcule a variação de entropia em J/K.`,
          value: q / t,
          explanation: `$\\Delta S = \\frac{Q}{T} = \\frac{${q}}{${t}} = ${q / t}$ J/K.`,
        }];
      },
    },
    {
      id: 'fis-termodinamica-avancada-relacoes-de-maxwell',
      name: 'Relações de Maxwell',
      description: 'Deduzir e usar relações entre derivadas de potenciais termodinâmicos.',
      order: 301,
      prerequisites: ['fis-termodinamica-avancada-entropia-e-segunda-lei'],
      concepts: [
        ['Relações de Maxwell', 'igualdades entre derivadas segundas cruzadas dos potenciais termodinâmicos', 'relações que valem apenas para gases ideais'],
        ['Potencial de Gibbs', '$G = H - TS$, cujo diferencial é $-S\\,dT + V\\,dp$', 'energia interna expressa em função de $T$ e $p$'],
        ['Potencial de Helmholtz', '$F = U - TS$, cujo diferencial é $-S\\,dT - p\\,dV$', 'entalpia expressa em função de $T$ e $S$'],
      ],
      formulas: ['$dG = -S\\,dT + V\\,dp$', '$\\left(\\frac{\\partial T}{\\partial V}\\right)_S = -\\left(\\frac{\\partial p}{\\partial S}\\right)_V$'],
    },
    {
      id: 'fis-termodinamica-avancada-gases-reais-e-van-der-waals',
      name: 'Gases reais e van der Waals',
      description: 'Interpretar desvios do gás ideal com o fator de compressibilidade e a equação de van der Waals.',
      order: 302,
      prerequisites: ['fis-termodinamica-avancada-relacoes-de-maxwell'],
      concepts: [
        ['Equação de van der Waals', '$\\left(p + \\frac{a n^2}{V^2}\\right)(V - nb) = nRT$ corrige volume finito e atração molecular', 'equação do gás ideal com a temperatura absoluta substituída pela pressão'],
        ['Fator de compressibilidade', '$Z = \\frac{pV}{nRT}$ mede o desvio do comportamento ideal', 'razão entre entalpia e energia interna do gás'],
        ['Constantes de van der Waals', '$a$ mede a atração e $b$ o volume excluído das moléculas', '$a$ mede o volume molecular e $b$ a atração'],
      ],
      formulas: ['$\\left(p + \\frac{a}{V_m^2}\\right)(V_m - b) = RT$'],
      apps: ({ randint }) => {
        const b = randint(1, 5);
        const z = randint(1, 4);
        const a = b * z;
        return [{
          type: 'numeric',
          statement: `Um gás real tem $pV = ${a}$ J e $nRT = ${b}$ J. Calcule o fator de compressibilidade $Z$.`,
          value: z,
          explanation: `$Z = \\frac{pV}{nRT} = \\frac{${a}}{${b}} = ${z}$.`,
        }];
      },
    },
    {
      id: 'fis-termodinamica-avancada-transicoes-de-fase-e-clapeyron',
      name: 'Transições de fase e equação de Clapeyron',
      description: 'Relacionar calor latente, volumes e inclinação da curva de coexistência.',
      order: 303,
      prerequisites: ['fis-termodinamica-avancada-gases-reais-e-van-der-waals'],
      concepts: [
        ['Equação de Clapeyron', 'relaciona a inclinação da curva de coexistência ao calor latente e à variação de volume', 'relaciona a temperatura crítica ao volume molar do gás'],
        ['Calor latente', 'energia transferida na mudança de fase a temperatura constante', 'energia necessária para aquecer uma fase sem mudar de estado'],
        ['Curva de coexistência', 'lugar geométrico dos pontos em que duas fases estão em equilíbrio', 'curva em que uma fase desaparece irreversivelmente'],
      ],
      formulas: ['$\\frac{dp}{dT} = \\frac{L}{T \\Delta V}$'],
      apps: ({ randint }) => {
        const t = randint(2, 8) * 10;
        const dv = randint(1, 4);
        const slope = randint(1, 5) * 10;
        return [{
          type: 'numeric',
          statement: `Em uma transição de fase, a curva de coexistência tem inclinação $\\frac{dp}{dT} = ${slope}$ Pa/K, $T = ${t}$ K e $\\Delta V = ${dv}$ m³. Calcule o calor latente $L$ em joules.`,
          value: t * dv * slope,
          explanation: `$L = T \\Delta V \\frac{dp}{dT} = ${t} \\cdot ${dv} \\cdot ${slope} = ${t * dv * slope}$ J.`,
        }];
      },
    },
    {
      id: 'fis-termodinamica-avancada-ponto-critico-e-fluidos-supercriticos',
      name: 'Ponto crítico e fluidos supercríticos',
      description: 'Interpretar criticalidade e o estado supercrítico da matéria.',
      order: 304,
      prerequisites: ['fis-termodinamica-avancada-transicoes-de-fase-e-clapeyron'],
      concepts: [
        ['Ponto crítico', 'estado em que as fases líquida e gasosa se tornam indistinguíveis', 'temperatura máxima em que qualquer substância é sólida'],
        ['Fluido supercrítico', 'substância acima de temperatura e pressão críticas com propriedades intermediárias entre gás e líquido', 'gás perfeito abaixo da temperatura crítica'],
        ['Expoente crítico', 'parâmetro que descreve como uma grandeza diverge perto do ponto crítico', 'constante universal igual a 1 em todos os sistemas'],
      ],
    },
    {
      id: 'fis-termodinamica-avancada-ciclos-termodinamicos-e-rendimento',
      name: 'Ciclos termodinâmicos e rendimento',
      description: 'Analisar ciclos e calcular rendimentos térmicos.',
      order: 305,
      prerequisites: ['fis-termodinamica-avancada-ponto-critico-e-fluidos-supercriticos'],
      concepts: [
        ['Ciclo termodinâmico', 'sequência de processos que retorna o sistema ao estado inicial', 'sequência que termina em estado diferente do inicial'],
        ['Rendimento térmico', 'razão entre o trabalho líquido e o calor absorvido da fonte quente', 'razão entre o calor rejeitado e o calor absorvido'],
        ['Ciclo de Carnot', 'dois processos isotérmicos e dois adiabáticos reversíveis com rendimento máximo entre duas temperaturas', 'ciclo composto apenas por isocóricas com rendimento máximo'],
      ],
      formulas: ['$\\eta = \\frac{W}{Q_H} = 1 - \\frac{Q_C}{Q_H}$', '$\\eta_{Carnot} = 1 - \\frac{T_C}{T_H}$'],
      apps: ({ pick }) => {
        const th = pick([200, 400, 500]);
        const ratio = pick([2, 4]);
        const tc = (th * (ratio - 1)) / ratio;
        const eta = 100 / ratio;
        return [{
          type: 'numeric',
          statement: `Uma máquina de Carnot opera entre $T_H = ${th}$ K e $T_C = ${tc}$ K. Calcule o rendimento em porcentagem.`,
          value: eta,
          explanation: `$\\eta = 1 - \\frac{T_C}{T_H} = 1 - \\frac{${tc}}{${th}} = ${eta / 100}$, ou seja ${eta}%.`,
        }];
      },
    },
    {
      id: 'fis-termodinamica-avancada-entropia-absoluta-e-terceira-lei',
      name: 'Entropia absoluta e terceira lei',
      description: 'Calcular entropias absolutas e interpretar o limite do zero absoluto.',
      order: 306,
      prerequisites: ['fis-termodinamica-avancada-ciclos-termodinamicos-e-rendimento'],
      concepts: [
        ['Terceira lei', 'a entropia de um cristal perfeito tende a zero quando a temperatura tende a zero', 'a entropia cresce sem limite quando $T$ tende a zero'],
        ['Entropia absoluta', 'entropia medida a partir do zero no zero absoluto', 'entropia apenas relativa, sem referência possível'],
        ['Capacidade térmica a baixa temperatura', 'aproxima-se de zero com o decaimento previsto pelo modelo de Debye', 'permanece constante até o zero absoluto'],
      ],
      formulas: ['$S(T) = \\int_0^T \\frac{C_p}{T} \\, dT$'],
    },
    {
      id: 'fis-termodinamica-avancada-potencial-quimico-e-equilibrio',
      name: 'Potencial químico e equilíbrio',
      description: 'Usar o potencial químico como critério de equilíbrio de fases e reações.',
      order: 307,
      prerequisites: ['fis-termodinamica-avancada-entropia-absoluta-e-terceira-lei'],
      concepts: [
        ['Potencial químico', 'variação da energia livre por partícula adicionada a temperatura e pressão fixas', 'energia total de uma partícula do sistema'],
        ['Equilíbrio de fases', 'condição em que os potenciais químicos das fases em coexistência são iguais', 'condição em que as pressões das fases são iguais'],
        ['Equilíbrio químico', 'potenciais químicos de reagentes e produtos satisfazem a relação estequiométrica', 'concentração dos produtos igual à dos reagentes no equilíbrio'],
      ],
      formulas: ['$dG = -S\\,dT + V\\,dp + \\sum_i \\mu_i \\, dn_i$', '$\\mu_i(T, p) = \\mu_i^0(T) + RT \\ln a_i$'],
    },
    {
      id: 'fis-termodinamica-avancada-maquinas-termicas-e-bombas-de-calor',
      name: 'Máquinas térmicas e bombas de calor',
      description: 'Calcular coeficientes de desempenho de refrigeradores e bombas de calor.',
      order: 308,
      prerequisites: ['fis-termodinamica-avancada-potencial-quimico-e-equilibrio'],
      concepts: [
        ['Máquina térmica', 'dispositivo que converte parte do calor da fonte quente em trabalho', 'dispositivo que converte trabalho em calor com rendimento acima de 1'],
        ['Bomba de calor', 'dispositivo que transporta calor da fonte fria para a quente consumindo trabalho', 'dispositivo que cria energia térmica do nada'],
        ['Coeficiente de desempenho', 'razão entre o calor útil transferido e o trabalho consumido', 'razão entre o trabalho consumido e o calor útil transferido'],
      ],
      formulas: ['$COP_{ref} = \\frac{Q_C}{W}$', '$COP_{bc} = \\frac{Q_H}{W}$'],
      apps: ({ randint }) => {
        const w = randint(2, 8) * 10;
        const cop = randint(1, 4);
        const qc = w * cop;
        return [{
          type: 'numeric',
          statement: `Um refrigerador consome $W = ${w}$ J de trabalho e retira $Q_C = ${qc}$ J da fonte fria. Calcule o coeficiente de desempenho ($COP$).`,
          value: cop,
          explanation: `$COP = \\frac{Q_C}{W} = \\frac{${qc}}{${w}} = ${cop}$.`,
        }];
      },
    },
    {
      id: 'fis-termodinamica-avancada-sistemas-abertos-e-entalpia',
      name: 'Sistemas abertos e entalpia',
      description: 'Aplicar a primeira lei a volumes de controle usando entalpia.',
      order: 309,
      prerequisites: ['fis-termodinamica-avancada-maquinas-termicas-e-bombas-de-calor'],
      concepts: [
        ['Entalpia', '$H = U + pV$ aparece na primeira lei para processos a pressão constante', 'energia interna menos o trabalho de expansão em qualquer processo'],
        ['Volume de controle', 'região fixa no espaço através da qual o fluido escoa', 'massa fixa que acompanha o fluido'],
        ['Primeira lei para sistemas abertos', 'a variação de energia do volume de controle inclui fluxos de entalpia e energia cinética', 'vale a mesma forma da primeira lei para sistemas fechados, sem termos de fluxo'],
      ],
      formulas: ['$h = u + pv$', '$\\dot{Q} - \\dot{W} = \\sum \\dot{m}_{out} h_{out} - \\sum \\dot{m}_{in} h_{in}$'],
      apps: ({ randint }) => {
        const u = randint(1, 10) * 10;
        const p = randint(1, 5);
        const v = randint(1, 4);
        return [{
          type: 'numeric',
          statement: `Um fluido tem energia interna específica $u = ${u}$ J/kg, pressão $p = ${p}$ Pa e volume específico $v = ${v}$ m³/kg. Calcule a entalpia específica $h$ em J/kg.`,
          value: u + p * v,
          explanation: `$h = u + pv = ${u} + ${p} \\cdot ${v} = ${u + p * v}$ J/kg.`,
        }];
      },
    },
    {
      id: 'fis-termodinamica-avancada-exergia-e-irreversibilidade',
      name: 'Exergia e irreversibilidade',
      description: 'Quantificar trabalho útil disponível e exergia destruída.',
      order: 310,
      prerequisites: ['fis-termodinamica-avancada-sistemas-abertos-e-entalpia'],
      concepts: [
        ['Exergia', 'máximo trabalho útil que pode ser extraído de um sistema em um ambiente de referência', 'energia total contida no sistema sem referência'],
        ['Irreversibilidade', 'parte da exergia destruída pela geração de entropia', 'trabalho líquido produzido pelo sistema'],
        ['Eficiência exergética', 'razão entre a exergia útil obtida e a exergia fornecida', 'razão entre o calor rejeitado e o calor fornecido'],
      ],
      formulas: ['$E_x = (H - H_0) - T_0 (S - S_0)$', '$I = T_0 \\, \\Delta S_{ger}$'],
      apps: ({ randint }) => {
        const t0 = randint(2, 10) * 10;
        const ds = randint(1, 6);
        return [{
          type: 'numeric',
          statement: `Um processo gera $\\Delta S_{ger} = ${ds}$ J/K em um ambiente a $T_0 = ${t0}$ K. Calcule a exergia destruída (irreversibilidade) em joules.`,
          value: t0 * ds,
          explanation: `$I = T_0 \\, \\Delta S_{ger} = ${t0} \\cdot ${ds} = ${t0 * ds}$ J.`,
        }];
      },
    },
    {
      id: 'fis-termodinamica-avancada-dilatacao-e-compressibilidade',
      name: 'Dilatação e compressibilidade',
      description: 'Relacionar coeficientes de expansão térmica e compressibilidade isotérmica.',
      order: 311,
      prerequisites: ['fis-termodinamica-avancada-exergia-e-irreversibilidade'],
      concepts: [
        ['Coeficiente de expansão térmica', '$\\alpha = \\frac{1}{V}\\left(\\frac{\\partial V}{\\partial T}\\right)_p$', 'razão entre pressão e temperatura do sistema'],
        ['Compressibilidade isotérmica', '$\\kappa_T = -\\frac{1}{V}\\left(\\frac{\\partial V}{\\partial p}\\right)_T$', 'variação da entropia com a pressão'],
        ['Relação entre coeficientes', 'a diferença entre as capacidades térmicas a pressão e a volume depende de $\\alpha$, $\\kappa_T$ e $T$', 'a diferença $C_p - C_V$ é sempre nula para gases'],
      ],
      formulas: ['$C_p - C_V = \\frac{T V \\alpha^2}{\\kappa_T}$'],
      apps: ({ randint, pick, decimal }) => {
        const a = pick([1, 2, 5]);
        const n = randint(1, 5);
        const dT = 10 * randint(1, 4);
        const dv = (10 * n * a * dT) / 1000;
        return [{
          type: 'numeric',
          statement: `Um corpo de volume $V = ${10 * n}$ L tem coeficiente de expansão $\\alpha = ${a} \\times 10^{-3}$ K⁻¹. Para $\\Delta T = ${dT}$ K a pressão constante, calcule $\\Delta V$ em litros.`,
          value: decimal(dv),
          explanation: `$\\Delta V = V \\alpha \\Delta T = ${10 * n} \\cdot ${a} \\times 10^{-3} \\cdot ${dT} = ${decimal(dv)}$ L.`,
        }];
      },
    },
    {
      id: 'fis-termodinamica-avancada-capacidades-calorificas-e-dulong-petit',
      name: 'Capacidades caloríficas',
      description: 'Distinguir calores específicos e aplicar Dulong–Petit e a relação de Mayer.',
      order: 312,
      prerequisites: ['fis-termodinamica-avancada-dilatacao-e-compressibilidade'],
      concepts: [
        ['Capacidade térmica', 'razão entre o calor transferido e a variação de temperatura', 'energia interna total independente da temperatura'],
        ['Calor específico a pressão constante', 'capacidade térmica por unidade de massa em processo isobárico', 'capacidade térmica por mol em processo isocórico'],
        ['Lei de Dulong–Petit', 'a capacidade térmica molar de sólidos tende a $3R$ em temperaturas altas', 'a capacidade térmica molar dos sólidos cresce sem limite com a temperatura'],
      ],
      formulas: ['$C_p - C_V = nR$', '$Q = m c \\Delta T$'],
      apps: ({ randint }) => {
        const m = randint(1, 5);
        const c = randint(1, 4) * 100;
        const dt = randint(1, 5) * 10;
        return [{
          type: 'numeric',
          statement: `Uma massa $m = ${m}$ kg de material com calor específico $c = ${c}$ J/(kg K) sofre $\\Delta T = ${dt}$ K. Calcule o calor absorvido em joules.`,
          value: m * c * dt,
          explanation: `$Q = m c \\Delta T = ${m} \\cdot ${c} \\cdot ${dt} = ${m * c * dt}$ J.`,
        }];
      },
    },
    {
      id: 'fis-termodinamica-avancada-termodinamica-magnetica',
      name: 'Termodinâmica magnética',
      description: 'Tratar materiais magnéticos com trabalho de magnetização e efeito magnetocalórico.',
      order: 313,
      prerequisites: ['fis-termodinamica-avancada-capacidades-calorificas-e-dulong-petit'],
      concepts: [
        ['Trabalho magnético', 'trabalho realizado variando a magnetização em um campo externo', 'trabalho realizado apenas por expansão de volume'],
        ['Equação de estado magnética', 'relação entre magnetização, campo aplicado e temperatura', 'relação entre pressão, volume e entropia'],
        ['Efeito magnetocalórico', 'aquecimento ou resfriamento de um material magnético ao variar o campo aplicado', 'aumento da magnetização quando a temperatura cresce em todo material'],
      ],
      formulas: ['$dU = T\\,dS + \\mu_0 H\\,dM$'],
    },
  ],
};
