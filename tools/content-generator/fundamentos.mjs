// Gerador de questões do tema Fundamentos (16 skills, 160 questões no total).
// Todo gabarito é calculado aqui. Uso:
//   node tools/content-generator/generate-fundamentos.mjs
// Imprime o YAML das questões NOVAS (as 28 curadas são preservadas à parte).
import {
  randint,
  pick,
  numeric,
  trueFalse,
  multipleChoice,
  toYaml,
} from './lib.mjs';

const gen = [];

/* ---------- 1) nat-numeros-naturais (já tem 4) ---------- */
{
  const s = 'nat-numeros-naturais';
  const n1 = randint(100, 998);
  gen.push(
    numeric('nat-numeros-naturais-g01', 'easy', s, `Qual é o sucessor de ${n1}?`, n1 + 1,
      `O sucessor de um número natural é o número seguinte: ${n1} + 1 = ${n1 + 1}.`),
    numeric('nat-numeros-naturais-g02', 'easy', s, `Qual é o antecessor de ${n1 + 2}?`, n1 + 1,
      `O antecessor de um número natural é o número anterior: ${n1 + 2} - 1 = ${n1 + 1}.`),
    multipleChoice('nat-numeros-naturais-g03', 'easy', s,
      `Quantos algarismos tem o número ${randint(10000, 99999)}?`,
      '5', [['4', 'contou um algarismo a menos'], ['6', 'contou um algarismo a mais'], ['3', 'não conferiu']],
      'Um número de cinco casas decimais tem 5 algarismos.'),
    trueFalse('nat-numeros-naturais-g04', 'easy', s,
      `${n1 + 3} é o sucessor de ${n1 + 2}.`, true,
      `${n1 + 2} + 1 = ${n1 + 3}, então a afirmação é verdadeira.`),
    multipleChoice('nat-numeros-naturais-g05', 'medium', s,
      'Qual é a leitura correta de 4.305?',
      'Quatro mil e trezentos e cinco',
      [['Quatrocentos e trinta e cinco', 'confundiu com 435'], ['Quatro mil e trinta e cinco', 'trocou as centenas pelas dezenas'], ['Quatro mil, trezentos e cinquenta', 'trocou 305 por 350']],
      '4.305 = 4.000 + 300 + 5: quatro mil e trezentos e cinco.'),
    numeric('nat-numeros-naturais-g06', 'medium', s, 'Qual é o antecessor de 1.000?', 999,
      'O antecessor de 1.000 é 1.000 − 1 = 999.'),
  );
}

/* ---------- 2) nat-add-single-digit (já tem 5) ---------- */
{
  const s = 'nat-add-single-digit';
  gen.push(
    numeric('nat-add-single-digit-g01', 'easy', s, 'Quanto é $3 + 5$?', 8, '$3 + 5 = 8$.'),
    numeric('nat-add-single-digit-g02', 'easy', s, 'Quanto é $7 + 4$?', 11, '$7 + 4 = 11$.'),
    numeric('nat-add-single-digit-g03', 'medium', s, 'Quanto é $8 + 9$?', 17, '$8 + 9 = 17$.'),
    multipleChoice('nat-add-single-digit-g04', 'easy', s, 'Quanto é $6 + 8$?', '$14$',
      [['$12$', 'somou de menos'], ['$16$', 'somou de mais'], ['$13$', 'errou a tabuada do 6']],
      '$6 + 8 = 14$.'),
    trueFalse('nat-add-single-digit-g05', 'easy', s, 'A soma $9 + 6$ é igual a $15$.', true,
      '$9 + 6 = 15$, a afirmação é verdadeira.'),
  );
}

/* ---------- 3) nat-add-multi-digit (já tem 4) ---------- */
{
  const s = 'nat-add-multi-digit';
  const a = randint(245, 789), b = randint(37, 198);
  const c = randint(400, 900), d = randint(50, 99);
  const e = randint(120, 899), f = randint(120, 899);
  gen.push(
    numeric('nat-add-multi-digit-g01', 'medium', s, `Qual é a soma ${a} + ${b}?`, a + b,
      `${a} + ${b} = ${a + b}.`),
    numeric('nat-add-multi-digit-g02', 'medium', s, `Qual é a soma ${c} + ${d}?`, c + d,
      `${c} + ${d} = ${c + d}.`),
    numeric('nat-add-multi-digit-g03', 'hard', s, `Qual é a soma ${e} + ${f}?`, e + f,
      `${e} + ${f} = ${e + f}.`),
    numeric('nat-add-multi-digit-g04', 'easy', s, 'Quanto é $36 + 47$?', 83,
      'Unidades: 6 + 7 = 13; dezenas: 3 + 4 + 1 = 8. Logo, 83.'),
    multipleChoice('nat-add-multi-digit-g05', 'medium', s, 'Quanto é $58 + 27$?', '$85$',
      [['$75$', 'esqueceu de carregar 1 na soma das unidades'], ['$84$', 'errou a soma das dezenas'], ['$86$', 'somou as unidades duas vezes']],
      'Unidades: 8 + 7 = 15 (escreve 5, retém 1). Dezenas: 5 + 2 + 1 = 8. Resultado: 85.'),
    trueFalse('nat-add-multi-digit-g06', 'easy', s, '$145 + 238 = 383$.', true,
      'Unidades: 5 + 8 = 13; dezenas: 4 + 3 + 1 = 8; centenas: 1 + 2 = 3. Logo, $145 + 238 = 383$.'),
  );
}

