// Gerador de questões do tema Soluções (8 skills, 80 questões).
// Todo gabarito numérico é calculado aqui. Uso:
//   node tools/content-generator/run.mjs tools/content-generator/qui-solucoes.mjs content/chemistry/solucoes/questions/questoes.yml --write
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

add('qui-conceito-solucao', [
  ['mc4', 'g01', 'easy', 'Em uma solução de água com sal, o soluto é:', 'o sal', 'a água', 'a solução', 'o recipiente'],
  ['tf', 'g02', 'easy', 'Solução é uma mistura homogênea.', true, 'Aspecto e composição uniformes em toda a amostra.'],
  ['mc4', 'g03', 'easy', 'Em uma solução de água com sal, o solvente é:', 'a água', 'o sal', 'o álcool', 'o açúcar'],
  ['tf', 'g04', 'easy', 'Soluções podem existir nos três estados físicos.', true, 'Ar (gasosa), água com sal (líquida) e bronze (sólida).'],
  ['mc4', 'g05', 'medium', 'É exemplo de solução gasosa:', 'o ar', 'água com sal', 'bronze', 'açúcar com água'],
  ['num', 'g06', 'easy', 'Uma solução é preparada com 20 g de soluto e 80 g de solvente. Qual é a massa da solução, em gramas? (responda só o número)', 100, 'massa da solução = soluto + solvente = 20 + 80 = 100 g.'],
  ['mc4', 'g07', 'medium', 'Em uma dissolução de álcool em água (álcool em minoria), o solvente é:', 'a água', 'o álcool', 'os dois', 'nenhum'],
  ['tf', 'g08', 'medium', 'Homogêneo significa que não é possível distinguir os componentes a olho nu.', true, 'Uma só fase visível em toda a amostra.'],
  ['mc4', 'g09', 'medium', 'O bronze (cobre e zinco) é classificado como:', 'solução sólida (liga metálica)', 'mistura heterogênea', 'composto', 'elemento puro'],
  ['tf', 'g10', 'hard', 'Em solução, o soluto se distribui uniformemente entre as partículas do solvente.', true, 'Por isso qualquer amostra da solução tem a mesma concentração.'],
]);

const sol = pick([[50, 200, 100], [40, 250, 100], [30, 200, 60], [60, 100, 60], [25, 400, 100], [80, 100, 80]]);
add('qui-solubilidade', [
  ['mc4', 'g01', 'easy', 'Uma solução saturada é aquela que:', 'contém a quantidade máxima de soluto dissolvido naquela temperatura', 'é muito concentrada', 'está aquecida', 'não tem solvente'],
  ['tf', 'g02', 'easy', 'Para a maioria dos sólidos, a solubilidade aumenta com a temperatura.', true, 'Água mais quente dissolve mais açúcar, por exemplo.'],
  ['mc4', 'g03', 'medium', 'Um ponto acima da curva de solubilidade representa uma solução:', 'supersaturada', 'saturada', 'insaturada', 'impossível'],
  ['tf', 'g04', 'medium', 'Para gases em líquido, a solubilidade aumenta com a pressão e diminui com a temperatura.', true, 'Refrigerante com gás sob pressão; água quente perde gás.'],
  ['mc4', 'g05', 'medium', 'Pela regra "semelhante dissuelve semelhante", o iodo dissolve melhor em:', 'hexano (apolar)', 'água', 'água salgada', 'solução aquosa de sal'],
  ['num', 'g06', 'medium', `A solubilidade de uma substância é de ${sol[0]} g por 100 g de água. Em ${sol[1]} g de água, quantos gramas no máximo se dissolvem? (responda só o número)`, sol[2], `máximo = ${sol[0]} × ${sol[1]} ÷ 100 = ${sol[2]} g.`],
  ['mc4', 'g07', 'medium', 'Uma solução supersaturada costuma ser obtida:', 'saturando em alta temperatura e resfriando com cuidado', 'esfriando de repente com agitação', 'adicionando mais solvente', 'evaporando todo o solvente'],
  ['tf', 'g08', 'medium', 'Agitar acelera a dissolução, mas não altera a solubilidade.', true, 'Solubilidade depende de natureza do soluto, do solvente e da temperatura.'],
  ['mc4', 'g09', 'medium', 'A água com gás é engarrafada sob pressão porque:', 'a solubilidade do gás aumenta com a pressão', 'o gás reage com o plástico', 'para resfriar a água', 'para matar bactérias'],
  ['tf', 'g10', 'hard', 'Uma solução insaturada ainda pode dissolver mais soluto.', true, 'Faltou soluto para atingir a saturação naquela temperatura.'],
]);

