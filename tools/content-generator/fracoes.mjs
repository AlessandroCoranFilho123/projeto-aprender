// Gerador de questÃµes do tema FraÃ§Ãµes (11 skills Ã— 10 questÃµes = 110).
// Todo gabarito Ã© conferido Ã  mÃ£o e/ou calculado aqui â€” nunca estimado.
import { numeric, trueFalse, multipleChoice, mc4 } from './lib.mjs';

const gen = [];

/* 1) mat03-conceito-de-fracao */
{
  const s = 'mat03-conceito-de-fracao';
  gen.push(
    mc4('mat03-conceito-de-fracao-g01', 'easy', s, 'Qual fraÃ§Ã£o representa 3 partes pintadas de 8?', '$\\frac{3}{8}$', '$\\frac{3}{5}$', '$\\frac{8}{3}$', '$\\frac{5}{8}$', 'SÃ£o 3 partes pintadas (numerador) em 8 ao todo (denominador): $\\frac{3}{8}$.'),
    mc4('mat03-conceito-de-fracao-g02', 'easy', s, 'Qual fraÃ§Ã£o representa 5 de 12 partes?', '$\\frac{5}{12}$', '$\\frac{12}{5}$', '$\\frac{7}{12}$', '$\\frac{5}{7}$', 'Numerador = partes tomadas (5); denominador = total de partes (12).'),
    mc4('mat03-conceito-de-fracao-g03', 'easy', s, 'Como se lÃª a fraÃ§Ã£o $\\frac{3}{7}$?', 'trÃªs sÃ©timos', 'trÃªs quintos', 'sete terÃ§os', 'trÃªs oitavos', '$\\frac{3}{7}$ lÃª-se "trÃªs sÃ©timos".'),
    trueFalse('mat03-conceito-de-fracao-g04', 'easy', s, 'Em $\\frac{5}{8}$, o nÃºmero 5 Ã© o numerador.', true,
      'O numerador fica em cima: Ã© 5; o denominador Ã© 8.'),
    mc4('mat03-conceito-de-fracao-g05', 'easy', s, 'Qual fraÃ§Ã£o representa a metade de um inteiro?', '$\\frac{1}{2}$', '$\\frac{1}{3}$', '$\\frac{2}{1}$', '$\\frac{1}{4}$', 'Metade Ã© 1 de 2 partes: $\\frac{1}{2}$.'),
    mc4('mat03-conceito-de-fracao-g06', 'medium', s, 'Em $\\frac{7}{9}$, qual Ã© o denominador?', '$9$', '$7$', '$16$', '$2$', 'O denominador Ã© o nÃºmero de baixo: 9.'),
    mc4('mat03-conceito-de-fracao-g07', 'medium', s, 'A que nÃºmero corresponde a fraÃ§Ã£o $\\frac{3}{3}$?', '$1$', '$0$', '$3$', '$\\frac{1}{3}$', 'Todo nÃºmero dividido por ele mesmo Ã© 1: $\\frac{3}{3} = 1$.'),
    numeric('mat03-conceito-de-fracao-g08', 'easy', s, 'Qual Ã© o denominador de $\\frac{5}{11}$?', 11,
      'O denominador fica embaixo: 11.'),
    trueFalse('mat03-conceito-de-fracao-g09', 'easy', s, 'O denominador indica em quantas partes iguais o inteiro foi dividido.', true,
      'O denominador Ã© o nÃºmero de partes iguais; o numerador indica quantas foram tomadas.'),
    numeric('mat03-conceito-de-fracao-g10', 'medium', s, 'Qual Ã© a soma do numerador e do denominador de $\\frac{2}{5}$?', 7,
      '$2 + 5 = 7$.'),
  );
}

