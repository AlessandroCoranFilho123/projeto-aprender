export default {
  discipline: 'physics',
  subject: 'optica-instrumentos',
  orderIndex: 20,
  title: 'Óptica geométrica e instrumentos',
  description: 'Trilha completa de óptica geométrica e instrumentos, do básico ao intermediário.',
  context: 'Reflexão e refração explicam espelhos, lentes e o olho; combinando lentes, constroem-se lupas, microscópios e telescópios.',
  resources: [
    { title: 'Wikipédia — Óptica geométrica', url: 'https://pt.wikipedia.org/wiki/%C3%93ptica_geom%C3%A9trica', kind: 'article' },
    { title: 'Wikipédia — Lente', url: 'https://pt.wikipedia.org/wiki/Lente', kind: 'article' },
    { title: 'Wikipédia — Espelho', url: 'https://pt.wikipedia.org/wiki/Espelho', kind: 'article' },
  ],
  skills: [
    {
      id: 'fis-opti-reflexao-espelhos-planos',
      name: 'Reflexão e espelhos planos',
      description: 'Aplicar a lei da reflexão e caracterizar imagens em espelhos planos.',
      order: 101,
      prerequisites: [],
      concepts: [
        ['Lei da reflexão', 'ângulo de incidência igual ao de reflexão, medidos em relação à normal', 'ângulo de reflexão igual ao complementar do de incidência'],
        ['Imagem em espelho plano', 'virtual, direita, do mesmo tamanho e simétrica em relação ao espelho', 'real, invertida e maior que o objeto'],
        ['Distância imagem-espelho', 'igual à distância objeto-espelho', 'o dobro da distância do objeto ao espelho'],
        ['Campo de visão', 'região que um observador vê no espelho depende de sua posição e tamanho', 'todo o espelho sempre mostra o ambiente inteiro, em qualquer posição'],
      ],
      apps: ({ randint }) => {
        const d = randint(1, 10);
        const total = 2 * d;
        return [
          {
            type: 'numeric',
            statement: `Um objeto está a ${d} m de um espelho plano. Qual é a distância, em metros, entre o objeto e sua imagem?`,
            value: total,
            explanation: `A imagem fica ${d} m atrás do espelho, então a distância é ${d} + ${d} = ${total} m.`,
          },
        ];
      },
    },
    {
      id: 'fis-opti-refracao',
      name: 'Refração e índice de refração',
      description: 'Aplicar Snell e relacionar índice, velocidade e desvio da luz.',
      order: 102,
      prerequisites: ['fis-opti-reflexao-espelhos-planos'],
      concepts: [
        ['Refração', 'mudança de direção e velocidade da luz ao passar entre meios diferentes', 'reflexão da luz na superfície, voltando ao meio original'],
        ['Índice de refração', '$n = c/v$, sem unidade, sempre maior ou igual a 1', 'velocidade da luz no meio, em m/s'],
        ['Lei de Snell', '$n_1 \\sin\\theta_1 = n_2 \\sin\\theta_2$', '$n_1 \\cos\\theta_1 = n_2 \\cos\\theta_2$, usando cosseno em vez de seno'],
        ['Meio mais refringente', 'tem maior índice e menor velocidade da luz', 'tem maior índice e maior velocidade da luz'],
      ],
      formulas: ['$n = \\frac{c}{v}$', '$n_1 \\sin\\theta_1 = n_2 \\sin\\theta_2$'],
      apps: () => [
        {
          type: 'tf',
          statement: 'Ao passar de um meio para outro com índice de refração maior, a luz diminui sua velocidade.',
          answer: true,
          explanation: 'v = c/n: quanto maior o índice do meio, menor a velocidade de propagação da luz nele.',
        },
      ],
    },
    {
      id: 'fis-opti-lentes-convergentes',
      name: 'Lentes convergentes',
      description: 'Caracterizar a imagem formada por lentes convergentes em cada posição do objeto.',
      order: 103,
      prerequisites: ['fis-opti-refracao'],
      concepts: [
        ['Lente convergente', 'mais espessa no centro, converge raios paralelos para o foco', 'mais espessa nas bordas, divergindo os raios'],
        ['Foco de lente convergente', 'ponto onde raios paralelos ao eixo convergem, com foco real', 'ponto de onde os raios paralelos parecem divergir'],
        ['Imagem de objeto além do foco', 'real e invertida para objeto além do foco', 'sempre virtual e direita, em qualquer posição'],
        ['Imagem dentro do foco', 'virtual, direita e maior, como na lupa', 'real e invertida, como em uma câmera'],
      ],
      apps: () => [
        {
          type: 'tf',
          statement: 'Uma lente convergente pode formar imagem real e invertida.',
          answer: true,
          explanation: 'Para objeto além do foco, a lente convergente forma imagem real, invertida e do outro lado da lente.',
        },
      ],
    },
    {
      id: 'fis-opti-lentes-divergentes',
      name: 'Lentes divergentes',
      description: 'Caracterizar a imagem virtual de lentes divergentes e o sinal da focal.',
      order: 104,
      prerequisites: ['fis-opti-lentes-convergentes'],
      concepts: [
        ['Lente divergente', 'mais fina no centro, espalha os raios e tem foco virtual', 'mais espessa no centro, concentrando os raios'],
        ['Foco virtual', 'raio paralelo diverge como se viesse do foco do lado do objeto', 'ponto em que os raios realmente se cruzam após a lente'],
        ['Imagem de lente divergente', 'sempre virtual, direita e menor para objeto real', 'sempre real e invertida, independentemente da posição'],
        ['Distância focal negativa', 'por convenção, f < 0 para lentes divergentes', 'f > 0 para divergentes, pois o foco é virtual'],
      ],
      apps: () => [
        {
          type: 'tf',
          statement: 'A imagem formada por uma lente divergente de um objeto real é sempre virtual.',
          answer: true,
          explanation: 'Os raios divergem após a lente e só o prolongamento para trás forma a imagem, que é virtual, direita e menor.',
        },
      ],
    },
    {
      id: 'fis-opti-equacao-lentes',
      name: 'Equação das lentes e aumento',
      description: 'Calcular posição e tamanho de imagens com a equação de Gauss.',
      order: 105,
      prerequisites: ['fis-opti-lentes-divergentes'],
      concepts: [
        ['Equação das lentes', '$\\frac{1}{f} = \\frac{1}{p} + \\frac{1}{p\'}$', '$f = p + p\'$, somando as distâncias diretamente'],
        ['Aumento linear', '$A = -\\frac{p\'}{p} = \\frac{i}{o}$', '$A = \\frac{p}{p\'}$, invertendo as distâncias'],
        ['Convenção de sinais', 'p > 0 para objeto real e p\' > 0 para imagem real do outro lado', 'p\' positivo indica sempre imagem virtual'],
        ['Imagem invertida', 'ocorre quando A < 0, típica de imagens reais de lentes convergentes', 'ocorre quando A > 0, em imagens virtuais e direitas'],
      ],
      formulas: ['$\\frac{1}{f} = \\frac{1}{p} + \\frac{1}{p\'}$', '$A = -\\frac{p\'}{p}$'],
      apps: ({ pick }) => {
        const [f, p, pp] = pick([[10, 20, 20], [10, 30, 15], [20, 30, 60], [20, 60, 30], [15, 30, 30], [30, 40, 120], [30, 60, 60]]);
        return [
          {
            type: 'numeric',
            statement: `Um objeto está a ${p} cm de uma lente convergente de distância focal ${f} cm. A que distância da lente, em centímetros, se forma a imagem?`,
            value: pp,
            explanation: `1/f = 1/p + 1/p', logo p' = f·p/(p - f) = ${f}·${p}/(${p} - ${f}) = ${pp} cm.`,
          },
        ];
      },
    },
    {
      id: 'fis-opti-olho',
      name: 'O olho humano e defeitos de visão',
      description: 'Entender a formação da imagem e corrigir miopia e hipermetropia.',
      order: 106,
      prerequisites: ['fis-opti-equacao-lentes'],
      concepts: [
        ['Miopia', 'dificuldade de ver de longe, corrigida com lente divergente', 'o olho não converge o suficiente, por isso a imagem se forma atrás da retina'],
        ['Hipermetropia', 'dificuldade de ver de perto, corrigida com lente convergente', 'o olho converge demais, formando a imagem antes da retina'],
        ['Acomodação visual', 'ajuste da distância focal do cristalino para focar objetos a diferentes distâncias', 'movimento do olho inteiro para frente e para trás para focar'],
        ['Formação da imagem no olho', 'a imagem se forma na retina, real e invertida', 'a imagem se forma no cristalino, virtual e direita'],
      ],
      apps: () => [
        {
          type: 'tf',
          statement: 'A miopia é corrigida com lentes divergentes.',
          answer: true,
          explanation: 'O olho míope converge demais; a lente divergente afasta o foco de volta para a retina.',
        },
      ],
    },
    {
      id: 'fis-opti-espelhos-esfericos',
      name: 'Espelhos esféricos',
      description: 'Distinguir espelhos côncavos e convexos, foco e usos.',
      order: 201,
      prerequisites: ['fis-opti-olho'],
      concepts: [
        ['Espelho côncavo', 'superfície refletora interna, converge a luz e pode formar imagens reais', 'superfície refletora externa, que diverge a luz'],
        ['Espelho convexo', 'superfície refletora externa, diverge a luz e forma imagem virtual e menor', 'superfície refletora interna, que converge a luz'],
        ['Foco de espelho esférico', 'ponto médio entre centro de curvatura e vértice, com $f = R/2$', 'ponto igual ao centro de curvatura, com f = R'],
        ['Usos dos espelhos', 'convexo amplia o campo de visão em retrovisores; côncavo é usado em refletores e espelhos de maquiagem', 'convexo forma imagem real em qualquer distância'],
      ],
      formulas: ['$f = \\frac{R}{2}$'],
      apps: () => [
        {
          type: 'tf',
          statement: 'Espelhos convexos são usados em retrovisores por ampliarem o campo de visão.',
          answer: true,
          explanation: 'A imagem menor e virtual permite enquadrar mais cena no mesmo espelho.',
        },
      ],
    },
    {
      id: 'fis-opti-equacao-espelhos',
      name: 'Equação dos espelhos esféricos',
      description: 'Calcular imagem em espelhos côncavos e convexos com sinais.',
      order: 202,
      prerequisites: ['fis-opti-espelhos-esfericos'],
      concepts: [
        ['Equação dos espelhos', '$\\frac{1}{f} = \\frac{1}{p} + \\frac{1}{p\'}$', '$f = p + p\'$, como se as distâncias se somassem'],
        ['Aumento em espelhos', '$A = -\\frac{p\'}{p}$', '$A = \\frac{p}{p\'}$, sem o sinal negativo'],
        ['Imagem real em espelho côncavo', 'ocorre quando o objeto está além do foco, com imagem invertida', 'ocorre sempre em espelho côncavo, mesmo com objeto dentro do foco'],
        ['Espelho convexo', 'imagem virtual, direita e menor, com p\' negativo', 'imagem real, invertida e maior, com p\' positivo'],
      ],
      formulas: ['$\\frac{1}{f} = \\frac{1}{p} + \\frac{1}{p\'}$', '$A = -\\frac{p\'}{p}$'],
      apps: ({ pick }) => {
        const [f, p, pp] = pick([[10, 20, 20], [10, 30, 15], [20, 30, 60], [30, 40, 120]]);
        return [
          {
            type: 'numeric',
            statement: `Um objeto está a ${p} cm de um espelho côncavo de distância focal ${f} cm. A que distância do vértice, em centímetros, se forma a imagem?`,
            value: pp,
            explanation: `1/f = 1/p + 1/p', logo p' = f·p/(p - f) = ${f}·${p}/(${p} - ${f}) = ${pp} cm.`,
          },
        ];
      },
    },
    {
      id: 'fis-opti-prismas',
      name: 'Prismas e dispersão',
      description: 'Explicar a separação da luz branca e a ordem das cores.',
      order: 203,
      prerequisites: ['fis-opti-equacao-espelhos'],
      concepts: [
        ['Dispersão', 'separação da luz branca em cores por diferentes índices de refração', 'divisão da luz em partes de mesma velocidade em todos os meios'],
        ['Prisma', 'desvia a luz por refração nas faces e separa comprimentos de onda', 'reflete a luz sem desviá-la, mantendo uma única direção'],
        ['Cor mais desviada', 'a violeta, que tem maior índice de refração no vidro', 'a vermelha, que tem maior índice de refração no vidro'],
        ['Arco-íris', 'formado por refração, reflexão interna e dispersão em gotas de água', 'formado por reflexão em nuvens planas sem refração'],
      ],
      apps: () => [
        {
          type: 'tf',
          statement: 'No arco-íris, a luz do Sol sofre refração, reflexão e dispersão nas gotas de água.',
          answer: true,
          explanation: 'A luz entra na gota, refrata, reflete na face interna, refrata de novo e se dispersa em cores.',
        },
      ],
    },
    {
      id: 'fis-opti-lupa',
      name: 'Lupa e microscópio',
      description: 'Calcular aumento de lupa e entender o microscópio composto.',
      order: 204,
      prerequisites: ['fis-opti-prismas'],
      concepts: [
        ['Lupa', 'lente convergente com objeto dentro do foco, dando imagem virtual, direita e maior', 'lente divergente que diminui o objeto para ampliar o campo'],
        ['Aumento da lupa', 'para imagem no infinito, cerca de $A = \\frac{25\\ cm}{f}$', '$A = \\frac{f}{25\\ cm}$, invertendo a razão'],
        ['Microscópio composto', 'combina objetiva convergente que forma imagem real e ocular que amplia essa imagem', 'usa uma única lente que forma a imagem final diretamente na retina'],
        ['Ponto próximo da visão', 'distância convencionada de 25 cm para o olho descansado na ampliação', 'distância infinita, pois o olho não consegue focar de perto'],
      ],
      formulas: ['$A \\approx \\frac{25\\ cm}{f}$'],
      apps: ({ pick, decimal }) => {
        const f = pick([2.5, 5, 10]);
        const A = 25 / f;
        return [
          {
            type: 'numeric',
            statement: `Qual é o aumento aproximado de uma lupa de distância focal ${String(f).replace('.', ',')} cm? (use A = 25/f, com 25 cm o ponto próximo)`,
            value: A,
            explanation: `A = 25/${String(f).replace('.', ',')} = ${decimal(A)}.`,
          },
        ];
      },
    },
    {
      id: 'fis-opti-telescopio',
      name: 'Telescópios e lunetas',
      description: 'Calcular aumento e comparar telescopes refratores e refletores.',
      order: 205,
      prerequisites: ['fis-opti-lupa'],
      concepts: [
        ['Telescópio refrator', 'objetiva convergente de grande distância focal forma imagem real do objeto distante', 'objetiva divergente que nunca forma imagem do objeto distante'],
        ['Aumento do telescópio', '$A = \\frac{f_{ob}}{f_{oc}}$, razão entre as focais da objetiva e da ocular', '$A = \\frac{f_{oc}}{f_{ob}}$, invertendo a razão'],
        ['Telescópio refletor', 'usa espelho côncavo como objetiva, evitando aberração cromática', 'usa lente divergente como objetiva para ampliar o campo'],
        ['Luneta astronômica', 'imagem final invertida, o que não atrapalha a observação do céu', 'imagem final sempre direita, como em binóculos'],
      ],
      formulas: ['$A = \\frac{f_{ob}}{f_{oc}}$'],
      apps: ({ pick }) => {
        const fob = pick([400, 600, 1000]);
        const foc = pick([10, 20, 25]);
        const A = fob / foc;
        return [
          {
            type: 'numeric',
            statement: `Um telescópio tem objetiva de ${fob} mm de focal e ocular de ${foc} mm. Qual é o aumento angular? (use A = f_ob/f_oc)`,
            value: A,
            explanation: `A = ${fob}/${foc} = ${A}.`,
          },
        ];
      },
    },
    {
      id: 'fis-opti-fibra',
      name: 'Fibra óptica e reflexão total',
      description: 'Explicar o ângulo limite e a transmissão de luz na fibra.',
      order: 206,
      prerequisites: ['fis-opti-telescopio'],
      concepts: [
        ['Reflexão total interna', 'ocorre ao passar de meio mais refringente para menos refringente acima do ângulo crítico', 'ocorre em qualquer incidência quando a luz muda de meio'],
        ['Ângulo limite', '$\\sin\\theta_c = n_2/n_1$ para $n_1 > n_2$', '$\\sin\\theta_c = n_1/n_2$, que passaria de 1'],
        ['Fibra óptica', 'guia a luz por reflexões totais sucessivas no núcleo de maior índice', 'guia a luz por refração contínua para fora do núcleo'],
        ['Atenuação na fibra', 'perdas por absorção e espalhamento limitam o alcance do sinal', 'ganho de intensidade a cada reflexão, permitindo distância ilimitada'],
      ],
      formulas: ['$\\sin\\theta_c = \\frac{n_2}{n_1}$'],
      apps: () => [
        {
          type: 'tf',
          statement: 'A fibra óptica funciona por reflexão total interna.',
          answer: true,
          explanation: 'A luz fica confinada no núcleo porque incide acima do ângulo limite na interface com a casca de menor índice.',
        },
      ],
    },
    {
      id: 'fis-opti-camera',
      name: 'Máquina fotográfica e projeção',
      description: 'Entender foco, diafragma e formação de imagem em câmeras e projetores.',
      order: 207,
      prerequisites: ['fis-opti-fibra'],
      concepts: [
        ['Câmera fotográfica', 'lente convergente forma imagem real e invertida no sensor', 'lente divergente forma imagem virtual no filme'],
        ['Foco da câmera', 'ajusta a distância lente-sensor conforme a distância do objeto', 'ajusta a cor da imagem conforme a luz ambiente'],
        ['Diafragma', 'controla a quantidade de luz pela abertura e afeta a profundidade de campo', 'controla o tempo de exposição, como o obturador'],
        ['Projetor', 'usa lente convergente com objeto além do foco para formar imagem real e ampliada', 'usa lente divergente para projetar imagens virtuais em telas'],
      ],
      apps: () => [
        {
          type: 'tf',
          statement: 'Na câmera, a imagem formada no sensor é real e invertida.',
          answer: true,
          explanation: 'A lente convergente projeta raios que realmente se cruzam no sensor, formando imagem real e invertida.',
        },
      ],
    },
    {
      id: 'fis-opti-instrumentos-aplicacoes',
      name: 'Aplicações dos instrumentos ópticos',
      description: 'Escolher o instrumento adequado e entender óculos e binóculos.',
      order: 208,
      prerequisites: ['fis-opti-camera'],
      concepts: [
        ['Óculos', 'corrigem defeitos de visão com lentes convergentes ou divergentes', 'substituem o cristalino, que é removido no tratamento'],
        ['Binóculos', 'combinam prismas e lentes para imagem direita e estereoscópica', 'usam apenas espelhos planos, sem lentes'],
        ['Microscópio óptico', 'o limite de resolução depende do comprimento de onda e da abertura numérica', 'não tem limite de resolução, podendo ver átomos individualmente'],
        ['Escolha do instrumento', 'lupa para objetos próximos, telescópio para objetos distantes, microscópio para pequenos e próximos', 'qualquer instrumento pode ser usado para qualquer objeto, sem diferença prática'],
      ],
      apps: () => [
        {
          type: 'mc',
          statement: 'Qual instrumento é mais adequado para observar detalhes internos de uma célula?',
          correct: 'microscópio óptico',
          wrong: ['lupa de mão', 'telescópio refrator', 'espelho convexo'],
          explanation: 'O microscópio composto combina objetiva e ocular para grandes aumentos de objetos pequenos e próximos.',
        },
      ],
    },
  ],
};
