// Gerador de questões do tema Radioatividade (6 skills, 60 questões).
// Todo gabarito numérico é calculado aqui. Uso:
//   node tools/content-generator/run.mjs tools/content-generator/qui-radioatividade.mjs content/chemistry/radioatividade/questions/questoes.yml --write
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

add('qui-nucleos-radioativos', [
  ['mc4', 'g01', 'easy', 'Radioatividade é:', 'o decaimento espontâneo de núcleos instáveis com emissão de radiação', 'a reação entre átomos', 'a fusão de núcleos leves', 'a ionização química'],
  ['tf', 'g02', 'easy', 'O decaimento radioativo é espontâneo e aleatório: não se prevê quando cada núcleo decairá.', true, 'Prevê-se apenas o comportamento estatístico (meia-vida).'],
  ['mc4', 'g03', 'easy', 'Isótopos são átomos com:', 'mesmo número de prótons e números de nêutrons diferentes', 'mesmos nêutrons e prótons diferentes', 'mesma massa e mesmo Z', 'carga diferente'],
  ['num', 'g04', 'medium', 'O urânio-238 tem número atômico 92. Quantos nêutrons ele possui? (responda só o número)', 146, 'N = A − Z = 238 − 92 = 146 nêutrons.'],
  ['mc4', 'g05', 'medium', 'A partícula alfa (α) é:', 'um núcleo de hélio (2 prótons e 2 nêutrons)', 'um elétron', 'um fóton de alta energia', 'um nêutron livre'],
  ['tf', 'g06', 'medium', 'No decaimento beta (β−), um nêutron do núcleo se converte em próton e elétron.', true, 'O elétron é emitido; Z aumenta em 1.'],
  ['mc4', 'g07', 'medium', 'A radiação gama (γ) é:', 'eletromagnética de alta energia, sem massa nem carga', 'um núcleo de hélio', 'um elétron rápido', 'um próton'],
  ['num', 'g08', 'medium', 'O rádio-226 (Z = 88) emite uma partícula alfa. Qual é o número de massa do novo núcleo? (responda só o número)', 222, 'Emissão α: A diminui 4: 226 − 4 = 222.'],
  ['tf', 'g09', 'medium', 'Após emissão alfa, o número atômico do núcleo diminui em 2 unidades.', true, 'Perda de 2 prótons: Z − 2.'],
  ['mc4', 'g10', 'hard', 'A instabilidade nuclear está associada a:', 'excesso de nucleons ou razão nêtron/próton inadequada', 'excesso de elétrons', 'ligações iônicas fracas', 'alta eletronegatividade'],
]);

add('qui-tipos-de-radiacao', [
  ['mc4', 'g01', 'easy', 'A radiação alfa é detida por:', 'uma folha de papel', 'chumbo de 10 cm', 'concreto', 'não é detida'],
  ['tf', 'g02', 'easy', 'A radiação beta é detida por uma placa fina de alumínio.', true, 'Alguns milímetros de alumínio param as partículas beta.'],
  ['mc4', 'g03', 'easy', 'A radiação gama exige blindagem de:', 'chumbo ou concreto espesso', 'papel', 'roupa', 'vidro fino'],
  ['tf', 'g04', 'medium', 'O poder de ionização segue a ordem: alfa > beta > gama.', true, 'A alfa, com carga dupla e massa, ioniza muito mais.'],
  ['mc4', 'g05', 'medium', 'O poder de penetração segue a ordem:', 'gama > beta > alfa', 'alfa > beta > gama', 'beta > alfa > gama', 'todos iguais'],
  ['tf', 'g06', 'medium', 'A partícula beta (β−) é um elétron emitido pelo núcleo.', true, 'Nasce da conversão nêutron → próton + elétron.'],
  ['mc4', 'g07', 'medium', 'O pósitron (β+) é:', 'a antipartícula do elétron (mesma massa, carga positiva)', 'um próton leve', 'um nêutron carregado', 'um fóton'],
  ['tf', 'g08', 'medium', 'Radiações particuladas (alfa e beta) e eletromagnéticas (gama) são tipos distintos de radiação nuclear.', true,
      'Alfa e beta são partículas; gama é onda eletromagnética.'],
  ['mc4', 'g09', 'hard', 'A radiação de nêutrons é blindada eficazmente por:', 'materiais ricos em hidrogênio (água, parafina)', 'chumbo fino', 'papel', 'vidro'],
  ['tf', 'g10', 'hard', 'Quanto maior a massa e a carga da partícula, maior o poder ionizante e menor a penetração.', true, 'Alfa: máxima ionização, mínimo alcance no ar.'],
]);

