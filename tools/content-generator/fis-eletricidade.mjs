// Gerador de questões do tema Eletricidade (10 skills, 100 questões).
// Todo gabarito numérico é calculado aqui. Uso:
//   node tools/content-generator/run.mjs tools/content-generator/fis-eletricidade.mjs content/physics/eletricidade/questions/questoes.yml --write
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

/* ---------- 1) fis-cargas-eletricas ---------- */
{
  const s = 'fis-cargas-eletricas';
  const n = pick([2, 3, 4, 5]);
  const qstr = String(n * 1.6).replace('.', ',');
  const qh = 2 * randint(1, 8);
  gen.push(
    mc4('fis-cargas-eletricas-g01', 'easy', s,
      'A carga elétrica elementar (magnitude da carga do elétron) vale aproximadamente:',
      '1,6 × 10⁻¹⁹ C',
      '9,0 × 10⁹ C',
      '1,6 × 10⁻¹⁹ N',
      '6,02 × 10²³ C',
      'e ≈ 1,6 × 10⁻¹⁹ C; toda carga macroscópica é múltiplo inteiro dessa carga (quantização).'),
    trueFalse('fis-cargas-eletricas-g02', 'easy', s,
      'Cargas de mesmo sinal se repelem e cargas de sinais opostos se atraem.', true,
      'É a qualificação elétrica básica: + repele +, − repele −, + atrai −.'),
    numeric('fis-cargas-eletricas-g03', 'easy', s,
      `Quantos elétrons correspondem a uma carga de módulo ${qstr} × 10⁻¹⁹ C? Dado: e = 1,6 × 10⁻¹⁹ C. (responda só o número)`,
      n,
      `n = carga ÷ e = ${qstr} ÷ 1,6 = ${n} elétrons.`),
    mc4('fis-cargas-eletricas-g04', 'easy', s,
      'A unidade de carga elétrica no SI é:',
      'o coulomb (C)', 'o ampère (A)', 'o volt (V)', 'o ohm (Ω)',
      'Coulomb (C); o ampère mede corrente (C/s), o volt mede tensão e o ohm mede resistência.'),
    numericValue('fis-cargas-eletricas-g05', 'medium', s,
      `Um corpo tem um excesso de ${n} elétrons. Qual é o módulo da sua carga, em unidades de 10⁻¹⁹ C? (ex.: 3,2)`,
      decimal(n * 1.6),
      `Q = n × e = ${n} × 1,6 = ${String(Math.round(n * 1.6 * 10) / 10).replace('.', ',')} × 10⁻¹⁹ C.`),
    mc4('fis-cargas-eletricas-g06', 'medium', s,
      'Um corpo eletricamente neutro possui:',
      'igual número de prótons e elétrons',
      'apenas prótons',
      'apenas elétrons',
      'carga total positiva',
      'Neutro: as cargas positiva (prótons) e negativa (elétrons) se cancelam em módulo.'),
    trueFalse('fis-cargas-eletricas-g07', 'medium', s,
      'Ao atritar dois corpos neutros, um deles fica positivo por ter perdido elétrons.', true,
      'A fricção transfere elétrons; quem perde elétrons fica com déficit de carga negativa (positivo).'),
    mc4('fis-cargas-eletricas-g08', 'medium', s,
      'O instrumento que serve para detectar a presença de carga elétrica é:',
      'o eletroscópio', 'o amperímetro', 'o voltímetro', 'o dinamômetro',
      'O eletroscópio tem folhas que se abrem quando um corpo carregado se aproxima da esfera.'),
    numericValue('fis-cargas-eletricas-g09', 'medium', s,
      `Um corpo perde ${n} elétrons. Qual é o módulo da carga que ele adquire, em unidades de 10⁻¹⁹ C? (ex.: 4,8)`,
      decimal(n * 1.6),
      `Perder cargas negativas deixa o corpo com carga positiva de módulo ${String(Math.round(n * 1.6 * 10) / 10).replace('.', ',')} × 10⁻¹⁹ C.`),
    numeric('fis-cargas-eletricas-g10', 'hard', s,
      `Um condutor com carga +${qh} × 10⁻¹⁹ C entra em contato com um condutor idêntico e neutro. Após o contato, qual é a carga de cada um, em unidades de 10⁻¹⁹ C? (responda só o número)`,
      qh / 2,
      `Cargas idênticas se dividem igualmente: +${qh} ÷ 2 = +${qh / 2} × 10⁻¹⁹ C em cada.`)
  );
}

