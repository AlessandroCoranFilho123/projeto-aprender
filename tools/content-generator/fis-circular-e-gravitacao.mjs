// Gerador de questões do tema Movimento Circular e Gravitação (10 skills, 100 questões).
// Todo gabarito numérico é calculado aqui. Uso:
//   node tools/content-generator/run.mjs tools/content-generator/fis-circular-e-gravitacao.mjs content/physics/circular-e-gravitacao/questions/questoes.yml --write
import {
  randint,
  pick,
  numeric,
  numericValue,
  decimal,
  trueFalse,
  mc4,
} from './lib.mjs';

const gen = [];

/* ---------- 1) fis-movimento-circular ---------- */
{
  const s = 'fis-movimento-circular';
  const tp = pick([[12, 4, 3], [20, 5, 4], [30, 6, 5], [45, 9, 5]]);
  const fq = pick([2, 4, 5, 10, 20]);
  const tq = pick([3, 4, 6, 8]);
  const R = randint(2, 9);
  gen.push(
    mc4('fis-movimento-circular-g01', 'easy', s,
      'No movimento circular uniforme (MCU), a velocidade:',
      'tem módulo constante, mas direção continuamente mudando',
      'é constante em módulo e direção',
      'é nula',
      'aumenta com o tempo',
      'Velocidade é vetor: no MCU o módulo (rapidez) é fixo, mas a direção muda em cada ponto; por isso é movimento acelerado.'),
    trueFalse('fis-movimento-circular-g02', 'easy', s,
      'No MCU, a velocidade do móvel é sempre tangente à trajetória.', true,
      'Sem componente tangencial, o movimento segue a tangente ao círculo em cada ponto.'),
    mc4('fis-movimento-circular-g03', 'easy', s,
      'O período de um movimento circular é:',
      'o tempo de uma volta completa',
      'a velocidade angular',
      'o raio da trajetória',
      'o número de voltas por segundo',
      'T é medido em segundos; a frequência (f = 1/T) conta voltas por segundo.'),
    numeric('fis-movimento-circular-g04', 'medium', s,
      `Um móvel completa ${tp[1]} voltas em ${tp[0]} s em trajetória circular. Qual é o seu período, em segundos? (responda só o número)`,
      tp[2],
      `T = tempo ÷ voltas = ${tp[0]} ÷ ${tp[1]} = ${tp[2]} s.`),
    trueFalse('fis-movimento-circular-g05', 'medium', s,
      'No MCU, o módulo da aceleração centrípeta é constante, mas sua direção muda continuamente.', true,
      'A aceleração aponta sempre para o centro e gira junto com o móvel.'),
    numeric('fis-movimento-circular-g06', 'medium', s,
      `Um rotor gira a ${fq} volta(s) por segundo. Quantas voltas ele dá em ${tq} s? (responda só o número)`,
      fq * tq,
      `n = f × t = ${fq} × ${tq} = ${fq * tq} voltas.`),
    mc4('fis-movimento-circular-g07', 'medium', s,
      'Após uma volta completa em trajetória circular, o deslocamento é:',
      'nulo (posição final igual à inicial)',
      'igual ao raio',
      'igual à circunferência',
      'igual ao dobro do raio',
      'Deslocamento liga posição inicial e final: voltas completas retornam ao mesmo ponto.'),
    numeric('fis-movimento-circular-g08', 'medium', s,
      `Uma pista circular tem raio de ${R} m. Usando π = 3, qual é a sua circunferência, em metros? (responda só o número)`,
      6 * R,
      `C = 2πR = 2 × 3 × ${R} = ${6 * R} m.`),
    trueFalse('fis-movimento-circular-g09', 'hard', s,
      'A rapidez escalar de um móvel em MCU permanece constante.', true,
      'Rapidez é escalar (módulo da velocidade): fixa no MCU; o vetor velocidade muda de direção.'),
    mc4('fis-movimento-circular-g10', 'hard', s,
      'O ponteiro de segundos de um relógio comum tem período de:',
      '60 s (uma volta por minuto)',
      '1 s',
      '3600 s',
      '12 h',
      'A cada minuto completa-se uma volta inteira: T = 60 s; o ponteiro das horas leva 12 h.')
  );
}

