// Gerador de questões do tema Estequiometria (11 skills, 110 questões).
// Todo gabarito numérico é calculado aqui. Uso:
//   node tools/content-generator/run.mjs tools/content-generator/qui-estequiometria.mjs content/chemistry/stoichiometria/questions/questoes.yml --write
import {
  pick,
  numeric,
  numericValue,
  decimal,
  trueFalse,
  mc4,
} from './lib.mjs';

const gen = [];

function add(skill, dados) {
  for (const q of dados) {
    const id = `${skill}-${q[1]}`;
    if (q[0] === 'tf') gen.push(trueFalse(id, q[2], skill, q[3], q[4], q[5]));
    else if (q[0] === 'num') gen.push(numeric(id, q[2], skill, q[3], q[4], q[5]));
    else if (q[0] === 'numd') gen.push(numericValue(id, q[2], skill, q[3], decimal(q[4]), q[5]));
    else gen.push(mc4(id, q[2], skill, q[3], q[4], q[5], q[6], q[7], q[8]));
  }
}

add('qui-quantidade-de-substancia', [
  ['mc4', 'g01', 'easy', '1 mol de uma substância contém:', '6,02 × 10²³ partículas', '1 grama da substância', '22,4 litros sempre', '1 × 10²³ partículas'],
  ['tf', 'g02', 'easy', 'O mol é a unidade fundamental do SI para quantidade de matéria.', true, 'Símbolo: mol; abreviatura: mol.'],
  ['num', 'g03', 'medium', 'Quantos mols há em 1,204 × 10²⁴ moléculas? (NA = 6,02 × 10²³) (responda só o número)', 2, 'n = N ÷ NA = 1,204 × 10²⁴ ÷ 6,02 × 10²³ = 2 mols.'],
  ['mc4', 'g04', 'medium', 'A massa molar da água (H = 1, O = 16) é:', '18 g/mol', '16 g/mol', '20 g/mol', '17 g/mol'],
  ['tf', 'g05', 'medium', 'A massa molar em g/mol é numericamente igual à massa molecular em u.', true, '1 mol de H₂O pesa 18 g e uma molécula pesa 18 u.'],
  ['numd', 'g06', 'medium', 'Quantas moléculas há em 2 mols de CO₂? Responda em unidades de 10²³ (ex.: 12,04)', 12.04, 'N = n × NA = 2 × 6,02 × 10²³ = 12,04 × 10²³ moléculas.'],
  ['mc4', 'g07', 'medium', 'O número de Avogadro é aproximadamente:', '6,02 × 10²³', '6,02 × 10²²', '3,01 × 10²⁴', '9,0 × 10⁹'],
  ['tf', 'g08', 'medium', '0,5 mol de água contém 3,01 × 10²³ moléculas.', true, 'N = 0,5 × 6,02 × 10²³ = 3,01 × 10²³.'],
  ['numd', 'g09', 'hard', 'Quantos mols há em 3,01 × 10²² átomos? (responda com decimal, ex.: 0,05)', 0.05, 'n = 3,01 × 10²² ÷ 6,02 × 10²³ = 0,05 mol.'],
  ['mc4', 'g10', 'hard', 'A grandeza "quantidade de matéria" (mol) serve para:', 'relacionar o mundo microscópico (partículas) com o macroscópico (gramas e litros)', 'medir temperatura', 'medir volume apenas', 'substituir a massa'],
]);

