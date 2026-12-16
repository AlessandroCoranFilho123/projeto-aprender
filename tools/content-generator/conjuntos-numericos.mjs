// Gerador de questões do tema Conjuntos Numéricos (8 skills × 10 = 80).
// Todo gabarito é calculado ou decorre das definições da lição do tema
// (cadeia ℕ⊂ℤ⊂ℚ⊂ℝ⊂ℂ, i²=−1, |z|=√(a²+b²)). Ambiguidade de convenção
// (0 ∈ ℕ?) é evitada nos gabaritos. TFs de comparação usam tfEq/tfGt
// (gabarito calculado dos operandos).
import { numeric, trueFalse, tfEq, tfGt, multipleChoice, mc4 } from './lib.mjs';

const exact = (n, what) => {
  if (!Number.isInteger(n)) throw new Error(`${what}: gabarito não inteiro (${n})`);
  return n;
};

// Potência de i com resultado REAL (i^n é inteiro só quando n%4 ∈ {0, 2}):
// i^0=1, i^2=−1; i^1=i e i^3=−i não são inteiros (não usar em numeric).
const ipowReal = (n, what) => {
  const r = ((n % 4) + 4) % 4;
  if (r === 0) return 1;
  if (r === 2) return -1;
  throw new Error(`${what}: i^${n} = ${r === 1 ? 'i' : '−i'} (não é inteiro — use MC)`);
};

const gen = [];

/* 1) mat02-numeros-naturais — ℕ: contagem, propriedades, cadeia */
{
  const s = 'mat02-numeros-naturais';
  gen.push(
    trueFalse('mat02-numeros-naturais-g01', 'easy', s,
      'Todo número natural é também um número inteiro.', true,
      `$\\mathbb{N}\\subset\\mathbb{Z}$: cada natural é inteiro (ex.: 7 = 7/1).`),
    mc4('mat02-numeros-naturais-g02', 'easy', s,
      'Em qual destes conjuntos o número $-3$ NÃO pertence?',
      '$\\mathbb{N}$', '$\\mathbb{Z}$', '$\\mathbb{Q}$', '$\\mathbb{R}$',
      `$-3$ é inteiro, racional e real; só não é natural (naturais não incluem negativos).`),
    numeric('mat02-numeros-naturais-g03', 'easy', s,
      'Quantos elementos DISTINTOS tem o conjunto $\\{3, 7, 7, 12, 21\\}$? (responda apenas com o número)',
      exact(new Set([3, 7, 7, 12, 21]).size, 'cardinalidade'),
      `Elementos distintos: 3, 7, 12 e 21 — repetição não conta: cardinalidade 4.`),
    trueFalse('mat02-numeros-naturais-g04', 'easy', s,
      'A soma de dois números naturais é sempre um número natural.', true,
      'Naturais são fechados para adição: juntar objetos nunca sai do conjunto.'),
    trueFalse('mat02-numeros-naturais-g05', 'medium', s,
      'A subtração de dois números naturais é sempre um número natural.', false,
      `Contraexemplo: 3 − 5 = −2, que não é natural (ℕ não é fechado para subtração).`),
    // Gabarito sem o 0: a questão é correta em qualquer convenção de ℕ.
    mc4('mat02-numeros-naturais-g06', 'easy', s,
      'Qual das alternativas contém APENAS números naturais?',
      '$\\{1, 2, 3\\}$', '$\\{-1, 0, 1\\}$', '$\\{1, \\frac{1}{2}, 2\\}$', '$\\{2, 3, \\sqrt{2}\\}$',
      `−1 é negativo, 1/2 é fração e √2 é irracional: só {1, 2, 3} contém apenas naturais.`),
    numeric('mat02-numeros-naturais-g07', 'easy', s,
      'Qual é o sucessor de 199? (responda apenas com o número)',
      exact(199 + 1, 'sucessor de 199'),
      `Sucessor é o próximo natural: 199 + 1 = 200.`),
    numeric('mat02-numeros-naturais-g08', 'easy', s,
      'Qual é o antecessor de 8? (responda apenas com o número)',
      exact(8 - 1, 'antecessor de 8'),
      `Antecessor é o anterior: 8 − 1 = 7.`),
    trueFalse('mat02-numeros-naturais-g09', 'medium', s,
      'Existe um número natural menor que 0.', false,
      'Naturais são 0, 1, 2, 3, ... (ou 1, 2, 3, ...): em nenhuma das convenções há natural negativo.'),
    mc4('mat02-numeros-naturais-g10', 'hard', s,
      'A equação $x + 5 = 2$ tem solução no conjunto dos naturais?',
      'Não', 'Sim, $x = 3$', 'Sim, $x = -3$', 'Sim, $x = 7$',
      `A solução seria x = 2 − 5 = −3, que não é natural: em ℕ a equação não tem solução (em ℤ tem).`),
  );
}

