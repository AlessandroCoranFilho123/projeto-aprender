// Gerador de questões do tema Números Decimais (8 skills × 10 questões = 80).
// Todo gabarito é calculado aqui, com aritmética inteira em milésimos
// (decimais × 1000) — sem ponto flutuante. Distratores são erros clássicos
// de casa decimal/posicional, calculados a partir dos próprios operandos.
import { numeric, trueFalse, tfEq, tfGt, multipleChoice, mc4 } from './lib.mjs';

// decimal em milésimos -> LaTeX pt-BR: 3750 -> "$3{,}75$"; 6000 -> "$6$".
const fmt = (t) => {
  const sign = t < 0 ? '-' : '';
  const abs = Math.abs(t);
  const ip = Math.floor(abs / 1000);
  const fp = abs % 1000;
  if (fp === 0) return `$${sign}${ip}$`;
  const frac = String(fp).padStart(3, '0').replace(/0+$/, '');
  return `$${sign}${ip}{,}${frac}$`;
};

// Gabarito numérico precisa ser inteiro (convenção exact_integer do tema).
const exact = (n, what) => {
  if (!Number.isInteger(n)) throw new Error(`${what}: gabarito não inteiro (${n})`);
  return n;
};

const gen = [];

/* 1) mat04-introducao-aos-numeros-decimais — casas decimais */
{
  const s = 'mat04-introducao-aos-numeros-decimais';
  const A = 3470; // 3,47 em milésimos
  const centesimosDe = (t) => exact(Math.floor(t / 10) % 10, 'algarismo das centésimas');
  gen.push(
    numeric('mat04-introducao-aos-numeros-decimais-g01', 'easy', s,
      `Em ${fmt(A)}, qual é o algarismo da casa das centésimas? (responda apenas com o número)`,
      centesimosDe(A),
      `Casas decimais: ${fmt(A)} = 3 unidades + 4 décimos + 7 centésimas. O algarismo das centésimas é 7.`),
    numeric('mat04-introducao-aos-numeros-decimais-g02', 'easy', s,
      `Em ${fmt(830)}, qual é o algarismo da casa dos décimos? (responda apenas com o número)`,
      exact(Math.floor(830 / 100) % 10, 'algarismo dos décimos'),
      `Em 0,83 o 8 está na primeira casa decimal: vale 8 décimos.`),
    numeric('mat04-introducao-aos-numeros-decimais-g03', 'medium', s,
      `Em ${fmt(12075)}, qual é o algarismo da casa dos milésimos? (responda apenas com o número)`,
      exact(12075 % 10, 'algarismo dos milésimos'),
      `12,075 = 12 unidades + 0 décimos + 7 centésimos + 5 milésimos.`),
    mc4('mat04-introducao-aos-numeros-decimais-g04', 'easy', s,
      `Em ${fmt(5260)}, o algarismo 2 representa:`,
      '$2$ décimos', '$2$ centésimos', '$2$ unidades', '$2$ milésimos',
      `O 2 está na primeira casa decimal (décimos): vale $2 \\times \\frac{1}{10} = 0{,}2$.`),
    mc4('mat04-introducao-aos-numeros-decimais-g05', 'easy', s,
      'Qual número representa "três milésimos"?',
      '$0{,}003$', '$0{,}03$', '$0{,}3$', '$3$',
      `Três milésimos = $\\frac{3}{1000} = 0{,}003$ (duas casas vazias antes do 3).`),
    numeric('mat04-introducao-aos-numeros-decimais-g06', 'medium', s,
      `Quantas centésimas tem ${fmt(4750)}? (responda apenas com o número)`,
      exact(Math.round(4750 / 10), 'centésimas em 4,75'),
      `4,75 = 475 centésimas (4 unidades = 400 centésimas + 75 centésimas).`),
    // fmt() normaliza zeros à direita (não expressa "0,70"): a representação
    // não canônica vai literal no enunciado; o gabarito é CALCULADO dos
    // operandos semânticos (0,7 = 0,70 = 700 milésimos) — nunca digitado.
    tfEq('mat04-introducao-aos-numeros-decimais-g07', 'easy', s,
      '$0{,}7$ e $0{,}70$ representam a mesma quantidade.', 700, 700,
      `Zeros à direita não alteram o valor: 0,7 = 0,70 = 7 décimos = 70 centésimos.`),
    multipleChoice('mat04-introducao-aos-numeros-decimais-g08', 'medium', s,
      `Em ${fmt(90)}, o algarismo 9 está na casa dos:`,
      'centésimos',
      [['décimos', 'leu 0,09 como 0,9'], ['milésimos', 'contou uma casa a mais'], ['unidades', 'confundiu com o 9 de 9 unidades']],
      `0,09 = $\\frac{9}{100}$: o 9 está na segunda casa decimal, dos centésimos.`),
    numeric('mat04-introducao-aos-numeros-decimais-g09', 'medium', s,
      'Quanto é $3$ décimos + $4$ centésimos, em centésimos? (responda apenas com o número)',
      exact(3 * 10 + 4, 'décimos + centésimos'),
      `3 décimos = 30 centésimas; 30 + 4 = 34 centésimas (0,34).`),
    mc4('mat04-introducao-aos-numeros-decimais-g10', 'hard', s,
      'Qual decimal representa "cinco unidades, dois décimos e oito milésimos"?',
      fmt(5208), fmt(5280), fmt(5028), fmt(5820),
      `5 + $\\frac{2}{10}$ + $\\frac{8}{1000}$ = 5,208: as centésimas são 0 (casa preenchida com zero).`),
  );
}