/* ---------- 2) fis-lei-coulomb ---------- */
{
  const s = 'fis-lei-coulomb';
  const F = 4 * randint(1, 9);
  gen.push(
    mc4('fis-lei-coulomb-g01', 'easy', s,
      'Pela lei de Coulomb, a força elétrica entre duas cargas pontuais é:',
      'proporcional ao produto das cargas e inversamente proporcional ao quadrado da distância',
      'proporcional à soma das cargas',
      'inversamente proporcional à distância',
      'constante para qualquer distância',
      'F = k·|q1·q2|/d²: dobrar a distância reduz a força a um quarto.'),
    trueFalse('fis-lei-coulomb-g02', 'easy', s,
      'A força que q1 exerce sobre q2 e a força que q2 exerce sobre q1 têm o mesmo módulo e sentidos opostos.', true,
      'É a 3ª lei de Newton aplicada à eletrostática: par ação e reação eletrostático.'),
    numeric('fis-lei-coulomb-g03', 'medium', s,
      `Duas cargas pontuais se atraem com força de ${F} N. Se a distância entre elas for reduzida à metade, qual passa a ser a força, em newtons? (responda só o número)`,
      4 * F,
      `F é inversamente proporcional a d²: distância à metade => força × 4 = ${4 * F} N.`),
    mc4('fis-lei-coulomb-g04', 'medium', s,
      'Duas cargas imersas em água (em vez de no vácuo) experimentam entre si uma força:',
      'menor que no vácuo, à mesma distância',
      'maior que no vácuo',
      'igual à do vácuo',
      'nula',
      'A constante k depende do meio: a permitividade da água reduz a força (mesma distância e cargas).'),
    numeric('fis-lei-coulomb-g05', 'medium', s,
      `Duas cargas se repelem com força de ${F} N. Se uma carga for triplicada e a outra, reduzida à metade, qual passa a ser a nova força, em newtons? (responda só o número)`,
      (3 * F) / 2,
      `F nova = F × 3 × ½ = ${F} × 1,5 = ${(3 * F) / 2} N.`),
    trueFalse('fis-lei-coulomb-g06', 'medium', s,
      'A força elétrica entre duas cargas pontuais atua na reta que liga as duas cargas.', true,
      'Força central: atua ao longo da reta que une as duas cargas.'),
    mc4('fis-lei-coulomb-g07', 'medium', s,
      'Se a distância entre duas cargas dobrar, a força elétrica passa a ser:',
      'um quarto da original',
      'a metade da original',
      'o dobro da original',
      'a mesma da original',
      'F é proporcional a 1/d²: com (2)² = 4, a força cai quatro vezes.'),
    numeric('fis-lei-coulomb-g08', 'medium', s,
      `Duas cargas se repelem com força de ${F} N a uma distância d. E se a distância passar a 2d, qual é a nova força, em newtons? (responda só o número)`,
      F / 4,
      `F ∝ 1/d²: distância dobrada => força ÷ 4 = ${F / 4} N.`),
    mc4('fis-lei-coulomb-g09', 'easy', s,
      'Duas cargas positivas pontuais, fixas e livres para se mover, tendem a:',
      'afastar-se uma da outra',
      'aproximar-se uma da outra',
      'permanecer em repouso',
      'neutralizar suas cargas',
      'Cargas de mesmo sinal se repelem: o par se afasta.'),
    numeric('fis-lei-coulomb-g10', 'hard', s,
      `Duas cargas se atraem com força de ${F} N. Se a distância entre elas for reduzida a um terço, qual passa a ser a nova força, em newtons? (responda só o número)`,
      9 * F,
      `F ∝ 1/d²: distância ÷ 3 => força × 9 = ${9 * F} N.`)
  );
}

