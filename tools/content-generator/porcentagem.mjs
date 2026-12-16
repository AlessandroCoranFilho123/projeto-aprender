// Gerador de questões do tema Porcentagem (10 skills × 10 questões = 100).
// Todo gabarito é calculado aqui.
import { numeric, trueFalse, multipleChoice, mc4 } from './lib.mjs';

const gen = [];

/* 1) mat06-conceito-de-porcentagem */
{
  const s = 'mat06-conceito-de-porcentagem';
  gen.push(
    mc4('mat06-conceito-de-porcentagem-g01', 'easy', s, 'Quanto é $25\\%$ de 80?', '$20$', '$25$', '$40$', '$15$', '$25\\% = \\frac{1}{4}$; $\\frac{1}{4} \\times 80 = 20$.'),
    mc4('mat06-conceito-de-porcentagem-g02', 'easy', s, 'Quanto é $10\\%$ de 150?', '$15$', '$10$', '$30$', '$1{,}5$', '$10\\% = \\frac{1}{10}$; $\\frac{1}{10} \\times 150 = 15$.'),
    numeric('mat06-conceito-de-porcentagem-g03', 'easy', s, 'Quanto é $50\\%$ de 240?', 120,
      '$50\\% = \\frac{1}{2}$; metade de 240 é 120.'),
    numeric('mat06-conceito-de-porcentagem-g04', 'medium', s, 'Quanto é $75\\%$ de 200?', 150,
      '$75\\% = \\frac{3}{4}$; $\\frac{3}{4} \\times 200 = 150$.'),
    mc4('mat06-conceito-de-porcentagem-g05', 'easy', s, 'Quanto é $1\\%$ de 300?', '$3$', '$30$', '$0{,}3$', '$300$', '$1\\% = \\frac{1}{100}$; $\\frac{1}{100} \\times 300 = 3$.'),
    trueFalse('mat06-conceito-de-porcentagem-g06', 'easy', s, '$50\\%$ de 40 é 20.', true,
      '$50\\% = \\frac{1}{2}$; metade de 40 é 20.'),
    numeric('mat06-conceito-de-porcentagem-g07', 'medium', s, 'Quanto é $20\\%$ de 85?', 17,
      '$20\\% = \\frac{1}{5}$; $\\frac{1}{5} \\times 85 = 17$.'),
    mc4('mat06-conceito-de-porcentagem-g08', 'easy', s, 'Qual é o valor de $100\\%$ de 57?', '$57$', '$1$', '$100$', '$5{,}7$', '$100\\%$ é o total: 57.'),
    trueFalse('mat06-conceito-de-porcentagem-g09', 'easy', s, '$0\\%$ de qualquer número é 0.', true,
      '$0\\% = 0$; zero vezes qualquer número é 0.'),
    mc4('mat06-conceito-de-porcentagem-g10', 'medium', s, 'Quanto é $200\\%$ de 30?', '$60$', '$30$', '$20$', '$90$', '$200\\% = 2$; $2 \\times 30 = 60$.'),
  );
}