/* 2) mat03-leitura-e-comparacao-de-fracoes */
{
  const s = 'mat03-leitura-e-comparacao-de-fracoes';
  gen.push(
    mc4('mat03-leitura-e-comparacao-de-fracoes-g01', 'easy', s, 'Como se lÃª $\\frac{2}{5}$?', 'dois quintos', 'dois terÃ§os', 'dois sextos', 'quintos de dois', '$\\frac{2}{5}$ lÃª-se "dois quintos".'),
    mc4('mat03-leitura-e-comparacao-de-fracoes-g02', 'medium', s, 'Qual Ã© a maior: $\\frac{2}{3}$ ou $\\frac{3}{4}$?', '$\\frac{3}{4}$', '$\\frac{2}{3}$', 'SÃ£o iguais', 'NÃ£o dÃ¡ para comparar',
      '$\\frac{2}{3} = \\frac{8}{12}$ e $\\frac{3}{4} = \\frac{9}{12}$; como $\\frac{9}{12} > \\frac{8}{12}$, $\\frac{3}{4}$ Ã© maior.'),
    mc4('mat03-leitura-e-comparacao-de-fracoes-g03', 'easy', s, 'Qual Ã© a menor: $\\frac{1}{2}$, $\\frac{1}{3}$ ou $\\frac{1}{4}$?', '$\\frac{1}{4}$', '$\\frac{1}{2}$', '$\\frac{1}{3}$', 'Todas iguais',
      'Com o mesmo numerador, quanto maior o denominador, menor a fraÃ§Ã£o: $\\frac{1}{4} < \\frac{1}{3} < \\frac{1}{2}$.'),
    trueFalse('mat03-leitura-e-comparacao-de-fracoes-g04', 'easy', s, '$\\frac{3}{5} > \\frac{2}{5}$.', true,
      'Com denominadores iguais, o numerador maior indica a fraÃ§Ã£o maior: 3 > 2.'),
    mc4('mat03-leitura-e-comparacao-de-fracoes-g05', 'medium', s, 'Qual Ã© a maior: $\\frac{3}{8}$ ou $\\frac{1}{2}$?', '$\\frac{1}{2}$', '$\\frac{3}{8}$', 'SÃ£o iguais', 'NÃ£o dÃ¡ para comparar',
      '$\\frac{1}{2} = \\frac{4}{8}$ e $\\frac{4}{8} > \\frac{3}{8}$.'),
    mc4('mat03-leitura-e-comparacao-de-fracoes-g06', 'easy', s, 'Qual fraÃ§Ã£o indica uma parte de 5 partes iguais?', '$\\frac{1}{5}$', '$\\frac{5}{1}$', '$\\frac{1}{4}$', '$\\frac{2}{5}$', 'Uma parte em 5 Ã© $\\frac{1}{5}$.'),
    mc4('mat03-leitura-e-comparacao-de-fracoes-g07', 'medium', s, 'Qual Ã© a menor: $\\frac{2}{5}$ ou $\\frac{3}{5}$?', '$\\frac{2}{5}$', '$\\frac{3}{5}$', 'SÃ£o iguais', '$\\frac{5}{2}$', 'Com denominadores iguais, $\\frac{2}{5} < \\frac{3}{5}$.'),
    trueFalse('mat03-leitura-e-comparacao-de-fracoes-g08', 'medium', s, '$\\frac{2}{4}$ e $\\frac{1}{2}$ representam a mesma quantidade.', true,
      'Simplificando $\\frac{2}{4}$ dividindo numerador e denominador por 2, obtemos $\\frac{1}{2}$.'),
    numeric('mat03-leitura-e-comparacao-de-fracoes-g09', 'medium', s, 'Quantos meios fazem 2 inteiros?', 4,
      'Cada inteiro tem 2 meios; 2 inteiros tÃªm $2 \\times 2 = 4$ meios.'),
    mc4('mat03-leitura-e-comparacao-de-fracoes-g10', 'medium', s, 'Quanto Ã© $\\frac{3}{2}$ na forma mista?', '$1\\frac{1}{2}$', '$1\\frac{1}{4}$', '$2\\frac{1}{2}$', '$3\\frac{1}{2}$', '$3 \\div 2 = 1$ com resto $1$: $\\frac{3}{2} = 1\\frac{1}{2}$.'),
  );
}

/* 3) mat03-fracoes-proprias-improprias-e-aparentes */
{
  const s = 'mat03-fracoes-proprias-improprias-e-aparentes';
  gen.push(
    mc4('mat03-fracoes-proprias-improprias-e-aparentes-g01', 'easy', s, 'Qual Ã© uma fraÃ§Ã£o prÃ³pria?', '$\\frac{3}{4}$', '$\\frac{7}{3}$', '$\\frac{5}{5}$', '$\\frac{9}{4}$', 'PrÃ³pria: numerador menor que o denominador (3 < 4).'),
    mc4('mat03-fracoes-proprias-improprias-e-aparentes-g02', 'easy', s, 'Qual Ã© uma fraÃ§Ã£o imprÃ³pria?', '$\\frac{7}{5}$', '$\\frac{3}{5}$', '$\\frac{2}{9}$', '$\\frac{7}{9}$', 'ImprÃ³pria: numerador maior ou igual ao denominador (7 â‰¥ 5).'),
    trueFalse('mat03-fracoes-proprias-improprias-e-aparentes-g03', 'easy', s, '$\\frac{5}{5}$ Ã© uma fraÃ§Ã£o aparente.', true,
      '$\\frac{5}{5} = 1$: representa um nÃºmero inteiro; fraÃ§Ãµes assim sÃ£o aparentes.'),
    trueFalse('mat03-fracoes-proprias-improprias-e-aparentes-g04', 'easy', s, '$\\frac{3}{8}$ Ã© imprÃ³pria.', false,
      '3 < 8: o numerador Ã© menor que o denominador, logo $\\frac{3}{8}$ Ã© prÃ³pria.'),
    numeric('mat03-fracoes-proprias-improprias-e-aparentes-g05', 'medium', s, 'Em $\\frac{11}{4}$, quantas unidades inteiras hÃ¡?', 2,
      '$11 \\div 4 = 2$, com resto 3: $\\frac{11}{4} = 2\\frac{3}{4}$.'),
    mc4('mat03-fracoes-proprias-improprias-e-aparentes-g06', 'medium', s, 'A fraÃ§Ã£o $\\frac{12}{4}$ Ã©:', 'Aparente', 'PrÃ³pria', 'ImprÃ³pria nÃ£o aparente', 'Decimal',
      '$\\frac{12}{4} = 3$: equivale a um inteiro â€” Ã© aparente.'),
    trueFalse('mat03-fracoes-proprias-improprias-e-aparentes-g07', 'easy', s, 'Toda fraÃ§Ã£o imprÃ³pria tem numerador maior ou igual ao denominador.', true,
      'Por definiÃ§Ã£o, imprÃ³pria Ã© aquela com numerador â‰¥ denominador.'),
    mc4('mat03-fracoes-proprias-improprias-e-aparentes-g08', 'easy', s, 'Qual fraÃ§Ã£o Ã© aparente?', '$\\frac{6}{3}$', '$\\frac{5}{2}$', '$\\frac{7}{4}$', '$\\frac{3}{9}$', '$\\frac{6}{3} = 2$: fraÃ§Ã£o aparente.'),
    numeric('mat03-fracoes-proprias-improprias-e-aparentes-g09', 'medium', s, 'Quantos inteiros tem $\\frac{17}{5}$?', 3,
      '$17 \\div 5 = 3$, com resto 2: $\\frac{17}{5} = 3\\frac{2}{5}$.'),
    numeric('mat03-fracoes-proprias-improprias-e-aparentes-g10', 'medium', s, 'Quantos inteiros tem $\\frac{23}{4}$?', 5,
      '$23 \\div 4 = 5$, com resto 3: $\\frac{23}{4} = 5\\frac{3}{4}$.'),
  );
}

