// Gerador de questões do tema Sequências (9 skills × 10 = 90).
// Gabaritos calculados: fórmulas de PA/PG, somas (n(a1+an)/2, a1/(1−q) para
// |q|<1 com potências de 2 — exatas em float), recorrências e números
// especiais (triangulares n(n+1)/2, quadrados n², Fibonacci). TFs de
// verificação numérica usam tfEq (gabarito derivado dos operandos).
import { numeric, trueFalse, tfEq, multipleChoice, mc4 } from './lib.mjs';

const exact = (n, what) => {
  if (!Number.isInteger(n)) throw new Error(`${what}: gabarito não inteiro (${n})`);
  return n;
};
const paTerm = (a1, r, n) => exact(a1 + (n - 1) * r, `PA a${n}`);
const pgTerm = (a1, q, n) => exact(a1 * q ** (n - 1), `PG a${n}`);
const paSum = (n, a1, an) => exact((n * (a1 + an)) / 2, `soma PA`);
const triangular = (n) => exact((n * (n + 1)) / 2, `T${n}`);
const fibN = (n) => {
  const f = [1, 1];
  for (let i = 2; i < n; i++) f.push(f[i - 1] + f[i - 2]);
  return f[n - 1];
};

const gen = [];

/* 1) mat16-padroes-numericos — regularidades e regras de formação */
{
  const s = 'mat16-padroes-numericos';
  gen.push(
    numeric('mat16-padroes-numericos-g01', 'easy', s,
      'Qual o próximo número da sequência 2, 4, 6, 8, ...? (responda apenas com o número)',
      10,
      `Padrão: somar 2 a cada termo (8 + 2 = 10).`),
    numeric('mat16-padroes-numericos-g02', 'easy', s,
      'Qual o próximo número da sequência 1, 4, 9, 16, ...? (responda apenas com o número)',
      exact(5 * 5, 'quadrados'),
      `São os quadrados perfeitos: 1², 2², 3², 4² e o próximo é 5² = 25.`),
    mc4('mat16-padroes-numericos-g03', 'easy', s,
      'Qual é a regra da sequência 3, 6, 9, 12, ...?',
      'somar 3', 'somar 2', 'somar 6', 'multiplicar por 3',
      `Cada termo é o anterior mais 3 (múltiplos de 3). Multiplicar por 3 daria 3, 9, 27...`),
    numeric('mat16-padroes-numericos-g04', 'easy', s,
      'Qual o próximo número da sequência 100, 95, 90, 85, ...? (responda apenas com o número)',
      80,
      `Padrão: subtrair 5 a cada termo (85 − 5 = 80).`),
    numeric('mat16-padroes-numericos-g05', 'easy', s,
      'Qual o próximo número da sequência 1, 2, 4, 8, 16, ...? (responda apenas com o número)',
      32,
      `Padrão: dobrar cada termo (16 × 2 = 32) — potências de 2.`),
    trueFalse('mat16-padroes-numericos-g06', 'easy', s,
      'Na sequência 5, 10, 20, 40, a regra é somar 10.', false,
      `A regra é MULTIPLICAR por 2 (5×2=10, 10×2=20...); somar 10 daria 5, 15, 25...`),
    numeric('mat16-padroes-numericos-g07', 'medium', s,
      'Qual o próximo número da sequência 81, 27, 9, 3, ...? (responda apenas com o número)',
      1,
      `Padrão: dividir por 3 a cada termo (3 ÷ 3 = 1).`),
    mc4('mat16-padroes-numericos-g08', 'medium', s,
      'Na sequência 2, 5, 10, 17, 26, ..., a diferença entre termos consecutivos:',
      'aumenta 2 a cada passo (3, 5, 7, 9, ...)',
      'é sempre a mesma',
      'dobra a cada passo',
      'decresce a cada passo',
      `Diferenças: 3, 5, 7, 9 — crescem de 2 em 2 (próximo termo: 26 + 11 = 37).`),
    numeric('mat16-padroes-numericos-g09', 'medium', s,
      'Qual o próximo número da sequência 1, 3, 7, 15, 31, ...? (responda apenas com o número)',
      63,
      `Regra: dobrar e somar 1 (31 × 2 + 1 = 63) — equival a 2ⁿ − 1.`),
    tfEq('mat16-padroes-numericos-g10', 'medium', s,
      'Na sequência triangular 1, 3, 6, 10, ..., o próximo termo é 15.',
      10 + 5, 15,
      `Triangulares somam a posição atual: T4 + 5 = 15 (1, 3, 6, 10, 15, 21...).`),
  );
}