/* ---------- 4) nat-sub-single-digit (já tem 3) ---------- */
{
  const s = 'nat-sub-single-digit';
  gen.push(
    numeric('nat-sub-single-digit-g01', 'easy', s, 'Quanto é $8 - 3$?', 5, '$8 - 3 = 5$.'),
    numeric('nat-sub-single-digit-g02', 'easy', s, 'Quanto é $9 - 7$?', 2, '$9 - 7 = 2$.'),
    numeric('nat-sub-single-digit-g03', 'easy', s, 'Quanto é $7 - 2$?', 5, '$7 - 2 = 5$.'),
    numeric('nat-sub-single-digit-g04', 'medium', s, 'Quanto é $15 - 6$?', 9, '$15 - 6 = 9$.'),
    multipleChoice('nat-sub-single-digit-g05', 'easy', s, 'Quanto é $12 - 4$?', '$8$',
      [['$7$', 'subtraiu de menos'], ['$9$', 'subtraiu errado'], ['$16$', 'somou em vez de subtrair']],
      '$12 - 4 = 8$.'),
    multipleChoice('nat-sub-single-digit-g06', 'medium', s, 'Quanto é $13 - 5$?', '$8$',
      [['$7$', 'esqueceu de pedir emprestado'], ['$9$', 'subtraiu errado'], ['$18$', 'somou em vez de subtrair']],
      '$13 - 5 = 8$: 13 − 5 = 8.'),
    trueFalse('nat-sub-single-digit-g07', 'easy', s, '$14 - 6 = 8$.', true,
      '$14 - 6 = 8$, a afirmação é verdadeira.'),
  );
}

/* ---------- 5) nat-sub-multi-digit (já tem 3) ---------- */
{
  const s = 'nat-sub-multi-digit';
  gen.push(
    numeric('nat-sub-multi-digit-g01', 'medium', s, 'Quanto é $54 - 27$?', 27,
      'Unidades: 4 − 7 não dá; empresta 1 (14 − 7 = 7). Dezenas: 5 virou 4; 4 − 2 = 2. Logo, 27.'),
    numeric('nat-sub-multi-digit-g02', 'medium', s, 'Quanto é $82 - 38$?', 44,
      'Unidades: 2 − 8 não dá; empresta 1 (12 − 8 = 4). Dezenas: 8 virou 7; 7 − 3 = 4. Logo, 44.'),
    numeric('nat-sub-multi-digit-g03', 'hard', s, 'Quanto é $304 - 187$?', 117,
      'Unidades: 4 − 7 não dá; a dezena é 0, então empresta 1 centena (9 dezenas e 14 unidades). 14 − 7 = 7; dezenas: 9 − 8 = 1; centenas: 2 − 1 = 1. Logo, 117.'),
    numeric('nat-sub-multi-digit-g04', 'medium', s, 'Quanto é $1000 - 1$?', 999,
      '$1000 - 1 = 999$.'),
    multipleChoice('nat-sub-multi-digit-g05', 'medium', s, 'Quanto é $70 - 28$?', '$42$',
      [['$52$', 'esqueceu de emprestar'], ['$48$', 'subtraiu errado as dezenas'], ['$98$', 'somou em vez de subtrair']],
      'Unidades: 0 − 8 não dá; empresta 1 dezena (10 − 8 = 2). Dezenas: 7 virou 6; 6 − 2 = 4. Logo, 42.'),
    trueFalse('nat-sub-multi-digit-g06', 'easy', s, '$500 - 250 = 250$.', true,
      '$500 - 250 = 250$, a afirmação é verdadeira.'),
    numeric('nat-sub-multi-digit-g07', 'medium', s, 'Quanto é $200 - 145$?', 55,
      'Unidades: 0 − 5 não dá; empresta (10 − 5 = 5). Dezenas: eram 0, viram 9 (após emprestar da centena); 9 − 4 = 5. Centenas: 1 − 1 = 0. Logo, 55.'),
  );
}

