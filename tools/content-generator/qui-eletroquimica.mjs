// Gerador de questões do tema Eletroquímica (8 skills, 80 questões).
// Todo gabarito numérico é calculado aqui. Uso:
//   node tools/content-generator/run.mjs tools/content-generator/qui-eletroquimica.mjs content/chemistry/eletroquimica/questions/questoes.yml --write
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

add('qui-oxirreducao', [
  ['mc4', 'g01', 'easy', 'Oxidação é:', 'perda de elétrons (número de oxidação aumenta)', 'ganho de elétrons', 'transferência de prótons', 'perda de nêutrons'],
  ['tf', 'g02', 'easy', 'Redução é o ganho de elétrons (número de oxidação diminui).', true, 'Agente oxidante sofre redução; agente redutor sofre oxidação.'],
  ['mc4', 'g03', 'easy', 'No número de oxidação, o oxigênio normalmente vale:', '−2', '+2', '−1 sempre', '+1'],
  ['num', 'g04', 'medium', 'Na reação Zn + Cu²⁺ → Zn²⁺ + Cu, quantos elétrons o zinco perde por átomo? (responda só o número)', 2, 'Zn → Zn²⁺ + 2e⁻: perde 2 elétrons.'],
  ['mc4', 'g05', 'medium', 'Em Fe + CuSO₄ → FeSO₄ + Cu, o agente redutor é:', 'o ferro (Fe)', 'o cobre (Cu)', 'o sulfato', 'a água'],
  ['tf', 'g06', 'medium', 'Em toda reação de oxirredução, o número total de elétrons perdidos iguala o de elétrons ganhos.', true, 'Conservação de carga.'],
  ['num', 'g07', 'medium', 'No processo Al → Al³⁺, quantos elétrons cada átomo perde? (responda só o número)', 3, 'Al → Al³⁺ + 3e⁻: 3 elétrons.'],
  ['mc4', 'g08', 'medium', 'O número de oxidação do enxofre no H₂SO₄ é:', '+6', '+4', '+2', '−2'],
  ['tf', 'g09', 'medium', 'Reações de deslocamento (simples troca) são sempre de oxirredução.', true, 'Há transferência de elétrons entre o metal e o íon.'],
  ['mc4', 'g10', 'hard', 'Em Cl₂ + 2e⁻ → 2Cl⁻, cada átomo de cloro:', 'ganha 1 elétron', 'perde 1 elétron', 'ganha 2 elétrons', 'não troca elétrons'],
]);

add('qui-pilhas-galvanicas', [
  ['mc4', 'g01', 'easy', 'Uma pilha galvânica converte:', 'energia química em energia elétrica (reação espontânea)', 'energia elétrica em química', 'energia solar em elétrica', 'calor em trabalho'],
  ['tf', 'g02', 'easy', 'Na pilha, o ânodo é onde ocorre a oxidação.', true, 'Os elétrons saem do ânodo pelo circuito externo.'],
  ['mc4', 'g03', 'easy', 'A pilha de Daniell é formada pelos eletrodos de:', 'zinco e cobre', 'ferro e prata', 'sódio e potássio', 'ouro e platina'],
  ['tf', 'g04', 'medium', 'Os elétrons circulam pelo circuito externo do ânodo para o cátodo.', true, 'Corrente convencional no sentido oposto ao dos elétrons.'],
  ['mc4', 'g05', 'medium', 'A ponte salina serve para:', 'manter a neutralidade elétrica das soluções', 'aumentar a temperatura', 'diminuir a massa das placas', 'parar a reação'],
  ['num', 'g06', 'medium', 'No Zn + Cu²⁺ → Zn²⁺ + Cu, 2 mols de e⁻ por mol de reação. Quantos mols de elétrons em 0,5 mol de reação? (responda só o número)', 1, '0,5 × 2 = 1 mol de elétrons.'],
  ['tf', 'g07', 'medium', 'Na pilha em funcionamento, o polo positivo é o cátodo.', true, 'Redução no cátodo; atração de elétrons que chegam.'],
  ['mc4', 'g08', 'medium', 'Na pilha de Daniell, o eletrodo que ganha massa é:', 'o cátodo de cobre (Cu deposita)', 'o ânodo de zinco', 'a ponte salina', 'os dois eletrodos'],
  ['tf', 'g09', 'medium', 'Uma reação espontânea de oxirredução pode gerar corrente elétrica em uma pilha.', true, 'É o princípio de todas as baterias.'],
  ['num', 'g10', 'hard', 'No Cu²⁺ + 2e⁻ → Cu, quantos mols de Cu se depositam com 2 mols de elétrons? (responda só o número)', 1, 'Razão 2e⁻:1Cu: 2 mols de e⁻ geram 1 mol de Cu.'],
]);

