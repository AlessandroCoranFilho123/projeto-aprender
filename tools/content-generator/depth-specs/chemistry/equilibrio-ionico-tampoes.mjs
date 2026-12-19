// Spec do tema Equilíbrio iônico, tampões e titulações.
export default {
  discipline: 'chemistry',
  subject: 'equilibrio-ionico-tampoes',
  orderIndex: 18,
  title: 'Equilíbrio iônico, tampões e titulações',
  description: 'Ionização e dissociação, Ka, Kb e Kw, pH de ácidos e bases fracos, hidrólise de sais, indicadores, soluções tampão, titulações ácido-base, curvas de titulação e produto de solubilidade.',
  context: 'Este tema aprofunda o comportamento ácido-base em solução e os métodos de medir concentrações.',
  resources: [
    { title: 'Wikipédia — Equilíbrio químico', url: 'https://pt.wikipedia.org/wiki/Equil%C3%ADbrio_qu%C3%ADmico', kind: 'article' },
    { title: 'Wikipédia — Titulação', url: 'https://pt.wikipedia.org/wiki/Titula%C3%A7%C3%A3o', kind: 'article' },
  ],
  skills: [
    {
      id: 'qui-equilibrio-ionico-tampoes-ionizacao',
      name: 'Ionização e dissociação',
      description: 'Distinguir ionização de dissociação e interpretar grau de ionização e eletrólitos fortes.',
      order: 101,
      prerequisites: [],
      concepts: [
        ['Ionização', 'separação de íons a partir de molécula covalente, como HCl -> H+ + Cl-', 'união de íons para formar uma molécula'],
        ['Dissociação', 'separação de íons já existentes no composto iônico, como NaCl -> Na+ + Cl-', 'quebra de uma molécula covalente em átomos neutros'],
        ['Grau de ionização (α)', 'fração das moléculas que se ionizam, de 0 a 1', 'número absoluto de moléculas ionizadas, sem fração'],
        ['Eletrólito forte', 'ioniza-se totalmente, com α próximo de 100%, como o HCl', 'ioniza-se muito pouco, com α próximo de 1%, como o HCl'],
      ],
    },
    {
      id: 'qui-equilibrio-ionico-tampoes-ka-kb-kw',
      name: 'Ka, Kb e Kw',
      description: 'Escrever e relacionar as constantes de ionização de ácidos, bases e água.',
      order: 102,
      prerequisites: ['qui-equilibrio-ionico-tampoes-ionizacao'],
      concepts: [
        ['Ka', 'constante de ionização de um ácido, dada por [H+][A-]/[HA]', 'constante que mede a massa molar do ácido'],
        ['Kb', 'constante de ionização de uma base, dada por [BH+][OH-]/[B]', 'constante que mede a concentração inicial da base'],
        ['Kw', 'produto iônico da água, igual a 10^-14 a 25 °C', 'constante igual a 1 em qualquer temperatura'],
        ['Relação Ka · Kb = Kw', 'para um par ácido-base conjugado, o produto das constantes vale Kw', 'para um par conjugado, as constantes são independentes entre si'],
      ],
    },
    {
      id: 'qui-equilibrio-ionico-tampoes-ph-poh',
      name: 'pH e pOH',
      description: 'Calcular pH, pOH e concentrações de H+ e OH- em soluções aquosas.',
      order: 103,
      prerequisites: ['qui-equilibrio-ionico-tampoes-ka-kb-kw'],
      concepts: [
        ['pH', 'medida de acidez dada por -log[H+]', 'medida de acidez dada por log[H+]'],
        ['pOH', 'medida de basicidade dada por -log[OH-]', 'medida de basicidade dada por log[OH-]'],
        ['Relação pH + pOH = 14', 'vale a 25 °C para soluções aquosas', 'vale em qualquer temperatura e em qualquer solvente'],
        ['pH neutro', 'vale 7 a 25 °C, quando [H+] = [OH-]', 'vale 0 em qualquer solução neutra'],
      ],
      apps: ({ randint }) => {
        const x = randint(1, 6);
        const h = Math.pow(10, -x);
        return [{
          type: 'numeric',
          statement: `Uma solução tem [H+] = 10^-${x} mol/L. Qual é o pH (responda apenas com o número)?`,
          value: Math.round(-Math.log10(h)),
          explanation: `pH = -log[H+] = -log(10^-${x}) = ${x}.`,
        }];
      },
    },
    {
      id: 'qui-equilibrio-ionico-tampoes-ph-fracos',
      name: 'pH de ácidos e bases fracos',
      description: 'Aplicar aproximações para calcular o pH de ácidos e bases fracos.',
      order: 104,
      prerequisites: ['qui-equilibrio-ionico-tampoes-ph-poh'],
      concepts: [
        ['Ácido fraco', 'ioniza-se parcialmente e tem pH maior que o de um ácido forte de mesma concentração', 'ioniza-se totalmente como o HCl'],
        ['Base fraca', 'dissocia-se parcialmente, como a amônia', 'dissocia-se totalmente como o NaOH'],
        ['Aproximação para ácido fraco', 'para ácidos fracos, [H+] é a raiz de Ka vezes a concentração inicial', 'para ácidos fracos, [H+] é igual à concentração inicial do ácido'],
        ['Cálculo de pH de base fraca', 'usa Kb para obter [OH-] e depois pOH e pH', 'usa Ka diretamente como se fosse um ácido'],
      ],
      apps: ({ randint }) => {
        const ph = randint(2, 12);
        return [{
          type: 'numeric',
          statement: `Uma solução aquosa a 25 °C tem pH = ${ph}. Qual é o pOH (responda apenas com o número)?`,
          value: 14 - ph,
          explanation: `pH + pOH = 14, logo pOH = 14 - ${ph} = ${14 - ph}.`,
        }];
      },
    },
    {
      id: 'qui-equilibrio-ionico-tampoes-hidrolise-sais',
      name: 'Hidrólise de sais',
      description: 'Prever o caráter ácido, básico ou neutro de soluções salinas.',
      order: 105,
      prerequisites: ['qui-equilibrio-ionico-tampoes-ph-fracos'],
      concepts: [
        ['Sal de ácido forte e base forte', 'solução neutra, como NaCl', 'solução básica, pois o sódio é básico'],
        ['Sal de ácido forte e base fraca', 'solução ácida, como NH4Cl', 'solução básica, pois o cloreto é básico'],
        ['Sal de ácido fraco e base forte', 'solução básica, como acetato de sódio', 'solução ácida, pois o sódio é ácido'],
        ['Hidrólise', 'reação de íons do sal com a água, alterando o pH', 'reação do sal com ele mesmo, sem água'],
      ],
    },
    {
      id: 'qui-equilibrio-ionico-tampoes-indicadores',
      name: 'Indicadores ácido-base',
      description: 'Interpretar indicadores como fenolftaleína e tornassol e suas faixas de viragem.',
      order: 106,
      prerequisites: ['qui-equilibrio-ionico-tampoes-hidrolise-sais'],
      concepts: [
        ['Indicador ácido-base', 'substância que muda de cor conforme o pH', 'substância que muda de cor apenas com a temperatura'],
        ['Fenolftaleína', 'incolor em meio ácido e rosa em meio básico', 'rosa em meio ácido e incolor em meio básico'],
        ['Tornassol', 'vermelho em meio ácido e azul em meio básico', 'azul em meio ácido e vermelho em meio básico'],
        ['Faixa de viragem', 'intervalo de pH em que o indicador muda de cor', 'pH exato único em que o indicador muda de cor'],
      ],
    },
    {
      id: 'qui-equilibrio-ionico-tampoes-solucao-tampao',
      name: 'Solução tampão',
      description: 'Explicar composição, funcionamento, capacidade e faixa de uma solução tampão.',
      order: 201,
      prerequisites: ['qui-equilibrio-ionico-tampoes-indicadores'],
      concepts: [
        ['Solução tampão', 'resiste a variações de pH ao adicionar ácidos ou bases', 'solução que nunca muda de pH em nenhuma condição'],
        ['Composição do tampão', 'ácido fraco com sua base conjugada, ou base fraca com seu ácido conjugado', 'ácido forte com sua base conjugada'],
        ['Capacidade tamponante', 'é maior quando as concentrações do par são altas e próximas', 'é maior quando há excesso de ácido forte'],
        ['Faixa tamponante', 'região de pH em torno de pKa ± 1', 'toda a escala de pH, de 0 a 14'],
      ],
    },
    {
      id: 'qui-equilibrio-ionico-tampoes-calculo-tampao',
      name: 'Cálculo de tampão',
      description: 'Aplicar a equação de Henderson-Hasselbalch ao pH de tampões.',
      order: 202,
      prerequisites: ['qui-equilibrio-ionico-tampoes-solucao-tampao'],
      concepts: [
        ['Equação de Henderson-Hasselbalch', 'pH = pKa + log([A-]/[HA])', 'pH = pKa - log([A-]/[HA])'],
        ['pKa', 'valor de -log(Ka), que indica a força do ácido', 'valor de log(Ka), sempre negativo'],
        ['Tampão equimolar', 'quando as concentrações são iguais, pH = pKa', 'quando as concentrações são iguais, pH = 7 sempre'],
      ],
      apps: ({ randint, pick }) => {
        const pka = randint(3, 6);
        const ratio = pick([1, 10, 0.1]);
        const ph = pka + Math.log10(ratio);
        const ratioText = ratio === 0.1 ? '0,1' : String(ratio);
        return [{
          type: 'numeric',
          statement: `Um tampão tem pKa = ${pka} e razão [base conjugada]/[ácido] = ${ratioText}. Qual é o pH (responda apenas com o número)?`,
          value: ph,
          explanation: `pH = pKa + log(razão) = ${pka} + log(${ratioText}) = ${pka} + (${Math.log10(ratio)}) = ${ph}.`,
        }];
      },
    },
    {
      id: 'qui-equilibrio-ionico-tampoes-titulacao-conceito',
      name: 'Titulação: conceito',
      description: 'Descrever a titulação, seus componentes e a diferença entre ponto final e equivalência.',
      order: 203,
      prerequisites: ['qui-equilibrio-ionico-tampoes-calculo-tampao'],
      concepts: [
        ['Titulação', 'determina a concentração de uma solução adicionando outra de concentração conhecida', 'determina a massa molar do titulante por gravimetria'],
        ['Titulante e titulado', 'titulante é a solução de concentração conhecida; titulado é a de concentração desconhecida', 'titulante é a solução desconhecida e titulado é a conhecida'],
        ['Ponto de equivalência', 'momento em que os mols de titulante reagiram totalmente com os do titulado', 'momento em que o indicador muda de cor por acaso'],
        ['Ponto final', 'observado pela mudança de cor do indicador, próximo do ponto de equivalência', 'é sempre exatamente igual ao ponto de equivalência'],
      ],
    },
    {
      id: 'qui-equilibrio-ionico-tampoes-titulacao-calculos',
      name: 'Cálculos de titulação',
      description: 'Usar C1V1 = C2V2 e proporções estequiométricas em titulações.',
      order: 204,
      prerequisites: ['qui-equilibrio-ionico-tampoes-titulacao-conceito'],
      concepts: [
        ['Fórmula C1V1 = C2V2', 'para ácido e base com proporção 1:1, vale a relação de concentrações e volumes', 'vale C1 + V1 = C2 + V2 em qualquer titulação'],
        ['Titulação de H2SO4 com NaOH', 'a proporção é 1:2, pois o ácido libera dois H+', 'a proporção é 1:1, pois qualquer ácido tem um H+'],
        ['Uso de mols na titulação', 'o número de mols do ácido é o da base dividido pela proporção estequiométrica', 'o número de mols do ácido é sempre igual ao da base, independentemente da proporção'],
      ],
      apps: ({ randint, pick, decimal }) => {
        const c2 = pick([0.1, 0.2]);
        const v2 = randint(1, 4) * 10;
        const v1 = pick([20, 25, 50]);
        const c1 = (c2 * v2) / v1;
        return [{
          type: 'numeric',
          statement: `Na titulação de ${v1} mL de solução de HCl, gastaram-se ${v2} mL de NaOH ${decimal(c2)} mol/L. Qual é a concentração do HCl em mol/L (responda apenas com o número)?`,
          value: c1,
          explanation: `Proporção 1:1, logo C1V1 = C2V2: C1 = (${decimal(c2)} × ${v2}) / ${v1} = ${decimal(c1)} mol/L.`,
        }];
      },
    },
    {
      id: 'qui-equilibrio-ionico-tampoes-curvas-titulacao',
      name: 'Curvas de titulação',
      description: 'Interpretar regiões, salto de pH e ponto de equivalência nas curvas de titulação.',
      order: 205,
      prerequisites: ['qui-equilibrio-ionico-tampoes-titulacao-calculos'],
      concepts: [
        ['Curva de titulação', 'gráfico de pH em função do volume de titulante adicionado', 'gráfico de volume em função da massa de titulante'],
        ['Região tamponada da curva', 'trecho em que o pH varia lentamente antes do ponto de equivalência', 'trecho em que o pH varia instantaneamente'],
        ['Salto de pH', 'variação brusca do pH próximo ao ponto de equivalência', 'variação suave de pH ao longo de toda a curva'],
        ['Titulação de ácido forte com base forte', 'ponto de equivalência em pH 7', 'ponto de equivalência sempre em pH 2'],
      ],
    },
    {
      id: 'qui-equilibrio-ionico-tampoes-ponto-equivalencia',
      name: 'Ponto de equivalência e indicadores',
      description: 'Escolher indicador adequado e prever o pH no ponto de equivalência.',
      order: 206,
      prerequisites: ['qui-equilibrio-ionico-tampoes-curvas-titulacao'],
      concepts: [
        ['Escolha do indicador', 'o indicador deve virar dentro do salto de pH da titulação', 'qualquer indicador serve em qualquer titulação'],
        ['Equivalência de ácido fraco com base forte', 'pH maior que 7 no ponto de equivalência, pois o sal formado é básico', 'pH igual a 7 no ponto de equivalência'],
        ['Equivalência de base fraca com ácido forte', 'pH menor que 7 no ponto de equivalência, pois o sal formado é ácido', 'pH maior que 7 no ponto de equivalência'],
      ],
    },
    {
      id: 'qui-equilibrio-ionico-tampoes-kps',
      name: 'Produto de solubilidade (Kps)',
      description: 'Escrever a expressão de Kps, calcular solubilidade e prever precipitação.',
      order: 207,
      prerequisites: ['qui-equilibrio-ionico-tampoes-ponto-equivalencia'],
      concepts: [
        ['Produto de solubilidade (Kps)', 'produto das concentrações dos íons elevadas aos coeficientes, em solução saturada', 'soma das concentrações dos íons em solução insaturada'],
        ['Solubilidade (s)', 'concentração máxima de sal dissolvido, em mol por litro', 'massa do precipitado existente no fundo'],
        ['Kps e precipitação', 'ocorre precipitação quando o produto iônico supera o Kps', 'ocorre precipitação quando o produto iônico é menor que o Kps'],
        ['Efeito do íon comum', 'a solubilidade diminui na presença de um dos íons', 'a solubilidade aumenta na presença de um dos íons'],
      ],
      apps: ({ pick, decimal }) => {
        const base = pick([4, 9, 16]);
        const kps = base * 1e-4;
        const s = Math.sqrt(kps);
        return [{
          type: 'numeric',
          statement: `Um sal do tipo 1:1 tem Kps = ${base} × 10^-4. Qual é a solubilidade em mol/L (responda apenas com o número)?`,
          value: s,
          explanation: `Kps = s², logo s = raiz(${base} × 10^-4) = ${decimal(s)} mol/L.`,
        }];
      },
    },
    {
      id: 'qui-equilibrio-ionico-tampoes-tampao-sanguineo',
      name: 'Tampão sanguíneo',
      description: 'Explicar o tampão bicarbonato, acidose, alcalose e regulação respiratória.',
      order: 208,
      prerequisites: ['qui-equilibrio-ionico-tampoes-kps'],
      concepts: [
        ['Tampão bicarbonato', 'o par H2CO3/HCO3- mantém o pH sanguíneo em torno de 7,4', 'o par HCl/NaCl mantém o pH sanguíneo em 7,4'],
        ['Acidose', 'excesso de ácidos reduz o pH sanguíneo abaixo do normal', 'excesso de ácidos eleva o pH sanguíneo'],
        ['Alcalose', 'excesso de bases eleva o pH sanguíneo acima do normal', 'excesso de bases reduz o pH sanguíneo'],
        ['Regulação respiratória', 'a respiração ajusta o CO2 e, com ele, o equilíbrio do bicarbonato', 'a respiração não influencia o pH do sangue'],
      ],
    },
    {
      id: 'qui-equilibrio-ionico-tampoes-problemas-sais',
      name: 'Problemas com sais',
      description: 'Justificar o pH de soluções salinas e comparar soluções pela força do ácido formador.',
      order: 209,
      prerequisites: ['qui-equilibrio-ionico-tampoes-tampao-sanguineo'],
      concepts: [
        ['Acetato de sódio', 'solução básica porque o acetato hidrolisa formando OH-', 'solução ácida porque o sódio libera H+'],
        ['Cloreto de amônio', 'solução ácida porque o amônio hidrolisa formando H+', 'solução neutra porque o cloreto é neutro'],
        ['Comparação de pH de sais', 'quanto maior o pKa do ácido formador do ânion, mais básica é a solução do sal', 'quanto menor o pKa do ácido formador, mais básica é a solução do sal'],
      ],
    },
  ],
};