const conc = pick([[20, 100, 20], [15, 60, 25], [10, 50, 20], [30, 120, 25], [25, 100, 25], [40, 160, 25]]);
add('qui-concentracao-comum', [
  ['mc4', 'g01', 'easy', 'A concentração em % (m/m) é:', 'massa do soluto sobre massa da solução, vezes 100', 'volume do soluto sobre volume da solução', 'massa do soluto sobre volume da solução', 'mols de soluto por litro'],
  ['tf', 'g02', 'easy', 'A % (m/v) usa massa do soluto e volume da solução.', true, 'Gramas de soluto por 100 mL de solução.'],
  ['mc4', 'g03', 'easy', 'A % (v/v) é usada quando:', 'o soluto é líquido, como álcool em água', 'o soluto é sólido', 'o soluto é sempre gasoso', 'o soluto é um sal'],
  ['num', 'g04', 'medium', `Uma solução tem ${conc[0]} g de soluto em ${conc[1]} g de solução. Qual é a % (m/m)? (responda só o número)`, conc[2], `% (m/m) = 100 × ${conc[0]} ÷ ${conc[1]} = ${conc[2]}%.`],
  ['mc4', 'g05', 'medium', 'Uma solução 10% (m/v) de glicose significa:', '10 g de glicose em 100 mL de solução', '10 g de glicose em 100 mL de água', '10 mL de glicose em 100 g de solução', '10 kg em 100 L'],
  ['tf', 'g06', 'medium', 'Em 100 g de uma solução 25% (m/m), há 25 g de soluto.', true, 'A cada 100 g de solução, 25 g de soluto e 75 g de solvente.'],
  ['num', 'g07', 'medium', 'Dissolvem-se 20 g de NaCl em 180 g de água. Qual é a % (m/m) da solução? (responda só o número)', 10, 'solução = 20 + 180 = 200 g; % = 100 × 20 ÷ 200 = 10%.'],
  ['mc4', 'g08', 'medium', 'Uma solução "1 mol/L" está expressa em:', 'concentração molar', '% (m/m)', '% (v/v)', 'g/L'],
  ['tf', 'g09', 'medium', 'Concentração expressa a quantidade de soluto numa determinada quantidade de solução.', true, 'Pode ser em % (m/m), % (m/v), % (v/v) ou mol/L.'],
  ['mc4', 'g10', 'hard', 'Uma solução mais concentrada é a que tem:', 'mais soluto por unidade de solução', 'mais solvente', 'temperatura maior', 'massa total maior'],
]);

add('qui-concentracao-molar', [
  ['mc4', 'g01', 'easy', 'A concentração molar C é igual a:', 'n ÷ V (mols de soluto por litro de solução)', 'm ÷ V', 'V ÷ n', 'n × M'],
  ['tf', 'g02', 'easy', '1 mol de uma substância contém 6,02 × 10²³ partículas.', true, 'Número de Avogadro: átomos, moléculas ou íons.'],
  ['num', 'g03', 'medium', 'Quantos mols há em 80 g de NaOH (massa molar 40 g/mol)? (responda só o número)', 2, 'n = m ÷ M = 80 ÷ 40 = 2 mols.'],
  ['numd', 'g04', 'medium', 'Dissolvem-se 8 g de NaOH (M = 40 g/mol) e completa-se para 0,5 L. Qual é a concentração molar? (ex.: 0,4)', 0.4, 'n = 8 ÷ 40 = 0,2 mol; C = 0,2 ÷ 0,5 = 0,4 mol/L.'],
  ['mc4', 'g05', 'medium', 'A massa molar do NaOH (Na = 23, O = 16, H = 1) é:', '40 g/mol', '23 g/mol', '56 g/mol', '17 g/mol'],
  ['tf', 'g06', 'medium', 'Para preparar uma solução em frasco volumétrico, completa-se com solvente até o volume final da solução.', true, 'O volume é da solução, não do solvente adicionado.'],
  ['num', 'g07', 'medium', 'Quantos gramas de NaOH (M = 40 g/mol) são necessários para 500 mL de solução 0,5 mol/L? (responda só o número)', 10, 'n = 0,5 × 0,5 = 0,25 mol; m = 0,25 × 40 = 10 g.'],
  ['mc4', 'g08', 'medium', 'Uma solução 0,5 mol/L contém:', '0,5 mol de soluto por litro de solução', '0,5 g por litro', '0,5 mol por 100 mL', '50 g por litro'],
  ['tf', 'g09', 'medium', 'Diluir uma solução não altera o número de mols de soluto.', true, 'Só o volume muda; a quantidade de soluto é a mesma.'],
  ['num', 'g10', 'hard', 'Quantos mL de uma solução 2 mol/L são necessários para fornecer 0,1 mol de soluto? (responda só o número)', 50, 'V = n ÷ C = 0,1 ÷ 2 = 0,05 L = 50 mL.'],
]);