/* ---------- 3) fis-corrente-eletrica ---------- */
{
  const s = 'fis-corrente-eletrica';
  const iA = randint(1, 10);
  const tA = randint(2, 9);
  const tB = randint(2, 9);
  const kB = randint(2, 12);
  const iC = randint(1, 10);
  const tC = randint(2, 9);
  const iD = randint(1, 9);
  const tDmin = randint(2, 9);
  gen.push(
    mc4('fis-corrente-eletrica-g01', 'easy', s,
      'Em um fio metálico, a corrente elétrica é o fluxo ordenado de:',
      'elétrons livres', 'prótons', 'átomos neutros', 'fótons',
      'No metal, os elétrons da camada de valência vagam livremente; sob campo elétrico, eles formam um fluxo ordenado.'),
    trueFalse('fis-corrente-eletrica-g02', 'easy', s,
      'No fio metálico, o sentido da corrente convencional é oposto ao sentido do movimento dos elétrons.', true,
      'A corrente convencional foi definida no sentido do fluxo de cargas positivas; os elétrons (negativos) movem-se no sentido contrário.'),
    numeric('fis-corrente-eletrica-g03', 'easy', s,
      `Uma corrente de ${iA} A permanece fechada por ${tA} s. Qual é a carga total que atravessa a seção do fio, em coulombs? (responda só o número)`,
      iA * tA,
      `Q = i × t = ${iA} × ${tA} = ${iA * tA} C.`),
    numeric('fis-corrente-eletrica-g04', 'medium', s,
      `Uma carga de ${tB * kB} C atravessa a seção de um fio em ${tB} s. Qual é a corrente média, em ampères? (responda só o número)`,
      kB,
      `i = Q ÷ t = ${tB * kB} ÷ ${tB} = ${kB} A.`),
    numeric('fis-corrente-eletrica-g05', 'medium', s,
      `Quantos segundos uma corrente de ${iC} A leva para transportar ${iC * tC} C? (responda só o número)`,
      tC,
      `t = Q ÷ i = ${iC * tC} ÷ ${iC} = ${tC} s.`),
    mc4('fis-corrente-eletrica-g06', 'medium', s,
      'O amperímetro é ligado ao circuito em:',
      'série com o componente medido',
      'paralelo com o componente medido',
      'qualquer ligação',
      'em série',
      'O amperímetro mede a corrente que passa pelo ramo: toda a corrente deve atravessá-lo (ligação em série), e sua resistência é muito baixa.'),
    trueFalse('fis-corrente-eletrica-g07', 'medium', s,
      '1 ampère corresponde a 1 coulomb de carga por segundo.', true,
      'i = Q/t: 1 A = 1 C/s é a definição operacional da unidade.'),
    mc4('fis-corrente-eletrica-g08', 'medium', s,
      'No circuito externo (fora da fonte), a corrente convencional flui:',
      'do terminal positivo para o terminal negativo',
      'do terminal negativo para o terminal positivo',
      'em ambos os sentidos ao mesmo tempo',
      'só dentro da fonte',
      'Convencional: do + ao − no externo; dentro da fonte o processo não eletrostático é quem sustenta a corrente.'),
    numeric('fis-corrente-eletrica-g09', 'hard', s,
      `Um aparelho opera com corrente de ${iD} A durante ${tDmin} minutos. Qual é a carga total consumida, em coulombs? (responda só o número)`,
      iD * tDmin * 60,
      `${tDmin} min = ${60 * tDmin} s; Q = ${iD} × ${60 * tDmin} = ${iD * tDmin * 60} C.`),
    mc4('fis-corrente-eletrica-g10', 'hard', s,
      'Dois condutores em série, com seções diferentes, têm correntes:',
      'iguais, pois a mesma carga atravessa os dois em cada instante',
      'maior no de seção maior',
      'maior no de seção menor',
      'nulas',
      'Conservação da carga: em série não há bifurcação, logo a corrente é a mesma em todo o laço.')
  );
}

/* ---------- 4) fis-tensao-e-resistencia ---------- */
{
  const s = 'fis-tensao-e-resistencia';
  const rho = pick([1, 2, 4]);
  const A = randint(1, 5);
  const mult = pick([2, 4, 5, 10]);
  const R0 = randint(2, 9);
  const R0b = randint(2, 9);
  gen.push(
    mc4('fis-tensao-e-resistencia-g01', 'easy', s,
      'A tensão elétrica (diferença de potencial) entre os extremos de um condutor é a causa direta de:',
      'corrente elétrica nesse condutor',
      'aumento da massa do condutor',
      'diminuição da resistividade',
      'cancelamento da carga',
      'Sem diferença de potencial não há campo elétrico que impulse as cargas livres; sem tensão, sem corrente.'),
    trueFalse('fis-tensao-e-resistencia-g02', 'easy', s,
      'A resistência de um fio aumenta com o comprimento e diminui com a seção.', true,
      'R = ρ·L/A: fio mais longo encadeia mais colisões; seção maior facilita o fluxo.'),
    numeric('fis-tensao-e-resistencia-g03', 'medium', s,
      `Um fio tem comprimento de ${A * mult} m, seção de ${A} mm² e resistividade ${rho} Ω·mm²/m. Qual é a sua resistência, em ohms? (responda só o número)`,
      rho * mult,
      `R = ρ·L/A = ${rho} × ${A * mult} ÷ ${A} = ${rho * mult} Ω.`),
    mc4('fis-tensao-e-resistencia-g04', 'easy', s,
      'São materiais de alta resistividade (bons isolantes):',
      'borracha e vidro',
      'cobre e prata',
      'alumínio e ouro',
      'ferro e grafite',
      'Isolantes têm resistências altíssimas; metais como cobre e prata são bons condutores (baixa resistividade).'),
    trueFalse('fis-tensao-e-resistencia-g05', 'medium', s,
      'Em metais, o aumento da temperatura aumenta a resistência.', true,
      'Mais agitação térmica => mais colisões elétrons-átomos => resistividade maior.'),
    numeric('fis-tensao-e-resistencia-g06', 'medium', s,
      `Um fio tem resistência de ${R0} Ω. Se ele for esticado até dobrar o comprimento (mantendo o volume), qual passa a ser a resistência, em ohms? (responda só o número)`,
      4 * R0,
      'L dobrado e seção reduzida à metade: R = ρ·(2L)/(A/2) = 4R.'),
    mc4('fis-tensao-e-resistencia-g07', 'medium', s,
      'O voltímetro é ligado no circuito em:',
      'paralelo com o componente medido',
      'série com o componente medido',
      'qualquer ligação',
      'em série',
      'O voltímetro mede a diferença de potencial entre dois pontos: liga-se em paralelo, com resistência muito alta.'),
    trueFalse('fis-tensao-e-resistencia-g08', 'medium', s,
      'A resistividade depende do material e da temperatura, não das dimensões do fio.', true,
      'Resistividade é propriedade do material; as dimensões (L e A) afetam a resistência, não ρ.'),
    numeric('fis-tensao-e-resistencia-g09', 'medium', s,
      `Um fio tem resistência de ${R0b} Ω. Se a sua seção for reduzida à metade, mantendo o comprimento e o material, qual passa a ser a resistência, em ohms? (responda só o número)`,
      2 * R0b,
      'R = ρ·L/A: seção pela metade dobra a resistência.'),
    mc4('fis-tensao-e-resistencia-g10', 'hard', s,
      'A resistência de um fio metálico depende de:',
      'material, comprimento, seção e temperatura',
      'apenas do material',
      'apenas do comprimento',
      'apenas da tensão aplicada',
      'R = ρ·L/A e ρ varia com a temperatura; a tensão não entra na definição de R.')
  );
}

