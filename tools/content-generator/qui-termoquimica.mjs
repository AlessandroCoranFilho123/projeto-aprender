// Gerador de questões do tema Termoquímica (7 skills, 70 questões).
// Todo gabarito numérico é calculado aqui. Uso:
//   node tools/content-generator/run.mjs tools/content-generator/qui-termoquimica.mjs content/chemistry/termoquimica/questions/questoes.yml --write
import {
  pick,
  numeric,
  trueFalse,
  mc4,
} from './lib.mjs';

const gen = [];

function add(skill, dados) {
  for (const q of dados) {
    const id = `${skill}-${q[1]}`;
    if (q[0] === 'tf') gen.push(trueFalse(id, q[2], skill, q[3], q[4], q[5]));
    else if (q[0] === 'num') gen.push(numeric(id, q[2], skill, q[3], q[4], q[5]));
    else gen.push(mc4(id, q[2], skill, q[3], q[4], q[5], q[6], q[7], q[8]));
  }
}

add('qui-termoquimica-conceitos', [
  ['mc4', 'g01', 'easy', 'A termoquímica estuda:', 'as trocas de calor (entalpia) nas reações químicas', 'a velocidade das reações', 'o equilíbrio das reações', 'a estrutura atômica'],
  ['tf', 'g02', 'easy', 'Reação exotérmica libera calor para o ambiente (ΔH < 0).', true, 'A temperatura do ambiente sobe.'],
  ['mc4', 'g03', 'easy', 'Reação endotérmica:', 'absorve calor do ambiente (ΔH > 0)', 'libera calor', 'não troca calor', 'só ocorre no frio'],
  ['num', 'g04', 'easy', 'Uma reação libera 250 kJ de calor. Qual é o módulo do ΔH da reação, em kJ? (responda só o número)', 250, 'Liberação de 250 kJ: |ΔH| = 250 kJ (ΔH = −250 kJ).'],
  ['tf', 'g05', 'medium', 'Em processos endotérmicos, o ambiente ao redor esfria.', true, 'O sistema absorve calor do ambiente.'],
  ['mc4', 'g06', 'medium', 'São exemplos de processos exotérmicos:', 'combustão e neutralização', 'fotossíntese e fusão do gelo', 'sublimação e evaporação', 'fusão e ebulição'],
  ['num', 'g07', 'medium', 'O ΔH de uma reação é −180 kJ/mol. Qual é o módulo, em kJ/mol? (responda só o número)', 180, '|ΔH| = 180 kJ/mol (reação exotérmica).'],
  ['tf', 'g08', 'medium', 'A entalpia (H) é uma função de estado: depende só do estado inicial e final.', true, 'O caminho da reação não altera ΔH (lei de Hess).'],
  ['mc4', 'g09', 'medium', 'A unidade típica de ΔH em termoquímica é:', 'kJ/mol', 'kcal/s', 'J/s', 'kPa'],
  ['tf', 'g10', 'hard', 'Numa reação exotérmica, os produtos têm menor entalpia que os reagentes.', true, 'A diferença de entalpia é liberada como calor.'],
]);