/* ---------- 2) fis-aceleracao-centripeta ---------- */
{
  const s = 'fis-aceleracao-centripeta';
  const acv = pick([[10, 5, 20], [20, 4, 100], [30, 9, 100], [12, 4, 36], [6, 2, 18], [40, 8, 200]]);
  const fmc = pick([[2, 20, 40], [3, 10, 30], [4, 15, 60], [2, 50, 100], [5, 4, 20], [10, 6, 60]]);
  const fmv = pick([[2, 10, 5, 40], [1, 20, 4, 100], [3, 10, 5, 60], [2, 30, 9, 200], [4, 10, 8, 50], [1, 30, 10, 90]]);
  gen.push(
    mc4('fis-aceleracao-centripeta-g01', 'easy', s,
      'A aceleração centrípeta de um móvel em MCU é dada por:',
      'ac = v²/R',
      'ac = v/R',
      'ac = v² × R',
      'ac = R/v²',
      'Ela aponta para o centro e muda somente a direção da velocidade.'),
    trueFalse('fis-aceleracao-centripeta-g02', 'easy', s,
      'A força centrípeta é sempre perpendicular à velocidade no MCU.', true,
      'Perpendicular ao movimento: só desvia a trajetória, não altera a rapidez.'),
    numeric('fis-aceleracao-centripeta-g03', 'medium', s,
      `Um móvel descreve uma curva de raio ${acv[1]} m a ${acv[0]} m/s. Qual é a aceleração centrípeta, em m/s²? (responda só o número)`,
      acv[2],
      `ac = v² ÷ R = ${acv[0]}² ÷ ${acv[1]} = ${acv[2]} m/s².`),
    mc4('fis-aceleracao-centripeta-g04', 'medium', s,
      'Num carro fazendo curva plana, a força centrípeta é fornecida:',
      'pela fricção entre os pneus e a pista',
      'pelo peso do carro',
      'pela força do motor',
      'pela normal do solo',
      'Sem fricção, o carro seguiria em linha reta (inércia): é a fricção que o curva.'),
    numeric('fis-aceleracao-centripeta-g05', 'medium', s,
      `Uma força centrípeta mantém um corpo de ${fmc[0]} kg numa curva com aceleração centrípeta de ${fmc[1]} m/s². Qual é o módulo dessa força, em newtons? (responda só o número)`,
      fmc[2],
      `Fc = m × ac = ${fmc[0]} × ${fmc[1]} = ${fmc[2]} N.`),
    trueFalse('fis-aceleracao-centripeta-g06', 'medium', s,
      'Dobrando a rapidez do móvel (mesmo raio), a força centrípeta quadruplica.', true,
      'Fc = m·v²/R: com v dobrado, v² quadruplica e a força quadruplica.'),
    mc4('fis-aceleracao-centripeta-g07', 'medium', s,
      'A sensação de "força centrífuga" empurrando o passageiro para fora da curva é:',
      'um efeito da inércia do passageiro, não uma força real de interação',
      'uma força real que empurra o passageiro para fora da curva',
      'a reação da pista sobre o carro',
      'a gravidade',
      'O corpo tende a seguir em linha reta (inércia); no referencial do carro esse efeito parece uma força para fora.'),
    numeric('fis-aceleracao-centripeta-g08', 'hard', s,
      `Um corpo de ${fmv[0]} kg descreve uma curva de raio ${fmv[2]} m a ${fmv[1]} m/s. Qual é a força centrípeta sobre ele, em newtons? (responda só o número)`,
      fmv[3],
      `Fc = m·v² ÷ R = ${fmv[0]} × ${fmv[1]}² ÷ ${fmv[2]} = ${fmv[3]} N.`),
    trueFalse('fis-aceleracao-centripeta-g09', 'hard', s,
      'A força centrípeta não realiza trabalho sobre o móvel em MCU.', true,
      'Força perpendicular ao deslocamento: W = F·d·cos 90° = 0.'),
    mc4('fis-aceleracao-centripeta-g10', 'hard', s,
      'Em uma montanha-russa, no ponto mais alto de um loop, a velocidade mínima para o carro manter contato com a via é aquela em que:',
      'o peso fornece toda a força centrípeta necessária',
      'a normal é máxima',
      'a aceleração é nula',
      'a velocidade é nula',
      'Condição-limite: mg = m·v²/R, logo v = raiz de (gR); abaixo disso a trajetória se rompe.')
  );
}