/* ---------- 5) fis-lei-ohm ---------- */
{
  const s = 'fis-lei-ohm';
  const R1 = randint(2, 12);
  const i1 = randint(1, 10);
  const V1 = R1 * i1;
  const R2 = randint(2, 12);
  const i2 = randint(1, 10);
  const V2 = R2 * i2;
  const R3 = randint(2, 12);
  const i3 = pick([2, 3, 4]);
  const V3 = R3 * i3;
  gen.push(
    mc4('fis-lei-ohm-g01', 'easy', s,
      'Para um condutor ôhmico, a lei de Ohm estabelece:',
      'U = R × i',
      'U = R ÷ i',
      'R = U × i',
      'i = U × R',
      'Tensão = resistência × corrente (temperatura constante); as outras formas são algebraicamente erradas.'),
    trueFalse('fis-lei-ohm-g02', 'easy', s,
      'Num condutor ôhmico, o gráfico U × i é uma reta que passa pela origem.', true,
      'U é proporcional a i: a reta passa pela origem e o coeficiente angular é a resistência.'),
    numeric('fis-lei-ohm-g03', 'easy', s,
      `Uma resistência de ${R1} Ω é percorrida por uma corrente de ${i1} A. Qual é a tensão sobre ela, em volts? (responda só o número)`,
      V1,
      `U = R × i = ${R1} × ${i1} = ${V1} V.`),
    numeric('fis-lei-ohm-g04', 'medium', s,
      `Sobre uma resistência de ${R2} Ω são aplicados ${V2} V. Qual é a corrente que a percorre, em ampères? (responda só o número)`,
      i2,
      `i = U ÷ R = ${V2} ÷ ${R2} = ${i2} A.`),
    numeric('fis-lei-ohm-g05', 'medium', s,
      `Uma corrente de ${i3} A percorre uma resistência sob tensão de ${V3} V. Qual é o valor dessa resistência, em ohms? (responda só o número)`,
      R3,
      `R = U ÷ i = ${V3} ÷ ${i3} = ${R3} Ω.`),
    mc4('fis-lei-ohm-g06', 'medium', s,
      'No gráfico tensão × corrente de um resistor ôhmico, a resistência é dada por:',
      'o coeficiente angular da reta',
      'a área sob a reta',
      'o ponto onde a reta corta o eixo',
      'a curvatura da reta',
      'U = R·i é uma reta por origem; coeficiente angular = R.'),
    trueFalse('fis-lei-ohm-g07', 'medium', s,
      'A resistência de uma lâmpada incandescente varia com a temperatura, então seu gráfico U × i não é uma reta.', true,
      'Filamento quente tem resistividade muito maior: a curva se satura, com o crescimento da corrente cada vez menor.'),
    numeric('fis-lei-ohm-g08', 'medium', s,
      `Qual é a tensão, em volts, necessária para fazer circular uma corrente de ${i2} A numa resistência de ${R2} Ω? (responda só o número)`,
      V2,
      `U = R × i = ${R2} × ${i2} = ${V2} V.`),
    mc4('fis-lei-ohm-g09', 'medium', s,
      'Num curto-circuito, a resistência do caminho alternativo é muito baixa; logo, a corrente:',
      'torna-se muito alta e pode aquecer os fios',
      'torna-se nula',
      'permanece igual à nominal',
      'diminui gradualmente',
      'i = U/R com R ≈ 0 => i muito grande; é para isso que existe o disjuntor.'),
    numeric('fis-lei-ohm-g10', 'hard', s,
      `Uma corrente de ${i3} A percorre uma resistência sob tensão de ${V3} V. Se a tensão for triplicada, mantida a resistência, qual passa a ser a corrente, em ampères? (responda só o número)`,
      3 * i3,
      'i = U/R: tensão triplicada com R constante => corrente triplica.')
  );
}