/* 2) mat02-numeros-inteiros — ℤ: negativos, reta numérica, módulo */
{
  const s = 'mat02-numeros-inteiros';
  gen.push(
    numeric('mat02-numeros-inteiros-g01', 'easy', s,
      'Quanto é o módulo (valor absoluto) de $-7$? (responda apenas com o número)',
      exact(Math.abs(-7), 'módulo de -7'),
      `|−7| é a distância de −7 até 0 na reta: 7 unidades.`),
    tfGt('mat02-numeros-inteiros-g02', 'easy', s,
      '$-3$ é maior que $-8$.', -3, -8,
      `Na reta numérica, −3 está à direita de −8: dívidas menores são "maiores".`),
    mc4('mat02-numeros-inteiros-g03', 'medium', s,
      'Qual destes números está mais à ESQUERDA na reta numérica?',
      '$-5$', '$-1$', '$0$', '$3$',
      `Quanto mais à esquerda, menor: −5 < −1 < 0 < 3.`),
    numeric('mat02-numeros-inteiros-g04', 'easy', s,
      'Quanto é $-4 + 9$? (responda apenas com o número)',
      exact(-4 + 9, '-4+9'),
      `Partir de −4 e somar 9: 9 − 4 = 5.`),
    numeric('mat02-numeros-inteiros-g05', 'easy', s,
      'Quanto é $3 - 8$? (responda apenas com o número)',
      exact(3 - 8, '3-8'),
      `3 − 8 = −(8 − 3) = −5: o sinal vem do número de maior módulo (−8).`),
    trueFalse('mat02-numeros-inteiros-g06', 'medium', s,
      'Todo inteiro negativo é também racional.', true,
      `Todo inteiro é fração de denominador 1: −5 = −5/1, com −5 e 1 inteiros.`),
    tfEq('mat02-numeros-inteiros-g07', 'medium', s,
      'Os módulos de $-6$ e de $6$ são iguais.',
      exact(Math.abs(-6), 'módulo -6'), exact(Math.abs(6), 'módulo 6'),
      `|−6| = |6| = 6: ambos estão a 6 unidades de 0 (mesma distância, lados opostos).`),
    numeric('mat02-numeros-inteiros-g08', 'medium', s,
      'Quanto é $(-3) \\times (-4)$? (responda apenas com o número)',
      exact(-3 * -4, '(-3)(-4)'),
      `Menos com menos dá mais: 3 × 4 = 12.`),
    mc4('mat02-numeros-inteiros-g09', 'medium', s,
      'A temperatura era $-2$ °C e caiu 5 °C. Qual é a nova temperatura?',
      '$-7$ °C', '$3$ °C', '$-3$ °C', '$7$ °C',
      `−2 − 5 = −7: cair significa subtrair, e o resultado continua negativo.`),
    tfGt('mat02-numeros-inteiros-g10', 'hard', s,
      '$-9$ é maior que $-10$.', -9, -10,
      `−9 está à direita de −10 na reta: entre negativos, o "menos ruim" é o maior.`),
  );
}

