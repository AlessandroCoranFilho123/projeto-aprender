// Gerador de questões do tema Ácidos, Bases e Sais (8 skills, 80 questões).
// Todo gabarito numérico é calculado aqui. Uso:
//   node tools/content-generator/run.mjs tools/content-generator/qui-acidos-bases.mjs content/chemistry/acidos-bases-sais/questions/questoes.yml --write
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

add('qui-acidos-bases-classificacao', [
  ['mc4', 'g01', 'easy', 'Segundo Arrhenius, ácidos são substâncias que em água:', 'liberam íons H⁺', 'liberam íons OH⁻', 'liberam elétrons', 'liberam gases'],
  ['tf', 'g02', 'easy', 'Bases, segundo Arrhenius, liberam íons OH⁻ em solução aquosa.', true, 'NaOH e KOH são bases típicas.'],
  ['mc4', 'g03', 'easy', 'São exemplos de ácidos:', 'HCl e H₂SO₄', 'NaOH e KOH', 'NaCl e KCl', 'H₂O e O₂'],
  ['tf', 'g04', 'easy', 'O pH de uma solução ácida é menor que 7.', true, 'Escala de pH: ácidos abaixo de 7, neutro 7, bases acima.'],
  ['mc4', 'g05', 'medium', 'O cloreto de sódio (NaCl) é classificado como:', 'sal', 'ácido', 'base', 'óxido'],
  ['tf', 'g06', 'medium', 'Sais são produtos da reação entre um ácido e uma base.', true, 'Neutralização: ácido + base → sal + água.'],
  ['mc4', 'g07', 'medium', 'O HCl, que libera um H⁺ por molécula, é um ácido:', 'monoprótico', 'dibásico (diprótico)', 'tribásico (triprótico)', 'neutro'],
  ['tf', 'g08', 'medium', 'O H₂SO₄ é um ácido dibásico: libera dois H⁺ por molécula.', true, 'H₂SO₄ → 2H⁺ + SO₄²⁻.'],
  ['mc4', 'g09', 'medium', 'O amoníaco (NH₃) em água comporta-se como base porque:', 'gera íons OH⁻ ao reagir com a água', 'libera H⁺ diretamente', 'é um sal', 'não reage com água'],
  ['tf', 'g10', 'hard', 'Óxidos básicos, quando combinados com água, podem formar bases (hidróxidos).', true, 'Ex.: CaO + H₂O → Ca(OH)₂.'],
]);

add('qui-forca-acidos-bases', [
  ['mc4', 'g01', 'medium', 'Ácidos fortes são aqueles que em água:', 'se ionizam quase completamente', 'se ionizam parcialmente', 'não se dissolvem', 'só reagem com metais'],
  ['tf', 'g02', 'medium', 'O ácido acético (vinagre) é um ácido fraco: ioniza parcialmente.', true, 'Ácido fraco: equilíbrio entre molecular e iônico.'],
  ['mc4', 'g03', 'medium', 'São bases fortes:', 'NaOH e KOH', 'NH₃ e aminas', 'CaCO₃ e MgO', 'vinagre e limão'],
  ['tf', 'g04', 'medium', 'Diluir um ácido forte leva o pH mais próximo de 7.', true, 'Menos [H⁺] por litro: o pH sobe em direção ao neutro.'],
  ['mc4', 'g05', 'medium', 'São exemplos de ácidos fracos presentes nos alimentos:', 'ácido acético (vinagre) e cítrico (limão)', 'HCl e HNO₃', 'H₂SO₄ e H₃PO₄ concentrados', 'NaOH e KOH'],
  ['tf', 'g06', 'medium', 'Concentração e força não são a mesma coisa: ácido concentrado pode ser fraco.', true, 'Concentração = quantidade; força = grau de ionização.'],
  ['mc4', 'g07', 'medium', 'Entre HCl e ácido acético, o mais forte é:', 'HCl', 'ácido acético', 'ambos têm a mesma força', 'depende da temperatura'],
  ['tf', 'g08', 'medium', 'Bases fortes são cáusticas e exigem cuidados no manuseio.', true, 'Não devem ser tocadas: são corrosivas.'],
  ['mc4', 'g09', 'hard', 'Uma solução 0,1 mol/L de HCl tem pH aproximado de:', '1', '13', '7', '0,1'],
  ['tf', 'g10', 'hard', 'Quanto maior o grau de ionização, maior a concentração de H⁺ e menor o pH do ácido.', true, 'Ácido forte em mesma concentração dá pH mais baixo que o fraco.'],
]);