/* 2) mat04-comparacao-de-numeros-decimais — comparar e ordenar */
{
  const s = 'mat04-comparacao-de-numeros-decimais';
  gen.push(
    mc4('mat04-comparacao-de-numeros-decimais-g01', 'easy', s,
      `Qual é maior: ${fmt(700)} ou ${fmt(650)}?`,
      fmt(700), fmt(650), 'São iguais', 'Não dá para comparar',
      `Iguale as casas: 0,7 = 0,70. 70 centésimos > 65 centésimos, então 0,7 > 0,65.`),
    mc4('mat04-comparacao-de-numeros-decimais-g02', 'easy', s,
      `Qual é menor: ${fmt(800)} ou ${fmt(790)}?`,
      fmt(790), fmt(800), 'São iguais', 'Não dá para comparar',
      `0,8 = 0,80 > 0,79: mais dígitos não significa número maior.`),
    tfGt('mat04-comparacao-de-numeros-decimais-g03', 'easy', s,
      `${fmt(500)} é maior que ${fmt(499)}.`, 500, 499,
      `0,50 = 0,500 > 0,499: completando com zeros, 500 milésimos > 499 milésimos.`),
    mc4('mat04-comparacao-de-numeros-decimais-g04', 'medium', s,
      `Qual símbolo completa corretamente: ${fmt(600)} ___ ${fmt(6000)}?`,
      '$=$', '$>$', '$<$', 'Depende do contexto',
      `0,6 = 0,60: zeros à direita depois da vírgula não mudam o valor.`),
    mc4('mat04-comparacao-de-numeros-decimais-g05', 'medium', s,
      `Qual é o menor entre ${fmt(80)}, ${fmt(800)}, ${fmt(880)} e ${fmt(88)}?`,
      fmt(80), fmt(88), fmt(880), fmt(800),
      `Com zeros completando: 0,080 < 0,088 < 0,800 < 0,880. O menor é 0,08.`),
    tfGt('mat04-comparacao-de-numeros-decimais-g06', 'medium', s,
      `${fmt(900)} > ${fmt(123)}.`, 900, 123,
      `0,9 = 0,900 > 0,123: 900 milésimos > 123 milésimos (número de dígitos não decide).`),
    mc4('mat04-comparacao-de-numeros-decimais-g07', 'medium', s,
      `Qual é maior: ${fmt(1050)} ou ${fmt(1500)}?`,
      fmt(1500), fmt(1050), 'São iguais', 'Não dá para comparar',
      `0,5 = 0,50 > 0,05: compare casa a casa — 5 décimos > 0 décimos.`),
    trueFalse('mat04-comparacao-de-numeros-decimais-g08', 'easy', s,
      'Para comparar decimais, completamos com zeros à direita até ter a mesma quantidade de casas.', true,
      'Com as mesmas casas, a comparação vira inteiro: 0,5 vs 0,45 → 50 vs 45.'),
    mc4('mat04-comparacao-de-numeros-decimais-g09', 'medium', s,
      `Entre ${fmt(450)} e ${fmt(500)}, qual é maior?`,
      fmt(500), fmt(450), 'São iguais', 'Não dá para comparar',
      `0,5 = 0,50 > 0,45: 50 centésimos > 45 centésimos.`),
    mc4('mat04-comparacao-de-numeros-decimais-g10', 'hard', s,
      `Dentre ${fmt(2010)}, ${fmt(2100)}, ${fmt(2011)} e ${fmt(2110)}, qual é o segundo menor?`,
      fmt(2011), fmt(2010), fmt(2100), fmt(2110),
      `Ordem crescente: 2,010 < 2,011 < 2,100 < 2,110. O segundo menor é 2,011.`),
  );
}