/* 3) mat02-numeros-racionais — ℚ: frações, decimais finitos e dízimas */
{
  const s = 'mat02-numeros-racionais';
  gen.push(
    trueFalse('mat02-numeros-racionais-g01', 'easy', s,
      'Todo número que pode ser escrito como fração de dois inteiros (com denominador diferente de zero) é racional.', true,
      `É a definição de $\\mathbb{Q}$: $\\{a/b \\mid a, b \\in \\mathbb{Z},\\ b \\ne 0\\}$.`),
    mc4('mat02-numeros-racionais-g02', 'easy', s,
      'Qual destes números NÃO é racional?',
      '$\\sqrt{2}$', '$\\frac{3}{4}$', '$0{,}25$', '$-7$',
      `√2 não é fração de inteiros (é irracional); os outros são: 3/4, 1/4 e −7/1.`),
    trueFalse('mat02-numeros-racionais-g03', 'medium', s,
      'A dízima $0{,}333\\ldots$ representa um número racional.', true,
      `Dízima periódica é racional: 0,333... = 1/3 (fração geratriz: período sobre noves).`),
    numeric('mat02-numeros-racionais-g04', 'easy', s,
      'Quanto é $\\frac{3}{4} + \\frac{1}{4}$? (responda apenas com o número)',
      exact((3 + 1) / 4, '3/4+1/4'),
      `Denominadores iguais: (3+1)/4 = 4/4 = 1.`),
    mc4('mat02-numeros-racionais-g05', 'medium', s,
      'O decimal $0{,}125$ é igual a qual fração irredutível?',
      '$\\frac{1}{8}$', '$\\frac{1}{4}$', '$\\frac{1}{125}$', '$\\frac{5}{8}$',
      `0,125 = 125/1000 = 1/8 (simplificando por 125): um oitavo.`),
    trueFalse('mat02-numeros-racionais-g06', 'medium', s,
      'Toda dízima periódica é um número racional.', true,
      `Toda dízima tem fração geratriz (período sobre noves/zeros), logo é racional.`),
    mc4('mat02-numeros-racionais-g07', 'medium', s,
      'Qual destes números é racional E negativo?',
      '$-\\frac{2}{3}$', '$-\\sqrt{2}$', '$\\pi$', '$0$',
      `−2/3 é fração de inteiros e negativa; −√2 e π são irracionais; 0 não é negativo.`),
    numeric('mat02-numeros-racionais-g08', 'easy', s,
      'Quanto é $\\frac{1}{2}$ de 50? (responda apenas com o número)',
      exact(50 / 2, 'metade de 50'),
      `1/2 de 50 = 50 ÷ 2 = 25.`),
    trueFalse('mat02-numeros-racionais-g09', 'easy', s,
      'Todo decimal finito é racional.', true,
      `Decimal finito é fração de denominador potência de 10: 0,25 = 25/100 = 1/4.`),
    mc4('mat02-numeros-racionais-g10', 'hard', s,
      'A dízima $0{,}999\\ldots$ equivale a:',
      '$1$', '$\\frac{9}{10}$', '$0{,}99$', '$\\frac{9}{100}$',
      `Geratriz: 99/99 = 1. A dízima 0,999... NÃO é "quase 1" — é exatamente 1 (racional).`),
  );
}

