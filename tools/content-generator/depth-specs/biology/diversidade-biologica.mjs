// Diversidade biológica (orderIndex 6).
const S = (id, name, description, order, prerequisites, concepts, extra = {}) => ({
  id, name, description, order, prerequisites, concepts, ...extra,
});

const P = 'bio-diversidade';

const spec = {
  discipline: 'biology',
  subject: 'diversidade-biologica',
  orderIndex: 6,
  title: 'Diversidade biológica — vírus, microrganismos, plantas e animais',
  description: 'Trilha de diversidade biológica: vírus, classificação, bactérias, fungos, protozoários, plantas e grandes grupos animais.',
  context: 'Este tema organiza a diversidade da vida, relacionando classificação, evolução e características dos grandes grupos.',
  resources: [
    { title: 'Wikipédia — Biodiversidade', url: 'https://pt.wikipedia.org/wiki/Biodiversidade', kind: 'article' },
    { title: 'Wikipédia — Taxonomia (biologia)', url: 'https://pt.wikipedia.org/wiki/Taxonomia_(biologia)', kind: 'article' },
  ],
  skills: [
    S(`${P}-virus`, 'Vírus e ciclos reprodutivos', 'Caracterizar vírus e diferenciar ciclo lítico e lisogênico.', 101, [], [
      ['Vírus', 'partícula acelular formada por material genético envolto em capsídeo proteico, parasita obrigatório de células', 'célula procariótica com DNA circular e ribossomos capazes de se reproduzir sozinha'],
      ['Ciclo lítico', 'ciclo viral em que o vírus se replica rapidamente e destrói a célula hospedeira, liberando novas partículas', 'ciclo viral em que o genoma viral se integra ao da célula hospedeira sem destruí-la imediatamente'],
      ['Ciclo lisogênico', 'ciclo em que o DNA viral se integra ao genoma da célula hospedeira e é replicado junto com ele, sem lise imediata', 'ciclo em que o vírus destrói a célula hospedeira logo após a entrada do material genético'],
      ['Bacteriófago', 'vírus que infecta exclusivamente bactérias', 'bactéria que infecta vírus e os digere com enzimas'],
    ], {
      apps: [
        {
          type: 'mc',
          statement: 'Após a penetração do material genético viral, a bactéria passa a produzir cópias do vírus e acaba destruída, liberando novas partículas virais. Que ciclo ocorreu?',
          correct: 'ciclo lítico, com replicação viral e lise da célula hospedeira',
          wrong: [
            'ciclo lisogênico, com integração do genoma viral e divisão celular normal',
            'transformação bacteriana, com incorporação de DNA viral sem replicação',
            'fissão binária, em que a bactéria duplica seu próprio DNA normalmente',
          ],
          explanation: 'No ciclo lítico, o vírus usa a maquinaria da célula para sintetizar seu material genético e proteínas do capsídeo; os novos vírions são liberados pela lise da bactéria.',
        },
        {
          type: 'tf',
          statement: 'Os vírus não possuem metabolismo próprio e precisam de uma célula hospedeira para se reproduzir.',
          answer: true,
          explanation: 'Sem ribossomos, membrana e vias metabólicas, os vírus não sintetizam ATP nem proteínas por conta própria; dependem da célula hospedeira para replicar seu genoma e montar novas partículas.',
        },
      ],
    }),
    S(`${P}-classificacao`, 'Taxonomia e sistemática', 'Aplicar nomenclatura binomial e conceitos de espécie e filogenia.', 111, [`${P}-virus`], [
      ['Taxonomia', 'ciência que identifica, descreve e classifica os seres vivos em categorias hierárquicas', 'ciência que estuda as relações entre os seres vivos e o ambiente em que vivem'],
      ['Nomenclatura binomial', 'regra de nomear cada espécie com dois nomes latinos, o gênero com inicial maiúscula e o epíteto específico em minúscula', 'sistema de classificação em que cada espécie é designada por um código numérico de oito dígitos'],
      ['Espécie biológica', 'conjunto de populações naturais capazes de se cruzar e gerar descendentes férteis e isoladas reprodutivamente de outros grupos', 'conjunto de organismos com aparência semelhante que vivem em um mesmo zoológico'],
      ['Filogenia', 'história evolutiva de uma linhagem ou grupo, geralmente representada em árvores filogenéticas', 'regra de nomenclatura que define o gênero como unidade básica de classificação'],
      ['Domínio', 'categoria taxonômica mais ampla, que reúne Archaea, Bacteria e Eukarya', 'categoria taxonômica que reúne apenas as espécies de um mesmo gênero'],
    ], {
      apps: [
        {
          type: 'mc',
          statement: 'Qual das alternativas está correta segundo as regras de nomenclatura binomial?',
          correct: 'Canis lupus, com gênero em maiúscula e epíteto específico em minúscula, em itálico',
          wrong: [
            'canis Lupus, com ambos os nomes em maiúscula',
            'Canis Lupus, com ambos em maiúscula e sublinhado',
            'C. lupus, escrito sem itálico e com hífen',
          ],
          explanation: 'O nome científico é formado por gênero (inicial maiúscula) e epíteto específico (em minúscula), em latim e destacado em itálico (ou sublinhado). A abreviação "C. lupus" só é admitida após a primeira citação por extenso no texto.',
        },
        {
          type: 'tf',
          statement: 'Na classificação de Lineu, as categorias taxonômicas vão de reino a espécie, sendo a espécie a categoria mais abrangente.',
          answer: false,
          explanation: 'Reino é a categoria mais abrangente e espécie, a mais restrita. Em ordem crescente de abrangência: espécie, gênero, família, ordem, classe, filo e reino (domínio acima de reino nos sistemas atuais).',
        },
      ],
    }),
    S(`${P}-microorganismos`, 'Bactérias, protozoários e fungos', 'Caracterizar microrganismos e doenças associadas.', 201, [`${P}-classificacao`], [
      ['Bactéria', 'organismo procariótico unicelular com parede celular de peptidoglicano e DNA circular no nucleoide', 'organismo eucariótico fotossintetizante com clorofila e parede de celulose'],
      ['Protozoário', 'eucarionte unicelular heterotrófico, como amebas e paramécios, geralmente móvel', 'eucarionte multicelular com parede de quitina e nutrição por absorção'],
      ['Fungo', 'eucarionte heterotrófico com parede celular de quitina, que absorve nutrientes após digestão extracorpórea', 'organismo autotrófico com cloroplastos e parede de celulose'],
      ['Antibiótico', 'substância que age contra bactérias, atuando na parede celular, na síntese de proteínas ou no DNA bacteriano', 'substância que atua contra vírus, impedindo que use a célula hospedeira'],
      ['Micose', 'doença causada por fungos, como a candidíase e a micose de unha', 'doença causada por bactérias, tratada com antibióticos específicos'],
      ['Protozoose', 'doença causada por protozoários, como a malária e a doença de Chagas', 'doença causada por vírus, como a gripe e o sarampo'],
    ], {
      apps: [
        {
          type: 'mc',
          statement: 'Por que os antibióticos não são eficazes no combate a viroses?',
          correct: 'porque os vírus não possuem estruturas celulares e vias metabólicas próprias que sejam alvo típico dos antibióticos',
          wrong: [
            'porque os vírus têm ribossomos mais resistentes que os das bactérias',
            'porque os antibióticos só funcionam contra fungos e protozoários',
            'porque os vírus são sempre eliminados pelo sistema imunológico sem sintomas',
          ],
          explanation: 'Antibióticos atuam em alvos bacterianos, como a parede de peptidoglicano, os ribossomos 70S ou enzimas da replicação do DNA. Vírus não têm célula nem essas vias: usam a maquinaria da célula hospedeira, por isso são tratados com antivirais.',
        },
        {
          type: 'tf',
          statement: 'Os fungos formam um grupo de eucariontes heterotróficos que inclui leveduras, bolores e cogumelos.',
          answer: true,
          explanation: 'Fungos possuem parede de quitina, nutrição por absorção e podem ser unicelulares (leveduras) ou multicelulares (bolores, cogumelos). Não realizam fotossíntese e atuam como decompositores em ecossistemas.',
        },
      ],
    }),
    S(`${P}-plantas`, 'Botânica: dos grupos avasculares às angiospermas', 'Diferenciar briófitas, pteridófitas, gimnospermas e angiospermas.', 211, [`${P}-microorganismos`], [
      ['Briófita', 'planta avascular de pequeno porte, como musgos, que depende de água para a fecundação', 'planta vascular com flores e sementes protegidas por frutos'],
      ['Pteridófita', 'planta vascular sem sementes, como samambaias, que depende de água para a fecundação', 'planta avascular sem vasos condutores, como musgos e hepáticas'],
      ['Gimnosperma', 'planta vascular com sementes nuas, sem fruto, geralmente em pinhas, como pinheiros e araucárias', 'planta vascular com flores, frutos e sementes envolvidas pelo fruto'],
      ['Angiosperma', 'planta vascular com flores, frutos e sementes protegidas, grupo mais numeroso de plantas', 'planta vascular sem sementes que se reproduz por esporos, como samambaias'],
      ['Botânica', 'ramo da biologia que estuda as plantas, algas e organismos fotossintetizantes', 'ramo da biologia que estuda os animais invertebrados e vertebrados'],
      ['Fotoperiodismo', 'resposta das plantas à duração do dia e da noite, que controla a floração em muitas angiospermas', 'movimento das plantas em direção à luz causado pela ação da auxina'],
      ['Polinização', 'transporte de grãos de pólen das anteras ao estigma, por animais, vento ou água', 'germinação do tubo polínico após a fecundação do óvulo'],
    ], {
      apps: [
        {
          type: 'mc',
          statement: 'Qual é a principal novidade evolutiva das gimnospermas em relação às pteridófitas?',
          correct: 'o surgimento da semente e a independência da água para a fecundação',
          wrong: [
            'o surgimento de vasos condutores e a redução do esporófito',
            'o surgimento de flores e frutos que protegem as sementes',
            'o surgimento de cladódios e a redução do gametófito, sem semente',
          ],
          explanation: 'As gimnospermas produzem sementes e grãos de pólen: o tubo polínico leva o gameta masculino ao óvulo, liberando a fecundação da água. As flores e frutos surgem depois, nas angiospermas.',
        },
        {
          type: 'tf',
          statement: 'As briófitas não possuem vasos condutores de seiva e dependem da água para a fecundação, por isso são plantas de pequeno porte e restritas a ambientes úmidos.',
          answer: true,
          explanation: 'Sem xilema e floema, os musgos não transportam água e sais a grandes distâncias, o que limita o tamanho. Além disso, os gametas masculinos flagelados precisam de água para nadar até a oosfera.',
        },
      ],
    }),
    S(`${P}-animais`, 'Invertebrados', 'Identificar os grandes grupos de invertebrados e suas características.', 301, [`${P}-plantas`], [
      ['Porífero', 'animal aquático séssil, sem tecidos verdadeiros, com poros e canais que filtram a água, como as esponjas', 'animal com cnidócitos para capturar presas e cavidade digestória com boca única'],
      ['Cnidário', 'animal aquático com cnidócitos e cavidade digestória única, como águas-vivas, anêmonas e corais', 'animal filtrador sem tecidos verdadeiros e sem sistema digestório, como esponjas'],
      ['Platelminto', 'verme achatado de corpo dorsoventralmente achatado, sem celoma e com sistema digestório incompleto, como planárias e tênias', 'verme cilíndrico de corpo alongado e não segmentado, com sistema digestório completo'],
      ['Nematelminto', 'verme cilíndrico e alongado, não segmentado, com sistema digestório completo, como lombrigas e ascárides', 'verme achatado e segmentado com celoma verdadeiro, como minhocas'],
      ['Molusco', 'animal de corpo mole com manto, pé muscular e, em geral, concha calcária, como caracóis, ostras e polvos', 'animal de corpo segmentado com exoesqueleto de quitina e apêndices articulados'],
      ['Anelídeo', 'verme de corpo cilíndrico segmentado com celoma verdadeiro, como minhocas e sanguessugas', 'verme achatado sem segmentação com sistema digestório incompleto'],
      ['Artrópode', 'animal com exoesqueleto de quitina, corpo segmentado e apêndices articulados, como insetos, crustáceos e aracnídeos', 'animal de corpo mole com concha calcária e manto, como caracóis e polvos'],
      ['Equinodermo', 'animal marinho de simetria radial com endoesqueleto de espículas e sistema aquífero, como ouriços e estrelas-do-mar', 'animal terrestre de corpo segmentado com exoesqueleto de quitina e antenas'],
      ['Muda (ecdise)', 'troca do exoesqueleto de quitina que permite o crescimento dos artrópodes', 'transformação completa do corpo durante a metamorfose dos anfíbios'],
    ], {
      apps: [
        {
          type: 'mc',
          statement: 'Qual característica distingue os artrópodes dos demais invertebrados?',
          correct: 'exoesqueleto de quitina e apêndices articulados, que precisam ser trocados para permitir o crescimento',
          wrong: [
            'corpo mole protegido por concha calcária e manto',
            'corpo segmentado com celoma verdadeiro e ausência de exoesqueleto',
            'endoesqueleto de espículas calcárias e sistema aquífero',
          ],
          explanation: 'Artrópodes (insetos, crustáceos, aracnídeos e miriápodes) têm exoesqueleto de quitina e apêndices articulados. Como o exoesqueleto não cresce, passam por mudas (ecdises) para aumentar de tamanho.',
        },
        {
          type: 'tf',
          statement: 'Os cnidários têm cavidade digestória incompleta, com boca única que serve para ingestão e eliminação de resíduos.',
          answer: true,
          explanation: 'Nos cnidários (águas-vivas, anêmonas, corais), o alimento entra pela boca na cavidade gastrovascular e os resíduos saem pela mesma abertura, pois não há ânus.',
        },
      ],
    }),
    S(`${P}-vertebrados`, 'Vertebrados', 'Comparar peixes, anfíbios, répteis, aves e mamíferos.', 311, [`${P}-animais`], [
      ['Vertebrado', 'animal com coluna vertebral e crânio que protegem a medula espinal e o encéfalo', 'animal sem coluna vertebral, com exoesqueleto de quitina'],
      ['Peixe', 'vertebrado aquático com brânquias e escamas, ectotérmico, com respiração branquial', 'vertebrado terrestre com pulmões e pele seca queratinizada, que põe ovos com casca'],
      ['Anfíbio', 'vertebrado ectotérmico de pele úmida e permeável, com respiração pulmonar e cutânea, que depende da água para a reprodução', 'vertebrado endotérmico com penas e ossos pneumáticos'],
      ['Réptil', 'vertebrado ectotérmico de pele seca queratinizada, com pulmões e ovo amniótico com casca', 'vertebrado aquático com brânquias ao longo de toda a vida e ectotérmico'],
      ['Ave', 'vertebrado endotérmico com penas, bico, ossos pneumáticos e coração com quatro cavidades', 'vertebrado ectotérmico com glândulas mamárias e pele recoberta por pelos'],
      ['Mamífero', 'vertebrado endotérmico com glândulas mamárias, pelos e, em geral, desenvolvimento embrionário no útero', 'vertebrado ectotérmico com penas e bico córneo, sem dentes'],
      ['Endotermia', 'capacidade de manter a temperatura corporal relativamente constante usando o calor produzido pelo próprio metabolismo', 'dependência da temperatura do ambiente para regular a temperatura corporal'],
      ['Ectotermia', 'regulação da temperatura corporal principalmente por fontes externas de calor, como o sol ou a água', 'produção de calor próprio suficiente para manter a temperatura corporal constante'],
      ['Ovo amniótico', 'ovo com casca e membranas extraembrionárias que protegem o embrião da dessecação, típico de répteis, aves e mamíferos', 'ovo sem casca nem membranas que depende da água para o desenvolvimento do embrião'],
    ], {
      apps: [
        {
          type: 'mc',
          statement: 'Qual característica é exclusiva dos mamíferos entre os vertebrados?',
          correct: 'glândulas mamárias que produzem leite para alimentar os filhotes',
          wrong: [
            'coração com quatro cavidades e circulação dupla',
            'endotermia e pele impermeável à água',
            'desenvolvimento direto e ovo amniótico',
          ],
          explanation: 'Glândulas mamárias são exclusivas dos mamíferos. Coração com quatro cavidades, endotermia e ovo amniótico também ocorrem em aves, e portanto não são exclusivos.',
        },
        {
          type: 'tf',
          statement: 'O ovo amniótico, com casca e membranas internas, foi uma adaptação importante para a reprodução de répteis, aves e mamíferos em ambiente terrestre.',
          answer: true,
          explanation: 'O ovo amniótico surgiu nos ancestrais dos amniotas e permite o desenvolvimento embrionário fora da água, pois a casca e as membranas (âmnio, alantoide, cório e saco vitelínico) evitam a dessecação e facilitam as trocas.',
        },
      ],
    }),
  ],
};

export default spec;