/* 2) mat16-sequencias-aritmeticas — diferença constante */
{
  const s = 'mat16-sequencias-aritmeticas';
  gen.push(
    numeric('mat16-sequencias-aritmeticas-g01', 'easy', s,
      'Qual é a razão (diferença comum) da PA 5, 8, 11, 14, ...? (responda apenas com o número)',
      exact(8 - 5, 'razão da PA'),
      `Razão = termo menos anterior: 8 − 5 = 3 (mesma em todo par: 11 − 8 = 3).`),
    numeric('mat16-sequencias-aritmeticas-g02', 'easy', s,
      'Qual o próximo termo da PA 7, 12, 17, 22, ...? (responda apenas com o número)',
      exact(22 + 5, 'próximo termo'),
      `Razão 5: 22 + 5 = 27.`),
    trueFalse('mat16-sequencias-aritmeticas-g03', 'easy', s,
      'Numa sequência aritmética (PA), a diferença entre termos consecutivos é constante.', true,
      `É a definição de PA: cada termo é o anterior somado sempre à mesma razão r.`),
    numeric('mat16-sequencias-aritmeticas-g04', 'easy', s,
      'Qual é a razão da PA 10, 7, 4, 1, ...? (responda apenas com o número)',
      exact(7 - 10, 'razão negativa'),
      `7 − 10 = −3: razão negativa gera PA decrescente.`),
    mc4('mat16-sequencias-aritmeticas-g05', 'medium', s,
      'A sequência 2, 4, 7, 11, 16, ... é uma PA?',
      'não: as diferenças (2, 3, 4, 5) não são constantes',
      'sim, razão 2', 'sim, razão 4', 'sim, razão 3',
      `As diferenças crescem (2, 3, 4, 5): sem diferença constante, não é PA.`),
    numeric('mat16-sequencias-aritmeticas-g06', 'medium', s,
      'Qual é o 6º termo da PA (2, 5, 8, ...)? (responda apenas com o número)',
      paTerm(2, 3, 6),
      `a6 = a1 + 5r = 2 + 5×3 = 17.`),
    tfEq('mat16-sequencias-aritmeticas-g07', 'medium', s,
      'Na PA (4, 9, 14, ...), o 5º termo é 24.',
      paTerm(4, 5, 5), 24,
      `a5 = 4 + 4×5 = 24 (razão 5).`),
    numeric('mat16-sequencias-aritmeticas-g08', 'medium', s,
      'Quantos termos tem a PA 3, 7, 11, ..., 31? (responda apenas com o número)',
      exact((31 - 3) / 4 + 1, 'nº de termos'),
      `n = (último − primeiro)/r + 1 = (31 − 3)/4 + 1 = 8 termos.`),
    mc4('mat16-sequencias-aritmeticas-g09', 'hard', s,
      'Uma PA tem a1 = 5 e r = 4. O termo geral an é:',
      '$4n + 1$', '$5 + 4n$', '$4n - 5$', '$5n + 4$',
      `an = a1 + (n−1)r = 5 + 4(n−1) = 4n + 1 (conferindo: n=1 dá 5 ✓).`),
    tfEq('mat16-sequencias-aritmeticas-g10', 'medium', s,
      'Se a1 = 3 e r = 2, o 10º termo é 21.',
      paTerm(3, 2, 10), 21,
      `a10 = 3 + 9×2 = 21.`),
  );
}

