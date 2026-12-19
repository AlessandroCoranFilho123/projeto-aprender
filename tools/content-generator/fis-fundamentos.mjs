// Gerador de questões do tema Fundamentos da Física (12 skills, 120 questões).
// Todo gabarito numérico é calculado aqui. Uso:
//   node tools/content-generator/run.mjs tools/content-generator/fis-fundamentos.mjs content/physics/fundamentos/questions/questoes.yml --write
import {
  randint,
  pick,
  numeric,
  numericValue,
  decimal,
  trueFalse,
  mc4,
  multipleChoice,
} from './lib.mjs';

const gen = [];
const G = 10; // gravidade adotada nas questões (m/s²)

/* ---------- 1) fis-grandezas-unidades ---------- */
{
  const s = 'fis-grandezas-unidades';
  const k = randint(2, 10);
  const vms = 5 * k;
  const vkmh = Math.round(vms * 3.6);
  const h = randint(2, 9);
  const min = 10 * randint(1, 5);
  const gramas = 50 * h + 250;
  gen.push(
    numeric('fis-grandezas-unidades-g01', 'easy', s,
      `Converta ${vkmh} km/h para m/s. (responda só o número)`, vms,
      `Divide-se por 3,6: ${vkmh} ÷ 3,6 = ${vms} m/s.`),
    numeric('fis-grandezas-unidades-g02', 'easy', s,
      `Quantos segundos há em ${h} h e ${min} min? (responda só o número)`,
      h * 3600 + min * 60,
      `${h} h = ${h * 3600} s; ${min} min = ${min * 60} s; total ${h * 3600 + min * 60} s.`),
    mc4('fis-grandezas-unidades-g03', 'easy', s,
      'Qual é a unidade fundamental de comprimento no SI?',
      'metro', 'quilômetro', 'milímetro', 'litro',
      'O metro (m) é a unidade fundamental de comprimento; quilômetro e milímetro são múltiplos/submúltiplos, e o litro mede volume.'),
    trueFalse('fis-grandezas-unidades-g04', 'easy', s,
      'O quilograma é uma unidade fundamental do SI.', true,
      'O quilograma (kg) é a unidade fundamental de massa do SI.'),
    numericValue('fis-grandezas-unidades-g05', 'medium', s,
      `Quantos quilogramas há em ${gramas} g? (responda com decimal, ex.: 3,5)`,
      decimal(gramas / 1000),
      `Divide-se por 1000: ${gramas} g = ${String(gramas / 1000).replace('.', ',')} kg.`),
    mc4('fis-grandezas-unidades-g06', 'medium', s,
      'Qual alternativa apresenta uma unidade derivada?',
      'metro por segundo (m/s)', 'quilograma (kg)', 'segundo (s)', 'kelvin (K)',
      'm/s é derivada (comprimento sobre tempo); kg, s e K são fundamentais no SI.'),
    numeric('fis-grandezas-unidades-g07', 'medium', s,
      `Um corredor mantém velocidade média de ${vms} m/s. Quantos km/h isso representa? (responda só o número)`,
      vkmh,
      `Multiplica-se por 3,6: ${vms} × 3,6 = ${vkmh} km/h.`),
    trueFalse('fis-grandezas-unidades-g08', 'medium', s,
      'O prefixo "quilo", no SI, indica o fator 1000.', true,
      'quilo (k) = 10³; mile (m) = 10⁻³.'),
    numeric('fis-grandezas-unidades-g09', 'hard', s,
      `Um trem percorre ${6 * k} km em 2 h. Qual é a velocidade média em km/h? (responda só o número)`,
      3 * k,
      `v = ${6 * k} km ÷ 2 h = ${3 * k} km/h.`),
    mc4('fis-grandezas-unidades-g10', 'hard', s,
      'Um newton (N) corresponde a:',
      'kg·m/s²', 'kg·m/s', 'kg/m/s²', 'm/s²',
      'Da 2ª lei de Newton: 1 N acelera 1 kg a 1 m/s², logo N = kg·m/s².')
  );
}

/* ---------- 2) fis-vetores ---------- */
{
  const s = 'fis-vetores';
  const triples = [[3, 4, 5], [6, 8, 10], [5, 12, 13], [9, 12, 15]];
  const [a, b, hip] = pick(triples);
  const f1 = randint(12, 30);
  const f2 = randint(3, f1 - 2);
  gen.push(
    mc4('fis-vetores-g01', 'easy', s,
      'Qual das grandezas a seguir é vetorial?',
      'força', 'massa', 'temperatura', 'tempo',
      'Vetor possui módulo, direção e sentido; força é vetor. Massa, temperatura e tempo são escalares.'),
    trueFalse('fis-vetores-g02', 'easy', s,
      'A massa é uma grandeza escalar.', true,
      'Massa tem só módulo; não possui direção nem sentido.'),
    mc4('fis-vetores-g03', 'easy', s,
      'Um carro percorre 50 km em uma estrada. Esses 50 km representam:',
      'a distância percorrida',
      'o deslocamento',
      'a velocidade média',
      'a aceleração média',
      'É o trajeto efetivamente seguido (escalar). O deslocamento ligaria apenas os pontos inicial e final.'),
    numeric('fis-vetores-g04', 'medium', s,
      `Duas forças de mesmo sentido, ${f1} N e ${f2} N, têm resultante de quantos newtons? (responda só o número)`,
      f1 + f2,
      `Mesmo sentido: somam-se os módulos: ${f1} + ${f2} = ${f1 + f2} N.`),
    numeric('fis-vetores-g05', 'medium', s,
      `Duas forças de sentidos opostos, ${f1} N e ${f2} N, têm resultante de quantos newtons? (responda só o número)`,
      f1 - f2,
      `Sentidos opostos: subtraem-se os módulos: ${f1} − ${f2} = ${f1 - f2} N, na direção da maior.`),
    numeric('fis-vetores-g06', 'medium', s,
      `Dois vetores perpendiculares têm módulos ${a} e ${b}. Qual é o módulo da resultante? (responda só o número)`,
      hip,
      `Pitágoras: raiz quadrada de ${a}² + ${b}² = raiz quadrada de ${hip * hip} = ${hip}.`),
    trueFalse('fis-vetores-g07', 'medium', s,
      'O módulo do deslocamento pode ser maior que a distância percorrida.', false,
      'O deslocamento é o menor trajeto entre os extremos; a distância é o trajeto efetivo. Logo, deslocamento é sempre menor ou igual à distância.'),
    mc4('fis-vetores-g08', 'medium', s,
      'A resultante de dois vetores é máxima quando eles são:',
      'paralelos e de mesmo sentido',
      'paralelos e de sentidos opostos',
      'perpendiculares',
      'inclinados de 45 graus',
      'No mesmo sentido os módulos se somam por inteiro; em sentidos opostos se subtraem; em ângulos intermediários o valor é parcial.'),
    numeric('fis-vetores-g09', 'hard', s,
      `A resultante de dois vetores perpendiculares mede ${hip * 2} e um deles mede ${a * 2}. Qual é o módulo do outro? (responda só o número)`,
      b * 2,
      `Pitágoras invertido: raiz quadrada de ${hip * 2}² − ${a * 2}² = raiz quadrada de ${(hip * hip - a * a) * 4} = ${b * 2}.`),
    numeric('fis-vetores-g10', 'hard', s,
      `Uma pessoa caminha ${a} km para leste e ${b} km para norte. Qual é o módulo do deslocamento, em km? (responda só o número)`,
      hip,
      `Trajetória perpendicular: raiz quadrada de ${a}² + ${b}² = ${hip} km.`)
  );
}