/* 2) mat06-conversao-de-porcentagens */
{
  const s = 'mat06-conversao-de-porcentagens';
  gen.push(
    mc4('mat06-conversao-de-porcentagens-g01', 'easy', s, 'Quanto vale $\\frac{1}{2}$ como porcentagem?', '$50\\%$', '$25\\%$', '$75\\%$', '$100\\%$', '$\\frac{1}{2} = \\frac{50}{100} = 50\\%$.'),
    mc4('mat06-conversao-de-porcentagens-g02', 'easy', s, 'Quanto vale $0{,}25$ como porcentagem?', '$25\\%$', '$2{,}5\\%$', '$250\\%$', '$0{,}25\\%$', '$0{,}25 = \\frac{25}{100} = 25\\%$.'),
    mc4('mat06-conversao-de-porcentagens-g03', 'medium', s, 'Quanto vale $20\\%$ como fração irredutível?', '$\\frac{1}{5}$', '$\\frac{1}{2}$', '$\\frac{1}{20}$', '$\\frac{2}{5}$', '$20\\% = \\frac{20}{100} = \\frac{1}{5}$.'),
    mc4('mat06-conversao-de-porcentagens-g04', 'medium', s, '$\\frac{3}{4}$ equivale a que porcentagem?', '$75\\%$', '$34\\%$', '$25\\%$', '$60\\%$', '$\\frac{3}{4} = \\frac{75}{100} = 75\\%$.'),
    numeric('mat06-conversao-de-porcentagens-g05', 'medium', s, 'Escreva $0{,}5$ como porcentagem (só o número, sem o símbolo).', 50,
      '$0{,}5 = \\frac{50}{100} = 50\\%$.'),
    mc4('mat06-conversao-de-porcentagens-g06', 'easy', s, 'Quanto vale $\\frac{1}{4}$ como porcentagem?', '$25\\%$', '$20\\%$', '$75\\%$', '$14\\%$', '$\\frac{1}{4} = \\frac{25}{100} = 25\\%$.'),
    mc4('mat06-conversao-de-porcentagens-g07', 'easy', s, 'Quanto vale $40\\%$ como fração irredutível?', '$\\frac{2}{5}$', '$\\frac{4}{5}$', '$\\frac{2}{10}$', '$\\frac{1}{4}$', '$40\\% = \\frac{40}{100} = \\frac{2}{5}$.'),
    numeric('mat06-conversao-de-porcentagens-g08', 'medium', s, 'Quanto vale $\\frac{7}{10}$ como porcentagem (só o número)?', 70,
      '$\\frac{7}{10} = \\frac{70}{100} = 70\\%$.'),
    trueFalse('mat06-conversao-de-porcentagens-g09', 'easy', s, '$10\\%$ equivale a $\\frac{1}{10}$.', true,
      '$10\\% = \\frac{10}{100} = \\frac{1}{10}$.'),
    mc4('mat06-conversao-de-porcentagens-g10', 'medium', s, 'Qual fração equivale a $60\\%$?', '$\\frac{3}{5}$', '$\\frac{3}{10}$', '$\\frac{6}{100}$', '$\\frac{2}{5}$', '$60\\% = \\frac{60}{100} = \\frac{3}{5}$.'),
  );
}

/* 3) mat06-calculo-de-porcentagens */
{
  const s = 'mat06-calculo-de-porcentagens';
  gen.push(
    numeric('mat06-calculo-de-porcentagens-g01', 'easy', s, 'Quanto é $10\\%$ de 350?', 35,
      '$10\\% = \\frac{1}{10}$; $\\frac{1}{10} \\times 350 = 35$.'),
    numeric('mat06-calculo-de-porcentagens-g02', 'easy', s, 'Quanto é $25\\%$ de 200?', 50,
      '$25\\% = \\frac{1}{4}$; $\\frac{1}{4} \\times 200 = 50$.'),
    numeric('mat06-calculo-de-porcentagens-g03', 'medium', s, 'Quanto é $60\\%$ de 150?', 90,
      '$60\\% = \\frac{6}{10}$; $0{,}6 \\times 150 = 90$.'),
    numeric('mat06-calculo-de-porcentagens-g04', 'medium', s, 'Quanto é $15\\%$ de 200?', 30,
      '$10\\% = 20$ e $5\\% = 10$; $20 + 10 = 30$.'),
    numeric('mat06-calculo-de-porcentagens-g05', 'medium', s, 'Quanto é $35\\%$ de 300?', 105,
      '$35\\% = 0{,}35$; $0{,}35 \\times 300 = 105$.'),
    mc4('mat06-calculo-de-porcentagens-g06', 'easy', s, 'Quanto é $5\\%$ de 400?', '$20$', '$2$', '$40$', '$200$', '$5\\% = \\frac{1}{20}$; $\\frac{1}{20} \\times 400 = 20$.'),
    numeric('mat06-calculo-de-porcentagens-g07', 'hard', s, 'Quanto é $12\\%$ de 75?', 9,
      '$10\\% = 7{,}5$; $2\\% = 1{,}5$; $7{,}5 + 1{,}5 = 9$.'),
    numeric('mat06-calculo-de-porcentagens-g08', 'medium', s, 'Quanto é $8\\%$ de 250?', 20,
      '$8\\% = \\frac{8}{100}$; $0{,}08 \\times 250 = 20$.'),
    mc4('mat06-calculo-de-porcentagens-g09', 'medium', s, 'Quanto é $30\\%$ de 120?', '$36$', '$30$', '$360$', '$12$', '$0{,}3 \\times 120 = 36$.'),
    numeric('mat06-calculo-de-porcentagens-g10', 'hard', s, 'Quanto é $125\\%$ de 80?', 100,
      '$125\\% = 1{,}25$; $1{,}25 \\times 80 = 100$.'),
  );
}