/* 4) mat03-simplificacao-de-fracoes */
{
  const s = 'mat03-simplificacao-de-fracoes';
  gen.push(
    mc4('mat03-simplificacao-de-fracoes-g01', 'easy', s, '$\\frac{4}{8}$ simplificado Ã©:', '$\\frac{1}{2}$', '$\\frac{4}{2}$', '$\\frac{1}{4}$', '$\\frac{2}{6}$', 'Dividindo numerador e denominador por 4: $\\frac{1}{2}$.'),
    mc4('mat03-simplificacao-de-fracoes-g02', 'easy', s, '$\\frac{6}{9}$ simplificado Ã©:', '$\\frac{2}{3}$', '$\\frac{3}{6}$', '$\\frac{1}{3}$', '$\\frac{3}{4}$', 'Dividindo por 3: $\\frac{2}{3}$.'),
    mc4('mat03-simplificacao-de-fracoes-g03', 'easy', s, '$\\frac{10}{25}$ simplificado Ã©:', '$\\frac{2}{5}$', '$\\frac{1}{2}$', '$\\frac{2}{10}$', '$\\frac{4}{5}$', 'Dividindo por 5: $\\frac{2}{5}$.'),
    mc4('mat03-simplificacao-de-fracoes-g04', 'medium', s, '$\\frac{12}{18}$ simplificado Ã©:', '$\\frac{2}{3}$', '$\\frac{4}{8}$', '$\\frac{3}{4}$', '$\\frac{4}{9}$', 'Dividindo por 6: $\\frac{2}{3}$.'),
    mc4('mat03-simplificacao-de-fracoes-g05', 'medium', s, '$\\frac{9}{12}$ simplificado Ã©:', '$\\frac{3}{4}$', '$\\frac{1}{2}$', '$\\frac{2}{3}$', '$\\frac{9}{16}$', 'Dividindo por 3: $\\frac{3}{4}$.'),
    trueFalse('mat03-simplificacao-de-fracoes-g06', 'easy', s, '$\\frac{6}{10}$ e $\\frac{3}{5}$ sÃ£o equivalentes.', true,
      '$\\frac{6}{10}$ dividido por 2 dÃ¡ $\\frac{3}{5}$.'),
    numeric('mat03-simplificacao-de-fracoes-g07', 'medium', s, 'Simplificando $\\frac{20}{25}$ obtemos $\\frac{a}{5}$. Qual Ã© $a$?', 4,
      '$\\frac{20}{25} = \\frac{4}{5}$ (dividindo por 5).'),
    mc4('mat03-simplificacao-de-fracoes-g08', 'medium', s, '$\\frac{15}{45}$ simplificado Ã©:', '$\\frac{1}{3}$', '$\\frac{3}{5}$', '$\\frac{1}{5}$', '$\\frac{5}{9}$', 'Dividindo por 15: $\\frac{1}{3}$.'),
    numeric('mat03-simplificacao-de-fracoes-g09', 'hard', s, 'Simplificando $\\frac{14}{21}$ obtemos $\\frac{a}{3}$. Qual Ã© $a$?', 2,
      '$\\frac{14}{21}$ dividido por 7 dÃ¡ $\\frac{2}{3}$.'),
    mc4('mat03-simplificacao-de-fracoes-g10', 'medium', s, 'Qual fraÃ§Ã£o Ã© equivalente a $\\frac{2}{3}$?', '$\\frac{4}{6}$', '$\\frac{2}{6}$', '$\\frac{3}{4}$', '$\\frac{3}{2}$', '$\\frac{4}{6} = \\frac{2}{3}$ (numerador e denominador Ã— 2).'),
  );
}

