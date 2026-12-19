// Química inorgânica avançada (orderIndex 25).
const S = (id, name, description, order, prerequisites, concepts, extra = {}) => ({
  id, name, description, order, prerequisites, concepts, ...extra,
});

const P = 'qui-quimica-inorganica-avancada';

export default {
  discipline: 'chemistry',
  subject: 'quimica-inorganica-avancada',
  orderIndex: 25,
  title: 'Química inorgânica avançada — coordenação, sólidos e bioinorgânica',
  description: 'Trilha completa de química inorgânica universitária: periodicidade, ligação, simetria, complexos, campo cristalino, sólidos e bioinorgânica.',
  context: 'Este tema conecta a estrutura eletrônica dos elementos à química de coordenação, aos sólidos cristalinos e às aplicações biológicas e medicinais dos metais.',
  resources: [
    { title: 'Wikipédia — Química inorgânica', url: 'https://pt.wikipedia.org/wiki/Qu%C3%ADmica_inorg%C3%A2nica', kind: 'article' },
  ],
  skills: [
    S(`${P}-periodicidade`, 'Estrutura atômica e periodicidade',
      'Explicar tendências periódicas a partir da carga nuclear efetiva e da blindagem.',
      201, [], [
        ['Raio atômico', 'diminui ao longo do período e aumenta ao descer no grupo', 'aumenta ao longo do período porque há mais prótons'],
        ['Energia de ionização', 'energia mínima para remover um elétron de um átomo gasoso no estado fundamental', 'energia liberada ao adicionar um elétron ao átomo'],
        ['Afinidade eletrônica', 'variação de energia ao adicionar um elétron a um átomo gasoso', 'energia necessária para remover um elétron do cátion'],
        ['Contração lantanídea', 'diminuição do raio pela blindagem imperfeita dos orbitais 4f', 'aumento do raio pela expansão dos orbitais 4f'],
      ]),
    S(`${P}-ligacao-covalente`, 'Ligação covalente e teoria de orbitais',
      'Aplicar TOM e VSEPR à forma e à ordem de ligação.',
      211, [`${P}-periodicidade`], [
        ['Teoria do orbital molecular', 'combinação de orbitais atômicos em orbitais ligantes e antiligantes delocalizados', 'formação de orbitais que sempre reduzem a energia, sem nó antiligante'],
        ['Ordem de ligação', 'metade da diferença entre elétrons ligantes e antiligantes', 'número total de elétrons da molécula dividido por dois'],
        ['Hibridização do N em NH3', 'sp3 com um par não ligante que resulta em geometria piramidal', 'sp2 planar porque o nitrogênio não teria pares livres'],
        ['Geometria VSEPR', 'arranjo que minimiza a repulsão entre pares ligantes e não ligantes', 'arranjo que maximiza a separação apenas dos pares ligantes'],
      ]),
    S(`${P}-simetria`, 'Simetria molecular e teoria de grupos',
      'Identificar elementos de simetria e grupos pontuais.',
      301, [`${P}-ligacao-covalente`], [
        ['Elemento de simetria', 'operação como rotação ou reflexão que deixa a molécula idêntica', 'qualquer deformação que altera a forma da molécula'],
        ['Eixo de rotação Cn', 'rotação de 360/n graus que reproduz a molécula', 'reflexão em plano que contém o eixo principal'],
        ['Grupo pontual', 'conjunto completo de operações de simetria de uma molécula', 'lista das ligações químicas presentes na molécula'],
        ['Centro de inversão', 'operação que leva cada átomo à posição oposta em relação ao centro', 'eixo helicoidal de rotação combinado com translação'],
      ]),
    S(`${P}-coordenacao`, 'Compostos de coordenação',
      'Descrever a esfera de coordenação, a nomenclatura e a isomeria de complexos.',
      311, [`${P}-simetria`], [
        ['Número de coordenação', 'número de átomos doadores ligados diretamente ao íon metálico', 'carga total do complexo somada aos ligantes'],
        ['Ligante bidentado', 'doador que se liga ao metal por dois átomos, como a etilenodiamina', 'ligante que ocupa duas esferas separadas sem qualquer ligação'],
        ['Isomeria cis-trans', 'arranjos espaciais distintos de ligantes em complexos quadrados ou octaédricos', 'troca de ligantes por elétrons da esfera interna'],
        ['Quiralidade de complexos', 'complexos tris-bidentados com arranjos Λ e Δ que são imagens especulares', 'complexos sempre aquirais por possuírem um centro metálico'],
      ], {
        apps: ({ pick }) => {
          const q = pick([-4, -3]);
          const x = q + 6;
          return [{
            type: 'numeric',
            statement: `No complexo [Fe(CN)6]${q === -4 ? '4-' : '3-'}, qual é o número de oxidação do ferro?`,
            value: x,
            explanation: `x + 6(-1) = ${q}, logo x = ${q} + 6 = +${x}.`,
          }];
        },
      }),
    S(`${P}-campo-cristalino`, 'Teoria do campo cristalino',
      'Prever desdobramentos e configurações eletrônicas em complexos.',
      321, [`${P}-coordenacao`], [
        ['Desdobramento em campo octaédrico', 'orbitais d divididos em t2g (mais baixos) e eg (mais altos) pela repulsão dos ligantes', 'orbitais d permanecem degenerados porque os ligantes são iguais'],
        ['Parâmetro Δo (10 Dq)', 'energia do desdobramento entre t2g e eg em campo octaédrico', 'energia de emparelhamento de dois elétrons no mesmo orbital'],
        ['Campo tetraédrico', 'desdobramento invertido e menor, com Δt aproximadamente 4/9 de Δo', 'desdobramento maior que o octaédrico porque há quatro ligantes'],
        ['Série espectroquímica', 'ordenação de ligantes pela força de desdobramento que produzem', 'ordenação dos metais pela massa atômica'],
      ], {
        formulas: ['$\\Delta_t \\approx \\frac{4}{9}\\Delta_o$', '$CFSE = (-0,4 n_{t2g} + 0,6 n_{eg})\\Delta_o$'],
        apps: ({ randint }) => {
          const n = randint(1, 9);
          const nt2g = n <= 3 ? n : n <= 5 ? 3 : Math.min(6, 3 + (n - 5));
          const neg = n <= 3 ? 0 : n <= 5 ? n - 3 : Math.min(4, 2 + Math.max(0, n - 8));
          const value = -4 * nt2g + 6 * neg;
          return [{
            type: 'numeric',
            statement: `Um complexo octaédrico de spin alto tem configuração d${n}. Qual é a energia de estabilização do campo cristalino (CFSE), em Dq, desprezando a energia de emparelhamento?`,
            value,
            explanation: `Com n = ${n} em spin alto: n_t2g = ${nt2g} e n_eg = ${neg}. CFSE = (-0,4 × ${nt2g} + 0,6 × ${neg}) × 10 Dq = ${value} Dq.`,
          }];
        },
      }),
    S(`${P}-campo-ligante`, 'Teoria do campo ligante e espectros',
      'Interpretar cores e transições eletrônicas de complexos.',
      331, [`${P}-campo-cristalino`], [
        ['Teoria do campo ligante', 'combinação de eletrostática com covalência entre metal e ligante', 'modelo puramente iônico que ignora qualquer interação orbital'],
        ['Efeito nefelauxético', 'expansão da nuvem d que reduz a repulsão intereletrônica em relação ao íon livre', 'contração dos orbitais d pelo ligante que aumenta o parâmetro B'],
        ['Transições d-d', 'absorções em UV-Vis que explicam a cor de complexos', 'transições que ocorrem apenas no infravermelho distante'],
        ['Regras de seleção', 'restrições de spin e paridade que tornam algumas transições proibidas', 'regras que determinam o número de ligantes do complexo'],
      ]),
    S(`${P}-estabilidade-quelatos`, 'Estabilidade e efeito quelato',
      'Comparar constantes de estabilidade e a influência do pH.',
      341, [`${P}-campo-ligante`], [
        ['Efeito quelato', 'aumento da estabilidade ao formar anéis com ligante polidentado, em parte por favor entrópico', 'diminuição da estabilidade porque o anel sempre impõe tensão desfavorável'],
        ['Constante de estabilidade', 'constante de formação do complexo a partir de metal e ligantes livres', 'produto de solubilidade do sal metálico precipitado'],
        ['Constante condicional', 'constante efetiva em pH fixo, que corrige a protonação do ligante', 'constante termodinâmica que independe do pH'],
        ['Saturação da esfera', 'ligantes monodentados completam as posições de coordenação disponíveis', 'ligantes bidentados que ocupam apenas uma posição'],
      ]),
    S(`${P}-reacoes-complexos`, 'Reações e mecanismos de complexos',
      'Distinguir labilidade, mecanismos de troca e catálise por metais.',
      351, [`${P}-estabilidade-quelatos`], [
        ['Labialidade', 'velocidade de troca de ligantes da esfera de coordenação', 'estabilidade termodinâmica do complexo final'],
        ['Mecanismo dissociativo', 'saída do ligante antes da entrada do novo ligante', 'entrada do ligante antes de qualquer saída'],
        ['Mecanismo associativo', 'entrada do ligante formando intermediário de maior número de coordenação', 'saída do ligante antes da entrada do novo ligante'],
        ['Efeito trans', 'ligante que enfraquece a ligação do ligante oposto na posição trans', 'ligante que reforça a ligação oposta por doação de elétrons'],
      ]),
    S(`${P}-solidos-cristalinos`, 'Sólidos cristalinos',
      'Descrever redes, células unitárias e empacotamentos.',
      361, [`${P}-reacoes-complexos`], [
        ['Rede de Bravais', 'conjunto de pontos que reproduz o cristal por translação', 'arranjo apenas das moléculas da superfície'],
        ['Célula unitária', 'menor unidade que se repete por translação para formar o cristal', 'célula que contém apenas um átomo, independente da estrutura'],
        ['Empacotamento cúbico de faces centradas', 'empacotamento denso com 4 átomos por célula', 'empacotamento com 1 átomo por célula e coordenação 8'],
        ['Coordenação no ccp', 'cada átomo tem número de coordenação 12', 'número de coordenação 6 típico do ccp'],
      ]),
    S(`${P}-defeitos`, 'Defeitos e não estequiometria',
      'Classificar defeitos pontuais e suas consequências.',
      371, [`${P}-solidos-cristalinos`], [
        ['Defeito de Schottky', 'par de vacâncias catiônica e aniônica que preserva a estequiometria', 'intersticial catiônico apenas, que altera a estequiometria'],
        ['Defeito de Frenkel', 'vacância e intersticial do mesmo átomo, sem mudar a composição global', 'vacância de dois ânions distintos com ganho de massa'],
        ['Não estequiometria', 'composição variável por defeitos, como em Fe(1-x)O', 'impureza que sempre mantém a razão atômica inteira'],
        ['Centro de cor (centro F)', 'elétron preso em vacância aniônica que absorve luz visível', 'próton intersticial que não absorve luz'],
      ]),
    S(`${P}-estado-solido`, 'Química do estado sólido e bandas',
      'Relacionar estrutura de bandas às propriedades elétricas.',
      381, [`${P}-defeitos`], [
        ['Bandas de energia', 'níveis densos de orbitais delocalizados que descrevem os elétrons do sólido', 'níveis atômicos isolados que não interagem'],
        ['Banda proibida (gap)', 'intervalo de energia sem estados entre as bandas de valência e de condução', 'largura da banda de condução ocupada'],
        ['Isolante', 'gap grande que impede a condução em temperatura comum', 'gap pequeno que permite condução espontânea'],
        ['Semicondutor intrínseco', 'condutividade que cresce com a temperatura pela excitação entre bandas', 'condutividade que diminui com a temperatura por colisões'],
      ]),
    S(`${P}-organometalicos`, 'Organometálicos de transição',
      'Aplicar contagem de elétrons e etapas elementares a complexos organometálicos.',
      391, [`${P}-estado-solido`], [
        ['Regra dos 18 elétrons', 'estabilidade associada a metal d mais ligantes totalizando 18 elétrons', 'regra que conta apenas cargas do complexo'],
        ['Adição oxidativa', 'aumento do número de oxidação e de coordenação do metal com quebra de ligação', 'redução do metal com saída de dois ligantes'],
        ['Eliminação redutiva', 'formação de ligação entre dois ligantes com redução do metal', 'oxidação do metal com entrada de dois ligantes'],
        ['Ligante π-aceptor', 'recebe densidade eletrônica do metal e estabiliza estados de menor oxidação', 'doador que aumenta a densidade no metal sem retirar elétrons'],
      ]),
    S(`${P}-catalise-homogenea`, 'Catálise homogênea',
      'Descrever ciclos catalíticos de metais de transição em solução.',
      401, [`${P}-organometalicos`], [
        ['Hidrogenação de Wilkinson', 'ciclo Rh(I) com adição oxidativa de H2 e inserção do alceno', 'oxidação do alceno a álcool sem hidrogênio'],
        ['Hidroformilação', 'adição de CO e H2 que gera aldeído, com mistura de isômeros', 'adição de água que gera ácido carboxílico saturado'],
        ['Ciclo catalítico', 'sequência fechada em que o catalisador é regenerado', 'sequência aberta em que o catalisador é consumido'],
        ['Seletividade', 'razão entre o produto desejado e os subprodutos de uma reação', 'número total de colisões entre os reagentes'],
      ]),
    S(`${P}-bioinorganica`, 'Bioinorgânica',
      'Explicar o papel de metais em sistemas biológicos.',
      411, [`${P}-catalise-homogenea`], [
        ['Metaloproteína', 'proteína com metal essencial como cofator', 'proteína sem metal que se liga a qualquer sal'],
        ['Hemo', 'grupo porfirínico com ferro que transporta O2 e participa de reações redox', 'grupo com magnésio que realiza a fotossíntese'],
        ['Zinco em enzimas', 'metal d10 que atua como ácido de Lewis na catálise', 'metal redox que troca de número de oxidação a cada ciclo'],
        ['Nitrogenase', 'cluster de ferro e molibdênio que reduz N2 a amônia', 'enzima que oxida amônia a nitrato'],
      ]),
    S(`${P}-metais-medicina`, 'Metais em medicina',
      'Relacionar química de coordenação a fármacos e diagnóstico.',
      421, [`${P}-bioinorganica`], [
        ['Cisplatina', 'complexo de platina(II) que se liga ao DNA e inibe a replicação', 'complexo que atua apenas como tampão de pH'],
        ['Aquação da cisplatina', 'troca de cloretos por água no meio intracelular que ativa o fármaco', 'oxidação da platina a platina(IV) sem trocar ligantes'],
        ['Gadolínio como contraste', 'metal paramagnético usado em RMN por acelerar o relaxamento', 'metal diamagnético que apaga o sinal de RMN'],
        ['Quelação clínica', 'ligante que sequestra metais tóxicos para excreção, como o EDTA', 'ligante que aumenta a absorção do metal tóxico'],
      ]),
    S(`${P}-materiais-transicao`, 'Materiais funcionais com metais de transição',
      'Conectar estrutura eletrônica a propriedades ópticas, magnéticas e catalíticas.',
      431, [`${P}-metais-medicina`], [
        ['Óxidos condutores transparentes', 'bandas parcialmente preenchidas que conduzem mantendo transparência, como o ITO', 'materiais sempre isolantes por conterem metais de transição'],
        ['Ferromagnetismo', 'acoplamento de spins que gera magnetização espontânea', 'spins cancelados que geram magnetização nula'],
        ['Fotocatálise com TiO2', 'excitação da banda proibida que gera pares elétron-buraco reativos', 'condução metálica que não gera espécies reativas'],
        ['Luminescência de lantanídeos', 'transições f-f proibidas com emissões estreitas e longas', 'transições de banda larga típicas de metais d em solução'],
      ]),
  ],
};