/* ---------- 6) nat-mul-single-digit (já tem 3) ---------- */
{
  const s = 'nat-mul-single-digit';
  gen.push(
    numeric('nat-mul-single-digit-g01', 'easy', s, 'Quanto é $4 \\times 7$?', 28, '$4 \\times 7 = 28$.'),
    numeric('nat-mul-single-digit-g02', 'easy', s, 'Quanto é $6 \\times 8$?', 48, '$6 \\times 8 = 48$.'),
    numeric('nat-mul-single-digit-g03', 'medium', s, 'Quanto é $9 \\times 6$?', 54, '$9 \\times 6 = 54$.'),
    numeric('nat-mul-single-digit-g04', 'easy', s, 'Quanto é $3 \\times 7$?', 21, '$3 \\times 7 = 21$.'),
    multipleChoice('nat-mul-single-digit-g05', 'easy', s, 'Quanto é $5 \\times 7$?', '$35$',
      [['$30$', 'faltou uma vez o 5'], ['$40$', 'sobrou uma vez o 5'], ['$57$', 'somou em vez de multiplicar']],
      '$5 \\times 7 = 35$.'),
    multipleChoice('nat-mul-single-digit-g06', 'medium', s, 'Quanto é $8 \\times 8$?', '$64$',
      [['$56$', 'errou a tabuada do 8'], ['$72$', 'multiplicou errado'], ['$16$', 'somou em vez de multiplicar']],
      '$8 \\times 8 = 64$.'),
    trueFalse('nat-mul-single-digit-g07', 'easy', s, '$7 \\times 6 = 42$.', true,
      '$7 \\times 6 = 42$, a afirmação é verdadeira.'),
  );
}

/* ---------- 7) nat-div-single-digit (já tem 3) ---------- */
{
  const s = 'nat-div-single-digit';
  gen.push(
    numeric('nat-div-single-digit-g01', 'easy', s, 'Quanto é $42 \\div 6$?', 7, '$42 \\div 6 = 7$.'),
    numeric('nat-div-single-digit-g02', 'easy', s, 'Quanto é $56 \\div 8$?', 7, '$56 \\div 8 = 7$.'),
    numeric('nat-div-single-digit-g03', 'medium', s, 'Quanto é $72 \\div 9$?', 8, '$72 \\div 9 = 8$.'),
    numeric('nat-div-single-digit-g04', 'easy', s, 'Quanto é $36 \\div 4$?', 9, '$36 \\div 4 = 9$.'),
    multipleChoice('nat-div-single-digit-g05', 'easy', s, 'Quanto é $54 \\div 9$?', '$6$',
      [['$5$', 'errou a tabuada do 9'], ['$7$', 'errou a tabuada do 9'], ['$45$', 'multiplicou em vez de dividir']],
      '$54 \\div 9 = 6$.'),
    multipleChoice('nat-div-single-digit-g06', 'medium', s, 'Quanto é $64 \\div 8$?', '$8$',
      [['$7$', 'errou a tabuada do 8'], ['$9$', 'errou a tabuada do 8'], ['$56$', 'multiplicou por 8 em vez de dividir']],
      '$64 \\div 8 = 8$.'),
    trueFalse('nat-div-single-digit-g07', 'easy', s, '$63 \\div 7 = 9$.', true,
      '$63 \\div 7 = 9$, a afirmação é verdadeira.'),
  );
}

/* ---------- 8) nat-expressoes (já tem 3) ---------- */
{
  const s = 'nat-expressoes';
  gen.push(
    numeric('nat-expressoes-g01', 'medium', s, 'Quanto é $3 + 4 \\times 2$?', 11,
      'Primeiro a multiplicação: $4 \\times 2 = 8$; depois $3 + 8 = 11$.'),
    numeric('nat-expressoes-g02', 'medium', s, 'Quanto é $(3 + 4) \\times 2$?', 14,
      'Primeiro o parêntese: $3 + 4 = 7$; depois $7 \\times 2 = 14$.'),
    numeric('nat-expressoes-g03', 'hard', s, 'Quanto é $2 \\times 3 + 4 \\times 2$?', 14,
      '$2 \\times 3 = 6$ e $4 \\times 2 = 8$; $6 + 8 = 14$.'),
    numeric('nat-expressoes-g04', 'hard', s, 'Quanto é $20 - 2 \\times 6 + 1$?', 9,
      'Primeiro $2 \\times 6 = 12$; depois $20 - 12 + 1 = 9$.'),
    multipleChoice('nat-expressoes-g05', 'medium', s, 'Quanto é $5 + 3 \\times 4$?', '$17$',
      [['$32$', 'somou antes de multiplicar, sem respeitar a prioridade'], ['$23$', 'errou a multiplicação'], ['$12$', 'esqueceu de somar o 5']],
      'Primeiro $3 \\times 4 = 12$; depois $5 + 12 = 17$.'),
    trueFalse('nat-expressoes-g06', 'medium', s, 'Na expressão $2 + 3 \\times 4$, o resultado é $20$.', false,
      'Multiplicação primeiro: $3 \\times 4 = 12$; $2 + 12 = 14$. A afirmação é falsa.'),
    numeric('nat-expressoes-g07', 'hard', s, 'Quanto é $(8 + 4) \\div 2 - 1$?', 5,
      'Primeiro o parêntese: $8 + 4 = 12$; depois $12 \\div 2 = 6$; finalmente $6 - 1 = 5$.'),
  );
}