/* 5) mat03-adicao-e-subtracao-de-fracoes */
{
  const s = 'mat03-adicao-e-subtracao-de-fracoes';
  gen.push(
    mc4('mat03-adicao-e-subtracao-de-fracoes-g01', 'easy', s, 'Quanto é $\\frac{1}{4} + \\frac{2}{4}$?', '$\\frac{3}{4}$', '$\\frac{3}{8}$', '$\\frac{2}{4}$', '$\\frac{3}{2}$', 'Denominadores iguais: soma os numeradores. $\\frac{1+2}{4} = \\frac{3}{4}$.'),
    mc4('mat03-adicao-e-subtracao-de-fracoes-g02', 'medium', s, 'Quanto é $\\frac{1}{2} + \\frac{1}{3}$?', '$\\frac{5}{6}$', '$\\frac{2}{5}$', '$\\frac{1}{5}$', '$\\frac{2}{6}$', 'MMC(2,3) = 6: $\\frac{3}{6} + \\frac{2}{6} = \\frac{5}{6}$.'),
    mc4('mat03-adicao-e-subtracao-de-fracoes-g03', 'easy', s, 'Quanto é $\\frac{3}{4} - \\frac{1}{4}$?', '$\\frac{1}{2}$', '$\\frac{2}{0}$', '$\\frac{1}{8}$', '$\\frac{2}{8}$', '$\\frac{3-1}{4} = \\frac{2}{4} = \\frac{1}{2}$.'),
    mc4('mat03-adicao-e-subtracao-de-fracoes-g04', 'medium', s, 'Quanto é $\\frac{5}{6} - \\frac{1}{3}$?', '$\\frac{1}{2}$', '$\\frac{4}{3}$', '$\\frac{4}{6}$', '$\\frac{1}{3}$', '$\\frac{1}{3} = \\frac{2}{6}$; $\\frac{5}{6} - \\frac{2}{6} = \\frac{3}{6} = \\frac{1}{2}$.'),
    mc4('mat03-adicao-e-subtracao-de-fracoes-g05', 'medium', s, 'Quanto é $\\frac{2}{3} + \\frac{1}{6}$?', '$\\frac{5}{6}$', '$\\frac{3}{9}$', '$\\frac{3}{6}$', '$\\frac{2}{9}$', '$\\frac{2}{3} = \\frac{4}{6}$; $\\frac{4}{6} + \\frac{1}{6} = \\frac{5}{6}$.'),
    trueFalse('mat03-adicao-e-subtracao-de-fracoes-g06', 'easy', s, '$\\frac{1}{2} + \\frac{1}{2} = 2$.', false,
      '$\\frac{1}{2} + \\frac{1}{2} = 1$.'),
    mc4('mat03-adicao-e-subtracao-de-fracoes-g07', 'medium', s, 'Quanto é $\\frac{7}{8} - \\frac{3}{8}$?', '$\\frac{1}{2}$', '$\\frac{4}{0}$', '$\\frac{4}{16}$', '$\\frac{5}{8}$', '$\\frac{7-3}{8} = \\frac{4}{8} = \\frac{1}{2}$.'),
    mc4('mat03-adicao-e-subtracao-de-fracoes-g08', 'hard', s, 'Quanto é $\\frac{1}{3} + \\frac{1}{6}$?', '$\\frac{1}{2}$', '$\\frac{2}{9}$', '$\\frac{1}{9}$', '$\\frac{2}{6}$', '$\\frac{1}{3} = \\frac{2}{6}$; $\\frac{2}{6} + \\frac{1}{6} = \\frac{3}{6} = \\frac{1}{2}$.'),
    mc4('mat03-adicao-e-subtracao-de-fracoes-g09', 'easy', s, 'Quanto é $\\frac{2}{5} + \\frac{3}{5}$?', '$1$', '$\\frac{5}{10}$', '$\\frac{6}{5}$', '$\\frac{6}{10}$', '$\\frac{2+3}{5} = \\frac{5}{5} = 1$.'),
    mc4('mat03-adicao-e-subtracao-de-fracoes-g10', 'medium', s, 'Quanto é $\\frac{3}{4} + \\frac{1}{2}$?', '$\\frac{5}{4}$', '$\\frac{4}{6}$', '$\\frac{3}{8}$', '$\\frac{4}{4}$', '$\\frac{1}{2} = \\frac{2}{4}$; $\\frac{3}{4} + \\frac{2}{4} = \\frac{5}{4}$.'),
  );
}