/* ---------- 3) fis-gravitacao-universal ---------- */
{
  const s = 'fis-gravitacao-universal';
  const Fg = 4 * randint(1, 9);
  const mw = randint(5, 90);
  gen.push(
    mc4('fis-gravitacao-universal-g01', 'easy', s,
      'A lei da gravitação universal afirma que a força entre duas massas é:',
      'proporcional ao produto das massas e inversamente proporcional ao quadrado da distância',
      'proporcional à soma das massas',
      'inversamente proporcional à distância',
      'constante',
      'F = G·m1·m2/d²: mesma estrutura da lei de Coulomb.'),
    trueFalse('fis-gravitacao-universal-g02', 'easy', s,
      'A força gravitacional é sempre atrativa.', true,
      'Não há massa negativa: a gravidade entre massas é sempre atrativa.'),
    numeric('fis-gravitacao-universal-g03', 'medium', s,
      `Dois corpos atraem-se com força de ${Fg} N. Se a distância entre eles for reduzida à metade, qual passa a ser a força, em newtons? (responda só o número)`,
      4 * Fg,
      `F é proporcional a 1/d²: distância à metade => força × 4 = ${4 * Fg} N.`),
    mc4('fis-gravitacao-universal-g04', 'easy', s,
      'A constante universal da gravitação é aproximadamente:',
      '6,67 × 10⁻¹¹ N·m²/kg²',
      '9,0 × 10⁹ N·m²/C²',
      '6,02 × 10²³ N',
      '9,8 N/kg',
      'G = 6,67 × 10⁻¹¹: mínima, o que torna a gravidade fraca entre corpos pequenos.'),
    trueFalse('fis-gravitacao-universal-g05', 'medium', s,
      'A força gravitacional entre duas pessoas é existente, porém insignificante.', true,
      'Ela existe (toda massa atrai toda massa), mas é da ordem de 10⁻⁷ N entre pessoas: imperceptível.'),
    numeric('fis-gravitacao-universal-g06', 'medium', s,
      `Qual é o peso, em newtons, de um corpo de ${mw} kg na superfície da Terra? Adote g = 10 m/s². (responda só o número)`,
      mw * 10,
      `P = m × g = ${mw} × 10 = ${mw * 10} N.`),
    mc4('fis-gravitacao-universal-g07', 'medium', s,
      'Se uma das massas for dobrada e a outra triplicada (distância fixa), a força passa a ser:',
      '6 vezes a original',
      '5 vezes a original',
      'o dobro',
      'o triplo',
      'F é proporcional a m1 × m2: 2 × 3 = 6.'),
    trueFalse('fis-gravitacao-universal-g08', 'medium', s,
      'A gravidade é a mais fraca das quatro interações fundamentais.', true,
      'Entre partículas elementares, a gravidade é várias ordens de magnitude mais fraca que a eletromagnética.'),
    numeric('fis-gravitacao-universal-g09', 'hard', s,
      `Dois corpos atraem-se com força de ${Fg} N. Se uma massa for triplicada, a outra duplicada e a distância dobrada, qual passa a ser a força, em newtons? (responda só o número)`,
      (3 * 2 * Fg) / 4,
      `F nova = F × 3 × 2 ÷ 4 = ${(3 * 2 * Fg) / 4} N.`),
    mc4('fis-gravitacao-universal-g10', 'hard', s,
      'A queda dos corpos com aceleração g (independente da massa) decorre de:',
      'a força gravitacional ser proporcional à massa do corpo (F = m·g)',
      'corpos leves caem mais devagar',
      'a gravidade não age sobre corpos pequenos',
      'o ar anula a gravidade',
      'F = G·M·m/r² = m·g: a massa do corpo cancela na divisão; a aceleração é a mesma para todos.')
  );
}