/* ---------- 9) nat-grandes ---------- */
{
  const s = 'nat-grandes';
  gen.push(
    numeric('nat-grandes-g01', 'easy', s, 'Quantos algarismos tem o número $7.345.210$?', 7,
      'Contando: 7 3 4 5 2 1 0 — são 7 algarismos.'),
    multipleChoice('nat-grandes-g02', 'easy', s, 'Qual é o maior número?', '$9.081$',
      [['$8.901$', 'confundiu a ordem dos algarismos'], ['$8.999$', 'olhou só para os últimos algarismos'], ['$9.018$', 'inverteu os algarismos do meio e do fim']],
      'Comparando algarismo a algarismo a partir da esquerda: 9.081 > 8.999 > 8.901.'),
    numeric('nat-grandes-g03', 'medium', s, 'Qual é o sucessor de $9.999.999$?', 10000000,
      'O sucessor de 9.999.999 é 10.000.000.'),
    multipleChoice('nat-grandes-g04', 'medium', s, 'Qual é a decomposição de $3.254$?',
      '$3.000 + 200 + 50 + 4$',
      [['$554$', 'esqueceu os milhares'], ['$3.245$', 'trocou as dezenas pelas unidades'], ['$3.525$', 'trocou as centenas pelas dezenas']],
      '$3.254 = 3.000 + 200 + 50 + 4$.'),
    trueFalse('nat-grandes-g05', 'easy', s, 'Todo número natural tem um sucessor.', true,
      'Para qualquer natural $n$, o sucessor é $n + 1$, que também é natural.'),
    numeric('nat-grandes-g06', 'easy', s, 'Quantos zeros tem o número $4.000.000$?', 6,
      '$4.000.000 = 4 \\times 10^6$: seis zeros.'),
    multipleChoice('nat-grandes-g07', 'medium', s, 'Quanto valem 7 centenas de milhar?', '$700.000$',
      [['$70.000$', 'contou 6 algarismos a menos'], ['$7.000.000$', 'acrescentou uma ordem a mais'], ['$70.000.000$', 'acrescentou duas ordens a mais']],
      '1 centena de milhar = 100.000; 7 × 100.000 = 700.000.'),
    multipleChoice('nat-grandes-g08', 'medium', s, 'Em $17.345$, qual é o valor posicional do algarismo $7$?', '$7.000$',
      [['$700$', 'confundou centenas com milhares'], ['$70$', 'contou mal a posição'], ['$7$', 'ignorou a posição']],
      'O 7 está na casa dos milhares: 7.000.'),
    trueFalse('nat-grandes-g09', 'easy', s, '$999.999$ é o maior número natural de 6 algarismos.', true,
      'O maior número de 6 algarismos tem 9 em todas as posições: 999.999.'),
    multipleChoice('nat-grandes-g10', 'medium', s, 'Em $502.318$, em que ordem está o algarismo $5$?',
      'Centenas de milhar',
      [['Dezenas de milhar', 'contou uma posição a menos'], ['Unidades de milhar', 'contou duas posições a menos'], ['Centenas', 'confundiu com as centenas']],
      'De trás para a frente: 8 (unidades), 1 (dezenas), 3 (centenas), 2 (milhares), 0 (dezenas de milhar), 5 (centenas de milhar).'),
  );
}