/* 6) mat03-multiplicacao-de-fracoes */
{
  const s = 'mat03-multiplicacao-de-fracoes';
  gen.push(
    mc4('mat03-multiplicacao-de-fracoes-g01', 'easy', s, 'Quanto é $\\frac{2}{3} \\times \\frac{3}{4}$?', '$\\frac{1}{2}$', '$\\frac{6}{8}$', '$\\frac{6}{7}$', '$\\frac{5}{7}$', '$\\frac{2 \\times 3}{3 \\times 4} = \\frac{6}{12} = \\frac{1}{2}$.'),
    mc4('mat03-multiplicacao-de-fracoes-g02', 'easy', s, 'Quanto é $\\frac{1}{2} \\times \\frac{1}{2}$?', '$\\frac{1}{4}$', '$\\frac{2}{4}$', '$\\frac{1}{2}$', '$\\frac{1}{1}$', '$\\frac{1 \\times 1}{2 \\times 2} = \\frac{1}{4}$.'),
    mc4('mat03-multiplicacao-de-fracoes-g03', 'medium', s, 'Quanto é $\\frac{2}{5} \\times \\frac{5}{8}$?', '$\\frac{1}{4}$', '$\\frac{10}{35}$', '$\\frac{7}{13}$', '$\\frac{1}{2}$', '$\\frac{2 \\times 5}{5 \\times 8} = \\frac{10}{40} = \\frac{1}{4}$.'),
    mc4('mat03-multiplicacao-de-fracoes-g04', 'easy', s, 'Quanto é $3 \\times \\frac{2}{5}$?', '$\\frac{6}{5}$', '$\\frac{2}{15}$', '$\\frac{3}{10}$', '$\\frac{6}{15}$', '$3 = \\frac{3}{1}$; $\\frac{3}{1} \\times \\frac{2}{5} = \\frac{6}{5}$.'),
    mc4('mat03-multiplicacao-de-fracoes-g05', 'medium', s, 'Quanto é $\\frac{4}{9} \\times 3$?', '$\\frac{4}{3}$', '$\\frac{4}{27}$', '$\\frac{12}{27}$', '$\\frac{1}{3}$', '$\\frac{4}{9} \\times \\frac{3}{1} = \\frac{12}{9} = \\frac{4}{3}$.'),
    trueFalse('mat03-multiplicacao-de-fracoes-g06', 'medium', s, 'Multiplicar duas frações menores que 1 sempre dá um resultado menor que cada fator.', true,
      'Se $0 < a < 1$ e $0 < b < 1$, então $a \\times b < a$ e $a \\times b < b$.'),
    mc4('mat03-multiplicacao-de-fracoes-g07', 'medium', s, 'Quanto é $\\left(\\frac{2}{3}\\right)^2$?', '$\\frac{4}{9}$', '$\\frac{4}{6}$', '$\\frac{2}{9}$', '$\\frac{4}{3}$', '$\\frac{2}{3} \\times \\frac{2}{3} = \\frac{4}{9}$.'),
    mc4('mat03-multiplicacao-de-fracoes-g08', 'easy', s, 'Quanto é $\\frac{1}{2} \\times 4$?', '$2$', '$\\frac{1}{8}$', '$\\frac{1}{2}$', '$4$', '$\\frac{1}{2} \\times \\frac{4}{1} = \\frac{4}{2} = 2$.'),
    mc4('mat03-multiplicacao-de-fracoes-g09', 'easy', s, 'Quanto é $\\frac{5}{6} \\times 0$?', '$0$', '$\\frac{5}{6}$', '$\\frac{0}{0}$', '$1$', 'Todo número multiplicado por 0 é 0.'),
    mc4('mat03-multiplicacao-de-fracoes-g10', 'medium', s, 'Quanto é $2 \\times \\frac{3}{7}$?', '$\\frac{6}{7}$', '$\\frac{3}{14}$', '$\\frac{2}{7}$', '$\\frac{5}{7}$', '$\\frac{2}{1} \\times \\frac{3}{7} = \\frac{6}{7}$.'),
  );
}

/* 7) mat03-divisao-de-fracoes */
{
  const s = 'mat03-divisao-de-fracoes';
  gen.push(
    mc4('mat03-divisao-de-fracoes-g01', 'easy', s, 'Quanto é $\\frac{1}{2} \\div \\frac{1}{4}$?', '$2$', '$\\frac{1}{8}$', '$\\frac{1}{4}$', '$4$', '$\\frac{1}{2} \\times \\frac{4}{1} = 2$.'),
    mc4('mat03-divisao-de-fracoes-g02', 'easy', s, 'Quanto é $\\frac{2}{3} \\div 2$?', '$\\frac{1}{3}$', '$\\frac{4}{3}$', '$\\frac{3}{6}$', '$\\frac{4}{6}$', '$\\frac{2}{3} \\times \\frac{1}{2} = \\frac{2}{6} = \\frac{1}{3}$.'),
    mc4('mat03-divisao-de-fracoes-g03', 'medium', s, 'Quanto é $\\frac{3}{4} \\div \\frac{3}{4}$?', '$1$', '$0$', '$\\frac{9}{16}$', '$\\frac{3}{4}$', 'Qualquer número dividido por ele mesmo é 1.'),
    mc4('mat03-divisao-de-fracoes-g04', 'medium', s, 'Quanto é $5 \\div \\frac{1}{2}$?', '$10$', '$\\frac{5}{2}$', '$\\frac{1}{10}$', '$2$', '$5 \\times \\frac{2}{1} = 10$.'),
    mc4('mat03-divisao-de-fracoes-g05', 'hard', s, 'Quanto é $\\frac{2}{5} \\div \\frac{4}{5}$?', '$\\frac{1}{2}$', '$\\frac{8}{25}$', '$\\frac{8}{5}$', '$\\frac{1}{5}$', '$\\frac{2}{5} \\times \\frac{5}{4} = \\frac{10}{20} = \\frac{1}{2}$.'),
    trueFalse('mat03-divisao-de-fracoes-g06', 'easy', s, 'Dividir por $\\frac{1}{2}$ é o mesmo que multiplicar por 2.', true,
      'Dividir por $\\frac{1}{2}$ equivale a multiplicar pelo inverso, $\\frac{2}{1} = 2$.'),
    mc4('mat03-divisao-de-fracoes-g07', 'medium', s, 'Quanto é $\\frac{3}{8} \\div \\frac{3}{8}$?', '$1$', '$\\frac{9}{64}$', '$0$', '$\\frac{3}{8}$', 'Toda fração dividida por ela mesma é 1.'),
    numeric('mat03-divisao-de-fracoes-g08', 'easy', s, 'Quanto é $1 \\div \\frac{1}{4}$?', 4,
      '$1 \\times \\frac{4}{1} = 4$.'),
    mc4('mat03-divisao-de-fracoes-g09', 'hard', s, 'Quanto é $\\frac{2}{3} \\div \\frac{1}{6}$?', '$4$', '$\\frac{1}{9}$', '$\\frac{4}{18}$', '$\\frac{1}{3}$', '$\\frac{2}{3} \\times \\frac{6}{1} = \\frac{12}{3} = 4$.'),
    trueFalse('mat03-divisao-de-fracoes-g10', 'medium', s, '$\\frac{3}{5} \\div 2 = \\frac{3}{10}$.', true,
      '$\\frac{3}{5} \\div 2 = \\frac{3}{5} \\times \\frac{1}{2} = \\frac{3}{10}$.'),
  );
}