/* ---------- 4) fis-leis-kepler ---------- */
{
  const s = 'fis-leis-kepler';
  const kp = pick([[4, 8], [9, 27], [16, 64]]);
  const kp2 = pick([[25, 125], [36, 216], [49, 343]]);
  gen.push(
    mc4('fis-leis-kepler-g01', 'easy', s,
      'A primeira lei de Kepler (lei das órbitas) afirma que os planetas orbitam o Sol segundo trajetórias:',
      'elípticas, com o Sol em um dos focos',
      'circulares perfeitas',
      'parabólicas',
      'retilíneas',
      'Kepler abandonou o círculo perfeito a partir dos dados de Tycho Brahe.'),
    trueFalse('fis-leis-kepler-g02', 'easy', s,
      'Na segunda lei, o raio Sol-planeta varre áreas iguais em tempos iguais.', true,
      'Consequência: o planeta anda mais rápido no periélio (mais próximo) e mais lento no afélio.'),
    mc4('fis-leis-kepler-g03', 'easy', s,
      'O ponto da órbita mais próximo do Sol chama-se:',
      'periélio',
      'afélio',
      'equinócio',
      'solstício',
      'Periélio: mais rápido; afélio: mais lento (áreas iguais em tempos iguais).'),
    trueFalse('fis-leis-kepler-g04', 'medium', s,
      'A terceira lei relaciona o quadrado do período orbital com o cubo do semieixo maior.', true,
      'T² proporcional a a³: mesma constante para todos os corpos do sistema solar.'),
    numeric('fis-leis-kepler-g05', 'medium', s,
      `Um planeta tem semieixo maior ${kp[0]} vezes o da Terra. Em quantas vezes o período orbital dele é maior que o período da Terra? (responda só o número)`,
      kp[1],
      `T² proporcional a a³: T = ${kp[0]} elevado a 3/2 = ${kp[1]} vezes o período terrestre.`),
    mc4('fis-leis-kepler-g06', 'medium', s,
      'Entre Mercúrio e Netuno, o planeta com menor período orbital é:',
      'Mercúrio (menor semieixo maior)',
      'Netuno (maior gravidade)',
      'Vênus (mais quente)',
      'Terra (distância média)',
      'Quanto menor a órbita, menor o período: Mercúrio completa a volta em 88 dias.'),
    trueFalse('fis-leis-kepler-g07', 'medium', s,
      'As leis de Kepler descrevem o movimento dos planetas em torno do Sol sem explicar a causa (gravidade).', true,
      'Quem explicou a causa foi Newton, com a gravitação universal.'),
    mc4('fis-leis-kepler-g08', 'medium', s,
      'Os dados que permitiram a Kepler formular as leis foram as observações de:',
      'Tycho Brahe',
      'Galileu Galilei',
      'Isaac Newton',
      'Ptolomeu',
      'Tycho acumulou posições planetárias de altíssima precisão; Kepler as processou matematicamente.'),
    numeric('fis-leis-kepler-g09', 'hard', s,
      `Um asteroide tem semieixo maior ${kp2[0]} vezes o da Terra. Em quantas vezes o período orbital dele é maior que o da Terra? (responda só o número)`,
      kp2[1],
      `T² proporcional a a³: T = ${kp2[0]} elevado a 3/2 = ${kp2[1]} vezes o período terrestre.`),
    mc4('fis-leis-kepler-g10', 'hard', s,
      'A segunda lei de Kepler é consequência direta de:',
      'conservação do momento angular do planeta-Sol',
      'aumento da massa do planeta',
      'resfriamento do Sol',
      'atração entre planetas',
      'Sem torque externo, o momento angular se conserva: o raio varre áreas iguais em tempos iguais.')
  );
}

/* ---------- 5) fis-satelites-e-orbitas ---------- */
{
  const s = 'fis-satelites-e-orbitas';
  const Ts = pick([2, 3, 4, 6, 8, 12]);
  gen.push(
    mc4('fis-satelites-e-orbitas-g01', 'easy', s,
      'Um satélite em órbita circular mantém sua trajetória porque:',
      'a gravidade fornece a força centrípeta necessária',
      'motores ligam continuamente',
      'não sofre gravidade',
      'o ar sustenta o satélite',
      'Órbita é queda livre contínua: a gravidade desvia a trajetória do satélite, que fica caindo ao redor da Terra.'),
    trueFalse('fis-satelites-e-orbitas-g02', 'easy', s,
      'Astronautas em órbita ficam em queda livre, o que explica a sensação de ausência de peso.', true,
      'Eles e a estação caem na mesma taxa em torno da Terra: por isso parece que "não pesam".'),
    mc4('fis-satelites-e-orbitas-g03', 'easy', s,
      'Uma órbita geoestacionária tem período igual a:',
      '24 h, acompanhando a rotação da Terra',
      '90 minutos',
      '12 h',
      '48 h',
      'Com T = 24 h o satélite parece fixo sobre um meridiano: serve para telecomunicações.'),
    trueFalse('fis-satelites-e-orbitas-g04', 'medium', s,
      'Quanto mais alta a órbita, menor a velocidade orbital do satélite.', true,
      'v = raiz de (GM/r): r maior implica v menor (e período maior).'),
    mc4('fis-satelites-e-orbitas-g05', 'medium', s,
      'Satélites em órbitas mais altas têm períodos orbitais:',
      'maiores',
      'menores',
      'iguais',
      'nulos',
      'Terceira lei de Kepler: T cresce com o semieixo da órbita.'),
    numeric('fis-satelites-e-orbitas-g06', 'medium', s,
      `Um satélite completa uma volta a cada ${Ts} h. Quantas voltas ele dá em 3 dias (72 h)? (responda só o número)`,
      72 / Ts,
      `n = 72 ÷ ${Ts} = ${72 / Ts} voltas.`),
    trueFalse('fis-satelites-e-orbitas-g07', 'medium', s,
      'Para manter a órbita no vácuo, não é preciso impulso contínuo dos motores.', true,
      'Sem atrito, o movimento se sustenta; motores só corrigem manobras e alturas.'),
    mc4('fis-satelites-e-orbitas-g08', 'medium', s,
      'O primeiro satélite artificial lançado (Sputnik 1, 1957) foi:',
      'soviético',
      'americano',
      'brasileiro',
      'francês',
      'A URSS lançou o Sputnik em 4 de outubro de 1957, iniciando a era espacial.'),
    trueFalse('fis-satelites-e-orbitas-g09', 'hard', s,
      'Na altitude da Estação Espacial Internacional (cerca de 400 km), a gravidade terrestre ainda é intensa; a ausência de peso é efeito da queda livre.', true,
      'g a 400 km é cerca de 90% do valor superficial; astronautas flutuam porque caem junto com a estação.'),
    mc4('fis-satelites-e-orbitas-g10', 'hard', s,
      'Satélites de observação climática e previsão do tempo ficam tipicamente em órbitas:',
      'baixas ou geoestacionárias, conforme a missão',
      'elípticas muito excêntricas',
      'de fuga',
      'subterrâneas',
      'Cobertura contínua (geoestacionária) ou varredura global (polares): cada missão escolhe.')
  );
}