add('qui-escala-ph', [
  ['mc4', 'g01', 'easy', 'Na escala de pH, soluções com pH menor que 7 são:', 'ácidas', 'básicas', 'neutras', 'salinas'],
  ['tf', 'g02', 'easy', 'A água pura a 25 °C tem pH 7.', true, 'Neutra: [H⁺] = [OH⁻] = 10⁻⁷ mol/L.'],
  ['mc4', 'g03', 'easy', 'Cada unidade de pH representa variação de [H⁺] de:', '10 vezes', '2 vezes', '100 vezes', 'constante'],
  ['tf', 'g04', 'medium', 'O limão tem pH menor que o leite.', true, 'Limão é ácido (pH ~2); leite fica perto de 6,5.'],
  ['mc4', 'g05', 'medium', 'O pH do suco gástrico é da ordem de:', '1 a 2', '7 a 8', '10 a 11', '13 a 14'],
  ['num', 'g06', 'medium', 'A chuva com pH 5 é quantas vezes mais ácida que a água com pH 7? (responda só o número)', 100, 'Cada unidade é fator 10: 2 unidades → 10² = 100 vezes.'],
  ['tf', 'g07', 'medium', 'Quanto menor o pH, maior a concentração de íons H⁺.', true, 'pH = −log[H⁺]: escala inversa e logarítmica.'],
  ['mc4', 'g08', 'medium', 'A água do mar é levemente:', 'básica (pH ~8)', 'ácida (pH ~4)', 'neutra (pH 7)', 'salina pura (sem pH)'],
  ['num', 'g09', 'hard', 'Uma solução com pH 4 tem concentração de H⁺ quantas vezes maior que uma de pH 6? (responda só o número)', 100, '2 unidades de pH: 10² = 100 vezes mais [H⁺].'],
  ['tf', 'g10', 'hard', 'O sangue humano tem pH em torno de 7,4, ligeiramente básico.', true, 'Fora dessa faixa (acidose/alcalose) há risco à vida.'],
]);

add('qui-calculos-ph', [
  ['mc4', 'g01', 'medium', 'O pH é definido por:', 'pH = −log[H⁺]', 'pH = log[H⁺]', 'pH = [H⁺] × 14', 'pH = 14 + log[H⁺]'],
  ['tf', 'g02', 'medium', 'A 25 °C, pH + pOH = 14.', true, 'Porque Kw = [H⁺][OH⁻] = 10⁻¹⁴.'],
  ['num', 'g03', 'medium', 'Uma solução tem [H⁺] = 10⁻⁴ mol/L. Qual é o pH? (responda só o número)', 4, 'pH = −log(10⁻⁴) = 4.'],
  ['num', 'g04', 'medium', 'Uma solução tem [OH⁻] = 10⁻³ mol/L. Qual é o pH? (responda só o número)', 11, 'pOH = 3; pH = 14 − 3 = 11.'],
  ['mc4', 'g05', 'medium', 'Uma solução de NaOH 0,01 mol/L tem pH:', '12', '2', '7', '14'],
  ['tf', 'g06', 'medium', 'Diluir um ácido forte 10 vezes aumenta o pH em 1 unidade.', true, '[H⁺] cai 10 vezes: pH sobe uma unidade.'],
  ['num', 'g07', 'medium', 'HCl 0,01 mol/L (ácido forte) tem pH igual a quanto? (responda só o número)', 2, '[H⁺] = 10⁻² mol/L: pH = 2.'],
  ['mc4', 'g08', 'medium', 'Em 25 °C, o produto iônico Kw da água vale:', '10⁻¹⁴', '10⁻⁷', '1', '14'],
  ['num', 'g09', 'hard', 'Uma solução tem [OH⁻] = 10⁻⁶ mol/L. Qual é o pH? (responda só o número)', 8, 'pOH = 6; pH = 14 − 6 = 8.'],
  ['mc4', 'g10', 'hard', 'Uma solução com pH 3 tem [H⁺] quantas vezes maior que uma de pH 5?', '100 vezes', '10 vezes', '2 vezes', '1000 vezes'],
]);

