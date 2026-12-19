// Gerador de questões do tema Equilíbrio Químico (6 skills, 60 questões).
// Todo gabarito numérico é calculado aqui. Uso:
//   node tools/content-generator/run.mjs tools/content-generator/qui-equilibrio.mjs content/chemistry/equilibrio-quimico/questions/questoes.yml --write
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

add('qui-reacoes-reversiveis', [
  ['mc4', 'g01', 'easy', 'Uma reação reversível é aquela que:', 'ocorre nos dois sentidos (reagentes ↔ produtos)', 'só ocorre em um sentido', 'não ocorre de fato', 'só ocorre à temperatura constante'],
  ['tf', 'g02', 'easy', 'No equilíbrio dinâmico, as velocidades das reações direta e inversa são iguais.', true, 'As concentrações ficam constantes, mas as reações continuam ocorrendo.'],
  ['mc4', 'g03', 'easy', 'No equilíbrio químico, as concentrações das espécies:', 'param de variar (não são necessariamente iguais)', 'são sempre iguais', 'crescem continuamente', 'são nulas'],
  ['tf', 'g04', 'easy', 'A dupla seta (⇌) numa equação indica reação reversível.', true, 'Uma seta só (→) indica reação irreversível (completa).'],
  ['mc4', 'g05', 'medium', 'É um exemplo clássico de reação reversível:', 'N₂ + 3H₂ ⇌ 2NH₃', 'combustão do gás', 'precipitação instantânea', 'neutralização forte-forte'],
  ['tf', 'g06', 'medium', 'O equilíbrio pode ser atingido partindo dos reagentes ou dos produtos.', true, 'Desde que o sistema seja fechado e as condições sejam as mesmas.'],
  ['mc4', 'g07', 'medium', 'Para manter o equilíbrio constante, o sistema deve ser:', 'fechado (sem troca de matéria com o exterior)', 'aberto', 'agitado continuamente', 'resfriado sempre'],
  ['tf', 'g08', 'medium', 'No equilíbrio, a reação não para: ela continua nos dois sentidos.', true, 'Equilíbrio é dinâmico, não estático.'],
  ['mc4', 'g09', 'hard', 'A expressão "equilíbrio químico" significa que:', 'as propriedades macroscópicas do sistema permanecem constantes', 'todas as substâncias têm a mesma concentração', 'a reação foi totalmente consumida', 'não há reação direta'],
  ['tf', 'g10', 'hard', 'Uma mudança em qualquer variável (concentração, pressão, temperatura) desloca o equilíbrio.', true, 'É o princípio de Le Chatelier.'],
]);

add('qui-constante-de-equilibrio', [
  ['mc4', 'g01', 'medium', 'Para aA + bB ⇌ cC + dD, a constante Kc é:', 'Kc = [C]ᶜ[D]ᵈ ÷ ([A]ᵃ[B]ᵇ)', 'Kc = ([A]ᵃ[B]ᵇ) ÷ ([C]ᶜ[D]ᵈ)', 'Kc = [A] + [B] − [C] − [D]', 'Kc = [C][D]/[A][B] sempre'],
  ['tf', 'g02', 'medium', 'Sólidos puros e líquidos puros não entram na expressão da constante de equilíbrio.', true, 'Sua concentração (densidade) é constante.'],
  ['num', 'g03', 'medium', 'No equilíbrio A + B ⇌ C + D, medem-se [A] = 1, [B] = 2, [C] = 2 e [D] = 1 mol/L. Qual é o Kc? (responda só o número)', 2, 'Kc = (2 × 1) ÷ (1 × 2) = 2.'],
  ['mc4', 'g04', 'medium', 'Um valor muito grande de K (K >> 1) indica que:', 'o equilíbrio favorece os produtos', 'o equilíbrio favorece os reagentes', 'a reação não ocorre', 'as concentrações são todas iguais'],
  ['numd', 'g05', 'medium', 'No equilíbrio A ⇌ B, medem-se [A] = 2 e [B] = 1 mol/L. Qual é o Kc? (ex.: 0,5)', 0.5, 'Kc = [B] ÷ [A] = 1 ÷ 2 = 0,5.'],
  ['tf', 'g06', 'medium', 'A constante de equilíbrio só muda com a temperatura.', true, 'Concentração e pressão deslocam o equilíbrio mas não alteram K.'],
  ['mc4', 'g07', 'medium', 'Para uma reação exotérmica, aumentar a temperatura faz K:', 'diminuir', 'aumentar', 'não mudar', 'zerar'],
  ['tf', 'g08', 'medium', 'K pequeno (K << 1) indica que, no equilíbrio, há mais reagentes que produtos.', true, 'A reação direta é pouco favorecida.'],
  ['num', 'g09', 'hard', 'No equilíbrio A ⇌ B, [A] = 2 e [B] = 8 mol/L. Qual é o Kc? (responda só o número)', 4, 'Kc = 8 ÷ 2 = 4.'],
  ['mc4', 'g10', 'hard', 'Na expressão de K, as concentrações são de:', 'equilíbrio (mol/L)', 'estado inicial apenas', 'massas em gramas', 'volumes em litros'],
]);