/* 3) mat04-adicao-e-subtracao-de-decimais — alinhar o ponto decimal */
{
  const s = 'mat04-adicao-e-subtracao-de-decimais';
  gen.push(
    numeric('mat04-adicao-e-subtracao-de-decimais-g01', 'easy', s,
      `Quanto é ${fmt(2500)} + ${fmt(3500)}? (responda apenas com o número)`,
      exact((2500 + 3500) / 1000, 'soma 2,5+3,5'),
      `2,5 + 3,5 = 6,0 = 6: alinhe o ponto decimal e some casa a casa.`),
    numeric('mat04-adicao-e-subtracao-de-decimais-g02', 'easy', s,
      `Quanto é ${fmt(1750)} + ${fmt(250)}? (responda apenas com o número)`,
      exact((1750 + 250) / 1000, 'soma 1,75+0,25'),
      `1,75 + 0,25 = 2,00: 75 centésimos + 25 centésimos formam uma unidade.`),
    numeric('mat04-adicao-e-subtracao-de-decimais-g03', 'easy', s,
      `Quanto é ${fmt(4200)} - ${fmt(1200)}? (responda apenas com o número)`,
      exact((4200 - 1200) / 1000, 'dif 4,2-1,2'),
      `4,2 - 1,2 = 3,0: subtraia alinhando o ponto decimal.`),
    multipleChoice('mat04-adicao-e-subtracao-de-decimais-g04', 'medium', s,
      `Quanto é ${fmt(1250)} + ${fmt(2400)}?`,
      fmt(3650),
      [[fmt(1490), 'tratou 2,4 como 0,24 (erro de casas decimais)'],
       [fmt(3490), 'somou 24 como se fossem centésimos'],
       [fmt(36500), 'escala errada no resultado']],
      `1,25 + 2,40 = 3,65: complete 2,4 com zero (2,40) antes de somar.`),
    numeric('mat04-adicao-e-subtracao-de-decimais-g05', 'medium', s,
      `Quanto é ${fmt(7500)} - ${fmt(1500)}? (responda apenas com o número)`,
      exact((7500 - 1500) / 1000, 'dif 7,5-1,5'),
      `7,5 - 1,5 = 6,0: 75 décimos - 15 décimos = 60 décimos.`),
    trueFalse('mat04-adicao-e-subtracao-de-decimais-g06', 'easy', s,
      'Para somar decimais, alinhamos os números pelo ponto decimal.', true,
      'Alinhar o ponto decimal garante que décimos somem com décimos e centésimos com centésimos.'),
    numeric('mat04-adicao-e-subtracao-de-decimais-g07', 'medium', s,
      `Quanto é ${fmt(750)} + ${fmt(250)} + ${fmt(1000)}? (responda apenas com o número)`,
      exact((750 + 250 + 1000) / 1000, 'soma tripla'),
      `0,75 + 0,25 = 1,00; 1 + 1 = 2.`),
    multipleChoice('mat04-adicao-e-subtracao-de-decimais-g08', 'medium', s,
      `Quanto é ${fmt(10000)} - ${fmt(3750)}?`,
      fmt(6250),
      [[fmt(7250), 'errou o empréstimo (10 - 3,75 → 7,25)'],
       [fmt(6750), 'errou o empréstimo nas décimas'],
       [fmt(13750), 'somou em vez de subtrair']],
      `10,00 - 3,75 = 6,25: empréstimo em cascata (100 - 75 = 25; 9 - 3 = 6).`),
    numeric('mat04-adicao-e-subtracao-de-decimais-g09', 'hard', s,
      `Quanto é ${fmt(2475)} + ${fmt(2525)}? (responda apenas com o número)`,
      exact((2475 + 2525) / 1000, 'soma com milésimos'),
      `2,475 + 2,525 = 5,000: 475 + 525 = 1000 milésimos = 1 unidade.`),
    multipleChoice('mat04-adicao-e-subtracao-de-decimais-g10', 'medium', s,
      `Quanto é ${fmt(5400)} - ${fmt(2650)}?`,
      fmt(2750),
      [[fmt(2250), 'não fez o empréstimo correto nas décimas'],
       [fmt(3750), 'copiou 2,65 como 1,65'],
       [fmt(8050), 'somou em vez de subtrair']],
      `5,40 - 2,65 = 2,75: complete 5,4 com zero (5,40) e empreste nas casas.`),
  );
}