/* 4) mat06-aumentos-percentuais */
{
  const s = 'mat06-aumentos-percentuais';
  gen.push(
    numeric('mat06-aumentos-percentuais-g01', 'easy', s, 'Um produto custa R\\$ 80,00 e sofreu aumento de $25\\%$. Qual é o novo preço, em reais?', 100,
      'Aumento de $25\\%$: $80 \\times 1{,}25 = 100$.'),
    numeric('mat06-aumentos-percentuais-g02', 'easy', s, 'Um preço de R\\$ 200,00 recebeu aumento de $10\\%$. Novo preço, em reais?', 220,
      'Aumento: $0{,}10 \\times 200 = 20$; $200 + 20 = 220$.'),
    numeric('mat06-aumentos-percentuais-g03', 'medium', s, 'Qual é o valor de 400 após um aumento de $15\\%$?', 460,
      '$15\\%$ de 400 é 60; $400 + 60 = 460$.'),
    mc4('mat06-aumentos-percentuais-g04', 'easy', s, 'Um salário de R\\$ 1.500,00 recebeu aumento de $10\\%$. Qual é o novo salário?', 'R\\$ 1.650,00', 'R\\$ 1.600,00', 'R\\$ 1.550,00', 'R\\$ 1.605,00', '$10\\%$ de 1.500 é 150; $1.500 + 150 = 1.650$.'),
    numeric('mat06-aumentos-percentuais-g05', 'easy', s, 'Quanto vale 60 após um aumento de $50\\%$?', 90,
      '$50\\%$ de 60 é 30; $60 + 30 = 90$.'),
    trueFalse('mat06-aumentos-percentuais-g06', 'easy', s, 'Um aumento de $20\\%$ sobre 50 é igual a 10.', true,
      '$20\\%$ de 50 é $0{,}2 \\times 50 = 10$.'),
    numeric('mat06-aumentos-percentuais-g07', 'medium', s, 'Um valor de 250 sofreu aumento de $8\\%$. Qual é o novo valor?', 270,
      '$8\\%$ de 250 é 20; $250 + 20 = 270$.'),
    mc4('mat06-aumentos-percentuais-g08', 'medium', s, 'Após um aumento de $30\\%$, um preço de R\\$ 120,00 passou a custar:', 'R\\$ 156,00', 'R\\$ 150,00', 'R\\$ 144,00', 'R\\$ 166,00', '$30\\%$ de 120 é 36; $120 + 36 = 156$.'),
    numeric('mat06-aumentos-percentuais-g09', 'medium', s, 'Qual é o resultado de 200 com aumento de $12\\%$?', 224,
      '$12\\%$ de 200 é 24; $200 + 24 = 224$.'),
    numeric('mat06-aumentos-percentuais-g10', 'easy', s, 'O preço de R\\$ 80,00 aumentou $5\\%$. Quanto passou a custar, em reais?', 84,
      '$5\\%$ de 80 é 4; $80 + 4 = 84$.'),
  );
}