/* ---------- 10) nat-multiplos-divisores ---------- */
{
  const s = 'nat-multiplos-divisores';
  gen.push(
    multipleChoice('nat-multiplos-divisores-g01', 'easy', s, 'Qual destes números é múltiplo de 7?',
      '$28$',
      [['$31$', 'não pertence à tabuada do 7'], ['$45$', 'não pertence à tabuada do 7'], ['$50$', 'não pertence à tabuada do 7']],
      '$28 = 7 \\times 4$, logo é múltiplo de 7.'),
    multipleChoice('nat-multiplos-divisores-g02', 'easy', s, 'Qual destes números é múltiplo de 9?',
      '$72$',
      [['$64$', 'é múltiplo de 8'], ['$82$', 'não é múltiplo de 9'], ['$91$', 'é múltiplo de 7 e 13']],
      '$72 = 9 \\times 8$, logo é múltiplo de 9.'),
    multipleChoice('nat-multiplos-divisores-g03', 'medium', s, 'Qual número é divisor de 36?',
      '$9$',
      [['$5$', '36 não é divisível por 5'], ['$7$', '36 não é divisível por 7'], ['$8$', '36 não é divisível por 8']],
      '$36 = 9 \\times 4$, logo 9 é divisor de 36.'),
    numeric('nat-multiplos-divisores-g04', 'medium', s, 'Quantos múltiplos de 3 existem entre 1 e 20?', 6,
      'Os múltiplos de 3 entre 1 e 20 são 3, 6, 9, 12, 15 e 18: são 6.'),
    numeric('nat-multiplos-divisores-g05', 'medium', s, 'Qual é o menor múltiplo de 8 maior que 30?', 32,
      '$8 \\times 3 = 24$ (menos que 30); $8 \\times 4 = 32$ (maior que 30).'),
    trueFalse('nat-multiplos-divisores-g06', 'easy', s, 'Todo múltiplo de 6 é também múltiplo de 3.', true,
      '$6 = 2 \\times 3$: todo múltiplo de 6 é da forma $6k = 3 \\cdot (2k)$, múltiplo de 3.'),
    trueFalse('nat-multiplos-divisores-g07', 'medium', s, '144 é divisível por 7.', false,
      '$7 \\times 20 = 140$ e $144 - 140 = 4$; sobra 4, então 144 não é divisível por 7.'),
    numeric('nat-multiplos-divisores-g08', 'medium', s, 'Qual é o próximo múltiplo de 12 depois de 50?', 60,
      '$12 \\times 4 = 48$ (antes de 50); $12 \\times 5 = 60$ (depois de 50).'),
    multipleChoice('nat-multiplos-divisores-g09', 'medium', s, 'Qual número NÃO é múltiplo de 4?',
      '$30$',
      [['$12$', '12 é múltiplo de 4 (3 × 4)'], ['$24$', '24 é múltiplo de 4 (6 × 4)'], ['$48$', '48 é múltiplo de 4 (12 × 4)']],
      '$30 \\div 4 = 7,5$ — não é múltiplo de 4.'),
    trueFalse('nat-multiplos-divisores-g10', 'easy', s, 'Todo número terminado em 0 ou 5 é divisível por 5.', true,
      'Um número é divisível por 5 quando seu último algarismo é 0 ou 5.'),
  );
}

/* ---------- 11) nat-primos ---------- */
{
  const s = 'nat-primos';
  gen.push(
    multipleChoice('nat-primos-g01', 'easy', s, 'Qual número é primo?',
      '$29$',
      [['$21$', '21 = 3 × 7'], ['$27$', '27 = 3 × 9'], ['$33$', '33 = 3 × 11']],
      '29 só tem os divisores 1 e 29; os demais são compostos.'),
    multipleChoice('nat-primos-g02', 'medium', s, 'Qual número é primo?',
      '$59$',
      [['$51$', '51 = 3 × 17'], ['$57$', '57 = 3 × 19'], ['$91$', '91 = 7 × 13']],
      '59 não tem divisores além de 1 e 59; os demais são compostos.'),
    multipleChoice('nat-primos-g03', 'medium', s, 'Qual alternativa contém apenas números primos?',
      '$11, 13, 17$',
      [['$2, 9, 11$', '9 é composto (3 × 3)'], ['$15, 17, 19$', '15 é composto (3 × 5)'], ['$21, 23, 29$', '21 é composto (3 × 7)']],
      '11, 13 e 17 são primos; nas outras opções há pelo menos um composto.'),
    numeric('nat-primos-g04', 'medium', s, 'Quantos números primos existem entre 10 e 30?', 6,
      'Os primos entre 10 e 30 são 11, 13, 17, 19, 23 e 29: são 6.'),
    trueFalse('nat-primos-g05', 'easy', s, '2 é o único número primo par.', true,
      'Todo par maior que 2 é divisível por 2 e, portanto, composto.'),
    trueFalse('nat-primos-g06', 'medium', s, '91 é um número primo.', false,
      '$91 = 7 \\times 13$: 91 é composto.'),
    numeric('nat-primos-g07', 'easy', s, 'Qual é o menor primo maior que 20?', 23,
      '21 = 3 × 7 e 22 = 2 × 11; 23 é primo.'),
    numeric('nat-primos-g08', 'medium', s, 'Qual é o maior primo menor que 30?', 29,
      '29 é primo e 30 não é; o maior primo abaixo de 30 é 29.'),
    multipleChoice('nat-primos-g09', 'easy', s, 'Qual número NÃO é primo?',
      '$33$',
      [['$17$', '17 é primo'], ['$29$', '29 é primo'], ['$37$', '37 é primo']],
      '$33 = 3 \\times 11$, logo 33 não é primo.'),
    trueFalse('nat-primos-g10', 'easy', s, 'O número 1 é primo.', false,
      'Por definição, um número primo tem exatamente dois divisores (1 e ele mesmo). O 1 tem apenas um divisor e não é primo.'),
  );
}