/* 3) mat16-progressao-aritmetica-pa — fórmulas */
{
  const s = 'mat16-progressao-aritmetica-pa';
  gen.push(
    numeric('mat16-progressao-aritmetica-pa-g01', 'easy', s,
      'Qual é a razão da PA (2, 7, 12, 17, ...)? (responda apenas com o número)',
      exact(7 - 2, 'razão'),
      `7 − 2 = 5 (e 12 − 7 = 5: mesma diferença).`),
    numeric('mat16-progressao-aritmetica-pa-g02', 'easy', s,
      'Numa PA com a1 = 8 e r = 3, quanto vale a10? (responda apenas com o número)',
      paTerm(8, 3, 10),
      `a10 = 8 + 9×3 = 35.`),
    numeric('mat16-progressao-aritmetica-pa-g03', 'medium', s,
      'Numa PA com a1 = 20 e r = −4, quanto vale a6? (responda apenas com o número)',
      paTerm(20, -4, 6),
      `a6 = 20 + 5×(−4) = 20 − 20 = 0.`),
    mc4('mat16-progressao-aritmetica-pa-g04', 'easy', s,
      'O termo geral de uma PA é:',
      '$a_n = a_1 + (n-1)r$', '$a_n = a_1 \\cdot q^{n-1}$', '$a_n = a_1 + nr$', '$a_n = a_1 \\cdot n$',
      `Cada termo soma a razão r uma vez a mais: an = a1 + (n−1)r. A fórmula com q^n-1 é da PG.`),
    numeric('mat16-progressao-aritmetica-pa-g05', 'medium', s,
      'Em que posição está o número 41 na PA (6, 11, 16, ...)? (responda apenas com o número)',
      exact((41 - 6) / 5 + 1, 'posição de 41'),
      `n = (41 − 6)/5 + 1 = 7 + 1 = 8: a8 = 6 + 7×5 = 41.`),
    trueFalse('mat16-progressao-aritmetica-pa-g06', 'easy', s,
      'Toda PA com razão negativa é decrescente.', true,
      `r < 0 significa subtrair a cada passo: a1 > a2 > a3 > ... (PA decrescente).`),
    numeric('mat16-progressao-aritmetica-pa-g07', 'hard', s,
      'Uma PA tem a1 = 3, último termo 27 e 13 termos. Qual é a razão? (responda apenas com o número)',
      exact((27 - 3) / (13 - 1), 'razão pelo último termo'),
      `r = (an − a1)/(n − 1) = (27 − 3)/12 = 2.`),
    numeric('mat16-progressao-aritmetica-pa-g08', 'medium', s,
      'Quantos termos tem a PA 5, 9, 13, ..., 97? (responda apenas com o número)',
      exact((97 - 5) / 4 + 1, 'nº de termos'),
      `n = (97 − 5)/4 + 1 = 23 + 1 = 24 termos.`),
    tfEq('mat16-progressao-aritmetica-pa-g09', 'medium', s,
      'Na PA (−2, 1, 4, ...), o 8º termo é 19.',
      paTerm(-2, 3, 8), 19,
      `a8 = −2 + 7×3 = −2 + 21 = 19 (razão 3).`),
    mc4('mat16-progressao-aritmetica-pa-g10', 'hard', s,
      'Se (x+1, 3x, 4x+2) são três termos consecutivos de uma PA, x vale:',
      '$3$', '$2$', '$4$', '$6$',
      `Diferenças iguais: 3x − (x+1) = (4x+2) − 3x → 2x − 1 = x + 2 → x = 3 (termos 4, 9, 14: razão 5).`),
  );
}

