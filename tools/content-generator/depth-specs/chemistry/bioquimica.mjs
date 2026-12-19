// Bioquímica (orderIndex 31).
const S = (id, name, description, order, prerequisites, concepts, extra = {}) => ({
  id, name, description, order, prerequisites, concepts, ...extra,
});

const P = 'qui-bioquimica';

export default {
  discipline: 'chemistry',
  subject: 'bioquimica',
  orderIndex: 31,
  title: 'Bioquímica — biomoléculas, enzimas e metabolismo',
  description: 'Trilha completa de bioquímica: aminoácidos, proteínas, enzimas, carboidratos, lipídios, ácidos nucleicos, vias metabólicas, regulação e sinalização.',
  context: 'Este tema conecta a química das biomoléculas às vias metabólicas e aos mecanismos de regulação e sinalização celular.',
  resources: [
    { title: 'Wikipédia — Bioquímica', url: 'https://pt.wikipedia.org/wiki/Bioqu%C3%ADmica', kind: 'article' },
  ],
  skills: [
    S(`${P}-aminoacidos`, 'Aminoácidos e peptídeos',
      'Classificar aminoácidos e reconhecer a ligação peptídica.',
      201, [], [
        ['Aminoácido', 'molécula com grupo amino e carboxila ligados ao mesmo carbono alfa, com cadeia lateral própria', 'molécula em que amino e carboxila ocupam carbonos sem relação'],
        ['Carbono alfa quiral', 'exceto na glicina, é quiral e define a configuração L dos aminoácidos proteicos', 'todos os aminoácidos são aquirais porque têm hidrogênio'],
        ['Ligação peptídica', 'amida entre a carboxila de um aminoácido e o amino de outro, com perda de água', 'éster formado entre carboxila e hidroxila da cadeia lateral'],
        ['Ponto isoelétrico', 'pH em que a carga líquida do aminoácido é zero', 'pH em que todos os grupos estão protonados'],
      ]),
    S(`${P}-proteinas`, 'Estrutura de proteínas',
      'Distinguir níveis de estrutura e motivos secundários.',
      211, [`${P}-aminoacidos`], [
        ['Estrutura primária', 'sequência de resíduos de aminoácidos', 'arranjo tridimensional final da cadeia'],
        ['Alfa-hélice', 'hélice estabilizada por ligações de hidrogênio entre N-H e C=O do esqueleto', 'folha plana estabilizada por pontes dissulfeto'],
        ['Folha beta', 'conformação estendida com ligações de hidrogênio entre cadeias adjacentes', 'hélice estabilizada por interações hidrofóbicas'],
        ['Estrutura terciária', 'arranjo tridimensional completo de uma cadeia polipeptídica', 'sequência linear de resíduos'],
      ]),
    S(`${P}-dobramento`, 'Dobramento e estabilidade de proteínas',
      'Explicar forças que estabilizam a estrutura nativa.',
      301, [`${P}-proteinas`], [
        ['Dobramento', 'busca conformacional guiada pela minimização da energia livre', 'processo que maximiza a entropia conformacional sem interações'],
        ['Interações hidrofóbicas', 'aglomeração de cadeias apolares no interior da proteína', 'ligações covalentes entre cadeias polares na superfície'],
        ['Ponte dissulfeto', 'ligação covalente entre cisteínas que estabiliza a estrutura', 'ligação de hidrogênio entre serinas'],
        ['Desnaturação', 'perda da estrutura nativa sem romper a cadeia peptídica', 'quebra das ligações peptídicas em aminoácidos livres'],
      ]),
    S(`${P}-enzimas`, 'Enzimas e cinética enzimática',
      'Descrever sítio ativo, saturação e turnover.',
      311, [`${P}-dobramento`], [
        ['Enzima', 'catalisador biológico que acelera a reação sem ser consumido', 'reagente consumido que desloca o equilíbrio da reação'],
        ['Sítio ativo', 'região que liga o substrato e estabiliza o estado de transição', 'parte da enzima que apenas mantém a estrutura rígida'],
        ['Velocidade inicial', 'medida antes de a concentração de substrato variar significativamente', 'velocidade medida no equilíbrio final da reação'],
        ['Turnover', 'moléculas de substrato convertidas por sítio ativo por unidade de tempo', 'tempo necessário para a enzima desnaturar'],
      ]),
    S(`${P}-inibicao`, 'Inibição enzimática',
      'Diferenciar inibição competitiva, não competitiva e acompetitiva.',
      321, [`${P}-enzimas`], [
        ['Inibição competitiva', 'substrato e inibidor disputam o sítio ativo, com Km aparente maior e Vmax mantido', 'reduz o Vmax e mantém o Km'],
        ['Inibição não competitiva', 'diminui o Vmax sem alterar o Km', 'aumenta o Vmax sem alterar o Km'],
        ['Inibição acompetitiva', 'o inibidor liga apenas ao complexo ES, reduzindo Vmax e Km', 'o inibidor liga apenas ao substrato livre'],
        ['Inibidor irreversível', 'modificação covalente da enzima que reduz a quantidade ativa', 'ligação reversível no sítio ativo que sai por diálise'],
      ]),
    S(`${P}-carboidratos`, 'Carboidratos',
      'Classificar açúcares e ligações glicosídicas.',
      331, [`${P}-inibicao`], [
        ['Monossacarídeo', 'unidade simples de polihidroxialdeído ou cetona, como a glicose', 'polímero de aminoácidos com ligação peptídica'],
        ['Ligação glicosídica', 'ligação entre hemiacetais com perda de água', 'ligação amida entre açúcar e base nitrogenada'],
        ['Aldose e cetose', 'classificação pelo grupo carbonila terminal ou interno', 'classificação pela presença de nitrogênio no anel'],
        ['Anômeros', 'formas alfa e beta geradas pelo carbono anomérico', 'isômeros que diferem apenas em um carbono distante do anel'],
      ]),
    S(`${P}-lipideos`, 'Lipídios e membranas',
      'Relacionar estrutura lipídica à organização da membrana.',
      341, [`${P}-carboidratos`], [
        ['Ácido graxo', 'cadeia carbônica com carboxila, saturada ou insaturada', 'cadeia com grupo amino em uma das extremidades'],
        ['Fosfolipídio', 'glicerol ou esfingosina com duas caudas apolares e cabeça polar com fosfato', 'molécula totalmente apolar que não forma membranas'],
        ['Bicamada lipídica', 'organização com caudas apolares no interior e cabeças polares nas superfícies', 'arranjo em que as cabeças polares ficam no interior'],
        ['Colesterol', 'modula a fluidez e a permeabilidade da membrana animal', 'proteína transmembrana que transporta íons'],
      ]),
    S(`${P}-nucleotideos`, 'Nucleotídeos e DNA',
      'Descrever a estrutura do DNA e o pareamento de bases.',
      351, [`${P}-lipideos`], [
        ['Nucleotídeo', 'base nitrogenada ligada a açúcar e a um ou mais fosfatos', 'polímero de aminoácidos com ligação peptídica'],
        ['Pareamento de bases', 'A-T com duas pontes de hidrogênio e G-C com três no DNA', 'A-G e C-T emparelham pela forma do anel'],
        ['Dupla hélice', 'duas fitas antiparalelas enroladas com pares de bases no interior', 'fita simples com bases sempre expostas ao solvente'],
        ['Ligação fosfodiéster', 'liga o fosfato ao carbono 3\' de um açúcar e ao 5\' do seguinte', 'ligação de hidrogênio entre bases complementares'],
      ]),
    S(`${P}-sintese-proteinas`, 'Transcrição e tradução',
      'Relacionar códon, anticódon e ribossomo.',
      361, [`${P}-nucleotideos`], [
        ['Códon', 'trinca de nucleotídeos do RNAm que especifica um aminoácido ou sinal de parada', 'aminoácido ligado ao RNAt sem relação com a trinca'],
        ['Anticódon', 'trinca do RNAt que pareia com o códon', 'sequência do RNAm que codifica a proteína inteira'],
        ['Transcrição', 'síntese de RNA a partir do molde de DNA pela RNA polimerase', 'síntese de proteína no ribossomo'],
        ['Tradução', 'leitura dos códons pelos ribossomos com RNAt e peptidiltransferase', 'transcrição do DNA em RNAm no núcleo'],
      ]),
    S(`${P}-glicolise`, 'Glicólise',
      'Acompanhar o balanço energético da degradação da glicose.',
      371, [`${P}-sintese-proteinas`], [
        ['Glicólise', 'conversão de glicose em piruvato com saldo de ATP e NADH', 'oxidação completa do piruvato a CO2 e água'],
        ['Fase de investimento', 'etapas que consomem ATP antes da clivagem da glicose', 'etapas que produzem ATP líquido no início'],
        ['Fosfofrutoquinase', 'enzima regulatória que catalisa a etapa comprometida da glicólise', 'enzima que converte piruvato em acetil-CoA'],
        ['Fermentação', 'regenera NAD+ a partir de NADH na ausência de O2', 'produz ATP pela cadeia respiratória sem oxigênio'],
      ], {
        apps: ({ randint }) => {
          const n = randint(1, 5);
          const produzidos = 4 * n;
          const consumidos = 2 * n;
          const saldo = produzidos - consumidos;
          return [{
            type: 'numeric',
            statement: `Na glicólise de ${n} molécula(s) de glicose, qual é o saldo líquido de ATP?`,
            value: saldo,
            explanation: `São produzidos ${produzidos} ATP (${n} × 4) e consumidos ${consumidos} ATP (${n} × 2), com saldo de ${saldo} ATP.`,
          }];
        },
      }),
    S(`${P}-krebs`, 'Ciclo de Krebs',
      'Seguir a oxidação da acetil-CoA no ciclo do ácido cítrico.',
      381, [`${P}-glicolise`], [
        ['Ciclo de Krebs', 'oxidação de acetil-CoA a CO2 com produção de NADH, FADH2 e GTP', 'conversão de glicose em piruvato sem descarboxilação'],
        ['Citrato sintase', 'enzima que condensa acetil-CoA e oxaloacetato em citrato', 'enzima que converte piruvato em lactato'],
        ['Descarboxilação oxidativa', 'piruvato desidrogenase converte piruvato em acetil-CoA com NADH e CO2', 'conversão de acetil-CoA em glicose no ciclo'],
        ['Anaplerose', 'reação que repõe intermediários do ciclo usados em biossíntese', 'etapa que apenas consome ATP sem repor intermediários'],
      ], {
        apps: ({ randint }) => {
          const n = randint(1, 4);
          const nadh = 3 * n;
          return [{
            type: 'numeric',
            statement: `Após ${n} volta(s) completa(s) do ciclo de Krebs, quantas moléculas de NADH foram produzidas?`,
            value: nadh,
            explanation: `Cada volta produz 3 NADH, logo ${n} × 3 = ${nadh} NADH.`,
          }];
        },
      }),
    S(`${P}-fosforilacao-oxidativa`, 'Fosforilação oxidativa',
      'Explicar cadeia respiratória, quimiosmose e ATP sintase.',
      391, [`${P}-krebs`], [
        ['Cadeia respiratória', 'transferência de elétrons do NADH e FADH2 ao O2 com bombeamento de prótons', 'síntese de ATP sem transferência de elétrons'],
        ['Quimiosmose', 'gradiente de prótons que impulsiona a ATP sintase', 'gradiente de sódio que impulsiona a bomba de ATP'],
        ['ATP sintase', 'enzima F0F1 que converte o gradiente de prótons em ATP', 'complexo que apenas hidrolisa ATP em todas as condições'],
        ['Desacoplador', 'permite o retorno de prótons sem sintetizar ATP, dissipando energia como calor', 'composto que aumenta o gradiente e a síntese de ATP'],
      ], {
        apps: ({ randint }) => {
          const n = randint(1, 5);
          const m = randint(1, 5);
          const atp = 2.5 * n + 1.5 * m;
          return [{
            type: 'numeric',
            statement: `Considerando 2,5 ATP por NADH e 1,5 ATP por FADH2, quantos ATP resultam de ${n} NADH e ${m} FADH2?`,
            value: atp,
            explanation: `Total = 2,5 × ${n} + 1,5 × ${m} = ${String(atp).replace('.', ',')} ATP.`,
          }];
        },
      }),
    S(`${P}-lipideos-metabolismo`, 'Metabolismo de lipídios',
      'Contrastar beta-oxidação, cetogênese e lipólise.',
      401, [`${P}-fosforilacao-oxidativa`], [
        ['Beta-oxidação', 'remove acetil-CoA da cadeia graxa gerando NADH e FADH2', 'síntese de ácido graxo a partir de acetil-CoA no mesmo sentido'],
        ['Cetogênese', 'formação de corpos cetônicos no fígado em jejum', 'síntese de glicose a partir de corpos cetônicos no fígado'],
        ['Carnitina', 'transporta ácidos graxos ativados para a matriz mitocondrial', 'enzima que hidrolisa triglicerídeos no citosol'],
        ['Lipólise', 'hidrólise de triglicerídeos liberando ácidos graxos e glicerol', 'esterificação de ácidos graxos em triglicerídeos'],
      ]),
    S(`${P}-regulacao`, 'Regulação metabólica',
      'Comparar alosteria, modificação covalente e controle hormonal.',
      411, [`${P}-lipideos-metabolismo`], [
        ['Retroalimentação negativa', 'o produto inibe uma etapa inicial da via', 'o produto ativa a etapa inicial aumentando o fluxo'],
        ['Controle alostérico', 'o regulador se liga a sítio distinto e altera a atividade', 'o regulador se liga ao sítio ativo como substrato'],
        ['Modificação covalente', 'fosforilação reversível que altera a atividade enzimática', 'mudança permanente da sequência de aminoácidos'],
        ['Insulina e glucagon', 'insulina sinaliza abundância e glucagon sinaliza jejum', 'insulina sinaliza jejum e glucagon sinaliza abundância'],
      ]),
    S(`${P}-sinalizacao`, 'Sinalização celular',
      'Seguir receptores, proteínas G e segundos mensageiros.',
      421, [`${P}-regulacao`], [
        ['Receptor de membrana', 'proteína que reconhece o ligante e inicia a transdução', 'enzima que degrada o ligante sem transmitir sinal'],
        ['Proteína G', 'interruptor que troca GDP por GTP quando é ativado', 'segundo mensageiro iônico que atravessa a membrana'],
        ['Segundo mensageiro', 'molécula como cAMP que amplifica o sinal intracelular', 'ligante externo que se liga ao receptor'],
        ['Cascata de quinases', 'fosforilações sequenciais que amplificam e especificam o sinal', 'conversão de ATP em AMP sem transferir fosfato'],
      ]),
    S(`${P}-clinica`, 'Bioquímica clínica',
      'Interpretar biomarcadores e seus limites.',
      431, [`${P}-sinalizacao`], [
        ['Biomarcador', 'molécula medida que indica estado fisiológico ou patológico', 'enzima sempre presente em qualquer tecido, sem significado diagnóstico'],
        ['Troponina', 'marcador de lesão do miocárdio', 'marcador exclusivo de função hepática'],
        ['Hemoglobina glicada', 'reflete a glicemia média das semanas anteriores', 'mede a glicose do momento da coleta'],
        ['Falso positivo', 'resultado alterado em quem não tem a condição', 'resultado normal em quem tem a condição'],
      ]),
  ],
};
