// Gerador de questões do tema Cinética Química (7 skills, 70 questões).
// Todo gabarito numérico é calculado aqui. Uso:
//   node tools/content-generator/run.mjs tools/content-generator/qui-cinetica.mjs content/chemistry/cinetica-quimica/questions/questoes.yml --write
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

add('qui-conceito-cinetica', [
  ['mc4', 'g01', 'easy', 'A cinética química estuda:', 'a velocidade das reações e os fatores que a afetam', 'apenas o equilíbrio', 'apenas a termodinâmica', 'só reações nucleares'],
  ['tf', 'g02', 'easy', 'Velocidade média de reação é a variação de concentração por unidade de tempo.', true, 'Unidade típica: mol/(L·s).'],
  ['mc4', 'g03', 'easy', 'São exemplos de reações rápidas:', 'combustão e explosões', 'ferrugem e digestão', 'formação de estalagmites', 'envelhecimento dos alimentos'],
  ['tf', 'g04', 'medium', 'Em geral, a velocidade de uma reação diminui com o consumo dos reagentes.', true, 'Menos concentração significa menos colisões.'],
  ['numd', 'g05', 'medium', 'Uma reação consome 0,8 mol/L de reagente em 4 s. Qual é a velocidade média? (ex.: 0,2)', 0.2, 'v = 0,8 ÷ 4 = 0,2 mol/(L·s).'],
  ['mc4', 'g06', 'medium', 'A velocidade instantânea é:', 'a velocidade em um instante específico do tempo', 'a média de todo o processo', 'sempre maior que a média', 'a velocidade dos produtos apenas'],
  ['tf', 'g07', 'medium', 'A velocidade pode ser acompanhada pela formação de gás, pelo desaparecimento de cor ou pela massa.', true, 'Métodos experimentais de acompanhamento.'],
  ['mc4', 'g08', 'medium', 'Entre temperatura, concentração e superfície de contato, todos são:', 'fatores cinéticos que aceleram reações', 'fatores de equilíbrio apenas', 'fatores termodinâmicos', 'fatores de pureza'],
  ['tf', 'g09', 'hard', 'A natureza dos reagentes influencia a velocidade (magnésio em pó reage mais rápido que ferro em lâmina).', true, 'Metais mais reativos e maior superfície aceleram.'],
  ['mc4', 'g10', 'hard', 'Numa reação A → B, a curva de [A] ao tempo é:', 'decrescente, cada vez mais suave', 'crescente e retilínea', 'constante', 'senoidal'],
]);

add('qui-fatores-cineticos', [
  ['mc4', 'g01', 'easy', 'Aumentar a temperatura de uma reação geralmente:', 'aumenta a velocidade', 'diminui a velocidade', 'não altera nada', 'para a reação'],
  ['tf', 'g02', 'easy', 'Aumentar a concentração dos reagentes aumenta a velocidade.', true, 'Mais partículas por volume: mais colisões.'],
  ['mc4', 'g03', 'easy', 'Triturar um sólido antes da reação aumenta a velocidade porque:', 'aumenta a superfície de contato', 'aumenta a massa', 'diminui a massa', 'aumenta a temperatura'],
  ['tf', 'g04', 'medium', 'Catalisadores aumentam a velocidade sem serem consumidos.', true, 'Eles participam do caminho, mas se regeneram.'],
  ['num', 'g05', 'medium', 'Regra prática: a cada aumento de 10 °C, a velocidade aproximadamente dobra. De 20 °C para 50 °C, a velocidade fica quantas vezes maior? (responda só o número)', 8, '3 saltos de 10 °C: 2³ = 8 vezes.'],
  ['tf', 'g06', 'medium', 'Agitar aumenta a velocidade ao melhorar o contato entre as fases.', true, 'A agitação renova o contato entre as fases.'],
  ['mc4', 'g07', 'medium', 'Para gases, aumentar a pressão (reduzindo o volume) aumenta a velocidade porque:', 'a concentração efetiva aumenta', 'a temperatura sobe sempre', 'o catalisador ativa', 'a pressão consome reagentes'],
  ['tf', 'g08', 'medium', 'Alimentos na geladeira estragam mais devagar porque a baixa temperatura reduz a velocidade das reações de deterioração.', true, 'Reações químicas e biológicas desaceleram no frio.'],
  ['mc4', 'g09', 'hard', 'Comprimidos efervescentes reagem mais rápido em:', 'água quente e com o comprimido triturado', 'água gelada e inteiro', 'óleo frio', 'vácuo'],
  ['tf', 'g10', 'hard', 'Diminuir a concentração de um reagente diminui a velocidade da reação.', true, 'Menos colisões efetivas por segundo.'],
]);