add('qui-indicadores', [
  ['mc4', 'g01', 'easy', 'O papel de tornassol (litmus) azul em meio básico fica:', 'azul (não muda)', 'vermelho', 'amarelo', 'verde'],
  ['tf', 'g02', 'easy', 'A fenolftaleína é incolor em meio ácido e rosa em meio básico.', true, 'Muito usada em titulações ácido-base.'],
  ['mc4', 'g03', 'easy', 'O indicador universal é:', 'uma mistura de indicadores que dá ampla faixa de cores', 'um único corante', 'um metal', 'um sal neutro'],
  ['tf', 'g04', 'medium', 'Antocianinas (ex.: repolho roxo) são indicadores naturais.', true, 'Mudam de cor conforme o pH do meio.'],
  ['mc4', 'g05', 'medium', 'Em uma titulação ácido-base, o indicador sinaliza:', 'o ponto final (cor aproximada do ponto de equivalência)', 'a massa do sal', 'a temperatura', 'a pressão'],
  ['tf', 'g06', 'medium', 'A laranja de metila é vermelha em meio ácido e amarela em meio básico.', true, 'Faixa de viragem entre pH 3,1 e 4,4.'],
  ['mc4', 'g07', 'medium', 'O medidor de pH (pHmetro) é mais preciso que o indicador porque:', 'dá leitura numérica direta do pH', 'usa papel colorido', 'depende da cor humana', 'mede a temperatura'],
  ['tf', 'g08', 'medium', 'Indicadores ácido-base são ácidos ou bases fracos cujas formas protonada e desprotonada têm cores diferentes.', true, 'A viragem ocorre numa faixa estreita de pH.'],
  ['mc4', 'g09', 'hard', 'O azul de bromotimol é verde em meio neutro; em meio ácido fica:', 'amarelo', 'azul', 'rosa', 'roxo'],
  ['tf', 'g10', 'hard', 'Cada indicador muda de cor numa faixa característica de pH.', true, 'Escolhe-se o indicador cuja faixa cubra o ponto de equivalência.'],
]);

add('qui-neutralizacao', [
  ['mc4', 'g01', 'easy', 'A reação de neutralização entre ácido e base produz:', 'sal e água', 'sal e gás', 'água e oxigênio', 'base e sal'],
  ['tf', 'g02', 'easy', 'HCl + NaOH → NaCl + H₂O é uma neutralização.', true, 'Ácido forte + base forte: sal neutro e água.'],
  ['mc4', 'g03', 'easy', 'A neutralização é uma reação:', 'exotérmica (libera calor)', 'endotérmica', 'sem troca de energia', 'que produz gás sempre'],
  ['numd', 'g04', 'medium', 'No H₂SO₄ + 2NaOH → Na₂SO₄ + 2H₂O, 0,1 mol de H₂SO₄ neutraliza quantos mols de NaOH? (ex.: 0,2)', 0.2, 'Razão 1:2: 0,1 × 2 = 0,2 mol de NaOH.'],
  ['mc4', 'g05', 'medium', 'Antiácidos estomacais agem:', 'neutralizando o excesso de HCl no estômago', 'aumentando a acidez', 'matando bactérias', 'paralisando o estômago'],
  ['tf', 'g06', 'medium', 'A calagem de solos ácidos usa CaCO₃ (calcário) para neutralizar a acidez.', true, 'O calcário básico eleva o pH do solo.'],
  ['num', 'g07', 'medium', 'Quantos gramas de NaOH (M = 40 g/mol) neutralizam 0,5 mol de HCl? (responda só o número)', 20, 'Razão 1:1: 0,5 mol de NaOH → 0,5 × 40 = 20 g.'],
  ['mc4', 'g08', 'medium', 'A picada de abelha (ácida) pode ser aliviada com:', 'pasta de bicarbonato (básica)', 'vinagre (ácido)', 'sal de mesa', 'água pura apenas'],
  ['tf', 'g09', 'hard', 'A neutralização entre ácido forte e base forte em água dá solução com pH 7.', true, 'Sal neutro: sem hidrólise.'],
  ['mc4', 'g10', 'hard', 'No H₂SO₄ + 2NaOH → Na₂SO₄ + 2H₂O, quantos mols de Na₂SO₄ se formam a partir de 1 mol de H₂SO₄?', '1 mol de Na₂SO₄', '2 mols de Na₂SO₄', '1 mol de NaCl', '2 mols de NaOH'],
]);