/* ---------- 3) fis-cinematica-conceitos ---------- */
{
  const s = 'fis-cinematica-conceitos';
  const vt = randint(20, 80);
  const tt = randint(2, 6);
  const d = vt * tt;
  const t = tt;
  gen.push(
    mc4('fis-cinematica-conceitos-g01', 'easy', s,
      'A cinemática estuda:',
      'a descrição do movimento dos corpos',
      'as causas que produzem o movimento',
      'as transformações de energia',
      'a estrutura da matéria',
      'A cinemática descreve posição, velocidade e aceleração sem tratar das causas; quem estuda as causas é a dinâmica.'),
    trueFalse('fis-cinematica-conceitos-g02', 'easy', s,
      'Para descrever o movimento de um corpo é necessário escolher um sistema de referência.', true,
      'Repouso e movimento são relativos: o mesmo corpo pode estar em repouso para um observador e em movimento para outro.'),
    mc4('fis-cinematica-conceitos-g03', 'easy', s,
      'O deslocamento é definido como:',
      'o vetor que liga a posição inicial à posição final',
      'o trajeto efetivamente percorrido',
      'uma grandeza que nunca é negativa',
      'A distância é o trajeto percorrido (escalar); o deslocamento é o vetor entre os extremos do movimento.'),
    numeric('fis-cinematica-conceitos-g04', 'easy', s,
      `Um trem percorre ${d} km em ${t} h. Qual é a velocidade média em km/h? (responda só o número)`,
      d / t,
      `vm = ${d} ÷ ${t} = ${d / t} km/h.`),
    trueFalse('fis-cinematica-conceitos-g05', 'medium', s,
      'A velocidade média depende do deslocamento total e do intervalo de tempo, não dos detalhes do trajeto.', true,
      'vm = deslocamento ÷ tempo total; o caminho detalhado não entra no cálculo.'),
    mc4('fis-cinematica-conceitos-g06', 'medium', s,
      'Um carro passa pelo km 40 às 10h e pelo km 100 às 11h. A velocidade média no trecho foi:',
      '60 km/h', '40 km/h', '100 km/h', '70 km/h',
      'Deslocamento 100 − 40 = 60 km em 1 h: vm = 60 km/h.'),
    mc4('fis-cinematica-conceitos-g07', 'medium', s,
      'A velocidade instantânea difere da velocidade média porque:',
      'é a velocidade no instante observado',
      'só existe em trajetórias curvas',
      'é sempre maior que a média',
      'é uma grandeza escalar, enquanto a média é vetor',
      'A instantânea é o limite da média quando o intervalo de tempo tende a zero, ou seja, a velocidade em um instante.'),
    numeric('fis-cinematica-conceitos-g08', 'hard', s,
      `Um carro percorre ${6 * t} km na primeira hora e ${4 * t} km na hora seguinte. Qual é a velocidade média do percurso, em km/h? (responda só o número)`,
      (6 * t + 4 * t) / 2,
      `Distância total ${6 * t} + ${4 * t} = ${10 * t} km em 2 h: vm = ${10 * t} ÷ 2 = ${(10 * t) / 2} km/h.`),
    mc4('fis-cinematica-conceitos-g09', 'hard', s,
      'Um ônibus faz três trechos de 1 h cada, às velocidades 20, 40 e 60 km/h. A velocidade média do percurso é:',
      '40 km/h', '30 km/h', '50 km/h', '60 km/h',
      'Distância total 20 + 40 + 60 = 120 km em 3 h: vm = 40 km/h. Não se faz a média simples das velocidades.'),
    trueFalse('fis-cinematica-conceitos-g10', 'hard', s,
      'Em um movimento de velocidade constante, a velocidade média coincide com a velocidade instantânea em qualquer instante.', true,
      'Com v constante não há variação: média e instantânea são iguais em todo o movimento.')
  );
}

