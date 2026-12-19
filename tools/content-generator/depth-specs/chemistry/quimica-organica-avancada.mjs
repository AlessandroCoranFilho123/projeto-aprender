// Química orgânica avançada (orderIndex 24).
const S = (id, name, description, order, prerequisites, concepts, extra = {}) => ({
  id, name, description, order, prerequisites, concepts, ...extra,
});

const P = 'qui-quimica-organica-avancada';

export default {
  discipline: 'chemistry',
  subject: 'quimica-organica-avancada',
  orderIndex: 24,
  title: 'Química orgânica avançada — mecanismos, síntese e retrossíntese',
  description: 'Trilha completa de química orgânica universitária: estrutura, mecanismos, reações por classe funcional, síntese, retrossíntese e determinação estrutural.',
  context: 'Este tema aprofunda a química orgânica mecanística, conectando estrutura e reatividade à síntese planejada e à identificação de moléculas.',
  resources: [
    { title: 'Wikipédia — Química orgânica', url: 'https://pt.wikipedia.org/wiki/Qu%C3%ADmica_org%C3%A2nica', kind: 'article' },
  ],
  skills: [
    S(`${P}-estrutura-e-ligacao`, 'Estrutura e ligação em compostos orgânicos',
      'Relacionar hibridização, ressonância e polaridade à estrutura das moléculas.',
      201, [], [
        ['Hibridização', 'mistura de orbitais atômicos que gera orbitais equivalentes com geometria definida, como sp3 tetraédrica', 'arranjo em que os orbitais permanecem puros e a geometria fica indefinida'],
        ['Ressonância', 'delocalização de elétrons pi descrita pela superposição de estruturas de Lewis equivalentes', 'equilíbrio rápido entre duas moléculas distintas que se interconvertem'],
        ['Eletronegatividade', 'tendência de um átomo em atrair elétrons de uma ligação', 'energia liberada ao ganhar um elétron isolado'],
        ['Polarizabilidade', 'facilidade com que a nuvem eletrônica se distorce sob um campo elétrico externo', 'capacidade de doar um próton a uma base'],
      ]),
    S(`${P}-acidez-basicidade`, 'Acidez e basicidade orgânica',
      'Comparar forças de ácidos e bases orgânicos por efeitos estruturais.',
      211, [`${P}-estrutura-e-ligacao`], [
        ['pKa', 'logaritmo negativo da constante de acidez, em que menor valor indica ácido mais forte', 'pH da solução saturada do composto'],
        ['Efeito indutivo', 'deslocamento de densidade eletrônica pela eletronegatividade dos grupos vizinhos', 'transferência de elétrons pi por conjugação entre orbitais'],
        ['Efeito de ressonância na acidez', 'estabilização da base conjugada por delocalização que aumenta a acidez', 'aumento da acidez apenas pela maior massa molar do ácido'],
        ['Basicidade de aminas', 'disponibilidade do par de elétrons do nitrogênio, reduzida pela conjugação com anel aromático', 'aumento da basicidade pela retirada de elétrons do nitrogênio'],
      ], {
        formulas: ['$HA \\rightleftharpoons H^+ + A^-$', '$pK_a = -\\log K_a$'],
      }),
    S(`${P}-mecanismos-sn1-sn2`, 'Mecanismos SN1 e SN2',
      'Diferenciar substituições nucleofílicas por mecanismo, cinética e estereoquímica.',
      301, [`${P}-acidez-basicidade`], [
        ['Mecanismo SN2', 'substituição concertada em um passo, com inversão de configuração', 'reação em dois passos com carbocátion intermediário'],
        ['Mecanismo SN1', 'substituição em dois passos, com carbocátion e mistura de configurações', 'ataque concertado do nucleófilo pelas costas, sem intermediário'],
        ['Nucleófilo', 'espécie rica em elétrons que ataca o carbono deficiente', 'espécie que sai levando o par de elétrons da ligação'],
        ['Carbocátion', 'intermediário deficiente em elétrons estabilizado por hiperconjugação e grupos doadores', 'ânion intermediário formado após a saída do grupo de saída'],
      ], {
        apps: ({ pick }) => {
          const a = pick([0.1, 0.2, 0.3]);
          const b = pick([0.2, 0.4]);
          const v = Math.round(a * b * 1000) / 1000;
          return [{
            type: 'numeric',
            statement: `Em uma substituição SN2 com k = 1 (unidades arbitrárias), [substrato] = ${String(a).replace('.', ',')} mol/L e [nucleófilo] = ${String(b).replace('.', ',')} mol/L. Qual é a velocidade v = k[substrato][nucleófilo]?`,
            value: v,
            explanation: `A SN2 é de segunda ordem: v = k[substrato][nucleófilo] = 1 × ${String(a).replace('.', ',')} × ${String(b).replace('.', ',')} = ${String(v).replace('.', ',')} (unidades arbitrárias).`,
          }];
        },
      }),
    S(`${P}-eliminacoes-e1-e2`, 'Eliminações E1 e E2',
      'Distinguir eliminações concertadas e por carbocátion e prever o alceno majoritário.',
      311, [`${P}-mecanismos-sn1-sn2`], [
        ['Regra de Zaitsev', 'predominância do alceno mais substituído na eliminação', 'formação preferencial do alceno menos estável por ser mais rápido'],
        ['Mecanismo E2', 'eliminação concertada em um passo, antiperiplanar, favorecida por base forte', 'eliminação em dois passos com carbocátion e base fraca'],
        ['Mecanismo E1', 'eliminação em dois passos via carbocátion, favorecida por substrato terciário e base fraca', 'eliminação concertada que exige base forte e geometria antiperiplanar'],
        ['Estabilidade de alcenos', 'alcenos mais substituídos são mais estáveis por hiperconjugação', 'alcenos menos substituídos são sempre mais estáveis por menor impedimento'],
      ]),
    S(`${P}-adicao-eletrofilica`, 'Adição eletrofílica a alcenos',
      'Prever produtos e estereoquímica da adição a duplas ligações.',
      321, [`${P}-eliminacoes-e1-e2`], [
        ['Regra de Markovnikov', 'o eletrófilo se adiciona de modo a formar o carbocátion mais estável', 'o nucleófilo se adiciona sempre ao carbono mais hidrogenado'],
        ['Mecanismo via halônio', 'ponte de halogênio que explica a adição anti de halogênios', 'carbocátion livre que explicaria adição syn de halogênios'],
        ['Hidrogenação catalítica', 'adição syn de H2 na superfície metálica', 'adição anti que gera uma mistura racêmica de alcanos'],
        ['Hidratação ácida', 'adição de água catalisada por ácido que segue Markovnikov', 'adição de água que gera sempre o álcool primário'],
      ]),
    S(`${P}-substituicao-aromatica`, 'Substituição eletrofílica aromática',
      'Aplicar efeitos de grupos ativantes e desativantes ao anel aromático.',
      331, [`${P}-adicao-eletrofilica`], [
        ['Complexo sigma (arenium)', 'intermediário catiônico estabilizado por ressonância após o ataque do eletrófilo', 'ânion aromático estável em que o eletrófilo sai do anel'],
        ['Grupos ativantes', 'doadores de elétrons que aumentam a velocidade e orientam orto/para', 'retiradores de elétrons que aceleram a substituição em meta'],
        ['Grupos desativantes', 'retiradores de elétrons que diminuem a velocidade e, salvo haletos, orientam meta', 'grupos que aumentam a velocidade e orientam orto/para'],
        ['Halobenzenos', 'halogênios desativam por indução, mas orientam orto/para por ressonância', 'halogênios ativam por indução e orientam meta'],
      ]),
    S(`${P}-adicao-nucleofilica-carbonilo`, 'Adição nucleofílica a carbonilados',
      'Prever produtos da adição de nucleófilos a aldeídos e cetonas.',
      341, [`${P}-substituicao-aromatica`], [
        ['Adição nucleofílica', 'ataque do nucleófilo ao carbono carbonílico, seguido de protonação do oxigênio', 'eliminação do grupo carbonila com perda de oxigênio'],
        ['Reatividade do carbonilo', 'aldeídos são mais reativos que cetonas por menor impedimento e menor doação alquílica', 'cetonas são mais reativas que aldeídos por maior estabilidade do produto'],
        ['Hemiacetal', 'produto da adição de álcool ao carbonilo, que pode avançar a acetal', 'produto de oxidação do álcool a ácido carboxílico'],
        ['Imínio (base de Schiff)', 'condensação de amina primária com carbonilo com perda de água', 'adição de amina sem eliminação de água sobre anel aromático'],
      ]),
    S(`${P}-substituicao-acila`, 'Substituição nucleofílica acila',
      'Ordenar a reatividade dos derivados de ácido carboxílico.',
      351, [`${P}-adicao-nucleofilica-carbonilo`], [
        ['Cloreto de acila', 'derivado altamente reativo que hidrolisa com facilidade', 'derivado menos reativo que uma amida por já possuir o grupo amino'],
        ['Anidrido', 'derivado reativo formado pela condensação de dois carboxilatos com perda de água', 'derivado inerte usado apenas como solvente'],
        ['Amida', 'derivado pouco reativo por doação do par do nitrogênio ao carbonilo', 'derivado mais reativo do grupo carboxila'],
        ['Hidrólise alcalina de éster', 'saponificação que consome a base e desloca o equilíbrio', 'hidrólise ácida que também consome todo o ácido formado'],
      ]),
    S(`${P}-enois-e-aldol`, 'Enois, enolatos e reações de aldol',
      'Usar enolatos como nucleófilos em condensações carbonílicas.',
      361, [`${P}-substituicao-acila`], [
        ['Enol', 'tautômero com dupla ligação e hidroxila gerado pela migração de um hidrogênio alfa', 'carbânion estável que nunca se protona'],
        ['Íon enolato', 'nucleófilo gerado pela desprotonação do carbono alfa', 'eletrófilo que ataca o oxigênio carbonílico'],
        ['Condensação aldólica', 'adição de enolato a carbonilo seguida de desidratação', 'adição do carbonilo ao anel aromático com substituição do hidrogênio'],
        ['Aldol cruzado', 'reação entre dois carbonilos diferentes, frequentemente controlada por adição lenta', 'reação intramolecular exclusiva de um único composto'],
      ]),
    S(`${P}-oxidacao-reducao`, 'Oxidação e redução orgânica',
      'Selecionar oxidantes e redutores para transformar funções orgânicas.',
      371, [`${P}-enois-e-aldol`], [
        ['Oxidação de álcool primário', 'conversão a aldeído com agentes brandos como PCC e a ácido carboxílico com agentes fortes', 'conversão direta do álcool a alcano com ganho de hidrogênio'],
        ['Redução de carbonilo', 'adição de hidreto que converte aldeído ou cetona em álcool', 'perda de hidreto que converte álcool em cetona'],
        ['Número de oxidação do carbono', 'varia com o número de ligações ao oxigênio e ao hidrogênio e permite balancear reações', 'é sempre zero porque o carbono está no centro da molécula'],
        ['Clivagem com permanganato', 'oxidação enérgica de alcenos que produz ácidos ou cetonas conforme a substituição', 'hidrogenação do alceno que preserva a dupla ligação'],
      ]),
    S(`${P}-retrossintese`, 'Retrossíntese e planejamento de síntese',
      'Desmontar moléculas-alvo em precursores por desconexões lógicas.',
      381, [`${P}-oxidacao-reducao`], [
        ['Retrossíntese', 'análise que desmonta a molécula por setas a partir de reações conhecidas', 'síntese direta que apenas copia a literatura sem análise'],
        ['Síntese', 'sequência planejada de reações que constrói a molécula a partir de precursores disponíveis', 'mistura simples dos reagentes, sem ordem planejada'],
        ['Intermediário sintético', 'estrutura hipotética obtida pela quebra de uma ligação na análise retrossintética', 'produto final isolado após a última etapa'],
        ['Desconexão', 'quebra formal de uma ligação que gera precursores comercialmente disponíveis', 'ligação que se forma obrigatoriamente no laboratório'],
      ]),
    S(`${P}-protecao-de-grupos`, 'Proteção de grupos funcionais',
      'Mascarar funções reativas durante uma sequência sintética.',
      391, [`${P}-retrossintese`], [
        ['Grupo protetor', 'derivado temporário que mascara uma função reativa e pode ser removido depois', 'reagente que altera permanentemente a molécula'],
        ['Éter de silila (TBS)', 'proteção de álcoois removida por fluoreto', 'proteção de aminas removida apenas por oxidação'],
        ['Acetal como proteção', 'mascara o carbonilo e é removido por hidrólise ácida', 'protege álcool e é removido apenas por base forte'],
        ['Ortogonalidade', 'escolha de protetores que se removem sob condições independentes', 'uso do mesmo protetor para todas as funções'],
      ]),
    S(`${P}-organometalicos-acoplamentos`, 'Organometálicos e acoplamentos',
      'Aplicar reagentes organometálicos e acoplamentos catalisados.',
      401, [`${P}-protecao-de-grupos`], [
        ['Grignard', 'organomagnésio nucleofílico que ataca carbonilos e haletos', 'eletrófilo que doa elétrons ao magnésio'],
        ['Acoplamento de Suzuki', 'formação de ligação C-C entre ácido borônico e haleto, catalisada por paládio', 'acoplamento que dispensa catalisador metálico'],
        ['Ciclo catalítico do paládio', 'etapas de adição oxidativa, transmetalação e eliminação redutiva', 'sequência de protonação, hidrólise e precipitação'],
        ['Organolítio', 'base e nucleófilo forte formado por troca com lítio', 'oxidante brando que converte haletos em álcoois'],
      ]),
    S(`${P}-periciclicas`, 'Reações pericíclicas',
      'Aplicar regras de simetria orbital a cicloadições e rearranjos.',
      411, [`${P}-organometalicos-acoplamentos`], [
        ['Reação pericíclica', 'reorganização concertada de elétrons pi com regras de simetria orbital', 'reação radicalar em cadeia com quebra homolítica'],
        ['Regra de Woodward-Hoffmann', 'prevê permissibilidade pela contagem de elétrons e pela geometria sob aquecimento ou luz', 'depende apenas da temperatura, sem contar elétrons'],
        ['Diels-Alder', 'cicloadição [4+2] que gera um anel de seis membros', 'substituição eletrofílica aromática com perda de H2'],
        ['Rearranjo de Cope', 'rearranjo [3,3] sigmatrópico de 1,5-dienos', 'reação de eliminação que forma um alceno isolado'],
      ]),
    S(`${P}-radicais-fotocatalise`, 'Radicais e fotocatálise',
      'Descrever reações radicalares e processos fotoinduzidos.',
      421, [`${P}-periciclicas`], [
        ['Radical livre', 'espécie com elétron desemparelhado que reage em cadeia', 'espécie estável com todos os elétrons emparelhados'],
        ['Iniciação radicalar', 'formação de radicais por quebra homolítica ou transferência de elétron', 'etapa em que dois radicais se combinam formando ligação'],
        ['Fotocatalisador', 'espécie que absorve luz e transfere energia ou elétron ao substrato', 'filtro que bloqueia a luz sem participar da reação'],
        ['Transferência de elétron fotoinduzida', 'processo em que o catalisador excitado oxida ou reduz o substrato', 'quebra térmica de ligação sem envolvimento de luz'],
      ]),
    S(`${P}-determinacao-estrutural`, 'Determinação estrutural de orgânicos',
      'Combinar espectroscopias para propor estruturas.',
      431, [`${P}-radicais-fotocatalise`], [
        ['Grau de insaturação', 'índice calculado por C - H/2 + N/2 + 1 que conta anéis e ligações pi', 'número de ligações simples da molécula'],
        ['Deslocamento químico', 'posição do sinal de RMN dependente do ambiente magnético local', 'altura do pico medida em centímetros no espectro'],
        ['Integração em RMN', 'área do sinal proporcional ao número de núcleos equivalentes', 'número de sinais visíveis, independente da área de cada um'],
        ['Íon molecular', 'pico que corresponde à massa da molécula intacta em espectrometria de massa', 'fragmento mais abundante formado após a quebra'],
      ], {
        formulas: ['$GI = C - \\frac{H}{2} + \\frac{N}{2} + 1$'],
        apps: ({ randint }) => {
          const C = randint(6, 12);
          const gi = randint(1, 4);
          const H = 2 * (C - gi + 1);
          const value = C - H / 2 + 1;
          return [{
            type: 'numeric',
            statement: `Um composto de fórmula molecular C${C}H${H} não contém nitrogênio. Qual é o grau de insaturação?`,
            value,
            explanation: `GI = C - H/2 + 1 = ${C} - ${H}/2 + 1 = ${value}.`,
          }];
        },
      }),
  ],
};
