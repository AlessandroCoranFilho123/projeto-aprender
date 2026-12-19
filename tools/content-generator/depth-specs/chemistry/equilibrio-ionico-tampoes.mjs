// Spec do tema Equilíbrio iônico, tampões e titulações.
export default {
  discipline: 'chemistry',
  subject: 'equilibrio-ionico-tampoes',
  orderIndex: 18,
  title: 'Equilíbrio iônico, tampões e titulações',
  description: 'Ionização e dissociação, Ka, Kb e Kw, pH de ácidos e bases fracos, hidrólise de sais, indicadores, soluções tampão, titulações ácido-base, curvas de titulação e produto de solubilidade.',
  context: 'Este tema aprofunda o comportamento ácido-base em solução e os métodos de medir concentrações.',
  resources: [
    { title: 'Wikipédia — Equilíbrio químico', url: 'https://pt.wikipedia.org/wiki/Equil%C3%ADbrio_qu%C3%ADmico', kind: 'article' },
    { title: 'Wikipédia — Titulação', url: 'https://pt.wikipedia.org/wiki/Titula%C3%A7%C3%A3o', kind: 'article' },
  ],
  skills: [
    {
      id: 'qui-equilibrio-ionico-tampoes-ionizacao',
      name: 'Ionização e dissociação',
      description: 'Distinguir ionização de dissociação e interpretar grau de ionização e eletrólitos fortes.',
      order: 101,
      prerequisites: [],
      concepts: [
        ['Ionização', 'separação de íons a partir de molécula covalente, como HCl -> H+ + Cl-', 'união de íons para formar uma molécula'],
        ['Dissociação', 'separação de íons já existentes no composto iônico, como NaCl -> Na+ + Cl-', 'quebra de uma molécula covalente em átomos neutros'],
        ['Grau de ionização (α)', 'fração das moléculas que se ionizam, de 0 a 1', 'número absoluto de moléculas ionizadas, sem fração'],
        ['Eletrólito forte', 'ioniza-se totalmente, com α próximo de 100%, como o HCl', 'ioniza-se muito pouco, com α próximo de 1%, como o HCl'],
      ],
      apps: [
        {
          type: 'mc',
          statement: 'Qual das substâncias abaixo se dissocia em água, em vez de ionizar?',
          correct: 'NaCl',
          wrong: ['HCl', 'H2SO4', 'CH3COOH'],
          explanation: 'O NaCl já é iônico: seus íons apenas se separam (dissociação). HCl, H2SO4 e CH3COOH são moleculares e formam íons ao reagir com a água (ionização).',
        },
        {
          type: 'tf',
          statement: 'Um eletrólito forte tem grau de ionização próximo de 100%.',
          answer: true,
          explanation: 'Ka, Kb e Kw: quanto maior α, mais íons livres e maior a condutividade da solução.',
        },
      ],
    },
    {
      id: 'qui-equilibrio-ionico-tampoes-ka-kb-kw',
      name: 'Ka, Kb e Kw',
      description: 'Escrever e relacionar as constantes de ionização de ácidos, bases e água.',
      order: 102,
      prerequisites: ['qui-equilibrio-ionico-tampoes-ionizacao'],
      concepts: [
        ['Ka', 'constante de ionização de um ácido, dada por [H+][A-]/[HA]', 'constante que mede a massa molar do ácido'],
        ['Kb', 'constante de ionização de uma base, dada por [BH+][OH-]/[B]', 'constante que mede a concentração inicial da base'],
        ['Kw', 'produto iônico da água, igual a 10^-14 a 25 °C', 'constante igual a 1 em qualquer temperatura'],
        ['Relação Ka · Kb = Kw', 'para um par ácido-base conjugado, o produto das constantes vale Kw', 'para um par conjugado, as constantes são independentes entre si'],
      ],
      apps: [
        {
          type: 'mc',
          statement: 'A 25 °C, em qualquer solução aquosa, o produto [H+]·[OH-] vale...',
          correct: '10^-14',
          wrong: ['10^-7', '1', '10^14'],
          explanation: 'É o Kw da água a 25 °C; em solução neutra os fatores valem 10^-7 cada, mas o produto é sempre 10^-14.',
        },
        {
          type: 'tf',
          statement: 'Para um par ácido-base conjugado, Ka · Kb = Kw.',
          answer: true,
          explanation: 'Somando as ionizações do ácido e da base conjugada, obtém-se a autoionização da água: por isso o produto das constantes é Kw.',
        },
      ],
    },
    {
      id: 'qui-equilibrio-ionico-tampoes-ph-poh',
      name: 'pH e pOH',
      description: 'Calcular pH, pOH e concentrações de H+ e OH- em soluções aquosas.',
      order: 103,
      prerequisites: ['qui-equilibrio-ionico-tampoes-ka-kb-kw'],
      concepts: [
        ['pH', 'medida de acidez dada por -log[H+]', 'medida de acidez dada por log[H+]'],
        ['pOH', 'medida de basicidade dada por -log[OH-]', 'medida de basicidade dada por log[OH-]'],
        ['Relação pH + pOH = 14', 'vale a 25 °C para soluções aquosas', 'vale em qualquer temperatura e em qualquer solvente'],
        ['pH neutro', 'vale 7 a 25 °C, quando [H+] = [OH-]', 'vale 0 em qualquer solução neutra'],
      ],
      apps: ({ randint }) => {
        const x = randint(1, 6);
        const h = Math.pow(10, -x);
        return [{
          type: 'numeric',
          statement: `Uma solução tem [H+] = 10^-${x} mol/L. Qual é o pH (responda apenas com o número)?`,
          value: Math.round(-Math.log10(h)),
          explanation: `pH = -log[H+] = -log(10^-${x}) = ${x}.`,
        }, {
          type: 'tf',
          statement: 'Em solução aquosa neutra a 25 °C, [H+] = [OH-] = 10^-7 mol/L.',
          answer: true,
          explanation: 'Como [H+]·[OH-] = 10^-14 e as concentrações são iguais, cada uma vale 10^-7 mol/L, resultando em pH 7.',
        }];
      },
    },
    {
      id: 'qui-equilibrio-ionico-tampoes-ph-fracos',
      name: 'pH de ácidos e bases fracos',
      description: 'Aplicar aproximações para calcular o pH de ácidos e bases fracos.',
      order: 104,
      prerequisites: ['qui-equilibrio-ionico-tampoes-ph-poh'],
      concepts: [
        ['Ácido fraco', 'ioniza-se parcialmente e tem pH maior que o de um ácido forte de mesma concentração', 'ioniza-se totalmente como o HCl'],
        ['Base fraca', 'dissocia-se parcialmente, como a amônia', 'dissocia-se totalmente como o NaOH'],
        ['Aproximação para ácido fraco', 'para ácidos fracos, [H+] é a raiz de Ka vezes a concentração inicial', 'para ácidos fracos, [H+] é igual à concentração inicial do ácido'],
        ['Cálculo de pH de base fraca', 'usa Kb para obter [OH-] e depois pOH e pH', 'usa Ka diretamente como se fosse um ácido'],
      ],
      apps: ({ randint }) => {
        const ph = randint(2, 12);
        return [{
          type: 'numeric',
          statement: `Uma solução aquosa a 25 °C tem pH = ${ph}. Qual é o pOH (responda apenas com o número)?`,
          value: 14 - ph,
          explanation: `pH + pOH = 14, logo pOH = 14 - ${ph} = ${14 - ph}.`,
        }, {
          type: 'mc',
          statement: 'Comparando um ácido forte e um ácido fraco, ambos a 0,1 mol/L, qual solução tem o maior pH?',
          correct: 'A do ácido fraco, pois ele ioniza menos e libera menos H+',
          wrong: ['A do ácido forte, pois libera mais H+', 'As duas têm o mesmo pH', 'Depende apenas da temperatura'],
          explanation: 'pH = -log[H+]; menos ionização significa menor [H+] e, portanto, maior pH.',
        }];
      },
    },
    {
      id: 'qui-equilibrio-ionico-tampoes-hidrolise-sais',
      name: 'Hidrólise de sais',
      description: 'Prever o caráter ácido, básico ou neutro de soluções salinas.',
      order: 105,
      prerequisites: ['qui-equilibrio-ionico-tampoes-ph-fracos'],
      concepts: [
        ['Sal de ácido forte e base forte', 'solução neutra, como NaCl', 'solução básica, pois o sódio é básico'],
        ['Sal de ácido forte e base fraca', 'solução ácida, como NH4Cl', 'solução básica, pois o cloreto é básico'],
        ['Sal de ácido fraco e base forte', 'solução básica, como acetato de sódio', 'solução ácida, pois o sódio é ácido'],
        ['Hidrólise', 'reação de íons do sal com a água, alterando o pH', 'reação do sal com ele mesmo, sem água'],
      ],
      apps: [
        {
          type: 'mc',
          statement: 'Uma solução de NH4Cl tem caráter...',
          correct: 'Ácido, pois NH4+ hidrolisa liberando H+',
          wrong: ['Básico, pois Cl- hidrolisa liberando OH-', 'Neutro, pois o sal é iônico', 'Depende só da temperatura'],
          explanation: 'O NH4+ é ácido conjugado de base fraca e doa H+ à água; o Cl- é base conjugada de ácido forte e não hidrolisa.',
        },
        {
          type: 'tf',
          statement: 'Solução de acetato de sódio é básica.',
          answer: true,
          explanation: 'O acetato (base conjugada de ácido fraco) hidrolisa captando H+ da água e liberando OH-.',
        },
      ],
    },
    {
      id: 'qui-equilibrio-ionico-tampoes-indicadores',
      name: 'Indicadores ácido-base',
      description: 'Interpretar indicadores como fenolftaleína e tornassol e suas faixas de viragem.',
      order: 106,
      prerequisites: ['qui-equilibrio-ionico-tampoes-hidrolise-sais'],
      concepts: [
        ['Indicador ácido-base', 'substância que muda de cor conforme o pH', 'substância que muda de cor apenas com a temperatura'],
        ['Fenolftaleína', 'incolor em meio ácido e rosa em meio básico', 'rosa em meio ácido e incolor em meio básico'],
        ['Tornassol', 'vermelho em meio ácido e azul em meio básico', 'azul em meio ácido e vermelho em meio básico'],
        ['Faixa de viragem', 'intervalo de pH em que o indicador muda de cor', 'pH exato único em que o indicador muda de cor'],
      ],
      apps: [
        {
          type: 'mc',
          statement: 'A fenolftaleína é incolor em meio ácido e rosa em meio básico. Em uma solução de pH 10, ela fica...',
          correct: 'Rosa',
          wrong: ['Incolor', 'Amarela', 'Azul'],
          explanation: 'pH 10 está acima da faixa de viragem da fenolftaleína (cerca de 8,2 a 10), então predomina a forma rosa.',
        },
        {
          type: 'tf',
          statement: 'O intervalo de viragem é a faixa de pH em que o indicador muda de cor.',
          answer: true,
          explanation: 'Cada indicador tem sua faixa, o que orienta a escolha para cada titulação.',
        },
      ],
    },
    {
      id: 'qui-equilibrio-ionico-tampoes-solucao-tampao',
      name: 'Solução tampão',
      description: 'Explicar composição, funcionamento, capacidade e faixa de uma solução tampão.',
      order: 201,
      prerequisites: ['qui-equilibrio-ionico-tampoes-indicadores'],
      concepts: [
        ['Solução tampão', 'resiste a variações de pH ao adicionar ácidos ou bases', 'solução que nunca muda de pH em nenhuma condição'],
        ['Composição do tampão', 'ácido fraco com sua base conjugada, ou base fraca com seu ácido conjugado', 'ácido forte com sua base conjugada'],
        ['Capacidade tamponante', 'é maior quando as concentrações do par são altas e próximas', 'é maior quando há excesso de ácido forte'],
        ['Faixa tamponante', 'região de pH em torno de pKa ± 1', 'toda a escala de pH, de 0 a 14'],
      ],
      apps: [
        {
          type: 'mc',
          statement: 'Qual dos pares abaixo forma uma solução tampão?',
          correct: 'Ácido acético e acetato de sódio',
          wrong: ['HCl e NaCl', 'NaOH e NaCl', 'H2SO4 e Na2SO4'],
          explanation: 'É preciso um ácido fraco com sua base conjugada (ou base fraca com ácido conjugado). HCl e H2SO4 são ácidos fortes.',
        },
        {
          type: 'tf',
          statement: 'Um tampão resiste a variações de pH ao se adicionarem pequenas quantidades de ácido ou base.',
          answer: true,
          explanation: 'O par conjugado consome H+ ou OH- adicionados, mantendo o pH aproximadamente constante.',
        },
      ],
    },
    {
      id: 'qui-equilibrio-ionico-tampoes-calculo-tampao',
      name: 'Cálculo de tampão',
      description: 'Aplicar a equação de Henderson-Hasselbalch ao pH de tampões.',
      order: 202,
      prerequisites: ['qui-equilibrio-ionico-tampoes-solucao-tampao'],
      concepts: [
        ['Equação de Henderson-Hasselbalch', 'pH = pKa + log([A-]/[HA])', 'pH = pKa - log([A-]/[HA])'],
        ['pKa', 'valor de -log(Ka), que indica a força do ácido', 'valor de log(Ka), sempre negativo'],
        ['Tampão equimolar', 'quando as concentrações são iguais, pH = pKa', 'quando as concentrações são iguais, pH = 7 sempre'],
      ],
      apps: ({ randint, pick }) => {
        const pka = randint(3, 6);
        const ratio = pick([1, 10, 0.1]);
        const ph = pka + Math.log10(ratio);
        const ratioText = ratio === 0.1 ? '0,1' : String(ratio);
        return [{
          type: 'numeric',
          statement: `Um tampão tem pKa = ${pka} e razão [base conjugada]/[ácido] = ${ratioText}. Qual é o pH (responda apenas com o número)?`,
          value: ph,
          explanation: `pH = pKa + log(razão) = ${pka} + log(${ratioText}) = ${pka} + (${Math.log10(ratio)}) = ${ph}.`,
        }, {
          type: 'mc',
          statement: 'Em um tampão equimolar, o pH é igual a...',
          correct: 'pKa',
          wrong: ['7', 'pKb', '14 - pKa'],
          explanation: 'Com [A-] = [HA], log(1) = 0 e a equação de Henderson-Hasselbalch reduz-se a pH = pKa.',
        }];
      },
    },
    {
      id: 'qui-equilibrio-ionico-tampoes-titulacao-conceito',
      name: 'Titulação: conceito',
      description: 'Descrever a titulação, seus componentes e a diferença entre ponto final e equivalência.',
      order: 203,
      prerequisites: ['qui-equilibrio-ionico-tampoes-calculo-tampao'],
      concepts: [
        ['Titulação', 'determina a concentração de uma solução adicionando outra de concentração conhecida', 'determina a massa molar do titulante por gravimetria'],
        ['Titulante e titulado', 'titulante é a solução de concentração conhecida; titulado é a de concentração desconhecida', 'titulante é a solução desconhecida e titulado é a conhecida'],
        ['Ponto de equivalência', 'momento em que os mols de titulante reagiram totalmente com os do titulado', 'momento em que o indicador muda de cor por acaso'],
        ['Ponto final', 'observado pela mudança de cor do indicador, próximo do ponto de equivalência', 'é sempre exatamente igual ao ponto de equivalência'],
      ],
      apps: [
        {
          type: 'mc',
          statement: 'Em uma titulação, o titulante é...',
          correct: 'a solução de concentração conhecida',
          wrong: ['a solução de concentração desconhecida', 'o indicador usado', 'o precipitado formado'],
          explanation: 'O titulante, de concentração conhecida, é adicionado ao titulado até o ponto final; o indicador apenas sinaliza a mudança de cor.',
        },
        {
          type: 'tf',
          statement: 'O ponto final observado pelo indicador coincide exatamente com o ponto de equivalência em toda titulação.',
          answer: false,
          explanation: 'O ponto final é o que se observa pela cor; ele fica próximo, mas não necessariamente idêntico ao ponto de equivalência teórico.',
        },
      ],
    },
    {
      id: 'qui-equilibrio-ionico-tampoes-titulacao-calculos',
      name: 'Cálculos de titulação',
      description: 'Usar C1V1 = C2V2 e proporções estequiométricas em titulações.',
      order: 204,
      prerequisites: ['qui-equilibrio-ionico-tampoes-titulacao-conceito'],
      concepts: [
        ['Fórmula C1V1 = C2V2', 'para ácido e base com proporção 1:1, vale a relação de concentrações e volumes', 'vale C1 + V1 = C2 + V2 em qualquer titulação'],
        ['Titulação de H2SO4 com NaOH', 'a proporção é 1:2, pois o ácido libera dois H+', 'a proporção é 1:1, pois qualquer ácido tem um H+'],
        ['Uso de mols na titulação', 'o número de mols do ácido é o da base dividido pela proporção estequiométrica', 'o número de mols do ácido é sempre igual ao da base, independentemente da proporção'],
      ],
      apps: ({ randint, pick, decimal }) => {
        const c2 = pick([0.1, 0.2]);
        const v2 = randint(1, 4) * 10;
        const v1 = pick([20, 25, 50]);
        const c1 = (c2 * v2) / v1;
        return [{
          type: 'numeric',
          statement: `Na titulação de ${v1} mL de solução de HCl, gastaram-se ${v2} mL de NaOH ${decimal(c2)} mol/L. Qual é a concentração do HCl em mol/L (responda apenas com o número)?`,
          value: c1,
          explanation: `Proporção 1:1, logo C1V1 = C2V2: C1 = (${decimal(c2)} × ${v2}) / ${v1} = ${decimal(c1)} mol/L.`,
        }, {
          type: 'numeric',
          statement: `Na titulação de ${v1} mL de H2SO4, gastaram-se ${v2} mL de NaOH ${decimal(c2)} mol/L. Qual é a concentração do H2SO4 em mol/L (responda apenas com o número)?`,
          value: (c2 * v2) / (2 * v1),
          explanation: `H2SO4 + 2 NaOH -> Na2SO4 + 2 H2O, proporção 1:2. n(ácido) = (${decimal(c2)} × ${v2}) / 2; C = n / ${v1} = ${decimal((c2 * v2) / (2 * v1))} mol/L.`,
        }];
      },
    },
    {
      id: 'qui-equilibrio-ionico-tampoes-curvas-titulacao',
      name: 'Curvas de titulação',
      description: 'Interpretar regiões, salto de pH e ponto de equivalência nas curvas de titulação.',
      order: 205,
      prerequisites: ['qui-equilibrio-ionico-tampoes-titulacao-calculos'],
      concepts: [
        ['Curva de titulação', 'gráfico de pH em função do volume de titulante adicionado', 'gráfico de volume em função da massa de titulante'],
        ['Região tamponada da curva', 'trecho em que o pH varia lentamente antes do ponto de equivalência', 'trecho em que o pH varia instantaneamente'],
        ['Salto de pH', 'variação brusca do pH próximo ao ponto de equivalência', 'variação suave de pH ao longo de toda a curva'],
        ['Titulação de ácido forte com base forte', 'ponto de equivalência em pH 7', 'ponto de equivalência sempre em pH 2'],
      ],
      apps: [
        {
          type: 'mc',
          statement: 'Na titulação de ácido forte com base forte, o pH no ponto de equivalência é...',
          correct: '7',
          wrong: ['maior que 7', 'menor que 7', 'sempre 2'],
          explanation: 'O sal formado (ex.: NaCl) não hidrolisa, então a solução é neutra em pH 7 a 25 °C.',
        },
        {
          type: 'tf',
          statement: 'O salto de pH é a variação brusca de pH próxima ao ponto de equivalência.',
          answer: true,
          explanation: 'É a região quase vertical da curva, que permite escolher indicadores com faixa de viragem adequada.',
        },
      ],
    },
    {
      id: 'qui-equilibrio-ionico-tampoes-ponto-equivalencia',
      name: 'Ponto de equivalência e indicadores',
      description: 'Escolher indicador adequado e prever o pH no ponto de equivalência.',
      order: 206,
      prerequisites: ['qui-equilibrio-ionico-tampoes-curvas-titulacao'],
      concepts: [
        ['Escolha do indicador', 'o indicador deve virar dentro do salto de pH da titulação', 'qualquer indicador serve em qualquer titulação'],
        ['Equivalência de ácido fraco com base forte', 'pH maior que 7 no ponto de equivalência, pois o sal formado é básico', 'pH igual a 7 no ponto de equivalência'],
        ['Equivalência de base fraca com ácido forte', 'pH menor que 7 no ponto de equivalência, pois o sal formado é ácido', 'pH maior que 7 no ponto de equivalência'],
      ],
      apps: [
        {
          type: 'mc',
          statement: 'Na titulação de ácido fraco com base forte, o pH no ponto de equivalência é...',
          correct: 'Maior que 7, pois o sal formado é básico',
          wrong: ['Igual a 7', 'Menor que 7, pois o sal é ácido', 'Sempre 14'],
          explanation: 'O sal de ácido fraco e base forte hidrolisa gerando OH-, o que eleva o pH acima de 7.',
        },
        {
          type: 'tf',
          statement: 'A fenolftaleína é adequada para titular ácido fraco com base forte, pois o ponto de equivalência é básico.',
          answer: true,
          explanation: 'Sua faixa de viragem (aproximadamente 8,2 a 10) cai dentro do salto básico dessa titulação.',
        },
      ],
    },
    {
      id: 'qui-equilibrio-ionico-tampoes-kps',
      name: 'Produto de solubilidade (Kps)',
      description: 'Escrever a expressão de Kps, calcular solubilidade e prever precipitação.',
      order: 207,
      prerequisites: ['qui-equilibrio-ionico-tampoes-ponto-equivalencia'],
      concepts: [
        ['Produto de solubilidade (Kps)', 'produto das concentrações dos íons elevadas aos coeficientes, em solução saturada', 'soma das concentrações dos íons em solução insaturada'],
        ['Solubilidade (s)', 'concentração máxima de sal dissolvido, em mol por litro', 'massa do precipitado existente no fundo'],
        ['Kps e precipitação', 'ocorre precipitação quando o produto iônico supera o Kps', 'ocorre precipitação quando o produto iônico é menor que o Kps'],
        ['Efeito do íon comum', 'a solubilidade diminui na presença de um dos íons', 'a solubilidade aumenta na presença de um dos íons'],
      ],
      apps: ({ pick, decimal }) => {
        const base = pick([4, 9, 16]);
        const kps = base * 1e-4;
        const s = Math.sqrt(kps);
        return [{
          type: 'numeric',
          statement: `Um sal do tipo 1:1 tem Kps = ${base} × 10^-4. Qual é a solubilidade em mol/L (responda apenas com o número)?`,
          value: s,
          explanation: `Kps = s², logo s = raiz(${base} × 10^-4) = ${decimal(s)} mol/L.`,
        }, {
          type: 'mc',
          statement: 'Em que condição ocorre precipitação de um sal pouco solúvel?',
          correct: 'Quando o produto iônico supera o Kps',
          wrong: ['Quando o produto iônico é menor que o Kps', 'Quando o produto iônico é igual a zero', 'Independentemente do Kps'],
          explanation: 'Se o produto das concentrações dos íons excede Kps, a solução fica supersaturada e o excesso precipita.',
        }, {
          type: 'tf',
          statement: 'A adição de um íon comum diminui a solubilidade de um sal pouco solúvel.',
          answer: true,
          explanation: 'Pelo princípio de Le Châtelier, o excesso de um dos íons desloca o equilíbrio de dissolução para o sólido.',
        }];
      },
    },
    {
      id: 'qui-equilibrio-ionico-tampoes-tampao-sanguineo',
      name: 'Tampão sanguíneo',
      description: 'Explicar o tampão bicarbonato, acidose, alcalose e regulação respiratória.',
      order: 208,
      prerequisites: ['qui-equilibrio-ionico-tampoes-kps'],
      concepts: [
        ['Tampão bicarbonato', 'o par H2CO3/HCO3- mantém o pH sanguíneo em torno de 7,4', 'o par HCl/NaCl mantém o pH sanguíneo em 7,4'],
        ['Acidose', 'excesso de ácidos reduz o pH sanguíneo abaixo do normal', 'excesso de ácidos eleva o pH sanguíneo'],
        ['Alcalose', 'excesso de bases eleva o pH sanguíneo acima do normal', 'excesso de bases reduz o pH sanguíneo'],
        ['Regulação respiratória', 'a respiração ajusta o CO2 e, com ele, o equilíbrio do bicarbonato', 'a respiração não influencia o pH do sangue'],
      ],
      apps: [
        {
          type: 'mc',
          statement: 'Qual par é o principal tampão do sangue?',
          correct: 'H2CO3/HCO3-',
          wrong: ['HCl/NaCl', 'NaOH/NaCl', 'H2SO4/SO4 2-'],
          explanation: 'O equilíbrio CO2 + H2O <-> H2CO3 <-> H+ + HCO3- mantém o pH sanguíneo em torno de 7,4.',
        },
        {
          type: 'tf',
          statement: 'A hiperventilação, que elimina mais CO2, tende a elevar o pH do sangue.',
          answer: true,
          explanation: 'Menos CO2 desloca o equilíbrio do bicarbonato no sentido de consumir H+, elevando o pH (alcalose respiratória).',
        },
      ],
    },
    {
      id: 'qui-equilibrio-ionico-tampoes-problemas-sais',
      name: 'Problemas com sais',
      description: 'Justificar o pH de soluções salinas e comparar soluções pela força do ácido formador.',
      order: 209,
      prerequisites: ['qui-equilibrio-ionico-tampoes-tampao-sanguineo'],
      concepts: [
        ['Acetato de sódio', 'solução básica porque o acetato hidrolisa formando OH-', 'solução ácida porque o sódio libera H+'],
        ['Cloreto de amônio', 'solução ácida porque o amônio hidrolisa formando H+', 'solução neutra porque o cloreto é neutro'],
        ['Comparação de pH de sais', 'quanto maior o pKa do ácido formador do ânion, mais básica é a solução do sal', 'quanto menor o pKa do ácido formador, mais básica é a solução do sal'],
      ],
      apps: [
        {
          type: 'mc',
          statement: 'Qual solução salina aquosa é ácida?',
          correct: 'NH4Cl',
          wrong: ['NaCl', 'CH3COONa', 'NaNO3'],
          explanation: 'O NH4+ hidrolisa liberando H+; o acetato gera solução básica e NaCl e NaNO3 são neutros.',
        },
        {
          type: 'tf',
          statement: 'Quanto maior o pKa do ácido formador do ânion, mais básica é a solução do sal.',
          answer: true,
          explanation: 'Ácido mais fraco (pKa maior) tem base conjugada mais forte, que hidrolisa mais e eleva o pH.',
        },
      ],
    },
  ],
};