add('qui-massa-molar', [
  ['num', 'g01', 'easy', 'Uma amostra de 80 g corresponde a 2 mols de uma substância. Qual é a massa molar? (responda só o número, em g/mol)', 40, 'M = m ÷ n = 80 ÷ 2 = 40 g/mol.'],
  ['mc4', 'g02', 'easy', 'A massa molar do CO₂ (C = 12, O = 16) é:', '44 g/mol', '28 g/mol', '40 g/mol', '22 g/mol'],
  ['tf', 'g03', 'easy', 'A massa molar do O₂ é 32 g/mol.', true, 'Dois átomos de oxigênio (16 cada): 2 × 16 = 32 g/mol.'],
  ['num', 'g04', 'medium', 'Quantos gramas há em 2 mols de CO₂ (M = 44 g/mol)? (responda só o número)', 88, 'm = n × M = 2 × 44 = 88 g.'],
  ['mc4', 'g05', 'medium', 'A massa molar do NaCl (Na = 23, Cl = 35,5) é:', '58,5 g/mol', '58 g/mol', '35,5 g/mol', '23 g/mol'],
  ['tf', 'g06', 'medium', 'A massa molar do H₂SO₄ (H = 1, S = 32, O = 16) é 98 g/mol.', true, '2 × 1 + 32 + 4 × 16 = 98 g/mol.'],
  ['num', 'g07', 'medium', 'Quantos mols há em 88 g de CO₂ (M = 44 g/mol)? (responda só o número)', 2, 'n = m ÷ M = 88 ÷ 44 = 2 mols.'],
  ['mc4', 'g08', 'medium', 'Entre H₂SO₄ (98), CO₂ (44), H₂O (18) e O₂ (32), o de maior massa molar é:', 'H₂SO₄', 'CO₂', 'H₂O', 'O₂'],
  ['tf', 'g09', 'medium', 'A massa molar do CaCO₃ (Ca = 40, C = 12, O = 16) é 100 g/mol.', true, '40 + 12 + 3 × 16 = 100 g/mol.'],
  ['num', 'g10', 'hard', 'Quantos mols há em 120 g de NaOH (M = 40 g/mol)? (responda só o número)', 3, 'n = 120 ÷ 40 = 3 mols.'],
]);

add('qui-volume-molar', [
  ['mc4', 'g01', 'easy', 'No CNTP (0 °C e 1 atm), o volume molar de um gás ideal é de:', '22,4 L', '24,4 L', '11,2 L', '44,8 L'],
  ['tf', 'g02', 'easy', 'No CNTP, 1 mol de qualquer gás ideal ocupa o mesmo volume.', true, 'Lei de Avogadro: volumes iguais contêm iguais números de moléculas.'],
  ['numd', 'g03', 'medium', 'Que volume 2 mols de um gás ocupam no CNTP? Responda em litros (ex.: 44,8)', 44.8, 'V = n × 22,4 = 2 × 22,4 = 44,8 L.'],
  ['numd', 'g04', 'medium', 'Que volume 0,5 mol de um gás ocupa no CNTP? Responda em litros (ex.: 11,2)', 11.2, 'V = 0,5 × 22,4 = 11,2 L.'],
  ['mc4', 'g05', 'medium', 'As condições do CNTP são:', '0 °C e 1 atm', '25 °C e 1 atm', '0 °C e 2 atm', '25 °C e 2 atm'],
  ['tf', 'g06', 'medium', 'O volume molar de um gás depende da temperatura e da pressão.', true, 'Gas mais quente ou menos pressurizado ocupa mais volume.'],
  ['mc4', 'g07', 'medium', '8 g de O₂ (M = 32 g/mol) ocupam no CNTP:', '5,6 L', '22,4 L', '11,2 L', '32 L'],
  ['tf', 'g08', 'medium', '11,2 L no CNTP correspondem a 0,5 mol de gás.', true, 'n = 11,2 ÷ 22,4 = 0,5 mol.'],
  ['mc4', 'g09', 'hard', 'Qual amostra ocupa o maior volume no CNTP?', '2 mols de gás', '1 mol de gás', '0,5 mol de gás', 'todas ocupam o mesmo'],
  ['numd', 'g10', 'hard', 'Que volume 3 mols de gás ocupam no CNTP? Responda em litros (ex.: 67,2)', 67.2, 'V = 3 × 22,4 = 67,2 L.'],
]);