/* ---------- 6) fis-variacoes-da-gravidade ---------- */
{
  const s = 'fis-variacoes-da-gravidade';
  const w7 = 50 * randint(7, 20);
  gen.push(
    mc4('fis-variacoes-da-gravidade-g01', 'easy', s,
      'A aceleração da gravidade na superfície de um corpo depende de:',
      'da massa do corpo e do seu raio (g = G·M/R²)',
      'apenas da massa',
      'apenas do raio',
      'da distância ao Sol',
      'Quanto mais massivo e menor o raio, maior g.'),
    trueFalse('fis-variacoes-da-gravidade-g02', 'easy', s,
      'A gravidade diminui com a altitude.', true,
      'g = G·M/r²: afastar-se do centro diminui g.'),
    numericValue('fis-variacoes-da-gravidade-g03', 'medium', s,
      'Na superfície da Terra, g vale 10 m/s². A uma distância de 2R do centro da Terra (o dobro do raio), quanto vale g? (ex.: 2,5)',
      decimal(2.5),
      'g é proporcional a 1/r²: a dobro da distância dá g dividido por 4, ou seja, 2,5 m/s².'),
    mc4('fis-variacoes-da-gravidade-g04', 'easy', s,
      'No equador, g é menor que nos polos porque:',
      'a Terra é um esferoide achatado e a rotação soma efeito centrífugo no equador',
      'a gravidade não age nos trópicos',
      'os polos são mais quentes',
      'o equador está mais longe do Sol',
      'Raio maior no equador e efeito da rotação reduzem g em relação aos polos.'),
    numeric('fis-variacoes-da-gravidade-g05', 'medium', s,
      `Uma pessoa pesa ${w7} N na superfície da Terra. Quanto ela pesa a uma distância de 2R do centro da Terra? (responda só o número)`,
      w7 / 4,
      `Peso proporcional a g, e g cai 4 vezes a 2R: ${w7} ÷ 4 = ${w7 / 4} N.`),
    trueFalse('fis-variacoes-da-gravidade-g06', 'medium', s,
      'Um relógio de pêndulo levado do polo ao equador atrasa, pois g é menor ali.', true,
      'T = 2π raiz de (L/g): g menor dá T maior, e o pêndulo bate mais devagar.'),
    numeric('fis-variacoes-da-gravidade-g07', 'medium', s,
      'Um planeta tem o dobro da massa da Terra e o mesmo raio. Adotando g = 10 m/s² na Terra, quanto vale g nesse planeta? (responda só o número)',
      20,
      'g proporcional a M: massa dobrada e raio igual dão g dobrado = 20 m/s².'),
    mc4('fis-variacoes-da-gravidade-g08', 'medium', s,
      'Dentro de uma esfera homogênea, ao se aproximar do centro:',
      'g diminui até se anular no centro',
      'g aumenta até o centro',
      'g permanece constante',
      'g se anula na superfície',
      'Só a massa "sob" o ponto atrai: no centro, g = 0.'),
    trueFalse('fis-variacoes-da-gravidade-g09', 'hard', s,
      'A lei da gravitação universal, combinada com a segunda lei de Newton, explica as variações de g.', true,
      'F = G·M·m/r² e F = m·g dão g = G·M/r².'),
    mc4('fis-variacoes-da-gravidade-g10', 'hard', s,
      'Em uma montanha muito alta, balanças de mola marcariam menos que no nível do mar porque:',
      'g é menor lá, e o peso (m·g) diminui',
      'a massa do corpo diminui',
      'a mola perde rigidez com o frio',
      'a gravidade é bloqueada pela rocha',
      'Massa não muda; o peso muda com g(r).')
  );
}