/* ---------- 12) nat-mdc-mmc ---------- */
{
  const s = 'nat-mdc-mmc';
  gen.push(
    numeric('nat-mdc-mmc-g01', 'easy', s, 'Qual é o MDC de 12 e 18?', 6,
      'Divisores de 12: 1, 2, 3, 4, 6, 12. Divisores de 18: 1, 2, 3, 6, 9, 18. O maior comum é 6.'),
    numeric('nat-mdc-mmc-g02', 'easy', s, 'Qual é o MDC de 8 e 12?', 4,
      'Divisores de 8: 1, 2, 4, 8. Divisores de 12: 1, 2, 3, 4, 6, 12. O maior comum é 4.'),
    numeric('nat-mdc-mmc-g03', 'medium', s, 'Qual é o MDC de 36 e 48?', 12,
      '$36 = 2^2 \\times 3^2$ e $48 = 2^4 \\times 3$. Logo MDC $= 2^2 \\times 3 = 12$.'),
    numeric('nat-mdc-mmc-g04', 'easy', s, 'Qual é o MMC de 4 e 6?', 12,
      'Múltiplos de 4: 4, 8, 12, ... Múltiplos de 6: 6, 12, ... O menor comum é 12.'),
    numeric('nat-mdc-mmc-g05', 'medium', s, 'Qual é o MMC de 6 e 8?', 24,
      '$6 = 2 \\times 3$ e $8 = 2^3$; MMC $= 2^3 \\times 3 = 24$.'),
    numeric('nat-mdc-mmc-g06', 'medium', s, 'Qual é o MMC de 5 e 7?', 35,
      '5 e 7 são coprimos; MMC $= 5 \\times 7 = 35$.'),
    multipleChoice('nat-mdc-mmc-g07', 'easy', s, 'Qual é o MDC de 18 e 24?', '$6$',
      [['$2$', 'contou só os fatores comuns básicos'], ['$3$', 'esqueceu o fator 2'], ['$12$', 'calculou o MMC e não o MDC']],
      '$18 = 2 \\times 3^2$ e $24 = 2^3 \\times 3$. MDC $= 2 \\times 3 = 6$.'),
    multipleChoice('nat-mdc-mmc-g08', 'medium', s, 'Qual é o MMC de 9 e 12?', '$36$',
      [['$18$', 'não considerou o 4 de 12'], ['$108$', 'multiplicou sem simplificar'], ['$24$', 'confundiu com o MDC']],
      '$9 = 3^2$ e $12 = 2^2 \\times 3$. MMC $= 2^2 \\times 3^2 = 36$.'),
    trueFalse('nat-mdc-mmc-g09', 'easy', s, 'mdc(15, 20) = 5.', true,
      '$15 = 3 \\times 5$ e $20 = 2^2 \\times 5$; o maior divisor comum é 5.'),
    trueFalse('nat-mdc-mmc-g10', 'medium', s, 'mmc(4, 6) = 24.', false,
      '$4 = 2^2$ e $6 = 2 \\times 3$; MMC $= 2^2 \\times 3 = 12$, não 24.'),
  );
}

/* ---------- 13) nat-potenciacao ---------- */
{
  const s = 'nat-potenciacao';
  gen.push(
    numeric('nat-potenciacao-g01', 'easy', s, 'Quanto é $2^5$?', 32,
      '$2^5 = 2 \\times 2 \\times 2 \\times 2 \\times 2 = 32$.'),
    numeric('nat-potenciacao-g02', 'easy', s, 'Quanto é $3^4$?', 81,
      '$3^4 = 3 \\times 3 \\times 3 \\times 3 = 81$.'),
    numeric('nat-potenciacao-g03', 'easy', s, 'Quanto é $5^2$?', 25,
      '$5^2 = 5 \\times 5 = 25$.'),
    numeric('nat-potenciacao-g04', 'easy', s, 'Quanto é $2^0$?', 1,
      'Todo número não nulo elevado a 0 é 1.'),
    numeric('nat-potenciacao-g05', 'easy', s, 'Quanto é $7^1$?', 7,
      'Qualquer número elevado a 1 é ele mesmo.'),
    multipleChoice('nat-potenciacao-g06', 'easy', s, 'Quanto é $3^3$?', '$27$',
      [['$9$', 'calculou $3^2$'], ['$18$', 'multiplicou 3 por 6'], ['$81$', 'calculou $3^4$']],
      '$3^3 = 3 \\times 3 \\times 3 = 27$.'),
    multipleChoice('nat-potenciacao-g07', 'easy', s, 'Quanto é $4^3$?', '$64$',
      [['$12$', 'multiplicou 4 por 3'], ['$16$', 'calculou $4^2$'], ['$81$', 'confundiu com $3^4$']],
      '$4^3 = 4 \\times 4 \\times 4 = 64$.'),
    multipleChoice('nat-potenciacao-g08', 'easy', s, 'Quanto é $2^0$?', '$1$',
      [['$0$', 'confundiu com divisão por zero'], ['$2$', 'confundiu com expoente 1'], ['indefinido', 'confundiu com 0 elevado a 0']],
      'Todo número não nulo elevado a 0 é 1.'),
    trueFalse('nat-potenciacao-g09', 'easy', s, 'Todo número natural diferente de zero elevado a 0 é 1.', true,
      'Por definição, $a^0 = 1$ para todo $a \\ne 0$.'),
    trueFalse('nat-potenciacao-g10', 'medium', s, '$2^3 = 3^2$.', false,
      '$2^3 = 8$ e $3^2 = 9$; logo, são diferentes.'),
  );
}