/* 5) mat06-descontos-percentuais */
{
  const s = 'mat06-descontos-percentuais';
  gen.push(
    numeric('mat06-descontos-percentuais-g01', 'easy', s, 'Qual é o preço de 90 após um desconto de $20\\%$?', 72,
      '$20\\%$ de 90 é 18; $90 - 18 = 72$.'),
    numeric('mat06-descontos-percentuais-g02', 'easy', s, 'Um produto de R\\$ 250,00 recebeu desconto de $10\\%$. Preço final, em reais?', 225,
      '$10\\%$ de 250 é 25; $250 - 25 = 225$.'),
    mc4('mat06-descontos-percentuais-g03', 'easy', s, 'Uma camisa de R\\$ 80,00 com $25\\%$ de desconto custa:', 'R\\$ 60,00', 'R\\$ 55,00', 'R\\$ 65,00', 'R\\$ 70,00', '$25\\%$ de 80 é 20; $80 - 20 = 60$.'),
    numeric('mat06-descontos-percentuais-g04', 'medium', s, 'Qual é o preço final de um item de 200 com desconto de $15\\%$?', 170,
      '$15\\%$ de 200 é 30; $200 - 30 = 170$.'),
    numeric('mat06-descontos-percentuais-g05', 'easy', s, 'Quanto custa 120 após um desconto de $50\\%$?', 60,
      '$50\\%$ de 120 é 60; $120 - 60 = 60$.'),
    trueFalse('mat06-descontos-percentuais-g06', 'easy', s, 'Um desconto de $10\\%$ sobre 200 é igual a R\\$ 20,00.', true,
      '$10\\%$ de 200 é 20.'),
    mc4('mat06-descontos-percentuais-g07', 'medium', s, 'Um produto de R\\$ 150,00 com desconto de $40\\%$ passa a custar:', 'R\\$ 90,00', 'R\\$ 100,00', 'R\\$ 110,00', 'R\\$ 60,00', '$40\\%$ de 150 é 60; $150 - 60 = 90$.'),
    numeric('mat06-descontos-percentuais-g08', 'medium', s, 'Qual é o preço final de um item de 300 com desconto de $5\\%$?', 285,
      '$5\\%$ de 300 é 15; $300 - 15 = 285$.'),
    numeric('mat06-descontos-percentuais-g09', 'medium', s, 'Um produto custa R\\$ 60,00 e tem desconto de $30\\%$ para pagamento à vista. Quanto o cliente economiza, em reais?', 18,
      '$30\\%$ de 60 é $0{,}3 \\times 60 = 18$.'),
    mc4('mat06-descontos-percentuais-g10', 'medium', s, 'Um livro de R\\$ 40,00 com $35\\%$ de desconto custa:', 'R\\$ 26,00', 'R\\$ 14,00', 'R\\$ 25,00', 'R\\$ 28,00', '$35\\%$ de 40 é 14; $40 - 14 = 26$.'),
  );
}