/* 4) mat02-numeros-irracionais — não são fração de inteiros */
{
  const s = 'mat02-numeros-irracionais';
  gen.push(
    mc4('mat02-numeros-irracionais-g01', 'easy', s,
      'Qual destes números é irracional?',
      '$\\sqrt{2}$', '$\\frac{1}{2}$', '$0{,}75$', '$-3$',
      `√2 ≈ 1,4142... não termina nem periodiza: não é fração de inteiros. Os demais são racionais.`),
    trueFalse('mat02-numeros-irracionais-g02', 'easy', s,
      '$\\sqrt{9}$ é racional.', true,
      `√9 = 3 (exato): raiz de quadrado perfeito é inteira, logo racional.`),
    trueFalse('mat02-numeros-irracionais-g03', 'easy', s,
      '$\\pi$ é racional.', false,
      `π ≈ 3,14159... não é fração de inteiros: é irracional (dízima não periódica infinita).`),
    mc4('mat02-numeros-irracionais-g04', 'medium', s,
      'Qual das opções NÃO é irracional?',
      '$\\sqrt{16}$', '$\\sqrt{3}$', '$\\pi$', '$\\sqrt{5}$',
      `√16 = 4 (exato, racional); √3 ≈ 1,732..., π e √5 ≈ 2,236... são irracionais.`),
    numeric('mat02-numeros-irracionais-g05', 'easy', s,
      'Quanto é $\\sqrt{49}$? (responda apenas com o número)',
      exact(7, 'raiz de 49'),
      `7 × 7 = 49: raiz exata de quadrado perfeito.`),
    trueFalse('mat02-numeros-irracionais-g06', 'hard', s,
      'A soma de um racional com um irracional é sempre irracional.', true,
      `Se r + x fosse racional q, então x = q − r seria racional (contradição): a soma é irracional.`),
    mc4('mat02-numeros-irracionais-g07', 'medium', s,
      'Entre quais inteiros consecutivos está $\\sqrt{2}$?',
      'entre $1$ e $2$', 'entre $0$ e $1$', 'entre $2$ e $3$', 'entre $3$ e $4$',
      `1² = 1 < 2 < 4 = 2², logo 1 < √2 < 2 (√2 ≈ 1,4142...).`),
    trueFalse('mat02-numeros-irracionais-g08', 'medium', s,
      '$\\pi$ é a razão entre o comprimento de uma circunferência e o seu diâmetro.', true,
      `Essa é a definição de π — constante matemática irracional (aproximada por 22/7, que NÃO é igual a π).`),
    mc4('mat02-numeros-irracionais-g09', 'medium', s,
      'Qual é uma aproximação decimal de $\\sqrt{2}$?',
      '$1{,}41$', '$1{,}73$', '$1{,}25$', '$1{,}5$',
      `√2 ≈ 1,4142...: 1,41 aproxima por baixo; 1,73 é √3; 1,25 e 1,5 são racionais distantes.`),
    trueFalse('mat02-numeros-irracionais-g10', 'medium', s,
      'Toda raiz quadrada de número natural é irracional.', false,
      `Contraexemplo: √4 = 2, √9 = 3, √16 = 4 — quadrados perfeitos dão raízes racionais.`),
  );
}

/* 5) mat02-numeros-reais — ℝ = ℚ ∪ irracionais */
{
  const s = 'mat02-numeros-reais';
  gen.push(
    trueFalse('mat02-numeros-reais-g01', 'easy', s,
      'Todo número racional é também real.', true,
      `$\\mathbb{Q}\\subset\\mathbb{R}$: racionais estão na reta real.`),
    trueFalse('mat02-numeros-reais-g02', 'easy', s,
      'Todo número irracional é também real.', true,
      `Irracionais (√2, π...) também têm posição na reta real: $\\mathbb{R} = \\mathbb{Q} \\cup$ irracionais.`),
    mc4('mat02-numeros-reais-g03', 'easy', s,
      'O conjunto dos números reais (ℝ) é a união de:',
      'racionais com irracionais', 'naturais com inteiros', 'frações com decimais finitos', 'inteiros com zeros',
      `ℝ = ℚ ∪ irracionais: toda posição da reta é racional ou irracional.`),
    trueFalse('mat02-numeros-reais-g04', 'medium', s,
      'Cada ponto da reta real corresponde a um número real, e cada número real a um ponto.', true,
      `A reta real é uma "foto" completa de ℝ: sem buracos (ao contrário de ℚ, que tem buracos em √2, π...).`),
    mc4('mat02-numeros-reais-g05', 'medium', s,
      'Qual destes números NÃO pertence a ℝ?',
      '$i$', '$\\sqrt{2}$', '$-\\frac{3}{5}$', '$\\pi$',
      `i (unidade imaginária, i² = −1) não está na reta real: pertence a ℂ \\ ℝ. Os demais são reais.`),
    numeric('mat02-numeros-reais-g06', 'easy', s,
      'Quanto é $\\sqrt{144}$? (responda apenas com o número)',
      exact(12, 'raiz de 144'),
      `12 × 12 = 144: raiz exata, portanto um número real racional.`),
    trueFalse('mat02-numeros-reais-g07', 'easy', s,
      'Os números $0{,}5$ e $\\sqrt{2}$ são ambos reais.', true,
      `0,5 é racional e √2 é irracional — os dois estão na reta real.`),
    mc4('mat02-numeros-reais-g08', 'medium', s,
      'Como se chama o conjunto dos números reais que NÃO são racionais?',
      'irracionais', 'naturais', 'inteiros', 'fracionários',
      `ℝ \\ ℚ = irracionais: dízimas não periódicas infinitas e raízes não exatas.`),
    trueFalse('mat02-numeros-reais-g09', 'medium', s,
      'Toda dízima periódica é um número real.', true,
      `Dízima periódica é racional (= fração geratriz), e todo racional é real.`),
    mc4('mat02-numeros-reais-g10', 'hard', s,
      'Qual número irracional está entre $1{,}41$ e $1{,}42$?',
      '$\\sqrt{2}$', '$1{,}415$', '$\\sqrt{3}$', '$\\frac{10}{7}$',
      `√2 ≈ 1,4142 ∈ (1,41; 1,42). 1,415 e 10/7 são racionais; √3 ≈ 1,73 está fora do intervalo.`),
  );
}