add('qui-series-de-reducao', [
  ['mc4', 'g01', 'medium', 'Na série de atividade, os metais mais reativos são:', 'os metais alcalinos (lítio, potássio, sódio)', 'ouro e platina', 'cobre e prata', 'ferro e níquel'],
  ['tf', 'g02', 'medium', 'Um metal mais ativo desloca um menos ativo da solução do seu sal.', true, 'Zn em CuSO₄: reação ocorre; Cu em ZnSO₄: não ocorre.'],
  ['mc4', 'g03', 'medium', 'Qual metal desloca a prata da solução de AgNO₃?', 'cobre', 'ouro', 'platina', 'nenhum'],
  ['tf', 'g04', 'medium', 'O cobre não desloca o zinco do ZnSO₄.', true, 'Cu é menos ativo que Zn.'],
  ['mc4', 'g05', 'medium', 'Metais posicionados abaixo do hidrogênio na série:', 'não deslocam H₂ dos ácidos', 'reagem explosivamente com ácidos', 'são os mais leves', 'flutuam na água'],
  ['tf', 'g06', 'medium', 'Metais acima do hidrogênio na série deslocam H₂ de ácidos diluídos.', true, 'Ex.: Zn + 2HCl → ZnCl₂ + H₂.'],
  ['mc4', 'g07', 'medium', 'O sódio é conservado submerso em óleo porque:', 'reage violentamente com a umidade do ar', 'é muito denso', 'escurece ao ar', 'evapora'],
  ['tf', 'g08', 'medium', 'Ouro e platina são os menos reativos: por isso joias e contatos elétricos os usam.', true, 'Não oxidam nem se corroem facilmente.'],
  ['mc4', 'g09', 'hard', 'Qual reação ocorre espontaneamente?', 'Fe + CuSO₄ → FeSO₄ + Cu', 'Cu + FeSO₄ → CuSO₄ + Fe', 'Ag + CuCl₂ → sem reação possível', 'Cu + ZnCl₂ → Zn + CuCl₂'],
  ['tf', 'g10', 'hard', 'Na série, o hidrogênio fica entre o chumbo e o cobre.', true, 'Pb desloca H₂ dos ácidos; Cu não desloca.'],
]);

add('qui-baterias-e-acumuladores', [
  ['mc4', 'g01', 'easy', 'Um acumulador (bateria recarregável) difere de uma pilha comum porque:', 'suas reações são reversíveis: recarrega-se', 'não tem eletrodos', 'só funciona uma vez', 'não tem eletrólito'],
  ['tf', 'g02', 'easy', 'A bateria de automóveis é do tipo chumbo-ácido.', true, 'Chumbo e dióxido de chumbo em ácido sulfúrico.'],
  ['mc4', 'g03', 'easy', 'As baterias de íons-lítio de celulares e notebooks são:', 'recarregáveis (acumuladores)', 'pilhas descartáveis', 'combustíveis', 'supercondensadores puros'],
  ['tf', 'g04', 'medium', 'Na descarga, a bateria converte energia química em elétrica; na recarga, o processo se inverte.', true, 'Reações reversíveis.'],
  ['mc4', 'g05', 'medium', 'A capacidade de uma bateria é medida em:', 'mAh (miliampère-hora)', 'volts', 'ohms', 'watts por hora'],
  ['num', 'g06', 'medium', 'Uma bateria de 2000 mAh alimenta um aparelho que consome 500 mA. Por quantas horas ela dura? (responda só o número)', 4, 't = 2000 ÷ 500 = 4 h.'],
  ['tf', 'g07', 'medium', 'Baterias perdem carga gradualmente mesmo sem uso (autodescarga).', true, 'Reações internas lentas ocorrem sozinhas.'],
  ['num', 'g08', 'medium', 'Uma bateria fornece 0,5 A durante 2 h. Qual é a carga fornecida, em mAh? (responda só o número)', 1000, 'Q = 0,5 A × 2 h = 1 Ah = 1000 mAh.'],
  ['mc4', 'g09', 'hard', 'Painéis solares em sistemas de energia residencial servem para:', 'recarregar baterias com energia fotovoltaica', 'aumentar o consumo da casa', 'substituir o inversor', 'reduzir a tensão da rede'],
  ['tf', 'g10', 'hard', 'Recarregar uma bateria reverte as reações químicas da descarga.', true, 'Daí a reutilização por centenas de ciclos.'],
]);