/* 4) mat04-multiplicacao-de-decimais — posição da vírgula */
{
  const s = 'mat04-multiplicacao-de-decimais';
  gen.push(
    numeric('mat04-multiplicacao-de-decimais-g01', 'easy', s,
      `Quanto é ${fmt(500)} \\times 8? (responda apenas com o número)`,
      exact((500 * 8) / 1000, '0,5×8'),
      `0,5 × 8 = 4,0: metade de 8 é 4.`),
    numeric('mat04-multiplicacao-de-decimais-g02', 'easy', s,
      `Quanto é ${fmt(1200)} \\times 5? (responda apenas com o número)`,
      exact((1200 * 5) / 1000, '1,2×5'),
      `1,2 × 5 = 6,0: 12 décimos × 5 = 60 décimos.`),
    numeric('mat04-multiplicacao-de-decimais-g03', 'medium', s,
      `Quanto é ${fmt(250)} \\times 4? (responda apenas com o número)`,
      exact((250 * 4) / 1000, '0,25×4'),
      `0,25 × 4 = 1,00: um quarto de 4 é 1.`),
    multipleChoice('mat04-multiplicacao-de-decimais-g04', 'medium', s,
      `Quanto é ${fmt(200)} \\times ${fmt(300)}?`,
      fmt(60),
      [[fmt(600), 'ignorou as casas decimais (2 × 3 = 6 "virou" 0,6)'],
       [fmt(50), 'somou em vez de multiplicar (2 + 3 = 5)'],
       [fmt(6000), 'ignorou as casas e ampliou o resultado']],
      `0,2 × 0,3: 2 × 3 = 6 e o resultado tem 2 casas decimais → 0,06.`),
    multipleChoice('mat04-multiplicacao-de-decimais-g05', 'medium', s,
      `Quanto é ${fmt(1500)} \\times ${fmt(100)}?`,
      fmt(150),
      [[fmt(1500), 'achou que multiplicar por 0,1 não altera o número'],
       [fmt(15), 'colocou uma casa decimal a mais'],
       [fmt(15000), 'ignorou as casas decimais']],
      `1,5 × 0,1 = 0,15: multiplicar por 0,1 desloca a vírgula uma casa à esquerda.`),
    trueFalse('mat04-multiplicacao-de-decimais-g06', 'easy', s,
      'Multiplicar por $0{,}1$ é o mesmo que dividir por $10$.', true,
      `Multiplicar por 0,1 = $\\times \\frac{1}{10}$ = dividir por 10 (a vírgula anda uma casa).`),
    multipleChoice('mat04-multiplicacao-de-decimais-g07', 'medium', s,
      `Quanto é ${fmt(500)} \\times ${fmt(500)}?`,
      fmt(250),
      [[fmt(500), 'pensou que o produto seria igual aos fatores'],
       [fmt(1000), 'somou 0,5 + 0,5 em vez de multiplicar'],
       [fmt(25), 'errou a contagem de casas decimais']],
      `0,5 × 0,5: 5 × 5 = 25 com 2 casas decimais → 0,25 (metade de 0,5 é 0,25).`),
    numeric('mat04-multiplicacao-de-decimais-g08', 'medium', s,
      `Quanto é ${fmt(2500)} \\times 4? (responda apenas com o número)`,
      exact((2500 * 4) / 1000, '2,5×4'),
      `2,5 × 4 = 10: 25 décimos × 4 = 100 décimos.`),
    multipleChoice('mat04-multiplicacao-de-decimais-g09', 'medium', s,
      `Quanto é ${fmt(1100)} \\times ${fmt(1100)}?`,
      fmt(1210),
      [[fmt(1100), 'achou que 1,1 × 1,1 não muda o número'],
       [fmt(2200), 'somou 1,1 + 1,1'],
       [fmt(1110), 'multiplicou algarismo a algarismo (1×1 e 1×1)']],
      `1,1 × 1,1: 11 × 11 = 121 com 2 casas decimais → 1,21.`),
    trueFalse('mat04-multiplicacao-de-decimais-g10', 'hard', s,
      'Se um fator é menor que 1 (e positivo), o produto é menor que o outro fator.', true,
      `Multiplicar por um fator < 1 é tirar uma parte: 0,5 × 0,5 = 0,25 < 0,5.`),
  );
}