add('qui-teoria-das-colisoes', [
  ['mc4', 'g01', 'medium', 'Para uma colisão ser efetiva, é preciso:', 'energia igual ou maior que Ea e orientação adequada', 'qualquer colisão entre moléculas', 'energia menor que Ea', 'apenas orientação correta'],
  ['tf', 'g02', 'medium', 'Nem toda colisão entre moléculas resulta em reação.', true, 'A maioria das colisões é elástica e sem reação.'],
  ['mc4', 'g03', 'medium', 'A temperatura aumenta a velocidade porque:', 'aumenta a frequência e a energia das colisões', 'diminui a energia de ativação', 'aumenta o catalisador', 'reduz a massa molecular'],
  ['tf', 'g04', 'medium', 'A orientação relativa das moléculas na colisão importa, principalmente em moléculas complexas.', true, 'Só a parte correta das moléculas deve se encontrar.'],
  ['mc4', 'g05', 'medium', 'O complexo ativado é:', 'o estado instável no topo da barreira energética', 'o produto final', 'o reagente puro', 'o catalisador'],
  ['tf', 'g06', 'medium', 'Aumentar a concentração aumenta a frequência de colisões.', true, 'Mais moléculas por unidade de volume.'],
  ['mc4', 'g07', 'medium', 'Catalisadores aceleram reações porque:', 'oferecem um caminho com menor energia de ativação', 'aumentam a temperatura', 'consomem produtos', 'diminuem ΔH'],
  ['tf', 'g08', 'medium', 'Com a temperatura, a fração de moléculas com energia igual ou superior a Ea cresce.', true, 'Distribuição de energias se desloca para valores altos.'],
  ['mc4', 'g09', 'hard', 'Numa reação entre íons em solução, a velocidade depende de:', 'colisões entre íons dissolvidos (frequência e energia)', 'apenas da temperatura', 'da superfície de contato', 'do catalisador sólido apenas'],
  ['tf', 'g10', 'hard', 'Quebrar ligações nos reagentes consome energia antes da formação das novas ligações.', true, 'Etapas de ruptura e formação definem o perfil energético.'],
]);

add('qui-energia-ativacao', [
  ['mc4', 'g01', 'medium', 'A energia de ativação (Ea) é:', 'a energia mínima para que a reação ocorra', 'a energia liberada na reação', 'o ΔH da reação', 'a energia dos produtos'],
  ['tf', 'g02', 'medium', 'Reações exotérmicas também precisam vencer uma barreira de energia de ativação.', true, 'Mesmo liberando energia, é preciso ultrapassar o topo da barreira.'],
  ['mc4', 'g03', 'medium', 'No gráfico de energia, Ea é a diferença entre:', 'a energia do complexo ativado e a dos reagentes', 'produtos e reagentes', 'os dois picos', 'reagentes e solvente'],
  ['num', 'g04', 'medium', 'Reagentes a 50 kJ e complexo ativado a 150 kJ. Qual é a Ea? (responda só o número, em kJ)', 100, 'Ea = 150 − 50 = 100 kJ.'],
  ['tf', 'g05', 'medium', 'Catalisadores diminuem a energia de ativação.', true, 'Caminho alternativo com barreira menor.'],
  ['mc4', 'g06', 'medium', 'Numa reação exotérmica, a energia dos produtos é:', 'menor que a dos reagentes', 'maior que a dos reagentes', 'igual', 'zero'],
  ['tf', 'g07', 'medium', 'Numa reação endotérmica, os produtos têm energia maior que a dos reagentes.', true, 'ΔH > 0: o sistema absorve energia.'],
  ['num', 'g08', 'hard', 'Reação exotérmica com ΔH = −80 kJ e Ea direta = 50 kJ. Qual é a Ea inversa? (responda só o número, em kJ)', 130, 'Ea inversa = Ea direta − ΔH = 50 + 80 = 130 kJ.'],
  ['mc4', 'g09', 'hard', 'Aumentar a temperatura acelera a reação porque:', 'mais moléculas ultrapassam a barreira de Ea', 'Ea diminui', 'ΔH muda de sinal', 'o catalisador aparece'],
  ['tf', 'g10', 'hard', 'Reações com Ea alta são lentas a temperatura ambiente.', true, 'Poucas moléculas têm energia suficiente.'],
]);

add('qui-catalisadores', [
  ['mc4', 'g01', 'easy', 'Um catalisador é uma substância que:', 'acelera reações sem ser consumida', 'é consumida na reação', 'diminui o ΔH', 'para reações'],
  ['tf', 'g02', 'easy', 'Catalisadores diminuem a energia de ativação.', true, 'Criam um mecanismo alternativo de menor barreira.'],
  ['mc4', 'g03', 'easy', 'As enzimas são:', 'catalisadores biológicos (proteínas)', 'açúcares', 'lipídios', 'vitaminas'],
  ['tf', 'g04', 'medium', 'Cada enzima é específica para um substrato ou grupo de substratos.', true, 'Modelo da fechadura e chave (ou ajuste induzido).'],
  ['mc4', 'g05', 'medium', 'Um catalisador não altera:', 'a posição do equilíbrio nem o ΔH', 'a velocidade', 'a Ea', 'o caminho da reação'],
  ['tf', 'g06', 'medium', 'Catalisadores homogêneos estão na mesma fase dos reagentes.', true, 'Ex.: ácido em solução catalisando esterificação.'],
  ['mc4', 'g07', 'medium', 'A catalase, enzima presente nos organismos, decompõe:', 'peróxido de hidrogênio (H₂O₂) em água e oxigênio', 'a glicose', 'o DNA', 'as proteínas'],
  ['tf', 'g08', 'medium', 'O catalisador pode ser recuperado ao final da reação.', true, 'Ele participa do caminho, mas não é consumido no total.'],
  ['mc4', 'g09', 'hard', 'No processo Haber, o catalisador usado é:', 'ferro', 'vanádio', 'platina', 'níquel'],
  ['tf', 'g10', 'hard', 'O chumbo inativa catalisadores (por isso se usa gasolina sem chumbo em carros com catalisador).', true, 'O chumbo bloqueia os sítios ativos do catalisador.'],
]);