add('qui-eletrolise', [
  ['mc4', 'g01', 'medium', 'A eletrólise é:', 'a ocorrência de uma reação não espontânea usando corrente elétrica', 'a geração de corrente por reação espontânea', 'a fusão de sais', 'a evaporação de soluções'],
  ['tf', 'g02', 'medium', 'Na eletrólise, o cátodo é o polo negativo, onde ocorre a redução.', true, 'Cátions migram para o cátodo e ganham elétrons.'],
  ['mc4', 'g03', 'medium', 'Na eletrólise da água, nos eletrodos formam-se:', 'H₂ (cátodo) e O₂ (ânodo), na proporção de volumes 2:1', 'O₂ (cátodo) e H₂ (ânodo), 1:2', 'apenas H₂', 'apenas O₂'],
  ['num', 'g04', 'medium', 'Na eletrólise da água, 6 L de H₂ são produzidos. Quantos litros de O₂? (responda só o número)', 3, 'Proporção 2:1 (H₂:O₂): 6 ÷ 2 = 3 L.'],
  ['mc4', 'g05', 'medium', 'Na eletrólise do NaCl fundido, obtém-se:', 'sódio no cátodo e cloro no ânodo', 'apenas soda cáustica', 'hidrogênio e cloro', 'sódio e oxigênio'],
  ['tf', 'g06', 'medium', 'Na eletrólise de solução aquosa de cloreto de sódio, o H₂ surge no cátodo.', true, 'Em solução aquosa, a água é reduzida no cátodo gerando H₂.'],
  ['mc4', 'g07', 'medium', 'Na niquelação por eletrólise, o objeto a revestir é ligado ao:', 'cátodo (polo negativo)', 'ânodo (polo positivo)', 'ponte salina', 'voltímetro'],
  ['num', 'g08', 'medium', 'No Cu²⁺ + 2e⁻ → Cu, quantos mols de Cu se depositam com 4 mols de elétrons? (responda só o número)', 2, 'Razão 2e⁻:1Cu: 4 ÷ 2 = 2 mols.'],
  ['tf', 'g09', 'medium', 'A eletrólise consome energia elétrica para forçar reações não espontâneas.', true, 'O inverso da pilha galvânica.'],
  ['num', 'g10', 'hard', 'Na eletrólise da água (2H₂O → 2H₂ + O₂), 4 mols de H₂ produzidos acompanham quantos mols de O₂? (responda só o número)', 2, 'Proporção 2:1: 4 ÷ 2 = 2 mols de O₂.'],
]);

add('qui-leis-de-faraday', [
  ['mc4', 'g01', 'medium', 'A primeira lei de Faraday afirma que a massa depositada na eletrólise é proporcional:', 'à carga elétrica total (Q = i × t)', 'à temperatura', 'à pressão', 'ao pH'],
  ['tf', 'g02', 'medium', 'Para a mesma carga, massas de substâncias diferentes são proporcionais aos seus pesos equivalentes.', true, 'Segunda lei de Faraday.'],
  ['num', 'g03', 'medium', 'Uma corrente de 2 A passa por uma célula durante 10 s. Qual é a carga, em coulombs? (responda só o número)', 20, 'Q = i × t = 2 × 10 = 20 C.'],
  ['num', 'g04', 'medium', 'Quantos segundos uma corrente de 3 A leva para transportar 60 C? (responda só o número)', 20, 't = Q ÷ i = 60 ÷ 3 = 20 s.'],
  ['mc4', 'g05', 'medium', 'A constante de Faraday (carga de 1 mol de elétrons) vale aproximadamente:', '96500 C/mol', '602000 C/mol', '9650 C/mol', '1 C/mol'],
  ['numd', 'g06', 'medium', 'Quantos mols de elétrons há em 9650 C? (F ≈ 96500 C/mol) (ex.: 0,1)', 0.1, 'n = 9650 ÷ 96500 = 0,1 mol de elétrons.'],
  ['tf', 'g07', 'medium', 'Quanto maior a carga que passa, maior a massa de substância depositada.', true, 'Primeira lei de Faraday aplicada.'],
  ['num', 'g08', 'medium', 'Uma corrente de 5 A passa por 4 s. Qual é a carga, em C? (responda só o número)', 20, 'Q = 5 × 4 = 20 C.'],
  ['mc4', 'g09', 'hard', 'O coulômetro de prata mede a carga pela:', 'massa de prata depositada', 'temperatura da solução', 'cor da solução', 'pressão dos gases'],
  ['numd', 'g10', 'hard', 'Quantos mols de elétrons há em 19300 C? (F ≈ 96500 C/mol) (ex.: 0,2)', 0.2, 'n = 19300 ÷ 96500 = 0,2 mol.'],
]);