/* 6) mat06-variacao-percentual */
{
  const s = 'mat06-variacao-percentual';
  gen.push(
    numeric('mat06-variacao-percentual-g01', 'easy', s, 'Um valor passou de 100 para 125. Qual foi o aumento percentual? (só o número)', 25,
      'Aumento de 25 sobre 100: $\\frac{25}{100} = 25\\%$.'),
    numeric('mat06-variacao-percentual-g02', 'easy', s, 'Um valor passou de 80 para 100. Qual foi o aumento percentual? (só o número)', 25,
      'Aumento de 20 sobre 80: $\\frac{20}{80} = 25\\%$.'),
    numeric('mat06-variacao-percentual-g03', 'medium', s, 'Um valor passou de 200 para 150. Qual foi a redução percentual? (só o número)', 25,
      'Redução de 50 sobre 200: $\\frac{50}{200} = 25\\%$.'),
    mc4('mat06-variacao-percentual-g04', 'easy', s, 'Um valor foi de R\\$ 200,00 para R\\$ 250,00. O aumento percentual foi de:', '$25\\%$', '$20\\%$', '$50\\%$', '$10\\%$', 'Aumento de 50 sobre 200: $\\frac{50}{200} = 25\\%$.'),
    numeric('mat06-variacao-percentual-g05', 'medium', s, 'De 50 para 60, o aumento percentual foi de quantos por cento?', 20,
      'Aumento de 10 sobre 50: $\\frac{10}{50} = 20\\%$.'),
    trueFalse('mat06-variacao-percentual-g06', 'easy', s, 'Se um valor passa de 100 para 110, a variação é de $10\\%$.', true,
      'Aumento de 10 sobre 100: $10\\%$.'),
    numeric('mat06-variacao-percentual-g07', 'medium', s, 'De 400 para 300, a redução percentual foi de quantos por cento?', 25,
      'Redução de 100 sobre 400: $\\frac{100}{400} = 25\\%$.'),
    mc4('mat06-variacao-percentual-g08', 'medium', s, 'Um preço subiu de R\\$ 50,00 para R\\$ 65,00. A variação percentual foi de:', '$30\\%$', '$15\\%$', '$65\\%$', '$25\\%$', 'Aumento de 15 sobre 50: $\\frac{15}{50} = 30\\%$.'),
    numeric('mat06-variacao-percentual-g09', 'hard', s, 'De 25 para 45, o aumento percentual foi de quantos por cento?', 80,
      'Aumento de 20 sobre 25: $\\frac{20}{25} = 80\\%$.'),
    trueFalse('mat06-variacao-percentual-g10', 'easy', s, 'Se um valor dobra, a variação percentual é de $100\\%$.', true,
      'Dobrar é aumentar em 100% do valor original: $100\\%$.'),
  );
}

/* 7) mat06-porcentagens-sucessivas */
{
  const s = 'mat06-porcentagens-sucessivas';
  gen.push(
    numeric('mat06-porcentagens-sucessivas-g01', 'medium', s, 'Um valor de 100 sofreu dois aumentos sucessivos de $10\\%$. Qual é o valor final?', 121,
      '$100 \\times 1{,}1 \\times 1{,}1 = 121$.'),
    numeric('mat06-porcentagens-sucessivas-g02', 'medium', s, 'Um produto de R\\$ 200,00 recebeu aumento de $10\\%$ e depois desconto de $10\\%$. Qual é o preço final, em reais?', 198,
      '$200 \\times 1{,}1 \\times 0{,}9 = 198$.'),
    mc4('mat06-porcentagens-sucessivas-g03', 'hard', s, 'Dois aumentos sucessivos de $20\\%$ equivalem a um único aumento de:', '$44\\%$', '$40\\%$', '$50\\%$', '$20\\%$', '$1{,}2 \\times 1{,}2 = 1{,}44$, ou seja, aumento de $44\\%$.'),
    numeric('mat06-porcentagens-sucessivas-g04', 'medium', s, 'Um preço de R\\$ 100,00 sofreu dois aumentos sucessivos de $10\\%$. Qual é o preço final, em reais?', 121,
      '$100 \\times 1{,}1 \\times 1{,}1 = 121$.'),
    numeric('mat06-porcentagens-sucessivas-g05', 'medium', s, 'Qual é o preço final de 100 após dois descontos sucessivos de $20\\%$?', 64,
      '$100 \\times 0{,}8 \\times 0{,}8 = 64$.'),
    trueFalse('mat06-porcentagens-sucessivas-g06', 'medium', s, 'Dois aumentos sucessivos de $50\\%$ equivalem a um aumento de $100\\%$.', false,
      '$1{,}5 \\times 1{,}5 = 2{,}25$: equivale a um aumento de $125\\%$, e não de $100\\%$.'),
    numeric('mat06-porcentagens-sucessivas-g07', 'hard', s, 'Um valor de 500 sofreu aumento de $10\\%$ e depois desconto de $10\\%$. Qual é o valor final?', 495,
      '$500 \\times 1{,}1 \\times 0{,}9 = 495$.'),
    mc4('mat06-porcentagens-sucessivas-g08', 'hard', s, 'Aumentar $50\\%$ e depois aumentar mais $50\\%$ equivale a multiplicar o valor por:', '$2{,}25$', '$2$', '$2{,}5$', '$1{,}5$', '$1{,}5 \\times 1{,}5 = 2{,}25$.'),
    numeric('mat06-porcentagens-sucessivas-g09', 'hard', s, 'Um produto de R\\$ 200,00 sofreu dois aumentos sucessivos de $10\\%$. Qual é o valor final, em reais?', 242,
      '$200 \\times 1{,}1 \\times 1{,}1 = 242$.'),
    trueFalse('mat06-porcentagens-sucessivas-g10', 'medium', s, 'Um desconto de $50\\%$ seguido de outro desconto de $50\\%$ zera o preço.', false,
      'Sobra $0{,}5 \\times 0{,}5 = 0{,}25$ do preço, ou seja, $25\\%$ do valor original — não zero.'),
  );
}

