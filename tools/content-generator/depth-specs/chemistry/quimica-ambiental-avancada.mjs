// Química ambiental avançada (orderIndex 33).
const S = (id, name, description, order, prerequisites, concepts, extra = {}) => ({
  id, name, description, order, prerequisites, concepts, ...extra,
});

const P = 'qui-quimica-ambiental-avancada';

export default {
  discipline: 'chemistry',
  subject: 'quimica-ambiental-avancada',
  orderIndex: 33,
  title: 'Química ambiental avançada',
  description: 'Trilha completa de química ambiental: atmosfera, águas, fotoquímica, ozônio, material particulado, solos, POPs, metais, destino de poluentes, tratamento, remediação e química verde.',
  context: 'Este tema aplica princípios físico-químicos ao destino, ao transporte e ao tratamento de contaminantes nos compartimentos ambientais.',
  resources: [
    { title: 'Wikipédia — Química ambiental', url: 'https://pt.wikipedia.org/wiki/Qu%C3%ADmica_ambiental', kind: 'article' },
  ],
  skills: [
    S(`${P}-atmosfera`, 'Química da atmosfera',
      'Descrever estrutura, tempo de residência e oxidantes atmosféricos.',
      201, [], [
        ['Estrutura da atmosfera', 'troposfera, estratosfera, mesosfera e termosfera separadas por inversões de temperatura', 'camada única homogênea sem gradiente térmico'],
        ['Tempo de residência', 'massa do reservatório dividida pelo fluxo de entrada ou saída', 'tempo que o poluente leva para ser medido'],
        ['Radicais OH', 'oxidante diurno chave que inicia a degradação de muitos compostos', 'espécie inerte que não reage com poluentes'],
        ['Pressão parcial', 'contribuição de cada gás à pressão total, proporcional à fração molar', 'pressão total independente da composição'],
      ], {
        apps: ({ pick, randint }) => {
          const fluxo = pick([10, 20, 50, 100]);
          const anos = randint(1, 10);
          const massa = fluxo * anos;
          return [{
            type: 'numeric',
            statement: `Um composto tem ${massa} toneladas no reservatório atmosférico e fluxo de remoção de ${fluxo} t/ano. Qual é o tempo de residência, em anos?`,
            value: anos,
            explanation: `Tempo de residência = massa/fluxo = ${massa}/${fluxo} = ${anos} anos.`,
          }];
        },
      }),
    S(`${P}-aguas`, 'Química das águas',
      'Interpretar alcalinidade, oxigênio dissolvido e especiação.',
      211, [`${P}-atmosfera`], [
        ['pH e alcalinidade', 'capacidade de neutralizar ácido, dominada por carbonato e bicarbonato', 'medida direta do pH da água'],
        ['Oxigênio dissolvido', 'indicador de saúde do corpo hídrico, consumido pela matéria orgânica', 'gás que não interfere na vida aquática'],
        ['Demanda bioquímica de oxigênio', 'oxigênio consumido por micro-organismos na degradação de matéria orgânica', 'total de sólidos suspensos na água'],
        ['Especiação', 'distribuição das formas químicas em função de pH, Eh e ligantes', 'concentração total do elemento independente das condições'],
      ], {
        apps: ({ randint }) => {
          const odi = randint(6, 9);
          const odf = randint(1, 5);
          const dbo = odi - odf;
          return [{
            type: 'numeric',
            statement: `Uma amostra tinha ${odi} mg/L de oxigênio dissolvido no início e ${odf} mg/L após cinco dias. Qual é a DBO5, em mg/L?`,
            value: dbo,
            explanation: `DBO = OD inicial - OD final = ${odi} - ${odf} = ${dbo} mg/L.`,
          }];
        },
      }),
    S(`${P}-fotoquimica`, 'Fotofísica e fotoquímica',
      'Diferenciar absorção, decaimento e transferência de energia.',
      301, [`${P}-aguas`], [
        ['Absorção fotônica', 'promoção a estado excitado quando a energia do fóton corresponde a ΔE', 'emissão de fóton para atingir estado excitado'],
        ['Decaimento radiativo e não radiativo', 'competição entre fluorescência, fosforescência e relaxação térmica', 'todo estado excitado retorna apenas por emissão de luz'],
        ['Rendimento quântico', 'fração de eventos fotofísicos por fóton absorvido', 'número absoluto de fótons absorvidos'],
        ['Transferência de energia', 'doador excitado transfere energia ao acceptor, como na geração de oxigênio singleto', 'transferência de elétrons que sempre gera calor sem espécies reativas'],
      ]),
    S(`${P}-ozonio`, 'Ozônio estratosférico',
      'Avaliar o equilíbrio de Chapman e a destruição catalítica.',
      311, [`${P}-fotoquimica`], [
        ['Ciclo de Chapman', 'formação e destruição de O3 por radiação UV sobre O2', 'ozônio formado diretamente pela mistura de O2 e N2'],
        ['Filtro UV', 'o ozônio absorve UV-B e UV-C na estratosfera', 'o ozônio absorve apenas infravermelho'],
        ['CFCs', 'gases inertes na troposfera que liberam cloro na estratosfera e catalisam a destruição do O3', 'compostos que regeneram ozônio ao reagir com UV'],
        ['Ciclo catalítico do cloro', 'o radical Cl remove O3 e se regenera a cada ciclo', 'cloro consumido em cada molécula de O3 destruída'],
      ]),
    S(`${P}-smog`, 'Smog fotoquímico',
      'Seguir a produção de ozônio troposférico a partir de NOx e VOC.',
      321, [`${P}-ozonio`], [
        ['Smog fotoquímico', 'formação de oxidantes como O3 e PAN por NOx e hidrocarbonetos sob luz solar', 'neblina apenas de vapor de água, sem reação química'],
        ['NOx', 'NO e NO2 que catalisam a produção de ozônio troposférico', 'gases inertes que não participam de reações'],
        ['VOC', 'compostos orgânicos voláteis que alimentam radicais e a formação de ozônio', 'sólidos suspensos que absorvem UV'],
        ['Ciclo NO/NO2', 'NO2 fotolisa gerando NO e O, que forma O3', 'NO2 que se forma apenas à noite'],
      ], {
        formulas: ['$NO_2 + h\\nu \\rightarrow NO + O$', '$O + O_2 \\rightarrow O_3$'],
      }),
    S(`${P}-particulas`, 'Material particulado',
      'Classificar aerossóis, formação secundária e deposição.',
      331, [`${P}-smog`], [
        ['Material particulado', 'mistura de sólidos e líquidos suspensos com composição variável', 'gás puro que não forma aerossol'],
        ['PM2,5 e PM10', 'frações por diâmetro aerodinâmico menor que 2,5 e 10 µm', 'classificação pela massa molar das espécies'],
        ['Formação secundária', 'aerossol formado pela oxidação de gases como SO2 e NOx', 'partícula emitida apenas diretamente pela fonte'],
        ['Deposição seca e úmida', 'remoção por sedimentação, impacção e chuva', 'permanência indefinida na atmosfera'],
      ]),
    S(`${P}-chuvas-acidas`, 'Chuvas ácidas',
      'Relacionar SO2 e NOx à acidificação da precipitação.',
      341, [`${P}-particulas`], [
        ['Chuva ácida', 'precipitação com pH abaixo do natural (cerca de 5,6) por ácidos fortes', 'precipitação alcalina com pH acima de 7'],
        ['SO2', 'oxidado a H2SO4 que acidifica a chuva', 'gás que neutraliza a acidez'],
        ['NOx', 'oxidado a HNO3 que também acidifica a chuva', 'gás inerte sem papel na acidez'],
        ['pH natural da chuva', 'o CO2 dissolvido deixa a chuva natural levemente ácida, próximo de 5,6', 'chuva natural com pH neutro 7, sem CO2'],
      ]),
    S(`${P}-solos`, 'Química dos solos',
      'Explicar troca iônica, CTC e retenção de contaminantes.',
      351, [`${P}-chuvas-acidas`], [
        ['Troca iônica', 'cátions adsorvidos em argilas e matéria orgânica trocam com a solução', 'íons que permanecem fixos sem qualquer troca'],
        ['Capacidade de troca catiônica', 'carga líquida negativa que retém cátions por unidade de massa', 'quantidade de ânions adsorvidos pelo solo'],
        ['Matéria orgânica', 'fração que retém água, nutrientes e contaminantes', 'material inerte que não afeta a retenção'],
        ['pH do solo', 'controla a solubilidade de metais e a disponibilidade de nutrientes', 'grandeza que não interfere na absorção de metais'],
      ]),
    S(`${P}-pops`, 'Poluentes orgânicos persistentes',
      'Avaliar persistência, bioacumulação e biomagnificação.',
      361, [`${P}-solos`], [
        ['Poluentes orgânicos persistentes', 'compostos resistentes à degradação, bioacumuláveis e tóxicos', 'compostos de meia-vida curta que não se acumulam'],
        ['Bioacumulação', 'aumento da concentração no organismo em relação ao meio', 'diluição do composto nos tecidos ao longo do tempo'],
        ['Biomagnificação', 'aumento das concentrações ao longo da cadeia alimentar', 'redução das concentrações nos predadores de topo'],
        ['Coeficiente octanol-água', 'log Kow alto indica lipofilia e tendência a acumular em gordura', 'parâmetro que mede apenas a solubilidade em água'],
      ]),
    S(`${P}-metais`, 'Metais pesados no ambiente',
      'Distinguir concentração total, especiação e metilação.',
      371, [`${P}-pops`], [
        ['Metal traço', 'elemento em baixa concentração que pode ser essencial ou tóxico', 'elemento sempre abundante e inócuo'],
        ['Especiação do metal', 'a forma química determina toxicidade e mobilidade', 'a concentração total é a única informação relevante'],
        ['Metilação do mercúrio', 'conversão bacteriana a metilmercúrio, mais tóxico e bioacumulável', 'redução do mercúrio a Hg metálico inócuo em todo ambiente'],
        ['Chumbo no sangue', 'indicador de exposição com efeitos neurotóxicos', 'nutriente essencial que deve ser suplementado'],
      ]),
    S(`${P}-destino`, 'Destino e transporte de poluentes',
      'Aplicar fugacidade, partição e sorção entre compartimentos.',
      381, [`${P}-metais`], [
        ['Fugacidade', 'tendência de escape que prediz a partição entre compartimentos', 'velocidade de sedimentação das partículas'],
        ['Constante de Henry', 'descreve a tendência de volatilização entre água e ar', 'solubilidade em gordura dividida pelo pH'],
        ['Advecção', 'transporte com o fluxo médio do meio', 'movimento apenas por gradiente de concentração'],
        ['Sorção', 'associação a sólidos que reduz a mobilidade', 'processo que sempre aumenta a mobilidade'],
      ], {
        formulas: ['$K_H = \\frac{p}{c}$'],
      }),
    S(`${P}-tratamento`, 'Tratamento de águas e esgotos',
      'Descrever etapas de potabilização e tratamento biológico.',
      391, [`${P}-destino`], [
        ['Coagulação-floculação', 'desestabilização de coloides e agregação para remoção', 'adição de oxidante que apenas mata micro-organismos'],
        ['Sedimentação', 'remoção de flocos por gravidade', 'remoção de sais dissolvidos por gravidade'],
        ['Desinfecção', 'inativação de micro-organismos com cloro, ozônio ou UV', 'processo que remove apenas metais pesados'],
        ['Lodo ativado', 'tratamento biológico aeróbio de esgoto com biomassa em suspensão', 'tratamento que não usa micro-organismos'],
      ]),
    S(`${P}-remediacao`, 'Remediação de áreas contaminadas',
      'Comparar estratégias biológicas, químicas e térmicas.',
      401, [`${P}-tratamento`], [
        ['Biorremediação', 'uso de micro-organismos para degradar contaminantes', 'remoção do contaminante apenas por incineração'],
        ['Fitorremediação', 'plantas que absorvem, acumulam ou transformam contaminantes', 'uso de plantas apenas para sombrear o solo'],
        ['Remediação térmica', 'aquecimento que volatiliza contaminantes para extração', 'resfriamento que solidifica contaminantes sem extraí-los'],
        ['Oxidação química in situ', 'injeção de oxidantes que destroem contaminantes no subsolo', 'adição de água que apenas dilui o contaminante'],
      ]),
    S(`${P}-verde`, 'Química verde',
      'Aplicar prevenção, economia atômica e catálise.',
      411, [`${P}-remediacao`], [
        ['Princípios da química verde', 'prevenção de resíduos, economia atômica, segurança e eficiência energética', 'limpeza de resíduos após a síntese como prioridade'],
        ['Economia atômica', 'massa molar dos produtos desejados dividida pela dos reagentes', 'massa de reagentes dividida pela massa de solvente'],
        ['Solventes verdes', 'água, fluidos supercríticos ou solventes de fontes renováveis', 'solventes clorados escolhidos pela volatilidade'],
        ['Catálise', 'reduz a energia de ativação e a quantidade de reagentes', 'aumenta a energia de ativação para controlar a reação'],
      ]),
    S(`${P}-acv`, 'Avaliação de ciclo de vida',
      'Estruturar inventário e avaliação de impactos.',
      421, [`${P}-verde`], [
        ['Avaliação de ciclo de vida', 'compilação de entradas, saídas e impactos ao longo do ciclo do produto', 'análise apenas do custo monetário do produto'],
        ['Fronteira do sistema', 'limites que definem o que é incluído no estudo', 'todos os processos sempre incluídos, sem escolha'],
        ['Categoria de impacto', 'mudança climática, acidificação, eutrofização e toxicidade', 'preço final do produto'],
        ['Unidade funcional', 'referência quantificada do serviço que o sistema entrega', 'massa do produto sempre, sem função definida'],
      ]),
  ],
};