/* 8) mat03-numeros-mistos */
{
  const s = 'mat03-numeros-mistos';
  gen.push(
    mc4('mat03-numeros-mistos-g01', 'easy', s, 'Escreva $1\\frac{1}{2}$ como fração imprópria.', '$\\frac{3}{2}$', '$\\frac{2}{3}$', '$\\frac{3}{3}$', '$\\frac{4}{2}$', '$1 \\times 2 + 1 = 3$; $1\\frac{1}{2} = \\frac{3}{2}$.'),
    mc4('mat03-numeros-mistos-g02', 'easy', s, 'Escreva $2\\frac{3}{4}$ como fração imprópria.', '$\\frac{11}{4}$', '$\\frac{9}{4}$', '$\\frac{11}{3}$', '$\\frac{6}{4}$', '$2 \\times 4 + 3 = 11$; $2\\frac{3}{4} = \\frac{11}{4}$.'),
    mc4('mat03-numeros-mistos-g03', 'medium', s, 'Escreva $\\frac{7}{3}$ como número misto.', '$2\\frac{1}{3}$', '$2\\frac{2}{3}$', '$3\\frac{1}{3}$', '$1\\frac{4}{3}$', '$7 = 2 \\times 3 + 1$; logo $\\frac{7}{3} = 2\\frac{1}{3}$.'),
    mc4('mat03-numeros-mistos-g04', 'medium', s, 'Escreva $3\\frac{2}{5}$ como fração imprópria.', '$\\frac{17}{5}$', '$\\frac{11}{5}$', '$\\frac{13}{5}$', '$\\frac{15}{5}$', '$3 \\times 5 + 2 = 17$; $3\\frac{2}{5} = \\frac{17}{5}$.'),
    mc4('mat03-numeros-mistos-g05', 'medium', s, 'Escreva $\\frac{9}{4}$ como número misto.', '$2\\frac{1}{4}$', '$2\\frac{3}{4}$', '$1\\frac{5}{4}$', '$3\\frac{1}{4}$', '$9 = 2 \\times 4 + 1$; logo $\\frac{9}{4} = 2\\frac{1}{4}$.'),
    numeric('mat03-numeros-mistos-g06', 'easy', s, 'Em $4\\frac{2}{3}$, quantas unidades inteiras há?', 4,
      'A parte inteira de um número misto é o quociente da divisão do numerador pelo denominador.'),
    mc4('mat03-numeros-mistos-g07', 'medium', s, 'Quanto é $1\\frac{3}{4} + 2\\frac{1}{4}$?', '$4$', '$3\\frac{1}{2}$', '$4\\frac{1}{2}$', '$3$', '$\\frac{7}{4} + \\frac{9}{4} = \\frac{16}{4} = 4$.'),
    mc4('mat03-numeros-mistos-g08', 'hard', s, 'Quanto é $2\\frac{1}{2} - \\frac{1}{2}$?', '$2$', '$2\\frac{1}{2}$', '$1\\frac{1}{2}$', '$3$', '$\\frac{5}{2} - \\frac{1}{2} = \\frac{4}{2} = 2$.'),
    mc4('mat03-numeros-mistos-g09', 'medium', s, 'Quanto é $3 + \\frac{1}{2}$ na forma de fração?', '$\\frac{7}{2}$', '$\\frac{4}{2}$', '$\\frac{3}{2}$', '$\\frac{6}{2}$', '$3 = \\frac{6}{2}$; $\\frac{6}{2} + \\frac{1}{2} = \\frac{7}{2}$.'),
    trueFalse('mat03-numeros-mistos-g10', 'easy', s, '$3\\frac{1}{2}$ é o mesmo que $\\frac{7}{2}$.', true,
      '$3 \\times 2 + 1 = 7$; $\\frac{7}{2} = 3\\frac{1}{2}$.'),
  );
}