/* 8) mat06-porcentagem-inversa */
{
  const s = 'mat06-porcentagem-inversa';
  gen.push(
    numeric('mat06-porcentagem-inversa-g01', 'medium', s, 'Após um aumento de $25\\%$, um produto passou a custar R\\$ 100,00. Qual era o preço original, em reais?', 80,
      'O preço original $x$ satisfaz $x \\times 1{,}25 = 100$, logo $x = 100 / 1{,}25 = 80$.'),
    numeric('mat06-porcentagem-inversa-g02', 'medium', s, 'Após um desconto de $20\\%$, um produto passou a custar R\\$ 80,00. Qual era o preço original, em reais?', 100,
      '$x \\times 0{,}8 = 80$, logo $x = 80 / 0{,}8 = 100$.'),
    mc4('mat06-porcentagem-inversa-g03', 'medium', s, 'Após um aumento de $10\\%$, um salário passou a ser R\\$ 1.100,00. Qual era o salário antes do aumento?', 'R\\$ 1.000,00', 'R\\$ 990,00', 'R\\$ 1.050,00', 'R\\$ 1.100,00', '$x \\times 1{,}1 = 1.100$, logo $x = 1.000$.'),
    numeric('mat06-porcentagem-inversa-g04', 'medium', s, 'Após um desconto de $25\\%$, um item custa R\\$ 150,00. Qual era o preço antes do desconto, em reais?', 200,
      '$x \\times 0{,}75 = 150$, logo $x = 150 / 0{,}75 = 200$.'),
    numeric('mat06-porcentagem-inversa-g05', 'hard', s, 'Um produto é vendido por R\\$ 120,00 com lucro de $20\\%$ sobre o custo. Qual foi o custo, em reais?', 100,
      '$x \\times 1{,}2 = 120$, logo $x = 100$.'),
    trueFalse('mat06-porcentagem-inversa-g06', 'easy', s, 'Se após um aumento de $20\\%$ o valor é 120, o valor original era 100.', true,
      '$100 \\times 1{,}2 = 120$.'),
    numeric('mat06-porcentagem-inversa-g07', 'medium', s, 'Após um desconto de $10\\%$, o preço ficou em R\\$ 180,00. Qual era o preço original, em reais?', 200,
      '$x \\times 0{,}9 = 180$, logo $x = 200$.'),
    mc4('mat06-porcentagem-inversa-g08', 'hard', s, 'Após um aumento de $50\\%$, um item passou a custar R\\$ 75,00. Qual era o preço original?', 'R\\$ 50,00', 'R\\$ 37,50', 'R\\$ 25,00', 'R\\$ 55,00', '$x \\times 1{,}5 = 75$, logo $x = 50$.'),
    numeric('mat06-porcentagem-inversa-g09', 'hard', s, 'Com um desconto de $30\\%$, um produto saiu por R\\$ 140,00. Qual era o preço sem desconto, em reais?', 200,
      '$x \\times 0{,}7 = 140$, logo $x = 200$.'),
    trueFalse('mat06-porcentagem-inversa-g10', 'medium', s, 'Se um item custa R\\$ 60,00 após um aumento de $20\\%$, seu preço original era R\\$ 48,00.', false,
      'O preço original era $60 / 1{,}2 = 50$; R\\$ 48,00 seria o valor com $20\\%$ de desconto sobre 60.'),
  );
}