add('qui-meia-vida', [
  ['mc4', 'g01', 'medium', 'A meia-vida (t½) é o tempo necessário para:', 'metade dos núcleos de uma amostra decair', 'todo o material acabar', 'a atividade dobrar', 'o material estabilizar'],
  ['num', 'g02', 'medium', 'Amostra de 80 g com meia-vida de 5 anos. Quantos gramas restam após 10 anos? (responda só o número)', 20, '2 meias-vidas: 80 → 40 → 20 g.'],
  ['tf', 'g03', 'medium', 'Após 2 meias-vidas, resta 1/4 da amostra inicial.', true, 'Cada meia-vida corta pela metade.'],
  ['num', 'g04', 'medium', 'Quantas meias-vidas são necessárias para restar 1/8 da amostra inicial? (responda só o número)', 3, '1/2 → 1/4 → 1/8: 3 meias-vidas.'],
  ['mc4', 'g05', 'medium', 'O decaimento radioativo é:', 'exponencial: a cada meia-vida resta metade', 'linear: acaba em tempo fixo', 'aleatório por amostra, constante em média', 'cíclico'],
  ['tf', 'g06', 'medium', 'A meia-vida é uma constante característica de cada isótopo radioativo.', true, 'Não depende da idade da amostra nem das condições externas.'],
  ['num', 'g07', 'medium', 'Amostra de 48 mg com meia-vida de 6 h. Quantos mg restam após 18 h? (responda só o número)', 6, '3 meias-vidas: 48 → 24 → 12 → 6 mg.'],
  ['mc4', 'g08', 'medium', 'A atividade de uma amostra radioativa:', 'diminui exponencialmente com o tempo', 'permanece constante', 'aumenta com a massa', 'dobra a cada meia-vida'],
  ['num', 'g09', 'hard', 'Amostra de 32 g. Quanto resta após 3 meias-vidas? (responda só o número)', 4, '32 → 16 → 8 → 4 g.'],
  ['tf', 'g10', 'hard', 'Matematicamente, a amostra nunca chega a zero: a quantidade tende a zero exponencialmente.', true, 'Na prática, resta um número final de átomos.'],
]);

add('qui-datacao-por-carbono-14', [
  ['mc4', 'g01', 'medium', 'O carbono-14 é produzido na atmosfera principalmente por:', 'ação de raios cósmicos sobre o nitrogênio-14', 'decaimento do urânio', 'vulcões', 'fotossíntese'],
  ['tf', 'g02', 'medium', 'Organismos vivos trocam carbono com o meio: ao morrer, o C-14 começa a decair.', true, 'Sem reposição, a proporção C-14/C-12 cai.'],
  ['mc4', 'g03', 'medium', 'A datação por carbono-14 estima a idade de:', 'materiais orgânicos (madeira, osso, tecido)', 'rochas ígneas', 'metal fundido', 'vidro'],
  ['num', 'g04', 'medium', 'Uma amostra tem 1/4 do C-14 de um organismo vivo (t½ = 5730 anos). Qual é a idade? (responda só o número)', 11460, '2 meias-vidas: 2 × 5730 = 11460 anos.'],
  ['tf', 'g05', 'medium', 'O método é confiável até cerca de 50 000 anos.', true, 'Depois disso resta C-14 insuficiente para medir.'],
  ['mc4', 'g06', 'medium', 'A proporção C-14/C-12 em organismos vivos é mantida porque:', 'há troca contínua de carbono com a atmosfera e os alimentos', 'o carbono é imortal', 'a fotossíntese cria C-14', 'os decompositores repõem'],
  ['num', 'g07', 'medium', 'Uma amostra com 1/8 do C-14 vivo (t½ = 5730 anos). Qual é a idade? (responda só o número)', 17190, '3 meias-vidas: 3 × 5730 = 17190 anos.'],
  ['tf', 'g08', 'medium', 'Rochas e fósseis mineralizados exigem outros métodos (urânio-chumbo, potássio-argônio).', true, 'O C-14 só data material orgânico.'],
  ['mc4', 'g09', 'hard', 'A datação por C-14 foi desenvolvida por:', 'Willard Libby (prêmio Nobel em 1960)', 'Marie Curie', 'Rutherford', 'Chadwick'],
  ['tf', 'g10', 'hard', 'Contaminação da amostra por carbono moderno pode falsear o resultado.', true, 'Por isso as amostras passam por limpeza rigorosa.'],
]);