/* ---------- 7) fis-experimento-de-cavendish ---------- */
{
  const s = 'fis-experimento-de-cavendish';
  gen.push(
    mc4('fis-experimento-de-cavendish-g01', 'easy', s,
      'O experimento de Cavendish (1798) usou uma:',
      'balança de torção',
      'balança de dois pratos',
      'máquina de Atwood',
      'rolo inercial',
      'Uma haste suspensa por fio fino sustentava duas esferas; a atração gravitacional torcia o fio.'),
    trueFalse('fis-experimento-de-cavendish-g02', 'easy', s,
      'Com G medido em laboratório, passou-se a "pesar" a Terra.', true,
      'De g = G·M/R² e R conhecidos, obtém-se M = g·R²/G: a massa do planeta.'),
    mc4('fis-experimento-de-cavendish-g03', 'easy', s,
      'A força de atração entre as esferas do experimento era:',
      'extremamente fraca, da ordem de 10⁻⁷ N',
      'suficiente para levantar o aparelho',
      'nula',
      'maior que o peso das esferas',
      'Por isso o fio de torção, sensível a torque mínimo, era indispensável.'),
    trueFalse('fis-experimento-de-cavendish-g04', 'medium', s,
      'O aparelho ficava em caixa selada para evitar correntes de ar.', true,
      'Qualquer corrente de ar contaminaria a medida de um torque tão minúsculo.'),
    mc4('fis-experimento-de-cavendish-g05', 'medium', s,
      'Antes de Cavendish, conhecia-se sobre a Terra apenas:',
      'a densidade média (relativa à água), não a massa absoluta',
      'a massa exata em quilogramas',
      'o valor de G',
      'a composição interna',
      'Newton já sabia g e R; faltava G para obter M.'),
    trueFalse('fis-experimento-de-cavendish-g06', 'medium', s,
      'O fio de torção converte torque mínimo em ângulo mensurável.', true,
      'O ângulo de equilíbrio é proporcional ao torque aplicado: um amplificador natural.'),
    mc4('fis-experimento-de-cavendish-g07', 'medium', s,
      'Mesmo com técnicas modernas, a incerteza relativa de G é:',
      'ainda considerável, a maior entre as constantes fundamentais',
      'nula',
      'menor que a da velocidade da luz',
      'igual à de c',
      'Forças tão fracas são difíceis de isolar: G é a constante menos precisa.'),
    trueFalse('fis-experimento-de-cavendish-g08', 'medium', s,
      'O experimento confirmou a lei do inverso do quadrado em escala de laboratório.', true,
      'Medindo a força a várias distâncias, validou-se F proporcional a 1/d² fora do contexto astronômico.'),
    mc4('fis-experimento-de-cavendish-g09', 'hard', s,
      'A massa da Terra obtida por Cavendish foi da ordem de:',
      '6 × 10²⁴ kg',
      '6 × 10¹⁴ kg',
      '6 × 10³⁴ kg',
      '6 × 10⁹ kg',
      'M = g·R²/G com g = 9,8, R = 6,4 × 10⁶ m e G = 6,67 × 10⁻¹¹ dá cerca de 6 × 10²⁴ kg.'),
    trueFalse('fis-experimento-de-cavendish-g10', 'hard', s,
      'O experimento de Cavendish foi a primeira medição direta da atração gravitacional entre massas laborais.', true,
      'Até então, a gravidade só era medida entre corpos celestes; Cavendish mediu entre esferas de chumbo.')
  );
}