add('qui-estequiometria', [
  ['mc4', 'g01', 'easy', 'Numa equação química balanceada, os coeficientes indicam:', 'razões em mols (e moléculas)', 'razões em massas', 'razões em volumes de qualquer substância', 'números arbitrários'],
  ['tf', 'g02', 'easy', 'Na reação 2H₂ + O₂ → 2H₂O, 2 mols de H₂ reagem com 1 mol de O₂.', true, 'A razão entre os coeficientes é 2:1 para os reagentes e 2 para o produto.'],
  ['num', 'g03', 'medium', 'Na reação CH₄ + 2O₂ → CO₂ + 2H₂O, quantos mols de O₂ são necessários para 3 mols de CH₄? (responda só o número)', 6, 'Razão 1:2: 3 × 2 = 6 mols de O₂.'],
  ['tf', 'g04', 'medium', 'Nas reações químicas, a massa total é conservada.', true, 'Lei de Lavoisier: os átomos são reorganizados, não criados nem destruídos.'],
  ['num', 'g05', 'medium', 'Na reação C₃H₈ + 5O₂ → 3CO₂ + 4H₂O, quantos mols de CO₂ se formam a partir de 3 mols de C₃H₈? (responda só o número)', 9, 'Razão 1:3: 3 × 3 = 9 mols de CO₂.'],
  ['tf', 'g06', 'medium', 'Na reação N₂ + 3H₂ → 2NH₃, 3 mols de H₂ produzem 2 mols de NH₃.', true, 'Razão 3:2 entre H₂ e NH₃.'],
  ['mc4', 'g07', 'medium', 'Na reação Zn + 2HCl → ZnCl₂ + H₂, 4 mols de HCl produzem:', '2 mols de H₂', '4 mols de H₂', '1 mol de H₂', '8 mols de H₂'],
  ['tf', 'g08', 'medium', 'A estequiometria permite calcular quanto reagente é necessário e quanto produto se forma.', true, 'A equação balanceada é a "receita" da reação.'],
  ['num', 'g09', 'hard', 'Na reação 2Al + 3Cl₂ → 2AlCl₃, quantos mols de Cl₂ reagem com 4 mols de Al? (responda só o número)', 6, 'Razão 2:3: 4 × 3 ÷ 2 = 6 mols de Cl₂.'],
  ['mc4', 'g10', 'hard', 'Na reação CH₄ + 2O₂ → CO₂ + 2H₂O, a razão entre mols de CH₄ e de H₂O é:', '1:2', '2:1', '1:1', '1:4'],
]);