/* 4) mat16-progressao-geometrica-pg — razão e termo geral */
{
  const s = 'mat16-progressao-geometrica-pg';
  gen.push(
    numeric('mat16-progressao-geometrica-pg-g01', 'easy', s,
      'Qual é a razão da PG (3, 6, 12, 24, ...)? (responda apenas com o número)',
      exact(6 / 3, 'razão da PG'),
      `Razão = termo dividido pelo anterior: 6 ÷ 3 = 2 (12 ÷ 6 = 2).`),
    numeric('mat16-progressao-geometrica-pg-g02', 'easy', s,
      'Numa PG com a1 = 2 e q = 3, quanto vale a5? (responda apenas com o número)',
      pgTerm(2, 3, 5),
      `a5 = a1 × q⁴ = 2 × 81 = 162.`),
    mc4('mat16-progressao-geometrica-pg-g03', 'easy', s,
      'O termo geral de uma PG é:',
      '$a_n = a_1 \\cdot q^{n-1}$', '$a_n = a_1 + (n-1)q$', '$a_n = a_1 \\cdot q^n$', '$a_n = a_1 + q(n-1)$',
      `Cada termo multiplica por q uma vez a mais: an = a1·q^(n−1). A fórmula com (n−1)q é da PA.`),
    mc4('mat16-progressao-geometrica-pg-g04', 'medium', s,
      'Qual é a razão da PG (8, 4, 2, 1, ...)?',
      '$\\frac{1}{2}$', '$2$', '$-2$', '$\\frac{1}{4}$',
      `4 ÷ 8 = 1/2: razão fracionária gera PG decrescente (decaimento).`),
    trueFalse('mat16-progressao-geometrica-pg-g05', 'medium', s,
      'Uma PG com q > 1 e a1 > 0 é crescente.', true,
      `Multiplicar sempre por algo maior que 1 aumenta os termos: a1 < a2 < a3 < ...`),
    numeric('mat16-progressao-geometrica-pg-g06', 'easy', s,
      'Numa PG com a1 = 5 e q = 2, quanto vale a6? (responda apenas com o número)',
      pgTerm(5, 2, 6),
      `a6 = 5 × 2⁵ = 5 × 32 = 160.`),
    tfEq('mat16-progressao-geometrica-pg-g07', 'medium', s,
      'Na PG (2, 6, 18, ...), o 4º termo é 54.',
      pgTerm(2, 3, 4), 54,
      `a4 = 2 × 3³ = 2 × 27 = 54 (razão 3).`),
    numeric('mat16-progressao-geometrica-pg-g08', 'medium', s,
      'Qual é o 5º termo da PG (1, 3, 9, ...)? (responda apenas com o número)',
      pgTerm(1, 3, 5),
      `a5 = 1 × 3⁴ = 81 (potências de 3: 1, 3, 9, 27, 81).`),
    mc4('mat16-progressao-geometrica-pg-g09', 'medium', s,
      'Se q = 1, a PG é:',
      'constante', 'crescente', 'decrescente', 'alternante',
      `Multiplicar sempre por 1 não altera os termos: a1 = a2 = a3 = ... (PG constante).`),
    numeric('mat16-progressao-geometrica-pg-g10', 'hard', s,
      'Numa PG, a3 = 12 e q = 2. Quanto vale a1? (responda apenas com o número)',
      exact(12 / (2 * 2), 'a1 a partir de a3'),
      `a3 = a1 × q² → a1 = 12 ÷ 4 = 3 (PG: 3, 6, 12).`),
  );
}