add('qui-energia-das-ligacoes', [
  ['mc4', 'g01', 'medium', 'Quebrar uma ligação química:', 'absorve energia', 'libera energia', 'não troca energia', 'libera luz sempre'],
  ['tf', 'g02', 'medium', 'Formar uma ligação química libera energia.', true, 'Processos opostos: quebrar absorve, formar libera.'],
  ['num', 'g03', 'medium', 'Uma reação quebra ligações somando 2000 kJ e forma ligações somando 2500 kJ. Qual é o módulo de ΔH, em kJ? (responda só o número)', 500, 'ΔH = 2000 − 2500 = −500 kJ: módulo 500 (exotérmica).'],
  ['mc4', 'g04', 'medium', 'A aproximação de ΔH pelas energias de ligação é:', 'ΔH = ligações quebradas − ligações formadas', 'ΔH = formadas − quebradas', 'ΔH = quebradas + formadas', 'ΔH = quebradas ÷ formadas'],
  ['num', 'g05', 'medium', 'No H₂ + Cl₂ → 2HCl: H-H = 436, Cl-Cl = 243, H-Cl = 431 kJ/mol. Qual é o módulo de ΔH, em kJ? (responda só o número)', 183, 'ΔH = (436 + 243) − 2 × 431 = 679 − 862 = −183 kJ.'],
  ['tf', 'g06', 'medium', 'Reação exotérmica: as ligações formadas são mais fortes (maior energia) que as quebradas.', true, 'Mais energia liberada ao formar que a gasta ao quebrar.'],
  ['mc4', 'g07', 'medium', 'A energia de ligação é medida em:', 'kJ/mol', 'kcal/h', 'J/L', 'atm'],
  ['tf', 'g08', 'medium', 'Quanto maior a energia de ligação, mais forte e estável é a ligação.', true, 'A ligação tripla N≡N tem energia alta (945 kJ/mol): muito forte e estável.'],
  ['num', 'g09', 'hard', 'Uma reação quebra 900 kJ e forma 700 kJ de ligações. Qual é o módulo de ΔH, em kJ? (responda só o número)', 200, 'ΔH = 900 − 700 = +200 kJ: endotérmica, módulo 200.'],
  ['mc4', 'g10', 'hard', 'O cálculo de ΔH por energias de ligação é uma aproximação porque:', 'as energias dependem do estado (fase) e do ambiente molecular', 'as ligações não quebram', 'ΔH é sempre zero', 'só vale para sólidos'],
]);

add('qui-entalpia-de-formacao', [
  ['mc4', 'g01', 'medium', 'A entalpia padrão de formação (ΔHf°) refere-se à formação de:', '1 mol de composto a partir dos elementos em seu estado padrão', '1 mol de qualquer substância', '2 mols de produto', 'combustão de 1 mol'],
  ['tf', 'g02', 'medium', 'Elementos em seu estado padrão (como O₂ gasoso) têm ΔHf° = 0.', true, 'Referência: não há "formação" de si mesmo.'],
  ['mc4', 'g03', 'medium', 'O estado padrão do carbono é:', 'grafite', 'diamante', 'fuligem', 'gás carbônico'],
  ['num', 'g04', 'medium', 'Dado ΔHf: CO₂ = −394 e H₂O = −286 kJ/mol; ΔHf do CH₄ = −75. Na combustão CH₄ + 2O₂ → CO₂ + 2H₂O, qual é o módulo de ΔH, em kJ? (responda só o número)', 891, 'ΔH = (−394 + 2 × (−286)) − (−75) = −966 + 75 = −891 kJ.'],
  ['tf', 'g05', 'medium', 'O ΔHf° do NaCl(s) é cerca de −411 kJ/mol.', true, 'Formação a partir de Na(s) e Cl₂(g).'],
  ['mc4', 'g06', 'medium', 'O cálculo geral de ΔH de reação usa:', 'ΣΔHf°(produtos) − ΣΔHf°(reagentes)', 'ΣΔHf°(reagentes) − ΣΔHf°(produtos)', 'só os produtos', 'só os reagentes'],
  ['num', 'g07', 'medium', 'Na(s) + ½Cl₂(g) → NaCl(s): ΔHf°(NaCl) = −411 kJ/mol. Qual é o módulo de ΔH, em kJ? (responda só o número)', 411, 'Formação de 1 mol: ΔH = ΔHf°(NaCl) = −411 kJ.'],
  ['tf', 'g08', 'medium', 'ΔHf° negativo indica composto mais estável que seus elementos.', true, 'Energia foi liberada na formação.'],
  ['mc4', 'g09', 'hard', 'As condições padrão (25 °C e 1 atm) servem para:', 'tornar os valores de ΔH comparáveis entre laboratórios', 'aumentar as reações', 'anular o ΔH', 'medir a velocidade'],
  ['num', 'g10', 'hard', 'C(grafite) + O₂(g) → CO₂(g): ΔHf°(CO₂) = −394 kJ/mol. Qual é o módulo de ΔH, em kJ? (responda só o número)', 394, 'Formação de 1 mol de CO₂: módulo 394 kJ.'],
]);