add('qui-calculos-estequimetricos', [
  ['mc4', 'g01', 'medium', 'O roteiro geral de cálculo estequiométrico é:', 'massa → mols → razão da equação → mols pedido → massa (ou volume) pedida', 'massa → volume → temperatura', 'mols → pressão → massa', 'volume → massa diretamente'],
  ['tf', 'g02', 'medium', 'Na reação 2H₂ + O₂ → 2H₂O, 4 g de H₂ reagem com 32 g de O₂.', true, '2 mols (4 g) de H₂ com 1 mol (32 g) de O₂.'],
  ['num', 'g03', 'medium', 'Na combustão do CH₄ (M = 16 g/mol), quantos mols de CO₂ se formam a partir de 16 g de CH₄? (responda só o número)', 1, 'n(CH₄) = 16 ÷ 16 = 1 mol; razão 1:1: 1 mol de CO₂.'],
  ['num', 'g04', 'medium', 'Na combustão do CH₄, quantos gramas de H₂O se formam a partir de 16 g de CH₄? (M(H₂O) = 18 g/mol) (responda só o número)', 36, '1 mol de CH₄ gera 2 mols de H₂O: 2 × 18 = 36 g.'],
  ['mc4', 'g05', 'medium', 'Na reação CH₄ + 2O₂ → CO₂ + 2H₂O, a massa de O₂ que reage com 16 g de CH₄ é:', '64 g', '32 g', '16 g', '44 g'],
  ['num', 'g06', 'medium', 'Quantos gramas de CO₂ se formam na combustão de 8 g de CH₄ (M = 16 g/mol)? (M(CO₂) = 44 g/mol) (responda só o número)', 22, 'n(CH₄) = 0,5 mol → 0,5 mol de CO₂ → 0,5 × 44 = 22 g.'],
  ['tf', 'g07', 'medium', 'A massa total dos produtos é igual à massa total dos reagentes que reagiram.', true, 'Conservação de massa nas reações balanceadas.'],
  ['mc4', 'g08', 'medium', 'No H₂SO₄ + 2NaOH → Na₂SO₄ + 2H₂O, quantos mols de NaOH neutralizam 0,5 mol de H₂SO₄?', '1 mol', '0,5 mol', '2 mols', '0,25 mol'],
  ['num', 'g09', 'hard', 'Quantos gramas de NaOH (M = 40 g/mol) neutralizam 0,5 mol de H₂SO₄? (responda só o número)', 40, 'Razão 1:2: 0,5 × 2 = 1 mol de NaOH → 40 g.'],
  ['num', 'g10', 'hard', 'Na reação 2Na + Cl₂ → 2NaCl, quantos gramas de NaCl (M = 58,5 g/mol) se formam com 2 mols de Na? (responda só o número)', 117, 'Razão 1:1: 2 mols de NaCl → 2 × 58,5 = 117 g.'],
]);

add('qui-reactivo-limitante', [
  ['mc4', 'g01', 'medium', 'O reagente limitante é:', 'o que é consumido primeiro e limita a quantidade de produto', 'o que sobra ao final', 'o mais caro', 'o mais reativo'],
  ['tf', 'g02', 'medium', 'O reagente em excesso sobra após o fim da reação.', true, 'Só o limitante é totalmente consumido.'],
  ['num', 'g03', 'medium', 'Na reação 2H₂ + O₂ → 2H₂O, com 3 mols de H₂ e 1 mol de O₂, quantos mols de H₂O se formam? (responda só o número)', 2, 'O O₂ é limitante (precisaria de 2 mols de O₂): 2 × 1 = 2 mols de H₂O.'],
  ['mc4', 'g04', 'medium', 'Para achar o limitante, divide-se:', 'a quantidade disponível de cada reagente pelo seu coeficiente', 'a massa pela molar massa', 'o produto pela soma', 'o excesso pelo limitante'],
  ['tf', 'g05', 'medium', 'O rendimento teórico é calculado a partir do reagente limitante.', true, 'O limitante define o máximo produzível.'],
  ['num', 'g06', 'medium', 'Na reação 2H₂ + O₂ → 2H₂O, com 10 mols de H₂ e 4 mols de O₂, quantos mols de H₂O se formam? (responda só o número)', 8, 'O O₂ é limitante (precisaria de 8 mols de H₂, e há 10): 2 × 4 = 8 mols.'],
  ['mc4', 'g07', 'medium', 'Na indústria, usa-se frequentemente o reagente mais barato em:', 'excesso, para consumir totalmente o mais caro', 'excesso, para consumir o mais barato', 'pouca quantidade', 'estado sólido'],
  ['tf', 'g08', 'medium', 'O reagente limitante determina a quantidade máxima de produto.', true, 'Sem ele a reação para, por definição.'],
  ['num', 'g09', 'hard', 'Na reação N₂ + 3H₂ → 2NH₃, com 2 mols de N₂ e 3 mols de H₂, quantos mols de NH₃ se formam? (responda só o número)', 2, 'O H₂ é limitante: 3 ÷ 3 × 2 = 2 mols de NH₃.'],
  ['mc4', 'g10', 'hard', 'Com 5 mols de H₂ e 1 mol de O₂ (2H₂ + O₂ → 2H₂O), o reagente limitante é:', 'o O₂', 'o H₂', 'nenhum; as quantidades são estequiométricas', 'os dois'],
]);

