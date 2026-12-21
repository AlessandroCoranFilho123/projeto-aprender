// Ecologia (orderIndex 4).
const S = (id, name, description, order, prerequisites, concepts, extra = {}) => ({
  id, name, description, order, prerequisites, concepts, ...extra,
});

const P = 'bio-ecologia';

const spec = {
  discipline: 'biology',
  subject: 'ecologia',
  orderIndex: 4,
  title: 'Ecologia — ecossistemas, populações e ciclos biogeoquímicos',
  description: 'Trilha completa de ecologia: conceitos básicos, cadeias alimentares, relações ecológicas, ciclos biogeoquímicos, impactos ambientais e sucessão.',
  context: 'Este tema estuda as relações entre os seres vivos e o ambiente, do nível de organismo ao de biosfera.',
  resources: [
    { title: 'Wikipédia — Ecologia', url: 'https://pt.wikipedia.org/wiki/Ecologia', kind: 'article' },
    { title: 'Wikipédia — Ecossistema', url: 'https://pt.wikipedia.org/wiki/Ecossistema', kind: 'article' },
  ],
  skills: [
    S(`${P}-ecossistemas`, 'Ecossistema, habitat, nicho e bioma', 'Distinguir os conceitos fundamentais da ecologia.', 101, [], [
      ['Ecossistema', 'conjunto formado pela comunidade de seres vivos e pelo ambiente físico com que interagem', 'conjunto de indivíduos da mesma espécie que ocupam uma determinada área'],
      ['Habitat', 'local físico onde uma espécie vive e encontra os recursos de que precisa', 'função ecológica da espécie na comunidade, incluindo o que come e onde vive'],
      ['Nicho ecológico', 'conjunto de funções e relações da espécie na comunidade, como alimentação, reprodução e horários de atividade', 'endereço físico ocupado pela espécie em um ecossistema'],
      ['Bioma', 'grande região geográfica caracterizada por clima e vegetação predominantes, como a Amazônia e o Cerrado', 'pequeno espaço delimitado no laboratório para estudar uma única população'],
      ['Biosfera', 'conjunto de todos os ambientes e seres vivos do planeta, incluindo a litosfera, a hidrosfera e a atmosfera habitáveis', 'conjunto de todas as populações de uma única espécie em uma floresta'],
    ], {
      apps: [
        {
          type: 'mc',
          statement: 'Duas aves vivem no mesmo tipo de galho e se alimentam de insetos em horários diferentes: uma ao amanhecer e outra ao entardecer. O que isso demonstra?',
          correct: 'as duas espécies podem ocupar o mesmo habitat, mas têm nichos ecológicos distintos',
          wrong: [
            'as duas espécies ocupam exatamente o mesmo nicho ecológico, sem competição',
            'habitat e nicho ecológico são conceitos equivalentes',
            'as duas espécies pertencem ao mesmo bioma, mas não ao mesmo ecossistema',
          ],
          explanation: 'O habitat é onde a espécie vive; o nicho é o conjunto de atividades e relações da espécie. Ao explorar recursos em horários diferentes, as aves reduzem a competição e ocupam nichos distintos, apesar de compartilharem o mesmo habitat.',
        },
        {
          type: 'tf',
          statement: 'O bioma é definido pela interação entre clima, solo, relevo e vegetação típica de uma grande região.',
          answer: true,
          explanation: 'Biomas como a caatinga, o cerrado e a mata atlântica têm clima e vegetação característicos, reconhecíveis em escala regional; o ecossistema é um recorte local dessa interação entre comunidade e ambiente físico.',
        },
      ],
    }),
    S(`${P}-cadeias`, 'Cadeias e teias alimentares', 'Analisar o fluxo de energia e matéria em cadeias e teias alimentares.', 111, [`${P}-ecossistemas`], [
      ['Cadeia alimentar', 'sequência de organismos em que cada um serve de alimento ao seguinte, indicando o fluxo de energia', 'rede de relações entre todas as espécies de um ecossistema, mostrando o fluxo de energia em todas as direções'],
      ['Teia alimentar', 'conjunto de cadeias alimentares interligadas em um ecossistema', 'cadeia alimentar linear em que cada nível trófico tem apenas um representante'],
      ['Produtor', 'organismo autotrófico que produz matéria orgânica a partir de substâncias inorgânicas e energia luminosa ou química', 'organismo heterotrófico que obtém energia consumindo outros seres vivos'],
      ['Consumidor', 'organismo heterotrófico que obtém energia e matéria por ingestão de outros organismos', 'organismo que produz seu próprio alimento pela fotossíntese ou quimiossíntese'],
      ['Decompositor', 'organismo que degrada restos e excreções, devolvendo nutrientes ao ambiente', 'organismo que ocupa o primeiro nível trófico e transforma energia luminosa em matéria orgânica'],
      ['Nível trófico', 'posição do organismo na cadeia alimentar, que depende do número de transferências de energia até ele', 'número de espécies existentes em uma região de um bioma'],
      ['Fluxo de energia', 'transferência unidirecional de energia entre os níveis tróficos, com perdas em cada etapa', 'ciclo fechado de energia que se conserva integralmente entre os níveis tróficos'],
    ], {
      apps: [
        {
          type: 'numeric',
          statement: 'Em uma cadeia em que 10% da energia passa de um nível trófico para o seguinte, se os produtores fixam 100.000 kcal, quantos kcal chegam ao consumidor secundário?',
          value: 1000,
          explanation: 'Produtor para consumidor primário: 10.000 kcal (10%); consumidor primário para consumidor secundário: 10% de 10.000 = 1.000 kcal. A cada transferência se perde energia com respiração e calor.',
        },
        {
          type: 'mc',
          statement: 'Por que as populações de predadores de topo são sempre menores que as de produtores em uma cadeia alimentar?',
          correct: 'porque a energia diminui a cada transferência entre níveis tróficos, limitando a biomassa disponível nos níveis superiores',
          wrong: [
            'porque os predadores de topo têm taxa metabólica menor que a dos herbívoros',
            'porque os produtores transferem toda a energia para apenas um consumidor',
            'porque a energia circula em ciclo fechado e sobra menos para o topo',
          ],
          explanation: 'Entre níveis tróficos, cerca de 90% da energia se perde, principalmente como calor liberado na respiração. Por isso a energia disponível encolhe a cada nível e suporta menos biomassa e menos indivíduos no topo.',
        },
      ],
    }),
    S(`${P}-populacoes`, 'Populações e relações ecológicas', 'Diferenciar relações ecológicas e analisar crescimento populacional.', 201, [`${P}-cadeias`], [
      ['Crescimento populacional', 'aumento do número de indivíduos de uma população ao longo do tempo, descrito por curvas exponencial ou logística', 'estabilidade do número de indivíduos de uma população, que nunca varia com o tempo'],
      ['Capacidade de suporte', 'tamanho máximo de população que um ambiente pode sustentar de forma duradoura', 'riqueza mínima de espécies necessária para manter uma teia alimentar'],
      ['Competição interespecífica', 'disputa por recursos entre indivíduos de espécies diferentes', 'relação em que uma espécie se beneficia e a outra é prejudicada sem que haja disputa por recursos'],
      ['Predatismo', 'relação em que uma espécie captura e mata a outra para se alimentar', 'relação em que as duas espécies se beneficiam mutuamente'],
      ['Mutualismo', 'associação em que ambas as espécies se beneficiam', 'relação em que uma espécie se beneficia e a outra não é afetada'],
      ['Comensalismo', 'relação em que uma espécie se beneficia e a outra não é afetada', 'relação em que uma espécie se beneficia às custas de outra, prejudicando-a'],
      ['Parasitismo', 'relação em que uma espécie se beneficia retirando recursos de outra, que é prejudicada', 'relação em que ambos os organismos se beneficiam igualmente'],
      ['Relações ecológicas', 'interações entre organismos de uma comunidade, que podem ser harmônicas ou desarmônicas e interespecíficas ou intraespecíficas', 'apenas as interações entre organismos da mesma espécie em um ecossistema'],
    ], {
      apps: [
        {
          type: 'mc',
          statement: 'Líquens são associações entre fungos e algas em que ambos obtêm benefícios, como proteção e nutrientes. Que tipo de relação é essa?',
          correct: 'mutualismo, relação harmônica interespecífica em que ambas as espécies se beneficiam',
          wrong: [
            'parasitismo, em que uma espécie prejudica a outra',
            'comensalismo, em que apenas uma espécie se beneficia',
            'competição interespecífica, em que as duas disputam recursos',
          ],
          explanation: 'No líquen, o fungo fornece abrigo e sais minerais, enquanto a alga realiza fotossíntese e fornece alimento. Como ambos se beneficiam e pertencem a espécies diferentes, é um mutualismo interespecífico.',
        },
        {
          type: 'tf',
          statement: 'A curva de crescimento logístico em forma de S estabiliza quando a população se aproxima da capacidade de suporte do ambiente.',
          answer: true,
          explanation: 'No crescimento logístico, a taxa de crescimento diminui conforme a população se aproxima da capacidade de suporte, por fatores limitantes como alimento, espaço e predadores; a curva tende a um patamar estável.',
        },
      ],
    }),
    S(`${P}-ciclos`, 'Ciclos biogeoquímicos', 'Explicar os ciclos da água, do carbono, do nitrogênio e do fósforo.', 211, [`${P}-populacoes`], [
      ['Ciclo do carbono', 'circulação do carbono entre atmosfera, seres vivos, solo e oceanos, mediada pela fotossíntese, respiração e decomposição', 'movimento da água entre a superfície terrestre e a atmosfera por evaporação e precipitação'],
      ['Ciclo do nitrogênio', 'circulação do nitrogênio entre atmosfera, solo e seres vivos, com fixação por bactérias, nitrificação e desnitrificação', 'ciclo em que o fósforo passa da rocha para os seres vivos sem etapa gasosa'],
      ['Ciclo da água', 'circulação contínua da água entre superfícies, atmosfera e organismos por evaporação, transpiração, condensação e precipitação', 'circulação do carbono entre atmosfera e organismos pela fotossíntese e respiração'],
      ['Ciclo do fósforo', 'ciclo sedimentar em que o fósforo sai das rochas e chega aos seres vivos, sem fase gasosa atmosférica', 'ciclo em que o nitrogênio atmosférico é convertido em amônia por bactérias'],
      ['Fixação biológica de nitrogênio', 'transformação do N2 atmosférico em amônia por bactérias, como as do gênero Rhizobium em nódulos de leguminosas', 'conversão de nitrato em gás nitrogênio por bactérias desnitrificantes'],
    ], {
      apps: [
        {
          type: 'mc',
          statement: 'Qual processo devolve gás carbônico à atmosfera no ciclo do carbono?',
          correct: 'respiração dos seres vivos e decomposição de matéria orgânica',
          wrong: [
            'fotossíntese realizada pelas plantas e algas',
            'fixação biológica do nitrogênio pelas bactérias',
            'nitrificação realizada por bactérias do solo',
          ],
          explanation: 'Fotossíntese retira CO2 da atmosfera e o incorpora à matéria orgânica. Respiração, decomposição e combustão liberam CO2 de volta para a atmosfera, fechando o ciclo.',
        },
        {
          type: 'tf',
          statement: 'O fósforo não tem etapa gasosa no seu ciclo biogeoquímico, circulando principalmente por rochas, solo e água.',
          answer: true,
          explanation: 'O ciclo do fósforo é sedimentar: o elemento é liberado das rochas por intemperismo, passa aos solos e águas e retorna aos sedimentos; não existe reservatório gasoso atmosférico relevante como no ciclo do carbono ou do nitrogênio.',
        },
      ],
    }),
    S(`${P}-desequilibrios`, 'Desequilíbrios ambientais', 'Relacionar eutrofização, biomagnificação, aquecimento global, desmatamento e pegada ecológica.', 301, [`${P}-ciclos`], [
      ['Eutrofização', 'enriquecimento excessivo da água com nutrientes que provoca proliferação de algas e queda do oxigênio dissolvido', 'acúmulo crescente de substâncias tóxicas ao longo dos níveis tróficos de uma cadeia alimentar'],
      ['Biomagnificação', 'aumento da concentração de poluentes persistentes ao longo dos níveis tróficos de uma teia alimentar', 'excesso de nutrientes na água que provoca proliferação de algas e morte de peixes por falta de oxigênio'],
      ['Aquecimento global', 'aumento da temperatura média do planeta associado à intensificação do efeito estufa por gases liberados pela atividade humana', 'resfriamento global causado pela diminuição do efeito estufa na atmosfera'],
      ['Desmatamento', 'remoção da cobertura vegetal nativa que causa perda de biodiversidade, erosão e alterações no ciclo da água e do carbono', 'replantio de vegetação nativa em áreas degradadas para recuperar a cobertura vegetal'],
      ['Pegada ecológica', 'medida da área de terra e água necessária para produzir os recursos consumidos e absorver os resíduos gerados por uma população', 'quantidade total de espécies ameaçadas em um bioma'],
    ], {
      apps: [
        {
          type: 'mc',
          statement: 'Em uma lagoa que recebe esgoto rico em nutrientes, ocorre proliferação de algas, morte de peixes e queda do oxigênio dissolvido. Que processo melhor descreve o problema?',
          correct: 'eutrofização, causada pelo excesso de nutrientes na água',
          wrong: [
            'biomagnificação, pela diluição de poluentes nos níveis tróficos',
            'sucessão primária, pela colonização de novas espécies',
            'ciclo do fósforo, que remove o oxigênio da água',
          ],
          explanation: 'O excesso de nitrogênio e fósforo estimula a multiplicação de algas. Ao morrerem, elas são decompostas por bactérias que consomem o oxigênio dissolvido, causando a morte de peixes e outros organismos: é a eutrofização.',
        },
        {
          type: 'tf',
          statement: 'Poluentes persistentes como o mercúrio podem atingir maiores concentrações em predadores de topo por biomagnificação.',
          answer: true,
          explanation: 'Substâncias não degradáveis acumulam-se nos tecidos e são transferidas aos consumidores; como cada predador come muitos indivíduos do nível inferior, a concentração aumenta ao longo da cadeia: biomagnificação.',
        },
      ],
    }),
    S(`${P}-sucessao`, 'Sucessão ecológica', 'Diferenciar sucessão primária e secundária e reconhecer a comunidade clímax.', 311, [`${P}-desequilibrios`], [
      ['Sucessão ecológica', 'mudança gradual e ordenada da comunidade ao longo do tempo, até uma comunidade estável', 'mudança brusca da comunidade provocada apenas por uma única catástrofe ambiental'],
      ['Comunidade clímax', 'comunidade estável em equilíbrio com o clima e o solo da região, que sucede as fases anteriores', 'primeira comunidade a se instalar em uma área que nunca teve vida'],
      ['Sucessão primária', 'sucessão que começa em uma área sem solo formado e sem organismos vivos anteriores, como rochas nuas ou lava', 'sucessão que começa em uma área onde havia vegetação, removida por fogo ou desmatamento'],
      ['Sucessão secundária', 'sucessão que ocorre em uma área onde já existia solo e comunidade, que foram removidos por perturbação', 'sucessão que começa em rochas nuas, sem solo nem vida anterior'],
    ], {
      apps: [
        {
          type: 'mc',
          statement: 'Qual é a diferença entre sucessão primária e sucessão secundária?',
          correct: 'a primária começa em ambiente sem solo e sem vida anterior; a secundária ocorre onde já havia solo e comunidade, removidos por distúrbio',
          wrong: [
            'a primária ocorre apenas na água; a secundária, apenas em desertos',
            'a primária é sempre mais rápida que a secundária',
            'a secundária não apresenta estágios intermediários de comunidade',
          ],
          explanation: 'Na sucessão primária, organismos pioneiros transformam rocha em solo ao longo de muito tempo. Na secundária, o solo já existe e há banco de sementes, o que acelera a recuperação da comunidade.',
        },
        {
          type: 'tf',
          statement: 'Líquens e musgos podem ser organismos pioneiros em uma sucessão primária sobre rocha nua.',
          answer: true,
          explanation: 'Líquens e musgos toleram condições extremas e colonizam rochas nuas; contribuem para a formação inicial de solo, permitindo o estabelecimento de vegetação maior em etapas seguintes.',
        },
      ],
    }),
  ],
};

export default spec;