/* ---------- 6) fis-associacao-resistores ---------- */
{
  const s = 'fis-associacao-resistores';
  const R1 = randint(2, 20);
  const R2 = randint(2, 20);
  const npar = pick([2, 3, 4]);
  const kpar = randint(1, 6);
  const par = pick([[3, 6, 2], [4, 12, 3], [6, 12, 4], [5, 20, 4], [10, 10, 5], [6, 3, 2], [12, 4, 3]]);
  const s3 = [randint(1, 9), randint(1, 9), randint(1, 9)];
  const R3s = pick([1, 2, 4]);
  gen.push(
    mc4('fis-associacao-resistores-g01', 'easy', s,
      'Resitores em série têm:',
      'a mesma corrente e resistências equivalentes que somam',
      'a mesma tensão e correntes diferentes',
      'resistência equivalente menor que qualquer um deles',
      'resistência equivalente nula',
      'Em série a corrente é única e a tensão se divide: Req = R1 + R2 + ...'),
    trueFalse('fis-associacao-resistores-g02', 'easy', s,
      'Resitores em paralelo têm a mesma tensão sobre cada um deles.', true,
      'Ligados aos mesmos dois nós, todos recebem a mesma diferença de potencial.'),
    numeric('fis-associacao-resistores-g03', 'easy', s,
      `Dois resistores de ${R1} Ω e ${R2} Ω são ligados em série. Qual é a resistência equivalente, em ohms? (responda só o número)`,
      R1 + R2,
      `Série: Req = ${R1} + ${R2} = ${R1 + R2} Ω.`),
    numeric('fis-associacao-resistores-g04', 'medium', s,
      `Resitores idênticos de ${npar * kpar} Ω, ${npar} ao todo, são ligados em paralelo. Qual é a resistência equivalente, em ohms? (responda só o número)`,
      kpar,
      `Paralelo de iguais: Req = R ÷ n = ${npar * kpar} ÷ ${npar} = ${kpar} Ω.`),
    numeric('fis-associacao-resistores-g05', 'medium', s,
      `Resitores de ${par[0]} Ω e ${par[1]} Ω são ligados em paralelo. Qual é a resistência equivalente, em ohms? (responda só o número)`,
      par[2],
      `1/Req = 1/${par[0]} + 1/${par[1]}: Req = ${par[0]} × ${par[1]} ÷ ${par[0] + par[1]} = ${par[2]} Ω.`),
    mc4('fis-associacao-resistores-g06', 'medium', s,
      'Acrescentar resistores em série a um circuito:',
      'aumenta a resistência equivalente e diminui a corrente',
      'diminui a resistência equivalente',
      'aumenta a corrente para a mesma tensão',
      'não altera nada',
      'Req soma: mais resistência, logo menos corrente (i = U/Req).'),
    trueFalse('fis-associacao-resistores-g07', 'medium', s,
      'Na associação em paralelo, a resistência equivalente é menor que a do menor resistor.', true,
      'Abrir caminho alternativo facilita a corrente: Req = (R1×R2)/(R1+R2) < min(R1, R2).'),
    numeric('fis-associacao-resistores-g08', 'medium', s,
      `Três resistores de ${s3[0]} Ω, ${s3[1]} Ω e ${s3[2]} Ω são ligados em série. Qual é a resistência equivalente, em ohms? (responda só o número)`,
      s3[0] + s3[1] + s3[2],
      `Req = ${s3[0]} + ${s3[1]} + ${s3[2]} = ${s3[0] + s3[1] + s3[2]} Ω.`),
    mc4('fis-associacao-resistores-g09', 'medium', s,
      'As tomadas de uma instalação residencial são ligadas entre si em:',
      'paralelo, para que todas recebam a mesma tensão',
      'série, para dividir a tensão',
      'série, para multiplicar a corrente',
      'paralelo, mas com tensões diferentes',
      'Em paralelo, cada tomada recebe os 127 V ou 220 V da rede, independentemente das demais.'),
    numeric('fis-associacao-resistores-g10', 'hard', s,
      `Dois resistores de ${par[0]} Ω e ${par[1]} Ω são ligados em paralelo; o conjunto é ligado em série com um resistor de ${R3s} Ω. Qual é a resistência equivalente total, em ohms? (responda só o número)`,
      par[2] + R3s,
      `Paralelo: ${par[2]} Ω; em série com ${R3s} Ω: total = ${par[2]} + ${R3s} = ${par[2] + R3s} Ω.`)
  );
}