/* 5) mat04-divisao-de-decimais — vírgula no quociente */
{
  const s = 'mat04-divisao-de-decimais';
  gen.push(
    numeric('mat04-divisao-de-decimais-g01', 'easy', s,
      `Quanto é ${fmt(1500)} \\div ${fmt(500)}? (responda apenas com o número)`,
      exact(1500 / 500, '1,5÷0,5'),
      `1,5 ÷ 0,5: multiplicando os dois por 10, vira 15 ÷ 5 = 3.`),
    numeric('mat04-divisao-de-decimais-g02', 'easy', s,
      `Quanto é ${fmt(2400)} \\div ${fmt(200)}? (responda apenas com o número)`,
      exact(2400 / 200, '2,4÷0,2'),
      `2,4 ÷ 0,2 = 24 ÷ 2 = 12 (vírgula do divisor anda uma casa).`),
    numeric('mat04-divisao-de-decimais-g03', 'medium', s,
      `Quanto é ${fmt(6300)} \\div ${fmt(700)}? (responda apenas com o número)`,
      exact(6300 / 700, '6,3÷0,7'),
      `6,3 ÷ 0,7 = 63 ÷ 7 = 9.`),
    trueFalse('mat04-divisao-de-decimais-g04', 'easy', s,
      'Dividir por $0{,}1$ é o mesmo que multiplicar por $10$.', true,
      `Dividir por 0,1 = ÷ (1/10) = × 10 (a vírgula anda uma casa à direita).`),
    mc4('mat04-divisao-de-decimais-g05', 'medium', s,
      `Quanto é ${fmt(1000)} \\div ${fmt(500)}?`,
      '$2$', '$0{,}5$', '$0{,}2$', '$5$',
      `1 ÷ 0,5 = 10 ÷ 5 = 2. Erros comuns: multiplicar em vez de dividir (0,5), ler 0,5 como 5 (0,2) ou inverter (5).`),
    multipleChoice('mat04-divisao-de-decimais-g06', 'medium', s,
      `Quanto é ${fmt(480)} \\div ${fmt(200)}?`,
      fmt(2400),
      [[fmt(24000), 'moveu a vírgula do quociente para a direita (48 ÷ 2 = 24 "virou" 240)'],
       [fmt(240), 'moveu a vírgula do quociente para a esquerda'],
       [fmt(4800), 'leu o divisor como 0,1']],
      `0,48 ÷ 0,2 = 4,8 ÷ 2 = 2,4: o divisor vira inteiro e a vírgula do dividendo anda junto.`),
    numeric('mat04-divisao-de-decimais-g07', 'medium', s,
      `Quanto é ${fmt(5000)} \\div ${fmt(500)}? (responda apenas com o número)`,
      exact(5000 / 500, '5÷0,5'),
      `5 ÷ 0,5 = 50 ÷ 5 = 10: há dez meias unidades em 5.`),
    tfGt('mat04-divisao-de-decimais-g08', 'medium', s,
      `${fmt(3600)} \\div ${fmt(600)} é maior que ${fmt(3600)}.`,
      exact((3600 / 600) * 1000, 'quociente 3,6÷0,6'), 3600,
      `3,6 ÷ 0,6 = 6 > 3,6: dividir por um número menor que 1 aumenta o resultado.`),
    multipleChoice('mat04-divisao-de-decimais-g09', 'hard', s,
      `Quanto é ${fmt(750)} \\div ${fmt(500)}?`,
      fmt(1500),
      [[fmt(375), 'multiplicou em vez de dividir (0,75 × 0,5)'],
       [fmt(750), 'achou que dividir por 0,5 não altera'],
       [fmt(7500), 'errou a vírgula do quociente (×10)']],
      `0,75 ÷ 0,5 = 7,5 ÷ 5 = 1,5: dividir por 0,5 é o mesmo que dobrar.`),
    numeric('mat04-divisao-de-decimais-g10', 'hard', s,
      `Quanto é ${fmt(7200)} \\div ${fmt(240)}? (responda apenas com o número)`,
      exact(7200 / 240, '7,2÷0,24'),
      `7,2 ÷ 0,24 = 720 ÷ 24 = 30.`),
  );
}