add('qui-entalpia-de-combustao', [
  ['mc4', 'g01', 'medium', 'A entalpia de combustão é a calor liberada na queima completa de:', '1 mol de substância', '1 grama de substância', '2 mols de oxigênio', '1 litro de ar'],
  ['tf', 'g02', 'medium', 'A combustão é exotérmica: ΔHc < 0.', true, 'Todo combustível libera calor ao queimar.'],
  ['mc4', 'g03', 'medium', 'A combustão completa de um hidrocarboneto produz:', 'CO₂ e H₂O', 'CO e fuligem', 'carbono e H₂', 'O₂ e NH₃'],
  ['num', 'g04', 'medium', 'O ΔHc do CH₄ é −890 kJ/mol. Quantos kJ são liberados na combustão de 2 mols? (responda só o número)', 1780, 'Q = 890 × 2 = 1780 kJ.'],
  ['tf', 'g05', 'medium', 'A combustão incompleta produz CO (monóxido de carbono), tóxico.', true, 'Pouco O₂: a queima não completa o carbono.'],
  ['num', 'g06', 'medium', 'O ΔHc do octano é cerca de −5470 kJ/mol. Quantos kJ libera 0,5 mol? (responda só o número)', 2735, 'Q = 5470 × 0,5 = 2735 kJ.'],
  ['mc4', 'g07', 'medium', 'O gás de cozinha (GLP) é composto principalmente por:', 'butano e propano', 'metano e etano', 'octano e hexano', 'hidrogênio e oxigênio'],
  ['num', 'g08', 'medium', 'O ΔHc do butano é −2878 kJ/mol. Quantos kJ libera 10 mols? (responda só o número)', 28780, 'Q = 2878 × 10 = 28780 kJ.'],
  ['tf', 'g09', 'medium', 'Quanto maior o número de mols combustíveis, maior o calor liberado (proporcionalidade).', true, 'Q = n × |ΔHc|.'],
  ['mc4', 'g10', 'hard', 'O poder calorífico de um combustível é:', 'o calor liberado por unidade de massa ou mol', 'a massa específica', 'o ponto de ebulição', 'a viscosidade'],
]);

add('qui-lei-de-hess', [
  ['mc4', 'g01', 'medium', 'A lei de Hess afirma que o ΔH de uma reação global:', 'é a soma dos ΔH das etapas (independe do caminho)', 'é sempre zero', 'depende do catalisador', 'é o dobro de cada etapa'],
  ['tf', 'g02', 'medium', 'Inverter uma reação inverte o sinal de ΔH.', true, 'O módulo permanece; só o sentido do calor muda.'],
  ['mc4', 'g03', 'medium', 'Multiplicar uma reação por 2 faz o ΔH:', 'dobrar', 'não mudar', 'dividir por 2', 'inverter o sinal'],
  ['num', 'g04', 'medium', 'A → B tem ΔH = −100 kJ e B → C tem ΔH = −40 kJ. Qual é o módulo de ΔH de A → C? (responda só o número)', 140, '−100 + (−40) = −140 kJ: módulo 140.'],
  ['tf', 'g05', 'medium', 'Catalisadores não alteram o ΔH das reações.', true, 'Só aceleram; o balanço energético é o mesmo.'],
  ['mc4', 'g06', 'medium', 'A lei de Hess permite calcular ΔH de reações:', 'difíceis de medir diretamente', 'que não ocorrem', 'endotérmicas apenas', 'nucleares apenas'],
  ['num', 'g07', 'medium', 'C + O₂ → CO₂ (−394 kJ) e CO + ½O₂ → CO₂ (−283 kJ). Logo, C + ½O₂ → CO tem ΔH de módulo quanto? (responda só o número, em kJ)', 111, '394 − 283 = 111 kJ (exotérmica).'],
  ['tf', 'g08', 'medium', 'Como H é função de estado, reações podem ser somadas algébricamente.', true, 'Base da lei de Hess.'],
  ['num', 'g09', 'hard', 'A → B tem ΔH = −150 kJ. Qual é o módulo de ΔH de 2A → 2B? (responda só o número)', 300, 'Reação dobrada: ΔH dobrado = 300 kJ.'],
  ['mc4', 'g10', 'hard', 'Para combinar reações pela lei de Hess, pode-se:', 'inverter reações (muda o sinal) e multiplicar por fatores (multiplica o ΔH)', 'só somar como estão', 'dividir todas por 2', 'ignorar os estados físicos'],
]);