/* 6) mat02-numeros-complexos — a+bi, parte real/imaginária, i */
{
  const s = 'mat02-numeros-complexos';
  gen.push(
    trueFalse('mat02-numeros-complexos-g01', 'easy', s,
      'A unidade imaginária $i$ satisfaz $i^2 = -1$.', true,
      `É a definição de i: nenhum número real ao quadrado dá −1, então i foi criado para resolver equações como x² + 1 = 0.`),
    numeric('mat02-numeros-complexos-g02', 'easy', s,
      'Qual é a parte real de $3 + 4i$? (responda apenas com o número)',
      exact(3, 'parte real de 3+4i'),
      `Em z = a + bi, a é a parte real: Re(3 + 4i) = 3.`),
    numeric('mat02-numeros-complexos-g03', 'easy', s,
      'Qual é a parte imaginária de $3 + 4i$? (responda apenas com o número)',
      exact(4, 'parte imaginária de 3+4i'),
      `Em z = a + bi, b é a parte imaginária (número real): Im(3 + 4i) = 4.`),
    mc4('mat02-numeros-complexos-g04', 'medium', s,
      'Qual destes números é imaginário puro?',
      '$5i$', '$3$', '$3 + 4i$', '$1$',
      `Imaginário puro tem parte real zero e parte imaginária não nula: 5i = 0 + 5i. 3 e 1 são reais; 3+4i tem parte real.`),
    trueFalse('mat02-numeros-complexos-g05', 'easy', s,
      'Todo número real é também complexo.', true,
      `$\\mathbb{R}\\subset\\mathbb{C}$: todo real é complexo com parte imaginária 0 (ex.: 5 = 5 + 0i).`),
    numeric('mat02-numeros-complexos-g06', 'medium', s,
      'Qual é a parte real de $-2 - 7i$? (responda apenas com o número)',
      exact(-2, 'parte real de -2-7i'),
      `Re(−2 − 7i) = −2: o sinal faz parte do número (a = −2, b = −7).`),
    mc4('mat02-numeros-complexos-g07', 'medium', s,
      'Para $z = a + bi$, quando $z$ é um número real?',
      'quando $b = 0$', 'quando $a = 0$', 'sempre', 'nunca',
      `b = 0 elimina a parte imaginária: z = a (real). a = 0 dá imaginário puro (se b ≠ 0).`),
    trueFalse('mat02-numeros-complexos-g08', 'medium', s,
      '$\\sqrt{-4}$ é um número real.', false,
      `√(−4) = 2i (pois (2i)² = 4i² = −4): não há real ao quadrado igual a −4.`),
    mc4('mat02-numeros-complexos-g09', 'hard', s,
      'Quanto é $i^3$?',
      '$-i$', '$i$', '$1$', '$-1$',
      `i³ = i² · i = (−1) · i = −i.`),
    mc4('mat02-numeros-complexos-g10', 'medium', s,
      'O número complexo $2 + 0i$ é classificado como:',
      'real', 'imaginário puro', 'irracional', 'sem classificação',
      `Parte imaginária 0: 2 + 0i = 2, um real (todo real é complexo).`),
  );
}

