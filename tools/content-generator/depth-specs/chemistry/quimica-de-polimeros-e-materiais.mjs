// Química de polímeros e materiais (orderIndex 32).
const S = (id, name, description, order, prerequisites, concepts, extra = {}) => ({
  id, name, description, order, prerequisites, concepts, ...extra,
});

const P = 'qui-quimica-de-polimeros-e-materiais';

export default {
  discipline: 'chemistry',
  subject: 'quimica-de-polimeros-e-materiais',
  orderIndex: 32,
  title: 'Química de polímeros e materiais',
  description: 'Trilha completa de ciência de polímeros: estrutura e massas molares, polimerizações, copolímeros, cristalinidade, transições, mecânica, processamento, nanocompósitos e caracterização.',
  context: 'Este tema conecta a síntese e a estrutura macromolecular às propriedades térmicas, mecânicas e funcionais dos materiais poliméricos.',
  resources: [
    { title: 'Wikipédia — Polímero', url: 'https://pt.wikipedia.org/wiki/Pol%C3%ADmero', kind: 'article' },
  ],
  skills: [
    S(`${P}-classificacao`, 'Classificação e estrutura de polímeros',
      'Reconhecer monômeros, homopolímeros e termoplásticos.',
      201, [], [
        ['Polímero', 'macromolécula formada pela repetição de unidades monoméricas', 'molécula pequena que não se repete'],
        ['Monômero', 'unidade que se repete na cadeia polimérica', 'polímero de baixa massa molar'],
        ['Homopolímero', 'cadeia formada por um único tipo de monômero', 'cadeia com dois ou mais monômeros diferentes'],
        ['Termoplástico', 'polímero que amolece com aquecimento e pode ser reprocessado', 'polímero que não funde porque é reticulado covalentemente'],
      ]),
    S(`${P}-massas-molares`, 'Massas molares médias',
      'Calcular Mn, Mw, polidispersão e grau de polimerização.',
      211, [`${P}-classificacao`], [
        ['Massa molar numérica média', 'Mn = soma(Ni Mi)/soma(Ni), sensível ao número de cadeias', 'média ponderada pela massa, que é Mw'],
        ['Massa molar ponderal média', 'Mw = soma(Ni Mi²)/soma(Ni Mi), sensível às cadeias grandes', 'média simples das massas molares'],
        ['Polidispersão', 'índice D = Mw/Mn, igual a 1 em polímero monodisperso', 'razão Mn/Mw, que é menor que 1'],
        ['Grau de polimerização', 'número médio de unidades monoméricas por cadeia', 'massa molar do monômero isolado'],
      ], {
        apps: ({ randint, pick, decimal }) => {
          const M0 = pick([60, 100, 104]);
          const dp = randint(5, 20);
          const Mn = M0 * dp;
          const ratio = pick([1.5, 2, 3]);
          const Mw = Math.round(Mn * ratio);
          return [
            {
              type: 'numeric',
              statement: `Um polímero tem Mn = ${Mn} g/mol e o monômero tem massa molar ${M0} g/mol. Qual é o grau de polimerização médio?`,
              value: dp,
              explanation: `DP = Mn/M0 = ${Mn}/${M0} = ${dp}.`,
            },
            {
              type: 'numeric',
              statement: `Uma amostra polimérica tem Mn = ${Mn} g/mol e Mw = ${Mw} g/mol. Qual é o índice de polidispersão D = Mw/Mn?`,
              value: ratio,
              explanation: `D = Mw/Mn = ${Mw}/${Mn} = ${decimal(ratio)}.`,
            },
          ];
        },
      }),
    S(`${P}-cadeia`, 'Polimerização em cadeia',
      'Descrever as etapas da polimerização por adição.',
      301, [`${P}-massas-molares`], [
        ['Polimerização por adição', 'crescimento por adição de monômeros a um centro ativo radicalar, aniônico ou catiônico', 'crescimento por reação entre grupos funcionais com perda de molécula'],
        ['Iniciação', 'formação do centro ativo a partir do iniciador', 'etapa em que o centro ativo é destruído'],
        ['Propagação', 'adições sucessivas que alongam a cadeia', 'etapa que combina duas cadeias em uma rede reticulada'],
        ['Terminação', 'desativação do centro ativo por combinação ou desproporcionamento', 'etapa que cria novos centros ativos'],
      ]),
    S(`${P}-etapas`, 'Polimerização por etapas',
      'Aplicar policondensação e a equação de Carothers.',
      311, [`${P}-cadeia`], [
        ['Policondensação', 'reação entre grupos funcionais com eliminação de pequena molécula', 'adição de monômeros sem perda de nenhum grupo'],
        ['Grupos funcionais', 'reagem entre si e exigem pureza e estequiometria adequadas', 'não influenciam a massa molar final'],
        ['Equação de Carothers', 'relaciona o grau de polimerização ao grau de conversão p em A-A + B-B', 'prevê grau de polimerização independente da conversão'],
        ['Estágio inicial', 'monômeros formam dímeros, trímeros e oligômeros antes das cadeias longas', 'cadeias longas aparecem já na primeira etapa'],
      ], {
        formulas: ['$X_n = \\frac{1}{1-p}$ para A-A + B-B estequiométrico'],
        apps: ({ pick }) => {
          const p = pick([0.9, 0.95, 0.98, 0.99]);
          const xn = Math.round(1 / (1 - p));
          return [{
            type: 'numeric',
            statement: `Em uma policondensação A-A + B-B estequiométrica com grau de conversão p = ${String(p).replace('.', ',')}, qual é o grau de polimerização médio Xn?`,
            value: xn,
            explanation: `Xn = 1/(1 - p) = 1/(1 - ${String(p).replace('.', ',')}) = ${xn}.`,
          }];
        },
      }),
    S(`${P}-copolimeros`, 'Copolímeros',
      'Distinguir arranjos de sequência em copolímeros.',
      321, [`${P}-etapas`], [
        ['Copolímero aleatório', 'monômeros distribuídos sem ordem definida', 'monômeros em blocos longos alternados'],
        ['Copolímero em bloco', 'segmentos longos de cada monômero', 'alternância rigorosa de monômeros'],
        ['Copolímero alternado', 'sequência do tipo ABAB', 'mistura física de dois homopolímeros'],
        ['Copolímero enxertado', 'cadeias de um monômero enxertadas sobre a cadeia principal de outro', 'polímero em que todas as cadeias têm a mesma massa'],
      ]),
    S(`${P}-cristalinidade`, 'Cristalinidade e morfologia',
      'Interpretar lamelas, esferulitos e fração amorfa.',
      331, [`${P}-copolimeros`], [
        ['Cristalinidade', 'fração de cadeias ordenadas em regiões cristalinas, metaestáveis', 'fração amorfa que determina a rigidez'],
        ['Lamelas', 'cristais finos formados por cadeias dobradas', 'regiões amorfas emaranhadas'],
        ['Esferulitos', 'agregados lamelares radiais observados em filmes poliméricos', 'cadeias isoladas em solução diluída'],
        ['Região amorfa', 'cadeias desordenadas que conferem flexibilidade', 'parte cristalina que funde em temperatura definida'],
      ]),
    S(`${P}-transicoes`, 'Transições térmicas',
      'Diferenciar Tg e Tm em materiais amorfos e semicristalinos.',
      341, [`${P}-cristalinidade`], [
        ['Temperatura de transição vítrea', 'Tg, em que a mobilidade da fase amorfa muda abruptamente', 'temperatura de fusão completa dos cristais'],
        ['Temperatura de fusão', 'Tm, em que as regiões cristalinas se desorganizam', 'transição do vidro para o fundido sem cristais'],
        ['Semicristalino', 'exibe a Tg da fração amorfa e a Tm dos cristais', 'material apenas cristalino, sem fase amorfa'],
        ['Tg e estrutura', 'cadeias rígidas e interações fortes elevam a Tg', 'Tg independente da flexibilidade da cadeia'],
      ]),
    S(`${P}-borracha`, 'Elasticidade da borracha',
      'Explicar a elasticidade entrópica de redes reticuladas.',
      351, [`${P}-transicoes`], [
        ['Elasticidade entrópica', 'força de retorno pela redução da entropia conformacional ao estirar', 'energia interna de ligações esticadas como causa principal'],
        ['Reticulação', 'ligações covalentes que impedem o escoamento e mantêm a memória de forma', 'ligações que permitem às cadeias fluir livremente'],
        ['Dependência térmica', 'em elastômeros ideais, a força de retorno cresce com a temperatura', 'a força diminui com a temperatura porque a borracha amolece'],
      ]),
    S(`${P}-mecanicas`, 'Propriedades mecânicas',
      'Ler curvas tensão-deformação e módulos.',
      361, [`${P}-borracha`], [
        ['Módulo de Young', 'razão entre tensão e deformação na região elástica', 'tensão máxima antes da ruptura'],
        ['Tensão de escoamento', 'limite em que a deformação plástica se inicia', 'tensão em que o material retorna perfeitamente ao estado original'],
        ['Alongamento na ruptura', 'deformação total até a fratura', 'energia absorvida antes da fratura'],
        ['Tenacidade', 'energia absorvida até a fratura', 'rigidez medida pelo módulo elástico'],
      ]),
    S(`${P}-processamento`, 'Processamento de polímeros',
      'Reconhecer extrusão, injeção e sopro.',
      371, [`${P}-mecanicas`], [
        ['Extrusão', 'forçar o polímero fundido através de uma matriz', 'moldagem por sopro em molde fechado'],
        ['Injeção', 'fundir e injetar o polímero em um molde', 'prensagem do pó apenas a frio'],
        ['Sopro', 'inflar um parison contra as paredes do molde', 'extrusão de perfis contínuos sem molde'],
        ['Viscosidade de fusão', 'depende da massa molar e da temperatura durante o processamento', 'é constante e independe do polímero'],
      ]),
    S(`${P}-nanocompositos`, 'Nanocompósitos',
      'Descrever cargas nanométricas e esfoliação.',
      381, [`${P}-processamento`], [
        ['Nanocompósito', 'polímero com carga de dimensão nanométrica dispersa', 'mistura de dois polímeros de alta massa molar'],
        ['Esfoliação', 'dispersão completa das lamelas de argila na matriz', 'aglomeração das lamelas em pilhas grandes'],
        ['Percolação', 'formação de rede contínua de carga que altera as propriedades', 'concentração em que a carga se dissolve na matriz'],
        ['Área superficial específica', 'grande área da carga modifica propriedades com pouca massa', 'massa da carga dividida pelo volume do recipiente'],
      ]),
    S(`${P}-condutores`, 'Polímeros condutores',
      'Explicar conjugação, dopagem e portadores.',
      391, [`${P}-nanocompositos`], [
        ['Polímero condutor', 'cadeia conjugada que, dopada, conduz eletricidade', 'polímero saturado que conduz pela mobilidade de prótons'],
        ['Polianilina', 'polímero conjugado cujos estados oxidados e de protonação alteram a condutividade', 'polímero saturado usado apenas como isolante'],
        ['Dopagem', 'oxidação ou redução da cadeia que cria portadores de carga', 'adição de plastificante que amolece o polímero'],
        ['Polaron e bipolaron', 'portadores estendidos ao longo da cadeia conjugada', 'íons livres da solução que não interagem com a cadeia'],
      ]),
    S(`${P}-biopolimeros`, 'Biopolímeros e degradação',
      'Avaliar bioplásticos, biodegradação e hidrólise.',
      401, [`${P}-condutores`], [
        ['Bioplástico', 'polímero de fonte renovável ou biodegradável', 'polímero fóssil que não degrada'],
        ['Biodegradação', 'quebra por micro-organismos em moléculas simples', 'decomposição apenas por calor, sem ação biológica'],
        ['PLA', 'poliéster de ácido lático obtido de fontes renováveis e hidrolisável', 'poliamida sintética não degradável'],
        ['Hidrólise de poliésteres', 'degradação pela água, mais rápida em meio ácido ou básico', 'oxidação radicalar que só ocorre na ausência de água'],
      ]),
    S(`${P}-aditivos`, 'Aditivos e estabilização',
      'Entender plastificantes, antioxidantes e cargas.',
      411, [`${P}-biopolimeros`], [
        ['Plastificante', 'aumenta a mobilidade e reduz a Tg', 'aumenta a rigidez e eleva a Tg'],
        ['Antioxidante', 'intercepta radicais formados por oxidação', 'inicia a oxidação para acelerar a degradação'],
        ['Carga reforçante', 'aumenta módulo e resistência com perda de alongamento', 'reduz sempre a resistência mecânica'],
        ['Retardante de chama', 'reduz a propagação do fogo', 'aumenta a inflamabilidade do material'],
      ]),
    S(`${P}-caracterizacao`, 'Caracterização de polímeros',
      'Escolher técnicas para massa molar, transições e composição.',
      421, [`${P}-aditivos`], [
        ['Cromatografia de exclusão por tamanho', 'separa por volume hidrodinâmico e determina a distribuição de massas molares', 'separa por massa em fase gasosa'],
        ['Calorimetria exploratória diferencial', 'mede fluxo de calor e revela Tg, Tm e cristalinidade', 'mede apenas a condutividade elétrica'],
        ['Análise termogravimétrica', 'mede a perda de massa com a temperatura', 'mede a massa molar absoluta por osmometria'],
        ['Espectroscopia no infravermelho', 'identifica grupos funcionais por vibrações', 'identifica a massa molar pelo tempo de retenção'],
      ]),
  ],
};