add('qui-pureza', [
  ['mc4', 'g01', 'medium', 'O teor (pureza) de uma amostra é:', 'a porcentagem da amostra que corresponde à substância de interesse', 'a massa total da amostra', 'a quantidade de impurezas puras', 'o volume da amostra'],
  ['tf', 'g02', 'medium', 'Em cálculos estequiométricos, usa-se a massa da substância pura, não a massa da amostra impura.', true, 'Impurezas não entram na reação (no modelo simples).'],
  ['num', 'g03', 'medium', 'Uma amostra de 50 g com pureza de 80% contém quantos gramas de substância pura? (responda só o número)', 40, 'massa pura = 50 × 80 ÷ 100 = 40 g.'],
  ['mc4', 'g04', 'medium', 'Um minério de 60% de hematita com 100 g contém:', '60 g de hematita', '40 g de hematita', '100 g de hematita', '6 g de hematita'],
  ['tf', 'g05', 'medium', 'Amostra 100% pura contém somente a substância de interesse.', true, 'Nenhuma impureza: todo o peso é da substância.'],
  ['num', 'g06', 'medium', 'Quantos gramas de amostra com 90% de pureza são necessários para obter 45 g de substância pura? (responda só o número)', 50, 'amostra = 45 ÷ 0,9 = 50 g.'],
  ['mc4', 'g07', 'medium', 'Em uma amostra comercial de calcário, a rocha estéril misturada à substância de interesse é chamada de:', 'ganga', 'escória', 'ligante', 'fundente'],
  ['tf', 'g08', 'medium', 'O teor percentual relaciona a massa da substância pura com a massa total da amostra.', true, 'teor (%) = 100 × massa pura ÷ massa da amostra.'],
  ['numd', 'g09', 'hard', 'Uma amostra de 20 g de calcário com 50% de pureza contém quantos mols de CaCO₃ (M = 100 g/mol)? (ex.: 0,1)', 0.1, 'massa pura = 10 g; n = 10 ÷ 100 = 0,1 mol.'],
  ['mc4', 'g10', 'hard', 'Uma amostra impura de 10 g com 70% de CaCO₃ reage com excesso de HCl. Quantos gramas de CaCO₃ puro reagem? (M = 100 g/mol)', '7 g', '10 g', '3 g', '70 g'],
]);

add('qui-rendimento', [
  ['mc4', 'g01', 'medium', 'O rendimento de uma reação é:', 'a razão entre a massa obtida (real) e a teórica, vezes 100', 'a massa teórica menos a real', 'a pureza da amostra', 'a massa do reagente limitante'],
  ['tf', 'g02', 'medium', 'O rendimento real costuma ser menor que o teórico.', true, 'Perdas em reações paralelas, separação e purificação.'],
  ['num', 'g03', 'medium', 'Rendimento teórico de 20 g e obtidos 15 g. Qual é o rendimento, em %? (responda só o número)', 75, 'rendimento = 100 × 15 ÷ 20 = 75%.'],
  ['mc4', 'g04', 'medium', 'São causas de rendimento abaixo de 100%:', 'reações paralelas e perdas na purificação', 'o uso do reagente limitante', 'a equação balanceada', 'a lei de Lavoisier'],
  ['tf', 'g05', 'medium', 'Rendimento de 100% significa que todo o reagente limitante virou produto.', true, 'Na prática, atingir 100% é raro em sínteses reais.'],
  ['num', 'g06', 'medium', 'Com rendimento de 80%, de um teórico de 50 g, quantos gramas são obtidos na prática? (responda só o número)', 40, 'real = 50 × 80 ÷ 100 = 40 g.'],
  ['mc4', 'g07', 'medium', 'Um processo industrial é mais vantajoso quando reúne:', 'alto rendimento e baixo custo', 'baixo rendimento e alto custo', 'rendimento qualquer e custo alto', 'alto custo e baixo rendimento'],
  ['tf', 'g08', 'medium', 'Impurezas e reações secundárias reduzem o rendimento.', true, 'Parte do reagente vai para outros caminhos ou fica retida.'],
  ['num', 'g09', 'hard', 'Obtiveram-se 18 g com rendimento de 90%. Qual era o rendimento teórico? (responda só o número)', 20, 'teórico = 18 ÷ 0,9 = 20 g.'],
  ['mc4', 'g10', 'hard', 'Com 40% de rendimento, de um teórico de 500 g, obtêm-se:', '200 g', '40 g', '400 g', '120 g'],
]);

