export default {
  discipline: 'physics',
  subject: 'ondas-acustica',
  orderIndex: 19,
  title: 'Ondas, som e acústica',
  description: 'Trilha completa de acústica, do básico ao intermediário.',
  context: 'O som é uma onda mecânica longitudinal; frequência, intensidade e forma de onda explicam altura, volume e timbre.',
  resources: [
    { title: 'Wikipédia — Som', url: 'https://pt.wikipedia.org/wiki/Som', kind: 'article' },
    { title: 'Wikipédia — Acústica', url: 'https://pt.wikipedia.org/wiki/Ac%C3%BAstica', kind: 'article' },
    { title: 'Wikipédia — Efeito Doppler', url: 'https://pt.wikipedia.org/wiki/Efeito_Doppler', kind: 'article' },
  ],
  skills: [
    {
      id: 'fis-acu-som-producao',
      name: 'Produção e propagação do som',
      description: 'Reconhecer o som como onda mecânica longitudinal e suas fontes.',
      order: 101,
      prerequisites: [],
      concepts: [
        ['Som', 'onda mecânica longitudinal de compressão e rarefação que precisa de meio material', 'onda eletromagnética que se propaga no vácuo como a luz'],
        ['Onda longitudinal', 'partículas vibram na mesma direção da propagação', 'partículas vibram perpendicularmente à propagação, como em cordas'],
        ['Meio de propagação', 'o som precisa de meio material, como ar, água ou sólidos', 'o som se propaga no vácuo como as ondas de rádio'],
        ['Fonte sonora', 'corpo que vibra e transfere energia ao meio, como cordas vocais ou alto-falante', 'corpo que permanece em repouso enquanto o som viaja'],
      ],
      apps: () => [
        {
          type: 'tf',
          statement: 'O som não se propaga no vácuo.',
          answer: true,
          explanation: 'O som é onda mecânica e depende de um meio material para transferir vibração; no vácuo não há partículas.',
        },
      ],
    },
    {
      id: 'fis-acu-velocidade-som',
      name: 'Velocidade do som nos meios',
      description: 'Comparar velocidades do som em ar, água e sólidos.',
      order: 102,
      prerequisites: ['fis-acu-som-producao'],
      concepts: [
        ['Velocidade do som no ar', 'aproximadamente 340 m/s a 20 °C', 'aproximadamente 3×10⁸ m/s, como a luz'],
        ['Velocidade do som em sólidos', 'em geral maior que em gases, pois a elasticidade é maior', 'menor que em gases, pois os sólidos são mais rígidos para comprimir'],
        ['Dependência da temperatura', 'no ar, a velocidade aumenta com a temperatura', 'no ar, a velocidade diminui quando a temperatura sobe'],
        ['Som e luz', 'o som é muito mais lento que a luz, por isso o trovão chega depois do relâmpago', 'o som chega antes da luz, pois é uma onda mais energética'],
      ],
      formulas: ['$v = \\frac{d}{\\Delta t}$'],
      apps: ({ randint }) => {
        const t = randint(1, 10);
        const d = 340 * t;
        return [
          {
            type: 'numeric',
            statement: `Um trovão é ouvido ${t} s após o relâmpago. Estimando a velocidade do som em 340 m/s, a que distância caiu o raio, em metros?`,
            value: d,
            explanation: `d = v·Δt = 340·${t} = ${d} m.`,
          },
        ];
      },
    },
    {
      id: 'fis-acu-frequencia-altura',
      name: 'Frequência, altura e período',
      description: 'Relacionar frequência, período, altura e faixa audível.',
      order: 103,
      prerequisites: ['fis-acu-velocidade-som'],
      concepts: [
        ['Frequência', 'número de vibrações por segundo, em hertz', 'tempo que uma vibração completa demora, em segundos'],
        ['Altura do som', 'qualidade que distingue grave de agudo e depende da frequência', 'intensidade do som, que depende da amplitude'],
        ['Período', 'tempo de uma vibração completa: $T = 1/f$', 'produto entre frequência e comprimento de onda'],
        ['Faixa audível humana', 'aproximadamente de 20 Hz a 20 kHz', 'de 20 kHz a 20 MHz, incluindo o ultrassom'],
      ],
      formulas: ['$T = \\frac{1}{f}$'],
      apps: ({ pick }) => {
        const T = pick([0.5, 0.25, 0.1, 0.01]);
        const f = 1 / T;
        return [
          {
            type: 'numeric',
            statement: `Uma onda sonora tem período de ${String(T).replace('.', ',')} s. Qual é a sua frequência, em hertz?`,
            value: f,
            explanation: `f = 1/T = 1/${String(T).replace('.', ',')} = ${f} Hz.`,
          },
        ];
      },
    },
    {
      id: 'fis-acu-intensidade-nivel',
      name: 'Intensidade sonora e decibéis',
      description: 'Calcular intensidade e nível sonoro em dB.',
      order: 104,
      prerequisites: ['fis-acu-frequencia-altura'],
      concepts: [
        ['Intensidade sonora', 'potência por área, em W/m², que mede a energia transportada', 'amplitude máxima da onda, em metros'],
        ['Nível sonoro em decibéis', '$L = 10 \\log_{10}(I/I_0)$, com $I_0 = 10^{-12}$ W/m²', 'L = 10 log(I₀/I), invertendo a razão'],
        ['Limiar de audição', 'intensidade de referência $10^{-12}$ W/m², equivalente a 0 dB', 'nível de 100 dB, em que o som começa a ser audível'],
        ['Limite de dor', 'acima de aproximadamente 120 dB, com risco de dano', 'abaixo de 20 dB, onde o som é inaudível'],
      ],
      formulas: ['$L = 10 \\log_{10}\\left(\\frac{I}{I_0}\\right)$'],
      apps: () => [
        {
          type: 'tf',
          statement: 'Ao dobrar a intensidade sonora, o nível em decibéis aumenta cerca de 3 dB.',
          answer: true,
          explanation: 'ΔL = 10 log(2) ≈ 10·0,301 ≈ 3 dB.',
        },
      ],
    },
    {
      id: 'fis-acu-timbre-harmonicos',
      name: 'Timbre e harmônicos',
      description: 'Relacionar harmônicos, espectro e timbre dos instrumentos.',
      order: 105,
      prerequisites: ['fis-acu-intensidade-nivel'],
      concepts: [
        ['Timbre', 'qualidade que distingue a mesma nota em instrumentos diferentes, dada pelos harmônicos', 'frequência fundamental, que define a altura da nota'],
        ['Harmônicos', 'múltiplos da frequência fundamental que compõem o som, com $f_n = n f_1$', 'submúltiplos da fundamental, com frequências menores que f₁'],
        ['Frequência fundamental', 'primeiro harmônico, que define a altura percebida', 'soma de todos os harmônicos do som'],
        ['Espectro sonoro', 'representação das amplitudes por frequência que caracteriza o timbre', 'número total de decibéis do som, sem distinguir frequências'],
      ],
      formulas: ['$f_n = n f_1$'],
      apps: ({ randint }) => {
        const f1 = randint(50, 500);
        const f3 = 3 * f1;
        return [
          {
            type: 'numeric',
            statement: `A frequência fundamental de um som é ${f1} Hz. Qual é a frequência do terceiro harmônico, em hertz?`,
            value: f3,
            explanation: `f₃ = 3·f₁ = 3·${f1} = ${f3} Hz.`,
          },
        ];
      },
    },
    {
      id: 'fis-acu-reflexao-eco',
      name: 'Reflexão, eco e reverberação',
      description: 'Distinguir eco de reverberação e calcular distâncias por tempo de eco.',
      order: 106,
      prerequisites: ['fis-acu-timbre-harmonicos'],
      concepts: [
        ['Reflexão sonora', 'o som retorna ao encontrar obstáculo, como em paredes e montanhas', 'o som atravessa qualquer obstáculo sem mudar de direção'],
        ['Eco', 'som refletido ouvido separadamente do original após um atraso suficiente', 'som refletido que sempre se funde ao original, sem atraso perceptível'],
        ['Reverberação', 'múltiplas reflexões que prolongam o som após a fonte parar', 'única reflexão do som em obstáculo distante'],
        ['Cálculo da distância do eco', '$d = \\frac{v \\Delta t}{2}$, dividindo o tempo de ida e volta por dois', '$d = v \\Delta t$, sem dividir por dois, como se o som fosse só de ida'],
      ],
      formulas: ['$d = \\frac{v \\Delta t}{2}$'],
      apps: ({ randint }) => {
        const t = randint(2, 10);
        const d = 170 * t;
        return [
          {
            type: 'numeric',
            statement: `O eco de um grito retorna após ${t} s. Com velocidade do som de 340 m/s, qual é a distância ao obstáculo, em metros?`,
            value: d,
            explanation: `d = vΔt/2 = 340·${t}/2 = ${d} m.`,
          },
        ];
      },
    },
    {
      id: 'fis-acu-ressonancia-tubos',
      name: 'Ressonância e tubos sonoros',
      description: 'Identificar harmônicos em tubos abertos e fechados.',
      order: 201,
      prerequisites: ['fis-acu-reflexao-eco'],
      concepts: [
        ['Ressonância sonora', 'amplificação quando a frequência externa coincide com uma frequência natural', 'amplificação que ocorre em qualquer frequência, sem condição'],
        ['Tubo aberto', 'ressonâncias em $L = n \\lambda/2$, com harmônicos múltiplos inteiros', 'ressonâncias apenas em múltiplos ímpares de λ/4'],
        ['Tubo fechado', 'ressonâncias em $L = (2n-1)\\lambda/4$, só harmônicos ímpares', 'ressonâncias em todos os harmônicos, como no tubo aberto'],
        ['Nós e ventres', 'nós são pontos de deslocamento nulo e ventres, de deslocamento máximo', 'ventres são pontos de deslocamento nulo no tubo'],
      ],
      formulas: ['$f_1 = \\frac{v}{4L}$ (tubo fechado)', '$f_1 = \\frac{v}{2L}$ (tubo aberto)'],
      apps: ({ pick }) => {
        const L = pick([0.25, 0.5, 1]);
        const f = 340 / (4 * L);
        return [
          {
            type: 'numeric',
            statement: `Qual é a frequência fundamental, em hertz, de um tubo sonoro fechado em uma extremidade com ${String(L).replace('.', ',')} m de comprimento? (v = 340 m/s)`,
            value: f,
            explanation: `f₁ = v/(4L) = 340/(4·${String(L).replace('.', ',')}) = ${f} Hz.`,
          },
        ];
      },
    },
    {
      id: 'fis-acu-cordas',
      name: 'Cordas vibrantes',
      description: 'Calcular frequências de cordas e relacionar tensão e densidade linear.',
      order: 202,
      prerequisites: ['fis-acu-ressonancia-tubos'],
      concepts: [
        ['Corda vibrante', 'frequência dada por $f = \\frac{v}{2L}$ para o modo fundamental', 'f = 2L/v, invertendo comprimento e velocidade'],
        ['Relação com tensão', '$v = \\sqrt{\\frac{T}{\\mu}}$, com μ a densidade linear', 'v = T μ, multiplicando tensão por densidade'],
        ['Harmônicos na corda', '$f_n = n \\frac{v}{2L}$ com nós nas extremidades', 'harmônicos apenas ímpares, como em tubo fechado'],
        ['Densidade linear', 'massa por unidade de comprimento, em kg/m', 'comprimento por unidade de massa, em m/kg'],
      ],
      formulas: ['$f = \\frac{v}{2L}$', '$v = \\sqrt{\\frac{T}{\\mu}}$'],
      apps: ({ pick }) => {
        const L = pick([0.5, 1, 2, 5]);
        const f = 340 / (2 * L);
        return [
          {
            type: 'numeric',
            statement: `Uma corda de ${String(L).replace('.', ',')} m, fixa nas duas extremidades, tem velocidade de onda de 340 m/s. Qual é a frequência fundamental, em hertz?`,
            value: f,
            explanation: `f₁ = v/(2L) = 340/(2·${String(L).replace('.', ',')}) = ${f} Hz.`,
          },
        ];
      },
    },
    {
      id: 'fis-acu-efeito-doppler',
      name: 'Efeito Doppler',
      description: 'Prever mudanças de frequência percebida por movimento relativo.',
      order: 203,
      prerequisites: ['fis-acu-cordas'],
      concepts: [
        ['Efeito Doppler', 'mudança de frequência percebida por causa do movimento relativo entre fonte e observador', 'mudança de intensidade do som, sem alterar a frequência'],
        ['Aproximação', 'frequência percebida maior quando fonte e observador se aproximam', 'frequência percebida menor quando se aproximam'],
        ['Afastamento', 'frequência percebida menor quando há afastamento relativo', 'frequência percebida maior quando se afastam'],
        ['Velocidade relativa ao meio', 'a fórmula depende do movimento em relação ao ar, não apenas entre fonte e observador', 'a fórmula depende apenas da velocidade entre fonte e observador'],
      ],
      formulas: ['$f_{obs} = f\\frac{v \\pm v_{obs}}{v \\mp v_{fonte}}$'],
      apps: () => [
        {
          type: 'tf',
          statement: 'Uma sirene em aproximação é percebida mais aguda.',
          answer: true,
          explanation: 'Na aproximação o comprimento de onda percebido diminui e a frequência percebida aumenta, deixando o som mais agudo.',
        },
      ],
    },
    {
      id: 'fis-acu-difracao-interferencia',
      name: 'Difração e interferência sonora',
      description: 'Prever reforços e anulações e entender por que o som contorna obstáculos.',
      order: 204,
      prerequisites: ['fis-acu-efeito-doppler'],
      concepts: [
        ['Difração', 'desvio das ondas ao contornar obstáculos ou passar por fendas', 'reflexão da onda em superfícies planas, sem desvio'],
        ['Interferência construtiva', 'somas de amplitudes em fase geram reforço, com diferença de caminho $n\\lambda$', 'gera anulação quando caminhos diferem por λ/2'],
        ['Interferência destrutiva', 'somas fora de fase geram anulação, com diferença de $\\lambda/2$', 'reforça o som quando os caminhos são iguais'],
        ['Condição para difração audível', 'fendas e obstáculos da ordem do comprimento de onda produzem difração perceptível', 'a difração só ocorre para obstáculos muito menores que o comprimento de onda'],
      ],
      formulas: ['$\\Delta x = n\\lambda$ (reforço)', '$\\Delta x = \\frac{\\lambda}{2}$ (anulação)'],
      apps: () => [
        {
          type: 'tf',
          statement: 'A difração é mais pronunciada quando a fenda tem dimensão da ordem do comprimento de onda.',
          answer: true,
          explanation: 'Quanto mais próxima do comprimento de onda for a abertura, mais o som se espalha para além da fenda.',
        },
      ],
    },
    {
      id: 'fis-acu-batimentos',
      name: 'Batimentos',
      description: 'Calcular a frequência de batimento e sua utilidade na afinação.',
      order: 205,
      prerequisites: ['fis-acu-difracao-interferencia'],
      concepts: [
        ['Batimento', 'superposição de duas frequências próximas gera amplitude modulada', 'soma de frequências que gera uma única frequência média constante'],
        ['Frequência do batimento', '$f_{bat} = |f_1 - f_2|$, a diferença entre as frequências', '$f_{bat} = f_1 + f_2$, a soma das frequências'],
        ['Percepção do batimento', 'ouvido percebe pulsação quando a diferença é pequena, tipicamente abaixo de dezenas de hertz', 'percebe-se batimento para qualquer diferença de frequência, mesmo milhares de hertz'],
        ['Afinação de instrumentos', 'o ajuste busca a coincidência de frequências e o desaparecimento do batimento', 'o ajuste busca maximizar o batimento para reforçar o som'],
      ],
      formulas: ['$f_{bat} = |f_1 - f_2|$'],
      apps: ({ randint }) => {
        const f1 = randint(400, 450);
        const delta = randint(1, 10);
        const f2 = f1 + delta;
        return [
          {
            type: 'numeric',
            statement: `Duas notas de ${f1} Hz e ${f2} Hz soam juntas. Qual é a frequência do batimento, em hertz?`,
            value: delta,
            explanation: `f_bat = |f₂ - f₁| = |${f2} - ${f1}| = ${delta} Hz.`,
          },
        ];
      },
    },
    {
      id: 'fis-acu-absorcao-isolamento',
      name: 'Absorção e isolamento acústico',
      description: 'Distinguir tratamento acústico de isolamento e o papel da massa.',
      order: 206,
      prerequisites: ['fis-acu-batimentos'],
      concepts: [
        ['Absorção sonora', 'conversão de energia sonora em calor dentro do material', 'reflexão total do som em qualquer material macio'],
        ['Isolamento acústico', 'reduz a transmissão do som entre ambientes com massa e vedações', 'aumenta a potência da fonte sonora para cobrir o ruído'],
        ['Massa e isolamento', 'paredes mais massivas isolam melhor, segundo a lei de massa', 'paredes mais leves isolam melhor porque refletem mais'],
        ['Tratamento acústico', 'controla reverberação interna com painéis absorventes', 'impede a entrada de ruído externo, equivalendo ao isolamento'],
      ],
      apps: () => [
        {
          type: 'tf',
          statement: 'Cortinas grossas absorvem parte do som e reduzem a reverberação.',
          answer: true,
          explanation: 'Materiais fibrosos convertem energia sonora em calor, diminuindo as reflexões internas.',
        },
      ],
    },
    {
      id: 'fis-acu-ultrassom',
      name: 'Ultrassom e aplicações',
      description: 'Aplicar ultrassom em sonar, medicina e limpeza.',
      order: 207,
      prerequisites: ['fis-acu-absorcao-isolamento'],
      concepts: [
        ['Ultrassom', 'som acima de 20 kHz, inaudível para humanos', 'som abaixo de 20 Hz, grave e inaudível'],
        ['Aplicações médicas', 'ecografia usa reflexões de pulsos para imagear tecidos', 'usa ondas eletromagnéticas de alta energia para queimar tecidos'],
        ['Sonar', 'mede distâncias por tempo de eco com $d = \\frac{v \\Delta t}{2}$', 'mede distâncias pela intensidade do som, sem tempo de eco'],
        ['Limpeza por ultrassom', 'usa cavitação para remover resíduos em peças e instrumentos', 'usa jatos de ar quente para secar peças'],
      ],
      formulas: ['$d = \\frac{v \\Delta t}{2}$'],
      apps: ({ randint }) => {
        const t = randint(2, 10);
        const d = 750 * t;
        return [
          {
            type: 'numeric',
            statement: `Um sonar emite um pulso na água (v = 1500 m/s) e recebe o eco após ${t} s. Qual é a distância ao obstáculo, em metros?`,
            value: d,
            explanation: `d = vΔt/2 = 1500·${t}/2 = ${d} m.`,
          },
        ];
      },
    },
    {
      id: 'fis-acu-audicao',
      name: 'Audição e faixa audível',
      description: 'Descrever o caminho do som no ouvido e a prevenção de perdas.',
      order: 208,
      prerequisites: ['fis-acu-ultrassom'],
      concepts: [
        ['Ouvido externo', 'capta e canaliza o som até a membrana timpânica', 'amplifica o som por ressonância magnética'],
        ['Ouvido médio', 'ossículos transmitem vibrações e adaptam impedâncias', 'detecta a direção do som pela cóclea'],
        ['Cóclea', 'no ouvido interno, converte vibrações em sinais nervosos por células ciliadas', 'equilibra a pressão do ar e nada tem a ver com audição'],
        ['Perda auditiva', 'pode ser causada por exposição prolongada a sons muito intensos', 'é sempre reversível, mesmo com exposição intensa por anos'],
      ],
      apps: () => [
        {
          type: 'tf',
          statement: 'Exposição prolongada a sons muito altos pode causar perda auditiva irreversível.',
          answer: true,
          explanation: 'O som intenso danifica as células ciliadas da cóclea, que não se regeneram em mamíferos.',
        },
      ],
    },
  ],
};