add('qui-diluicao', [
  ['mc4', 'g01', 'easy', 'Diluir uma solução significa:', 'adicionar solvente, diminuindo a concentração', 'adicionar soluto', 'aquecer a solução', 'evaporar o solvente'],
  ['tf', 'g02', 'easy', 'A relação C₁V₁ = C₂V₂ liga os estados antes e depois da diluição.', true, 'O número de mols é conservado na diluição.'],
  ['numd', 'g03', 'medium', 'Dilui-se 0,5 L de solução 2 mol/L para o volume de 1 L. Qual é a nova concentração? (ex.: 1)', 1, 'C₂ = C₁V₁ ÷ V₂ = 2 × 0,5 ÷ 1 = 1 mol/L.'],
  ['mc4', 'g04', 'medium', 'Diluir 10 mL de solução para 100 mL reduz a concentração para:', 'um décimo da original', 'dez vezes', 'a metade', 'o mesmo valor'],
  ['tf', 'g05', 'medium', 'Na diluição, o número de mols de soluto é conservado.', true, 'Apenas o volume de solução aumenta.'],
  ['numd', 'g06', 'medium', 'Diluem-se 50 mL de solução 2 mol/L para 250 mL. Qual é a nova concentração, em mol/L? (ex.: 0,4)', 0.4, 'C₂ = 2 × 50 ÷ 250 = 0,4 mol/L.'],
  ['mc4', 'g07', 'medium', 'De uma solução 2 mol/L, quantos mL são necessários para preparar 500 mL de solução 0,5 mol/L?', '125 mL', '250 mL', '50 mL', '500 mL'],
  ['tf', 'g08', 'medium', 'Ao diluir, adiciona-se solvente até o novo volume final.', true, 'Usa-se pipeta para a alíquota e balão volumétrico para completar.'],
  ['mc4', 'g09', 'hard', 'Uma diluição "1 para 10" significa:', '1 volume de solução completa-se com solvente até 10 volumes', '10 volumes de solução para 1 de solvente', 'volumes iguais misturados', '1 g de soluto para 10 g de solvente'],
  ['num', 'g10', 'hard', 'Tomam-se 100 mL de solução 1 mol/L e completa-se para 400 mL. Quantos mL de solvente foram adicionados? (responda só o número)', 300, 'Volume final = 1 × 100 ÷ 0,25 = 400 mL; solvente = 400 − 100 = 300 mL.'],
]);

add('qui-mistura-de-solucoes', [
  ['mc4', 'g01', 'medium', 'Misturam-se 1 L de solução 1 mol/L com 1 L de solução 2 mol/L. A concentração da mistura é:', '1,5 mol/L', '3 mol/L', '1 mol/L', '2 mol/L'],
  ['tf', 'g02', 'easy', 'A concentração da mistura é Cmix = (C₁V₁ + C₂V₂) ÷ (V₁ + V₂).', true, 'Mols totais sobre volume total.'],
  ['numd', 'g03', 'medium', 'Misturam-se 1 L de solução 1 mol/L com 1 L de solução 2 mol/L. Qual é a concentração da mistura, em mol/L? (ex.: 1,5)', 1.5, 'Cmix = (1 × 1 + 2 × 1) ÷ 2 = 1,5 mol/L.'],
  ['mc4', 'g04', 'medium', 'Misturam-se volumes iguais da mesma solução. A concentração resultante é:', 'a mesma da solução original', 'o dobro', 'a metade', 'zero'],
  ['tf', 'g05', 'medium', 'Ao misturar soluções, os volumes são aproximadamente aditivos.', true, 'Despreza-se a variação de volume da mistura.'],
  ['numd', 'g06', 'medium', 'Misturam-se 200 mL de solução 0,5 mol/L com 300 mL de solução 1 mol/L. Quantos mols de soluto há na mistura? (ex.: 0,4)', 0.4, 'n = 0,5 × 0,2 + 1 × 0,3 = 0,1 + 0,3 = 0,4 mol.'],
  ['mc4', 'g07', 'medium', 'Misturam-se 50 g de solução 10% com 50 g de solução 20%. A % (m/m) da mistura é:', '15%', '30%', '5%', '25%'],
  ['tf', 'g08', 'medium', 'Na mistura de soluções do mesmo soluto, a massa total é conservada.', true, 'Massa da mistura = soma das massas.'],
  ['mc4', 'g09', 'medium', 'Misturam-se 100 g de água com 100 g de solução 20%. A % (m/m) resultante é:', '10%', '20%', '40%', '5%'],
  ['tf', 'g10', 'hard', 'A concentração da mistura fica entre as concentrações das soluções misturadas.', true, 'Média ponderada: sempre entre os valores extremos.'],
]);

