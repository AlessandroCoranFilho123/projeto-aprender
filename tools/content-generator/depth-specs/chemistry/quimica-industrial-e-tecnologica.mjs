// Química industrial e tecnológica (orderIndex 34).
const S = (id, name, description, order, prerequisites, concepts, extra = {}) => ({
  id, name, description, order, prerequisites, concepts, ...extra,
});

const P = 'qui-quimica-industrial-e-tecnologica';

export default {
  discipline: 'chemistry',
  subject: 'quimica-industrial-e-tecnologica',
  orderIndex: 34,
  title: 'Química industrial e tecnológica',
  description: 'Trilha completa de processos químicos industriais: balanços, reatores, Haber-Bosch, contato, petróleo, petroquímica, polímeros, fármacos, catálise, separação, segurança, risco, controle, economia e alimentos.',
  context: 'Este tema percorre a cadeia industrial química, dos balanços e reatores aos processos consolidados, à segurança e às métricas de sustentabilidade.',
  resources: [
    { title: 'Wikipédia — Engenharia química', url: 'https://pt.wikipedia.org/wiki/Engenharia_qu%C3%ADmica', kind: 'article' },
  ],
  skills: [
    S(`${P}-balancos`, 'Balanços de massa e energia',
      'Calcular conversão, seletividade e rendimento de processos.',
      201, [], [
        ['Balanço de massa', 'acúmulo = entrada - saída + geração - consumo', 'entrada sempre igual à saída, mesmo com reação'],
        ['Conversão', 'fração do reagente limitante convertida em produto', 'fração de produto recuperada após a separação'],
        ['Seletividade', 'fração do reagente convertido que vai para o produto desejado', 'fração de reagente não convertido'],
        ['Rendimento global', 'produto obtido em relação ao máximo teórico, incluindo separação e reciclo', 'apenas a conversão do reator'],
      ], {
        apps: ({ pick }) => {
          const n0 = pick([100, 200]);
          const X = pick([0.5, 0.6, 0.75, 0.8]);
          const reagido = Math.round(n0 * X);
          return [{
            type: 'numeric',
            statement: `Em um reator alimentado com ${n0} mol de A e conversão de ${String(X * 100).replace('.', ',')}%, quantos mol de A reagiram?`,
            value: reagido,
            explanation: `n_reagido = n0 × X = ${n0} × ${String(X).replace('.', ',')} = ${reagido} mol.`,
          }];
        },
      }),
    S(`${P}-reatores`, 'Reatores químicos',
      'Comparar batelada, CSTR e PFR e calcular tempo de residência.',
      211, [`${P}-balancos`], [
        ['Reator batelada', 'sem entrada ou saída durante a reação, operação descontínua', 'reator com fluxo contínuo permanente'],
        ['CSTR', 'mistura perfeita com saída de composição igual à do tanque', 'reator sem mistura, com gradiente de concentração ao longo do volume'],
        ['PFR', 'fluxo em pistão com gradiente axial de concentração', 'reator perfeitamente misturado com composição uniforme'],
        ['Tempo de residência', 'volume do reator dividido pela vazão volumétrica', 'massa do reator dividida pela massa de catalisador'],
      ], {
        apps: ({ randint, pick }) => {
          const tau = randint(2, 10);
          const v0 = pick([10, 20, 50]);
          const V = tau * v0;
          return [{
            type: 'numeric',
            statement: `Um CSTR de ${V} L opera com vazão de ${v0} L/min. Qual é o tempo de residência, em min?`,
            value: tau,
            explanation: `τ = V/v0 = ${V}/${v0} = ${tau} min.`,
          }];
        },
      }),
    S(`${P}-haber-bosch`, 'Processo Haber-Bosch',
      'Analisar o compromisso cinética-equilíbrio na síntese de amônia.',
      301, [`${P}-reatores`], [
        ['Síntese de amônia', 'N2 + 3H2 -> 2NH3, exotérmica e com redução do número de mols', 'N2 + H2 -> NH3, endotérmica e sem variação de volume'],
        ['Compromisso cinética-equilíbrio', 'temperatura moderada e pressão alta favorecem o rendimento sem congelar a cinética', 'temperatura altíssima favorece tanto a cinética quanto o equilíbrio'],
        ['Catalisador de ferro', 'Fe com promotores como K2O e Al2O3 acelera a aproximação do equilíbrio', 'catalisador que desloca o equilíbrio para mais amônia'],
        ['Le Chatelier aplicado', 'aumentar a pressão e retirar NH3 deslocam para os produtos', 'aumentar a temperatura desloca para os produtos na reação exotérmica'],
      ], {
        formulas: ['$N_2 + 3H_2 \\rightleftharpoons 2NH_3$'],
        apps: ({ randint }) => {
          const n = randint(1, 5);
          const nh3 = 2 * n;
          return [{
            type: 'numeric',
            statement: `Em um reator alimentado com ${n} mol de N2 em excesso de H2, qual o número máximo de mol de NH3 formados?`,
            value: nh3,
            explanation: `Pela estequiometria N2 + 3H2 -> 2NH3, ${n} mol de N2 rendem 2 × ${n} = ${nh3} mol de NH3.`,
          }];
        },
      }),
    S(`${P}-contato`, 'Processo de contato',
      'Produzir ácido sulfúrico a partir de SO2.',
      311, [`${P}-haber-bosch`], [
        ['Oxidação de SO2', '2 SO2 + O2 -> 2 SO3, exotérmica e catalisada por V2O5', 'SO2 + H2O -> H2SO4 em uma única etapa sem catalisador'],
        ['Absorção em H2SO4', 'SO3 é absorvido em ácido sulfúrico concentrado formando oleum, depois diluído', 'SO3 hidratado diretamente com água sem formar névoa'],
        ['Névoa de ácido', 'a hidratação direta do SO3 com água gera névoa difícil de condensar', 'produto desejado que sempre aumenta o rendimento'],
        ['Leitos catalíticos', 'múltiplos leitos com troca de calor entre eles para controlar a temperatura', 'temperatura mantida no máximo para favorecer o equilíbrio exotérmico'],
      ]),
    S(`${P}-petroleo`, 'Petróleo e refino',
      'Distinguir destilação, craqueamento, reforma e hidrotratamento.',
      321, [`${P}-contato`], [
        ['Destilação fracionada', 'separa frações por faixa de ebulição e massa molar', 'separa por densidade em um único tanque'],
        ['Craqueamento', 'quebra de moléculas grandes em menores de maior valor', 'união de moléculas pequenas em cadeias maiores'],
        ['Reforma catalítica', 'melhora a octanagem por isomerização, ciclização e desidrogenação', 'remoção de enxofre com hidrogênio'],
        ['Hidrotratamento', 'remove enxofre e nitrogênio com H2 e catalisador', 'aumenta a octanagem por reforma'],
      ]),
    S(`${P}-petroquimica`, 'Petroquímica',
      'Ligar nafta, eteno e gás de síntese aos derivados.',
      331, [`${P}-petroleo`], [
        ['Nafta como matéria-prima', 'fração usada para produzir eteno e propeno por craqueamento a vapor', 'resíduo sem valor que só se queima'],
        ['Eteno', 'monômero central para polietileno e outros derivados', 'produto final que não se polimeriza'],
        ['Reforma de metano', 'CH4 + H2O -> CO + 3H2 gera gás de síntese', 'CH4 + O2 -> CO2 + H2O é o único processo de síntese'],
        ['Gás de síntese', 'mistura de CO e H2 usada em metanol e Fischer-Tropsch', 'mistura apenas de N2 e O2 do ar'],
      ], {
        formulas: ['$CH_4 + H_2O \\rightarrow CO + 3H_2$'],
      }),
    S(`${P}-polimeros-industriais`, 'Polímeros industriais',
      'Comparar poliolefinas e seus processos de produção.',
      341, [`${P}-petroquimica`], [
        ['PEAD', 'polietileno de alta densidade, semicristalino e rígido', 'polietileno amorfo e muito flexível'],
        ['PEBD', 'polietileno ramificado, menos cristalino e mais flexível', 'polietileno linear de alta cristalinidade'],
        ['Catalisador de Ziegler-Natta', 'controla a estereoquímica e a distribuição das poliolefinas', 'catalisador ácido que degrada o monômero'],
        ['PVC', 'policloreto de vinila obtido por polimerização radicalar do cloreto de vinila', 'poliamida obtida por condensação de diaminas'],
      ]),
    S(`${P}-farmacos`, 'Síntese de fármacos',
      'Aplicar quiralidade, GMP e química medicinal.',
      351, [`${P}-polimeros-industriais`], [
        ['Intermediário avançado', 'molécula próxima do princípio ativo no esquema sintético', 'produto final já formulado em comprimidos'],
        ['Quiralidade do fármaco', 'enantiômeros podem ter atividades farmacológicas distintas', 'enantiômeros sempre têm a mesma atividade'],
        ['GMP', 'boas práticas de fabricação com rastreabilidade e validação', 'regras opcionais que não afetam a qualidade'],
        ['Química medicinal', 'otimiza potência, seletividade, ADME e toxicidade', 'etapa de embalagem do medicamento'],
      ]),
    S(`${P}-catalise-industrial`, 'Catálise industrial',
      'Relacionar catalisador sólido, desativação e regeneração.',
      361, [`${P}-farmacos`], [
        ['Catalisador heterogêneo industrial', 'sólido poroso que permite separação fácil e regeneração', 'gás dissolvido que não pode ser separado da mistura'],
        ['Desativação por coque', 'deposição de carbono que bloqueia sítios ativos', 'ganho de área ativa pela queima do carbono'],
        ['Regeneração', 'queima do coque ou tratamento que restaura a atividade', 'descarte imediato do catalisador após cada ciclo'],
        ['Leito fluidizado', 'partículas em suspensão com melhor transferência de calor', 'catalisador imóvel sem mistura de partículas'],
      ]),
    S(`${P}-separacao`, 'Separação e purificação',
      'Escolher destilação, extração, cristalização e adsorção.',
      371, [`${P}-catalise-industrial`], [
        ['Destilação industrial', 'separação por volatilidade relativa em pratos ou recheios', 'separação apenas por tamanho de partícula'],
        ['Extração líquido-líquido', 'transferência de soluto entre solventes imiscíveis', 'separação de gases por membranas apenas'],
        ['Cristalização', 'purificação por formação de cristais com exclusão de impurezas', 'dissolução completa com impurezas no produto'],
        ['Razão de refluxo', 'afeta a pureza e o consumo de energia na destilação', 'vazão de produto destilado final sem retorno'],
      ]),
    S(`${P}-seguranca`, 'Segurança de processos',
      'Usar matriz de risco, fichas de segurança e camadas de proteção.',
      381, [`${P}-separacao`], [
        ['Matriz de risco', 'probabilidade vezes severidade de um cenário', 'mitigação calculada apenas pela frequência'],
        ['FISPQ', 'ficha com perigos, primeiros socorros e orientações de manuseio', 'certificado de qualidade do lote produzido'],
        ['LOPA', 'camadas de proteção que reduzem o risco a níveis toleráveis', 'lista de equipamentos sem avaliação de risco'],
        ['Zona classificada', 'área com risco de atmosfera explosiva', 'local onde qualquer equipamento elétrico pode ser usado'],
      ]),
    S(`${P}-hazop`, 'Análise de risco e HAZOP',
      'Conduzir análises sistemáticas de desvios de processo.',
      391, [`${P}-seguranca`], [
        ['HAZOP', 'análise sistemática de desvios por palavras-guia nas variáveis de processo', 'lista de acidentes históricos sem análise do processo'],
        ['Palavra-guia', 'termo como mais, menos ou inverso aplicado a parâmetros do processo', 'nome do equipamento analisado'],
        ['Nó de estudo', 'trecho definido da planta com limites claros', 'produto final da análise de risco'],
        ['Causa-consequência-salvaguarda', 'cada desvio é avaliado com causas, consequências e proteções existentes', 'apenas a consequência final é registrada, sem causas'],
      ]),
    S(`${P}-controle`, 'Controle de processos',
      'Descrever malhas, PID e variáveis controladas.',
      401, [`${P}-hazop`], [
        ['Malha de controle', 'sensor, controlador e elemento final em ciclo fechado', 'apenas o operador ajustando manualmente'],
        ['PID', 'proporcional corrige o erro, integral elimina o offset e derivativo antecipa tendências', 'integral que elimina a ação proporcional'],
        ['Setpoint', 'valor desejado da variável controlada', 'medida instantânea do sensor'],
        ['Malha aberta', 'ação de controle sem realimentação', 'ciclo com sensor e atuador realimentados'],
      ]),
    S(`${P}-economia`, 'Economia de processos e química verde',
      'Avaliar utilidades, intensificação e métricas de resíduos.',
      411, [`${P}-controle`], [
        ['Custo de utilidades', 'vapor, eletricidade e água pesam na operação', 'custos que não afetam o processo'],
        ['Intensificação de processos', 'reduzir equipamentos e resíduos aumentando a eficiência', 'aumento do tamanho dos equipamentos sem ganho de eficiência'],
        ['Fator E', 'massa de resíduos dividida pela massa de produto', 'massa de produto dividida pela massa de reagentes'],
        ['Payback', 'tempo de retorno do investimento', 'lucro total do projeto em toda a vida útil'],
      ]),
    S(`${P}-alimentos`, 'Química de alimentos industrial',
      'Controlar atividade de água, aditivos e reações de deterioração.',
      421, [`${P}-economia`], [
        ['Conservação de alimentos', 'controle de atividade de água, pH, temperatura e oxigênio', 'apenas a embalagem define a validade'],
        ['Atividade de água', 'disponibilidade de água para reações e micro-organismos, diferente do teor total', 'teor total de água do alimento'],
        ['Aditivos alimentares', 'função tecnológica definida e regulada, como conservantes e emulsificantes', 'substâncias sem função tecnológica'],
        ['Reação de Maillard', 'escurecimento não enzimático entre açúcares redutores e aminoácidos', 'oxidação de lipídios com formação de peróxidos'],
      ]),
  ],
};
