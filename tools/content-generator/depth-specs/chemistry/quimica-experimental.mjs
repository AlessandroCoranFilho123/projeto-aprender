// Spec do tema Química experimental e cotidiana.
export default {
  discipline: 'chemistry',
  subject: 'quimica-experimental',
  orderIndex: 22,
  title: 'Química experimental e cotidiana',
  description: 'Segurança no laboratório, vidrarias, medidas e algarismos significativos, método científico, preparo de soluções, técnicas de separação, titulação prática, teste de chama, identificação de gases, pH, cromatografia, resíduos, química do dia a dia e relatórios.',
  context: 'Este tema leva a química ao laboratório e à vida diária, com práticas, medidas e interpretação de dados.',
  resources: [
    { title: 'Wikipédia — Química analítica', url: 'https://pt.wikipedia.org/wiki/Qu%C3%ADmica_anal%C3%ADtica', kind: 'article' },
    { title: 'Wikipédia — Método científico', url: 'https://pt.wikipedia.org/wiki/M%C3%A9todo_cient%C3%ADfico', kind: 'article' },
  ],
  skills: [
    {
      id: 'qui-quimica-experimental-seguranca',
      name: 'Segurança no laboratório',
      description: 'Aplicar EPIs, cuidados com ácidos e bases, inalação e descarte.',
      order: 101,
      prerequisites: [],
      concepts: [
        ['Uso de jaleco e óculos', 'equipamentos de proteção individual obrigatórios no laboratório', 'acessórios opcionais que podem ser dispensados'],
        ['Vidrarias de aquecimento', 'o vidro comum pode trincar; usa-se vidro refratário ao aquecer', 'qualquer vidraria pode ir diretamente ao fogo sem risco'],
        ['Manuseio de ácidos e bases', 'adiciona-se o ácido lentamente à água, nunca água ao ácido concentrado', 'adiciona-se água ao ácido concentrado para diluir'],
        ['Cheiro de substâncias', 'nunca se inala diretamente; abana-se o vapor com a mão em direção ao nariz', 'pode-se inalar diretamente do frasco para identificar o produto'],
        ['Descarte de reagentes', 'reagentes vão para recipientes apropriados, nunca para a pia', 'podem ser descartados na pia quando diluídos'],
      ],
      apps: [
        {
          type: 'mc',
          statement: 'Ao preparar uma solução diluída de ácido sulfúrico, deve-se...',
          correct: 'adicionar o ácido lentamente à água, sob agitação',
          wrong: ['adicionar água ao ácido concentrado', 'aquecer o ácido antes de diluir', 'verter os dois rapidamente no mesmo béquer'],
          explanation: 'A diluição é muito exotérmica; jogar água sobre o ácido concentrado pode provocar respingos violentos.',
        },
        {
          type: 'tf',
          statement: 'Jaleco e óculos de proteção são EPIs obrigatórios no laboratório.',
          answer: true,
          explanation: 'Protegem a pele e os olhos de respingos, vapores e fragmentos.',
        },
      ],
    },
    {
      id: 'qui-quimica-experimental-vidrarias',
      name: 'Vidrarias e equipamentos',
      description: 'Distinguir vidrarias de medição precisa e aproximada e seus usos.',
      order: 102,
      prerequisites: ['qui-quimica-experimental-seguranca'],
      concepts: [
        ['Proveta', 'mede volumes aproximados, com graduação', 'mede volumes exatos com grande precisão'],
        ['Balão volumétrico', 'vidraria de volume único e preciso, usada no preparo de soluções', 'vidraria graduada para volumes variados'],
        ['Pipeta', 'transfere volumes precisos, como a volumétrica de volume único', 'recipiente para aquecer líquidos diretamente'],
        ['Bureta', 'mede volumes variáveis com precisão, usada em titulações', 'mede apenas um volume fixo, como o balão volumétrico'],
        ['Béquer', 'recipiente para misturar e aquecer, sem precisão de volume', 'vidraria de precisão para medir volume exato'],
      ],
      apps: [
        {
          type: 'mc',
          statement: 'Qual vidraria é mais adequada para transferir 25,0 mL com precisão?',
          correct: 'Pipeta volumétrica',
          wrong: ['Proveta', 'Béquer', 'Erlenmeyer'],
          explanation: 'A pipeta volumétrica tem volume único e calibrado com alta precisão; proveta e béquer são graduados de forma aproximada.',
        },
        {
          type: 'tf',
          statement: 'A bureta é usada em titulações por medir volumes variáveis com precisão.',
          answer: true,
          explanation: 'Sua escala fina permite controlar e ler o volume escoado gota a gota.',
        },
      ],
    },
    {
      id: 'qui-quimica-experimental-medidas-unidades',
      name: 'Medidas e unidades',
      description: 'Usar unidades do SI e converter massa, volume e temperatura.',
      order: 103,
      prerequisites: ['qui-quimica-experimental-vidrarias'],
      concepts: [
        ['Unidade de massa (SI)', 'quilograma (kg)', 'grama (g), que é a unidade do SI para massa'],
        ['Unidade de volume (SI)', 'metro cúbico (m3)', 'litro (L), que é a unidade do SI para volume'],
        ['Unidade de temperatura (SI)', 'kelvin (K)', 'grau Celsius (°C), que é a unidade do SI de temperatura'],
        ['Conversão mL para L', 'divide por 1000, como 250 mL = 0,25 L', 'multiplica por 1000, como 250 mL = 250000 L'],
      ],
      apps: ({ randint, decimal }) => {
        const ml = randint(1, 20) * 50;
        return [{
          type: 'numeric',
          statement: `Converta ${ml} mL para litros (responda apenas com o número).`,
          value: ml / 1000,
          explanation: `1 L = 1000 mL, logo ${ml} / 1000 = ${decimal(ml / 1000)} L.`,
        }, {
          type: 'mc',
          statement: 'No SI, a unidade oficial de temperatura é...',
          correct: 'kelvin (K)',
          wrong: ['grau Celsius (°C)', 'grau Fahrenheit (°F)', 'caloria (cal)'],
          explanation: 'O kelvin é a unidade do SI; Celsius é muito usada no cotidiano e no laboratório, mas é derivada.',
        }];
      },
    },
    {
      id: 'qui-quimica-experimental-metodo-cientifico',
      name: 'Método científico',
      description: 'Identificar hipótese, variáveis, grupo de controle e conclusão.',
      order: 104,
      prerequisites: ['qui-quimica-experimental-medidas-unidades'],
      concepts: [
        ['Hipótese', 'explicação testável proposta antes do experimento', 'resultado final comprovado do experimento'],
        ['Variável independente', 'fator manipulado pelo experimentador', 'fator que apenas é medido como resultado'],
        ['Variável dependente', 'resultado medido, que depende da independente', 'fator escolhido livremente pelo experimentador'],
        ['Grupo de controle', 'referência sem tratamento, para comparação', 'grupo que recebe todos os tratamentos ao mesmo tempo'],
        ['Conclusão experimental', 'derivada dos dados, pode apoiar ou refutar a hipótese', 'sempre confirma a hipótese inicial'],
      ],
      apps: [
        {
          type: 'mc',
          statement: 'Em um experimento que testa o efeito da temperatura na velocidade de dissolução, a temperatura é...',
          correct: 'a variável independente',
          wrong: ['a variável dependente', 'o grupo de controle', 'a conclusão'],
          explanation: 'É o fator manipulado pelo experimentador; a velocidade de dissolução medida é a variável dependente.',
        },
        {
          type: 'tf',
          statement: 'Uma conclusão experimental pode refutar a hipótese inicial.',
          answer: true,
          explanation: 'A conclusão deve ser derivada dos dados: se eles não apoiam a hipótese, ela é reformulada ou descartada.',
        },
      ],
    },
    {
      id: 'qui-quimica-experimental-algarismos-significativos',
      name: 'Algarismos significativos',
      description: 'Contar algarismos significativos e aplicar regras de arredondamento.',
      order: 105,
      prerequisites: ['qui-quimica-experimental-metodo-cientifico'],
      concepts: [
        ['Algarismos significativos', 'dígitos que expressam a precisão de uma medida, incluindo o último duvidoso', 'todos os dígitos escritos, incluindo zeros à esquerda não significativos'],
        ['Zeros à esquerda', 'não são significativos, como em 0,025 (2 algarismos)', 'são significativos, dobrando a precisão da medida'],
        ['Zeros à direita após a vírgula', 'são significativos, como em 2,50 (3 algarismos)', 'nunca são significativos, independentemente da vírgula'],
        ['Regra da soma e subtração', 'o resultado fica com o menor número de casas decimais', 'o resultado fica com o maior número de algarismos significativos'],
        ['Regra da multiplicação e divisão', 'o resultado tem o menor número de algarismos significativos', 'o resultado tem sempre mais algarismos que os fatores'],
      ],
      apps: [
        {
          type: 'mc',
          statement: 'Quantos algarismos significativos há na medida 0,0250 g?',
          correct: '3',
          wrong: ['2', '4', '5'],
          explanation: 'Zeros à esquerda não contam; contam o 2, o 5 e o zero final após a vírgula: 3 algarismos significativos.',
        },
        {
          type: 'tf',
          statement: 'Na soma 12,1 mL + 0,35 mL, o resultado deve ser expresso com uma casa decimal.',
          answer: true,
          explanation: 'Na adição, vale a menor quantidade de casas decimais entre as parcelas: 12,1 tem uma casa decimal.',
        },
      ],
    },
    {
      id: 'qui-quimica-experimental-preparo-solucoes',
      name: 'Preparo de soluções',
      description: 'Calcular massa de soluto, usar balão volumétrico e diluir soluções.',
      order: 106,
      prerequisites: ['qui-quimica-experimental-algarismos-significativos'],
      concepts: [
        ['Molaridade no preparo', 'n = C × V e m = n × M para pesar o soluto', 'm = C + V + M, somando as grandezas'],
        ['Balão volumétrico no preparo', 'dissolve-se o soluto e completa-se o volume até o menisco', 'coloca-se o solvente até a metade e agita-se sem completar'],
        ['Diluição', 'C1V1 = C2V2 ao adicionar solvente', 'C1 + V1 = C2 + V2 ao adicionar solvente'],
        ['Aferição do menisco', 'a leitura é feita com a parte inferior do menisco na marca, na altura dos olhos', 'a leitura é feita com o frasco acima da linha dos olhos'],
      ],
      apps: ({ pick, decimal }) => {
        const c = pick([0.1, 0.2, 0.4]);
        const v = 0.25;
        const m = Math.round(c * v * 40 * 1000) / 1000;
        const c1 = pick([0.2, 0.5, 1]);
        const v1 = pick([10, 20, 25]);
        const c2 = pick([0.1, 0.2]);
        const v2 = Math.round(((c1 * v1) / c2) * 1000) / 1000;
        return [
          {
            type: 'numeric',
            statement: `Quantos gramas de NaOH (M = 40 g/mol) são necessários para preparar 250 mL de solução ${decimal(c)} mol/L? (responda apenas com o número)`,
            value: m,
            explanation: `n = C × V = ${decimal(c)} × 0,25 = ${decimal(c * v)} mol; m = n × M = ${decimal(c * v)} × 40 = ${decimal(m)} g.`,
          },
          {
            type: 'numeric',
            statement: `Diluiu-se ${v1} mL de solução ${decimal(c1)} mol/L até a concentração ${decimal(c2)} mol/L. Qual é o volume final em mL (responda apenas com o número)?`,
            value: v2,
            explanation: `C1V1 = C2V2, logo V2 = (${decimal(c1)} × ${v1}) / ${decimal(c2)} = ${decimal(v2)} mL.`,
          },
        ];
      },
    },
    {
      id: 'qui-quimica-experimental-tecnicas-separacao',
      name: 'Técnicas de separação',
      description: 'Escolher filtração, decantação, destilação, extração ou cromatografia.',
      order: 201,
      prerequisites: ['qui-quimica-experimental-preparo-solucoes'],
      concepts: [
        ['Filtração simples', 'separa sólido insolúvel de líquido com funil e papel', 'separa líquidos miscíveis por diferença de ponto de ebulição'],
        ['Decantação', 'separa fases por diferença de densidade, deixando o sólido assentar', 'separa gases por diferença de pressão'],
        ['Destilação fracionada', 'separa líquidos miscíveis por diferença de ponto de ebulição, em coluna de fracionamento', 'separa sólidos dissolvidos por tamanho de partícula'],
        ['Extração líquido-líquido', 'usa solvente que dissolve preferencialmente um componente', 'separa por aquecimento até decompor o soluto'],
        ['Cromatografia', 'separa componentes pela diferente afinidade entre fase móvel e estacionária', 'separa por tamanho de molécula sempre'],
      ],
      apps: [
        {
          type: 'mc',
          statement: 'Para separar areia de água, a técnica mais simples é...',
          correct: 'filtração',
          wrong: ['destilação fracionada', 'cromatografia em papel', 'extração líquido-líquido'],
          explanation: 'A areia é sólido insolúvel: o funil com papel retém o sólido e a água passa como filtrado.',
        },
        {
          type: 'tf',
          statement: 'A destilação fracionada separa líquidos miscíveis por diferença de ponto de ebulição.',
          answer: true,
          explanation: 'A coluna de fracionamento explora a volatilidade distinta dos componentes, como na separação de etanol e água.',
        },
      ],
    },
    {
      id: 'qui-quimica-experimental-titulacao-pratica',
      name: 'Titulação na prática',
      description: 'Montar a titulação, ler a bureta e calcular com o volume gasto.',
      order: 202,
      prerequisites: ['qui-quimica-experimental-tecnicas-separacao'],
      concepts: [
        ['Montagem da titulação', 'bureta com titulante, erlenmeyer com titulado e indicador', 'proveta com titulante e béquer sem indicador'],
        ['Leitura da bureta', 'lê-se o volume com precisão de décimos de mL, na altura dos olhos', 'lê-se apenas o volume final, ignorando o inicial'],
        ['Ponto final visual', 'mudança de cor persistente do indicador marca o fim', 'primeira bolha formada marca o fim'],
        ['Cálculo prático', 'usa o volume gasto (final menos inicial) na relação estequiométrica', 'usa o volume final da bureta, sem descontar o inicial'],
      ],
      apps: ({ pick, decimal }) => {
        const c = pick([0.1, 0.2]);
        const v = pick([10, 20, 25]);
        const n = c * v;
        return [{
          type: 'numeric',
          statement: `Quantos milimols de NaOH há em ${v} mL de solução ${decimal(c)} mol/L? (responda apenas com o número)`,
          value: n,
          explanation: `n = C × V = ${decimal(c)} mol/L × ${v} mL = ${decimal(n)} mmol.`,
        }, {
          type: 'mc',
          statement: 'Na titulação, o volume gasto de titulante é obtido por...',
          correct: 'volume final menos volume inicial da bureta',
          wrong: ['volume final da bureta apenas', 'massa final menos a inicial', 'diferença entre as concentrações'],
          explanation: 'A bureta é zerada (ou anotada) antes; o que reagiu é a diferença entre a leitura final e a inicial.',
        }];
      },
    },
    {
      id: 'qui-quimica-experimental-teste-chama',
      name: 'Teste de chama',
      description: 'Relacionar cátions metálicos às cores observadas no teste de chama.',
      order: 203,
      prerequisites: ['qui-quimica-experimental-titulacao-pratica'],
      concepts: [
        ['Teste de chama', 'cátions metálicos emitem cores características ao aquecer', 'ânions produzem sempre a cor observada'],
        ['Sódio', 'amarelo intenso', 'verde'],
        ['Potássio', 'violeta', 'amarelo'],
        ['Cobre', 'verde-azulado', 'violeta'],
        ['Cálcio', 'vermelho-tijolo', 'azul'],
      ],
      apps: [
        {
          type: 'mc',
          statement: 'Qual cor é observada no teste de chama para o sódio?',
          correct: 'Amarelo intenso',
          wrong: ['Violeta', 'Verde-azulado', 'Vermelho-tijolo'],
          explanation: 'O sódio emite amarelo intenso; violeta é do potássio, verde-azulado do cobre e vermelho-tijolo do cálcio.',
        },
        {
          type: 'tf',
          statement: 'No teste de chama, são os cátions metálicos que emitem cores características.',
          answer: true,
          explanation: 'Elétrons excitados desses cátions retornam a níveis inferiores emitindo luz de comprimentos de onda próprios.',
        },
      ],
    },
    {
      id: 'qui-quimica-experimental-identificacao-gases',
      name: 'Identificação de gases',
      description: 'Usar testes como água de cal, chama e brasa para identificar CO2, H2, O2 e NH3.',
      order: 204,
      prerequisites: ['qui-quimica-experimental-teste-chama'],
      concepts: [
        ['CO2 e água de cal', 'turva a água de cal (hidróxido de cálcio), formando CaCO3', 'clareia a água de cal, dissolvendo o carbonato'],
        ['H2 e teste da chama', 'queima com estalo e popula explosivamente', 'apaga a chama sem som'],
        ['O2 e teste da brasa', 'reaviva brasa incandescente', 'apaga completamente qualquer brasa'],
        ['Amônia e papel indicador', 'vira o tornassol vermelho umedecido para azul', 'não altera o papel de tornassol'],
      ],
      apps: [
        {
          type: 'mc',
          statement: 'Qual gás turva a água de cal?',
          correct: 'CO2',
          wrong: ['O2', 'H2', 'NH3'],
          explanation: 'O CO2 forma carbonato de cálcio insolúvel com o hidróxido de cálcio, deixando a solução leitosa.',
        },
        {
          type: 'tf',
          statement: 'Uma brasa incandescente reaviva em presença de oxigênio.',
          answer: true,
          explanation: 'O O2 intensifica a combustão da brasa, o que serve de teste para identificar o gás.',
        },
      ],
    },
    {
      id: 'qui-quimica-experimental-medida-ph',
      name: 'Medida de pH na prática',
      description: 'Comparar tornassol, indicador universal, pHmetro e fenolftaleína.',
      order: 205,
      prerequisites: ['qui-quimica-experimental-identificacao-gases'],
      concepts: [
        ['Papel de tornassol', 'indica apenas se é ácido ou básico', 'mede o pH com precisão de centésimos'],
        ['Papel indicador universal', 'compara a cor com escala de pH aproximada', 'mede pH exato como um potenciômetro'],
        ['pHmetro', 'mede o pH eletronicamente, com calibração prévia', 'não precisa de calibração e é apenas qualitativo'],
        ['Fenolftaleína na prática', 'faixa útil em meio básico, entre incolor e rosa', 'faixa útil apenas em meio ácido'],
      ],
      apps: [
        {
          type: 'mc',
          statement: 'Qual método mede o pH com maior precisão?',
          correct: 'pHmetro calibrado',
          wrong: ['Papel de tornassol', 'Fenolftaleína', 'Teste de chama'],
          explanation: 'O pHmetro é eletrônico e calibrado com soluções padrão; tornassol e fenolftaleína dão apenas indicações qualitativas.',
        },
        {
          type: 'tf',
          statement: 'O papel de tornassol apenas indica se a solução é ácida ou básica.',
          answer: true,
          explanation: 'Ele muda de cor em função do caráter ácido-base, mas não fornece um valor numérico de pH.',
        },
      ],
    },
    {
      id: 'qui-quimica-experimental-cromatografia',
      name: 'Cromatografia',
      description: 'Interpretar fases, fator de retenção e separação por afinidade.',
      order: 206,
      prerequisites: ['qui-quimica-experimental-medida-ph'],
      concepts: [
        ['Cromatografia em papel', 'a fase estacionária é a água adsorvida no papel', 'a fase estacionária é o próprio solvente que escorre'],
        ['Fase móvel', 'solvente que arrasta os componentes', 'papel fixo que retém os componentes'],
        ['Fator de retenção (Rf)', 'distância percorrida pela substância dividida pela do solvente, sempre entre 0 e 1', 'distância percorrida pelo solvente dividida pela da substância, maior que 1'],
        ['Separação por afinidade', 'componentes mais afins à fase estacionária sobem menos', 'componentes mais afins à fase estacionária sobem mais'],
      ],
      apps: ({ pick, randint, decimal }) => {
        const ds = pick([8, 10, 12]);
        const d = randint(2, ds - 1);
        const rf = Math.round((d / ds) * 1000) / 1000;
        return [
          {
            type: 'mc',
            statement: 'Na cromatografia em papel, a fase estacionária é...',
            correct: 'a água adsorvida no papel',
            wrong: ['o solvente que escorre', 'a cuba de vidro', 'o composto colorido'],
            explanation: 'O papel retém água como fase fixa, enquanto o solvente (fase móvel) arrasta os componentes.',
          },
          {
            type: 'numeric',
            statement: `Em uma cromatografia, uma mancha percorreu ${d} cm e o solvente percorreu ${ds} cm. Qual é o fator de retenção Rf (responda apenas com o número)?`,
            value: rf,
            explanation: `Rf = distância da substância / distância do solvente = ${d} / ${ds} = ${decimal(rf)}.`,
          },
        ];
      },
    },
    {
      id: 'qui-quimica-experimental-residuos',
      name: 'Resíduos de laboratório',
      description: 'Segregar, tratar e descartar resíduos químicos com segurança.',
      order: 207,
      prerequisites: ['qui-quimica-experimental-cromatografia'],
      concepts: [
        ['Segregação de resíduos', 'cada resíduo vai para recipiente identificado conforme sua classe', 'todos os resíduos podem ser misturados em um único frasco'],
        ['Resíduos de metais pesados', 'são perigosos e exigem tratamento especial, como prata e chumbo', 'podem ser despejados na pia por serem sais'],
        ['Neutralização de resíduos ácidos e básicos', 'pode ser feita antes do descarte, ajustando o pH', 'deve ser feita jogando os dois na pia ao mesmo tempo'],
        ['Descarte de solventes orgânicos', 'são coletados separadamente por serem inflamáveis e tóxicos', 'podem ser evaporados abertamente no laboratório'],
      ],
      apps: [
        {
          type: 'mc',
          statement: 'Uma solução contendo íons de prata deve ser...',
          correct: 'coletada em recipiente identificado e tratada antes do descarte',
          wrong: ['despejada na pia com bastante água', 'evaporada abertamente', 'misturada com solventes orgânicos'],
          explanation: 'Metais pesados como a prata exigem segregação e tratamento; o descarte na pia contamina o ambiente.',
        },
        {
          type: 'tf',
          statement: 'Resíduos ácidos podem ser neutralizados antes do descarte.',
          answer: true,
          explanation: 'Ajustar o pH com base apropriada reduz o risco e é uma etapa comum de tratamento.',
        },
      ],
    },
    {
      id: 'qui-quimica-experimental-cotidiano',
      name: 'Química no cotidiano',
      description: 'Explicar fermentação, vinagre com bicarbonato, limpeza e panela de pressão.',
      order: 208,
      prerequisites: ['qui-quimica-experimental-residuos'],
      concepts: [
        ['Fermentação no pão', 'o CO2 do fermento e da levedura expande a massa', 'o O2 produzido pela farinha infla a massa'],
        ['Vinagre e bicarbonato', 'reação ácido-base que libera CO2 e forma bolhas', 'reação que forma precipitado de sódio'],
        ['Limpeza com hipoclorito e amônia', 'nunca se misturam, pois formam gases tóxicos', 'misturam-se para aumentar o poder de limpeza'],
        ['Panela de pressão', 'aumenta a pressão e eleva o ponto de ebulição, cozinhando mais rápido', 'diminui a pressão e abaixa o ponto de ebulição'],
      ],
      apps: [
        {
          type: 'mc',
          statement: 'Por que os alimentos cozinham mais rápido em uma panela de pressão?',
          correct: 'Aumenta a pressão e eleva o ponto de ebulição da água',
          wrong: ['Diminui a pressão e abaixa o ponto de ebulição', 'Aumenta o calor específico da água', 'Reduz a temperatura máxima possível'],
          explanation: 'Com a válvula lacrada, o vapor eleva a pressão interna; a água passa de 100 °C sem ferver, acelerando o cozimento.',
        },
        {
          type: 'tf',
          statement: 'Misturar hipoclorito de sódio com amônia é seguro e aumenta o poder de limpeza.',
          answer: false,
          explanation: 'A mistura gera cloraminas tóxicas; esses produtos nunca devem ser combinados.',
        },
      ],
    },
    {
      id: 'qui-quimica-experimental-relatorio',
      name: 'Relatório de experimento',
      description: 'Estruturar objetivo, métodos, resultados e conclusão de um relatório.',
      order: 209,
      prerequisites: ['qui-quimica-experimental-cotidiano'],
      concepts: [
        ['Objetivo do relatório', 'declara o que será investigado no experimento', 'lista os resultados obtidos'],
        ['Materiais e métodos', 'descreve o que foi usado e como o experimento foi feito', 'apresenta discussões e conclusões finais'],
        ['Resultados', 'dados brutos e tratados, com tabelas e unidades', 'opinião pessoal sobre o experimento'],
        ['Conclusão', 'retoma o objetivo à luz dos dados, apontando limitações', 'repete a introdução sem análise dos dados'],
      ],
      apps: [
        {
          type: 'mc',
          statement: 'Qual seção do relatório descreve o que foi usado e como o experimento foi feito?',
          correct: 'Materiais e métodos',
          wrong: ['Objetivo', 'Resultados', 'Conclusão'],
          explanation: 'Materiais e métodos detalham os recursos e o procedimento; resultados trazem os dados e a conclusão os interpreta.',
        },
        {
          type: 'tf',
          statement: 'Os resultados devem ser apresentados com dados, tabelas e unidades.',
          answer: true,
          explanation: 'A apresentação organizada e com unidades permite que qualquer leitor reproduza e avalie o experimento.',
        },
      ],
    },
  ],
};
