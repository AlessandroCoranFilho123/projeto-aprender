// Spec do tema Cinética e equilíbrio aplicados.
export default {
  discipline: 'chemistry',
  subject: 'cinetica-equilibrio-aplicados',
  orderIndex: 20,
  title: 'Cinética e equilíbrio aplicados',
  description: 'Velocidade de reação, fatores cinéticos, teoria das colisões, equilíbrio dinâmico, Kc, Le Chatelier, lei de velocidade, Arrhenius, catálise, Kp, quociente de reação, Haber-Bosch e cálculos de equilíbrio com tabela ICE.',
  context: 'Este tema aplica a cinética e o equilíbrio a situações concretas e a cálculos numéricos.',
  resources: [
    { title: 'Wikipédia — Cinética química', url: 'https://pt.wikipedia.org/wiki/Cin%C3%A9tica_qu%C3%ADmica', kind: 'article' },
    { title: 'Wikipédia — Equilíbrio químico', url: 'https://pt.wikipedia.org/wiki/Equil%C3%ADbrio_qu%C3%ADmico', kind: 'article' },
  ],
  skills: [
    {
      id: 'qui-cinetica-equilibrio-aplicados-velocidade-media',
      name: 'Velocidade média de reação',
      description: 'Calcular velocidade média a partir de concentrações e tempo.',
      order: 101,
      prerequisites: [],
      concepts: [
        ['Velocidade média', 'variação da concentração de um reagente ou produto dividida pelo intervalo de tempo', 'concentração final multiplicada pelo tempo de reação'],
        ['Unidade mol/(L·s)', 'unidade de variação de concentração por tempo', 'unidade de massa por mol'],
        ['Sinal da variação', 'para reagentes usa-se a variação em módulo, pois a concentração diminui', 'para reagentes usa-se o valor negativo diretamente, sem módulo'],
      ],
      apps: ({ randint, pick, decimal }) => {
        const c1 = randint(6, 12);
        const c2 = randint(1, c1 - 1);
        const dt = pick([10, 20, 50, 100]);
        return [{
          type: 'numeric',
          statement: `A concentração de um reagente caiu de ${c1} mol/L para ${c2} mol/L em ${dt} s. Qual é a velocidade média em mol/(L·s) (responda apenas com o número)?`,
          value: (c1 - c2) / dt,
          explanation: `v = |ΔC| / Δt = (${c1} - ${c2}) / ${dt} = ${decimal((c1 - c2) / dt)} mol/(L·s).`,
        }, {
          type: 'mc',
          statement: 'Qual é a unidade usual de velocidade de uma reação em solução?',
          correct: 'mol/(L·s)',
          wrong: ['mol/L', 'L/s', 'g/mol'],
          explanation: 'Velocidade é variação de concentração (mol/L) por intervalo de tempo (s).',
        }];
      },
    },
    {
      id: 'qui-cinetica-equilibrio-aplicados-fatores',
      name: 'Fatores que afetam a velocidade',
      description: 'Explicar o efeito de temperatura, concentração, superfície de contato e pressão.',
      order: 102,
      prerequisites: ['qui-cinetica-equilibrio-aplicados-velocidade-media'],
      concepts: [
        ['Temperatura (fatores cinéticos)', 'aumentar a temperatura aumenta a velocidade, por gerar mais colisões eficazes', 'aumentar a temperatura sempre diminui a velocidade'],
        ['Concentração', 'mais concentração de reagentes aumenta a velocidade', 'mais concentração de reagentes diminui a velocidade'],
        ['Superfície de contato', 'quanto menor a partícula, maior a área e a velocidade', 'quanto maior a partícula, maior a área e a velocidade'],
        ['Pressão em gases', 'aumentar a pressão aumenta a velocidade quando há gases', 'a pressão não altera a velocidade de reações gasosas'],
      ],
      apps: [
        {
          type: 'mc',
          statement: 'Por que o pó de ferro reage mais rápido que um prego maciço de mesma massa em ácido?',
          correct: 'O pó tem maior superfície de contato',
          wrong: ['O pó tem maior densidade', 'O pó contém mais átomos', 'O ácido penetra no metal'],
          explanation: 'Mais área exposta aumenta o número de colisões eficazes entre o metal e o ácido.',
        },
        {
          type: 'tf',
          statement: 'Aumentar a concentração dos reagentes em geral aumenta a velocidade da reação.',
          answer: true,
          explanation: 'Mais partículas por volume levam a mais colisões por unidade de tempo.',
        },
      ],
    },
    {
      id: 'qui-cinetica-equilibrio-aplicados-teoria-colisoes',
      name: 'Teoria das colisões',
      description: 'Relacionar colisões eficazes, complexo ativado e energia de ativação.',
      order: 103,
      prerequisites: ['qui-cinetica-equilibrio-aplicados-fatores'],
      concepts: [
        ['Colisão eficaz', 'colisão com energia suficiente e orientação adequada para reagir', 'qualquer encontro entre moléculas gera produto'],
        ['Energia de ativação', 'energia mínima para a colisão formar o complexo ativado', 'energia liberada durante a formação dos produtos'],
        ['Complexo ativado', 'arranjo de alta energia no topo do caminho de reação', 'produto final estável da reação'],
        ['Orientação das colisões', 'mesmo com energia suficiente, moléculas mal orientadas não reagem', 'a orientação não influencia a eficácia da colisão'],
      ],
      apps: [
        {
          type: 'mc',
          statement: 'Para que uma colisão seja eficaz e gere produtos, ela precisa...',
          correct: 'de energia suficiente e orientação adequada',
          wrong: ['apenas de alta velocidade', 'apenas de orientação correta, sem energia mínima', 'ocorrer no estado sólido'],
          explanation: 'A teoria das colisões exige simultaneamente energia acima da barreira de ativação e geometria favorável.',
        },
        {
          type: 'tf',
          statement: 'O complexo ativado é o arranjo de maior energia ao longo do caminho de reação.',
          answer: true,
          explanation: 'Ele corresponde ao topo do diagrama de energia, formado durante a colisão eficaz.',
        },
      ],
    },
    {
      id: 'qui-cinetica-equilibrio-aplicados-equilibrio-dinamico',
      name: 'Equilíbrio dinâmico',
      description: 'Caracterizar o equilíbrio como igualdade de velocidades e concentrações constantes.',
      order: 104,
      prerequisites: ['qui-cinetica-equilibrio-aplicados-teoria-colisoes'],
      concepts: [
        ['Equilíbrio dinâmico', 'velocidades direta e inversa iguais, com concentrações constantes', 'estado em que as reações param'],
        ['Reação reversível em equilíbrio', 'o equilíbrio só é possível em sistemas reversíveis', 'qualquer reação irreversível atinge equilíbrio rapidamente'],
        ['Constância das concentrações', 'as concentrações ficam constantes, mas não necessariamente iguais entre si', 'as concentrações de reagentes e produtos ficam sempre iguais'],
      ],
      apps: [
        {
          type: 'mc',
          statement: 'No equilíbrio dinâmico, as concentrações de reagentes e produtos...',
          correct: 'permanecem constantes, com as duas reações ocorrendo',
          wrong: ['param de variar porque as reações terminam', 'são sempre iguais entre si', 'oscilam de forma aleatória'],
          explanation: 'As velocidades direta e inversa se igualam; as concentrações estabilizam, mas as reações continuam.',
        },
        {
          type: 'tf',
          statement: 'O equilíbrio só é possível em sistemas reversíveis.',
          answer: true,
          explanation: 'É preciso que os produtos possam voltar a formar reagentes para que as duas velocidades se igualem.',
        },
      ],
    },
    {
      id: 'qui-cinetica-equilibrio-aplicados-constante-kc',
      name: 'Constante de equilíbrio Kc',
      description: 'Escrever e interpretar a expressão de Kc e sua dependência da temperatura.',
      order: 105,
      prerequisites: ['qui-cinetica-equilibrio-aplicados-equilibrio-dinamico'],
      concepts: [
        ['Kc', 'razão entre as concentrações dos produtos elevadas aos coeficientes e as dos reagentes', 'soma das concentrações de produtos e reagentes'],
        ['Kc grande', 'equilíbrio deslocado para os produtos', 'equilíbrio deslocado para os reagentes'],
        ['Dependência da temperatura', 'a constante muda com a temperatura', 'a constante muda quando se adiciona catalisador'],
        ['Kc e coeficientes', 'a expressão usa os coeficientes da equação balanceada como expoentes', 'a expressão usa as entalpias como expoentes'],
      ],
      apps: ({ randint, pick, decimal }) => {
        const p = randint(1, 10);
        const r = pick([1, 2, 4, 5, 10]);
        return [{
          type: 'numeric',
          statement: `Para A ⇌ B, no equilíbrio [A] = ${r} mol/L e [B] = ${p} mol/L. Calcule Kc (responda apenas com o número).`,
          value: p / r,
          explanation: `Kc = [B] / [A] = ${p} / ${r} = ${decimal(p / r)}.`,
        }, {
          type: 'mc',
          statement: 'Um Kc muito maior que 1 indica que, no equilíbrio...',
          correct: 'predominam os produtos',
          wrong: ['predominam os reagentes', 'a reação não ocorre', 'as concentrações são iguais'],
          explanation: 'Kc é a razão produtos/reagentes; valor alto significa numerador grande e equilíbrio deslocado para os produtos.',
        }];
      },
    },
    {
      id: 'qui-cinetica-equilibrio-aplicados-le-chatelier',
      name: 'Princípio de Le Chatelier',
      description: 'Prever deslocamentos por concentração, temperatura, pressão e catalisador.',
      order: 106,
      prerequisites: ['qui-cinetica-equilibrio-aplicados-constante-kc'],
      concepts: [
        ['Princípio de Le Chatelier', 'o sistema desloca para minimizar a perturbação imposta', 'o sistema mantém o equilíbrio exatamente como estava após a perturbação'],
        ['Adição de reagente', 'desloca para os produtos', 'desloca para os reagentes'],
        ['Aumento de temperatura', 'desloca no sentido endotérmico', 'desloca sempre no sentido dos produtos'],
        ['Catalisador e equilíbrio', 'não desloca o equilíbrio, apenas o atinge mais rápido', 'desloca o equilíbrio para os produtos'],
      ],
      apps: [
        {
          type: 'mc',
          statement: 'Na síntese da amônia (exotérmica), aumentar a temperatura desloca o equilíbrio para...',
          correct: 'Os reagentes, pois a reação inversa é endotérmica',
          wrong: ['Os produtos, pois acelera a reação direta', 'Nenhum lado, pois o catalisador compensa', 'Os produtos, pois a pressão diminui'],
          explanation: 'Le Chatelier: o sistema absorve calor indo no sentido endotérmico, que é o inverso (decomposição da amônia).',
        },
        {
          type: 'tf',
          statement: 'Adicionar catalisador não desloca o equilíbrio químico.',
          answer: true,
          explanation: 'Ele acelera os dois sentidos igualmente, reduzindo o tempo para atingir o equilíbrio, sem alterar a posição final.',
        },
      ],
    },
    {
      id: 'qui-cinetica-equilibrio-aplicados-velocidade-instantanea',
      name: 'Velocidade instantânea',
      description: 'Ler velocidades em gráficos de concentração e interpretar a inclinação.',
      order: 201,
      prerequisites: ['qui-cinetica-equilibrio-aplicados-le-chatelier'],
      concepts: [
        ['Velocidade instantânea', 'taxa de variação em um instante, dada pela inclinação da tangente ao gráfico', 'velocidade média calculada entre dois pontos distantes do gráfico'],
        ['Gráfico concentração × tempo', 'mostra o consumo dos reagentes e a formação dos produtos ao longo do tempo', 'mostra a massa molar em função da temperatura'],
        ['Inclinação da curva', 'quanto maior a inclinação, maior a velocidade naquele instante', 'a inclinação não tem relação com a velocidade'],
      ],
      apps: [
        {
          type: 'mc',
          statement: 'No gráfico concentração × tempo de um reagente, a inclinação da tangente em um instante representa...',
          correct: 'a velocidade instantânea naquele momento',
          wrong: ['a concentração média do intervalo', 'a massa molar do reagente', 'o Kc da reação'],
          explanation: 'A tangente mede a taxa de variação instantânea da concentração, com sinal negativo para reagentes.',
        },
        {
          type: 'tf',
          statement: 'A velocidade instantânea em geral diminui conforme o reagente é consumido.',
          answer: true,
          explanation: 'Com menor concentração, há menos colisões por unidade de tempo.',
        },
      ],
    },
    {
      id: 'qui-cinetica-equilibrio-aplicados-lei-velocidade',
      name: 'Lei de velocidade',
      description: 'Interpretar ordens de reação e calcular velocidades com a lei experimental.',
      order: 202,
      prerequisites: ['qui-cinetica-equilibrio-aplicados-velocidade-instantanea'],
      concepts: [
        ['Lei de velocidade', 'v = k[A]^m[B]^n, com ordens determinadas experimentalmente', 'v = k[A] sempre, independentemente dos dados experimentais'],
        ['Ordem de reação', 'expoente da concentração na lei de velocidade', 'coeficiente estequiométrico da equação balanceada, sempre'],
        ['Ordem global', 'soma dos expoentes m + n', 'o maior expoente isolado'],
        ['Ordem zero', 'a velocidade não depende da concentração do reagente', 'a velocidade dobra quando a concentração dobra'],
      ],
      apps: ({ randint, pick }) => {
        const k = randint(1, 4);
        const ca = randint(1, 3);
        const cb = randint(1, 3);
        const x = pick([1, 2]);
        const y = pick([0, 1]);
        const v = k * Math.pow(ca, x) * Math.pow(cb, y);
        return [{
          type: 'numeric',
          statement: `Para a lei de velocidade v = k[A]^${x}[B]^${y}, com k = ${k}, [A] = ${ca} mol/L e [B] = ${cb} mol/L, calcule v em mol/(L·s) (responda apenas com o número).`,
          value: v,
          explanation: `v = ${k} × ${ca}^${x} × ${cb}^${y} = ${k} × ${Math.pow(ca, x)} × ${Math.pow(cb, y)} = ${v} mol/(L·s).`,
        }, {
          type: 'mc',
          statement: 'Para uma reação de ordem 2 em relação a A, multiplicar [A] por 3 faz a velocidade ser multiplicada por...',
          correct: '9',
          wrong: ['3', '2', '6'],
          explanation: 'v é proporcional a [A]²; com [A] triplicada, o fator é 3² = 9.',
        }];
      },
    },
    {
      id: 'qui-cinetica-equilibrio-aplicados-arrhenius',
      name: 'Equação de Arrhenius',
      description: 'Relacionar constante de velocidade, temperatura e energia de ativação.',
      order: 203,
      prerequisites: ['qui-cinetica-equilibrio-aplicados-lei-velocidade'],
      concepts: [
        ['Equação de Arrhenius', 'k = A e^(-Ea/RT), relacionando constante e temperatura', 'k = A T / Ea, aumentando com a energia de ativação'],
        ['Energia de ativação e velocidade', 'quanto menor Ea, maior a velocidade', 'quanto maior Ea, maior a velocidade'],
        ['Gráfico de Arrhenius', 'ln k contra 1/T é uma reta com inclinação -Ea/R', 'k contra T é sempre uma reta horizontal'],
      ],
      apps: [
        {
          type: 'mc',
          statement: 'Segundo a equação de Arrhenius, aumentar a temperatura...',
          correct: 'aumenta k, pois mais moléculas superam a barreira de ativação',
          wrong: ['diminui k, pois a energia de ativação cresce', 'não altera k', 'aumenta a energia de ativação'],
          explanation: 'k = A·e^(-Ea/RT): T maior reduz o expoente negativo em módulo, elevando k.',
        },
        {
          type: 'tf',
          statement: 'Quanto menor a energia de ativação, maior a constante de velocidade a uma dada temperatura.',
          answer: true,
          explanation: 'Na exponencial de Arrhenius, Ea menor resulta em e^(-Ea/RT) maior.',
        },
      ],
    },
    {
      id: 'qui-cinetica-equilibrio-aplicados-catalise',
      name: 'Catálise',
      description: 'Distinguir catálise homogênea, heterogênea e inibição.',
      order: 204,
      prerequisites: ['qui-cinetica-equilibrio-aplicados-arrhenius'],
      concepts: [
        ['Catalisador', 'aumenta a velocidade diminuindo a energia de ativação', 'aumenta a energia de ativação e diminui a velocidade'],
        ['Catálise homogênea', 'o catalisador está na mesma fase dos reagentes', 'o catalisador está em fase diferente dos reagentes'],
        ['Catálise heterogênea', 'o catalisador está em fase diferente, como sólido com gases', 'o catalisador está dissolvido junto aos reagentes'],
        ['Inibidor', 'diminui a velocidade aumentando a energia de ativação ou bloqueando o sítio ativo', 'aumenta a velocidade como um catalisador'],
      ],
      apps: [
        {
          type: 'mc',
          statement: 'Um catalisador aumenta a velocidade de uma reação porque...',
          correct: 'diminui a energia de ativação do caminho de reação',
          wrong: ['aumenta a energia de ativação', 'aumenta a temperatura do meio', 'altera o ΔH da reação'],
          explanation: 'Ele oferece um caminho alternativo de menor barreira; ΔH e a posição do equilíbrio não mudam.',
        },
        {
          type: 'tf',
          statement: 'Na catálise heterogênea, o catalisador está em fase diferente dos reagentes.',
          answer: true,
          explanation: 'Exemplo: catalisador sólido com reagentes gasosos, como o ferro na síntese da amônia.',
        },
      ],
    },
    {
      id: 'qui-cinetica-equilibrio-aplicados-kp-kc',
      name: 'Kp e Kc',
      description: 'Escrever Kp e converter entre Kp e Kc.',
      order: 205,
      prerequisites: ['qui-cinetica-equilibrio-aplicados-catalise'],
      concepts: [
        ['Kp', 'constante em termos de pressões parciais dos gases', 'constante em termos de concentrações molares'],
        ['Relação Kp = Kc(RT)^Δn', 'Δn é a variação do número de mols gasosos', 'Δn é a soma de todos os coeficientes, incluindo sólidos'],
        ['Kc usa concentrações', 'sólidos e líquidos puros são omitidos da expressão', 'sólidos aparecem com concentração constante escrita na expressão'],
      ],
      apps: [
        {
          type: 'mc',
          statement: 'Para H2(g) + I2(g) ⇌ 2 HI(g), qual é o valor de Δn gasoso usado em Kp = Kc(RT)^Δn?',
          correct: '0',
          wrong: ['1', '2', '-1'],
          explanation: 'Δn = mols gasosos dos produtos - dos reagentes = 2 - (1 + 1) = 0.',
        },
        {
          type: 'tf',
          statement: 'Na expressão de Kc, sólidos e líquidos puros são omitidos.',
          answer: true,
          explanation: 'Suas concentrações são constantes (atividade 1) e não entram no quociente de equilíbrio.',
        },
      ],
    },
    {
      id: 'qui-cinetica-equilibrio-aplicados-quociente-q',
      name: 'Quociente de reação Q',
      description: 'Comparar Q com Kc para prever o sentido do deslocamento.',
      order: 206,
      prerequisites: ['qui-cinetica-equilibrio-aplicados-kp-kc'],
      concepts: [
        ['Quociente de reação (Q)', 'mesma expressão de Kc, mas com concentrações em qualquer momento', 'expressão inversa da constante de equilíbrio'],
        ['Q menor que Kc', 'a reação avança no sentido dos produtos', 'a reação avança no sentido dos reagentes'],
        ['Q maior que Kc', 'a reação avança no sentido inverso, para os reagentes', 'a reação avança no sentido direto, para os produtos'],
        ['Q igual a Kc', 'o sistema está em equilíbrio', 'o sistema está sempre fora do equilíbrio'],
      ],
      apps: [
        {
          type: 'mc',
          statement: 'Se Q < Kc em um sistema, a reação...',
          correct: 'avança no sentido dos produtos',
          wrong: ['avança no sentido dos reagentes', 'está em equilíbrio', 'para completamente'],
          explanation: 'Q abaixo de Kc indica que ainda faltam produtos: o sistema se desloca para a direita até Q = Kc.',
        },
        {
          type: 'tf',
          statement: 'Q é calculado com as concentrações em qualquer instante, não só no equilíbrio.',
          answer: true,
          explanation: 'Por isso comparar Q com Kc permite prever o sentido do deslocamento.',
        },
      ],
    },
    {
      id: 'qui-cinetica-equilibrio-aplicados-haber-bosch',
      name: 'Haber-Bosch',
      description: 'Aplicar Le Chatelier à síntese industrial da amônia.',
      order: 207,
      prerequisites: ['qui-cinetica-equilibrio-aplicados-quociente-q'],
      concepts: [
        ['Reação de Haber-Bosch', 'N2 + 3 H2 ⇌ 2 NH3, exotérmica', 'N2 + 3 H2 ⇌ 2 NH3, endotérmica'],
        ['Pressão alta em Haber-Bosch', 'favorece os produtos, pois há menos mols gasosos no lado direito', 'favorece os reagentes, pois há mais mols gasosos à direita'],
        ['Temperatura em Haber-Bosch', 'compromisso: temperatura baixa favorece o rendimento, mas alta acelera a cinética', 'quanto maior a temperatura, maior o rendimento de amônia sempre'],
        ['Catalisador em Haber-Bosch', 'ferro com promotores acelera sem alterar o rendimento final', 'aumenta o rendimento de amônia deslocando o equilíbrio'],
      ],
      apps: [
        {
          type: 'mc',
          statement: 'Segundo Le Chatelier, aumentar a pressão na síntese da amônia...',
          correct: 'favorece o NH3, pois há menos mols gasosos nos produtos',
          wrong: ['favorece os reagentes, pois N2 e H2 são gases', 'não altera o equilíbrio', 'decompõe a amônia'],
          explanation: '2 mols gasosos nos produtos contra 4 nos reagentes: a compressão desloca para o lado de menor volume.',
        },
        {
          type: 'tf',
          statement: 'O catalisador de ferro acelera a síntese de amônia sem alterar o rendimento final no equilíbrio.',
          answer: true,
          explanation: 'Ele reduz a energia de ativação e o tempo para atingir o equilíbrio, mas não muda a posição de equilíbrio.',
        },
      ],
    },
    {
      id: 'qui-cinetica-equilibrio-aplicados-mecanismos',
      name: 'Mecanismos de reação',
      description: 'Interpretar etapas elementares, intermediários e etapa determinante.',
      order: 208,
      prerequisites: ['qui-cinetica-equilibrio-aplicados-haber-bosch'],
      concepts: [
        ['Mecanismo de reação', 'sequência de etapas elementares que formam a reação global', 'equação balanceada global sem etapas'],
        ['Etapa determinante', 'etapa mais lenta, que limita a velocidade global', 'etapa mais rápida, que define a velocidade global'],
        ['Etapa elementar', 'passo único do mecanismo com molecularidade definida', 'soma de várias etapas já simplificadas'],
        ['Intermediário de reação', 'espécie formada e consumida ao longo do mecanismo', 'produto final que permanece ao fim da reação'],
      ],
      apps: [
        {
          type: 'mc',
          statement: 'A etapa determinante da velocidade de uma reação é...',
          correct: 'a etapa mais lenta do mecanismo',
          wrong: ['a etapa mais rápida', 'a soma de todas as etapas', 'a etapa com maior número de produtos'],
          explanation: 'A etapa mais lenta limita o ritmo global, como o gargalo de uma fila.',
        },
        {
          type: 'tf',
          statement: 'Um intermediário é formado e consumido ao longo do mecanismo.',
          answer: true,
          explanation: 'Ele aparece numa etapa e desaparece em outra; não é o produto final nem o reagente inicial.',
        },
      ],
    },
    {
      id: 'qui-cinetica-equilibrio-aplicados-problemas-kc',
      name: 'Cálculos de equilíbrio',
      description: 'Montar tabela ICE e calcular Kc a partir de dados de equilíbrio.',
      order: 209,
      prerequisites: ['qui-cinetica-equilibrio-aplicados-mecanismos'],
      concepts: [
        ['Tabela ICE', 'linhas de inicial, variação e equilíbrio para calcular Kc', 'tabela com apenas a temperatura e a constante'],
        ['Kc do H2 + I2 ⇌ 2 HI', 'Kc = [HI]²/([H2][I2])', 'Kc = [HI]/([H2][I2]) sem expoente'],
        ['Cálculo com variação x', 'a variação segue os coeficientes: se 1 mol reage, x é consumido', 'a variação é sempre igual para todas as espécies, sem considerar coeficientes'],
      ],
      apps: ({ randint, pick }) => {
        const x = randint(1, 4);
        const d = pick([1, 2]);
        const a = x + d;
        const kc = Math.pow((2 * x) / d, 2);
        return [{
          type: 'numeric',
          statement: `Na reação H2 + I2 ⇌ 2 HI, começamos com ${a} mol/L de H2 e ${a} mol/L de I2. No equilíbrio, reagiram ${x} mol/L de H2. Calcule Kc (responda apenas com o número).`,
          value: kc,
          explanation: `No equilíbrio: [H2] = [I2] = ${a} - ${x} = ${d} mol/L e [HI] = 2 × ${x} = ${2 * x} mol/L. Kc = [HI]² / ([H2]·[I2]) = (${2 * x})² / (${d} × ${d}) = ${kc}.`,
        }, {
          type: 'mc',
          statement: 'Na reação H2 + I2 ⇌ 2 HI, qual é a expressão correta de Kc?',
          correct: '[HI]² / ([H2]·[I2])',
          wrong: ['[HI] / ([H2]·[I2])', '([H2]·[I2]) / [HI]²', '[H2]·[I2] / [HI]'],
          explanation: 'Cada concentração é elevada ao coeficiente estequiométrico: HI aparece com expoente 2 no numerador.',
        }];
      },
    },
    {
      id: 'qui-cinetica-equilibrio-aplicados-pressao-volume',
      name: 'Pressão, volume e equilíbrio',
      description: 'Prever o efeito de pressão, volume e gás inerte sobre o equilíbrio gasoso.',
      order: 210,
      prerequisites: ['qui-cinetica-equilibrio-aplicados-problemas-kc'],
      concepts: [
        ['Aumento de pressão', 'desloca para o lado de menor número de mols gasosos', 'desloca para o lado de maior número de mols gasosos'],
        ['Efeito do volume', 'reduzir o volume equivale a aumentar a pressão', 'aumentar o volume equivale a aumentar a pressão'],
        ['Gases com igual número de mols', 'a variação de pressão não desloca o equilíbrio, como em H2 + I2 ⇌ 2 HI', 'a variação de pressão sempre desloca qualquer equilíbrio gasoso'],
        ['Uso de gás inerte', 'a volume constante, adicionar gás inerte não altera as pressões parciais dos reagentes', 'adicionar gás inerte aumenta sempre o rendimento dos produtos'],
      ],
      apps: [
        {
          type: 'mc',
          statement: 'Para N2 + 3 H2 ⇌ 2 NH3, aumentar a pressão (reduzir o volume)...',
          correct: 'desloca para os produtos, lado de menor número de mols gasosos',
          wrong: ['desloca para os reagentes', 'não altera nada', 'favorece os dois lados igualmente'],
          explanation: 'Le Chatelier: a compressão favorece o lado com menos mols de gás (2 contra 4).',
        },
        {
          type: 'tf',
          statement: 'Adicionar gás inerte a volume constante não altera as pressões parciais dos reagentes.',
          answer: true,
          explanation: 'As pressões parciais dependem dos mols e do volume de cada gás; o inerte apenas aumenta a pressão total.',
        },
      ],
    },
  ],
};