/* 5) mat16-soma-de-progressoes */
{
  const s = 'mat16-soma-de-progressoes';
  gen.push(
    numeric('mat16-soma-de-progressoes-g01', 'easy', s,
      'Qual é a soma 1 + 2 + 3 + ... + 10? (responda apenas com o número)',
      paSum(10, 1, 10),
      `Soma = n(a1+an)/2 = 10 × 11 / 2 = 55.`),
    numeric('mat16-soma-de-progressoes-g02', 'easy', s,
      'Qual é a soma dos 10 primeiros números pares (2 + 4 + ... + 20)? (responda apenas com o número)',
      paSum(10, 2, 20),
      `S = 10 × (2 + 20)/2 = 10 × 11 = 110.`),
    numeric('mat16-soma-de-progressoes-g03', 'medium', s,
      'Qual é a soma da PA 5 + 10 + 15 + ... + 50 (10 termos)? (responda apenas com o número)',
      paSum(10, 5, 50),
      `S = 10 × (5 + 50)/2 = 10 × 27,5 = 275.`),
    mc4('mat16-soma-de-progressoes-g04', 'medium', s,
      'A soma dos n primeiros termos de uma PA é:',
      '$\\frac{n(a_1 + a_n)}{2}$', '$n \\cdot a_1$', '$\\frac{a_1 + a_n}{2}$', '$n(a_1 + a_n)$',
      `n termos, cada par (primeiro+último) soma a1+an: há n/2 pares → S = n(a1+an)/2.`),
    numeric('mat16-soma-de-progressoes-g05', 'medium', s,
      'Qual é a soma 1 + 2 + 4 + 8 + 16 + 32? (responda apenas com o número)',
      exact(2 ** 6 - 1, 'soma de potências de 2'),
      `Soma de potências de 2: 2⁶ − 1 = 64 − 1 = 63 (falta 1 para fechar a próxima potência).`),
    numeric('mat16-soma-de-progressoes-g06', 'hard', s,
      'Qual é a soma dos 15 primeiros termos da PA (3, 7, 11, ...)? (responda apenas com o número)',
      paSum(15, 3, 3 + 14 * 4),
      `a15 = 3 + 14×4 = 59; S = 15 × (3 + 59)/2 = 15 × 31 = 465.`),
    trueFalse('mat16-soma-de-progressoes-g07', 'medium', s,
      'A soma dos n primeiros números ímpares é n².', true,
      `1 = 1², 1+3 = 4 = 2², 1+3+5 = 9 = 3²: os ímpares constroem os quadrados perfeitos.`),
    numeric('mat16-soma-de-progressoes-g08', 'medium', s,
      'Qual é a soma 1 + 3 + 5 + ... + 19 (10 termos)? (responda apenas com o número)',
      exact(10 * 10, 'soma dos 10 primeiros ímpares'),
      `São os 10 primeiros ímpares: a soma é 10² = 100 (conferindo: 10×(1+19)/2 = 100).`),
    tfEq('mat16-soma-de-progressoes-g09', 'easy', s,
      'A soma de 1 a 100 é 5.050.',
      paSum(100, 1, 100), 5050,
      `S = 100 × 101/2 = 5.050 (a história do pequeno Gauss).`),
    numeric('mat16-soma-de-progressoes-g10', 'easy', s,
      'Qual é a soma dos 3 primeiros termos da PG (1, 3, 9)? (responda apenas com o número)',
      exact(1 + 3 + 9, 'soma PG finita'),
      `1 + 3 + 9 = 13 (soma finita: some os termos; a fórmula de PG infinita vem a seguir no tema).`),
  );
}