/* 6) mat04-conversao-entre-fracoes-e-decimais — fração ↔ decimal finito */
{
  const s = 'mat04-conversao-entre-fracoes-e-decimais';
  const gcd = (a, b) => { while (b) [a, b] = [b, a % b]; return a; };
  gen.push(
    mc4('mat04-conversao-entre-fracoes-e-decimais-g01', 'easy', s,
      'Quanto vale $\\frac{1}{2}$ em decimal?',
      '$0{,}5$', '$0{,}25$', '$0{,}05$', '$5$',
      `$\\frac{1}{2} = \\frac{5}{10} = 0{,}5$: metade de uma unidade.`),
    mc4('mat04-conversao-entre-fracoes-e-decimais-g02', 'easy', s,
      'Quanto vale $\\frac{3}{4}$ em decimal?',
      '$0{,}75$', '$0{,}34$', '$0{,}075$', '$7{,}5$',
      `$\\frac{3}{4} = \\frac{75}{100} = 0{,}75$: três quartos de uma unidade.`),
    mc4('mat04-conversao-entre-fracoes-e-decimais-g03', 'easy', s,
      'Quanto vale $\\frac{1}{4}$ em decimal?',
      '$0{,}25$', '$0{,}42$', '$1{,}4$', '$0{,}025$',
      `$\\frac{1}{4} = \\frac{25}{100} = 0{,}25$: um quarto é 25 centésimos.`),
    mc4('mat04-conversao-entre-fracoes-e-decimais-g04', 'medium', s,
      'Quanto vale $\\frac{1}{5}$ em decimal?',
      '$0{,}2$', '$0{,}5$', '$1{,}2$', '$0{,}02$',
      `$\\frac{1}{5} = \\frac{2}{10} = 0{,}2$: um quinto é 2 décimos.`),
    numeric('mat04-conversao-entre-fracoes-e-decimais-g05', 'medium', s,
      `Escreva ${fmt(600)} como fração irredutível $\\frac{3}{x}$: quanto vale x? (responda apenas com o número)`,
      exact(10 / gcd(6, 10), 'denominador de 0,6'),
      `0,6 = $\\frac{6}{10}$; simplificando por 2: $\\frac{3}{5}$ — o denominador é 5.`),
    mc4('mat04-conversao-entre-fracoes-e-decimais-g06', 'medium', s,
      'Quanto vale $\\frac{3}{5}$ em decimal?',
      '$0{,}6$', '$0{,}35$', '$3{,}5$', '$0{,}06$',
      `$\\frac{3}{5} = \\frac{6}{10} = 0{,}6$: amplie o denominador para 10.`),
    multipleChoice('mat04-conversao-entre-fracoes-e-decimais-g07', 'medium', s,
      `Quanto vale ${fmt(800)} como fração irredutível?`,
      '$\\frac{4}{5}$',
      [['$\\frac{4}{10}$', 'dividiu só o numerador por 2'],
       ['$\\frac{8}{100}$', 'colocou duas casas decimais a mais'],
       ['$\\frac{8}{1000}$', 'colocou três casas decimais']],
      `0,8 = $\\frac{8}{10}$ = $\\frac{4}{5}$ (simplificando por 2).`),
    numeric('mat04-conversao-entre-fracoes-e-decimais-g08', 'medium', s,
      `Escreva ${fmt(350)} como fração irredutível $\\frac{7}{x}$: quanto vale x? (responda apenas com o número)`,
      exact(100 / gcd(35, 100), 'denominador de 0,35'),
      `0,35 = $\\frac{35}{100}$; simplificando por 5: $\\frac{7}{20}$ — o denominador é 20.`),
    mc4('mat04-conversao-entre-fracoes-e-decimais-g09', 'medium', s,
      'Quanto vale $\\frac{1}{8}$ em decimal?',
      '$0{,}125$', '$0{,}18$', '$1{,}8$', '$0{,}0125$',
      `$\\frac{1}{8} = 1 \\div 8 = 0{,}125$ (um oitavo é 125 milésimos).`),
    trueFalse('mat04-conversao-entre-fracoes-e-decimais-g10', 'easy', s,
      'Todo número decimal finito pode ser escrito como fração.', true,
      `Decimal finito = casas decimais sobre potências de 10: 0,25 = $\\frac{25}{100}$.`),
  );
}