/* ---------- 4) fis-mru ---------- */
{
  const s = 'fis-mru';
  const v = randint(10, 30);
  const t = randint(3, 15);
  const d = v * t;
  const v4 = randint(10, 40);
  const t4 = randint(4, 12);
  const d4 = v4 * t4;
  const k2 = randint(2, 6);
  const vkmh2 = 18 * k2;
  const m2 = randint(2, 9);
  const tmin = 10 * m2;
  const dm = 3000 * k2 * m2;
  const v1 = randint(3, 10);
  const v2 = randint(2, 9);
  const tempo = randint(4, 12);
  const vA = randint(40, 90);
  const vB = randint(40, 90);
  const thenq = randint(1, 3);
  gen.push(
    numeric('fis-mru-g01', 'easy', s,
      `Um carro move-se em MRU a ${v} m/s. Que distância ele percorre em ${t} s? (responda só o número)`,
      d,
      `d = v × t = ${v} × ${t} = ${d} m.`),
    trueFalse('fis-mru-g02', 'easy', s,
      'No MRU a velocidade é constante e a aceleração é nula.', true,
      'MRU (movimento retilíneo uniforme): trajetória reta, velocidade constante, aceleração nula.'),
    mc4('fis-mru-g03', 'easy', s,
      'No gráfico posição × tempo de um MRU, a velocidade é dada por:',
      'o coeficiente angular da reta',
      'a área sob a reta',
      'o ponto onde a reta corta o eixo',
      'a inclinação da curva',
      's = s0 + v·t é uma reta; seu coeficiente angular é a velocidade. A área sob s × t não tem interpretação em MRU.'),
    numeric('fis-mru-g04', 'medium', s,
      `Um móvel percorre ${d4} m em ${t4} s, em MRU. Qual é a velocidade, em m/s? (responda só o número)`,
      v4,
      `v = d ÷ t = ${d4} ÷ ${t4} = ${v4} m/s.`),
    mc4('fis-mru-g05', 'medium', s,
      'Em MRU, a razão entre o deslocamento e o tempo transcorrido:',
      'é constante e igual à velocidade',
      'aumenta com o tempo',
      'diminui com o tempo',
      'depende da aceleração',
      'Velocidade constante: d ÷ t vale o mesmo em qualquer intervalo e é exatamente a velocidade do movimento.'),
    trueFalse('fis-mru-g06', 'medium', s,
      'No gráfico velocidade × tempo de um MRU, a área sob a reta representa o deslocamento.', true,
      'Área = v × tempo = deslocamento no intervalo.'),
    numeric('fis-mru-g07', 'medium', s,
      `Um trem viaja a ${vkmh2} km/h durante ${tmin} minutos. Qual é a distância percorrida, em metros? (responda só o número)`,
      dm,
      `${vkmh2} km/h equivalem a ${5 * k2} m/s; ${tmin} min = ${600 * m2} s; d = ${5 * k2} × ${600 * m2} = ${dm} m.`),
    mc4('fis-mru-g08', 'medium', s,
      'O gráfico velocidade × tempo de um MRU é:',
      'uma reta paralela ao eixo do tempo',
      'uma reta inclinada passando pela origem',
      'uma parábola',
      'uma reta com coeficiente angular negativo',
      'Velocidade constante: linha horizontal no gráfico v × t. Reta inclinada no v × t indica MRUV.'),
    numeric('fis-mru-g09', 'hard', s,
      `Duas pessoas partem do mesmo ponto em sentidos opostos: uma a ${v1} m/s e outra a ${v2} m/s. Após ${tempo} s, qual é a distância entre elas, em metros? (responda só o número)`,
      (v1 + v2) * tempo,
      `Sentidos opostos somam as velocidades: ${v1} + ${v2} = ${v1 + v2} m/s; em ${tempo} s: ${(v1 + v2) * tempo} m.`),
    numeric('fis-mru-g10', 'hard', s,
      `Duas cidades distam ${(vA + vB) * thenq} km. Dois carros partem simultaneamente uma da outra, em sentido um ao outro, um a ${vA} km/h e outro a ${vB} km/h. Em quantas horas se encontram? (responda só o número)`,
      thenq,
      `Velocidade de aproximação: ${vA} + ${vB} = ${vA + vB} km/h; tempo = ${(vA + vB) * thenq} ÷ ${vA + vB} = ${thenq} h.`)
  );
}

/* ---------- 5) fis-muv ---------- */
{
  const s = 'fis-muv';
  const v0 = pick([0, 5, 10, 15, 20]);
  const a = randint(2, 6);
  const t = pick([2, 4, 6]);
  const v = v0 + a * t;
  const dist = v0 * t + (a * t * t) / 2;
  const freio = pick([[20, 4, 5], [40, 4, 10], [30, 6, 5], [24, 8, 3]]);
  const tor = pick([[10, 5, 10], [20, 4, 50], [10, 2, 25], [20, 10, 20]]);
  const parada = pick([[20, 4, 50], [30, 9, 50], [40, 8, 100], [20, 10, 20]]);
  gen.push(
    numeric('fis-muv-g01', 'easy', s,
      `Um móvel em MRUV parte com velocidade inicial de ${v0} m/s e aceleração constante de ${a} m/s². Qual é a velocidade após ${t} s? (responda só o número)`,
      v,
      `v = v0 + a·t = ${v0} + ${a} × ${t} = ${v} m/s.`),
    trueFalse('fis-muv-g02', 'easy', s,
      'Em MRUV a aceleração é constante.', true,
      'MRUV (movimento uniformemente variado): aceleração constante; a velocidade varia de forma linear com o tempo.'),
    mc4('fis-muv-g03', 'easy', s,
      'No gráfico velocidade × tempo de um MRUV, o coeficiente angular da reta representa:',
      'a aceleração',
      'o deslocamento',
      'a velocidade',
      'a posição inicial',
      'v = v0 + a·t é uma reta no gráfico v × t; o coeficiente angular é a aceleração. A área sob a reta é o deslocamento.'),
    numeric('fis-muv-g04', 'medium', s,
      `Um móvel parte com ${v0} m/s e aceleração de ${a} m/s². Que distância ele percorre em ${t} s? (responda só o número, em metros)`,
      dist,
      `d = v0·t + (a·t²)/2 = ${v0} × ${t} + (${a} × ${t * t}) / 2 = ${dist} m.`),
    numeric('fis-muv-g05', 'medium', s,
      `Um carro a ${freio[0]} m/s freia com desaceleração constante de ${freio[1]} m/s² até parar. Quanto tempo leva, em segundos? (responda só o número)`,
      freio[2],
      `t = v ÷ a = ${freio[0]} ÷ ${freio[1]} = ${freio[2]} s.`),
    numeric('fis-muv-g06', 'medium', s,
      `Um corpo parte do repouso com aceleração de ${tor[1]} m/s² e percorre ${tor[2]} m. Qual é a velocidade final, em m/s? (responda só o número)`,
      tor[0],
      `Torricelli: v² = 2·a·d = ${2 * tor[1] * tor[2]}, logo v = ${tor[0]} m/s.`),
    trueFalse('fis-muv-g07', 'medium', s,
      'Em MRUV, a velocidade média em um intervalo é a média aritmética entre as velocidades inicial e final.', true,
      'Com aceleração constante, vm = (v0 + v) ÷ 2.'),
    mc4('fis-muv-g08', 'medium', s,
      'A velocidade média de um MRUV em um intervalo é dada por:',
      '(v0 + v) ÷ 2',
      'v0 × v',
      'v − v0',
      '(v − v0) ÷ 2',
      'A velocidade varia linearmente com o tempo; a média ocupa o ponto médio do intervalo.'),
    numeric('fis-muv-g09', 'hard', s,
      `Um móvel em MRUV atinge ${v} m/s após ${t} s, com aceleração de ${a} m/s². Qual era a velocidade inicial, em m/s? (responda só o número)`,
      v0,
      `v0 = v − a·t = ${v} − ${a} × ${t} = ${v0} m/s.`),
    numeric('fis-muv-g10', 'hard', s,
      `Um carro a ${parada[0]} m/s freia com desaceleração de ${parada[1]} m/s². Qual é a distância de frenagem, em metros? (responda só o número)`,
      parada[2],
      `Torricelli: d = v0² ÷ (2a) = ${parada[0] * parada[0]} ÷ ${2 * parada[1]} = ${parada[2]} m.`)
  );
}