/* 9) mat06-taxas-equivalentes */
{
  const s = 'mat06-taxas-equivalentes';
  gen.push(
    mc4('mat06-taxas-equivalentes-g01', 'medium', s, 'No regime de juros simples, uma taxa de $2\\%$ ao mês, em 2 meses, equivale a:', '$4\\%$ no período', '$4{,}04\\%$ no período', '$2\\%$ no período', '$1\\%$ no período', 'Em juros simples as taxas se somam: $2\\% + 2\\% = 4\\%$.'),
    numeric('mat06-taxas-equivalentes-g02', 'easy', s, 'No regime de juros simples, uma taxa de $5\\%$ ao mês, em 6 meses, equivale a quantos por cento no período?', 30,
      '$5\\% \\times 6 = 30\\%$.'),
    mc4('mat06-taxas-equivalentes-g03', 'medium', s, 'No regime de juros compostos, uma taxa de $10\\%$ ao mês, em 2 meses, equivale a:', '$21\\%$ no período', '$20\\%$ no período', '$20{,}5\\%$ no período', '$11\\%$ no período', '$1{,}1^2 = 1{,}21$, ou seja, $21\\%$ no período.'),
    trueFalse('mat06-taxas-equivalentes-g04', 'medium', s, 'No regime de juros compostos, $10\\%$ ao mês durante 2 meses equivale a $21\\%$ no período.', true,
      '$1{,}1 \\times 1{,}1 = 1{,}21$, que é $21\\%$.'),
    numeric('mat06-taxas-equivalentes-g05', 'easy', s, 'No regime de juros simples, uma taxa de $1\\%$ ao mês, em 12 meses, equivale a quantos por cento no período?', 12,
      '$1\\% \\times 12 = 12\\%$.'),
    mc4('mat06-taxas-equivalentes-g06', 'medium', s, 'No regime de juros simples, que taxa mensal equivale a $36\\%$ ao ano?', '$3\\%$ ao mês', '$36\\%$ ao mês', '$30\\%$ ao mês', '$12\\%$ ao mês', '$36\\% / 12 = 3\\%$ ao mês.'),
    mc4('mat06-taxas-equivalentes-g07', 'hard', s, 'Um capital de R\\$ 100,00 é aplicado a $10\\%$ ao mês no regime de juros compostos por 2 meses. Quanto rende no total?', 'R\\$ 21,00', 'R\\$ 20,00', 'R\\$ 10,00', 'R\\$ 22,00', '$100 \\times 1{,}1^2 = 121$; o rendimento é $121 - 100 = 21$.'),
    trueFalse('mat06-taxas-equivalentes-g08', 'easy', s, 'No regime de juros simples, $2\\%$ ao mês durante 3 meses equivale a $6\\%$ no período.', true,
      '$2\\% \\times 3 = 6\\%$.'),
    numeric('mat06-taxas-equivalentes-g09', 'medium', s, 'Quanto rende R\\$ 1.000,00 a juros simples de $10\\%$ ao ano durante 2 anos? (em reais)', 200,
      '$10\\%$ de 1.000 é 100 por ano; em 2 anos, 200.'),
    mc4('mat06-taxas-equivalentes-g10', 'hard', s, 'Um capital de R\\$ 100,00 rende $100\\%$ ao período no regime de juros compostos. Após 2 períodos, o montante é:', 'R\\$ 400,00', 'R\\$ 300,00', 'R\\$ 200,00', 'R\\$ 250,00', '$100 \\to 200 \\to 400$ (cada período dobra o capital).'),
  );
}