add('qui-estequiometria-de-gases', [
  ['tf', 'g01', 'medium', 'Nas mesmas condições de temperatura e pressão, volumes iguais de gases contêm iguais números de mols.', true, 'Lei de Avogadro aplicada às relações de volumes.'],
  ['mc4', 'g02', 'medium', 'Em reações entre gases nas mesmas condições, os coeficientes da equação podem ser lidos como:', 'razões de volumes', 'razões de massas', 'razões de densidades', 'razões de temperaturas'],
  ['num', 'g03', 'medium', 'Na reação 2H₂(g) + O₂(g) → 2H₂O(g), 10 L de H₂ reagem com quantos litros de O₂? (responda só o número)', 5, 'Razão 2:1: 10 ÷ 2 = 5 L de O₂.'],
  ['tf', 'g04', 'medium', 'As razões de volume valem apenas para gases medidos nas mesmas condições.', true, 'Temperatura e pressão iguais para todos os volumes comparados.'],
  ['num', 'g05', 'medium', 'Na reação N₂(g) + 3H₂(g) → 2NH₃(g), 9 L de H₂ produzem quantos litros de NH₃? (responda só o número)', 6, 'Razão 3:2: 9 × 2 ÷ 3 = 6 L de NH₃.'],
  ['mc4', 'g06', 'medium', 'Na reação 2CO(g) + O₂(g) → 2CO₂(g), 10 L de CO produzem:', '10 L de CO₂', '5 L de CO₂', '20 L de CO₂', '2,5 L de CO₂'],
  ['num', 'g07', 'medium', 'Na reação 2CO(g) + O₂(g) → 2CO₂(g), 10 L de CO consomem quantos litros de O₂? (responda só o número)', 5, 'Razão 2:1: 10 ÷ 2 = 5 L de O₂.'],
  ['tf', 'g08', 'medium', 'Na estequiometria de gases, pode-se trabalhar diretamente com litros, sem passar por mols.', true, 'Desde que todos os gases estejam nas mesmas condições.'],
  ['num', 'g09', 'hard', 'Na reação 2H₂(g) + O₂(g) → 2H₂O(g), 6 L de O₂ consomem quantos litros de H₂? (responda só o número)', 12, 'Razão O₂:H₂ = 1:2: 6 × 2 = 12 L de H₂.'],
  ['mc4', 'g10', 'hard', 'No CNTP, 22,4 L de O₂ reagem com H₂ (2H₂ + O₂ → 2H₂O). O volume de H₂ necessário é:', '44,8 L', '22,4 L', '11,2 L', '89,6 L'],
]);