/* 6) mat16-recorrencia — definidas por termos anteriores */
{
  const s = 'mat16-recorrencia';
  gen.push(
    numeric('mat16-recorrencia-g01', 'easy', s,
      'Se f(1) = 2 e f(n) = f(n−1) + 3, quanto vale f(4)? (responda apenas com o número)',
      exact(2 + 3 * 3, 'f(4) com +3'),
      `2, 5, 8, 11: três somas de 3 a partir de f(1) → f(4) = 11.`),
    numeric('mat16-recorrencia-g02', 'medium', s,
      'Na sequência de Fibonacci (1, 1, 2, 3, 5, 8, 13, ...), quanto vale o 8º termo? (responda apenas com o número)',
      fibN(8),
      `Cada termo é a soma dos dois anteriores: ..., 8, 13, 21 → o 8º termo é 21.`),
    mc4('mat16-recorrencia-g03', 'medium', s,
      'A sucessão com f(1) = 3 e f(n) = f(n−1) × 2 é:',
      'uma PG de razão 2', 'uma PA de razão 2', 'uma sequência constante', 'uma sequência decrescente',
      `3, 6, 12, 24: cada termo é o anterior DOBRADO — progressão geométrica (q = 2).`),
    numeric('mat16-recorrencia-g04', 'medium', s,
      'Se f(1) = 1 e f(n) = f(n−1) + n, quanto vale f(5)? (responda apenas com o número)',
      exact(1 + 2 + 3 + 4 + 5, 'soma 1..5'),
      `f(5) = 1 + 2 + 3 + 4 + 5 = 15 (soma dos primeiros 5 naturais).`),
    trueFalse('mat16-recorrencia-g05', 'easy', s,
      'Na sequência de Fibonacci, cada termo a partir do terceiro é a soma dos dois anteriores.', true,
      `1+1=2, 1+2=3, 2+3=5, 3+5=8...: é a relação de recorrência de Fibonacci.`),
    numeric('mat16-recorrencia-g06', 'medium', s,
      'Se f(1) = 5 e f(n) = f(n−1) − 2, quanto vale f(4)? (responda apenas com o número)',
      exact(5 - 3 * 2, 'f(4) com −2'),
      `5, 3, 1, −1: três subtrações de 2 → f(4) = −1.`),
    numeric('mat16-recorrencia-g07', 'medium', s,
      'Na sequência de Lucas (2, 1, 3, 4, 7, 11, ...), qual é o próximo termo? (responda apenas com o número)',
      exact(7 + 11, 'próximo de Lucas'),
      `Mesma regra de Fibonacci (soma dos dois anteriores): 7 + 11 = 18.`),
    tfEq('mat16-recorrencia-g08', 'medium', s,
      'Com f(1) = 3 e f(n) = 2·f(n−1), vale f(4) = 24.',
      exact(3 * 2 * 2 * 2, 'f(4) dobrando'), 24,
      `3, 6, 12, 24: três dobraduras a partir de f(1).`),
    mc4('mat16-recorrencia-g09', 'hard', s,
      'Se f(1) = 2, f(2) = 3 e f(n) = f(n−1) + f(n−2), quanto vale f(4)?',
      '$8$', '$7$', '$6$', '$10$',
      `2, 3, 5, 8: Fibonacci a partir de outros seeds — f(3) = 2+3 = 5, f(4) = 3+5 = 8.`),
    numeric('mat16-recorrencia-g10', 'medium', s,
      'Se f(1) = 8 e f(n) = f(n−1) ÷ 2, quanto vale f(4)? (responda apenas com o número)',
      exact(8 / 2 / 2 / 2, 'f(4) dividindo'),
      `8, 4, 2, 1: três metades → f(4) = 1.`),
  );
}

/* 7) mat16-sequencias-especiais — Fibonacci, triangulares, quadrados */
{
  const s = 'mat16-sequencias-especiais';
  gen.push(
    numeric('mat16-sequencias-especiais-g01', 'easy', s,
      'Qual é o 6º número triangular? (responda apenas com o número)',
      triangular(6),
      `Tn = n(n+1)/2: T6 = 6×7/2 = 21 (1, 3, 6, 10, 15, 21).`),
    numeric('mat16-sequencias-especiais-g02', 'easy', s,
      'Qual é o 7º quadrado perfeito? (responda apenas com o número)',
      exact(7 * 7, '7º quadrado'),
      `Os quadrados perfeitos são 1², 2², ...: o 7º é 7² = 49.`),
    mc4('mat16-sequencias-especiais-g03', 'easy', s,
      'A sequência 1, 1, 2, 3, 5, 8, 13, ... é:',
      'a sequência de Fibonacci', 'a sequência dos triangulares', 'os quadrados perfeitos', 'os números pares',
      `Cada termo (a partir do 3º) é a soma dos dois anteriores: Fibonacci.`),
    numeric('mat16-sequencias-especiais-g04', 'medium', s,
      'Qual é o 8º número triangular? (responda apenas com o número)',
      triangular(8),
      `T8 = 8×9/2 = 36.`),
    trueFalse('mat16-sequencias-especiais-g05', 'medium', s,
      'Todo quadrado perfeito é também número triangular.', false,
      `Contraexemplo: 4 é quadrado (2²) mas não triangular (T2 = 3, T3 = 6 — o 4 fica entre eles).`),
    numeric('mat16-sequencias-especiais-g06', 'medium', s,
      'Na sequência de Fibonacci 1, 1, 2, 3, 5, 8, 13, 21, ..., qual é o 10º termo? (responda apenas com o número)',
      fibN(10),
      `Continuando a recorrência: 13+21 = 34 (9º termo) e 21+34 = 55 → o 10º termo é 55.`),
    numeric('mat16-sequencias-especiais-g07', 'easy', s,
      'Na sequência 1, 2, 4, 8, 16, 32, ..., qual é o 7º termo? (responda apenas com o número)',
      exact(2 ** 6, '7ª potência de 2'),
      `Potências de 2: o 7º termo é 2⁶ = 64.`),
    numeric('mat16-sequencias-especiais-g08', 'medium', s,
      'Qual é o 12º quadrado perfeito? (responda apenas com o número)',
      exact(12 * 12, '12º quadrado'),
      `12² = 144.`),
    tfEq('mat16-sequencias-especiais-g09', 'easy', s,
      'O 5º número triangular é 15.',
      triangular(5), 15,
      `T5 = 5×6/2 = 15 (1, 3, 6, 10, 15).`),
    mc4('mat16-sequencias-especiais-g10', 'easy', s,
      'A sequência 1, 4, 9, 16, 25, ... é formada por:',
      'quadrados perfeitos', 'números triangulares', 'números de Fibonacci', 'números pares',
      `São os quadrados de 1, 2, 3, 4, 5: 1², 2², 3², 4², 5².`),
  );
}