add('qui-hidrolise-de-sais', [
  ['mc4', 'g01', 'hard', 'Hidrólise de sal é:', 'a reação dos íons do sal com a água, podendo alterar o pH', 'a decomposição do sal pelo calor', 'a fusão do sal', 'a eletrólise do sal'],
  ['tf', 'g02', 'medium', 'Sal de ácido forte + base forte dá solução neutra (pH ~7).', true, 'Ex.: NaCl: nem o cátion nem o ânion hidrolisam.'],
  ['tf', 'g03', 'medium', 'Sal de ácido fraco + base forte dá solução básica.', true, 'Ex.: carbonato de sódio (base conjugada fraca hidrolisa).'],
  ['mc4', 'g04', 'medium', 'O cloreto de amônio (NH₄Cl) dá solução:', 'ácida', 'básica', 'neutra', 'supersaturada'],
  ['tf', 'g05', 'medium', 'O bicarbonato de sódio (NaHCO₃) dá solução básica.', true, 'Usado como antiácido e em receitas.'],
  ['mc4', 'g06', 'medium', 'O cloreto de sódio (NaCl) em água dá solução neutra porque:', 'seus íons não reagem com a água (ácido forte + base forte)', 'o sal se decompõe', 'a água evapora', 'o sal é ácido'],
  ['tf', 'g07', 'medium', 'O pH da solução de um sal depende da força do ácido e da base que o formaram.', true, 'Ácido fraco → sal básico; base fraca → sal ácido.'],
  ['mc4', 'g08', 'medium', 'A calagem corrige a acidez do solo principalmente porque o calcário:', 'neutraliza os ácidos do solo', 'aduba as plantas', 'retém pragas', 'aumenta a areia'],
  ['tf', 'g09', 'hard', 'Sais de base fraca e ácido forte dão soluções ácidas.', true, 'Ex.: NH₄Cl e FeCl₃ (cátion hidrolisa).'],
  ['mc4', 'g10', 'hard', 'Entre NaCl, Na₂CO₃ e NH₄Cl, o sal de solução básica é:', 'Na₂CO₃', 'NaCl', 'NH₄Cl', 'todos neutros'],
]);

add('qui-titulacao', [
  ['mc4', 'g01', 'medium', 'A titulação ácido-base é uma técnica usada para:', 'determinar a concentração de uma solução por reagimento com outra de concentração conhecida', 'medir a temperatura', 'separar sais', 'aumentar o pH'],
  ['tf', 'g02', 'medium', 'No ponto de equivalência, as quantidades (segundo a estequiometria) de ácido e base se equivalem.', true, 'Mols de H⁺ = mols de OH⁻.'],
  ['mc4', 'g03', 'medium', 'O indicador usado na titulação sinaliza:', 'o ponto final da titulação', 'o ponto de equivalência exato', 'a massa do sal', 'a concentração inicial'],
  ['numd', 'g04', 'medium', 'Titulam-se 25 mL de HCl com NaOH 0,1 mol/L; gastam-se 20 mL. Qual é a concentração do HCl? (ex.: 0,08)', 0.08, 'C(HCl) = 0,1 × 20 ÷ 25 = 0,08 mol/L.'],
  ['tf', 'g05', 'medium', 'A bureta permite dispensar o titulante com precisão de volume.', true, 'Leitura em escala milimetrada: gota a gota perto do ponto final.'],
  ['mc4', 'g06', 'medium', 'Na titulação, no frasco com a amostra colocam-se:', 'algumas gotas de indicador', '25 mL de titulante', 'sólido seco', 'água destilada apenas'],
  ['numd', 'g07', 'medium', '20 mL de HCl 0,15 mol/L neutralizam 25 mL de NaOH. Qual é a concentração do NaOH? (ex.: 0,12)', 0.12, 'C(NaOH) = 0,15 × 20 ÷ 25 = 0,12 mol/L.'],
  ['tf', 'g08', 'medium', 'A curva de titulação mostra a variação do pH com o volume de titulante adicionado.', true, 'A inflexão da curva marca o ponto de equivalência.'],
  ['num', 'g09', 'hard', 'No H₂SO₄ + 2NaOH, 10 mL de H₂SO₄ 0,1 mol/L exigem quantos mL de NaOH 0,1 mol/L? (responda só o número)', 20, 'n(acido) = 0,001 mol → n(base) = 0,002 mol → 20 mL.'],
  ['mc4', 'g10', 'hard', 'Pipetas volumétricas são usadas na titulação para:', 'medir volumes fixos da amostra com precisão', 'dispensar o titulante', 'aquecer a solução', 'agitar o frasco'],
]);

export default gen;