/* 9) mat03-fracoes-complexas */
{
  const s = 'mat03-fracoes-complexas';
  gen.push(
    mc4('mat03-fracoes-complexas-g01', 'easy', s, 'Quanto é $\\frac{1}{2}$ de $\\frac{1}{3}$?', '$\\frac{1}{6}$', '$\\frac{1}{5}$', '$\\frac{2}{6}$', '$\\frac{1}{2}$', '$\\frac{1}{2} \\times \\frac{1}{3} = \\frac{1}{6}$.'),
    mc4('mat03-fracoes-complexas-g02', 'easy', s, 'Quanto é $\\frac{1}{2}$ de $\\frac{3}{4}$?', '$\\frac{3}{8}$', '$\\frac{3}{6}$', '$\\frac{3}{4}$', '$\\frac{2}{8}$', '$\\frac{1}{2} \\times \\frac{3}{4} = \\frac{3}{8}$.'),
    mc4('mat03-fracoes-complexas-g03', 'medium', s, 'Quanto é $\\frac{3}{4}$ de $8$?', '$6$', '$5$', '$7$', '$12$', '$\\frac{3}{4} \\times 8 = \\frac{24}{4} = 6$.'),
    numeric('mat03-fracoes-complexas-g04', 'easy', s, 'Quanto é $\\frac{1}{4}$ de 20?', 5,
      '$\\frac{1}{4} \\times 20 = 5$.'),
    mc4('mat03-fracoes-complexas-g05', 'easy', s, 'Quanto é $\\frac{2}{3}$ de $9$?', '$6$', '$3$', '$12$', '$8$', '$\\frac{2}{3} \\times 9 = 6$.'),
    mc4('mat03-fracoes-complexas-g06', 'medium', s, 'Quanto é $\\frac{3}{4}$ de $12$?', '$9$', '$8$', '$10$', '$6$', '$\\frac{3}{4} \\times 12 = 9$.'),
    mc4('mat03-fracoes-complexas-g07', 'medium', s, 'Quanto é $\\frac{5}{6}$ de $18$?', '$15$', '$12$', '$16$', '$10$', '$\\frac{5}{6} \\times 18 = 15$.'),
    numeric('mat03-fracoes-complexas-g08', 'easy', s, 'Quanto é $\\frac{1}{5}$ de 45?', 9,
      '$\\frac{1}{5} \\times 45 = 9$.'),
    trueFalse('mat03-fracoes-complexas-g09', 'easy', s, 'Metade da metade é um quarto.', true,
      '$\\frac{1}{2}$ de $\\frac{1}{2}$ é $\\frac{1}{4}$.'),
    mc4('mat03-fracoes-complexas-g10', 'hard', s, 'Quanto é $\\frac{1}{3}$ de $\\frac{1}{6}$?', '$\\frac{1}{18}$', '$\\frac{1}{9}$', '$\\frac{2}{18}$', '$\\frac{1}{3}$', '$\\frac{1}{3} \\times \\frac{1}{6} = \\frac{1}{18}$.'),
  );
}