/* ---------- 8) fis-velocidade-de-fuga ---------- */
{
  const s = 'fis-velocidade-de-fuga';
  const vo = pick([10, 8, 5]);
  gen.push(
    mc4('fis-velocidade-de-fuga-g01', 'easy', s,
      'A velocidade de fuga (segunda cósmica) é:',
      'a mínima para que um corpo se libere permanentemente da atração de um planeta',
      'a velocidade para orbitar rente à superfície',
      'a velocidade máxima de satélites',
      'a velocidade da luz no planeta',
      'Acima dela, a trajetória não fecha: o corpo se afasta indefinidamente.'),
    trueFalse('fis-velocidade-de-fuga-g02', 'easy', s,
      'A velocidade de fuga não depende da massa do corpo lançado.', true,
      'v = raiz de (2GM/R): só a massa e o raio do planeta entram.'),
    numericValue('fis-velocidade-de-fuga-g03', 'medium', s,
      `Num planeta, a velocidade orbital rente à superfície é de ${vo} km/s. Usando raiz de 2 igual a 1,4, qual é a velocidade de fuga, em km/s? (ex.: 11,2)`,
      decimal((vo * 7) / 5),
      `v fuga = 1,4 × v orbital = 1,4 × ${vo} = ${(vo * 7) / 5} km/s.`),
    mc4('fis-velocidade-de-fuga-g04', 'easy', s,
      'Na Terra, a primeira velocidade cósmica (órbita baixa) vale aproximadamente:',
      '7,9 km/s',
      '11,2 km/s',
      '25 km/s',
      '0,34 km/s',
      '7,9 km/s para orbitar; 11,2 km/s para fugir (razão raiz de 2).'),
    trueFalse('fis-velocidade-de-fuga-g05', 'medium', s,
      'A velocidade de fuga vale raiz de 2 vezes a velocidade orbital na mesma circunferência.', true,
      'v fuga = raiz de (2GM/R) = raiz de 2 × raiz de (GM/R) = raiz de 2 × v orbital.'),
    mc4('fis-velocidade-de-fuga-g06', 'medium', s,
      'Foguetes são lançados preferencialmente para leste para:',
      'aproveitar a velocidade já dada pela rotação da Terra',
      'desviar a gravidade',
      'reduzir a massa do foguete',
      'evitar a atmosfera',
      'No equador, a superfície já se move a cerca de 465 m/s para leste: ganho gratuito.'),
    trueFalse('fis-velocidade-de-fuga-g07', 'medium', s,
      'A Lua tem velocidade de fuga baixa e por isso não conseguiu reter atmosfera.', true,
      'Moléculas de gás atingem velocidades acima do limite e escapam gradativamente.'),
    mc4('fis-velocidade-de-fuga-g08', 'medium', s,
      'Em planetas quentes, gases leves como hidrogênio e hélio escapam gradualmente porque:',
      'o movimento térmico molecular pode superar a velocidade de fuga',
      'a gravidade é nula',
      'a atmosfera congela',
      'o campo magnético repele os gases',
      'Uma fração das moléculas passa de v fuga, e a atmosfera se esvazia ao longo de bilhões de anos.'),
    trueFalse('fis-velocidade-de-fuga-g09', 'hard', s,
      'Planetas mais massivos (mesmo raio) têm velocidade de fuga maior.', true,
      'v fuga = raiz de (2GM/R): massa maior dá v maior.'),
    mc4('fis-velocidade-de-fuga-g10', 'hard', s,
      'A fórmula da velocidade de fuga decorre de:',
      'energia mecânica nula na chegada ao infinito (½mv² = GMm/R)',
      'conservação do momento angular',
      'primeira lei de Kepler',
      'efeito Doppler gravitacional',
      'Para escapar sem sobrar energia, a energia cinética iguala o módulo da energia potencial: v = raiz de (2GM/R).')
  );
}

/* ---------- 9) fis-mares ---------- */
{
  const s = 'fis-mares';
  gen.push(
    mc4('fis-mares-g01', 'easy', s,
      'As marés são causadas principalmente:',
      'pela diferença de atração gravitacional da Lua ao longo da Terra',
      'pelo vento sobre o oceano',
      'pela rotação do Sol',
      'por erupções vulcânicas',
      'A Lua atrai a água com mais intensidade no lado próximo e menos no lado distante, formando duas saliências de água.'),
    trueFalse('fis-mares-g02', 'easy', s,
      'A Lua é a principal causadora das marés terrestres, apesar de o Sol ser muito mais massivo.', true,
      'A atração cai com o quadrado da distância: a proximidade da Lua pesa mais.'),
    mc4('fis-mares-g03', 'easy', s,
      'Em relação ao Sol, a influência da Lua nas marés é maior porque:',
      'a Lua está muito mais perto da Terra',
      'a Lua é mais massiva',
      'a Lua está mais quente',
      'a Lua gira mais rápido',
      'A distância entra ao quadrado: 384 000 km superam a massa 27 milhões de vezes menor.'),
    trueFalse('fis-mares-g04', 'medium', s,
      'Há duas marés altas aproximadas por dia lunar (intervalo de cerca de 12 h e 25 min).', true,
      'Cada local passa pelas duas saliências de água em cerca de 24 h e 50 min (dia lunar).'),
    mc4('fis-mares-g05', 'medium', s,
      'Marés vivas (sizígia) ocorrem quando:',
      'Sol, Lua e Terra estão alinhados (lua nova e lua cheia)',
      'Sol e Lua formam ângulo reto',
      'a Lua está no afélio',
      'o Sol está oculto',
      'As duas atrações se somam: amplitude máxima.'),
    trueFalse('fis-mares-g06', 'medium', s,
      'Marés mortas (quadratura) ocorrem quando Sol e Lua estão a 90 graus um do outro, visto da Terra.', true,
      'As influências se compensam em parte: amplitude mínima.'),
    mc4('fis-mares-g07', 'medium', s,
      'O atrito das marés nos fundos oceânicos está provocando:',
      'o freamento gradual da rotação da Terra',
      'o aumento da massa lunar',
      'o resfriamento dos oceanos',
      'a aproximação da Lua',
      'A energia das marés é retirada da rotação: o dia alonga e a Lua se afasta.'),
    trueFalse('fis-mares-g08', 'medium', s,
      'A Lua afasta-se da Terra cerca de 3,8 cm por ano, em reação às trocas de momento angular.', true,
      'O atrito de maré transfere momento angular da rotação terrestre para a órbita lunar.'),
    mc4('fis-mares-g09', 'hard', s,
      'A energia das marés é considerada renovável porque:',
      'é movida pela gravidade Lua-Terra, uma fonte contínua, limpa e previsível',
      'consome combustível fóssil',
      'depende do clima local',
      'não pode ser prevista',
      'Marés seguem ciclos astronômicos estáveis: previsão de longo prazo confiável.'),
    trueFalse('fis-mares-g10', 'hard', s,
      'A baía de Fundy, no Canadá, registra algumas das maiores amplitudes de maré do mundo.', true,
      'O formato funil da baía amplifica a entrada da massa de água.')
  );
}