/* ---------- 6) fis-queda-livre ---------- */
{
  const s = 'fis-queda-livre';
  const t1 = randint(2, 5);
  const t2 = randint(2, 5);
  const t5 = randint(2, 5);
  const t6 = randint(2, 5);
  const v0l = pick([20, 30, 40]);
  const v0l2 = pick([20, 30, 40]);
  gen.push(
    numeric('fis-queda-livre-g01', 'easy', s,
      `Adote g = 10 m/s². Um corpo cai do repouso. Qual é a velocidade, em m/s, após ${t1} s de queda? (responda só o número)`,
      10 * t1,
      `v = g·t = 10 × ${t1} = ${10 * t1} m/s.`),
    trueFalse('fis-queda-livre-g02', 'easy', s,
      'No vácuo, todos os corpos caem com a mesma aceleração, independentemente da massa.', true,
      'Sem resistência do ar, a aceleração é g para todos os corpos; Galileo demonstrou isso empiricamente.'),
    mc4('fis-queda-livre-g03', 'easy', s,
      'Em queda livre, partindo do repouso, a velocidade:',
      'cresce de forma linear com o tempo',
      'permanece constante',
      'decresce com o tempo',
      'é nula durante toda a queda',
      'v = g·t: a velocidade é proporcional ao tempo; a aceleração é constante.'),
    numeric('fis-queda-livre-g04', 'medium', s,
      `Adote g = 10 m/s². Um corpo cai do repouso durante ${t2} s. Que altura ele cai, em metros? (responda só o número)`,
      5 * t2 * t2,
      `h = g·t² ÷ 2 = 10 × ${t2}² ÷ 2 = ${5 * t2 * t2} m.`),
    numeric('fis-queda-livre-g05', 'medium', s,
      `Adote g = 10 m/s². Um corpo cai do repouso e percorre ${5 * t5 * t5} m. Quantos segundos durou a queda? (responda só o número)`,
      t5,
      `t² = 2h ÷ g = ${10 * t5 * t5} ÷ 10 = ${t5 * t5}; t = ${t5} s.`),
    numeric('fis-queda-livre-g06', 'medium', s,
      `Adote g = 10 m/s². Um corpo cai do repouso de uma altura de ${5 * t6 * t6} m. Qual é a velocidade ao chegar ao solo, em m/s? (responda só o número)`,
      10 * t6,
      `v² = 2·g·h = ${2 * 10 * 5 * t6 * t6}; v = ${10 * t6} m/s.`),
    trueFalse('fis-queda-livre-g07', 'medium', s,
      'No ponto mais alto de uma bola lançada verticalmente, a velocidade é nula, mas a aceleração continua valendo g.', true,
      'A velocidade inverte o sinal no topo; a gravidade atua o tempo todo, para baixo.'),
    numeric('fis-queda-livre-g08', 'hard', s,
      `Adote g = 10 m/s². Uma bola é lançada verticalmente para cima com ${v0l} m/s. Qual é a altura máxima, em metros? (responda só o número)`,
      (v0l * v0l) / 20,
      `h = v0² ÷ (2g) = ${v0l * v0l} ÷ 20 = ${(v0l * v0l) / 20} m.`),
    numeric('fis-queda-livre-g09', 'hard', s,
      `Adote g = 10 m/s². Uma bola é lançada verticalmente para cima com ${v0l2} m/s. Quantos segundos ela fica no ar? Despreze a resistência do ar. (responda só o número)`,
      v0l2 / 5,
      `Subida: v0 ÷ g = ${v0l2 / 5} s; descida igual: tempo total = ${2 * (v0l2 / 5)} s.`),
    mc4('fis-queda-livre-g10', 'hard', s,
      'No vácuo, uma esfera pesada e uma leve são soltas da mesma altura. Elas chegam ao solo:',
      'ao mesmo tempo',
      'a pesada chega primeiro',
      'a leve chega primeiro',
      'dependendo do formato',
      'Sem resistência do ar, a aceleração é a mesma (g) para todos os corpos: chegam juntas.')
  );
}

