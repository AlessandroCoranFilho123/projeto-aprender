export default {
  discipline: 'physics',
  subject: 'ondas-e-optica-fisica',
  orderIndex: 29,
  title: 'Ondas e óptica física',
  description: 'Trilha universitária de ondas e óptica física: superposição, equação de onda, polarização, meios anisotrópicos, coerência, difração de Fraunhofer e Fresnel, redes, lasers, feixes gaussianos, interferômetros, dispersão, óptica não linear, espalhamento e óptica de Fourier.',
  context: 'Este tema trata a luz como onda, cobrindo polarização, interferência, difração, coerência e óptica moderna aplicada.',
  resources: [
    { title: 'Wikipédia — Óptica', url: 'https://pt.wikipedia.org/wiki/%C3%93ptica', kind: 'article' },
  ],
  skills: [
    {
      id: 'fis-ondas-e-optica-fisica-superposicao-e-interferencia',
      name: 'Superposição e interferência',
      description: 'Calcular interferência de duas ondas e diferenças de fase.',
      order: 201,
      prerequisites: [],
      concepts: [
        ['Princípio da superposição', 'o campo resultante é a soma dos campos de cada onda', 'a intensidade resultante é sempre a soma das intensidades'],
        ['Interferência construtiva', 'ocorre quando as ondas chegam em fase e a amplitude resultante é máxima', 'ocorre quando as ondas chegam com diferença de fase de meia volta'],
        ['Interferência destrutiva', 'ocorre quando as ondas chegam em oposição de fase e a amplitude resultante é mínima', 'ocorre quando as ondas têm a mesma polarização e a mesma fase'],
        ['Diferença de caminho', 'diferença de percurso que gera a diferença de fase entre duas ondas', 'distância entre as fontes medida no instante inicial'],
      ],
      formulas: ['$I = I_1 + I_2 + 2\\sqrt{I_1 I_2}\\cos\\delta$', '$\\delta = \\frac{2\\pi}{\\lambda}\\Delta x$'],
      apps: ({ randint }) => {
        const n = randint(1, 7);
        const delta = 45 * n;
        return [{
          type: 'numeric',
          statement: `Duas ondas coerentes têm diferença de caminho $\\Delta x = \\frac{${n}}{8}\\lambda$. Calcule a diferença de fase em graus.`,
          value: delta,
          explanation: `$\\delta = \\frac{360^\\circ}{\\lambda} \\cdot \\frac{${n}}{8}\\lambda = ${delta}^\\circ$.`,
        }];
      },
    },
    {
      id: 'fis-ondas-e-optica-fisica-equacao-de-onda',
      name: 'Equação de onda',
      description: 'Resolver ondas harmônicas e usar velocidade de fase.',
      order: 202,
      prerequisites: ['fis-ondas-e-optica-fisica-superposicao-e-interferencia'],
      concepts: [
        ['Equação de onda', 'equação diferencial linear de segunda ordem que descreve ondas', 'equação que descreve apenas ondas estacionárias'],
        ['Velocidade de fase', 'razão entre frequência angular e número de onda', 'velocidade de deslocamento máximo das partículas do meio'],
        ['Solução harmônica', 'combinação de senos e cossenos que satisfaz a equação de onda', 'soma de exponenciais que crescem sem limite no meio'],
      ],
      formulas: ['$\\frac{\\partial^2 y}{\\partial x^2} = \\frac{1}{v^2}\\frac{\\partial^2 y}{\\partial t^2}$', '$v = \\frac{\\omega}{k}$'],
      apps: ({ randint }) => {
        const l = randint(1, 5);
        const f = randint(2, 10) * 10;
        return [{
          type: 'numeric',
          statement: `Uma onda tem comprimento de onda $\\lambda = ${l}$ m e frequência $f = ${f}$ Hz. Calcule a velocidade de fase em m/s.`,
          value: l * f,
          explanation: `$v = \\lambda f = ${l} \\cdot ${f} = ${l * f}$ m/s.`,
        }];
      },
    },
    {
      id: 'fis-ondas-e-optica-fisica-polarizacao',
      name: 'Polarização',
      description: 'Analisar polarização linear e circular e aplicar a lei de Malus.',
      order: 301,
      prerequisites: ['fis-ondas-e-optica-fisica-equacao-de-onda'],
      concepts: [
        ['Polarização linear', 'campo elétrico oscila em um único plano', 'campo elétrico gira descrevendo uma elipse'],
        ['Lei de Malus', 'intensidade transmitida por analisador é $I_0 \\cos^2\\theta$', 'intensidade transmitida independente do ângulo entre polarizadores'],
        ['Polarização circular', 'extremidade do vetor campo elétrico descreve um círculo', 'campo elétrico oscila em fase em duas direções perpendiculares'],
        ['Ângulo de Brewster', 'ângulo de incidência em que a luz refletida é totalmente polarizada', 'ângulo em que toda a luz é absorvida pelo dielétrico'],
      ],
      formulas: ['$I = I_0 \\cos^2\\theta$', '$\\tan\\theta_B = \\frac{n_2}{n_1}$'],
      apps: ({ pick }) => {
        const theta = pick([0, 30, 45, 60, 90]);
        const i = Math.round(100 * Math.cos((theta * Math.PI) / 180) ** 2);
        return [{
          type: 'numeric',
          statement: `Luz de intensidade $I_0 = 100$ W/m² incide em um analisador com eixo a $\\theta = ${theta}^\\circ$ da polarização. Calcule a intensidade transmitida em W/m².`,
          value: i,
          explanation: `$I = I_0 \\cos^2\\theta = 100 \\cdot \\cos^2(${theta}^\\circ) = ${i}$ W/m².`,
        }];
      },
    },
    {
      id: 'fis-ondas-e-optica-fisica-meios-anisotropicos-e-birrefringencia',
      name: 'Meios anisotrópicos e birrefringência',
      description: 'Interpretar eixo óptico, birrefringência e lâminas de retardo.',
      order: 302,
      prerequisites: ['fis-ondas-e-optica-fisica-polarizacao'],
      concepts: [
        ['Birrefringência', 'dois índices de refração distintos para direções de polarização diferentes', 'índice de refração igual em todas as direções do cristal'],
        ['Eixo óptico', 'direção em que os dois modos de propagação têm a mesma velocidade', 'direção em que a luz é sempre absorvida'],
        ['Lâmina de meia onda', 'lâmina que introduz diferença de fase de $\\pi$ entre os modos', 'lâmina que introduz diferença de fase de $2\\pi$ entre os modos'],
      ],
      formulas: ['$\\Delta \\phi = \\frac{2\\pi}{\\lambda}(n_e - n_o)d$'],
      apps: ({ pick }) => {
        const dn = pick([0.01, 0.005]);
        const d = (500 / (2 * dn)) / 1000;
        return [{
          type: 'numeric',
          statement: `Uma lâmina de meia onda para $\\lambda = 500$ nm tem birrefringência $\\Delta n = ${String(dn).replace('.', ',')}$. Calcule sua espessura $d$ em micrômetros.`,
          value: d,
          explanation: `$d = \\frac{\\lambda}{2\\Delta n} = \\frac{500\\; nm}{2 \\cdot ${String(dn).replace('.', ',')}} = ${d}$ $\\mu$m.`,
        }];
      },
    },
    {
      id: 'fis-ondas-e-optica-fisica-interferencia-e-coerencia',
      name: 'Interferência e coerência',
      description: 'Relacionar coerência temporal e espacial à visibilidade das franjas.',
      order: 303,
      prerequisites: ['fis-ondas-e-optica-fisica-meios-anisotropicos-e-birrefringencia'],
      concepts: [
        ['Coerência temporal', 'correlação de fase da onda consigo mesma em tempos diferentes', 'capacidade de a onda manter a mesma direção de propagação'],
        ['Coerência espacial', 'correlação de fase entre pontos diferentes da frente de onda', 'correlação entre instantes diferentes no mesmo ponto'],
        ['Comprimento de coerência', 'distância em que a defasagem aleatória degrada a interferência', 'distância total percorrida pela luz desde a fonte'],
        ['Visibilidade de franjas', 'razão de contraste entre máximo e mínimo das franjas', 'frequência espacial das franjas'],
      ],
      formulas: ['$L_c \\approx c \\tau_c$', '$V = \\frac{I_{max} - I_{min}}{I_{max} + I_{min}}$'],
    },
    {
      id: 'fis-ondas-e-optica-fisica-difracao-de-fraunhofer',
      name: 'Difração de Fraunhofer',
      description: 'Aplicar a difração de campo distante a fendas simples e aberturas.',
      order: 304,
      prerequisites: ['fis-ondas-e-optica-fisica-interferencia-e-coerencia'],
      concepts: [
        ['Difração de Fraunhofer', 'difração de campo distante em que a onda incidente é aproximadamente plana', 'difração de campo próximo com obstáculo na frente da lente'],
        ['Mínimos de fenda simples', 'condição $a \\sin\\theta = m\\lambda$ para mínimos de intensidade, com $m$ inteiro não nulo', 'condição $a \\sin\\theta = (m+1/2)\\lambda$ para mínimos'],
        ['Largura do máximo central', 'largura angular inversamente proporcional à largura da fenda', 'largura angular proporcional à largura da fenda'],
      ],
      formulas: ['$a \\sin\\theta = m\\lambda$', '$I(\\theta) = I_0 \\left(\\frac{\\sin\\beta}{\\beta}\\right)^2$'],
    },
    {
      id: 'fis-ondas-e-optica-fisica-difracao-de-fresnel',
      name: 'Difração de Fresnel',
      description: 'Descrever difração de campo próximo e zonas de Fresnel.',
      order: 305,
      prerequisites: ['fis-ondas-e-optica-fisica-difracao-de-fraunhofer'],
      concepts: [
        ['Difração de Fresnel', 'difração de campo próximo em que a curvatura da frente de onda não é desprezível', 'difração em que raios são paralelos e a frente de onda é plana'],
        ['Zonas de Fresnel', 'regiões anulares que contribuem alternadamente em fase e em oposição', 'regiões circulares em que a amplitude é sempre máxima'],
        ['Integral de difração', 'integral sobre a abertura com fator de fase quadrático na aproximação parabólica', 'produto simples da abertura pela distância de observação'],
      ],
      formulas: ['$U(P) \\propto \\int_{abertura} e^{i k \\frac{(x-x_P)^2 + (y-y_P)^2}{2z}} dx\\,dy$'],
    },
    {
      id: 'fis-ondas-e-optica-fisica-redes-de-difracao',
      name: 'Redes de difração',
      description: 'Calcular máximos e poder resolvente de redes.',
      order: 306,
      prerequisites: ['fis-ondas-e-optica-fisica-difracao-de-fresnel'],
      concepts: [
        ['Rede de difração', 'estrutura periódica que separa comprimentos de onda por interferência', 'lâmina que absorve todos os comprimentos de onda exceto um'],
        ['Equação da rede', '$d \\sin\\theta = m\\lambda$ para máximos principais', '$d \\cos\\theta = m\\lambda$ para máximos principais'],
        ['Poder resolvente', '$R = mN$ cresce com a ordem e o número de fendas iluminadas', 'resolução independente do número de fendas'],
      ],
      formulas: ['$d \\sin\\theta = m\\lambda$', '$R = \\frac{\\lambda}{\\Delta \\lambda} = mN$'],
      apps: ({ randint }) => {
        const m = randint(1, 4);
        const n = randint(100, 900) * 10;
        return [{
          type: 'numeric',
          statement: `Uma rede tem $N = ${n}$ fendas iluminadas e opera na ordem $m = ${m}$. Calcule o poder resolvente $R$.`,
          value: m * n,
          explanation: `$R = mN = ${m} \\cdot ${n} = ${m * n}$.`,
        }];
      },
    },
    {
      id: 'fis-ondas-e-optica-fisica-lasers',
      name: 'Lasers',
      description: 'Explicar emissão estimulada, inversão de população e cavidade ressonante.',
      order: 307,
      prerequisites: ['fis-ondas-e-optica-fisica-redes-de-difracao'],
      concepts: [
        ['Emissão estimulada', 'fóton incide e estimula a emissão de outro fóton em fase', 'absorção de fóton que reduz a ocupação do estado excitado'],
        ['Inversão de população', 'ocupação maior no nível superior que no inferior, necessária para ganho', 'equilíbrio térmico com ocupação maior no nível inferior'],
        ['Cavidade ressonante', 'conjunto de espelhos que seleciona modos e realimenta o ganho', 'meio amplificador que dispensa espelhos'],
      ],
      apps: ({ pick }) => {
        const lambda = pick([620, 248, 310, 1240]);
        const e = 1240 / lambda;
        return [{
          type: 'numeric',
          statement: `Um fóton tem comprimento de onda $\\lambda = ${lambda}$ nm. Com $hc = 1240$ eV nm, calcule sua energia em eV.`,
          value: e,
          explanation: `$E = \\frac{hc}{\\lambda} = \\frac{1240}{${lambda}} = ${e}$ eV.`,
        }];
      },
    },
    {
      id: 'fis-ondas-e-optica-fisica-feixes-gaussianos',
      name: 'Feixes gaussianos',
      description: 'Caracterizar cintura, divergência e propagação de feixes gaussianos.',
      order: 308,
      prerequisites: ['fis-ondas-e-optica-fisica-lasers'],
      concepts: [
        ['Feixe gaussiano', 'perfil transversal de intensidade gaussiano com cintura $w_0$', 'feixe de intensidade uniforme na seção transversal'],
        ['Cintura do feixe', 'raio em que a intensidade cai a $1/e^2$ do máximo no foco', 'distância total percorrida pelo feixe'],
        ['Divergência do feixe', 'abertura angular inversamente proporcional à cintura', 'abertura angular proporcional à cintura'],
      ],
      formulas: ['$\\theta \\approx \\frac{\\lambda}{\\pi w_0}$'],
    },
    {
      id: 'fis-ondas-e-optica-fisica-interferometros',
      name: 'Interferômetros',
      description: 'Interpretar Michelson e Mach–Zehnder e contar franjas.',
      order: 309,
      prerequisites: ['fis-ondas-e-optica-fisica-feixes-gaussianos'],
      concepts: [
        ['Interferômetro de Michelson', 'divisão em dois braços com recombinação que produz franjas sensíveis à diferença de caminho', 'dispositivo que mede apenas a intensidade absoluta da fonte'],
        ['Interferômetro de Mach–Zehnder', 'dois caminhos separados espacialmente em configuração de dois divisores', 'cavidade ressonante com um único espelho'],
        ['Franjas de igual espessura', 'franjas localizadas formadas por diferença de caminho devida à espessura do filme', 'franjas formadas pela polarização da luz'],
      ],
      formulas: ['$\\Delta x = 2 d \\cos\\theta$'],
      apps: ({ randint }) => {
        const k = randint(2, 10);
        const d = 250 * k;
        return [{
          type: 'numeric',
          statement: `No interferômetro de Michelson, um espelho se desloca $d = ${d}$ nm com $\\lambda = 500$ nm. Quantas franjas passam por um ponto fixo?`,
          value: k,
          explanation: `$N = \\frac{2d}{\\lambda} = \\frac{2 \\cdot ${d}}{500} = ${k}$ franjas.`,
        }];
      },
    },
    {
      id: 'fis-ondas-e-optica-fisica-velocidade-de-grupo-e-dispersao',
      name: 'Velocidade de grupo e dispersão',
      description: 'Distinguir velocidade de fase e de grupo a partir da relação de dispersão.',
      order: 310,
      prerequisites: ['fis-ondas-e-optica-fisica-interferometros'],
      concepts: [
        ['Velocidade de grupo', 'velocidade do envelope do pacote de ondas', 'velocidade de cada frente de onda individual'],
        ['Dispersão', 'dependência da velocidade de fase com o número de onda', 'variação da amplitude da onda com a distância'],
        ['Relação de dispersão', 'relação entre frequência angular e número de onda para o meio', 'relação entre intensidade e polarização da onda'],
      ],
      formulas: ['$v_g = \\frac{d\\omega}{dk}$', '$v_g = v_f - \\lambda \\frac{dv_f}{d\\lambda}$'],
      apps: ({ randint }) => {
        const a = randint(1, 4);
        const k = randint(1, 5);
        return [{
          type: 'numeric',
          statement: `Um meio tem relação de dispersão $\\omega = ${a} k^2$ em unidades do SI. Calcule a velocidade de grupo em $k = ${k}$ m⁻¹.`,
          value: 2 * a * k,
          explanation: `$v_g = \\frac{d\\omega}{dk} = 2 \\cdot ${a} \\cdot k = ${2 * a} \\cdot ${k} = ${2 * a * k}$ m/s.`,
        }];
      },
    },
    {
      id: 'fis-ondas-e-optica-fisica-optica-nao-linear',
      name: 'Óptica não linear',
      description: 'Interpretar susceptibilidade não linear, segundo harmônico e efeito Kerr.',
      order: 311,
      prerequisites: ['fis-ondas-e-optica-fisica-velocidade-de-grupo-e-dispersao'],
      concepts: [
        ['Susceptibilidade não linear', 'resposta da polarização que depende de potências superiores do campo', 'resposta linear em que a polarização é proporcional ao campo'],
        ['Geração de segundo harmônico', 'conversão de dois fótons em um de frequência dupla em meio não linear', 'absorção de dois fótons que reduz a frequência'],
        ['Efeito Kerr', 'índice de refração dependente da intensidade', 'ganho de energia da luz proporcional à distância percorrida'],
      ],
      formulas: ['$P = \\varepsilon_0(\\chi^{(1)} E + \\chi^{(2)} E^2 + \\chi^{(3)} E^3 + \\dots)$', '$n = n_0 + n_2 I$'],
    },
    {
      id: 'fis-ondas-e-optica-fisica-espalhamento-de-luz',
      name: 'Espalhamento de luz',
      description: 'Distinguir espalhamento Rayleigh, Raman e Compton.',
      order: 312,
      prerequisites: ['fis-ondas-e-optica-fisica-optica-nao-linear'],
      concepts: [
        ['Espalhamento Rayleigh', 'espalhamento elástico por partículas muito menores que o comprimento de onda com intensidade proporcional a $\\lambda^{-4}$', 'processo inelástico que muda o comprimento de onda da luz'],
        ['Espalhamento Raman', 'espalhamento inelástico com deslocamento de frequência por modos moleculares', 'espalhamento elástico sem mudança de frequência'],
        ['Espalhamento Compton', 'espalhamento inelástico de fótons por elétrons com transferência de energia', 'espalhamento por partículas grandes em que a cor não muda'],
      ],
      formulas: ['$I_{Rayleigh} \\propto \\frac{1}{\\lambda^4}$'],
      apps: ({ pick }) => {
        const m = pick([2, 3]);
        return [{
          type: 'numeric',
          statement: `O comprimento de onda da luz espalhada por Rayleigh é multiplicado por ${m}. Por qual fator a intensidade espalhada se multiplica?`,
          value: `1/${m ** 4}`,
          explanation: `Como $I \\propto \\lambda^{-4}$, multiplicar $\\lambda$ por ${m} divide a intensidade por $${m}^4 = ${m ** 4}$.`,
        }];
      },
    },
    {
      id: 'fis-ondas-e-optica-fisica-optica-de-fourier',
      name: 'Óptica de Fourier',
      description: 'Relacionar lentes, plano focal e filtragem espacial à transformada de Fourier.',
      order: 313,
      prerequisites: ['fis-ondas-e-optica-fisica-espalhamento-de-luz'],
      concepts: [
        ['Plano focal de lente', 'a lente realiza a transformada de Fourier do campo da abertura no plano focal', 'a lente forma a imagem geométrica exata no plano focal'],
        ['Filtragem espacial', 'bloqueio seletivo de frequências no plano de Fourier', 'aumento de resolução bloqueando o máximo central'],
        ['Função de transferência óptica', 'resposta do sistema óptico em frequência espacial', 'amplitude da luz transmitida pela lente'],
      ],
      formulas: ['$U_f(u,v) \\propto \\int U(x,y) e^{-i 2\\pi (ux + vy)} dx\\,dy$'],
    },
  ],
};