/* 7) mat02-forma-algebrica-e-polar-dos-complexos — módulo e formas */
{
  const s = 'mat02-forma-algebrica-e-polar-dos-complexos';
  gen.push(
    numeric('mat02-forma-algebrica-e-polar-dos-complexos-g01', 'easy', s,
      'Qual é o módulo de $3 + 4i$? (responda apenas com o número)',
      exact(Math.round(Math.sqrt(3 * 3 + 4 * 4)), 'módulo 3+4i'),
      `|3 + 4i| = √(3² + 4²) = √(9 + 16) = √25 = 5 (tríade pitagórica 3-4-5).`),
    numeric('mat02-forma-algebrica-e-polar-dos-complexos-g02', 'easy', s,
      'Qual é o módulo de $6 + 8i$? (responda apenas com o número)',
      exact(Math.round(Math.sqrt(6 * 6 + 8 * 8)), 'módulo 6+8i'),
      `|6 + 8i| = √(36 + 64) = √100 = 10 (tríade 6-8-10, o dobro da 3-4-5).`),
    mc4('mat02-forma-algebrica-e-polar-dos-complexos-g03', 'medium', s,
      'Para $z = a + bi$, o módulo de $z$ é dado por:',
      '$\\sqrt{a^2 + b^2}$', '$a + b$', '$a^2 + b^2$', '$\\sqrt{a^2 - b^2}$',
      `|z| = √(a² + b²): distância de (a, b) à origem no plano complexo (Pitágoras).`),
    mc4('mat02-forma-algebrica-e-polar-dos-complexos-g04', 'medium', s,
      'Na forma polar $z = r(\\cos\\theta + i\\sin\\theta)$, o $r$ representa:',
      'o módulo de $z$', 'o argumento de $z$', 'a parte real de $z$', 'a parte imaginária de $z$',
      `r = |z| (distância à origem); θ é o argumento (ângulo com o eixo real positivo).`),
    numeric('mat02-forma-algebrica-e-polar-dos-complexos-g05', 'easy', s,
      'Qual é o módulo de $-3$? (responda apenas com o número)',
      exact(Math.abs(-3), 'módulo de -3'),
      `Real: |−3| = 3 (no plano complexo, −3 = −3 + 0i, distância 3 até a origem).`),
    mc4('mat02-forma-algebrica-e-polar-dos-complexos-g06', 'medium', s,
      'Qual é o argumento (em graus) de $1 + i$?',
      '$45^\\circ$', '$30^\\circ$', '$60^\\circ$', '$90^\\circ$',
      `tan θ = b/a = 1/1 → θ = 45°: ponto (1,1) na bissetriz do primeiro quadrante.`),
    trueFalse('mat02-forma-algebrica-e-polar-dos-complexos-g07', 'medium', s,
      'O módulo de um número complexo real é o seu valor absoluto.', true,
      `Para real a: |a + 0i| = √(a² + 0) = |a| — o valor absoluto de sempre.`),
    numeric('mat02-forma-algebrica-e-polar-dos-complexos-g08', 'hard', s,
      'Se $|z| = 5$ e a parte real de $z$ é $3$, quanto vale o MÓDULO da parte imaginária? (responda apenas com o número)',
      exact(Math.round(Math.sqrt(5 * 5 - 3 * 3)), 'parte imaginária com módulo 5 e real 3'),
      `5² = 3² + b² → b² = 25 − 9 = 16 → |b| = 4 (tríade 3-4-5).`),
    mc4('mat02-forma-algebrica-e-polar-dos-complexos-g09', 'hard', s,
      'A forma trigonométrica de $z$ com módulo 2 e argumento $60^\\circ$ é:',
      '$2(\\cos 60^\\circ + i\\sin 60^\\circ)$',
      '$2(\\sin 60^\\circ + i\\cos 60^\\circ)$',
      '$60(\\cos 60^\\circ + i\\sin 60^\\circ)$',
      '$2(\\cos 60^\\circ - i\\sin 60^\\circ)$',
      `z = r(cos θ + i sin θ) com r = 2 e θ = 60°: módulo fora do parênteses, cosseno com i em cima do seno.`),
    trueFalse('mat02-forma-algebrica-e-polar-dos-complexos-g10', 'hard', s,
      'Dois números complexos iguais têm o mesmo módulo e o mesmo argumento.', true,
      `Igualdade de complexos = mesma posição no plano: mesmo r (módulo) e mesmo θ (argumento, a menos de voltas completas).`),
  );
}

