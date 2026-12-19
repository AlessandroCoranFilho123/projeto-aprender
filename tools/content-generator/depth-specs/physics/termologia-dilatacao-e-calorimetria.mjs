export default {
  discipline: 'physics',
  subject: 'termologia-dilatacao-e-calorimetria',
  orderIndex: 15,
  title: 'Termologia, dilatação e calorimetria',
  description: 'Trilha completa de termologia, dilatação e calorimetria, do básico ao intermediário.',
  context: 'Temperatura mede a agitação térmica; dilatação e trocas de calor explicam desde trilhos até o equilíbrio térmico em um copo de água misturada.',
  resources: [
    { title: 'Wikipédia — Dilatação térmica', url: 'https://pt.wikipedia.org/wiki/Dilata%C3%A7%C3%A3o_t%C3%A9rmica', kind: 'article' },
    { title: 'Wikipédia — Calorimetria', url: 'https://pt.wikipedia.org/wiki/Calorimetria', kind: 'article' },
    { title: 'Wikipédia — Calor específico', url: 'https://pt.wikipedia.org/wiki/Calor_espec%C3%ADfico', kind: 'article' },
  ],
  skills: [
    {
      id: 'fis-term-temperatura-escalas',
      name: 'Temperatura e escalas termométricas',
      description: 'Converter entre Celsius, Kelvin e Fahrenheit e reconhecer equilíbrio térmico.',
      order: 101,
      prerequisites: [],
      concepts: [
        ['Temperatura', 'grandeza que mede o grau de agitação térmica média das partículas', 'quantidade total de calor armazenada no corpo'],
        ['Equilíbrio térmico', 'estado em que corpos em contato têm a mesma temperatura e não há troca líquida de calor', 'estado em que os corpos têm a mesma quantidade de calor, mesmo com temperaturas diferentes'],
        ['Escala Celsius', 'escala em que a água ferve a 100 °C e congela a 0 °C ao nível do mar', 'escala absoluta que começa no zero absoluto'],
        ['Escala Kelvin', 'escala absoluta com $T = T_C + 273$, usada em cálculos termodinâmicos', 'escala relativa em que 0 K corresponde ao ponto de fusão da água'],
      ],
      formulas: ['$T_K = T_C + 273$'],
      apps: ({ randint, pick }) => {
        const C = randint(-50, 100);
        const K = C + 273;
        const Cf = pick([-40, 0, 20, 100]);
        const F = 1.8 * Cf + 32;
        return [
          {
            type: 'numeric',
            statement: `Qual é a temperatura em kelvin correspondente a ${C} °C? (use T_K = T_C + 273)`,
            value: K,
            explanation: `T_K = ${C} + 273 = ${K} K.`,
          },
          {
            type: 'numeric',
            statement: `Qual é a temperatura em Fahrenheit correspondente a ${Cf} °C? (use F = 1,8C + 32)`,
            value: F,
            explanation: `F = 1,8·(${Cf}) + 32 = ${F} °F.`,
          },
          {
            type: 'mc',
            statement: 'Dois corpos em contato, isolados do ambiente, atingem o equilíbrio térmico quando:',
            correct: 'têm a mesma temperatura e o calor líquido trocado se anula',
            wrong: [
              'têm a mesma quantidade de calor armazenada',
              'o corpo mais quente perde toda a sua energia',
              'as massas dos dois corpos se igualam',
            ],
            explanation: 'No equilíbrio térmico as temperaturas se igualam e cessa a troca líquida de calor, independentemente das massas e dos materiais.',
          },
        ];
      },
    },
    {
      id: 'fis-term-dilatacao-linear',
      name: 'Dilatação linear',
      description: 'Calcular a variação de comprimento de uma barra e dependência do material.',
      order: 102,
      prerequisites: ['fis-term-temperatura-escalas'],
      concepts: [
        ['Dilatação linear', '$\\Delta L = L_0 \\alpha \\Delta T$', '$\\Delta L = L_0 \\alpha$ sem depender da variação de temperatura'],
        ['Coeficiente de dilatação linear', 'mede a variação relativa de comprimento por grau, em °C⁻¹', 'mede o comprimento final do material em metros'],
        ['Comprimento final', '$L = L_0 (1 + \\alpha \\Delta T)$', '$L = L_0 \\alpha \\Delta T$, esquecendo o comprimento inicial'],
        ['Dependência do material', 'cada material tem seu coeficiente e por isso dilata de forma diferente', 'todos os materiais dilatam igualmente para a mesma variação de temperatura'],
      ],
      formulas: ['$\\Delta L = L_0 \\alpha \\Delta T$'],
      apps: ({ pick, decimal }) => {
        const L0 = pick([1, 2, 5]);
        const dT = pick([50, 100, 150, 200]);
        const mm = L0 * dT * 0.02;
        const m = L0 * 2e-5 * dT;
        const Lf = L0 + m;
        return [
          {
            type: 'numeric',
            statement: `Uma barra de ${L0} m de comprimento, com coeficiente de dilatação linear $2\\times10^{-5}$ °C⁻¹, sofre variação de temperatura de ${dT} °C. Qual é a dilatação, em milímetros?`,
            value: mm,
            explanation: `ΔL = L₀αΔT = ${L0}·2×10⁻⁵·${dT} = ${decimal(m)} m = ${decimal(mm)} mm.`,
          },
          {
            type: 'numeric',
            statement: `Uma barra de ${L0} m, com coeficiente de dilatação linear $2\\times10^{-5}$ °C⁻¹, é aquecida em ${dT} °C. Qual é o comprimento final, em metros?`,
            value: Lf,
            explanation: `L = L₀(1 + αΔT) = ${L0}·(1 + 2×10⁻⁵·${dT}) = ${decimal(Lf)} m.`,
          },
          {
            type: 'mc',
            statement: 'Uma chapa metálica com um orifício é aquecida. O diâmetro do orifício:',
            correct: 'aumenta, como se o orifício fosse feito do próprio material da chapa',
            wrong: [
              'diminui, pois o material se expande em direção ao centro',
              'permanece igual, pois não há material dentro do orifício',
              'depende do metal: em uns aumenta, em outros diminui',
            ],
            explanation: 'A dilatação térmica é uma expansão homotética: o orifício dilata como uma região do material, com o mesmo coeficiente.',
          },
        ];
      },
    },
    {
      id: 'fis-term-dilatacao-area-volume',
      name: 'Dilatação superficial e volumétrica',
      description: 'Relacionar os coeficientes de dilatação e analisar orifícios em chapas.',
      order: 103,
      prerequisites: ['fis-term-dilatacao-linear'],
      concepts: [
        ['Dilatação superficial', '$\\Delta A = A_0 \\beta \\Delta T$ com $\\beta = 2\\alpha$', '$\\Delta A = A_0 \\alpha \\Delta T$ usando o coeficiente linear'],
        ['Dilatação volumétrica', '$\\Delta V = V_0 \\gamma \\Delta T$ com $\\gamma = 3\\alpha$', '$\\Delta V = V_0 \\alpha \\Delta T$ usando o coeficiente linear'],
        ['Relação entre coeficientes', '$\\beta = 2\\alpha$ e $\\gamma = 3\\alpha$ para sólidos isotrópicos', '$\\alpha = 2\\beta = 3\\gamma$, invertendo a relação'],
        ['Orifício em chapa', 'o orifício dilata como se fosse feito do material da chapa', 'o orifício diminui porque o material ao redor se expande'],
      ],
      formulas: ['$\\beta = 2\\alpha$', '$\\gamma = 3\\alpha$'],
      apps: ({ pick, decimal }) => {
        const V0 = pick([100, 200, 500]);
        const dT = pick([50, 100]);
        const dV = V0 * 3e-5 * dT;
        return [
          {
            type: 'tf',
            statement: 'Para um mesmo sólido isotrópico, o coeficiente volumétrico é o triplo do linear.',
            answer: true,
            explanation: 'As três dimensões dilatem com α, então o volume varia com γ = 3α (e a área com β = 2α).',
          },
          {
            type: 'numeric',
            statement: `Um corpo de volume inicial ${V0} cm³, com coeficiente de dilatação volumétrica $3\\times10^{-5}$ °C⁻¹, sofre variação de ${dT} °C. Qual é a variação de volume, em cm³?`,
            value: dV,
            explanation: `ΔV = V₀γΔT = ${V0}·3×10⁻⁵·${dT} = ${decimal(dV)} cm³.`,
          },
          {
            type: 'mc',
            statement: 'O coeficiente de dilatação superficial β de um sólido isotrópico é:',
            correct: 'o dobro do linear: β = 2α',
            wrong: [
              'igual ao linear: β = α',
              'o triplo do linear: β = 3α',
              'a metade do linear: β = α/2',
            ],
            explanation: 'A área é produto de duas dimensões lineares, então β = 2α; o volume, de três, γ = 3α.',
          },
        ];
      },
    },
    {
      id: 'fis-term-calor-sensivel',
      name: 'Calor sensível e capacidade térmica',
      description: 'Calcular calor sensível, calor específico e capacidade térmica.',
      order: 104,
      prerequisites: ['fis-term-dilatacao-area-volume'],
      concepts: [
        ['Calor sensível', '$Q = m c \\Delta T$, que altera a temperatura sem mudar o estado', 'calor que provoca mudança de fase sem alterar a temperatura'],
        ['Calor específico', 'quantidade de calor por unidade de massa e de temperatura, em cal/(g·°C)', 'quantidade total de calor que um corpo pode armazenar'],
        ['Capacidade térmica', '$C = m c$, calor por grau de variação, em cal/°C', 'calor necessário para fundir o corpo a 0 °C'],
        ['Dependência da massa', 'para o mesmo material, a capacidade térmica cresce com a massa', 'a capacidade térmica não muda quando a massa dobra'],
      ],
      formulas: ['$Q = m c \\Delta T$', '$C = m c$'],
      apps: ({ randint, pick }) => {
        const m = randint(10, 100);
        const dT = randint(5, 50);
        const Q = m * dT;
        const c = pick([0.5, 1]);
        const C = m * c;
        return [
          {
            type: 'numeric',
            statement: `Qual é o calor necessário, em calorias, para aquecer ${m} g de água em ${dT} °C? (use c = 1 cal/(g·°C))`,
            value: Q,
            explanation: `Q = m c ΔT = ${m}·1·${dT} = ${Q} cal.`,
          },
          {
            type: 'numeric',
            statement: `Qual é a capacidade térmica, em cal/°C, de ${m} g de uma substância de calor específico ${String(c).replace('.', ',')} cal/(g·°C)?`,
            value: C,
            explanation: `C = m c = ${m}·${String(c).replace('.', ',')} = ${C} cal/°C.`,
          },
          {
            type: 'mc',
            statement: 'A quantidade de calor sensível necessária para aquecer um corpo é maior quando:',
            correct: 'a massa, o calor específico ou a variação de temperatura são maiores',
            wrong: [
              'apenas a temperatura final é maior',
              'o corpo tem maior volume',
              'a substância tem menor calor específico',
            ],
            explanation: 'Q = m c ΔT: qualquer aumento em m, c ou ΔT aumenta o calor necessário.',
          },
        ];
      },
    },
    {
      id: 'fis-term-calor-latente',
      name: 'Calor latente e mudanças de fase',
      description: 'Calcular calor de fusão e vaporização e interpretar a mudança de fase.',
      order: 105,
      prerequisites: ['fis-term-calor-sensivel'],
      concepts: [
        ['Calor latente de mudança de fase', '$Q = m L$, que muda a fase sem alterar a temperatura', 'calor que sempre aumenta a temperatura durante a fusão'],
        ['Calor latente de fusão', 'quantidade de calor por grama para fundir a substância no ponto de fusão', 'calor para vaporizar a substância no ponto de ebulição'],
        ['Calor latente de vaporização', 'quantidade de calor por grama para vaporizar no ponto de ebulição', 'calor para fundir a substância, que é sempre maior'],
        ['Durante a mudança de fase', 'a temperatura permanece constante enquanto a massa muda de fase', 'a temperatura sobe continuamente enquanto o gelo derrete'],
      ],
      formulas: ['$Q = m L$'],
      apps: ({ randint }) => {
        const m = randint(10, 100);
        const Q = 80 * m;
        const Qv = 540 * m;
        return [
          {
            type: 'numeric',
            statement: `Qual é o calor necessário, em calorias, para fundir ${m} g de gelo a 0 °C? (use L_f = 80 cal/g)`,
            value: Q,
            explanation: `Q = m L = ${m}·80 = ${Q} cal.`,
          },
          {
            type: 'numeric',
            statement: `Qual é o calor necessário, em calorias, para vaporizar ${m} g de água a 100 °C? (use L_v = 540 cal/g)`,
            value: Qv,
            explanation: `Q = m L = ${m}·540 = ${Qv} cal.`,
          },
          {
            type: 'mc',
            statement: 'Durante a fusão do gelo, à pressão constante, a temperatura:',
            correct: 'permanece em 0 °C enquanto houver gelo derretendo',
            wrong: [
              'sobe continuamente com o calor recebido',
              'diminui, pois o gelo absorve calor',
              'oscila entre 0 °C e 100 °C',
            ],
            explanation: 'Enquanto coexistem gelo e água, o calor recebido é latente e a temperatura fica constante em 0 °C.',
          },
        ];
      },
    },
    {
      id: 'fis-term-trocas-calor',
      name: 'Trocas de calor e equilíbrio térmico',
      description: 'Aplicar a conservação de energia em misturas e calorímetros.',
      order: 106,
      prerequisites: ['fis-term-calor-latente'],
      concepts: [
        ['Princípio das trocas de calor', 'em sistema isolado, $\\sum Q = 0$: o calor cedido é recebido', 'o corpo mais quente sempre ganha calor do mais frio'],
        ['Equilíbrio térmico em calorimetria', 'a temperatura final se calcula igualando as quantidades de calor trocadas', 'é a média aritmética simples das temperaturas iniciais, independentemente das massas'],
        ['Calorímetro ideal', 'recipiente adiabático de capacidade térmica desprezível nas análises', 'recipiente que participa das trocas com capacidade térmica infinita'],
        ['Sistema isolado termicamente', 'não troca calor com o ambiente externo durante as medições', 'sistema em que não há troca de calor entre os corpos internos'],
      ],
      formulas: ['$\\sum Q = 0$'],
      apps: ({ randint }) => {
        const m = randint(1, 5);
        const T1 = 2 * randint(31, 45);
        const T2 = 2 * randint(5, 15);
        const Tf = (T1 + T2) / 2;
        const T2b = randint(10, 20);
        const Tfb = randint(30, 40);
        const T1b = 3 * Tfb - 2 * T2b;
        return [
          {
            type: 'numeric',
            statement: `Misturam-se ${m} g de água a ${T1} °C com ${m} g de água a ${T2} °C em um recipiente ideal. Qual é a temperatura final, em °C?`,
            value: Tf,
            explanation: `Massas iguais e mesmo calor específico: T_f = (T₁ + T₂)/2 = (${T1} + ${T2})/2 = ${Tf} °C.`,
          },
          {
            type: 'numeric',
            statement: `Misturam-se 100 g de água a ${T1b} °C com 200 g de água a ${T2b} °C em um recipiente ideal. Qual é a temperatura final, em °C?`,
            value: Tfb,
            explanation: `∑Q = 0: 100·(T_f - ${T1b}) + 200·(T_f - ${T2b}) = 0, logo T_f = (${T1b} + 2·${T2b})/3 = ${Tfb} °C.`,
          },
          {
            type: 'mc',
            statement: 'Em um sistema termicamente isolado, a condição ∑Q = 0 significa que:',
            correct: 'todo o calor cedido por uns corpos é absorvido por outros, sem perdas para o ambiente',
            wrong: [
              'o calor total trocado é sempre positivo',
              'a temperatura final é a soma das temperaturas iniciais',
              'não há troca de calor entre os corpos',
            ],
            explanation: 'A energia térmica se conserva dentro do sistema isolado: a soma dos calores recebidos e cedidos (com sinais) é nula.',
          },
        ];
      },
    },
    {
      id: 'fis-term-dilatacao-liquidos',
      name: 'Dilatação de líquidos',
      description: 'Distinguir dilatação aparente e real de líquidos em recipientes.',
      order: 201,
      prerequisites: ['fis-term-trocas-calor'],
      concepts: [
        ['Dilatação aparente', 'dilatação do líquido menos a do recipiente: $\\gamma_{ap} = \\gamma_L - \\gamma_R$', 'dilatação do líquido somada à do recipiente'],
        ['Dilatação real do líquido', 'considera o recipiente dilatado: $\\Delta V_{real} = \\Delta V_{ap} + \\Delta V_{recipiente}$', 'é igual à aparente, pois o recipiente não dilata'],
        ['Coeficiente de dilatação de líquidos', 'em geral maior que o dos sólidos, da ordem de $10^{-3}$ °C⁻¹ para líquidos', 'menor que o dos sólidos, pois líquidos não têm forma própria'],
        ['Transbordamento', 'ocorre quando a dilatação do líquido supera a do recipiente', 'ocorre porque o líquido perde massa ao ser aquecido'],
      ],
      formulas: ['$\\gamma_{ap} = \\gamma_L - \\gamma_R$'],
      apps: ({ pick }) => {
        const gL = pick([10, 20]);
        const gR = pick([1, 5]);
        const gap = gL - gR;
        return [
          {
            type: 'tf',
            statement: 'Ao aquecer um frasco cheio de líquido, ele pode transbordar porque o líquido dilata mais que o vidro.',
            answer: true,
            explanation: 'O líquido tem coeficiente de dilatação maior que o do recipiente; o excesso aparece como dilatação aparente e transborda.',
          },
          {
            type: 'numeric',
            statement: `O coeficiente de dilatação real de um líquido é ${gL}×10⁻⁴ °C⁻¹ e o do recipiente é ${gR}×10⁻⁴ °C⁻¹. Qual é o coeficiente de dilatação aparente, em 10⁻⁴ °C⁻¹?`,
            value: gap,
            explanation: `γ_ap = γ_L - γ_R = (${gL} - ${gR})×10⁻⁴ = ${gap}×10⁻⁴ °C⁻¹.`,
          },
          {
            type: 'mc',
            statement: 'Ao aquecer um recipiente cheio de líquido, o transbordamento ocorre quando:',
            correct: 'a dilatação do líquido supera a do recipiente',
            wrong: [
              'o líquido perde massa ao aquecer',
              'o recipiente dilata mais que o líquido',
              'a temperatura atinge exatamente 100 °C',
            ],
            explanation: 'O que transborda é o excesso da dilatação real do líquido sobre a do recipiente: a dilatação aparente.',
          },
        ];
      },
    },
    {
      id: 'fis-term-transmissao-calor',
      name: 'Condução, convecção e radiação',
      description: 'Identificar os três processos de transferência de calor e suas condições.',
      order: 202,
      prerequisites: ['fis-term-dilatacao-liquidos'],
      concepts: [
        ['Condução', 'transferência de calor por contato entre partículas, sem transporte de matéria, típica em sólidos', 'transferência que ocorre apenas em fluidos, com movimento de massa'],
        ['Convecção', 'transferência por movimento de massas de fluido, como ar quente que sobe', 'transferência que ocorre no vácuo, por ondas eletromagnéticas'],
        ['Radiação', 'transferência por ondas eletromagnéticas, que ocorre inclusive no vácuo', 'transferência que depende de um meio material para se propagar'],
        ['Condutor e isolante', 'metais conduzem bem por elétrons livres; ar e materiais porosos isolam', 'isolantes impedem completamente qualquer transferência de calor'],
      ],
      apps: () => [
        {
          type: 'mc',
          statement: 'No vácuo, o calor se transmite por:',
          correct: 'radiação',
          wrong: [
            'condução',
            'convecção',
            'condução e convecção, mas não radiação',
          ],
          explanation: 'Condução e convecção precisam de meio material; a radiação é a única que atravessa o vácuo, por ondas eletromagnéticas.',
        },
        {
          type: 'mc',
          statement: 'Em uma panela de metal com cabo de plástico, o cabo não queima a mão porque:',
          correct: 'o plástico é mau condutor de calor, ao contrário do metal',
          wrong: [
            'o plástico não recebe calor do metal',
            'o metal conduz pior o calor do que o plástico',
            'o cabo está mais frio por não ter contato com a panela',
          ],
          explanation: 'A condução térmica é rápida nos metais e lenta nos isolantes como o plástico, que limita o fluxo de calor até a mão.',
        },
      ],
    },
    {
      id: 'fis-term-lei-fourier',
      name: 'Lei de Fourier',
      description: 'Calcular o fluxo de calor em uma parede e comparar materiais.',
      order: 203,
      prerequisites: ['fis-term-transmissao-calor'],
      concepts: [
        ['Lei de Fourier', '$\\Phi = \\frac{k A \\Delta T}{L}$, fluxo de calor pela parede', '$\\Phi = k A \\Delta T L$, multiplicando pela espessura'],
        ['Condutividade térmica', 'propriedade do material, em W/(m·K), que mede a facilidade de conduzir calor', 'espessura da parede dividida pela área'],
        ['Fluxo de calor', 'energia térmica transferida por unidade de tempo, em watts', 'energia acumulada na parede, sem transferência'],
        ['Resistência térmica', 'oposição à condução, igual a $L/(kA)$', 'inversa da espessura, crescendo com o k do material'],
      ],
      formulas: ['$\\Phi = \\frac{k A \\Delta T}{L}$', '$R_{t} = \\frac{L}{k A}$'],
      apps: ({ randint }) => {
        const A = randint(1, 4);
        const dT = randint(10, 40);
        const phi = 5 * A * dT;
        const phi2 = 10 * A * dT;
        const phiHalf = phi2 / 2;
        return [
          {
            type: 'numeric',
            statement: `Uma parede de ${A} m² e 0,1 m de espessura, com condutividade de 0,5 W/(m·K), separa ambientes com diferença de temperatura de ${dT} °C. Qual é o fluxo de calor, em watts?`,
            value: phi,
            explanation: `Φ = k A ΔT/L = 0,5·${A}·${dT}/0,1 = ${phi} W.`,
          },
          {
            type: 'numeric',
            statement: `Uma parede de ${A} m² conduz um fluxo de calor de ${phi2} W. Dobrando a espessura, mantendo a área e a diferença de temperatura, qual é o novo fluxo, em watts?`,
            value: phiHalf,
            explanation: `Φ é inversamente proporcional à espessura L: com 2L, Φ' = ${phi2}/2 = ${phiHalf} W.`,
          },
          {
            type: 'mc',
            statement: 'A resistência térmica de uma parede, R_t = L/(kA):',
            correct: 'aumenta com a espessura e diminui com a condutividade e a área',
            wrong: [
              'aumenta com a condutividade e a área',
              'depende apenas da diferença de temperatura',
              'é a mesma para qualquer material',
            ],
            explanation: 'R_t = L/(kA): parede mais espessa resiste mais; material mais condutor (k maior) ou área maior resiste menos.',
          },
        ];
      },
    },
    {
      id: 'fis-term-calorimetria-experimental',
      name: 'Calorimetria experimental',
      description: 'Usar calorímetros e o método das misturas para medir calor específico.',
      order: 204,
      prerequisites: ['fis-term-lei-fourier'],
      concepts: [
        ['Calorímetro de misturas', 'recipiente isolado em que se mede o calor trocado entre corpos, sem perdas ao ambiente', 'aparelho que mede temperatura sem isolar o sistema'],
        ['Método das misturas', 'determina calor específico igualando o calor cedido ao recebido', 'determina a massa da substância a partir da cor da mistura'],
        ['Correção da capacidade do calorímetro', 'soma-se $C_{cal} \\Delta T$ às trocas quando ela não é desprezível', 'ignora-se sempre a capacidade do calorímetro, pois ela nunca importa'],
        ['Equivalente em água', 'massa de água com a mesma capacidade térmica do calorímetro', 'massa total de água colocada no calorímetro'],
      ],
      apps: () => [
        {
          type: 'tf',
          statement: 'Em um calorímetro ideal, não há troca de calor com o ambiente.',
          answer: true,
          explanation: 'O calorímetro ideal é adiabático e de capacidade térmica desprezível, então as trocas ocorrem apenas entre os corpos internos.',
        },
        {
          type: 'mc',
          statement: 'No método das misturas, a equação básica para determinar o calor específico de uma amostra é:',
          correct: 'm₁c₁(T₁ - T_f) = m₂c₂(T_f - T₂), igualando o calor cedido ao recebido',
          wrong: [
            'm₁c₁T₁ = m₂c₂T₂, ignorando a temperatura final',
            'm₁c₁ + m₂c₂ = T_f, somando capacidades',
            'Q = P·t, usando apenas a potência do aquecedor',
          ],
          explanation: 'Em um calorímetro ideal, ∑Q = 0: o calor cedido pela amostra quente é igual ao recebido pela água fria (e pelo calorímetro, quando C não é desprezível).',
        },
      ],
    },
    {
      id: 'fis-term-curvas-aquecimento',
      name: 'Curvas de aquecimento',
      description: 'Interpretar gráficos T × Q e patamares de mudança de fase.',
      order: 205,
      prerequisites: ['fis-term-calorimetria-experimental'],
      concepts: [
        ['Curva de aquecimento', 'gráfico T × Q com patamares nas mudanças de fase', 'gráfico linear em todo o intervalo, pois o calor é sempre sensível'],
        ['Patamar de fusão', 'trecho horizontal em que a temperatura não muda durante a fusão', 'trecho em que a substância para de receber calor'],
        ['Inclinação da curva', 'quanto maior a massa ou o calor específico, menor a inclinação para a mesma potência', 'quanto maior o calor específico, maior a inclinação'],
        ['Diagrama de fases', 'mostra sólido, líquido e vapor em função de pressão e temperatura', 'mostra apenas a energia recebida em função do tempo'],
      ],
      apps: () => [
        {
          type: 'tf',
          statement: 'Durante uma mudança de fase à pressão constante, a temperatura permanece constante.',
          answer: true,
          explanation: 'Enquanto coexistem duas fases, o calor recebido é latente e a temperatura não varia.',
        },
        {
          type: 'mc',
          statement: 'No patamar de uma curva T × Q, durante a fusão de uma substância pura:',
          correct: 'a temperatura fica constante e o calor recebido é latente',
          wrong: [
            'a temperatura sobe com o calor recebido',
            'a substância deixa de receber calor',
            'o calor recebido aumenta a massa de gelo',
          ],
          explanation: 'O patamar horizontal indica mudança de fase: todo o calor recebido transforma o estado, sem alterar a temperatura.',
        },
      ],
    },
    {
      id: 'fis-term-potencia-termica',
      name: 'Potência térmica e aquecimento',
      description: 'Relacionar potência, tempo e energia em aquecedores.',
      order: 206,
      prerequisites: ['fis-term-curvas-aquecimento'],
      concepts: [
        ['Potência térmica', '$P = Q/\\Delta t$, energia por tempo, em watts', '$P = Q \\Delta t$, multiplicando pelo tempo'],
        ['Aquecimento elétrico', 'a potência dissipada pelo resistor aquece a água: $P = U i$', 'toda a potência elétrica se converte em calor mesmo sem resistência'],
        ['Energia necessária', '$Q = P \\Delta t$ e $Q = m c \\Delta T$ podem ser combinados', 'a energia depende apenas da potência, não do tempo'],
        ['Rendimento térmico', 'fração da energia que efetivamente aquece o sistema', 'sempre igual a 100% em aquecedores reais'],
      ],
      formulas: ['$P = \\frac{Q}{\\Delta t}$', '$Q = m c \\Delta T$'],
      apps: ({ pick }) => {
        const P = pick([10, 20, 50]);
        const m = pick([100, 200]);
        const dT = pick([10, 20]);
        const Q = m * dT;
        const t = Q / P;
        const Pe = pick([200, 500, 1000]);
        const te = pick([10, 60]);
        return [
          {
            type: 'numeric',
            statement: `Um aquecedor fornece ${P} cal/s a ${m} g de água (c = 1 cal/(g·°C)). Em quantos segundos a temperatura sobe ${dT} °C?`,
            value: t,
            explanation: `Q = m c ΔT = ${m}·1·${dT} = ${Q} cal; Δt = Q/P = ${Q}/${P} = ${t} s.`,
          },
          {
            type: 'numeric',
            statement: `Um aquecedor de ${Pe} W funciona por ${te} s. Qual é a energia fornecida, em joules?`,
            value: Pe * te,
            explanation: `Q = P·Δt = ${Pe}·${te} = ${Pe * te} J.`,
          },
          {
            type: 'mc',
            statement: 'O rendimento de um aquecedor real é menor que 100% porque:',
            correct: 'parte da energia se perde para o ambiente em vez de aquecer a água',
            wrong: [
              'a energia total não se conserva no aquecedor',
              'o resistor não dissipa energia elétrica',
              'a potência elétrica é maior que a potência térmica total',
            ],
            explanation: 'A energia se conserva, mas nem toda a potência dissipada no resistor chega à água: há perdas por condução, convecção e radiação.',
          },
        ];
      },
    },
    {
      id: 'fis-term-isolamento',
      name: 'Isolamento térmico',
      description: 'Explicar a garrafa térmica, roupas e vidros duplos.',
      order: 207,
      prerequisites: ['fis-term-potencia-termica'],
      concepts: [
        ['Isolamento térmico', 'reduz a transferência de calor usando materiais de baixa condutividade', 'impede totalmente qualquer troca de calor, mesmo com tempo infinito'],
        ['Garrafa térmica', 'combina paredes espelhadas, vácuo e tampa isolante para reduzir condução, convecção e radiação', 'usa um material que impede apenas a condução, mas não a radiação'],
        ['Casaco de frio', 'isola o corpo do ambiente, reduzindo a perda de calor', 'aquece o corpo gerando calor próprio'],
        ['Janelas duplas', 'a camada de ar entre vidros reduz a condução e a convecção', 'aumenta a condução porque há dois vidros'],
      ],
      apps: () => [
        {
          type: 'tf',
          statement: 'Um casaco de lã aquece o corpo porque gera calor próprio.',
          answer: false,
          explanation: 'O casaco não gera calor: ele isola e reduz a perda de calor do corpo para o ambiente.',
        },
        {
          type: 'mc',
          statement: 'Uma garrafa térmica reduz as trocas de calor porque:',
          correct: 'combina paredes espelhadas, vácuo e tampa isolante, limitando condução, convecção e radiação',
          wrong: [
            'aquece o líquido internamente para compensar perdas',
            'impede totalmente qualquer troca de calor, por tempo infinito',
            'usa apenas um material que bloqueia a condução',
          ],
          explanation: 'O vácuo elimina condução e convecção; as paredes espelhadas reduzem a radiação; a tampa isolante fecha o caminho restante.',
        },
      ],
    },
    {
      id: 'fis-term-aplicacoes-cotidiano',
      name: 'Aplicações no cotidiano',
      description: 'Explicar panela de pressão, sensação térmica, cores e geladeira.',
      order: 208,
      prerequisites: ['fis-term-isolamento'],
      concepts: [
        ['Panela de pressão', 'aumenta a pressão e eleva o ponto de ebulição, acelerando o cozimento', 'diminui a pressão para ferver mais rápido a temperatura menor'],
        ['Sensação térmica percebida', 'depende de vento, umidade e radiação, não só da temperatura do ar', 'é a temperatura real medida pelo termômetro'],
        ['Roupa escura no sol', 'absorve mais radiação e esquenta mais que roupa clara', 'reflete mais radiação e por isso esquenta mais'],
        ['Geladeira', 'remove calor do interior e o libera no ambiente externo, gastando trabalho', 'cria frio do nada, sem transferência de calor para fora'],
      ],
      apps: () => [
        {
          type: 'mc',
          statement: 'O que explica o cozimento mais rápido dos alimentos na panela de pressão?',
          correct: 'a pressão maior eleva o ponto de ebulição da água',
          wrong: [
            'a pressão menor reduz o ponto de ebulição',
            'o vapor impede a transferência de calor',
            'a tampa aumenta a temperatura do fogo',
          ],
          explanation: 'Com mais pressão, a água ferve acima de 100 °C, e o alimento cozinha mais rápido nessa temperatura maior.',
        },
        {
          type: 'mc',
          statement: 'A geladeira mantém o interior frio porque:',
          correct: 'remove calor do interior e o libera no ambiente externo, consumindo trabalho',
          wrong: [
            'cria frio do nada',
            'apenas isola o interior do ambiente, sem gastar energia',
            'absorve calor sem liberá-lo em lugar nenhum',
          ],
          explanation: 'A geladeira é uma bomba de calor: retira calor do interior (que esfria) e o descarrega atrás, no ambiente, gastando energia elétrica.',
        },
      ],
    },
  ],
};