/* ---------- 7) fis-potencia-e-energia-eletricas ---------- */
{
  const s = 'fis-potencia-e-energia-eletricas';
  const Up = randint(10, 30);
  const ip = randint(1, 9);
  const Pw = 10 * randint(2, 20);
  const tw = randint(1, 10);
  const Uh = randint(10, 24);
  const ih = randint(1, 9);
  const Rh = randint(1, 9);
  const ih2 = pick([2, 3, 4]);
  const P2 = randint(10, 100);
  const t2 = randint(2, 9);
  gen.push(
    mc4('fis-potencia-e-energia-eletricas-g01', 'easy', s,
      'A potência elétrica é dada por:',
      'P = U × i',
      'P = U ÷ i',
      'P = U × i²',
      'P = i ÷ U',
      'Potência = tensão × corrente, medida em watts (W); 1 W = 1 V·A = 1 J/s.'),
    trueFalse('fis-potencia-e-energia-eletricas-g02', 'easy', s,
      'A energia consumida por um aparelho é o produto da potência pelo tempo de uso.', true,
      'E = P × t; na conta de luz usa-se o quilowatt-hora (kWh).'),
    numeric('fis-potencia-e-energia-eletricas-g03', 'easy', s,
      `Um aparelho opera sob tensão de ${Up} V com corrente de ${ip} A. Qual é a sua potência, em watts? (responda só o número)`,
      Up * ip,
      `P = U × i = ${Up} × ${ip} = ${Up * ip} W.`),
    numeric('fis-potencia-e-energia-eletricas-g04', 'medium', s,
      `Um chuveiro de ${Pw} W funciona durante ${tw} h por dia. Quanta energia ele consome em um dia, em watt-hora? (responda só o número)`,
      Pw * tw,
      `E = P × t = ${Pw} × ${tw} = ${Pw * tw} Wh.`),
    numeric('fis-potencia-e-energia-eletricas-g05', 'medium', s,
      `Um aparelho de ${Uh * ih} W opera sob tensão de ${Uh} V. Qual é a corrente que o percorre, em ampères? (responda só o número)`,
      ih,
      `i = P ÷ U = ${Uh * ih} ÷ ${Uh} = ${ih} A.`),
    numeric('fis-potencia-e-energia-eletricas-g06', 'medium', s,
      `Uma corrente de ${ih2} A percorre uma resistência de ${Rh} Ω. Qual é a potência dissipada, em watts? (responda só o número)`,
      Rh * ih2 * ih2,
      `P = R × i² = ${Rh} × ${ih2}² = ${Rh * ih2 * ih2} W.`),
    mc4('fis-potencia-e-energia-eletricas-g07', 'medium', s,
      'O quilowatt-hora (kWh) é unidade de:',
      'energia',
      'potência',
      'corrente',
      'tensão',
      'kWh = potência (kW) × tempo (h): energia; o faturamento da concessionária é por kWh.'),
    trueFalse('fis-potencia-e-energia-eletricas-g08', 'medium', s,
      'Em igual tempo de uso, um aparelho de 100 W consome mais energia que um de 60 W.', true,
      'E = P·t: com t igual, a maior potência consome mais energia.'),
    numeric('fis-potencia-e-energia-eletricas-g09', 'hard', s,
      `Um ferro de passar de ${P2} W fica ligado ${t2} s sem desligar. Quanta energia ele consome nesse período, em joules? (responda só o número)`,
      P2 * t2,
      `E = P × t = ${P2} × ${t2} = ${P2 * t2} J (1 W = 1 J/s).`),
    mc4('fis-potencia-e-energia-eletricas-g10', 'hard', s,
      'Para transmitir a mesma potência, uma linha de transmissão em alta tensão permite:',
      'corrente menor, com menos perdas por aquecimento nos fios',
      'corrente maior, com mais perdas',
      'tensão menor',
      'resistência nula',
      'P = U·i com P fixo: U grande implica i pequeno; as perdas (R·i²) caem com o quadrado da corrente.')
  );
}