/* ---------- 10) fis-aplicacoes-centripetas ---------- */
{
  const s = 'fis-aplicacoes-centripetas';
  const acp = pick([[10, 5, 20], [20, 4, 100], [30, 9, 100], [12, 4, 36], [6, 2, 18], [40, 8, 200]]);
  const dados = [
    ['mc4', 'g01', 'easy', 'Na centrífuga de laboratório, a rotação rápida separa os componentes da mistura por:', 'densidade diferente', 'massa diferente', 'cor diferente', 'temperatura diferente', 'Partículas mais densas se depositam no fundo dos tubos.'],
    ['tf', 'g02', 'easy', 'No ciclo de centrifugação da máquina de lavar, a água é expelida das roupas pela inércia.', true, 'A roupa fica retida no tambor; a água segue em linha reta e escapa pelos furos.'],
    ['mc4', 'g03', 'easy', 'Pistas de velódromo têm curvas inclinadas (peraltes) para:', 'a componente da normal ajudar a fornecer a força centrípeta', 'reduzir o peso dos ciclistas', 'aumentar a fricção', 'diminuir a velocidade', 'Com a inclinação, parte da normal aponta para o centro da curva.'],
    ['tf', 'g04', 'medium', 'Motociclistas inclinam a moto nas curvas para que a resultante das forças aponte para o centro da trajetória.', true, 'A inclinação reposiciona a normal em relação à gravidade, somando os efeitos.'],
    ['num', 'g05', 'medium', 'Um carro passa por uma curva de raio RQ m a RV m/s. Qual é a aceleração centrípeta, em m/s²?', 'RAC', 'ac = v² ÷ R.'],
    ['mc4', 'g06', 'medium', 'Numa curva plana sem inclinação, a força centrípeta que mantém o ciclista na trajetória é fornecida pela:', 'fricção estática entre pneu e pista', 'força motriz', 'gravidade', 'força centrífuga real', 'Sem fricção, o ciclista seguiria em linha reta por inércia.'],
    ['tf', 'g07', 'medium', 'O regulador centrífugo de James Watt usava esferas girantes para dosar o vapor de máquinas a vapor.', true, 'Girando mais rápido, as esferas se abrem e fecham o fluxo de vapor.'],
    ['mc4', 'g08', 'medium', 'O achatamento da Terra nos polos é consequência de:', 'da rotação da Terra', 'das marés solares', 'do campo magnético', 'das marés lunares', 'A rotação projeta a massa para o equador: esferoide achatado nos polos.'],
    ['tf', 'g09', 'hard', 'Uma estação espacial em anel giratório pode criar gravidade artificial para seus ocupantes.', true, 'O piso do anel fornece a normal, que cumpre para os ocupantes o papel da gravidade.'],
    ['mc4', 'g10', 'hard', 'Em uma rodovia molhada, o risco de derrapagem em curvas aumenta porque:', 'a fricção disponível diminui', 'a gravidade diminui', 'a massa do carro diminui', 'a normal diminui', 'Menos fricção significa menos força centrípeta disponível na curva.']
  ];
  for (const [tipo, gid, dif, enun, c1, c2, c3, c4, expl] of dados) {
    const id = `fis-aplicacoes-centripetas-${gid}`;
    if (tipo === 'tf') {
      gen.push(trueFalse(id, dif, s, enun, c1, expl));
    } else if (tipo === 'num') {
      gen.push(numeric(id, dif, s,
        enun.replace('RQ', acp[1]).replace('RV', acp[0]).replace('RAC', String(acp[2])),
        acp[2],
        `ac = v² ÷ R = ${acp[0]}² ÷ ${acp[1]} = ${acp[2]} m/s².`));
    } else {
      gen.push(mc4(id, dif, s, enun, c1, c2, c3, c4, expl));
    }
  }
}

export default gen;