add('qui-corrosao', [
  ['mc4', 'g01', 'easy', 'A ferrugem é formada principalmente por:', 'óxido de ferro hidratado (Fe₂O₃·nH₂O)', 'carbonato de ferro', 'sulfeto de ferro', 'cloreto de ferro'],
  ['tf', 'g02', 'easy', 'A ferrugem é porosa e não protege o ferro de nova corrosão.', true, 'Diferentemente do óxido de alumínio, que forma camada protetora aderente.'],
  ['mc4', 'g03', 'easy', 'A galvanização consiste em:', 'revestir o ferro com zinco', 'pintar com tinta à base de ferro', 'mergulhar em ácido', 'aquecer o metal'],
  ['tf', 'g04', 'medium', 'Na galvanização, o zinco corroi antes do ferro: proteção sacrificial.', true, 'Zn é mais ativo: oxida-se no lugar do ferro.'],
  ['mc4', 'g05', 'medium', 'O aço inoxidável resiste à corrosão porque contém:', 'cromo e níquel', 'chumbo e estanho', 'zinco e cobre', 'urânio e tório'],
  ['num', 'g06', 'medium', 'No processo Fe → Fe³⁺, quantos elétrons cada átomo de ferro perde? (responda só o número)', 3, 'Fe → Fe³⁺ + 3e⁻: oxidação com perda de 3 elétrons.'],
  ['mc4', 'g07', 'medium', 'A proteção catódica de aquecedores elétricos usa:', 'blocos de magnésio ou zinco', 'blocos de ouro', 'blocos de plástico', 'blocos de sal'],
  ['tf', 'g08', 'medium', 'Pintar e engraxar protegem da corrosão ao impedir o contato do metal com O₂ e umidade.', true, 'Barreiras físicas interrompem a célula de corrosão.'],
  ['mc4', 'g09', 'hard', 'A salinidade acelera a corrosão do ferro porque:', 'a solução salina conduz melhor a corrente da célula de corrosão', 'o sal é básico', 'o sal resfria o metal', 'o sal endurece o metal'],
  ['tf', 'g10', 'hard', 'O alumínio não enferruja facilmente porque forma uma camada de óxido aderente e protetora.', true, 'A camada de Al₂O₃ impede o avanço da corrosão.'],
]);

add('qui-eletroquimica-e-energia', [
  ['mc4', 'g01', 'medium', 'Numa pilha galvânica, a conversão energética é:', 'química → elétrica (espontânea)', 'elétrica → química', 'térmica → elétrica', 'solar → química'],
  ['tf', 'g02', 'medium', 'Numa célula eletrolítica, a energia elétrica é convertida em energia química (reação forçada).', true, 'Eletrólise: o inverso da pilha.'],
  ['mc4', 'g03', 'medium', 'Células a combustível de hidrogênio produzem eletricidade reagindo:', 'H₂ com O₂, formando água', 'CH₄ com ar', 'carvão com água', 'urânio com nêutrons'],
  ['tf', 'g04', 'medium', 'No ponto de uso, a célula a combustível de H₂ emite principalmente vapor de água.', true, 'Sem emissão de CO₂ na operação do veículo.'],
  ['mc4', 'g05', 'medium', 'Na célula galvânica, o ânodo é o polo:', 'negativo (oxidação)', 'positivo (redução)', 'neutro', 'de maior resistência'],
  ['numd', 'g06', 'medium', 'Uma célula fornece 1,5 V a 0,5 A. Qual é a potência entregue, em W? (ex.: 0,75)', 0.75, 'P = U × i = 1,5 × 0,5 = 0,75 W.'],
  ['tf', 'g07', 'medium', 'O hidrogênio é um vetor de energia: precisa ser produzido a partir de outras fontes.', true, 'Ex.: reformamento de gás natural ou eletrólise.'],
  ['mc4', 'g08', 'medium', 'Baterias de veículos elétricos armazenam energia na forma:', 'química (recarregável)', 'cinética', 'térmica', 'elétrica estática'],
  ['tf', 'g09', 'medium', 'Toda conversão energética real tem perdas: eficiência abaixo de 100%.', true, 'Parte da energia se dissipa como calor.'],
  ['num', 'g10', 'hard', 'Uma célula fornece 3 V a 2 A. Qual é a potência, em W? (responda só o número)', 6, 'P = 3 × 2 = 6 W.'],
]);

export default gen;