add('qui-composicao-percentual', [
  ['tf', 'g01', 'medium', 'A soma das porcentagens de todos os elementos de um composto é 100%.', true, 'Cada elemento contribui com sua parcela da massa total.'],
  ['num', 'g02', 'medium', 'Qual é a porcentagem de cálcio no CaCO₃ (Ca = 40, C = 12, O = 16; M = 100)? (responda só o número)', 40, '%Ca = 100 × 40 ÷ 100 = 40%.'],
  ['num', 'g03', 'medium', 'Qual é a porcentagem de oxigênio no CaCO₃ (M = 100)? (responda só o número)', 48, '%O = 100 × 48 ÷ 100 = 48%.'],
  ['mc4', 'g04', 'medium', 'A composição percentual de um composto:', 'é fixa, característica da substância (lei das proporções definidas)', 'varia com a amostra', 'depende da temperatura', 'depende da pressão'],
  ['num', 'g05', 'medium', 'Qual é a porcentagem de magnésio no MgO (Mg = 24, O = 16; M = 40)? (responda só o número)', 60, '%Mg = 100 × 24 ÷ 40 = 60%.'],
  ['tf', 'g06', 'medium', 'A massa de um elemento numa amostra é a massa total vezes a porcentagem do elemento.', true, 'Ex.: 200 g de MgO (60% Mg) têm 120 g de magnésio.'],
  ['num', 'g07', 'medium', 'Quantos gramas de oxigênio há em 200 g de MgO (40% de O)? (responda só o número)', 80, 'massa de O = 200 × 40 ÷ 100 = 80 g.'],
  ['num', 'g08', 'medium', 'Qual é a porcentagem de ferro no Fe₂O₃ (Fe = 56, O = 16; M = 160)? (responda só o número)', 70, '%Fe = 100 × 112 ÷ 160 = 70%.'],
  ['mc4', 'g09', 'hard', 'A composição percentual é usada na química para:', 'determinar fórmulas mínimas e identificar substâncias', 'medir o pH', 'calcular o volume molar', 'equilibrar equações térmicas'],
  ['tf', 'g10', 'hard', 'No CaCO₃, a porcentagem de carbono é 12%.', true, '%C = 100 × 12 ÷ 100 = 12%.'],
]);

add('qui-formula-minima', [
  ['mc4', 'g01', 'medium', 'A fórmula mínima é:', 'a que mostra a menor proporção inteira de átomos', 'a molecular real sempre', 'a fórmula do sal', 'a fórmula do solvente'],
  ['tf', 'g02', 'medium', 'A glicose tem fórmula molecular C₆H₁₂O₆ e fórmula mínima CH₂O.', true, 'Razão 6:12:6 simplifica para 1:2:1.'],
  ['mc4', 'g03', 'medium', 'O benzeno (C₆H₆) tem fórmula mínima:', 'CH', 'C₆H₆', 'CH₂', 'C₂H₂'],
  ['tf', 'g04', 'medium', 'A fórmula molecular é um número inteiro vezes a fórmula mínima.', true, 'F molecular = n × F mínima.'],
  ['num', 'g05', 'medium', 'Fórmula mínima CH₂O (massa 30 g/mol); fórmula molecular de massa 180 g/mol. Qual é n? (responda só o número)', 6, 'n = 180 ÷ 30 = 6: molecular C₆H₁₂O₆.'],
  ['mc4', 'g06', 'medium', 'O peróxido de hidrogênio (H₂O₂) tem fórmula mínima:', 'HO', 'H₂O₂', 'H₂O', 'HO₂'],
  ['mc4', 'g07', 'medium', 'Para determinar a fórmula mínima a partir das porcentagens, o roteiro é:', 'porcentagens → massas → mols → dividir pelo menor → razão inteira', 'massas → volumes → temperaturas', 'mols → pressões → massas', 'porcentagens → volumes diretamente'],
  ['num', 'g08', 'medium', 'Fórmula mínima CH₂ (massa 14 g/mol); molecular de massa 56 g/mol. Qual é n? (responda só o número)', 4, 'n = 56 ÷ 14 = 4: molecular C₄H₈.'],
  ['tf', 'g09', 'hard', 'A fórmula molecular indica o número real de átomos de cada elemento na molécula.', true, 'A fórmula mínima só dá a proporção mais simples.'],
  ['mc4', 'g10', 'hard', 'O ácido acético (C₂H₄O₂) tem fórmula mínima:', 'CH₂O', 'C₂H₄O₂', 'CHO', 'C₂H₄O'],
]);

export default gen;