/* ---------- 8) fis-efeito-joule ---------- */
{
  const s = 'fis-efeito-joule';
  const Rj = randint(2, 9);
  const ij = pick([2, 3, 4]);
  const tj = randint(2, 9);
  const pj = pick([[12, 4, 36], [10, 5, 20], [20, 8, 50], [24, 6, 96], [12, 24, 6]]);
  gen.push(
    mc4('fis-efeito-joule-g01', 'easy', s,
      'O efeito Joule é o fenômeno pelo qual:',
      'a corrente elétrica ao atravessar um condutor produz calor',
      'a corrente produz luz sempre',
      'o condutor esfria ao conduzir corrente',
      'a tensão se anula no condutor',
      'Colisões entre elétrons e átomos convertem energia elétrica em energia térmica: é o princípio de chuveiros, torradeiras e ferros.'),
    trueFalse('fis-efeito-joule-g02', 'easy', s,
      'O calor gerado por uma corrente é proporcional a R, i² e ao tempo.', true,
      'Q = R·i²·t (lei de Joule): dobro da corrente quadruplica o calor.'),
    numeric('fis-efeito-joule-g03', 'medium', s,
      `Uma corrente de ${ij} A percorre por ${tj} s uma resistência de ${Rj} Ω. Qual é o calor gerado, em joules? (responda só o número)`,
      Rj * ij * ij * tj,
      `Q = R·i²·t = ${Rj} × ${ij}² × ${tj} = ${Rj * ij * ij * tj} J.`),
    mc4('fis-efeito-joule-g04', 'easy', s,
      'O fusível de um circuito serve para:',
      'interromper o circuito quando a corrente excede o limite',
      'aumentar a tensão do circuito',
      'medir a corrente',
      'reduzir a resistência do circuito',
      'O fio do fusível derrete com corrente excessiva e abre o circuito, protegendo fiação e aparelhos.'),
    trueFalse('fis-efeito-joule-g05', 'medium', s,
      'O fusível deve ser ligado no fio da fase.', true,
      'Assim, ao fundir, a fase é interrompida e o aparelho fica desenergizado.'),
    mc4('fis-efeito-joule-g06', 'easy', s,
      'São aparelhos que usam o efeito Joule:',
      'chuveiro elétrico e torradeira',
      'geladeira e freezers',
      'televisor e rádio',
      'lâmpada fluorescente e DVD',
      'Resistências aquecidas convertem eletricidade em calor: chuveiro, torradeira, ferro e secador.'),
    trueFalse('fis-efeito-joule-g07', 'medium', s,
      'O aterramento da carcaça metálica dos aparelhos protege contra choques elétricos.', true,
      'Em caso de fuga de corrente para a carcaça, o aterramento desvia a corrente e aciona a proteção.'),
    numeric('fis-efeito-joule-g08', 'medium', s,
      `Um resistor de ${pj[1]} Ω é submetido a uma tensão de ${pj[0]} V. Qual é a potência dissipada nele, em watts? (responda só o número)`,
      pj[2],
      `P = U² ÷ R = ${pj[0]}² ÷ ${pj[1]} = ${pj[2]} W.`),
    mc4('fis-efeito-joule-g09', 'medium', s,
      'Em circuitos em série, o trecho que mais aquece é o de:',
      'maior resistência, pois a corrente é a mesma em todos',
      'menor resistência',
      'tensão menor',
      'seção maior dos fios',
      'Com i igual em toda a série, Q = R·i²·t: a maior resistência dissipa mais potência (P = R·i²).'),
    trueFalse('fis-efeito-joule-g10', 'hard', s,
      'Num mesmo filamento, dobrar a corrente multiplica por quatro o calor gerado.', true,
      'Q ∝ i²: 2² = 4 vezes mais calor; é o princípio do curto-circuito perigoso.')
  );
}

/* ---------- 9) fis-circuitos-residenciais ---------- */
{
  const s = 'fis-circuitos-residenciais';
  const Ur = pick([127, 220]);
  const ir = pick([10, 20]);
  gen.push(
    mc4('fis-circuitos-residenciais-g01', 'easy', s,
      'A instalação elétrica residencial traz os fios de fase, neutro e:',
      'terra (aterramento)',
      'sinal',
      'retorno',
      'neutro extra',
      'Fase (tensão), neutro (retorno) e terra (proteção): o padrão de entrada leva os três.'),
    trueFalse('fis-circuitos-residenciais-g02', 'easy', s,
      'As tomadas de uma casa são ligadas em paralelo entre si.', true,
      'Em paralelo, cada tomada recebe a tensão plena da rede e os aparelhos funcionam independentemente.'),
    mc4('fis-circuitos-residenciais-g03', 'easy', s,
      'O disjuntor do quadro elétrico desarma quando:',
      'a corrente excede o valor nominal (sobrecarga ou curto)',
      'a tensão aumenta',
      'a resistência diminui',
      'a frequência cai',
      'Contato térmico/magnético interno detecta corrente alta e abre o circuito.'),
    trueFalse('fis-circuitos-residenciais-g04', 'medium', s,
      'O fio terra não deve ser usado como condutor de corrente normal de trabalho.', true,
      'Ele serve só para proteção: desviar correntes de fuga e levar a carcaça a potencial de terra.'),
    mc4('fis-circuitos-residenciais-g05', 'medium', s,
      'A potência máxima que uma tomada suporta é limitada por:',
      'a corrente nominal do disjuntor e da fiação',
      'a cor dos fios',
      'a marca dos aparelhos',
      'a altura do prédio',
      'P máx = U × i máx: além disso, o disjuntor desarma e a fiação aquece.'),
    trueFalse('fis-circuitos-residenciais-g06', 'medium', s,
      'Ligar dois aparelhos de alta potência em um mesmo circuito (por benjamins) pode sobrecarregá-lo.', true,
      'As potências somam: corrente total pode exceder o limite da fiação e do disjuntor.'),
    mc4('fis-circuitos-residenciais-g07', 'medium', s,
      'O curto-circuito entre fase e neutro provoca:',
      'corrente muito alta, que desarma o disjuntor ou aquece a fiação',
      'corrente nula',
      'aumento da resistência',
      'queda da tensão para zero sem corrente',
      'R do caminho ≈ 0: i = U/R enorme; por isso disjuntores e fusíveis existem.'),
    numeric('fis-circuitos-residenciais-g08', 'medium', s,
      `Um circuito de ${Ur} V é protegido por disjuntor de ${ir} A. Qual é a potência máxima desse circuito, em watts? (responda só o número)`,
      Ur * ir,
      `P máx = U × i = ${Ur} × ${ir} = ${Ur * ir} W.`),
    trueFalse('fis-circuitos-residenciais-g09', 'medium', s,
      'O disjuntor deve ser dimensionado conforme a capacidade da fiação, não conforme a soma dos aparelhos.', true,
      'A fiação é o componente protegido: um disjuntor muito forte deixa os fios aquecerem sem desarmar.'),
    mc4('fis-circuitos-residenciais-g10', 'hard', s,
      'No Brasil, a tensão residencial adotada é:',
      '127 V ou 220 V, conforme a região',
      'sempre 110 V',
      'sempre 380 V monofásica',
      'sempre 24 V',
      'Cada concessionária define a tensão padrão da sua área; 380 V é típico de motores trifásicos.')
  );
}