add('qui-coligativas', [
  ['mc4', 'g01', 'easy', 'As propriedades coligativas dependem:', 'apenas do número de partículas de soluto', 'da natureza do soluto', 'da cor da solução', 'do volume do solvente apenas'],
  ['tf', 'g02', 'easy', 'Adicionar soluto não volátil a um solvente eleva o ponto de ebulição.', true, 'Ebulioscopia: o solvente precisa de mais temperatura para vaporizar.'],
  ['mc4', 'g03', 'easy', 'Espalhar sal em ruas geladas serve para:', 'diminuir o ponto de congelamento da água', 'aumentar o ponto de ebulição', 'eliminar a gravidade', 'aumentar a densidade do gelo'],
  ['tf', 'g04', 'medium', 'Osmose é a passagem de solvente através de membrana semipermeável do meio menos concentrado para o mais concentrado.', true, 'Tenta igualar as concentrações dos dois lados.'],
  ['mc4', 'g05', 'medium', 'Uma hemácia colocada em água pura:', 'incha e pode lisar (hemólise)', 'murcha', 'não sofre mudança', 'congela'],
  ['numd', 'g06', 'medium', 'Usando Kb = 0,5 °C·kg/mol para a água, 1 mol de soluto não volátil em 1 kg de água eleva o ponto de ebulição em quantos °C? (ex.: 0,5)', 0.5, 'ΔTb = Kb × m = 0,5 × 1 = 0,5 °C.'],
  ['tf', 'g07', 'medium', 'Em meio hipertônico, a célula perde água por osmose e murcha.', true, 'A água sai da célula (meio mais diluído) para o meio externo (mais concentrado).'],
  ['mc4', 'g08', 'medium', 'Soluções isostônicas (isotônicas) têm:', 'a mesma pressão osmótica', 'a mesma cor', 'o mesmo volume', 'a mesma massa'],
  ['mc4', 'g09', 'medium', 'A água do mar é inadequada para regar a maioria das plantas porque é:', 'hipertônica em relação às células das plantas', 'gelada', 'viscosa', 'colorida'],
  ['tf', 'g10', 'hard', 'A pressão de vapor do solvente diminui quando se adiciona soluto não volátil.', true, 'Menos moléculas de solvente na superfície vaporizam: lei de Raoult.'],
]);

add('qui-problemas-concentracao', [
  ['numd', 'g01', 'medium', 'Dissolvem-se 20 g de NaOH (M = 40 g/mol) e completa-se para 0,5 L. Qual é a concentração molar? (ex.: 1)', 1, 'n = 20 ÷ 40 = 0,5 mol; C = 0,5 ÷ 0,5 = 1 mol/L.'],
  ['num', 'g02', 'medium', 'Quantos gramas de NaOH (M = 40 g/mol) são necessários para 250 mL de solução 0,5 mol/L? (responda só o número)', 5, 'n = 0,5 × 0,25 = 0,125 mol; m = 0,125 × 40 = 5 g.'],
  ['mc4', 'g03', 'medium', 'Em quantos gramas de solução 20% (m/m) há 30 g de soluto?', '150 g', '100 g', '200 g', '600 g'],
  ['num', 'g04', 'medium', 'Quantos gramas de soluto há em 250 g de solução 16% (m/m)? (responda só o número)', 40, 'm = 250 × 16 ÷ 100 = 40 g.'],
  ['mc4', 'g05', 'medium', 'Misturam-se 200 mL de solução 1 mol/L com 200 mL de solução 3 mol/L. A concentração da mistura é:', '2 mol/L', '1 mol/L', '3 mol/L', '6 mol/L'],
  ['tf', 'g06', 'medium', 'Em 1 L de solução 0,5 mol/L de glicose (M = 180 g/mol), há 90 g de glicose.', true, 'n = 0,5 mol; m = 0,5 × 180 = 90 g.'],
  ['numd', 'g07', 'medium', 'Quantos mols de soluto há em 2 L de solução 0,25 mol/L? (ex.: 0,5)', 0.5, 'n = C × V = 0,25 × 2 = 0,5 mol.'],
  ['mc4', 'g08', 'hard', 'Para preparar 100 mL de solução 1 mol/L de NaCl (M = 58,5 g/mol), pesam-se:', '5,85 g', '58,5 g', '585 g', '0,585 g'],
  ['tf', 'g09', 'medium', 'Uma solução 10% (m/v) contém 10 g de soluto em 100 mL de solução.', true, 'Por definição: gramas de soluto por 100 mL de solução.'],
  ['num', 'g10', 'hard', 'Dissolvem-se 5,85 g de NaCl (M = 58,5 g/mol) e completa-se para 100 mL. Qual é a concentração molar, em mol/L? (responda só o número)', 1, 'n = 5,85 ÷ 58,5 = 0,1 mol; C = 0,1 ÷ 0,1 = 1 mol/L.'],
]);

export default gen;