add('qui-quociente-de-reacao', [
  ['mc4', 'g01', 'medium', 'O quociente da reação (Q) tem a mesma forma de K, mas usa:', 'concentrações de qualquer instante (não só do equilíbrio)', 'apenas concentrações de equilíbrio', 'pressões parciais sempre', 'massas dos sólidos'],
  ['tf', 'g02', 'medium', 'Se Q < K, a reação tende a ocorrer no sentido direto (formando produtos).', true, 'Faltam produtos: o sistema avança até Q = K.'],
  ['tf', 'g03', 'medium', 'Se Q > K, a reação tende a ocorrer no sentido inverso.', true, 'Há produtos em excesso: o sistema volta para os reagentes.'],
  ['numd', 'g04', 'medium', 'Para A + B ⇌ C com [A] = 2, [B] = 1 e [C] = 1 mol/L num instante, qual é o Q? (ex.: 0,5)', 0.5, 'Q = [C] ÷ ([A][B]) = 1 ÷ (2 × 1) = 0,5.'],
  ['mc4', 'g05', 'medium', 'Quando Q = K, o sistema está:', 'no equilíbrio', 'evoluindo para os produtos', 'evoluindo para os reagentes', 'sem reação possível'],
  ['tf', 'g06', 'medium', 'À medida que a reação evolui, Q varia até igualar K.', true, 'Q muda com as concentrações; K só com a temperatura.'],
  ['mc4', 'g07', 'medium', 'Para gases, o quociente Qp é escrito com:', 'pressões parciais', 'concentrações molares', 'massas', 'volumes molares'],
  ['tf', 'g08', 'medium', 'Sólidos e líquidos puros não aparecem no quociente da reação.', true, 'Mesma regra da constante de equilíbrio.'],
  ['mc4', 'g09', 'hard', 'Com K = 10 e Q = 1 num instante, a reação evolui:', 'para os produtos (Q < K)', 'para os reagentes (Q > K)', 'sem mudar', 'já está em equilíbrio'],
  ['tf', 'g10', 'hard', 'Q serve para prever o sentido de evolução de um sistema fora do equilíbrio.', true, 'É o critério de direção: Q comparado a K.'],
]);

add('qui-le-chatelier-concentracao-pressao', [
  ['mc4', 'g01', 'medium', 'Ao adicionar mais reagente a um equilíbrio, o sistema:', 'se desloca no sentido que consome o reagente adicionado', 'não se desloca', 'se desloca no sentido inverso sempre', 'para'],
  ['tf', 'g02', 'medium', 'Remover um produto desloca o equilíbrio no sentido direto.', true, 'O sistema repõe parte do produto retirado.'],
  ['mc4', 'g03', 'medium', 'Aumentar a pressão (reduzindo o volume) de um gasoso em equilíbrio desloca o sistema para:', 'o lado com menos mols de gás', 'o lado com mais mols de gás', 'nenhum lado', 'o lado sólido'],
  ['mc4', 'g04', 'medium', 'No N₂ + 3H₂ ⇌ 2NH₃ (4 mols à esquerda, 2 à direita), aumentar a pressão desloca o equilíbrio para:', 'a direita (formar NH₃)', 'a esquerda', 'nenhum lado', 'depende da temperatura'],
  ['tf', 'g05', 'medium', 'Adicionar gás inerte a volume constante não desloca o equilíbrio.', true, 'As pressões parciais dos reagentes não mudam.'],
  ['mc4', 'g06', 'medium', 'No processo de contato (SO₂ → SO₃), usa-se excesso de O₂ para:', 'deslocar o equilíbrio na direção dos produtos', 'resfriar a mistura', 'diminuir a pressão', 'parar a reação'],
  ['tf', 'g07', 'medium', 'O sistema, ao ser perturbado, opõe-se parcialmente à perturbação.', true, 'Nunca anula totalmente: consome parte do que foi adicionado ou repõe o que foi retirado.'],
  ['mc4', 'g08', 'medium', 'Retirar H₂ da mistura no equilíbrio N₂ + 3H₂ ⇌ 2NH₃ desloca o sistema para:', 'a esquerda (consumindo NH₃)', 'a direita', 'nenhum lado', 'formar mais N₂ apenas'],
  ['tf', 'g09', 'hard', 'Reduzir a pressão (aumentar o volume) favorece o lado com mais mols de gás.', true, 'O sistema se desloca para o lado que produz mais gás.'],
  ['mc4', 'g10', 'hard', 'Aumentar a concentração de um produto faz o equilíbrio:', 'se deslocar no sentido inverso', 'se deslocar no sentido direto', 'não se deslocar', 'aumentar K'],
]);