/* ---------- 10) fis-aplicacoes-eletrostatica ---------- */
{
  const s = 'fis-aplicacoes-eletrostatica';
  gen.push(
    mc4('fis-aplicacoes-eletrostatica-g01', 'easy', s,
      'O para-raios protege edifícios porque:',
      'ioniza o ar e conduz a carga da descarga diretamente à terra',
      'repele os raios com carga positiva',
      'absorve a energia do relâmpago como bateria',
      'aumenta a resistência do edifício',
      'A ponta do para-raios concentra o campo e estabelece um caminho de baixa resistência até o aterramento.'),
    trueFalse('fis-aplicacoes-eletrostatica-g02', 'easy', s,
      'Na pintura eletrostática, as gotas de tinta carregadas são atraídas pela peça aterrada.', true,
      'A diferença de potencial faz a tinta aderir até às faces internas da peça, com pouco desperdício.'),
    mc4('fis-aplicacoes-eletrostatica-g03', 'easy', s,
      'Impressoras laser e fotocopiadoras usam a eletrostática para:',
      'fixar o toner (pó carregado) no papel',
      'derreter o papel',
      'resfriar o fusível',
      'digitalizar a imagem apenas com lasers',
      'Um tambor carregado atrai o toner carregado negativamente e depois o fixa no papel.'),
    trueFalse('fis-aplicacoes-eletrostatica-g04', 'medium', s,
      'Filtros eletrostáticos de usinas e indústrias atraem as partículas de fuligem cargueiras para placas.', true,
      'As cinzas carregadas são atraídas e retidas em placas polarizadas, limpando a atmosfera.'),
    mc4('fis-aplicacoes-eletrostatica-g05', 'medium', s,
      'Caminhões-tanque que transportam combustíveis arrastam correntes de metal encostadas no solo para:',
      'dissipar a carga estática gerada pelo movimento do líquido',
      'reduzir o peso do veículo',
      'aumentar a fricção com o solo',
      'evitar ferrugem',
      'O líquido em movimento gera carga por atrito; a corrente aterrada evita o acúmulo e a faísca.'),
    trueFalse('fis-aplicacoes-eletrostatica-g06', 'medium', s,
      'Em dias muito secos, encostar em uma maçaneta pode causar um choque por descarga eletrostática.', true,
      'O ar seco não dissipe a carga do corpo; ao tocar um condutor, a carga salta (faísca).'),
    mc4('fis-aplicacoes-eletrostatica-g07', 'medium', s,
      'Durante uma tempestade, estar dentro de um carro fechado oferece proteção porque:',
      'a carroceria atua como gaiola de Faraday, conduzindo a corrente por fora dos ocupantes',
      'os pneus de borracha isolam completamente o carro',
      'o vidro reflete os raios',
      'o motor fica desligado',
      'A corrente da descarga circula pela carcaça metálica (gaiola de Faraday), ficando os ocupantes protegidos.'),
    trueFalse('fis-aplicacoes-eletrostatica-g08', 'medium', s,
      'Após pentear o cabelo com pente plástico, os fios se repelem entre si.', true,
      'Atrito carrega cada fio com o mesmo sinal: cargas iguais se repelem e os fios se afastam.'),
    mc4('fis-aplicacoes-eletrostatica-g09', 'medium', s,
      'No eletroscópio, as folhas se abrem porque elas:',
      'adquirem cargas de mesmo sinal e se repelem',
      'perdem massa',
      'são aquecidas pela carga',
      'adquirem cargas de sinais opostos',
      'Cargas iguais nas duas folhas: a repulsão eletrostática abre as folhas.'),
    mc4('fis-aplicacoes-eletrostatica-g10', 'hard', s,
      'A descarga eletrostática é preocupante na indústria de eletrônica porque:',
      'pode danificar componentes sensíveis ao tocar as conexões',
      'aumenta a resistência dos chips',
      'atrai poeira magnética',
      'esfria os circuitos',
      'Centenas de volts estáticos do corpo humano já perfuram isolamentos finos de semicondutores; usa-se pulseira antiestática.')
  );
}

export default gen;