/* ---------- 14) nat-radiciacao ---------- */
{
  const s = 'nat-radiciacao';
  gen.push(
    numeric('nat-radiciacao-g01', 'easy', s, 'Quanto é $\\sqrt{144}$?', 12,
      '$12 \\times 12 = 144$, logo $\\sqrt{144} = 12$.'),
    numeric('nat-radiciacao-g02', 'easy', s, 'Quanto é $\\sqrt{81}$?', 9,
      '$9 \\times 9 = 81$, logo $\\sqrt{81} = 9$.'),
    numeric('nat-radiciacao-g03', 'easy', s, 'Quanto é $\\sqrt{49}$?', 7,
      '$7 \\times 7 = 49$, logo $\\sqrt{49} = 7$.'),
    numeric('nat-radiciacao-g04', 'easy', s, 'Quanto é $\\sqrt[3]{27}$?', 3,
      '$3 \\times 3 \\times 3 = 27$, logo $\\sqrt[3]{27} = 3$.'),
    numeric('nat-radiciacao-g05', 'medium', s, 'Quanto é $\\sqrt[3]{64}$?', 4,
      '$4 \\times 4 \\times 4 = 64$, logo $\\sqrt[3]{64} = 4$.'),
    multipleChoice('nat-radiciacao-g06', 'easy', s, 'Quanto é $\\sqrt{64}$?', '$8$',
      [['$6$', 'errou a tabuada do 8'], ['$7$', 'errou a tabuada do 7'], ['$16$', 'dividiu ao meio']],
      '$8 \\times 8 = 64$, logo $\\sqrt{64} = 8$.'),
    multipleChoice('nat-radiciacao-g07', 'easy', s, 'Quanto é $\\sqrt{36}$?', '$6$',
      [['$4$', 'errou a tabuada do 6'], ['$9$', 'errou a tabuada do 6'], ['$18$', 'somou em vez de extrair a raiz']],
      '$6 \\times 6 = 36$, logo $\\sqrt{36} = 6$.'),
    trueFalse('nat-radiciacao-g08', 'easy', s, 'A raiz quadrada principal de 16 é 4.', true,
      '$4 \\times 4 = 16$; a raiz quadrada principal é positiva.'),
    trueFalse('nat-radiciacao-g09', 'medium', s, '$\\sqrt{2}$ é um número inteiro.', false,
      '$\\sqrt{2} \\approx 1{,}414$: fica entre 1 e 2, não é inteiro.'),
    numeric('nat-radiciacao-g10', 'medium', s, 'Quanto é $\\sqrt{121}$?', 11,
      '$11 \\times 11 = 121$, logo $\\sqrt{121} = 11$.'),
  );
}

