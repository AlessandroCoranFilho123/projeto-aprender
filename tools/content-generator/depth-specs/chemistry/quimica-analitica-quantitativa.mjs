// Química analítica quantitativa — métodos clássicos e estatística (orderIndex 23).
const S = (id, name, description, order, prerequisites, concepts, extra = {}) => ({
  id, name, description, order, prerequisites, concepts, ...extra,
});

const P = 'qui-quimica-analitica-quantitativa';

export default {
  discipline: 'chemistry',
  subject: 'quimica-analitica-quantitativa',
  orderIndex: 23,
  title: 'Química analítica quantitativa — métodos clássicos e estatística',
  description: 'Trilha completa de análise quantitativa: amostragem, estatística de medidas, calibração, volumetrias, complexometria e gravimetria em nível universitário.',
  context: 'Este tema percorre a base universitária da análise quantitativa, do plano de amostragem ao tratamento estatístico dos dados e aos métodos clássicos de titulação e pesagem.',
  resources: [
    { title: 'Wikipédia — Química analítica', url: 'https://pt.wikipedia.org/wiki/Qu%C3%ADmica_anal%C3%ADtica', kind: 'article' },
  ],
  skills: [
    S(`${P}-amostragem-e-preparo`, 'Amostragem e preparo da amostra',
      'Planejar a coleta e a redução da amostra bruta até a alíquota de ensaio.',
      201, [], [
        ['Amostragem representativa', 'conjunto de operações que retira do universo uma porção com composição média equivalente à do todo', 'escolher apenas a porção visualmente mais homogênea do recipiente'],
        ['Amostra composta', 'mistura de incrementos elementares coletados em pontos e momentos distintos do lote', 'porção única retirada do ponto mais acessível do lote'],
        ['Quarteamento', 'redução sucessiva da amostra por homogeneização e divisão em partes até a massa de ensaio', 'moer o material inteiro e tomar qualquer massa, sem divisão planejada'],
        ['Erro de amostragem', 'parcela da incerteza devida à heterogeneidade do material e ao plano de coleta', 'desvio que independe do procedimento de coleta e nunca pode ser reduzido'],
      ]),
    S(`${P}-estatistica-de-medidas`, 'Estatística de medidas',
      'Calcular média, dispersão e coeficiente de variação de réplicas.',
      211, [`${P}-amostragem-e-preparo`], [
        ['Média aritmética', 'soma das medidas dividida pelo número de medidas', 'valor central obtido descartando-se os extremos do conjunto'],
        ['Desvio padrão amostral', 'medida da dispersão em torno da média que usa n - 1 no denominador', 'diferença entre o maior e o menor valor medido'],
        ['Coeficiente de variação', 'desvio padrão expresso em porcentagem da média', 'desvio padrão na unidade original da grandeza'],
        ['Algarismos significativos', 'dígitos que expressam a precisão real da medida, incluindo o último duvidoso', 'todos os dígitos exibidos pela calculadora no resultado'],
      ], {
        apps: ({ randint }) => {
          const base = randint(20, 40);
          const vals = [base, base + 2, base + 4];
          const soma = vals[0] + vals[1] + vals[2];
          const media = soma / 3;
          return [{
            type: 'numeric',
            statement: `Três réplicas de massa foram ${vals[0]} g, ${vals[1]} g e ${vals[2]} g. Qual é a média, em g?`,
            value: media,
            explanation: `Média = (${vals[0]} + ${vals[1]} + ${vals[2]}) / 3 = ${soma} / 3 = ${media} g.`,
          }];
        },
      }),
    S(`${P}-erros-e-propagacao`, 'Erros e propagação de incertezas',
      'Distinguir erros sistemáticos de aleatórios e propagar incertezas.',
      221, [`${P}-estatistica-de-medidas`], [
        ['Erro sistemático', 'desvio que se repete na mesma direção por tendência do método, do equipamento ou do operador', 'flutuação imprevisível de sinal e magnitude entre repetições'],
        ['Erro aleatório', 'variação imprevisível das medidas que tende a se reduzir na média de repetições', 'erro constante causado por vidraria descalibrada'],
        ['Erro absoluto', 'diferença entre o valor medido e o valor de referência, na unidade da grandeza', 'razão percentual entre o desvio e o valor de referência'],
        ['Erro relativo', 'erro absoluto dividido pelo valor de referência, frequentemente expresso em porcentagem', 'desvio padrão de uma única medida repetida'],
      ], {
        apps: ({ pick, decimal }) => {
          const [u1, u2] = pick([[0.3, 0.4], [0.6, 0.8], [0.9, 1.2]]);
          const u = Math.round(Math.sqrt(u1 * u1 + u2 * u2) * 1000) / 1000;
          return [{
            type: 'numeric',
            statement: `Duas massas foram medidas com incertezas padrão independentes de ${decimal(u1)} g e ${decimal(u2)} g. Qual é a incerteza padrão combinada da soma, em g?`,
            value: u,
            explanation: `Para grandezas independentes somadas, u = sqrt(u1^2 + u2^2) = sqrt(${decimal(u1)}^2 + ${decimal(u2)}^2) = sqrt(${decimal(u1 * u1 + u2 * u2)}) = ${decimal(u)} g.`,
          }];
        },
      }),
    S(`${P}-calibracao-vidraria`, 'Calibração de vidraria e leitura de volume',
      'Reconhecer material volumétrico e os erros de leitura associados.',
      301, [`${P}-erros-e-propagacao`], [
        ['Calibração de vidraria', 'determinação experimental do volume contido ou entregue por uma peça volumétrica a dada temperatura', 'uso do volume nominal impresso como exato em qualquer temperatura'],
        ['Balão volumétrico', 'material calibrado para conter um volume definido, usado no preparo de soluções', 'material calibrado para entregar volume variável, como a bureta'],
        ['Bureta', 'tubo graduado com torneira calibrado para entregar volumes variáveis em titulações', 'frasco calibrado apenas para conter um único volume'],
        ['Erro de paralaxe', 'leitura inclinada do menisco que desloca o valor lido em relação à marca real', 'erro causado apenas pela dilatação térmica do vidro'],
      ]),
    S(`${P}-volumetria-acido-base`, 'Volumetria ácido-base',
      'Distinguir equivalência, ponto final e os componentes de uma titulação.',
      311, [`${P}-calibracao-vidraria`], [
        ['Ponto de equivalência', 'condição estequiométrica em que ácido e base foram misturados em proporção exata', 'instante em que o pH vale 7 em qualquer titulação'],
        ['Ponto final', 'instante observado da viragem do indicador, próximo mas geralmente diferente da equivalência', 'sinônimo exato do ponto de equivalência, independentemente do indicador'],
        ['Titulante', 'solução de concentração conhecida adicionada da bureta ao analito', 'solução problema cuja concentração se quer determinar'],
        ['Analito', 'espécie cuja quantidade se determina durante a titulação', 'indicador usado para sinalizar o fim da titulação'],
      ], {
        formulas: ['$c_a V_a = c_b V_b$ na equivalência de ácido e base monopróticos'],
        apps: ({ pick, decimal }) => {
          const Va = pick([10, 20, 25]);
          const Vb = pick([10, 20, 25]);
          const cb = pick([0.1, 0.2]);
          const ca = Math.round((cb * Vb / Va) * 1000) / 1000;
          return [{
            type: 'numeric',
            statement: `Na titulação de ${Va} mL de HCl, gastaram-se ${Vb} mL de NaOH ${decimal(cb)} mol/L. Qual é a concentração do HCl, em mol/L?`,
            value: ca,
            explanation: `Na equivalência 1:1, c_a V_a = c_b V_b, logo c_a = c_b V_b / V_a = ${decimal(cb)} × ${Vb} / ${Va} = ${decimal(ca)} mol/L.`,
          }];
        },
      }),
    S(`${P}-padronizacao-solucoes`, 'Padronização e soluções padrão',
      'Preparar e padronizar soluções de concentração exata.',
      321, [`${P}-volumetria-acido-base`], [
        ['Padrão primário', 'substância pura, estável, não higroscópica e de massa molar bem conhecida usada para padronizar soluções', 'solução de concentração aproximada preparada pesando-se apenas o solvente'],
        ['Padronização', 'determinação da concentração exata de uma solução pela reação com um padrão confiável', 'ajuste da cor da solução pela adição de indicador'],
        ['Solução padrão', 'solução de concentração exatamente conhecida usada como referência', 'qualquer solução preparada em balão volumétrico, mesmo sem concentração exata'],
        ['Fator de correção', 'fator pelo qual se multiplica a concentração nominal para obter a concentração real', 'massa de soluto indicada na etiqueta do frasco'],
      ]),
    S(`${P}-curvas-de-titulacao`, 'Curvas de titulação',
      'Interpretar curvas de titulação ácido-base e localizar equivalência e tampão.',
      331, [`${P}-padronizacao-solucoes`], [
        ['Região tamponada', 'trecho anterior à equivalência em que ácido fraco e base conjugada coexistem e o pH varia pouco', 'trecho posterior à equivalência controlado pelo excesso de titulante'],
        ['Semiequivalência', 'ponto em que metade do ácido fraco foi neutralizada, onde $pH \\approx pK_a$', 'ponto em que o pH é sempre 7, qualquer que seja o ácido'],
        ['Excesso de titulante', 'região após a equivalência cujo pH é determinado pelo titulante forte que sobra', 'região tamponada em que o pH é fixado pela mistura ácido-base conjugada'],
        ['Salto de pH', 'variação abrupta de pH em torno da equivalência que permite escolher o indicador', 'faixa em que o pH permanece praticamente constante durante toda a titulação'],
      ], {
        formulas: ['$pH = pK_a + \\log\\frac{[A^-]}{[HA]}$'],
        apps: ({ pick, decimal }) => {
          const pKa = pick([4.76, 4.87, 5.2, 9.25]);
          return [{
            type: 'numeric',
            statement: `Um ácido fraco tem pKa = ${decimal(pKa)}. Qual é o pH no ponto de semiequivalência da titulação com base forte?`,
            value: pKa,
            explanation: `Na semiequivalência [HA] = [A^-]; pela equação de Henderson-Hasselbalch, pH = pKa + log(1) = pKa = ${decimal(pKa)}.`,
          }];
        },
      }),
    S(`${P}-indicadores-acido-base`, 'Indicadores ácido-base',
      'Escolher o indicador adequado à curva de titulação.',
      341, [`${P}-curvas-de-titulacao`], [
        ['Indicador ácido-base', 'ácido ou base fraca cujas formas protonada e desprotonada têm cores diferentes', 'eletrólito forte que apenas colore a solução sem participar do equilíbrio'],
        ['Zona de viragem', 'intervalo de pH de aproximadamente $pK_a \\pm 1$ em que a cor percebida muda', 'todo o intervalo de pH de 0 a 14 em que o indicador pode ser usado'],
        ['Escolha do indicador', 'uso do indicador cuja zona de viragem contém o pH do ponto de equivalência', 'escolha pela cor mais intensa observada no ponto final'],
        ['Fenolftaleína', 'indicador incolor em meio ácido e rosa em meio básico, com viragem próxima de pH 8 a 10', 'indicador que se torna vermelho em pH ácido próximo de 2'],
      ]),
    S(`${P}-volumetria-redox`, 'Volumetria redox',
      'Aplicar balanço de elétrons em titulações de oxirredução.',
      351, [`${P}-indicadores-acido-base`], [
        ['Agente oxidante', 'espécie que ganha elétrons e tem seu número de oxidação reduzido', 'espécie que cede elétrons ao par redox e sofre oxidação'],
        ['Agente redutor', 'espécie que perde elétrons e sofre oxidação', 'espécie que ganha elétrons e se reduz'],
        ['Equivalente redox', 'quantidade correspondente a um mol de elétrons transferidos, obtida dividindo os mols pela variação de elétrons por fórmula', 'massa molar sempre inteira, independente dos elétrons transferidos'],
        ['Permanganometria', 'volumetria redox com permanganato em meio ácido, autoindicada pela cor violeta persistente', 'volumetria ácido-base com fenolftaleína como titulante'],
      ], {
        formulas: ['elétrons ganhos = elétrons perdidos no ponto de equivalência'],
        apps: ({ randint, decimal }) => {
          const V = randint(10, 30);
          const c = 0.02;
          const nMn = c * V;
          const mmolFe = Math.round(5 * nMn * 1000) / 1000;
          return [{
            type: 'numeric',
            statement: `Em meio ácido, ${V} mL de KMnO4 0,0200 mol/L oxidam Fe2+ a Fe3+ segundo MnO4^- + 5 Fe2+ + 8 H+ -> Mn2+ + 5 Fe3+ + 4 H2O. Quantos milimols de Fe2+ reagem?`,
            value: mmolFe,
            explanation: `n(MnO4^-) = 0,0200 × ${V} = ${decimal(nMn)} mmol. Como 1 mol de MnO4^- consome 5 mol de Fe2+, n(Fe2+) = 5 × ${decimal(nMn)} = ${decimal(mmolFe)} mmol.`,
          }];
        },
      }),
    S(`${P}-volumetria-precipitacao`, 'Volumetria de precipitação',
      'Reconhecer os métodos argentométricos e o produto de solubilidade.',
      361, [`${P}-volumetria-redox`], [
        ['Precipitação quantitativa', 'formação de composto pouco solúvel que representa estequiometricamente o analito', 'dissolução completa do analito antes de qualquer medida'],
        ['Método de Mohr', 'titulação de haletos com nitrato de prata usando cromato como indicador em meio neutro', 'titulação redox com permanganato em meio ácido'],
        ['Método de Volhard', 'determinação do excesso de prata por titulação com tiocianato em meio ácido, com indicador férrico', 'titulação direta de haletos com prata sem indicador'],
        ['Produto de solubilidade', 'produto das concentrações molares dos íons, elevadas aos coeficientes estequiométricos, no equilíbrio com o precipitado', 'razão entre a concentração do precipitado sólido e a dos íons dissolvidos'],
      ]),
    S(`${P}-complexometria-edta`, 'Complexometria com EDTA',
      'Aplicar titulações complexométricas com EDTA.',
      371, [`${P}-volumetria-precipitacao`], [
        ['EDTA', 'ligante hexadentado que forma complexos 1:1 com a maioria dos íons metálicos', 'ligante monodentado que forma complexos de proporção variável com metais'],
        ['Constante de formação', 'constante de equilíbrio da associação entre o metal e o ligante', 'constante do produto de solubilidade do precipitado metálico'],
        ['Dureza da água', 'teor de cálcio e magnésio expresso em mg/L de CaCO3', 'concentração de cloreto de sódio dissolvida na água'],
        ['Indicador metalocrômico', 'corante que muda de cor quando o EDTA sequestra o metal no ponto final', 'indicador ácido-base cuja cor depende apenas do pH'],
      ], {
        formulas: ['$c_{Ca} V_{Ca} = c_{EDTA} V_{EDTA}$ para o complexo 1:1'],
        apps: ({ pick, decimal }) => {
          const Ve = pick([10, 20, 25]);
          const Va = pick([25, 50]);
          const ca = Math.round((0.01 * Ve / Va) * 1000) / 1000;
          return [{
            type: 'numeric',
            statement: `Na determinação de Ca2+ com EDTA 0,0100 mol/L, ${Va} mL de amostra consumiram ${Ve} mL do titulante. Qual é a concentração de Ca2+, em mol/L?`,
            value: ca,
            explanation: `O complexo é 1:1, então c_a V_a = c_e V_e, logo c_a = 0,0100 × ${Ve} / ${Va} = ${decimal(ca)} mol/L.`,
          }];
        },
      }),
    S(`${P}-gravimetria`, 'Gravimetria',
      'Executar e calcular análises gravimétricas por pesagem.',
      381, [`${P}-complexometria-edta`], [
        ['Forma de precipitação', 'composto pouco solúvel que carreia o analito de modo seletivo', 'forma pesada final, obrigatoriamente idêntica ao precipitado filtrado'],
        ['Forma de pesagem', 'sólido puro, estável e de composição definida que é pesado no cálculo final', 'precipitado úmido ainda sobre o papel de filtro'],
        ['Digestão do precipitado', 'aquecimento do precipitado na solução-mãe para crescer partículas e reduzir impurezas', 'dissolução total do precipitado antes da filtração'],
        ['Fator gravimétrico', 'razão entre a massa molar do analito e a da forma de pesagem, corrigida pela estequiometria', 'massa do cadinho vazio após a calcinação'],
      ], {
        apps: ({ randint, pick, decimal }) => {
          const m = randint(2, 8) / 10;
          const f = pick([0.125, 0.25, 0.5]);
          const ma = Math.round(m * f * 1000) / 1000;
          return [{
            type: 'numeric',
            statement: `Uma análise gravimétrica rendeu ${decimal(m)} g da forma de pesagem. Se o fator gravimétrico é ${decimal(f)}, qual é a massa do analito, em g?`,
            value: ma,
            explanation: `m(analito) = m(forma de pesagem) × fator gravimétrico = ${decimal(m)} × ${decimal(f)} = ${decimal(ma)} g.`,
          }];
        },
      }),
    S(`${P}-branco-e-controle`, 'Branco analítico e controle de qualidade',
      'Usar brancos, materiais de referência e recuperação no controle de resultados.',
      391, [`${P}-gravimetria`], [
        ['Branco analítico', 'medida obtida com todos os reagentes e etapas, exceto o analito', 'amostra real medida sem passar pela digestão'],
        ['Branco de campo', 'amostra coletada onde não há a fonte estudada, para avaliar contaminação de coleta e transporte', 'reagente puro medido depois da digestão no laboratório'],
        ['Material de referência certificado', 'material com concentração atribuída e incerteza rastreável, usado para controlar a exatidão', 'amostra interna sem valor atribuído usada apenas para repetibilidade'],
        ['Recuperação', 'porcentagem do analito adicionado que é medido após todo o procedimento', 'razão entre o valor medido e o volume final da solução'],
      ]),
    S(`${P}-validacao-de-metodos`, 'Validação de métodos analíticos',
      'Distinguir os parâmetros de validação de um método.',
      401, [`${P}-branco-e-controle`], [
        ['Exatidão', 'grau de concordância entre o resultado e o valor de referência', 'dispersão dos resultados repetidos em torno da média'],
        ['Precisão', 'grau de concordância entre medidas repetidas do mesmo material', 'diferença constante entre o resultado e o valor verdadeiro'],
        ['Limite de detecção', 'menor concentração distinguível do branco com dado nível de confiança', 'menor concentração quantificável com exatidão e precisão aceitáveis'],
        ['Seletividade', 'capacidade de medir o analito sem interferência de outras espécies da matriz', 'capacidade de manter o resultado quando muda o operador'],
      ], {
        formulas: ['$LD = 3,3\\sigma/S$', '$LQ = 10\\sigma/S$'],
      }),
    S(`${P}-tratamento-de-dados`, 'Tratamento estatístico de dados analíticos',
      'Aplicar testes estatísticos e regressão a resultados analíticos.',
      411, [`${P}-validacao-de-metodos`], [
        ['Teste t', 'teste que compara médias usando a dispersão e o tamanho das amostras', 'teste que compara variâncias de dois conjuntos'],
        ['Teste F', 'teste que compara as variâncias de dois conjuntos de medidas', 'teste que compara médias de dois laboratórios'],
        ['Teste Q de Dixon', 'teste para decidir se um valor extremo pode ser rejeitado', 'teste que avalia a normalidade de toda a distribuição'],
        ['Regressão linear', 'ajuste da reta de calibração pelo método dos mínimos quadrados', 'reta obtida ligando-se o primeiro e o último ponto da curva'],
      ]),
  ],
};