add('qui-le-chatelier-temperatura', [
  ['mc4', 'g01', 'medium', 'Numa reação exotérmica (ΔH < 0), aumentar a temperatura desloca o equilíbrio para:', 'o sentido inverso (reagentes)', 'o sentido direto (produtos)', 'nenhum sentido', 'dobrar K'],
  ['tf', 'g02', 'medium', 'Numa reação endotérmica, aumentar a temperatura desloca o equilíbrio no sentido direto.', true, 'O calor é "reagente": adicioná-lo favorece os produtos.'],
  ['mc4', 'g03', 'medium', 'Um catalisador no equilíbrio:', 'acelera as duas velocidades sem deslocar o equilíbrio', 'desloca para os produtos', 'desloca para os reagentes', 'aumenta K'],
  ['tf', 'g04', 'medium', 'Diminuir a temperatura favorece o sentido exotérmico da reação.', true, 'O sistema se "aquece" produzindo calor (sentido exotérmico).'],
  ['mc4', 'g05', 'medium', 'A constante de equilíbrio K depende de:', 'temperatura', 'pressão', 'concentrações', 'catalisador'],
  ['tf', 'g06', 'medium', 'O catalisador reduz a energia de ativação e acelera a chegada ao equilíbrio.', true, 'Não muda a posição do equilíbrio, só a velocidade.'],
  ['mc4', 'g07', 'medium', 'No processo Haber (exotérmico), a temperatura moderada (~450-500 °C) é usada porque:', 'é um compromisso entre velocidade e rendimento', 'aumenta o rendimento ao máximo', 'diminui a pressão necessária', 'anula o catalisador'],
  ['tf', 'g08', 'medium', 'Aumentar a temperatura aumenta a velocidade das reações (cinética), mesmo deslocando o equilíbrio.', true, 'Cinética e equilíbrio podem pedir condições opostas.'],
  ['mc4', 'g09', 'hard', 'Para uma reação endotérmica, esfriar o sistema desloca o equilíbrio para:', 'os reagentes (sentido inverso)', 'os produtos', 'nenhum lado', 'aumentar K'],
  ['tf', 'g10', 'hard', 'A posição do equilíbrio depende do sinal do ΔH quando a temperatura muda.', true, 'Exotérmica: calor é produto; endotérmica: calor é reagente.'],
]);

add('qui-aplicacoes-equilibrio', [
  ['mc4', 'g01', 'medium', 'No processo Haber (N₂ + 3H₂ ⇌ 2NH₃), usa-se alta pressão porque:', 'o equilíbrio desloca para o lado de menos mols de gás (o NH₃)', 'a pressão aumenta a temperatura', 'o catalisador precisa de pressão', 'diminui a viscosidade'],
  ['tf', 'g02', 'medium', 'Ao abrir uma garrafa de refrigerante, a pressão cai e o CO₂ escapa.', true, 'Solubilidade do gás cai com a pressão (lei de Henry).'],
  ['mc4', 'g03', 'medium', 'A hemoglobina transporta O₂ reversivelmente; em grande altitude (menos O₂ disponível), o corpo:', 'responde no longo prazo produzindo mais hemácias (via EPO)', 'para de respirar', 'fixa o carbono', 'diminui a temperatura', 'Menos O₂ desloca o equilíbrio de ligação; aos poucos, o organismo estimula mais glóbulos vermelhos.'],
  ['tf', 'g04', 'medium', 'Soluções-tampão resistem a mudanças de pH.', true, 'Tampão = ácido fraco + base conjugada (ou base fraca + ácido conjugado).'],
  ['mc4', 'g05', 'medium', 'A água mais quente dissolve menos O₂; peixes em água quente podem:', 'sofrer com a falta de O₂ dissolvido', 'ganhar peso', 'viver melhor', 'produzir mais O₂'],
  ['tf', 'g06', 'medium', 'No processo de contato, o excesso de O₂ desloca o equilíbrio 2SO₂ + O₂ ⇌ 2SO₃ para os produtos.', true, 'Aumentar um reagente favorece a produção.'],
  ['mc4', 'g07', 'medium', 'Um tampão é tipicamente formado por:', 'ácido fraco e seu íon conjugado (ou base fraca e seu ácido conjugado)', 'ácido forte e base forte', 'sal neutro e água', 'metal e ácido'],
  ['tf', 'g08', 'medium', 'A efervescência do comprimido efervescente em água envolve a liberação de CO₂.', true,
      'Ao dissolver, o equilíbrio do CO₂ se desloca e o gás escapa em bolhas.'],
  ['mc4', 'g09', 'hard', 'No equilíbrio do sistema CO₂/H₂CO₃/HCO₃⁻ em água, a adição de ácido desloca o sistema para:', 'formar mais CO₂ (gás)', 'consumir H⁺ para sempre', 'precipitar CaCO₃', 'aumentar o pH'],
  ['tf', 'g10', 'hard', 'O princípio de Le Chatelier explica o funcionamento de processos industriais como Haber e contato.', true, 'Concentração, pressão e temperatura são ajustadas para maximizar o produto.'],
]);

export default gen;