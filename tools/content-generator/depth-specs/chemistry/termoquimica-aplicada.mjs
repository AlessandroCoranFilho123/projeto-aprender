// Spec do tema Termoquímica aplicada e espontaneidade.
export default {
  discipline: 'chemistry',
  subject: 'termoquimica-aplicada',
  orderIndex: 19,
  title: 'Termoquímica aplicada e espontaneidade',
  description: 'Entalpia, reações exotérmicas e endotérmicas, diagramas de energia, equações termoquímicas, calorimetria, lei de Hess, entalpias de formação e combustão, energia de ligação, entropia, energia de Gibbs e espontaneidade.',
  context: 'Este tema aplica a energia das reações a cálculos e à previsão de espontaneidade.',
  resources: [
    { title: 'Wikipédia — Termoquímica', url: 'https://pt.wikipedia.org/wiki/Termoqu%C3%ADmica', kind: 'article' },
    { title: 'Wikipédia — Energia livre de Gibbs', url: 'https://pt.wikipedia.org/wiki/Energia_livre_de_Gibbs', kind: 'article' },
  ],
  skills: [
    {
      id: 'qui-termoquimica-aplicada-entalpia',
      name: 'Entalpia',
      description: 'Definir entalpia, variação de entalpia, estado padrão e unidades.',
      order: 101,
      prerequisites: [],
      concepts: [
        ['Entalpia (H)', 'grandeza de energia do sistema a pressão constante, medida em kJ/mol', 'energia cinética média das partículas do sistema'],
        ['Variação de entalpia (ΔH)', 'ΔH = H_produtos - H_reagentes, indica o calor trocado a pressão constante', 'ΔH = H_reagentes - H_produtos, sempre positivo'],
        ['Estado padrão', 'condições convencionadas de 25 °C e 1 bar para entalpias padrão', 'qualquer temperatura e pressão do experimento'],
        ['Unidade kJ/mol', 'entalpias de reação são expressas por mol de reação', 'entalpias são expressas em mol por quilograma'],
      ],
      apps: [
        {
          type: 'mc',
          statement: 'Em uma reação a pressão constante, a variação de entalpia ΔH corresponde a...',
          correct: 'ao calor trocado com o ambiente',
          wrong: ['ao trabalho realizado pelo sistema', 'à variação de massa do sistema', 'à energia cinética média das moléculas'],
          explanation: 'A pressão constante, o calor trocado é igual a ΔH = H(produtos) - H(reagentes).',
        },
        {
          type: 'tf',
          statement: 'ΔH é sempre positivo em uma reação que libera calor.',
          answer: false,
          explanation: 'Reações que liberam calor são exotérmicas e têm ΔH negativo; ΔH positivo indica absorção de calor.',
        },
      ],
    },
    {
      id: 'qui-termoquimica-aplicada-exotermico-endotermico',
      name: 'Reações exotérmicas e endotérmicas',
      description: 'Classificar reações pelo sinal de ΔH e comparar entalpias dos reagentes e produtos.',
      order: 102,
      prerequisites: ['qui-termoquimica-aplicada-entalpia'],
      concepts: [
        ['Reação exotérmica', 'libera calor para o ambiente, com ΔH negativo', 'absorve calor, com ΔH positivo'],
        ['Reação endotérmica', 'recebe calor do ambiente, com ΔH positivo', 'libera energia, com ΔH negativo'],
        ['Entalpia dos produtos em exotérmicas', 'os produtos têm entalpia menor que os reagentes', 'os produtos têm entalpia maior que os reagentes'],
        ['Exemplo de processo endotérmico', 'a fotossíntese absorve energia', 'a combustão absorve energia'],
      ],
      apps: [
        {
          type: 'mc',
          statement: 'A combustão do carvão libera calor. Ela é...',
          correct: 'Exotérmica, com ΔH negativo',
          wrong: ['Endotérmica, com ΔH positivo', 'Exotérmica, com ΔH positivo', 'Endotérmica, com ΔH negativo'],
          explanation: 'Liberar calor indica ΔH < 0: os produtos têm entalpia menor que os reagentes.',
        },
        {
          type: 'tf',
          statement: 'Em uma reação endotérmica, os produtos têm entalpia maior que os reagentes.',
          answer: true,
          explanation: 'O sistema absorve energia: ΔH = H(produtos) - H(reagentes) > 0.',
        },
      ],
    },
    {
      id: 'qui-termoquimica-aplicada-diagramas-energia',
      name: 'Diagramas de energia',
      description: 'Ler entalpias e energia de ativação em diagramas de energia.',
      order: 103,
      prerequisites: ['qui-termoquimica-aplicada-exotermico-endotermico'],
      concepts: [
        ['Diagrama de energia', 'gráfico que mostra entalpias de reagentes, produtos e complexo ativado', 'gráfico que mostra apenas a massa dos reagentes'],
        ['ΔH no diagrama', 'é a diferença de nível entre reagentes e produtos', 'é a altura do pico de ativação'],
        ['Energia de ativação no diagrama', 'é a altura do pico em relação aos reagentes', 'é a diferença entre reagentes e produtos'],
      ],
      apps: [
        {
          type: 'mc',
          statement: 'Em um diagrama de energia de uma reação exotérmica, os produtos aparecem...',
          correct: 'abaixo dos reagentes',
          wrong: ['acima dos reagentes', 'no mesmo nível dos reagentes', 'no pico da curva'],
          explanation: 'ΔH negativo significa nível final menor que o inicial; o pico representa o complexo ativado.',
        },
        {
          type: 'tf',
          statement: 'A energia de ativação é a altura do pico em relação aos reagentes.',
          answer: true,
          explanation: 'É a barreira mínima que as moléculas precisam superar para reagir; o catalisador a reduz.',
        },
      ],
    },
    {
      id: 'qui-termoquimica-aplicada-equacoes-termoquimicas',
      name: 'Equações termoquímicas',
      description: 'Interpretar e manipular equações com ΔH, estados físicos e coeficientes.',
      order: 104,
      prerequisites: ['qui-termoquimica-aplicada-diagramas-energia'],
      concepts: [
        ['Equação termoquímica', 'equação química acompanhada do valor de ΔH e dos estados físicos', 'equação apenas com fórmulas, sem energia ou estados'],
        ['Inversão da equação', 'inverte o sinal de ΔH', 'mantém o mesmo sinal de ΔH'],
        ['Multiplicação da equação', 'multiplica o ΔH pelo mesmo fator', 'não altera o ΔH, pois ele é por mol'],
        ['ΔH e estados físicos', 'depende do estado físico, como água líquida ou vapor', 'independe do estado físico das substâncias'],
      ],
      apps: [
        {
          type: 'mc',
          statement: 'Ao inverter uma equação termoquímica, o que acontece com o valor de ΔH?',
          correct: 'Muda de sinal',
          wrong: ['Fica igual', 'Dobra', 'Vira zero'],
          explanation: 'A reação inversa troca reagentes e produtos: ΔH(inversa) = -ΔH(direta).',
        },
        {
          type: 'tf',
          statement: 'Ao multiplicar uma equação termoquímica por 2, o ΔH também dobra.',
          answer: true,
          explanation: 'ΔH é proporcional à quantidade de matéria da equação; mudar os coeficientes muda o ΔH na mesma proporção.',
        },
      ],
    },
    {
      id: 'qui-termoquimica-aplicada-calor-sensivel',
      name: 'Calor sensível',
      description: 'Aplicar Q = mcΔT e interpretar calor específico e capacidade térmica.',
      order: 105,
      prerequisites: ['qui-termoquimica-aplicada-equacoes-termoquimicas'],
      concepts: [
        ['Calor sensível (Q = mcΔT)', 'calor que altera a temperatura do corpo, Q = mcΔT', 'calor que altera apenas o estado físico, sem variar a temperatura'],
        ['Calor específico (c)', 'quantidade de calor para variar 1 °C em 1 g de substância', 'quantidade de calor para derreter 1 g da substância'],
        ['Capacidade térmica (C)', 'calor por grau de variação, C = mc, em cal/°C', 'calor por grama, em cal/g'],
        ['Água e calor específico', 'tem alto calor específico, cerca de 1 cal/(g·°C)', 'tem calor específico menor que a maioria dos metais'],
      ],
      apps: ({ randint, pick, decimal }) => {
        const m = randint(2, 10) * 10;
        const c = pick([0.5, 1, 2]);
        const dt = randint(1, 5) * 10;
        const q = m * c * dt;
        return [{
          type: 'numeric',
          statement: `Qual é o calor absorvido, em cal, por ${m} g de uma substância de calor específico ${decimal(c)} cal/(g·°C) quando sua temperatura sobe ${dt} °C? (responda apenas com o número)`,
          value: q,
          explanation: `Q = m · c · ΔT = ${m} × ${decimal(c)} × ${dt} = ${decimal(q)} cal.`,
        }, {
          type: 'mc',
          statement: 'Dois corpos de mesma massa recebem a mesma quantidade de calor. Aquele com menor calor específico...',
          correct: 'sofre maior variação de temperatura',
          wrong: ['sofre menor variação de temperatura', 'não varia de temperatura', 'funde obrigatoriamente'],
          explanation: 'ΔT = Q/(mc): com Q e m fixos, menor c implica maior ΔT.',
        }];
      },
    },
    {
      id: 'qui-termoquimica-aplicada-calorimetria',
      name: 'Calorimetria',
      description: 'Medir calor trocado com calorímetro e equilíbrio térmico.',
      order: 106,
      prerequisites: ['qui-termoquimica-aplicada-calor-sensivel'],
      concepts: [
        ['Calorímetro adiabático', 'recipiente isolado que mede o calor trocado em um processo', 'forno aberto que aquece a amostra sem medir calor'],
        ['Q = mcΔT na calorimetria', 'calcula o calor absorvido ou liberado pela variação de temperatura', 'calcula o calor pela massa apenas, sem temperatura'],
        ['Equilíbrio térmico', 'ao final, as partes do sistema ficam na mesma temperatura', 'ao final, cada parte mantém a temperatura inicial'],
        ['Perdas de calor', 'parte do calor pode escapar, tornando o resultado aproximado', 'todo calor é medido exatamente, sem perdas'],
      ],
      apps: ({ randint }) => {
        const q = randint(1, 5) * 100;
        const m = 100;
        return [{
          type: 'numeric',
          statement: `Uma massa de ${m} g de água (c = 1 cal/(g·°C)) absorve ${q} cal. Qual é a variação de temperatura em °C (responda apenas com o número)?`,
          value: q / m,
          explanation: `Q = mcΔT, logo ΔT = Q / (mc) = ${q} / (${m} × 1) = ${q / m} °C.`,
        }, {
          type: 'mc',
          statement: 'Em um calorímetro ideal, a soma dos calores trocados pelas partes do sistema é...',
          correct: 'zero, pois o calor se conserva internamente',
          wrong: ['sempre positiva', 'igual ao calor específico da água', 'igual à massa total do sistema'],
          explanation: 'O que uma parte cede, outra recebe (Qcedido + Qrecebido = 0), levando ao equilíbrio térmico.',
        }];
      },
    },
    {
      id: 'qui-termoquimica-aplicada-lei-hess',
      name: 'Lei de Hess',
      description: 'Somar entalpias de etapas para obter o ΔH da reação global.',
      order: 201,
      prerequisites: ['qui-termoquimica-aplicada-calorimetria'],
      concepts: [
        ['Lei de Hess', 'o ΔH da reação global é a soma dos ΔH das etapas, independentemente do caminho', 'o ΔH depende do número de etapas, não de seu valor'],
        ['Uso da lei de Hess', 'somam-se etapas ajustadas de modo a obter a reação desejada', 'multiplicam-se as entalpias das etapas em vez de somá-las'],
        ['Independência do caminho', 'ΔH depende apenas dos estados inicial e final', 'ΔH depende do combustível ou do catalisador usado'],
      ],
      apps: ({ randint }) => {
        const h1 = -randint(100, 400);
        const h2 = -randint(50, 300);
        return [{
          type: 'numeric',
          statement: `Uma reação global é a soma de duas etapas, com ΔH1 = ${h1} kJ/mol e ΔH2 = ${h2} kJ/mol. Qual é o ΔH da reação global em kJ/mol (responda apenas com o número)?`,
          value: h1 + h2,
          explanation: `Pela lei de Hess: ΔH = ΔH1 + ΔH2 = (${h1}) + (${h2}) = ${h1 + h2} kJ/mol.`,
        }, {
          type: 'mc',
          statement: 'Se uma reação puder ocorrer por dois caminhos diferentes, a variação de entalpia...',
          correct: 'é a mesma, pois depende só dos estados inicial e final',
          wrong: ['é maior no caminho mais longo', 'depende do número de etapas', 'depende do catalisador usado'],
          explanation: 'É o enunciado da lei de Hess: ΔH é função de estado, independente do caminho.',
        }];
      },
    },
    {
      id: 'qui-termoquimica-aplicada-entalpia-formacao',
      name: 'Entalpia de formação',
      description: 'Usar entalpias de formação padrão para calcular ΔH de reações.',
      order: 202,
      prerequisites: ['qui-termoquimica-aplicada-lei-hess'],
      concepts: [
        ['Entalpia de formação', 'ΔH para formar 1 mol da substância a partir dos elementos no estado padrão', 'ΔH para decompor 1 mol da substância em átomos isolados'],
        ['Entalpia de formação de elemento simples', 'vale zero na forma alotrópica mais estável', 'é sempre negativa, mesmo para O2'],
        ['Cálculo por entalpias de formação', 'ΔH = soma das entalpias de formação dos produtos menos a dos reagentes', 'ΔH é a soma das entalpias de formação sem subtrair os reagentes'],
      ],
      apps: () => {
        const hfCO2 = -394;
        const hfH2O = -286;
        const hfCH4 = -75;
        const dh = hfCO2 + 2 * hfH2O - hfCH4;
        return [{
          type: 'numeric',
          statement: `Calcule o ΔH da combustão CH4 + 2 O2 -> CO2 + 2 H2O (líquida) usando ΔHf: CH4 = -75, CO2 = -394, H2O = -286 kJ/mol (responda apenas com o número).`,
          value: dh,
          explanation: `ΔH = [ΔHf(CO2) + 2·ΔHf(H2O)] - [ΔHf(CH4) + 2·ΔHf(O2)] = [${hfCO2} + 2(${hfH2O})] - [${hfCH4} + 0] = ${dh} kJ/mol.`,
        }, {
          type: 'tf',
          statement: 'A entalpia padrão de formação do O2(g) é zero.',
          answer: true,
          explanation: 'Elementos simples em sua forma alotrópica mais estável, no estado padrão, têm entalpia de formação nula por convenção.',
        }];
      },
    },
    {
      id: 'qui-termoquimica-aplicada-entalpia-combustao',
      name: 'Entalpia de combustão',
      description: 'Interpretar entalpias de combustão e poder calorífico.',
      order: 203,
      prerequisites: ['qui-termoquimica-aplicada-entalpia-formacao'],
      concepts: [
        ['Entalpia de combustão', 'ΔH para queimar 1 mol do combustível em excesso de O2', 'ΔH para dissolver 1 mol do combustível em água'],
        ['Combustão completa do metano', 'CH4 + 2 O2 -> CO2 + 2 H2O com ΔH próximo de -890 kJ/mol', 'CH4 + 2 O2 -> CO2 + 2 H2O com ΔH próximo de +890 kJ/mol'],
        ['Poder calorífico', 'energia liberada por grama ou por mol de combustível', 'massa de combustível queimada por litro de oxigênio'],
      ],
      apps: [
        {
          type: 'mc',
          statement: 'O ΔH da combustão completa do metano é cerca de -890 kJ/mol. Isso indica que...',
          correct: 'liberam-se 890 kJ ao queimar 1 mol de CH4',
          wrong: ['absorvem-se 890 kJ por mol', 'liberam-se 890 kJ por grama', 'a reação só é espontânea acima de 890 K'],
          explanation: 'Sinal negativo indica liberação de energia; o valor é por mol de CH4 queimado.',
        },
        {
          type: 'tf',
          statement: 'O poder calorífico mede a energia liberada por grama ou por mol de combustível.',
          answer: true,
          explanation: 'É a energia útil obtida na queima, expressa por unidade de massa ou de matéria.',
        },
      ],
    },
    {
      id: 'qui-termoquimica-aplicada-energia-ligacao',
      name: 'Energia de ligação',
      description: 'Estimar ΔH a partir de energias de ligação rompidas e formadas.',
      order: 204,
      prerequisites: ['qui-termoquimica-aplicada-entalpia-combustao'],
      concepts: [
        ['Energia de dissociação de ligação', 'energia necessária para romper 1 mol de ligações no estado gasoso', 'energia liberada ao formar 1 mol de ligações apenas'],
        ['ΔH a partir de ligações', 'ΔH = (energias rompidas) - (energias formadas)', 'ΔH = (energias formadas) - (energias rompidas)'],
        ['Ligação forte', 'quanto maior a energia de ligação, mais estável a molécula', 'quanto maior a energia de ligação, menos estável a molécula'],
      ],
      apps: ({ randint }) => {
        const rompida = randint(4, 6) * 100;
        const formada = randint(4, 6) * 100;
        return [{
          type: 'numeric',
          statement: `Em uma reação gasosa, as ligações rompidas somam ${rompida} kJ/mol e as formadas somam ${formada} kJ/mol. Qual é o ΔH em kJ/mol (responda apenas com o número)?`,
          value: rompida - formada,
          explanation: `ΔH = energias rompidas - energias formadas = ${rompida} - ${formada} = ${rompida - formada} kJ/mol.`,
        }, {
          type: 'mc',
          statement: 'Se as ligações formadas liberam mais energia que as rompidas, a reação é...',
          correct: 'Exotérmica, com ΔH negativo',
          wrong: ['Endotérmica, com ΔH positivo', 'Sem troca de energia', 'Dependente apenas da temperatura'],
          explanation: 'ΔH = rompidas - formadas; se formadas > rompidas, ΔH < 0 e a energia é liberada.',
        }];
      },
    },
    {
      id: 'qui-termoquimica-aplicada-entropia',
      name: 'Entropia',
      description: 'Interpretar entropia, o sinal de ΔS e a segunda lei da termodinâmica.',
      order: 205,
      prerequisites: ['qui-termoquimica-aplicada-energia-ligacao'],
      concepts: [
        ['Entropia (S)', 'medida da desordem ou do número de microestados do sistema', 'medida da energia interna do sistema'],
        ['ΔS positivo', 'ocorre com aumento de desordem, como sólido virando gás', 'ocorre com diminuição de desordem, como gás virando sólido'],
        ['Tendência natural da entropia', 'a entropia do universo aumenta em processos espontâneos', 'a entropia do universo diminui em processos espontâneos'],
        ['Segunda lei da termodinâmica', 'processos espontâneos aumentam a entropia total do universo', 'processos espontâneos não têm relação com a entropia'],
      ],
      apps: [
        {
          type: 'mc',
          statement: 'Qual processo tem ΔS positivo?',
          correct: 'Água líquida evaporando',
          wrong: ['Vapor condensando', 'Água congelando', 'Gás dissolvido cristalizando'],
          explanation: 'A passagem para o estado gasoso aumenta a desordem; os outros processos organizam as partículas e têm ΔS negativo.',
        },
        {
          type: 'tf',
          statement: 'Em processos espontâneos, a entropia total do universo aumenta.',
          answer: true,
          explanation: 'É a segunda lei da termodinâmica: ΔS(universo) > 0 para processos espontâneos.',
        },
      ],
    },
    {
      id: 'qui-termoquimica-aplicada-energia-gibbs',
      name: 'Energia livre de Gibbs',
      description: 'Calcular ΔG e usá-lo para prever espontaneidade e equilíbrio.',
      order: 206,
      prerequisites: ['qui-termoquimica-aplicada-entropia'],
      concepts: [
        ['Energia livre de Gibbs (ΔG)', 'ΔG = ΔH - TΔS indica a espontaneidade a pressão e temperatura constantes', 'ΔG = ΔH + TΔS indica a entalpia total'],
        ['Processo espontâneo', 'ocorre com ΔG negativo', 'ocorre com ΔG positivo'],
        ['Equilíbrio termodinâmico', 'ocorre quando ΔG = 0', 'ocorre quando ΔG é negativo máximo'],
      ],
      apps: ({ randint, pick, decimal }) => {
        const dh = randint(5, 20) * 10;
        const ds = pick([0.1, 0.2, 0.5]);
        const t = pick([200, 300, 400, 500]);
        const dg = Math.round(dh - t * ds);
        const dsText = decimal(ds);
        return [{
          type: 'numeric',
          statement: `Para uma reação, ΔH = ${dh} kJ e ΔS = ${dsText} kJ/K a T = ${t} K. Calcule ΔG em kJ (responda apenas com o número).`,
          value: dg,
          explanation: `ΔG = ΔH - TΔS = ${dh} - ${t} × ${dsText} = ${dh} - ${Math.round(t * ds)} = ${dg} kJ.`,
        }, {
          type: 'tf',
          statement: 'Se ΔG é negativo, o processo é espontâneo a pressão e temperatura constantes.',
          answer: true,
          explanation: 'ΔG < 0 indica que o processo pode ocorrer espontaneamente; ΔG = 0 é equilíbrio e ΔG > 0, não espontâneo.',
        }];
      },
    },
    {
      id: 'qui-termoquimica-aplicada-espontaneidade',
      name: 'Espontaneidade e temperatura',
      description: 'Prever o efeito da temperatura a partir dos sinais de ΔH e ΔS.',
      order: 207,
      prerequisites: ['qui-termoquimica-aplicada-energia-gibbs'],
      concepts: [
        ['ΔH negativo e ΔS positivo', 'sempre espontâneo, qualquer que seja a temperatura', 'espontâneo apenas em temperaturas muito altas'],
        ['ΔH positivo e ΔS negativo', 'nunca espontâneo, em qualquer temperatura', 'espontâneo em qualquer temperatura'],
        ['ΔH negativo e ΔS negativo', 'espontâneo em temperaturas baixas', 'espontâneo em temperaturas altas sempre'],
        ['ΔH positivo e ΔS positivo', 'espontâneo em temperaturas altas', 'espontâneo em temperaturas baixas apenas'],
      ],
      apps: [
        {
          type: 'mc',
          statement: 'Uma reação tem ΔH > 0 e ΔS > 0. Em que condições ela é espontânea?',
          correct: 'Em temperaturas suficientemente altas',
          wrong: ['Em qualquer temperatura', 'Nunca', 'Apenas em temperaturas baixas'],
          explanation: 'ΔG = ΔH - TΔS; com ambos positivos, o termo -TΔS domina apenas quando T é alta, tornando ΔG negativo.',
        },
        {
          type: 'tf',
          statement: 'Se ΔH < 0 e ΔS > 0, a reação é espontânea em qualquer temperatura.',
          answer: true,
          explanation: 'Nesse caso ΔG = ΔH - TΔS é sempre negativo, pois -TΔS também é negativo.',
        },
      ],
    },
    {
      id: 'qui-termoquimica-aplicada-biocombustiveis-alimentos',
      name: 'Biocombustíveis e alimentos',
      description: 'Relacionar poder calorífico, valor energético e respiração celular.',
      order: 208,
      prerequisites: ['qui-termoquimica-aplicada-espontaneidade'],
      concepts: [
        ['Poder calorífico do etanol', 'cerca de 30 kJ/g, menor que o da gasolina por grama, mas renovável', 'maior que o da gasolina por grama e não renovável'],
        ['Valor energético dos alimentos', 'kcal por grama: carboidratos e proteínas cerca de 4, gorduras cerca de 9', 'gorduras e carboidratos fornecem o mesmo por grama'],
        ['Respiração celular', 'libera energia de forma gradual, comparável a uma combustão controlada', 'ocorre apenas em combustões de alta temperatura'],
        ['Biocombustíveis e ciclo do carbono', 'o CO2 emitido é reabsorvido no crescimento da planta', 'a queima de biocombustíveis não emite CO2'],
      ],
      apps: ({ randint }) => {
        const carb = randint(1, 5) * 10;
        const fat = randint(1, 3) * 5;
        return [
          {
            type: 'mc',
            statement: 'Qual macronutriente fornece cerca de 9 kcal por grama?',
            correct: 'Gorduras',
            wrong: ['Carboidratos', 'Proteínas', 'Água'],
            explanation: 'Gorduras fornecem cerca de 9 kcal/g, enquanto carboidratos e proteínas fornecem cerca de 4 kcal/g.',
          },
          {
            type: 'numeric',
            statement: `Uma porção contém ${carb} g de carboidratos (4 kcal/g) e ${fat} g de gorduras (9 kcal/g). Qual é o valor energético total em kcal (responda apenas com o número)?`,
            value: carb * 4 + fat * 9,
            explanation: `E = ${carb} × 4 + ${fat} × 9 = ${carb * 4} + ${fat * 9} = ${carb * 4 + fat * 9} kcal.`,
          },
        ];
      },
    },
    {
      id: 'qui-termoquimica-aplicada-problemas-hess',
      name: 'Problemas de Hess',
      description: 'Combinar etapas invertendo e multiplicando equações com seus ΔH.',
      order: 209,
      prerequisites: ['qui-termoquimica-aplicada-biocombustiveis-alimentos'],
      concepts: [
        ['Reação global a partir de etapas', 'somam-se as etapas após inverter e multiplicar conforme necessário', 'usa-se apenas a etapa de maior ΔH como resultado'],
        ['Inversão de etapa em Hess', 'inverter a etapa inverte o sinal do ΔH', 'inverter a etapa mantém o sinal do ΔH'],
        ['Multiplicação de etapa em Hess', 'multiplicar a etapa multiplica o ΔH pelo mesmo fator', 'multiplicar a etapa não altera o ΔH'],
      ],
      apps: ({ randint }) => {
        const h1 = -randint(50, 200);
        const h2 = -randint(50, 200);
        return [
          {
            type: 'numeric',
            statement: `Dadas as etapas N2 + O2 -> 2 NO (ΔH1 = ${h1} kJ) e 2 NO + O2 -> 2 NO2 (ΔH2 = ${h2} kJ), qual é o ΔH da reação N2 + 2 O2 -> 2 NO2, em kJ (responda apenas com o número)?`,
            value: h1 + h2,
            explanation: `Somando as etapas, o NO intermediário se cancela: ΔH = ΔH1 + ΔH2 = (${h1}) + (${h2}) = ${h1 + h2} kJ.`,
          },
          {
            type: 'tf',
            statement: 'Ao inverter uma etapa na lei de Hess, o sinal do ΔH se inverte.',
            answer: true,
            explanation: 'Inverter a equação troca reagentes e produtos, e a entalpia da reação inversa é o oposto da direta.',
          },
        ];
      },
    },
  ],
};