/* ---------- 7) fis-leis-newton ---------- */
{
  const s = 'fis-leis-newton';
  const m = randint(2, 15);
  const ac = randint(1, 8);
  const pesoM = randint(5, 90);
  const f1 = randint(20, 80);
  const f2 = randint(5, f1 - 1);
  const fm = pick([[40, 80, 2], [50, 100, 2], [60, 120, 2], [80, 80, 1]]);
  const f3 = 10 * randint(2, 12);
  gen.push(
    mc4('fis-leis-newton-g01', 'easy', s,
      'Pela 1ª lei de Newton (princípio da inércia), um corpo em repouso ou em movimento retilíneo uniforme só muda seu estado de movimento quando:',
      'uma força resultante age sobre ele',
      'qualquer força age sobre ele',
      'ele está no solo',
      'sua massa aumenta',
      'Forças que se cancelam não alteram o estado de movimento; só uma força resultante não nula o altera.'),
    trueFalse('fis-leis-newton-g02', 'easy', s,
      'Na 3ª lei de Newton, ação e reação atuam em corpos diferentes.', true,
      'A força de A em B e a de B em A têm mesmo módulo e sentidos opostos, mas agem em corpos distintos (não se cancelam).'),
    numeric('fis-leis-newton-g03', 'easy', s,
      `Uma força resultante de ${m * ac} N atua sobre um corpo de ${m} kg. Qual é a aceleração, em m/s²? (responda só o número)`,
      ac,
      `a = F ÷ m = ${m * ac} ÷ ${m} = ${ac} m/s².`),
    numeric('fis-leis-newton-g04', 'medium', s,
      `Qual é o peso, em newtons, de um corpo de ${pesoM} kg? Adote g = 10 m/s². (responda só o número)`,
      pesoM * G,
      `P = m × g = ${pesoM} × ${G} = ${pesoM * G} N.`),
    numeric('fis-leis-newton-g05', 'medium', s,
      `Duas forças de mesmo sentido, ${f1} N e ${f2} N, atuam sobre um corpo. Qual é a resultante, em newtons? (responda só o número)`,
      f1 + f2,
      `Mesmo sentido: somam-se os módulos: ${f1} + ${f2} = ${f1 + f2} N.`),
    numeric('fis-leis-newton-g06', 'medium', s,
      `Duas forças de sentidos opostos, ${f1} N e ${f2} N, atuam sobre um corpo. Qual é a resultante, em newtons? (responda só o número)`,
      f1 - f2,
      `Sentidos opostos: subtraem-se os módulos: ${f1} − ${f2} = ${f1 - f2} N.`),
    mc4('fis-leis-newton-g07', 'medium', s,
      'Sobre a massa e o peso de um corpo, é correto dizer:',
      'a massa é constante; o peso depende da gravidade local',
      'massa e peso são a mesma grandeza',
      'o peso é medido em quilogramas',
      'a massa varia com a localização',
      'Massa (kg) é quantidade de matéria e não muda; peso (N) = m·g e varia conforme o local.'),
    numeric('fis-leis-newton-g08', 'medium', s,
      `Sobre um corpo de ${fm[0]} kg atua uma força resultante de ${fm[1]} N. Qual é a aceleração, em m/s²? (responda só o número)`,
      fm[2],
      `a = F ÷ m = ${fm[1]} ÷ ${fm[0]} = ${fm[2]} m/s².`),
    trueFalse('fis-leis-newton-g09', 'hard', s,
      'A força normal exercida por um suporte sobre um corpo é sempre igual ao peso do corpo.', false,
      'Em planos inclinados, em ascensores acelerando ou com outras forças atuando, a normal difere do peso. Só no caso simples (repouso em plano horizontal) a normal equivale ao peso.'),
    numeric('fis-leis-newton-g10', 'hard', s,
      `Um corpo de massa ${Math.round(f3 / G)} kg é puxado por uma força horizontal de ${f3} N, sem atrito. Qual é a aceleração, em m/s²? (responda só o número)`,
      G,
      `a = F ÷ m = ${f3} ÷ ${Math.round(f3 / G)} = ${G} m/s².`)
  );
}

/* ---------- 8) fis-trabalho-energia ---------- */
{
  const s = 'fis-trabalho-energia';
  const F = randint(5, 40);
  const d = randint(2, 20);
  const me = 2 * randint(2, 10);
  const ve = randint(2, 10);
  const mp = randint(2, 30);
  const hp = randint(2, 20);
  const tw = randint(2, 10);
  const pw = randint(10, 80);
  const tw2 = pick([2, 5, 10]);
  const mp2 = randint(2, 20);
  const hp2 = randint(2, 15);
  const teo = pick([[4, 50, 4, 10], [4, 25, 8, 10], [8, 400, 4, 20], [8, 200, 8, 20], [2, 8, 2, 4]]);
  gen.push(
    numeric('fis-trabalho-energia-g01', 'easy', s,
      `Uma força constante de ${F} N move um corpo ${d} m na mesma direção da força. Qual é o trabalho, em joules? (responda só o número)`,
      F * d,
      `W = F × d = ${F} × ${d} = ${F * d} J.`),
    trueFalse('fis-trabalho-energia-g02', 'easy', s,
      'No SI, trabalho e energia são medidos em joules (J).', true,
      '1 J = 1 N·m: trabalho é força vezes deslocamento na direção da força.'),
    mc4('fis-trabalho-energia-g03', 'easy', s,
      'O trabalho de uma força é nulo quando ela é:',
      'perpendicular ao deslocamento',
      'paralela ao deslocamento',
      'contrária ao deslocamento',
      'igual à força peso',
      'W = F·d·cos θ: com θ = 90°, cos 90° = 0 e o trabalho é nulo (exemplo clássico: a força normal no movimento horizontal).'),
    numeric('fis-trabalho-energia-g04', 'medium', s,
      `Qual é a energia cinética de um corpo de ${me} kg movido a ${ve} m/s? (responda só o número, em joules)`,
      (me / 2) * ve * ve,
      `Ec = ½·m·v² = ½ × ${me} × ${ve}² = ${(me / 2) * ve * ve} J.`),
    numeric('fis-trabalho-energia-g05', 'medium', s,
      `Qual é a energia potencial gravitacional de um corpo de ${mp} kg na altura de ${hp} m? Adote g = 10 m/s². (responda só o número, em joules)`,
      mp * G * hp,
      `Ep = m·g·h = ${mp} × ${G} × ${hp} = ${mp * G * hp} J.`),
    numeric('fis-trabalho-energia-g06', 'medium', s,
      `Uma máquina realiza ${pw * tw} J de trabalho em ${tw} s. Qual é a potência, em watts? (responda só o número)`,
      pw,
      `P = W ÷ t = ${pw * tw} ÷ ${tw} = ${pw} W.`),
    trueFalse('fis-trabalho-energia-g07', 'medium', s,
      'Quando um corpo sobe, o trabalho da força peso é negativo.', true,
      'Peso para baixo e deslocamento para cima formam ângulo de 180°: W = −m·g·h.'),
    numeric('fis-trabalho-energia-g08', 'hard', s,
      `Uma força resultante de ${teo[1]} N atua sobre um corpo de ${teo[0]} kg ao longo de ${teo[2]} m, partindo do repouso. Qual é a velocidade final, em m/s? (responda só o número)`,
      teo[3],
      `Teorema do trabalho e da energia: W = F·d = ${teo[1] * teo[2]} J = ½·${teo[0]}·v²; v = ${teo[3]} m/s.`),
    numeric('fis-trabalho-energia-g09', 'hard', s,
      `Um guindaste eleva um corpo de ${mp2} kg a ${hp2} m em ${tw2} s, com velocidade constante. Qual é a potência do guindaste, em watts? Adote g = 10 m/s². (responda só o número)`,
      (mp2 * G * hp2) / tw2,
      `W = m·g·h = ${mp2 * G * hp2} J; P = W ÷ t = ${mp2 * G * hp2} ÷ ${tw2} = ${(mp2 * G * hp2) / tw2} W.`),
    mc4('fis-trabalho-energia-g10', 'hard', s,
      'Na queda livre (sem atrito), a energia de um corpo se transforma de:',
      'energia potencial gravitacional em cinética',
      'energia cinética em potencial',
      'energia térmica em cinética',
      'energia química em elétrica',
      'A altura diminui (Ep cai) e a velocidade cresce (Ec aumenta); a soma Ec + Ep permanece constante.')
  );
}