/* 8) mat16-limites-de-sequencias — comportamento no infinito */
{
  const s = 'mat16-limites-de-sequencias';
  gen.push(
    numeric('mat16-limites-de-sequencias-g01', 'easy', s,
      'Qual é o limite de 1/n quando n cresce indefinidamente? (responda apenas com o número)',
      0,
      `1/n fica tão pequeno quanto se queira (1/1000 = 0,001; 1/1000000 = 0,000001): o limite é 0.`),
    mc4('mat16-limites-de-sequencias-g02', 'easy', s,
      'A sequência 1, 1/2, 1/3, 1/4, ... :',
      'converge para 0', 'converge para 1', 'diverge (cresce sem limite)', 'oscila sem parar',
      `Os termos decrescem e se aproximam cada vez mais de 0: limite 0.`),
    numeric('mat16-limites-de-sequencias-g03', 'medium', s,
      'Qual é o limite de (n+1)/n quando n cresce indefinidamente? (responda apenas com o número)',
      1,
      `(n+1)/n = 1 + 1/n e 1/n → 0: o limite é 1 (ex.: 101/100 = 1,01; 1001/1000 = 1,001).`),
    trueFalse('mat16-limites-de-sequencias-g04', 'medium', s,
      'A sequência 2, 4, 6, 8, ... tem limite finito.', false,
      `Cresce sem limite (diverge): não há número finito que ela se aproxime indefinidamente.`),
    mc4('mat16-limites-de-sequencias-g05', 'medium', s,
      'A sequência 0,9; 0,99; 0,999; 0,9999; ... converge para:',
      '$1$', '$0{,}9$', '$0$', 'não converge',
      `Os termos se aproximam cada vez mais de 1: a dízima 0,999... é exatamente 1.`),
    trueFalse('mat16-limites-de-sequencias-g06', 'medium', s,
      'Toda sequência convergente tem limite único.', true,
      `Se convergisse a dois valores diferentes, os termos teriam de ficar perto de dois ao mesmo tempo — impossível.`),
    numeric('mat16-limites-de-sequencias-g07', 'easy', s,
      'Qual é o limite da sequência constante 5, 5, 5, ...? (responda apenas com o número)',
      5,
      `Todos os termos valem 5: a sequência já "chegou" ao limite 5.`),
    mc4('mat16-limites-de-sequencias-g08', 'hard', s,
      'A sequência (−1)ⁿ, ou seja −1, 1, −1, 1, ... :',
      'oscila entre −1 e 1 (não converge)', 'converge para 1', 'converge para 0', 'cresce sem limite',
      `Os termos alternam entre dois valores e nunca se aproximam de um único número: divergem por oscilação.`),
    trueFalse('mat16-limites-de-sequencias-g09', 'medium', s,
      'A sequência 1/2, 1/4, 1/8, 1/16, ... converge para 0.', true,
      `Os termos são cortados ao meio a cada passo: aproximam-se de 0 sem jamais alcançá-lo.`),
    numeric('mat16-limites-de-sequencias-g10', 'hard', s,
      'Qual é o valor de 0,999... (a dízima com infinitos noves)? (responda apenas com o número)',
      1,
      `A dízima 0,999... tem geratriz 9/9 = 1: vale exatamente 1 (a sequência 0,9; 0,99; 0,999; ... tem limite 1).`),
  );
}