add('qui-calorimetria', [
  ['num', 'g01', 'medium', 'Aquecem-se 200 g de água (c = 1 cal/g·°C) em 30 °C. Quantas calorias são necessárias? (responda só o número)', 6000, 'Q = m·c·ΔT = 200 × 1 × 30 = 6000 cal.'],
  ['mc4', 'g02', 'medium', 'Calor específico é:', 'a calor por grama por grau Celsius (ou joule por grama por kelvin)', 'a calor total do corpo', 'a massa por volume', 'a temperatura de ebulição'],
  ['tf', 'g03', 'medium', 'A água tem calor específico alto (1 cal/g·°C), o que a torna um bom regulador térmico.', true, 'Oceanos e climas: a água demora para mudar de temperatura.'],
  ['num', 'g04', 'medium', 'Aquecem-se 50 g de ferro (c = 0,1 cal/g·°C) em 100 °C. Quantas calorias? (responda só o número)', 500, 'Q = 50 × 0,1 × 100 = 500 cal.'],
  ['mc4', 'g05', 'medium', 'Um calorímetro mede:', 'as trocas de calor entre sistemas', 'a pressão de gases', 'a massa molar', 'a condutividade'],
  ['tf', 'g06', 'medium', 'Num sistema isolado, o calor liberado por um corpo é igual ao absorvido pelo outro.', true, 'Conservação de energia térmica.'],
  ['num', 'g07', 'medium', 'Um corpo quente entrega 2000 cal a 100 g de água a 20 °C. Qual é a temperatura final? (responda só o número, em °C)', 40, 'ΔT = 2000 ÷ (100 × 1) = 20 °C: Tf = 20 + 20 = 40 °C.'],
  ['mc4', 'g08', 'medium', 'A conversão entre calorias e joules é:', '1 cal ≈ 4,18 J', '1 cal = 1000 J', '1 J = 418 cal', '1 cal = 1 J'],
  ['tf', 'g09', 'medium', 'Em processos exotérmicos, a temperatura do ambiente vizinho sobe.', true, 'O calor liberado aquece o entorno.'],
  ['num', 'g10', 'hard', 'Um corpo entrega 5000 cal a 100 g de água a 25 °C. Qual é a temperatura final? (responda só o número, em °C)', 75, 'ΔT = 5000 ÷ 100 = 50 °C: Tf = 25 + 50 = 75 °C.'],
]);

add('qui-aplicacoes-energeticas', [
  ['num', 'g01', 'medium', 'A gasolina libera cerca de 44 kJ por grama. Quantos kJ libera 100 g? (responda só o número)', 4400, 'Q = 44 × 100 = 4400 kJ.'],
  ['tf', 'g02', 'medium', 'O etanol combustível no Brasil vem da cana-de-açúcar.', true, 'Biocombustível renovável.'],
  ['mc4', 'g03', 'medium', 'O hidrogênio como combustível é atrativo porque:', 'sua combustão produz apenas água', 'é o combustível mais denso que existe', 'não precisa de oxigênio', 'é mais barato que a gasolina sempre'],
  ['tf', 'g04', 'medium', 'Combustíveis fósseis são não renováveis em escala humana.', true, 'Formam-se ao longo de milhões de anos.'],
  ['num', 'g05', 'medium', 'O etanol libera cerca de 27 kJ por grama. Quantos kJ em 100 g? (responda só o número)', 2700, 'Q = 27 × 100 = 2700 kJ.'],
  ['mc4', 'g06', 'medium', 'Comparando gasolina e etanol por grama, a gasolina:', 'libera mais energia (poder calorífico maior)', 'libera menos energia', 'libera a mesma', 'não queima'],
  ['tf', 'g07', 'medium', 'Motores a combustão convertem só parte da energia do combustível em movimento; o resto vira calor.', true, 'Rendimento típico de 25-35%.'],
  ['mc4', 'g08', 'medium', 'O biodiesel é produzido a partir de:', 'óleos vegetais ou gordura animal', 'petróleo pesado', 'carvão mineral', 'urânio'],
  ['tf', 'g09', 'medium', 'Energia solar e eólica são alternativas para reduzir a queima de combustíveis fósseis.', true, 'Fontes renováveis e de baixa emissão.'],
  ['num', 'g10', 'hard', 'Um combustível libera 50 kJ/g. Quantos kJ em 200 g? (responda só o número)', 10000, 'Q = 50 × 200 = 10000 kJ.'],
]);

export default gen;