/* ---------- 9) fis-quantidade-movimento ---------- */
{
  const s = 'fis-quantidade-movimento';
  const m1 = randint(2, 12);
  const v1 = randint(3, 15);
  const mv = pick([[2, 10], [3, 20], [4, 15], [6, 10], [2, 25], [5, 12]]);
  const col = pick([[4, 5, 6, 2], [6, 4, 2, 4], [3, 6, 3, 3], [5, 4, 5, 2]]);
  const fi = [randint(10, 60), randint(2, 9)];
  const rec = pick([[4, 30, 120, 1], [2, 45, 90, 1], [3, 40, 60, 2], [5, 24, 60, 2]]);
  gen.push(
    mc4('fis-quantidade-movimento-g01', 'easy', s,
      'A quantidade de movimento (momento linear) de um corpo é dada por:',
      'massa vezes velocidade',
      'força vezes tempo',
      'metade da massa vezes velocidade',
      'massa vezes aceleração',
      'Q = m·v, uma grandeza vetorial com a mesma direção e sentido da velocidade.'),
    trueFalse('fis-quantidade-movimento-g02', 'easy', s,
      'A quantidade de movimento é uma grandeza vetorial.', true,
      'Como a velocidade é vetor e a massa é escalar, Q = m·v tem direção e sentido da velocidade.'),
    numeric('fis-quantidade-movimento-g03', 'easy', s,
      `Um corpo de ${m1} kg move-se a ${v1} m/s. Qual é o módulo da sua quantidade de movimento? (responda só o número, em kg·m/s)`,
      m1 * v1,
      `Q = m·v = ${m1} × ${v1} = ${m1 * v1} kg·m/s.`),
    mc4('fis-quantidade-movimento-g04', 'easy', s,
      'A lei da conservação da quantidade de movimento vale quando:',
      'as forças externas sobre o sistema são nulas',
      'o sistema está em repouso',
      'há atrito presente',
      'os corpos têm massas iguais',
      'Se a resultante externa é nula, a quantidade de movimento total do sistema permanece constante.'),
    numeric('fis-quantidade-movimento-g05', 'medium', s,
      `Qual é o módulo da quantidade de movimento de um corpo de ${mv[0]} kg a ${mv[1]} m/s? (responda só o número, em kg·m/s)`,
      mv[0] * mv[1],
      `Q = m·v = ${mv[0]} × ${mv[1]} = ${mv[0] * mv[1]} kg·m/s.`),
    mc4('fis-quantidade-movimento-g06', 'medium', s,
      'Numa colisão perfeitamente inelástica entre dois corpos, o que se conserva é:',
      'apenas a quantidade de movimento',
      'apenas a energia cinética',
      'a quantidade de movimento e a energia cinética',
      'nenhuma grandeza',
      'Na colisão inelástica há perda de energia cinética (calor, deformação), mas Q total se conserva se não há forças externas.'),
    numeric('fis-quantidade-movimento-g07', 'medium', s,
      `Um carrinho de ${col[0]} kg a ${col[1]} m/s colide e fica grudado num bloco de ${col[2]} kg em repouso. Qual é a velocidade do conjunto após a colisão, em m/s? (responda só o número)`,
      col[3],
      `Conservação: ${col[0]} × ${col[1]} = (${col[0]} + ${col[2]}) × v; v = ${col[0] * col[1]} ÷ ${col[0] + col[2]} = ${col[3]} m/s.`),
    numeric('fis-quantidade-movimento-g08', 'medium', s,
      `Uma força constante de ${fi[0]} N atua sobre um corpo durante ${fi[1]} s. Qual é o módulo do impulso, em N·s? (responda só o número)`,
      fi[0] * fi[1],
      `Impulso = F × Δt = ${fi[0]} × ${fi[1]} = ${fi[0] * fi[1]} N·s.`),
    numeric('fis-quantidade-movimento-g09', 'hard', s,
      `Um canhão de brinquedo (${rec[2]} kg) dispara um projétil de ${rec[0]} kg a ${rec[1]} m/s. Qual é o recuo do canhão, em m/s? (responda só o número)`,
      rec[3],
      `Conservação de Q: ${rec[0]} × ${rec[1]} = ${rec[2]} × v; v = ${rec[0] * rec[1]} ÷ ${rec[2]} = ${rec[3]} m/s.`),
    mc4('fis-quantidade-movimento-g10', 'hard', s,
      'Um patinador empurra uma parede e acelera para o lado oposto. O princípio envolvido é:',
      'ação e reação (3ª lei) com conservação da quantidade de movimento',
      'apenas a 1ª lei de Newton',
      'conservação da energia potencial',
      'atrito estático',
      'O patinador exerce força na parede e a parede reage sobre ele; o sistema (patinador + parede + Terra) conserva Q: ele ganha momento em um sentido, a Terra em outro.')
  );
}