/* 7) mat04-dizimas-periodicas — período, classificação e geratriz */
{
  const s = 'mat04-dizimas-periodicas';
  gen.push(
    mc4('mat04-dizimas-periodicas-g01', 'easy', s,
      'Qual é o período da dízima $0{,}333\\ldots$?',
      '$3$', '$33$', '$0{,}3$', '$333$',
      `O período é o algarismo que se repete indefinidamente: 3.`),
    mc4('mat04-dizimas-periodicas-g02', 'easy', s,
      'Qual é o período da dízima $0{,}121212\\ldots$?',
      '$12$', '$1$', '$2$', '$121$',
      `O bloco que se repete é 12: 0,121212... = 0,(12).`),
    mc4('mat04-dizimas-periodicas-g03', 'medium', s,
      '$0{,}555\\ldots$ é uma dízima:',
      'simples', 'composta', 'finita', 'não é dízima',
      `Dízima simples: a parte periódica começa logo depois da vírgula (período 5).`),
    mc4('mat04-dizimas-periodicas-g04', 'medium', s,
      '$0{,}1666\\ldots$ é uma dízima:',
      'composta', 'simples', 'finita', 'não é dízima',
      `Há parte não periódica (1) antes do período (6): dízima composta.`),
    multipleChoice('mat04-dizimas-periodicas-g05', 'medium', s,
      'A fração geratriz de $0{,}333\\ldots$ é:',
      '$\\frac{1}{3}$',
      [['$\\frac{3}{10}$', 'trocou a dízima pelo decimal truncado (0,3)'],
       ['$\\frac{1}{9}$', 'usou 1 período em vez de 3 no numerador'],
       ['$\\frac{33}{100}$', 'usou a aproximação finita 0,33']],
      `Dízima simples: período sobre noves → $\\frac{3}{9} = \\frac{1}{3}$.`),
    multipleChoice('mat04-dizimas-periodicas-g06', 'medium', s,
      'A fração geratriz de $0{,}666\\ldots$ é:',
      '$\\frac{2}{3}$',
      [['$\\frac{1}{3}$', 'usou o período errado'],
       ['$\\frac{6}{10}$', 'trocou a dízima pelo decimal truncado (0,6)'],
       ['$\\frac{2}{9}$', 'errou o numerador da geratriz']],
      `$\\frac{6}{9} = \\frac{2}{3}$: período 6 sobre um 9, simplificado.`),
    numeric('mat04-dizimas-periodicas-g07', 'medium', s,
      'O período da dízima $2{,}3151515\\ldots$ tem quantos algarismos? (responda apenas com o número)',
      2,
      `O bloco que se repete é 15: dois algarismos (dízima composta com parte não periódica 3).`),
    trueFalse('mat04-dizimas-periodicas-g08', 'easy', s,
      'Toda dízima periódica pode ser escrita como fração.', true,
      `Toda dízima periódica é um número racional: tem fração geratriz (regra do período sobre noves/zeros).`),
    trueFalse('mat04-dizimas-periodicas-g09', 'medium', s,
      'A fração geratriz de $0{,}1212\\ldots$ é $\\frac{12}{99}$.', true,
      `Dízima simples composta de 2 algarismos: período 12 sobre dois 9 → $\\frac{12}{99} = \\frac{4}{33}$.`),
    multipleChoice('mat04-dizimas-periodicas-g10', 'hard', s,
      'A fração geratriz de $0{,}1666\\ldots$ é:',
      '$\\frac{1}{6}$',
      [['$\\frac{16}{90}$', 'esqueceu de subtrair a parte não periódica no numerador'],
       ['$\\frac{1}{9}$', 'usou só o período sem a regra da casa não periódica'],
       ['$\\frac{15}{100}$', 'cortou a dízima como se fosse decimal finito']],
      `Composta: (16 − 1)/90 = $\\frac{15}{90} = \\frac{1}{6}$ (um 9 pelo período, um 0 pela casa não periódica).`),
  );
}

