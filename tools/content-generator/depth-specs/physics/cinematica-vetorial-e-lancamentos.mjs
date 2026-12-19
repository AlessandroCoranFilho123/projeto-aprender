export default {
  discipline: 'physics',
  subject: 'cinematica-vetorial-e-lancamentos',
  orderIndex: 11,
  title: 'Cinemática vetorial e lançamentos',
  description: 'Trilha completa de cinemática vetorial e lançamentos, do básico ao intermediário.',
  context: 'Cinemática vetorial descreve o movimento com vetores; lançamentos combinam movimentos independentes na horizontal e na vertical.',
  resources: [
    { title: 'Wikipédia — Cinemática', url: 'https://pt.wikipedia.org/wiki/Cinem%C3%A1tica', kind: 'article' },
    { title: 'Wikipédia — Movimento de projétil', url: 'https://pt.wikipedia.org/wiki/Movimento_de_proj%C3%A9til', kind: 'article' },
    { title: 'Wikipédia — Velocidade relativa', url: 'https://pt.wikipedia.org/wiki/Velocidade_relativa', kind: 'article' },
  ],
  skills: [
    {
      id: 'fis-cin-vetorial-posicao',
      name: 'Posição, deslocamento e velocidade vetoriais',
      description: 'Distinguir vetor posição, deslocamento vetorial e velocidade vetorial média em trajetórias retas e curvas.',
      order: 101,
      prerequisites: [],
      concepts: [
        ['Vetor posição', 'vetor que liga a origem do referencial ao ponto ocupado pela partícula', 'número escalar igual à distância percorrida desde o início do movimento'],
        ['Deslocamento vetorial', 'diferença entre os vetores posição final e inicial, independente da trajetória', 'distância total percorrida ao longo da trajetória, que depende do caminho'],
        ['Velocidade vetorial média', 'razão entre o deslocamento vetorial e o intervalo de tempo', 'razão entre a distância percorrida e o tempo, sempre igual à velocidade escalar média'],
      ],
      formulas: ['$\\vec{v}_m = \\frac{\\Delta \\vec{s}}{\\Delta t}$'],
      apps: ({ randint, pick, decimal }) => {
        const t = pick([2, 4, 5]);
        const v = randint(2, 12);
        const d = v * t;
        const s0 = pick([5, 10, 15]);
        const d1 = pick([20, 30, 40]);
        const back = pick([5, 10, 15]);
        const s1 = s0 + d1;
        const s2 = s1 - back;
        const desloc = s2 - s0;
        const R = pick([5, 10]);
        return [
          {
            type: 'numeric',
            statement: `Uma partícula percorre ${d} m em linha reta em ${t} s, sempre no mesmo sentido. Qual é o módulo da velocidade vetorial média, em m/s?`,
            value: v,
            explanation: `O deslocamento vetorial tem módulo ${d} m: v = ${d}/${t} = ${v} m/s.`,
          },
          {
            type: 'numeric',
            statement: `Um móvel parte da posição ${s0} m, vai até ${s1} m e retorna à posição ${s2} m. Qual é o módulo do deslocamento vetorial resultante, em metros?`,
            value: desloc,
            explanation: `O deslocamento vetorial depende só das posições inicial e final: |s₂ - s₀| = |${s2} - ${s0}| = ${desloc} m. A distância percorrida, que depende da trajetória, seria ${d1 + back} m.`,
          },
          {
            type: 'mc',
            statement: `Uma partícula percorre uma semicircunferência de raio ${R} m e para no ponto diametralmente oposto ao de partida. Qual é o módulo do deslocamento vetorial?`,
            correct: `${2 * R} m, que é o diâmetro`,
            wrong: [
              `${decimal(Math.PI * R)} m, que é o comprimento da semicircunferência`,
              `${R} m, que é o raio`,
              '0 m, pois a partícula percorreu um arco fechado',
            ],
            explanation: `O deslocamento vetorial liga o ponto inicial ao final; para pontos diametralmente opostos, essa distância é o diâmetro 2R = ${2 * R} m. O valor ${decimal(Math.PI * R)} m é a distância percorrida ao longo do arco.`,
          },
        ];
      },
    },
    {
      id: 'fis-cin-vetorial-aceleracao',
      name: 'Aceleração vetorial e componentes',
      description: 'Decompor a aceleração em tangencial e centrípeta e calcular seu módulo em trajetórias curvas.',
      order: 102,
      prerequisites: ['fis-cin-vetorial-posicao'],
      concepts: [
        ['Aceleração vetorial média', 'razão entre a variação do vetor velocidade e o intervalo de tempo', 'razão entre a variação do módulo da velocidade e o tempo, mesmo quando a direção muda'],
        ['Aceleração tangencial', 'componente da aceleração paralela à velocidade, que altera o módulo da velocidade', 'componente perpendicular à velocidade, responsável por mudar apenas a direção'],
        ['Aceleração centrípeta', 'componente perpendicular à velocidade, dirigida ao centro da trajetória curva', 'aceleração nula em movimentos curvilíneos uniformes, pois o módulo da velocidade é constante'],
      ],
      formulas: ['$\\vec{a}_m = \\frac{\\Delta \\vec{v}}{\\Delta t}$', '$a_c = \\frac{v^2}{R}$'],
      apps: ({ pick }) => {
        const R = pick([10, 20, 25, 50]);
        const v = pick([10, 20]);
        const a = (v * v) / R;
        const v1 = pick([10, 20]);
        const v2 = v1 + pick([10, 20]);
        const t = pick([2, 5]);
        const at = (v2 - v1) / t;
        return [
          {
            type: 'numeric',
            statement: `Um carro faz uma curva circular de raio ${R} m com velocidade de módulo constante ${v} m/s. Qual é o módulo da aceleração centrípeta, em m/s²?`,
            value: a,
            explanation: `a_c = v²/R = ${v}²/${R} = ${v * v}/${R} = ${a} m/s².`,
          },
          {
            type: 'numeric',
            statement: `Um carro em linha reta acelera de ${v1} m/s para ${v2} m/s em ${t} s. Qual é o módulo da aceleração tangencial média, em m/s²?`,
            value: at,
            explanation: `a_t = Δv/Δt = (${v2} - ${v1})/${t} = ${at} m/s².`,
          },
          {
            type: 'mc',
            statement: 'Em um movimento circular uniforme, o vetor aceleração:',
            correct: 'é perpendicular à velocidade e aponta para o centro da trajetória',
            wrong: [
              'é paralelo à velocidade e altera seu módulo',
              'é nulo, pois o módulo da velocidade é constante',
              'aponta no sentido oposto ao centro, por causa da inércia',
            ],
            explanation: 'No MCU o módulo de v é constante, mas a direção muda continuamente; a aceleração resultante é centrípeta, com a_c = v²/R.',
          },
        ];
      },
    },
    {
      id: 'fis-cin-mru-vetorial',
      name: 'MRU vetorial e equação horária',
      description: 'Aplicar a equação vetorial do movimento uniforme e reconhecer velocidade constante.',
      order: 103,
      prerequisites: ['fis-cin-vetorial-aceleracao'],
      concepts: [
        ['MRU vetorial', 'movimento retilíneo com velocidade vetorial constante', 'movimento com aceleração constante diferente de zero'],
        ['Equação horária vetorial', 'posição descrita por $\\vec{r} = \\vec{r}_0 + \\vec{v} t$', 'posição descrita por $\\vec{r} = \\vec{r}_0 + \\frac{1}{2}\\vec{a}t^2$ mesmo sem aceleração'],
        ['Movimento uniforme em duas dimensões', 'componentes do movimento independentes, cada uma com velocidade constante', 'trajetória sempre circular quando as componentes são constantes'],
      ],
      formulas: ['$\\vec{r} = \\vec{r}_0 + \\vec{v} t$'],
      apps: ({ randint, pick }) => {
        const v = randint(5, 30);
        const t = randint(2, 10);
        const s0 = randint(0, 20);
        const s = s0 + v * t;
        const dv = pick([2, 4, 5]);
        const te = pick([2, 3, 4]);
        const d = dv * te;
        const vB = randint(5, 15);
        const vA = vB + dv;
        return [
          {
            type: 'numeric',
            statement: `Um móvel parte da posição ${s0} m com velocidade constante de ${v} m/s. Qual é a sua posição após ${t} s?`,
            value: s,
            explanation: `s = s₀ + v t = ${s0} + ${v}·${t} = ${s} m.`,
          },
          {
            type: 'numeric',
            statement: `Dois móveis percorrem a mesma estrada no mesmo sentido: o mais veloz, a ${vA} m/s, persegue o outro, a ${vB} m/s, que está ${d} m à frente. Em quantos segundos o mais veloz alcança o outro?`,
            value: te,
            explanation: `A velocidade relativa é ${vA} - ${vB} = ${dv} m/s; t = d/v_rel = ${d}/${dv} = ${te} s.`,
          },
          {
            type: 'mc',
            statement: 'Um móvel descreve um MRU vetorial. Qual afirmação é correta?',
            correct: 'a aceleração vetorial é nula e o vetor posição varia linearmente com o tempo',
            wrong: [
              'a velocidade muda de direção a cada instante, mantendo o módulo',
              'a aceleração cresce proporcionalmente ao tempo',
              'o deslocamento vetorial é sempre nulo, pois a velocidade é constante',
            ],
            explanation: 'No MRU a velocidade vetorial é constante, então a aceleração é nula e r = r₀ + v t é linear no tempo.',
          },
        ];
      },
    },
    {
      id: 'fis-cin-muv-vetorial',
      name: 'MUV vetorial e equações do movimento',
      description: 'Usar as equações da velocidade, do espaço e de Torricelli em movimentos acelerados.',
      order: 104,
      prerequisites: ['fis-cin-mru-vetorial'],
      concepts: [
        ['MUV vetorial', 'movimento com aceleração vetorial constante', 'movimento em que a velocidade muda de direção mas nunca de módulo'],
        ['Equação de velocidade', '$v = v_0 + a t$ para a componente ao longo da trajetória', '$v = v_0 t + a$ trocando multiplicação por soma'],
        ['Equação do espaço', '$s = s_0 + v_0 t + \\frac{1}{2} a t^2$', '$s = s_0 + v_0 t + a t^2$ esquecendo o fator meio'],
        ['Equação de Torricelli', '$v^2 = v_0^2 + 2 a \\Delta s$', '$v^2 = v_0^2 + a \\Delta s$ esquecendo o fator 2'],
      ],
      formulas: ['$v = v_0 + a t$', '$s = s_0 + v_0 t + \\frac{1}{2} a t^2$', '$v^2 = v_0^2 + 2 a \\Delta s$'],
      apps: ({ randint, pick }) => {
        const a = pick([2, 4, 6]);
        const t = randint(2, 6);
        const v0 = randint(0, 10);
        const s0 = randint(0, 10);
        const s = s0 + v0 * t + (a * t * t) / 2;
        const a2 = pick([2, 4]);
        const t2 = pick([2, 3, 4]);
        const v02 = randint(0, 10);
        const v2 = v02 + a2 * t2;
        const ds2 = v02 * t2 + (a2 * t2 * t2) / 2;
        return [
          {
            type: 'numeric',
            statement: `Um móvel parte de s₀ = ${s0} m com velocidade inicial ${v0} m/s e aceleração constante ${a} m/s². Qual é a sua posição após ${t} s?`,
            value: s,
            explanation: `s = s₀ + v₀t + at²/2 = ${s0} + ${v0}·${t} + ${a}·${t}²/2 = ${s} m.`,
          },
          {
            type: 'numeric',
            statement: `Um móvel parte com ${v02} m/s e mantém aceleração constante de ${a2} m/s² por ${t2} s. Qual é a velocidade final, em m/s?`,
            value: v2,
            explanation: `v = v₀ + a t = ${v02} + ${a2}·${t2} = ${v2} m/s.`,
          },
          {
            type: 'numeric',
            statement: `Um móvel parte com ${v02} m/s, percorre ${ds2} m com aceleração constante de ${a2} m/s². Qual é a velocidade final, em m/s?`,
            value: v2,
            explanation: `Torricelli: v² = v₀² + 2aΔs = ${v02}² + 2·${a2}·${ds2} = ${v02 * v02 + 2 * a2 * ds2}; v = ${v2} m/s.`,
          },
        ];
      },
    },
    {
      id: 'fis-cin-queda-livre',
      name: 'Queda livre e lançamento vertical',
      description: 'Analisar corpos em queda livre e lançados verticalmente com aceleração g.',
      order: 105,
      prerequisites: ['fis-cin-muv-vetorial'],
      concepts: [
        ['Queda livre', 'movimento vertical sob apenas a ação da gravidade, com aceleração constante de módulo g', 'movimento em que a velocidade é proporcional à altura, como se a gravidade diminuísse ao descer'],
        ['Aceleração da gravidade', 'aceleração dirigida para o centro da Terra, de módulo próximo a 9,8 m/s² na superfície', 'força que empurra o corpo para baixo, somando-se ao peso'],
        ['Lançamento vertical', 'movimento vertical com velocidade inicial não nula e aceleração g para baixo', 'movimento em que a aceleração muda de sinal no ponto mais alto'],
        ['Tempo de subida', 'tempo para a velocidade vertical se anular, igual a $v_0/g$', 'tempo para percorrer a altura máxima, igual a $h_{max}/v_0$'],
      ],
      formulas: ['$h = \\frac{1}{2} g t^2$', '$v = v_0 - g t$'],
      apps: ({ randint, pick }) => {
        const t = randint(1, 5);
        const h = 5 * t * t;
        const t1 = randint(1, 5);
        const v = 10 * t1;
        const t2 = pick([2, 3, 4]);
        const h2 = 5 * t2 * t2;
        return [
          {
            type: 'numeric',
            statement: `Uma pedra é solta do repouso e cai em queda livre por ${t} s. Desprezando a resistência do ar e usando g = 10 m/s², que distância ela percorre, em metros?`,
            value: h,
            explanation: `h = ½ g t² = ½·10·${t}² = 5·${t * t} = ${h} m.`,
          },
          {
            type: 'numeric',
            statement: `Uma pedra cai livremente a partir do repouso por ${t1} s. Com g = 10 m/s², qual é a velocidade ao final desse intervalo, em m/s?`,
            value: v,
            explanation: `v = g t = 10·${t1} = ${v} m/s.`,
          },
          {
            type: 'numeric',
            statement: `Um objeto é abandonado do repouso de uma altura de ${h2} m. Desprezando a resistência do ar e com g = 10 m/s², quanto tempo, em segundos, ele leva para atingir o solo?`,
            value: Math.sqrt((2 * h2) / 10),
            explanation: `h = ½gt², logo t = √(2h/g) = √(2·${h2}/10) = ${t2} s.`,
          },
        ];
      },
    },
    {
      id: 'fis-cin-lancamento-horizontal',
      name: 'Lançamento horizontal',
      description: 'Separar o movimento horizontal uniforme da queda vertical e calcular tempo de queda e alcance.',
      order: 106,
      prerequisites: ['fis-cin-queda-livre'],
      concepts: [
        ['Lançamento horizontal', 'composição de MRU na horizontal e queda livre na vertical', 'movimento em que a velocidade horizontal diminui enquanto o corpo cai'],
        ['Tempo de queda', 'tempo depende apenas da altura: $t = \\sqrt{2h/g}$', 'tempo que depende da velocidade horizontal inicial'],
        ['Alcance horizontal', 'distância horizontal dada por $x = v_0 t$ com t o tempo de queda', 'distância vertical percorrida pelo corpo até o chão'],
        ['Independência dos movimentos', 'as componentes horizontal e vertical podem ser analisadas separadamente', 'a velocidade horizontal altera o tempo de queda'],
      ],
      formulas: ['$t = \\sqrt{\\frac{2h}{g}}$', '$x = v_0 t$'],
      apps: ({ randint, pick }) => {
        const h = pick([20, 45, 80, 125]);
        const t = Math.sqrt(h / 5);
        const v0 = randint(5, 20);
        const x = v0 * t;
        const h2 = pick([20, 45, 80, 125]);
        const t2 = Math.sqrt(h2 / 5);
        return [
          {
            type: 'numeric',
            statement: `Um objeto é lançado horizontalmente com ${v0} m/s de uma altura de ${h} m. Com g = 10 m/s² e sem resistência do ar, qual é o alcance horizontal, em metros?`,
            value: x,
            explanation: `t = √(2h/g) = √(2·${h}/10) = ${t} s; x = v₀t = ${v0}·${t} = ${x} m.`,
          },
          {
            type: 'numeric',
            statement: `Um objeto é lançado horizontalmente de uma altura de ${h2} m. Com g = 10 m/s² e sem resistência do ar, quanto tempo, em segundos, ele permanece no ar?`,
            value: t2,
            explanation: `Na vertical o movimento é queda livre: h = ½gt², logo t = √(2h/g) = √(2·${h2}/10) = ${t2} s; a velocidade horizontal não interfere.`,
          },
          {
            type: 'mc',
            statement: 'No lançamento horizontal, se a velocidade horizontal inicial for dobrada mantendo a altura, então:',
            correct: 'o tempo de queda não muda e o alcance horizontal dobra',
            wrong: [
              'o tempo de queda dobra e o alcance horizontal dobra',
              'o tempo de queda cai pela metade e o alcance horizontal dobra',
              'o tempo de queda e o alcance horizontal permanecem iguais',
            ],
            explanation: 'O tempo de queda depende só da altura, t = √(2h/g); com t fixo, x = v₀t dobra quando v₀ dobra.',
          },
        ];
      },
    },
    {
      id: 'fis-cin-lancamento-obliquo',
      name: 'Lançamento oblíquo',
      description: 'Decompor a velocidade inicial e calcular tempo de voo e alcance de um projétil.',
      order: 201,
      prerequisites: ['fis-cin-lancamento-horizontal'],
      concepts: [
        ['Lançamento oblíquo', 'movimento em duas dimensões com velocidade inicial inclinada e aceleração vertical g', 'movimento em que a aceleração tem a mesma direção da velocidade inicial'],
        ['Componentes da velocidade inicial', '$v_{0x} = v_0 \\cos\\theta$ e $v_{0y} = v_0 \\sin\\theta$', 'trocar seno e cosseno entre as componentes horizontal e vertical'],
        ['Tempo de voo', 'tempo total $T = \\frac{2 v_0 \\sin\\theta}{g}$ quando parte e chega ao mesmo nível', 'tempo de subida $v_0 \\sin\\theta/g$ usado como tempo total'],
        ['Alcance máximo', 'ocorre para ângulos complementares com mesmo alcance e máximo em 45° sem resistência do ar', 'ocorre em 90°, pois a altura máxima garante maior alcance'],
      ],
      formulas: ['$v_{0x} = v_0 \\cos\\theta$', '$v_{0y} = v_0 \\sin\\theta$', '$T = \\frac{2 v_0 \\sin\\theta}{g}$'],
      apps: ({ pick }) => {
        const v0 = pick([20, 40, 60]);
        const T = v0 / 10;
        const v02 = pick([10, 20, 40, 60]);
        const v0y = v02 / 2;
        return [
          {
            type: 'numeric',
            statement: `Uma bola é lançada a 30° acima da horizontal com velocidade inicial de ${v0} m/s e retorna ao mesmo nível. Com g = 10 m/s², qual é o tempo total de voo, em segundos?`,
            value: T,
            explanation: `T = 2 v₀ sen30°/g = 2·${v0}·0,5/10 = ${v0}/10 = ${T} s.`,
          },
          {
            type: 'numeric',
            statement: `Uma bola é lançada a 30° acima da horizontal com ${v02} m/s. Qual é o módulo da componente vertical da velocidade inicial, em m/s?`,
            value: v0y,
            explanation: `v_{0y} = v₀ sen30° = ${v02}·0,5 = ${v0y} m/s.`,
          },
          {
            type: 'mc',
            statement: 'No ponto mais alto da trajetória de um lançamento oblíquo, sem resistência do ar:',
            correct: 'a componente vertical da velocidade é nula e resta a horizontal v₀ cosθ',
            wrong: [
              'a velocidade total é nula',
              'a velocidade é vertical e vale v₀ senθ',
              'a aceleração se anula, pois a velocidade vertical é nula',
            ],
            explanation: 'A componente vertical segue v_y = v₀ senθ - g t e zera no topo; a horizontal v₀ cosθ permanece constante. A aceleração continua sendo g, para baixo.',
          },
        ];
      },
    },
    {
      id: 'fis-cin-movimento-relativo',
      name: 'Movimento relativo e referenciais',
      description: 'Compor velocidades medidas em referenciais diferentes e reconhecer referenciais inerciais.',
      order: 202,
      prerequisites: ['fis-cin-lancamento-obliquo'],
      concepts: [
        ['Velocidade relativa', 'diferença vetorial entre as velocidades medidas em referenciais diferentes', 'soma das velocidades sem considerar a direção de cada uma'],
        ['Referencial inercial', 'referencial em que a primeira lei de Newton vale', 'qualquer referencial em repouso em relação à Terra'],
        ['Composição de velocidades', '$\\vec{v}_{AB} = \\vec{v}_A - \\vec{v}_B$ para velocidades medidas em relação ao mesmo referencial', '$\\vec{v}_{AB} = \\vec{v}_A + \\vec{v}_B$ independentemente dos sentidos'],
      ],
      formulas: ['$\\vec{v}_{AB} = \\vec{v}_A - \\vec{v}_B$'],
      apps: ({ randint }) => {
        const v1 = randint(40, 100);
        const v2 = randint(40, 100);
        const soma = v1 + v2;
        const va = randint(50, 100);
        const vb = randint(10, 40);
        const rel = va - vb;
        return [
          {
            type: 'numeric',
            statement: `Dois trens se aproximam em sentidos opostos, um a ${v1} km/h e o outro a ${v2} km/h. Qual é a velocidade de aproximação, em km/h?`,
            value: soma,
            explanation: `Em sentidos opostos os módulos se somam: ${v1} + ${v2} = ${soma} km/h.`,
          },
          {
            type: 'numeric',
            statement: `Um trem A viaja a ${va} km/h e outro trem B, no mesmo sentido, a ${vb} km/h. Qual é o módulo da velocidade de A em relação a B, em km/h?`,
            value: rel,
            explanation: `No mesmo sentido, subtraem-se os módulos: ${va} - ${vb} = ${rel} km/h.`,
          },
          {
            type: 'mc',
            statement: 'Um barco cruza um rio apontando perpendicularmente à margem, enquanto a correnteza o arrasta rio abaixo. A velocidade do barco em relação à margem é:',
            correct: 'a soma vetorial da velocidade do barco em relação à água com a velocidade da correnteza',
            wrong: [
              'a soma escalar das velocidades, independentemente das direções',
              'igual à velocidade do barco em relação à água, pois a correnteza é perpendicular',
              'igual à velocidade da correnteza, pois ela domina a travessia',
            ],
            explanation: 'Velocidades medidas em referenciais diferentes se compõem vetorialmente: v_margem = v_barco/água + v_água/margem.',
          },
        ];
      },
    },
    {
      id: 'fis-cin-mcu-vetorial',
      name: 'MCU vetorial',
      description: 'Relacionar velocidade linear, angular, período e aceleração centrípeta no movimento circular uniforme.',
      order: 203,
      prerequisites: ['fis-cin-movimento-relativo'],
      concepts: [
        ['MCU', 'movimento circular com módulo da velocidade constante', 'movimento circular com aceleração total nula'],
        ['Velocidade angular no MCU', '$\\omega = \\frac{\\Delta\\theta}{\\Delta t} = \\frac{2\\pi}{T}$, medida em rad/s', 'número de voltas por segundo, igual a $1/T$'],
        ['Aceleração centrípeta', '$a_c = v^2/R = \\omega^2 R$', 'aceleração tangencial responsável por manter o módulo da velocidade constante'],
        ['Período e frequência', 'período é o tempo de uma volta e a frequência é $f = 1/T$', 'período é o número de voltas por segundo'],
      ],
      formulas: ['$\\omega = \\frac{2\\pi}{T}$', '$a_c = \\frac{v^2}{R}$'],
      apps: ({ pick, decimal }) => {
        const R = pick([10, 20, 25, 50]);
        const v = pick([10, 20]);
        const a = (v * v) / R;
        const T = (2 * Math.PI * R) / v;
        const f = pick([0.5, 1, 2, 4]);
        const Tf = 1 / f;
        return [
          {
            type: 'numeric',
            statement: `Um ponto material descreve uma circunferência de raio ${R} m com velocidade de ${v} m/s. Qual é o módulo da aceleração centrípeta, em m/s²?`,
            value: a,
            explanation: `a_c = v²/R = ${v}²/${R} = ${a} m/s². O período vale T = 2πR/v ≈ ${decimal(T)} s.`,
          },
          {
            type: 'numeric',
            statement: `Uma roda gira em MCU com frequência de ${decimal(f)} Hz. Qual é o período do movimento, em segundos?`,
            value: Tf,
            explanation: `T = 1/f = 1/${decimal(f)} = ${decimal(Tf)} s.`,
          },
          {
            type: 'mc',
            statement: 'Um ponto material em MCU tem velocidade de módulo constante. Por que existe aceleração?',
            correct: 'porque a direção da velocidade muda continuamente, exigindo aceleração centrípeta',
            wrong: [
              'porque o módulo da velocidade aumenta a cada volta',
              'porque a aceleração tangencial é máxima e gera a mudança de direção',
              'não existe aceleração no MCU, apenas no movimento variado',
            ],
            explanation: 'Aceleração mede a variação do vetor velocidade; no MCU o módulo não muda, mas a direção sim, e a aceleração responsável é a centrípeta, de módulo v²/R.',
          },
        ];
      },
    },
    {
      id: 'fis-cin-graficos-movimento',
      name: 'Gráficos do movimento',
      description: 'Interpretar gráficos s × t, v × t e a × t usando inclinação e área.',
      order: 204,
      prerequisites: ['fis-cin-mcu-vetorial'],
      concepts: [
        ['Gráfico s × t', 'a inclinação da reta tangente representa a velocidade', 'a área sob a curva representa o deslocamento'],
        ['Gráfico v × t do movimento', 'a inclinação representa a aceleração e a área sob a curva o deslocamento', 'a inclinação representa o deslocamento e a área a aceleração'],
        ['Gráfico a × t', 'a área sob a curva representa a variação da velocidade', 'a área sob a curva representa a aceleração média'],
      ],
      apps: ({ randint, pick }) => {
        const v0 = randint(0, 10);
        const dv = randint(2, 10);
        const v = v0 + dv;
        const t = pick([2, 4, 6, 10]);
        const ds = ((v0 + v) * t) / 2;
        return [
          {
            type: 'numeric',
            statement: `No gráfico v × t de um móvel, a velocidade cresce linearmente de ${v0} m/s para ${v} m/s em ${t} s. Qual é o deslocamento no intervalo, em metros?`,
            value: ds,
            explanation: `A área do trapézio é Δs = (v₀ + v)·t/2 = (${v0} + ${v})·${t}/2 = ${ds} m.`,
          },
          {
            type: 'mc',
            statement: 'Em um gráfico s × t, a reta horizontal indica que o móvel:',
            correct: 'está em repouso, pois a posição não muda com o tempo',
            wrong: [
              'se move com velocidade constante não nula',
              'se move com aceleração constante não nula',
              'tem velocidade que cresce linearmente com o tempo',
            ],
            explanation: 'A inclinação do gráfico s × t é a velocidade; inclinação nula significa v = 0, ou seja, repouso.',
          },
        ];
      },
    },
    {
      id: 'fis-cin-equacao-trajetoria',
      name: 'Equação da trajetória',
      description: 'Obter a equação da trajetória eliminando o tempo e reconhecer sua forma parabólica.',
      order: 205,
      prerequisites: ['fis-cin-graficos-movimento'],
      concepts: [
        ['Equação da trajetória', 'relação entre x e y obtida eliminando o tempo: $y = x \\tan\\theta - \\frac{g x^2}{2 v_0^2 \\cos^2\\theta}$', 'equação linear entre x e y porque o movimento é uniforme'],
        ['Trajetória parabólica', 'curva descrita por uma parábola quando a aceleração é constante e vertical', 'circunferência de raio constante igual ao alcance'],
        ['Concavidade da parábola', 'voltada para baixo porque a aceleração vertical aponta para baixo', 'voltada para cima porque a velocidade vertical cresce'],
      ],
      formulas: ['$y = x \\tan\\theta - \\frac{g x^2}{2 v_0^2 \\cos^2\\theta}$'],
      apps: ({ pick }) => {
        const h = pick([45, 80, 125]);
        const v0 = pick([10, 20]);
        const x = 2 * v0;
        const y = h - (10 * x * x) / (2 * v0 * v0);
        return [
          {
            type: 'mc',
            statement: 'Ao eliminar o tempo das equações de um lançamento oblíquo, sem resistência do ar, a trajetória resultante é:',
            correct: 'uma parábola com concavidade voltada para baixo',
            wrong: [
              'uma reta inclinada porque o movimento horizontal é uniforme',
              'uma circunferência de raio igual ao alcance',
              'uma parábola com concavidade voltada para cima porque a velocidade vertical cresce',
            ],
            explanation: 'x(t) é linear e y(t) é quadrático em t; ao eliminar t, y é uma função quadrática de x com coeficiente negativo, ou seja, uma parábola de concavidade para baixo.',
          },
          {
            type: 'numeric',
            statement: `Um projétil é lançado horizontalmente de ${h} m de altura com ${v0} m/s. Sua trajetória obedece a y = h - gx²/(2v₀²). Com g = 10 m/s², qual é a altura y, em metros, quando x = ${x} m?`,
            value: y,
            explanation: `y = ${h} - 10·${x}²/(2·${v0}²) = ${h} - ${10 * x * x}/${2 * v0 * v0} = ${h} - 20 = ${y} m.`,
          },
          {
            type: 'mc',
            statement: 'A forma da trajetória parabólica de um projétil, sem resistência do ar, é determinada por:',
            correct: 'v₀, θ e g, além do referencial adotado',
            wrong: [
              'apenas pela velocidade inicial v₀',
              'apenas pelo ângulo de lançamento θ',
              'pela massa do projétil, que altera a curvatura da parábola',
            ],
            explanation: 'Eliminando t em x = v₀cosθ·t e y = v₀senθ·t - ½gt², restam apenas v₀, θ e g; a massa não aparece porque a aceleração da gravidade não depende dela.',
          },
        ];
      },
    },
    {
      id: 'fis-cin-altura-maxima',
      name: 'Altura máxima e tempo de subida',
      description: 'Calcular a altura máxima e o tempo de subida de um lançamento oblíquo.',
      order: 206,
      prerequisites: ['fis-cin-equacao-trajetoria'],
      concepts: [
        ['Altura máxima', '$h_{max} = \\frac{v_0^2 \\sin^2\\theta}{2g}$', 'altura em que a velocidade total se anula'],
        ['Velocidade no ponto mais alto', 'a componente vertical se anula e resta a horizontal $v_0 \\cos\\theta$', 'a velocidade total se anula, mesmo no lançamento oblíquo'],
        ['Tempo de subida', '$t_s = \\frac{v_0 \\sin\\theta}{g}$', '$t_s = \\frac{v_0 \\cos\\theta}{g}$'],
      ],
      formulas: ['$h_{max} = \\frac{v_0^2 \\sin^2\\theta}{2g}$', '$t_s = \\frac{v_0 \\sin\\theta}{g}$'],
      apps: ({ pick }) => {
        const theta = pick([30, 45]);
        const v0 = theta === 30 ? pick([20, 40, 60]) : pick([20, 40]);
        const h = theta === 30 ? (v0 * v0) / 80 : (v0 * v0) / 40;
        const v03 = pick([20, 40, 60]);
        const ts = v03 / 20;
        return [
          {
            type: 'numeric',
            statement: `Um projétil é lançado com ${v0} m/s a ${theta}° acima da horizontal. Com g = 10 m/s², qual é a altura máxima, em metros?`,
            value: h,
            explanation: theta === 30
              ? `h = v₀² sen²θ/(2g) = ${v0}²·(0,5)²/20 = ${h} m.`
              : `h = v₀² sen²θ/(2g) = ${v0}²·(√2/2)²/20 = ${v0}²·0,5/20 = ${h} m.`,
          },
          {
            type: 'numeric',
            statement: `Uma bola é lançada a 30° acima da horizontal com ${v03} m/s. Com g = 10 m/s², qual é o tempo de subida, em segundos?`,
            value: ts,
            explanation: `t_s = v₀ senθ/g = ${v03}·0,5/10 = ${ts} s.`,
          },
          {
            type: 'mc',
            statement: 'Para uma velocidade inicial fixa, a altura máxima de um lançamento oblíquo (sem resistência do ar) é maior quando o ângulo de lançamento é:',
            correct: '90°, pois h = v₀² sen²θ/(2g) é máxima com senθ = 1',
            wrong: [
              '45°, pois é o ângulo que maximiza o alcance',
              '30°, pois sen30° vale metade',
              '0°, pois toda a velocidade fica na horizontal',
            ],
            explanation: 'A altura máxima depende de sen²θ, que é máximo em 90° (lançamento vertical). O ângulo de 45° maximiza o alcance, não a altura.',
          },
        ];
      },
    },
    {
      id: 'fis-cin-alcance',
      name: 'Alcance horizontal',
      description: 'Aplicar a fórmula do alcance e comparar ângulos complementares.',
      order: 207,
      prerequisites: ['fis-cin-altura-maxima'],
      concepts: [
        ['Alcance horizontal no mesmo nível', '$A = \\frac{v_0^2 \\sin(2\\theta)}{g}$', '$A = \\frac{v_0 \\sin\\theta}{g}$'],
        ['Ângulos complementares', 'pares que somam 90° têm o mesmo alcance, como 30° e 60°', 'pares que somam 180° têm o mesmo alcance'],
        ['Alcance de 45°', 'é o máximo quando não há resistência do ar', 'é mínimo porque divide a velocidade igualmente entre as componentes'],
      ],
      formulas: ['$A = \\frac{v_0^2 \\sin(2\\theta)}{g}$'],
      apps: ({ pick }) => {
        const v0 = pick([10, 20, 30, 40]);
        const A = (v0 * v0) / 10;
        return [
          {
            type: 'numeric',
            statement: `Uma bola é lançada a 45° com ${v0} m/s e cai no mesmo nível do lançamento. Com g = 10 m/s² e sem resistência do ar, qual é o alcance, em metros?`,
            value: A,
            explanation: `A = v₀² sen(2θ)/g = ${v0}²·sen90°/10 = ${v0 * v0}/10 = ${A} m.`,
          },
          {
            type: 'mc',
            statement: 'Dois lançamentos partem com a mesma v₀, um a 30° e outro a 60°, caindo no mesmo nível. Comparando os alcances:',
            correct: 'são iguais, pois sen(2·30°) = sen(2·60°)',
            wrong: [
              'o de 60° é maior, pois a bola fica mais tempo no ar',
              'o de 30° é maior, pois a componente horizontal é maior',
              'o de 45° seria menor que ambos',
            ],
            explanation: 'A = v₀² sen(2θ)/g; os ângulos 60° e 120° têm o mesmo seno. O alcance máximo ocorre em 45°, não menor que os complementares.',
          },
          {
            type: 'mc',
            statement: 'O alcance de um projétil no mesmo nível é máximo em 45° porque:',
            correct: 'sen(2θ) atinge o valor máximo 1 quando 2θ = 90°',
            wrong: [
              'a altura máxima também é máxima em 45°',
              'o tempo de voo é máximo em 45°',
              'as componentes horizontal e vertical se anulam nesse ângulo',
            ],
            explanation: 'A = v₀² sen(2θ)/g é máxima quando sen(2θ) = 1, isto é, θ = 45°. A altura máxima ocorre em 90° e o tempo de voo cresce com senθ.',
          },
        ];
      },
    },
    {
      id: 'fis-cin-aplicacoes-esporte',
      name: 'Aplicações em esportes',
      description: 'Relacionar lançamentos a esportes e reconhecer efeitos como o Magnus.',
      order: 208,
      prerequisites: ['fis-cin-alcance'],
      concepts: [
        ['Trajetória em esportes', 'a bola descreve parábola aproximada quando a resistência do ar é desprezível', 'a bola segue reta porque a velocidade inicial é grande'],
        ['Efeito Magnus', 'rotação da bola gera desvio lateral por diferença de pressão no ar', 'é o nome dado ao atrito entre a bola e o solo'],
        ['Chute ideal', 'ângulo próximo de 45° maximiza o alcance em chão plano sem resistência', 'ângulo de 90° maximiza o alcance porque dá altura máxima'],
        ['Salto em distância', 'a distância depende da velocidade de decolagem, do ângulo e da gravidade', 'depende apenas da força muscular, não do ângulo de decolagem'],
      ],
      apps: ({ pick }) => {
        const v = pick([10, 15, 20, 25]);
        const t = (2 * v) / 10;
        return [
          {
            type: 'mc',
            statement: 'Em um chute em chão plano, sem resistência do ar, qual ângulo de lançamento maximiza o alcance?',
            correct: '45°',
            wrong: ['30°', '60°', '90°'],
            explanation: 'O alcance A = v₀² sen(2θ)/g é máximo quando sen(2θ) = 1, isto é, 2θ = 90° e θ = 45°.',
          },
          {
            type: 'numeric',
            statement: `Um jogador chuta a bola verticalmente com ${v} m/s. Com g = 10 m/s² e desprezando a resistência do ar, quanto tempo a bola permanece no ar, em segundos?`,
            value: t,
            explanation: `Somando subida e descida: t = 2v₀/g = 2·${v}/10 = ${t} s.`,
          },
        ];
      },
    },
  ],
};