/* ---------- 10) fis-hidrostatica ---------- */
{
  const s = 'fis-hidrostatica';
  const h = randint(2, 20);
  const d = randint(300, 3000);
  const v = randint(2, 30);
  const prof = pick([[5, 1000], [10, 1000], [20, 1000], [8, 1250]]);
  const arq = pick([[4, 10, 40], [5, 8, 20], [6, 10, 30]]);
  gen.push(
    mc4('fis-hidrostatica-g01', 'easy', s,
      'A pressão hidrostática em um líquido depende:',
      'apenas da profundidade e da densidade do líquido',
      'da forma do recipiente',
      'da quantidade total de líquido',
      'da área da superfície',
      'P = ρ·g·h: só profundidade, densidade e gravidade importam; forma e volume total não entram.'),
    trueFalse('fis-hidrostatica-g02', 'easy', s,
      'A pressão em um ponto de um líquido age em todas as direções.', true,
      'Em um fluido em equilíbrio, a pressão em um ponto é a mesma em todas as direções (princípio de Pascal aplicado ao fluido).'),
    numeric('fis-hidrostatica-g03', 'easy', s,
      `Um mergulhador está a ${h} m de profundidade na água (ρ = 1000 kg/m³; g = 10 m/s²). Qual é a pressão hidrostática nesse ponto, em pascals? (responda só o número)`,
      10000 * h,
      `P = ρ·g·h = 1000 × 10 × ${h} = ${10000 * h} Pa.`),
    numeric('fis-hidrostatica-g04', 'medium', s,
      `Em um líquido de densidade ${prof[1]} kg/m³, a ${prof[0]} m de profundidade (g = 10 m/s²), qual é a pressão hidrostática, em pascals? (responda só o número)`,
      prof[1] * 10 * prof[0],
      `P = ρ·g·h = ${prof[1]} × 10 × ${prof[0]} = ${prof[1] * 10 * prof[0]} Pa.`),
    numeric('fis-hidrostatica-g05', 'medium', s,
      `Uma prensa hidráulica tem um pistão de ${arq[0]} cm² e outro de ${arq[1]} cm². Aplica-se uma força de ${arq[2]} N no pistão de ${arq[0]} cm². Que força o pistão de ${arq[1]} cm² exerce, em newtons? (responda só o número)`,
      (arq[2] * arq[1]) / arq[0],
      `Pressões iguais: F1/A1 = F2/A2: F2 = ${arq[2]} × ${arq[1]} ÷ ${arq[0]} = ${(arq[2] * arq[1]) / arq[0]} N.`),
    mc4('fis-hidrostatica-g06', 'medium', s,
      'O princípio de Pascal afirma que:',
      'pressão aplicada a um fluido confinado se transmite igualmente em todas as direções',
      'a pressão diminui com a profundidade',
      'líquidos não compressíveis não transmitem pressão',
      'a pressão depende da forma do recipiente',
      'Em presas hidráulicas, uma força pequena numa área pequena gera força grande numa área grande, pois a pressão se transmite integralmente.'),
    numeric('fis-hidrostatica-g07', 'medium', s,
      `Um corpo de volume ${v} dm³ é totalmente submerso em água (ρ = 1000 kg/m³; g = 10 m/s²). Qual é o empuxo sobre ele, em newtons? (responda só o número)`,
      10 * v,
      `E = ρ·g·V = 1000 × 10 × ${v / 1000} m³ = ${10 * v} N.`),
    trueFalse('fis-hidrostatica-g08', 'medium', s,
      'Dois pontos à mesma profundidade em um mesmo líquido estão sob a mesma pressão.', true,
      'P = ρ·g·h depende só da profundidade h (e de ρ e g); pontos equiprofundos têm a mesma pressão.'),
    numeric('fis-hidrostatica-g09', 'hard', s,
      `Um recipiente de base ${d} cm² está cheio d'água até ${h} m de altura (ρ = 1000 kg/m³; g = 10 m/s²). Qual é a força exercida pela água na base, em newtons? (responda só o número)`,
      h * d,
      `P = ρ·g·h = ${10000 * h} Pa; A = ${d} cm² = ${d / 10000} m²; F = P·A = ${h * d} N.`),
    mc4('fis-hidrostatica-g10', 'hard', s,
      'Um submarino flutua porque:',
      'seu peso é igual ao empuxo quando suas calotas estão parcialmente cheias',
      'sua massa é menor que a água',
      'não sofre pressão da água',
      'seu volume é infinito',
      'Pelo princípio de Arquimedes, flutua quando o empuxo (peso do água deslocada) equilibra seu peso; ajustar as calotas ajusta o peso médio.')
  );
}