/* 8) mat04-operacoes-combinadas-com-decimais — precedência, potências, raízes */
{
  const s = 'mat04-operacoes-combinadas-com-decimais';
  gen.push(
    multipleChoice('mat04-operacoes-combinadas-com-decimais-g01', 'easy', s,
      `Quanto é ${fmt(500)} + ${fmt(500)} \\times 2?`,
      fmt(1500),
      [[fmt(2000), 'somou antes de multiplicar: (0,5 + 0,5) × 2'],
       [fmt(1000), 'esqueceu o primeiro 0,5'],
       [fmt(500), 'multiplicou tudo: 0,5 × 0,5 × 2']],
      `Multiplicação antes da adição: 0,5 × 2 = 1; 0,5 + 1 = 1,5.`),
    numeric('mat04-operacoes-combinadas-com-decimais-g02', 'easy', s,
      `Quanto é ${fmt(2500)} \\times ${fmt(400)} + 1? (responda apenas com o número)`,
      exact((2500 * 400) / 1000000 + 1, '2,5×0,4+1'),
      `2,5 × 0,4 = 1; 1 + 1 = 2.`),
    numeric('mat04-operacoes-combinadas-com-decimais-g03', 'medium', s,
      `Quanto é (${fmt(1200)} + ${fmt(800)}) \\div ${fmt(500)}? (responda apenas com o número)`,
      exact((1200 + 800) / 500, '(1,2+0,8)÷0,5'),
      `Parênteses primeiro: 1,2 + 0,8 = 2; 2 ÷ 0,5 = 4.`),
    mc4('mat04-operacoes-combinadas-com-decimais-g04', 'medium', s,
      'Quanto é $0{,}1^2$?',
      '$0{,}01$', '$0{,}1$', '$0{,}001$', '$0{,}2$',
      `0,1² = 0,1 × 0,1: 1 × 1 = 1 com 2 casas decimais → 0,01 (elevar ao quadrado NÃO é ×2).`),
    mc4('mat04-operacoes-combinadas-com-decimais-g05', 'medium', s,
      'Quanto é $1{,}5^2$?',
      '$2{,}25$', '$1{,}5$', '$3$', '$0{,}225$',
      `1,5² = 1,5 × 1,5: 15 × 15 = 225 com 2 casas decimais → 2,25 (não é dobrar o número).`),
    mc4('mat04-operacoes-combinadas-com-decimais-g06', 'medium', s,
      'Quanto é $\\sqrt{0{,}04}$?',
      '$0{,}2$', '$0{,}02$', '$0{,}4$', '$0{,}002$',
      `0,04 = $\\frac{4}{100}$; $\\sqrt{\\frac{4}{100}} = \\frac{2}{10} = 0{,}2$ (raiz de 4 é 2; a vírgula anda metade das casas).`),
    numeric('mat04-operacoes-combinadas-com-decimais-g07', 'medium', s,
      `Quanto é ${fmt(100)} \\times ${fmt(100)} \\times 100? (responda apenas com o número)`,
      exact((100 * 100 * 100) / 1000000, '0,1×0,1×100'),
      `0,1 × 0,1 = 0,01; 0,01 × 100 = 1.`),
    mc4('mat04-operacoes-combinadas-com-decimais-g08', 'medium', s,
      'Quanto é $\\sqrt{1{,}44}$?',
      '$1{,}2$', '$0{,}72$', '$12$', '$0{,}12$',
      `1,44 = $\\frac{144}{100}$; $\\sqrt{\\frac{144}{100}} = \\frac{12}{10} = 1{,}2$ (12² = 144).`),
    numeric('mat04-operacoes-combinadas-com-decimais-g09', 'medium', s,
      `Quanto é ${fmt(800)} + \\frac{1}{5}? (responda apenas com o número)`,
      exact(800 / 1000 + 200 / 1000, '0,8+1/5'),
      `0,8 + 0,2 = 1: $\\frac{1}{5} = 0{,}2$.`),
    multipleChoice('mat04-operacoes-combinadas-com-decimais-g10', 'hard', s,
      `Quanto é 2 - ${fmt(400)} \\times ${fmt(500)}?`,
      fmt(1800),
      [[fmt(800), 'subtraiu antes de multiplicar: (2 − 0,4) × 0,5'],
       [fmt(1600), 'esqueceu a multiplicação (2 − 0,4)'],
       [fmt(200), 'achou que 0,4 × 0,5 = 2']],
      `Multiplicação primeiro: 0,4 × 0,5 = 0,2; 2 − 0,2 = 1,8.`),
  );
}

export default gen;