/* ---------- 15) nat-notacao-cientifica ---------- */
{
  const s = 'nat-notacao-cientifica';
  gen.push(
    numeric('nat-notacao-cientifica-g01', 'easy', s, 'Em $4{,}5 \\times 10^4$, qual é o expoente?', 4,
      'A forma científica é mantissa × 10^expoente: aqui o expoente é 4.'),
    numeric('nat-notacao-cientifica-g02', 'easy', s, 'Escrevendo $3000$ como $3 \\times 10^n$, qual é o valor de $n$?', 3,
      '$3000 = 3 \\times 1000 = 3 \\times 10^3$, logo $n = 3$.'),
    multipleChoice('nat-notacao-cientifica-g03', 'medium', s, 'Qual é a notação científica de $45.000$?',
      '$4{,}5 \\times 10^4$',
      [['$4{,}5 \\times 10^5$', 'contou um zero a mais'], ['$45 \\times 10^3$', 'a mantissa ficou maior ou igual a 10'], ['$0{,}45 \\times 10^5$', 'a mantissa ficou menor que 1']],
      '$45.000 = 4{,}5 \\times 10.000 = 4{,}5 \\times 10^4$.'),
    multipleChoice('nat-notacao-cientifica-g04', 'medium', s, 'Qual número corresponde a $3{,}2 \\times 10^3$?',
      '$3.200$',
      [['$320$', 'multiplicou por 100'], ['$32.000$', 'multiplicou por 10.000'], ['$32$', 'dividiu em vez de multiplicar']],
      '$3{,}2 \\times 10^3 = 3{,}2 \\times 1000 = 3200$.'),
    numeric('nat-notacao-cientifica-g05', 'easy', s, 'Qual é o valor de $2 \\times 10^3$?', 2000,
      '$2 \\times 1000 = 2000$.'),
    trueFalse('nat-notacao-cientifica-g06', 'easy', s, 'Em notação científica, a mantissa fica entre 1 e 10.', true,
      'Por definição, a mantissa $a$ satisfaz $1 \\le a < 10$.'),
    trueFalse('nat-notacao-cientifica-g07', 'easy', s, '$10^0 = 1$.', true,
      'Todo número não nulo elevado a 0 é 1.'),
    numeric('nat-notacao-cientifica-g08', 'easy', s, 'Qual é o valor de $7 \\times 10^2$?', 700,
      '$7 \\times 100 = 700$.'),
    multipleChoice('nat-notacao-cientifica-g09', 'medium', s, 'Qual é a notação científica de $0{,}005$?',
      '$5 \\times 10^{-3}$',
      [['$5 \\times 10^{3}$', 'errou o sinal do expoente'], ['$0{,}5 \\times 10^{-2}$', 'a mantissa ficou fora de [1,10)'], ['$5 \\times 10^{-2}$', 'contou os zeros errados']],
      '$0{,}005 = 5 \\times 10^{-3}$ (mover a vírgula 3 casas para a direita exige expoente negativo).'),
    numeric('nat-notacao-cientifica-g10', 'medium', s, 'Em $6{,}02 \\times 10^{23}$, qual é o expoente?', 23,
      'É a famosa constante de Avogadro: expoente 23.'),
  );
}

/* ---------- 16) nat-estimativas ---------- */
{
  const s = 'nat-estimativas';
  gen.push(
    numeric('nat-estimativas-g01', 'easy', s, 'Estime $48 + 31$ aproximando cada parcela para a dezena mais próxima.', 80,
      '$48 \\approx 50$ e $31 \\approx 30$; $50 + 30 = 80$.'),
    numeric('nat-estimativas-g02', 'medium', s, 'Estime $198 + 305$ aproximando cada parcela para a centena mais próxima.', 500,
      '$198 \\approx 200$ e $305 \\approx 300$; $200 + 300 = 500$.'),
    numeric('nat-estimativas-g03', 'medium', s, 'Estime $6 \\times 19$ aproximando 19 para 20.', 120,
      '$6 \\times 20 = 120$.'),
    multipleChoice('nat-estimativas-g04', 'easy', s, 'Qual é a melhor estimativa para $49 \\times 21$?',
      '$1.000$',
      [['$100$', 'subestimou demais'], ['$500$', 'aproximou só uma parcela'], ['$10.000$', 'superestimou demais']],
      '$49 \\approx 50$ e $21 \\approx 20$; $50 \\times 20 = 1.000$.'),
    multipleChoice('nat-estimativas-g05', 'easy', s, 'Qual é a melhor estimativa para $398 + 205$?',
      '$600$',
      [['$500$', 'aproximou 398 para 300'], ['$700$', 'aproximou 205 para 300'], ['$800$', 'somou errado as centenas']],
      '$398 \\approx 400$ e $205 \\approx 200$; $400 + 200 = 600$.'),
    trueFalse('nat-estimativas-g06', 'easy', s, '$48 \\times 3$ é aproximadamente 150.', true,
      '$48 \\times 3 = 144$, que está próximo de 150.'),
    numeric('nat-estimativas-g07', 'easy', s, 'Quanto é $50 \\times 12$?', 600,
      '$50 \\times 12 = 600$.'),
    multipleChoice('nat-estimativas-g08', 'medium', s, 'Qual é a melhor estimativa para $293 \\div 5$?',
      '$60$',
      [['$40$', 'usou 200 em vez de 300'], ['$50$', 'aproximou 293 para 250'], ['$70$', 'aproximou 293 para 350']],
      '$293 \\approx 300$ e $300 \\div 5 = 60$.'),
    numeric('nat-estimativas-g09', 'easy', s, 'Quanto é $7900 \\div 10$?', 790,
      '$7900 \\div 10 = 790$.'),
    multipleChoice('nat-estimativas-g10', 'hard', s, 'Qual é a melhor estimativa para $48 \\times 52$?',
      '$2.500$',
      [['$2.000$', 'aproximou para 40 × 50'], ['$2.400$', 'aproximou só um fator'], ['$2.800$', 'aproximou para 50 × 56']],
      '$48 \\approx 50$ e $52 \\approx 50$; $50 \\times 50 = 2.500$.'),
  );
}

export default gen;