/* 8) mat02-operacoes-com-numeros-complexos — soma, produto, conjugado, potências de i */
{
  const s = 'mat02-operacoes-com-numeros-complexos';
  gen.push(
    mc4('mat02-operacoes-com-numeros-complexos-g01', 'easy', s,
      'Quanto é $(2 + 3i) + (1 - 4i)$?',
      '$3 - i$', '$3 + i$', '$3 + 7i$', '$1 - 12i$',
      `Some partes reais e imaginárias separadamente: (2+1) + (3−4)i = 3 − i.`),
    numeric('mat02-operacoes-com-numeros-complexos-g02', 'easy', s,
      'Quanto é $(1 + i)(1 - i)$? (responda apenas com o número)',
      exact(1 - (-1), '(1+i)(1-i) = 1 - i²'),
      `(1+i)(1−i) = 1 − i² = 1 − (−1) = 2: produto da forma (a+bi)(a−bi) = a² + b².`),
    mc4('mat02-operacoes-com-numeros-complexos-g03', 'medium', s,
      'Qual é o conjugado de $3 - 4i$?',
      '$3 + 4i$', '$-3 - 4i$', '$-3 + 4i$', '$4 - 3i$',
      `Conjugado troca o sinal da parte imaginária: conj(3 − 4i) = 3 + 4i (z·conj(z) = |z|²).`),
    numeric('mat02-operacoes-com-numeros-complexos-g04', 'medium', s,
      'Quanto é $i^{2026}$? (responda apenas com o número)',
      exact(ipowReal(2026, 'i^2026'), 'i^2026'),
      `Potências de i repetem a cada 4: i¹=i, i²=−1, i³=−i, i⁴=1. 2026 ÷ 4 dá resto 2 → i^2026 = i² = −1.`),
    numeric('mat02-operacoes-com-numeros-complexos-g05', 'medium', s,
      'Quanto é $i^{100}$? (responda apenas com o número)',
      exact(ipowReal(100, 'i^100'), 'i^100'),
      `100 é múltiplo de 4 (100 = 4 × 25): i^100 = (i⁴)^25 = 1²⁵ = 1.`),
    mc4('mat02-operacoes-com-numeros-complexos-g06', 'medium', s,
      'Quanto é $(2 + i)^2$?',
      '$3 + 4i$', '$4 + 4i$', '$3 - 4i$', '$4 + i$',
      `(2+i)² = 4 + 4i + i² = 4 + 4i − 1 = 3 + 4i (lembrando i² = −1).`),
    numeric('mat02-operacoes-com-numeros-complexos-g07', 'easy', s,
      'Quanto é $(1 + 2i) + (3 - 2i)$? (responda apenas com o número)',
      exact((1 + 3), '(1+2i)+(3-2i) parte real'),
      `Partes imaginárias se cancelam (+2i − 2i = 0): resultado 4 + 0i = 4 (real).`),
    numeric('mat02-operacoes-com-numeros-complexos-g08', 'medium', s,
      'Quanto é $i \\cdot i^3$? (responda apenas com o número)',
      exact(1, 'i·i³ = i⁴'),
      `i · i³ = i⁴ = (i²)² = (−1)² = 1.`),
    mc4('mat02-operacoes-com-numeros-complexos-g09', 'hard', s,
      'Qual é a forma algébrica de $\\dfrac{1}{i}$?',
      '$-i$', '$i$', '$1$', '$-1$',
      `Multipique por i/i: 1/i = i/i² = i/(−1) = −i.`),
    mc4('mat02-operacoes-com-numeros-complexos-g10', 'medium', s,
      'Quanto é $(3 + 2i) - (1 + 5i)$?',
      '$2 - 3i$', '$2 + 3i$', '$4 - 3i$', '$2 - 7i$',
      `(3−1) + (2−5)i = 2 − 3i: subtraia partes reais e imaginárias separadamente.`),
  );
}

export default gen;