add('qui-usos-da-radioatividade', [
  ['mc4', 'g01', 'easy', 'Na radioterapia, o cobalto-60 é usado para:', 'destruir células tumorais com radiação gama', 'vacinar pacientes', 'medir pressão', 'aumentar a imunidade'],
  ['tf', 'g02', 'easy', 'O iodo-131 é usado no diagnóstico e tratamento de doenças da tireoide.', true, 'A tireoide concentra iodo: alvo natural do radiofármaco.'],
  ['mc4', 'g03', 'easy', 'Detectores de fumaça residenciais contêm uma quantidade mínima de:', 'amerício-241', 'urânio-235', 'carbono-14', 'polônio-210'],
  ['tf', 'g04', 'medium', 'Radiofármacos são traçadores usados em exames de medicina nuclear.', true, 'A imagem mostra a distribuição do radiofármaco no órgão.'],
  ['mc4', 'g05', 'medium', 'Em usinas nucleares, a energia é gerada pela:', 'fissão de núcleos pesados (urânio)', 'fusão de hélio', 'combustão do urânio', 'decaimento químico'],
  ['tf', 'g06', 'medium', 'A irradiação gama esteriliza material médico e alimentos.', true, 'Destrói microrganismos sem aquecer os produtos.'],
  ['mc4', 'g07', 'medium', 'Na agricultura, a mutagênese com radiação serve para:', 'obter novas variedades de cultivares', 'matar pragas das plantas', 'adubar o solo', 'medir a umidade'],
  ['tf', 'g08', 'medium', 'Traçadores radioativos detectam vazamentos em dutos subterrâneos.', true, 'Injeta-se o traçador e rastreia-se sua chegada.'],
  ['mc4', 'g09', 'hard', 'Na tomografia por emissão de pósitrons (PET), usa-se:', 'um radiofármaco emissor de pósitrons', 'raios X externos', 'ultrassom', 'radiação alfa'],
  ['tf', 'g10', 'hard', 'A datação por carbono-14 é uma aplicação da radioatividade na arqueologia.', true, 'Idade de materiais orgânicos até ~50 000 anos.'],
]);

add('qui-protecao-radiologica', [
  ['mc4', 'g01', 'medium', 'Os três fatores da proteção radiológica são:', 'tempo, distância e blindagem', 'temperatura, pressão e volume', 'dose, velocidade e tempo', 'fonte, detector e sombra'],
  ['tf', 'g02', 'medium', 'Dobrar a distância da fonte reduz a intensidade da radiação a um quarto.', true, 'Lei do inverso do quadrado: I ∝ 1/d².'],
  ['mc4', 'g03', 'medium', 'Aventais de chumbo em salas de raio X servem para:', 'proteger profissionais da radiação dispersa', 'aumentar a imagem', 'reduzir a dor', 'fixar o aparelho'],
  ['tf', 'g04', 'medium', 'O princípio ALARA busca manter a dose no menor nível razoavelmente possível.', true, 'Os critérios de justificativa, otimização e limite de dose orientam a prática.'],
  ['num', 'g05', 'medium', 'A dose a 1 m é 80 mSv. Qual é a dose a 2 m? (responda só o número, em mSv)', 20, 'Inverso do quadrado: 80 ÷ 2² = 20 mSv.'],
  ['mc4', 'g06', 'medium', 'Dosímetros pessoais servem para:', 'monitorar a dose cumulativa recebida pelo trabalhador', 'medir a temperatura corporal', 'detectar incêndios', 'aumentar a dose segura'],
  ['tf', 'g07', 'medium', 'O gás radônio (filho do urânio do solo) pode se acumular em ambientes fechados.', true, 'É a segunda causa principal de câncer de pulmão.'],
  ['mc4', 'g08', 'medium', 'A "dose equivalente de banana" existe porque a banana contém:', 'potássio-40 levemente radioativo', 'urânio natural', 'carbono-14 artificial', 'mercúrio'],
  ['tf', 'g09', 'medium', 'Irradiação (exposição) e contaminação (material radioativo no corpo) são situações diferentes.', true, 'Com a fonte afastada, cessa a irradiação.'],
  ['num', 'g10', 'hard', 'A dose a 2 m é 48 mSv. Qual é a dose a 4 m? (responda só o número, em mSv)', 12, '48 ÷ 2² = 12 mSv (inverso do quadrado).'],
]);

export default gen;