/* 10) mat06-aplicacoes-financeiras */
{
  const s = 'mat06-aplicacoes-financeiras';
  gen.push(
    numeric('mat06-aplicacoes-financeiras-g01', 'easy', s, 'Qual é o juro simples de R\\$ 1.000,00 a $5\\%$ ao mês durante 3 meses? (em reais)', 150,
      '$5\\%$ de 1.000 é 50 por mês; em 3 meses, 150.'),
    mc4('mat06-aplicacoes-financeiras-g02', 'easy', s, 'Um salário de R\\$ 2.000,00 recebeu aumento de $10\\%$. O novo salário é:', 'R\\$ 2.200,00', 'R\\$ 2.100,00', 'R\\$ 2.020,00', 'R\\$ 2.400,00', '$10\\%$ de 2.000 é 200; $2.000 + 200 = 2.200$.'),
    numeric('mat06-aplicacoes-financeiras-g03', 'easy', s, 'Um produto custa R\\$ 200,00 sem impostos e tem imposto de $20\\%$. Qual é o preço final ao consumidor, em reais?', 240,
      'Imposto: $20\\%$ de 200 = 40; total $200 + 40 = 240$.'),
    mc4('mat06-aplicacoes-financeiras-g04', 'medium', s, 'Um investimento de R\\$ 500,00 teve rentabilidade de $20\\%$. Qual é o valor final?', 'R\\$ 600,00', 'R\\$ 520,00', 'R\\$ 550,00', 'R\\$ 700,00', '$20\\%$ de 500 é 100; $500 + 100 = 600$.'),
    numeric('mat06-aplicacoes-financeiras-g05', 'easy', s, 'Um aluguel de R\\$ 1.500,00 teve reajuste de $8\\%$. Qual é o novo valor, em reais?', 1620,
      '$8\\%$ de 1.500 é 120; $1.500 + 120 = 1.620$.'),
    trueFalse('mat06-aplicacoes-financeiras-g06', 'easy', s, 'Uma inflação de $100\\%$ ao ano dobra os preços.', true,
      'Aumentar em $100\\%$ equivale a multiplicar por 2.'),
    mc4('mat06-aplicacoes-financeiras-g07', 'easy', s, 'Um produto de R\\$ 200,00 tem desconto de $10\\%$ para pagamento à vista. Quanto o cliente economiza?', 'R\\$ 20,00', 'R\\$ 10,00', 'R\\$ 180,00', 'R\\$ 190,00', '$10\\%$ de 200 é 20.'),
    numeric('mat06-aplicacoes-financeiras-g08', 'easy', s, 'Quanto rendem R\\$ 10.000,00 investidos a $12\\%$ ao ano, em 1 ano? (em reais)', 1200,
      '$12\\%$ de 10.000 é 1.200.'),
    mc4('mat06-aplicacoes-financeiras-g09', 'medium', s, 'Uma aplicação de R\\$ 2.000,00 teve perda de $25\\%$. Qual é o valor atual?', 'R\\$ 1.500,00', 'R\\$ 1.750,00', 'R\\$ 1.250,00', 'R\\$ 1.800,00', '$25\\%$ de 2.000 é 500; $2.000 - 500 = 1.500$.'),
    numeric('mat06-aplicacoes-financeiras-g10', 'easy', s, 'Um salário de R\\$ 3.000,00 recebeu aumento de $12\\%$. Quanto passa a ser, em reais?', 3360,
      '$12\\%$ de 3.000 é 360; $3.000 + 360 = 3.360$.'),
  );
}

export default gen;