/* 9) mat16-series-numericas — somas infinitas e convergência */
{
  const s = 'mat16-series-numericas';
  gen.push(
    numeric('mat16-series-numericas-g01', 'medium', s,
      'Qual é a soma da série geométrica infinita 1 + 1/2 + 1/4 + 1/8 + ...? (responda apenas com o número)',
      exact(1 / (1 - 0.5), 'série 1/(1/2)'),
      `Série geométrica infinita: S = a1/(1−q) = 1/(1 − 1/2) = 2 (converge porque |q| < 1).`),
    mc4('mat16-series-numericas-g02', 'medium', s,
      'Uma série geométrica infinita converge quando:',
      '$|q| < 1$', '$|q| > 1$', '$q = 1$', 'sempre converge',
      `Com |q| < 1 os termos decrescem rápido o bastante para a soma ser finita (com |q| ≥ 1 a série diverge).`),
    mc4('mat16-series-numericas-g03', 'medium', s,
      'A soma 0,3 + 0,03 + 0,003 + ... equivale a:',
      '$\\frac{1}{3}$', '$\\frac{3}{10}$', '$\\frac{1}{9}$', '$\\frac{33}{100}$',
      `É a dízima 0,333...: geratriz 3/9 = 1/3 (série geométrica com a1 = 0,3 e q = 0,1: 0,3/0,9 = 1/3).`),
    trueFalse('mat16-series-numericas-g04', 'hard', s,
      'A série harmônica 1 + 1/2 + 1/3 + 1/4 + ... diverge.', true,
      `Apesar dos termos irem a 0, a soma cresce sem limite (clássico: agrupando em blocos, cada bloco adiciona ≥ 1/2).`),
    trueFalse('mat16-series-numericas-g05', 'medium', s,
      'A série 1 + 2 + 4 + 8 + ... diverge.', true,
      `q = 2 > 1: os termos crescem e a soma dispara sem limite.`),
    numeric('mat16-series-numericas-g06', 'medium', s,
      'Qual é a soma da série infinita 1/2 + 1/4 + 1/8 + ...? (responda apenas com o número)',
      exact(0.5 / (1 - 0.5), 'série (1/2)/(1/2)'),
      `S = a1/(1−q) = (1/2)/(1 − 1/2) = (1/2)/(1/2) = 1.`),
    mc4('mat16-series-numericas-g07', 'hard', s,
      'A série 1 − 1 + 1 − 1 + ... :',
      'não converge (as somas parciais oscilam entre 1 e 0)',
      'converge para 0', 'converge para 1/2', 'diverge para o infinito',
      `Somas parciais: 1, 0, 1, 0, ... — oscilam sem se aproximar de um único valor (série de Grandi).`),
    mc4('mat16-series-numericas-g08', 'medium', s,
      'A soma 0,1 + 0,01 + 0,001 + ... equivale a:',
      '$\\frac{1}{9}$', '$\\frac{1}{10}$', '$\\frac{1}{100}$', '$\\frac{10}{9}$',
      `Dízima 0,111...: geratriz 1/9 (série com a1 = 0,1 e q = 0,1: 0,1/0,9 = 1/9).`),
    tfEq('mat16-series-numericas-g09', 'medium', s,
      'A série 1 + 1/2 + 1/4 + 1/8 + ... converge para 2.',
      exact(1 / (1 - 0.5), 'série 1/(1/2)'), 2,
      `S = 1/(1 − 1/2) = 2: cada termo novo preenche metade do que falta (1 + 0,5 + 0,25 + ... → 2).`),
    trueFalse('mat16-series-numericas-g10', 'medium', s,
      'Toda série geométrica infinita com |q| ≥ 1 diverge (não tem soma finita).', true,
      `Com |q| ≥ 1 os termos não decrescem o bastante: as somas parciais crescem (ou oscilam, q = −1) sem limite.`),
  );
}

export default gen;