/* 10) mat03-expressoes-fracionarias */
{
  const s = 'mat03-expressoes-fracionarias';
  gen.push(
    mc4('mat03-expressoes-fracionarias-g01', 'medium', s, 'Quanto é $\\frac{1}{2} + \\frac{1}{3} \\times 3$?', '$\\frac{3}{2}$', '$\\frac{5}{2}$', '$\\frac{2}{3}$', '$\\frac{5}{6}$', 'Primeiro a multiplicação: $\\frac{1}{3} \\times 3 = 1$; depois $\\frac{1}{2} + 1 = \\frac{3}{2}$.'),
    mc4('mat03-expressoes-fracionarias-g02', 'easy', s, 'Quanto é $(\\frac{1}{2} + \\frac{1}{2}) \\times 3$?', '$3$', '$1$', '$\\frac{3}{2}$', '$6$', 'Primeiro o parêntese: $1$; depois $1 \\times 3 = 3$.'),
    mc4('mat03-expressoes-fracionarias-g03', 'easy', s, 'Quanto é $2 - \\frac{1}{2}$?', '$\\frac{3}{2}$', '$\\frac{1}{2}$', '$1$', '$\\frac{5}{2}$', '$2 = \\frac{4}{2}$; $\\frac{4}{2} - \\frac{1}{2} = \\frac{3}{2}$.'),
    mc4('mat03-expressoes-fracionarias-g04', 'easy', s, 'Quanto é $\\frac{1}{4} + \\frac{1}{4} + \\frac{1}{4}$?', '$\\frac{3}{4}$', '$\\frac{3}{12}$', '$\\frac{1}{4}$', '$1$', '$\\frac{1+1+1}{4} = \\frac{3}{4}$.'),
    mc4('mat03-expressoes-fracionarias-g05', 'hard', s, 'Quanto é $\\frac{3}{4} \\times \\frac{2}{3} + \\frac{1}{2}$?', '$1$', '$\\frac{1}{2}$', '$\\frac{3}{4}$', '$2$', 'Primeiro o produto: $\\frac{3}{4} \\times \\frac{2}{3} = \\frac{6}{12} = \\frac{1}{2}$; depois $\\frac{1}{2} + \\frac{1}{2} = 1$.'),
    mc4('mat03-expressoes-fracionarias-g06', 'medium', s, 'Quanto é $\\frac{1}{2} \\div (\\frac{1}{4} + \\frac{1}{4})$?', '$1$', '$\\frac{1}{2}$', '$2$', '$\\frac{1}{4}$', '$\\frac{1}{2} \\div \\frac{1}{2} = 1$.'),
    mc4('mat03-expressoes-fracionarias-g07', 'medium', s, 'Quanto é $1 - \\frac{1}{3} - \\frac{1}{3}$?', '$\\frac{1}{3}$', '$\\frac{2}{3}$', '$\\frac{1}{9}$', '$0$', '$1 - \\frac{2}{3} = \\frac{1}{3}$.'),
    mc4('mat03-expressoes-fracionarias-g08', 'easy', s, 'Quanto é $2 \\times (\\frac{1}{4} + \\frac{1}{4})$?', '$1$', '$\\frac{1}{2}$', '$2$', '$\\frac{1}{4}$', '$\\frac{1}{4} + \\frac{1}{4} = \\frac{1}{2}$; $2 \\times \\frac{1}{2} = 1$.'),
    mc4('mat03-expressoes-fracionarias-g09', 'medium', s, 'Quanto é $\\frac{1}{10} + \\frac{1}{10} + \\frac{1}{10}$?', '$\\frac{3}{10}$', '$\\frac{3}{30}$', '$\\frac{1}{10}$', '$\\frac{1}{30}$', '$\\frac{3}{10}$.'),
    mc4('mat03-expressoes-fracionarias-g10', 'medium', s, 'Quanto é $3 - \\frac{1}{2}$?', '$\\frac{5}{2}$', '$\\frac{3}{2}$', '$2$', '$\\frac{7}{2}$', '$3 = \\frac{6}{2}$; $\\frac{6}{2} - \\frac{1}{2} = \\frac{5}{2}$.'),
  );
}

/* 11) mat03-fracoes-algebricas */
{
  const s = 'mat03-fracoes-algebricas';
  gen.push(
    mc4('mat03-fracoes-algebricas-g01', 'medium', s, 'Para $x = 2$, quanto vale $\\frac{x+1}{2}$?', '$\\frac{3}{2}$', '$\\frac{1}{2}$', '$1$', '$2$', '$\\frac{2+1}{2} = \\frac{3}{2}$.'),
    numeric('mat03-fracoes-algebricas-g02', 'medium', s, 'Para $x = 4$, quanto vale $\\frac{x+2}{2}$?', 3,
      '$\\frac{4+2}{2} = \\frac{6}{2} = 3$.'),
    mc4('mat03-fracoes-algebricas-g03', 'hard', s, 'Para $x = 1$, quanto vale $\\frac{2x}{x+1}$?', '$1$', '$\\frac{1}{2}$', '$2$', '$\\frac{2}{3}$', '$\\frac{2 \\times 1}{1+1} = \\frac{2}{2} = 1$.'),
    numeric('mat03-fracoes-algebricas-g04', 'easy', s, 'Para $x = 6$, quanto vale $\\frac{x}{3}$?', 2,
      '$\\frac{6}{3} = 2$.'),
    mc4('mat03-fracoes-algebricas-g05', 'hard', s, 'Qual valor de $x$ torna $\\frac{x+1}{x-1} = 2$?', '$3$', '$2$', '$1$', '$4$', '$x + 1 = 2(x - 1) \\Rightarrow x + 1 = 2x - 2 \\Rightarrow x = 3$.'),
    mc4('mat03-fracoes-algebricas-g06', 'medium', s, 'Para $x = 2$, quanto vale $\\frac{x^2}{4}$?', '$1$', '$2$', '$4$', '$\\frac{1}{2}$', '$\\frac{2^2}{4} = \\frac{4}{4} = 1$.'),
    trueFalse('mat03-fracoes-algebricas-g07', 'medium', s, 'Para qualquer $x \\ne 0$, $\\frac{x}{x} = 1$.', true,
      'Todo número não nulo dividido por ele mesmo é 1.'),
    mc4('mat03-fracoes-algebricas-g08', 'medium', s, 'Para $x = 3$, quanto vale $\\frac{2x}{x+1}$?', '$\\frac{3}{2}$', '$\\frac{3}{4}$', '$\\frac{2}{3}$', '$2$', '$\\frac{6}{4} = \\frac{3}{2}$.'),
    numeric('mat03-fracoes-algebricas-g09', 'easy', s, 'Para $x = 10$, quanto vale $\\frac{x+5}{5}$?', 3,
      '$\\frac{15}{5} = 3$.'),
    mc4('mat03-fracoes-algebricas-g10', 'easy', s, 'Para $x = 0$, quanto vale $\\frac{x+2}{2}$?', '$1$', '$0$', '$2$', '$\\frac{1}{2}$', '$\\frac{0+2}{2} = 1$.'),
  );
}

export default gen;