add('qui-perfil-energetico', [
  ['mc4', 'g01', 'medium', 'Num perfil de reação exotérmica, os produtos estão:', 'abaixo dos reagentes (ΔH < 0)', 'acima dos reagentes', 'no mesmo nível', 'no topo da barreira'],
  ['tf', 'g02', 'medium', 'Num perfil endotérmico, ΔH > 0 e os produtos ficam acima dos reagentes.', true, 'O sistema absorve calor do ambiente.'],
  ['num', 'g03', 'medium', 'Ea direta = 120 kJ e ΔH = −70 kJ. Qual é a Ea inversa? (responda só o número, em kJ)', 190, 'Ea inversa = 120 + 70 = 190 kJ.'],
  ['mc4', 'g04', 'medium', 'O pico do gráfico energia × coordenada de reação representa:', 'o complexo ativado', 'o produto', 'o reagente', 'o catalisador'],
  ['tf', 'g05', 'medium', 'Um catalisador rebaixa o pico do perfil, mas não altera ΔH.', true, 'ΔH depende só de reagentes e produtos.'],
  ['mc4', 'g06', 'medium', 'São exemplos de reações endotérmicas:', 'a fotossíntese e a bolsa de gelo instantânea', 'combustão e respiração', 'neutralização forte-forte', 'explosões'],
  ['tf', 'g07', 'medium', 'O ΔH de uma reação depende apenas dos estados inicial e final (lei de Hess).', true, 'O caminho (com catalisador) não muda ΔH.'],
  ['num', 'g08', 'medium', 'Reagentes a 30 kJ e produtos a 80 kJ. Qual é o ΔH da reação, em kJ? (responda só o número)', 50, 'ΔH = 80 − 30 = +50 kJ (endotérmica).'],
  ['mc4', 'g09', 'hard', 'Dois perfis com o mesmo ΔH mas picos diferentes indicam:', 'reações com energias de ativação diferentes', 'reações com ΔH diferente', 'reações com catalisadores iguais', 'impossível de ocorrer'],
  ['tf', 'g10', 'hard', 'Quanto maior o pico (Ea), mais lenta tende a ser a reação.', true, 'Menos moléculas superam a barreira por segundo.'],
]);

add('qui-aplicacoes-cineticas', [
  ['mc4', 'g01', 'easy', 'Conservar alimentos na geladeira prolonga a validade porque:', 'a baixa temperatura reduz a velocidade das reações de deterioração', 'o frio esteriliza os alimentos', 'a geladeira remove a água', 'o frio aumenta as reações'],
  ['tf', 'g02', 'easy', 'A pasteurização aquece os alimentos para destruir microrganismos e inativar enzimas.', true, 'O calor desnatura proteínas microbianas.'],
  ['mc4', 'g03', 'easy', 'Remédios efervescentes e água morna: a reação é mais rápida porque:', 'a temperatura aumenta a velocidade das colisões', 'a água fica leve', 'o remédio dilui', 'diminui a pressão'],
  ['tf', 'g04', 'medium', 'A ferrugem é lenta; a combustão do magnésio é rapidíssima: a natureza dos reagentes importa.', true, 'Cada reação tem sua Ea característica.'],
  ['mc4', 'g05', 'medium', 'O conversor catalítico do automóvel usa:', 'catalisadores de platina, paládio e ródio para converter gases poluentes', 'urânio enriquecido', 'carvão ativado apenas', 'sílica gel'],
  ['tf', 'g06', 'medium', 'Detergentes enzimáticos funcionam em temperatura amena porque as enzimas aceleram a quebra de gorduras e proteínas.', true, 'Enzimas específicas trabalham abaixo de 60 °C.'],
  ['mc4', 'g07', 'medium', 'Plásticos demoram séculos para se degradar porque:', 'as reações de decomposição são muito lentas', 'eles são indestrutíveis', 'a radiação os fortalece', 'não reagem com nada'],
  ['tf', 'g08', 'medium', 'Explosões são reações de liberação rápida de energia e gases.', true, 'Velocidade altíssima em milissegundos.'],
  ['mc4', 'g09', 'hard', 'No pão, o fermento biológico atua produzindo CO₂; a massa cresce mais rápido em ambiente:', 'morno (temperatura otimiza enzimas)', 'frio', 'congelado', 'sem água'],
  ['tf', 'g10', 'hard', 'A umidade do ar acelera a ferrugem, pois a água participa da reação de corrosão.', true, 'Ambiente seco conserva metais por mais tempo.'],
]);

export default gen;