/* ---------- 11) fis-termologia ---------- */
{
  const s = 'fis-termologia';
  const tc = 5 * randint(1, 12);
  const cal = pick([[2, 100, 5], [1, 50, 10], [3, 40, 30], [2, 50, 50]]);
  const convP = pick([[10, 50], [20, 68], [30, 86], [40, 104], [50, 122], [60, 140], [90, 194], [100, 212]]);
  const mq = 100 * randint(1, 4);
  const dtq = randint(5, 30);
  const m3 = 50 * randint(2, 8);
  const dt3 = 10 * randint(1, 3);
  const c3 = pick([1, 2, 4]);
  gen.push(
    mc4('fis-termologia-g01', 'easy', s,
      'Temperatura é uma medida de:',
      'grau de agitação molecular média',
      'quantidade total de calor de um corpo',
      'massa do corpo',
      'energia potencial dos átomos',
      'Temperatura está ligada à energia cinética média das moléculas; calor é energia em trânsito.'),
    trueFalse('fis-termologia-g02', 'easy', s,
      'Calor é energia em trânsito entre corpos a temperaturas diferentes.', true,
      'Calor flui do corpo mais quente para o mais frio até o equilíbrio térmico.'),
    numeric('fis-termologia-g03', 'easy', s,
      `Converta ${tc} °C para °F. (responda só o número)`,
      (tc * 9) / 5 + 32,
      `F = C × 9/5 + 32 = ${tc} × 9/5 + 32 = ${(tc * 9) / 5 + 32} °F.`),
    mc4('fis-termologia-g04', 'easy', s,
      'Em escala Celsius, a ebulição da água ao nível do mar ocorre a:',
      '100 °C', '0 °C', '37 °C', '212 °C',
      '0 °C é o ponto de fusão do gelo e 100 °C o de ebulição da água, ao nível do mar, a 1 atm.'),
    numeric('fis-termologia-g05', 'medium', s,
      `Quantas calorias são necessárias para aquecer ${cal[0]} g de uma substância de calor específico ${cal[2]} cal/(g·°C) em ${cal[1]} °C? (responda só o número)`,
      cal[0] * cal[2] * cal[1],
      `Q = m·c·ΔT = ${cal[0]} × ${cal[2]} × ${cal[1]} = ${cal[0] * cal[2] * cal[1]} cal.`),
    numeric('fis-termologia-g06', 'medium', s,
      `Quantas calorias são necessárias para aquecer ${mq} g de água (c = 1 cal/(g·°C)) em ${dtq} °C? (responda só o número)`,
      mq * dtq,
      `Q = m·c·ΔT = ${mq} × 1 × ${dtq} = ${mq * dtq} cal.`),
    trueFalse('fis-termologia-g07', 'medium', s,
      'Dilatação térmica é o aumento das dimensões de um material com o aumento da temperatura.', true,
      'Com mais agitação molecular, os átomos oscilam com maior amplitude e o material se expande.'),
    numeric('fis-termologia-g08', 'medium', s,
      `Converta ${convP[1]} °F para °C. (responda só o número)`,
      convP[0],
      `C = (F − 32) × 5/9 = (${convP[1]} − 32) × 5/9 = ${convP[0]} °C.`),
    mc4('fis-termologia-g09', 'hard', s,
      '0 °C em Kelvin corresponde a:',
      '273 K', '0 K', '100 K', '373 K',
      'K = °C + 273; logo 0 °C = 273 K (e 100 °C = 373 K, ponto de ebulição).'),
    numeric('fis-termologia-g10', 'hard', s,
      `Forneceu-se ${m3 * c3 * dt3} cal a ${m3} g de uma substância e sua temperatura subiu ${dt3} °C. Qual é o calor específico da substância, em cal/(g·°C)? (responda só o número)`,
      c3,
      `c = Q ÷ (m·ΔT) = ${m3 * c3 * dt3} ÷ (${m3} × ${dt3}) = ${c3} cal/(g·°C).`)
  );
}

/* ---------- 12) fis-ondulatoria ---------- */
{
  const s = 'fis-ondulatoria';
  const f = randint(2, 50);
  const lam = randint(1, 20);
  const vOnd = f * lam;
  const per = pick([[50, 20], [25, 40], [10, 500], [200, 100]]); // [v em m/s, período em ms]
  gen.push(
    mc4('fis-ondulatoria-g01', 'easy', s,
      'Ondas mecânicas exigem:',
      'um meio material para se propagarem',
      'vácuo para se propagarem',
      'somente fontes de luz',
      'temperatura constante',
      'Ondas mecânicas (som, ondas em corda) precisam de meio material; eletromagnéticas propagam-se no vácuo.'),
    trueFalse('fis-ondulatoria-g02', 'easy', s,
      'A frequência de uma onda é o número de oscilações por segundo.', true,
      'Frequência (Hz) = número de ciclos por segundo; o período é o inverso: T = 1/f.'),
    numeric('fis-ondulatoria-g03', 'easy', s,
      `Uma fonte oscila ${f} vezes por segundo. Quantas oscilações ela completa em 1 minuto? (responda só o número)`,
      60 * f,
      `Em 1 minuto (60 s): ${f} × 60 = ${60 * f} oscilações.`),
    mc4('fis-ondulatoria-g04', 'easy', s,
      'O comprimento de onda é a distância entre:',
      'dois pontos sucessivos em fase (por exemplo, duas cristas)',
      'a crista e o vale seguintes',
      'a fonte e o observador',
      'dois vales de ondas de frequências diferentes',
      'λ é a distância mínima entre pontos em fase: crista a crista ou vale a vale.'),
    numeric('fis-ondulatoria-g05', 'medium', s,
      `Uma onda tem comprimento de onda de ${lam} m e frequência de ${f} Hz. Qual é a sua velocidade de propagação, em m/s? (responda só o número)`,
      vOnd,
      `v = λ × f = ${lam} × ${f} = ${vOnd} m/s.`),
    numeric('fis-ondulatoria-g06', 'medium', s,
      `Uma onda se propaga a ${vOnd} m/s com frequência de ${f} Hz. Qual é o seu comprimento de onda, em metros? (responda só o número)`,
      lam,
      `λ = v ÷ f = ${vOnd} ÷ ${f} = ${lam} m.`),
    trueFalse('fis-ondulatoria-g07', 'medium', s,
      'Quando uma onda passa de um meio para outro, sua frequência permanece a mesma.', true,
      'A frequência é imposta pela fonte; velocidade e comprimento de onda mudam conforme o meio.'),
    numeric('fis-ondulatoria-g08', 'medium', s,
      `Uma onda de comprimento de onda ${lam} m se propaga a ${vOnd} m/s. Qual é a sua frequência, em hertz? (responda só o número)`,
      f,
      `f = v ÷ λ = ${vOnd} ÷ ${lam} = ${f} Hz.`),
    mc4('fis-ondulatoria-g09', 'hard', s,
      'O som NÃO pode propagar-se em:',
      'vácuo', 'água', 'aço', 'ar',
      'Som é onda mecânica: precisa de meio material. No vácuo não há o que vibrar; por isso o espaço é silencioso.'),
    numeric('fis-ondulatoria-g10', 'hard', s,
      `O som se propaga a ${per[0]} m/s em um meio e seu período é de ${per[1]} ms. Qual é o comprimento de onda, em metros? (responda só o número)`,
      (per[0] * per[1]) / 1000,
      `λ = v × T = ${per[0]} × ${per[1] / 1000} s = ${(per[0] * per[1]) / 1000} m.`)
  );
}

export default gen;