// Gerador de questões do tema Métrica e Versificação (6 skills, 60 questões).
// Todo gabarito é conceitual; uso:
//   node tools/content-generator/run.mjs tools/content-generator/por-metrica-e-versificacao.mjs content/portuguese/metrica-e-versificacao/questions/questoes.yml --write
import {
  trueFalse,
  mc4,
} from './lib.mjs';

const gen = [];

function add(skill, dados) {
  for (const q of dados) {
    const id = `${skill}-${q[1]}`;
    if (q[0] === 'tf') gen.push(trueFalse(id, q[2], skill, q[3], q[4], q[5]));
    else gen.push(mc4(id, q[2], skill, q[3], q[4], q[5], q[6], q[7], q[8]));
  }
}

add('por-verso-estrofe-rima', [
  ['mc4', 'g01', 'easy', 'Em um poema, cada linha é chamada de:', 'verso', 'estrofe', 'rima', 'sílaba'],
  ['tf', 'g02', 'easy', 'Estrofe é o conjunto de versos de um poema.', true, 'Pode ter duas, três, quatro ou mais linhas.'],
  ['mc4', 'g03', 'easy', 'A semelhança sonora no fim dos versos chama-se:', 'rima', 'ritmo', 'metro', 'pausa'],
  ['tf', 'g04', 'medium', 'Rima toante repete apenas as vogais finais; consoante repete vogais e consoantes.', true, 'Toante é mais fraca que a consoante.'],
  ['mc4', 'g05', 'medium', 'No esquema ABAB, a rima é:', 'alternada', 'emparelhada', 'interpolada', 'misturada'],
  ['tf', 'g06', 'medium', 'No esquema ABBA, a rima é interpolada.', true, 'O primeiro verso rima com o quarto, e o segundo com o terceiro.'],
  ['mc4', 'g07', 'medium', 'Um verso sem rima é chamado de:', 'verso branco', 'verso livre', 'verso alexandrino', 'verso redondo'],
  ['tf', 'g08', 'medium', 'Rima pobre ocorre entre palavras da mesma classe gramatical.', true, 'Rima rica ocorre entre classes diferentes.'],
  ['mc4', 'g09', 'hard', 'A rima emparelhada segue o esquema:', 'AABB', 'ABAB', 'ABBA', 'ABCD'],
  ['tf', 'g10', 'hard', 'A rima rara é pouco frequente e difícil de reproduzir.', true, 'Aumenta a expressividade do poema.'],
]);

add('por-metrica', [
  ['mc4', 'g01', 'easy', 'A contagem das sílabas poéticas de um verso chama-se:', 'escansão', 'rima', 'estrofe', 'aliteração'],
  ['tf', 'g02', 'easy', 'Na escansão, conta-se até a última sílaba tônica do verso.', true, 'As sílabas após a tônica não entram na contagem.'],
  ['mc4', 'g03', 'easy', 'A redondilha maior tem:', 'sete sílabas poéticas', 'cinco sílabas poéticas', 'dez sílabas poéticas', 'doze sílabas poéticas'],
  ['tf', 'g04', 'medium', 'A redondilha menor tem cinco sílabas poéticas.', true, 'É o verso popular mais curto.'],
  ['mc4', 'g05', 'medium', 'O verso decassílabo tem:', 'dez sílabas poéticas', 'oito sílabas poéticas', 'doze sílabas poéticas', 'onze sílabas poéticas'],
  ['tf', 'g06', 'medium', 'O alexandrino é um verso de doze sílabas poéticas.', true, 'Muito usado no Parnasianismo.'],
  ['mc4', 'g07', 'medium', 'Na escansão, vogais que se encontram podem se fundir em uma só sílaba. Esse fenômeno é:', 'elisão', 'diérese', 'sinérese', 'hiato'],
  ['tf', 'g08', 'medium', 'A Canção do Exílio, de Gonçalves Dias, usa redondilha maior.', true, 'Versos de sete sílabas poéticas.'],
  ['mc4', 'g09', 'hard', 'O decassílabo heroico tem acentos nas sílabas:', 'sexta e décima', 'quarta e oitava', 'terceira e nona', 'primeira e quinta'],
  ['tf', 'g10', 'hard', 'A sílaba poética não coincide sempre com a sílaba gramatical.', true, 'A escansão ajusta as sílabas ao ritmo do verso.'],
]);

add('por-figuras-de-som', [
  ['mc4', 'g01', 'easy', 'A repetição de consoantes em um verso chama-se:', 'aliteração', 'assonância', 'onomatopeia', 'paronomásia'],
  ['tf', 'g02', 'easy', 'A assonância repete vogais.', true, 'Cria musicalidade e reforça imagens.'],
  ['mc4', 'g03', 'easy', 'Palavra que imita um som é:', 'onomatopeia', 'metáfora', 'hipérbole', 'antítese'],
  ['tf', 'g04', 'medium', 'A paronomásia aproxima palavras de som parecido.', true, 'Ex.: quem casa quer casa.'],
  ['mc4', 'g05', 'medium', 'Em "O vento uiva na varanda", a repetição do som de v é exemplo de:', 'aliteração', 'rima rica', 'métrica regular', 'estrofe de três versos'],
  ['tf', 'g06', 'medium', 'A aliteração pode reforçar o ritmo e o sentido de um poema.', true, 'Os sons contribuem para a expressividade.'],
  ['mc4', 'g07', 'medium', 'A repetição de vogais em um verso é chamada de:', 'assonância', 'aliteração', 'anáfora', 'elipse'],
  ['tf', 'g08', 'medium', 'O ritmo poético resulta da combinação de sons e pausas.', true, 'Não depende só da métrica.'],
  ['mc4', 'g09', 'hard', 'A figura que repete a mesma palavra no início de versos é:', 'anáfora', 'assonância', 'eco', 'paronomásia'],
  ['tf', 'g10', 'hard', 'Figuras de som contribuem para a musicalidade do texto poético.', true, 'Som e sentido caminham juntos.'],
]);

add('por-formas-fixas-e-soneto', [
  ['mc4', 'g01', 'easy', 'O soneto é um poema de:', 'catorze versos', 'dez versos', 'doze versos', 'oito versos'],
  ['tf', 'g02', 'easy', 'O soneto clássico é composto de dois quartetos e dois tercetos.', true, 'Catorze versos no total.'],
  ['mc4', 'g03', 'easy', 'O haicai é uma forma fixa de:', 'três versos (5, 7 e 5 sílabas)', 'quatro versos alexandrinos', 'catorze versos', 'oito versos decassílabos'],
  ['tf', 'g04', 'medium', 'O soneto italiano tem esquema de rimas ABBA ABBA CDC DCD.', true, 'Dois quartetos e dois tercetos.'],
  ['mc4', 'g05', 'medium', 'A estrofe de quatro versos heptassílabos é chamada de:', 'quadra', 'oitava', 'terceto', 'dístico'],
  ['tf', 'g06', 'medium', 'Os Lusíadas usam a oitava rima, estrofes de oito versos decassílabos.', true, 'Forma épica renascentista.'],
  ['mc4', 'g07', 'medium', 'O soneto inglês ou shakespeariano organiza-se em:', 'três quartetos e um dístico', 'dois quartetos e dois tercetos', 'quatro tercetos e um verso solto', 'duas quadras e uma sextilha'],
  ['tf', 'g08', 'medium', 'O haicai é originário do Japão.', true, 'Forma breve ligada à natureza e ao instante.'],
  ['mc4', 'g09', 'hard', 'A chave de ouro do soneto é:', 'o último terceto, com fecho marcante', 'o primeiro quarteto', 'o título', 'a dedicatória'],
  ['tf', 'g10', 'hard', 'A trova é uma forma de quatro versos, geralmente heptassílabos, com rima.', true, 'Forma popular ibérica e brasileira.'],
]);

add('por-leitura-de-poemas', [
  ['mc4', 'g01', 'easy', 'O eu lírico é:', 'a voz que fala no poema, distinta do autor', 'o nome do poeta', 'o leitor', 'o narrador de romance'],
  ['tf', 'g02', 'easy', 'O eu lírico é sempre o próprio autor do poema.', false, 'O eu lírico é uma voz criada pelo poeta.'],
  ['mc4', 'g03', 'easy', 'Minha terra tem palmeiras é verso de:', 'Canção do Exílio', 'Os Lusíadas', 'A Rosa do Povo', 'Morte e Vida Severina'],
  ['tf', 'g04', 'medium', 'A leitura de um poema deve considerar ritmo, imagens e escolha de palavras.', true, 'Forma e conteúdo são inseparáveis.'],
  ['mc4', 'g05', 'medium', 'Em Vou-me embora pra Pasárgada, o eu lírico expressa:', 'o desejo de fuga para um lugar ideal', 'a vida rural realista', 'o amor pela cidade grande', 'a fé religiosa'],
  ['tf', 'g06', 'medium', 'A conotação é a linguagem figurada, com sentidos além do literal.', true, 'A poesia explora muito a conotação.'],
  ['mc4', 'g07', 'medium', 'I-Juca-Pirama é obra de:', 'Gonçalves Dias', 'Drummond', 'Manuel Bandeira', 'João Cabral'],
  ['tf', 'g08', 'medium', 'O título e a disposição dos versos fazem parte do sentido do poema.', true, 'O aspecto visual também significa.'],
  ['mc4', 'g09', 'hard', 'Em A Máquina do Mundo, de Drummond, o eu lírico:', 'recusa a revelação oferecida', 'aceita a revelação', 'descreve uma fábrica', 'fala de uma viagem ao mar'],
  ['tf', 'g10', 'hard', 'Um poema pode ser lido nos níveis sonoro, semântico e imagético.', true, 'Camadas de sentido se sobrepõem.'],
]);

add('por-verso-livre-e-concretismo', [
  ['mc4', 'g01', 'easy', 'O verso livre caracteriza-se por:', 'não seguir métrica fixa', 'ter sempre dez sílabas', 'rimar sempre em parelha', 'usar só alexandrinos'],
  ['tf', 'g02', 'easy', 'O verso livre dispensa rima e metro regular.', true, 'O ritmo vem da própria fala e das imagens.'],
  ['mc4', 'g03', 'easy', 'O concretismo brasileiro surgiu na década de:', '1950', '1920', '1890', '1970'],
  ['tf', 'g04', 'medium', 'O concretismo usa o espaço gráfico da página como elemento expressivo.', true, 'A palavra é tratada também como imagem.'],
  ['mc4', 'g05', 'medium', 'São expoentes do concretismo brasileiro:', 'Augusto de Campos, Haroldo de Campos e Décio Pignatari', 'Drummond, Murilo Mendes e Jorge de Lima', 'Gonçalves Dias e Castro Alves', 'Ziraldo e Ruth Rocha'],
  ['tf', 'g06', 'medium', 'A revista Noigandres foi ligada ao concretismo.', true, 'O grupo publicou poemas e manifestos.'],
  ['mc4', 'g07', 'medium', 'O poema-objeto concretista valoriza:', 'a materialidade visual da palavra', 'a rima rica', 'a métrica parnasiana', 'o soneto'],
  ['tf', 'g08', 'medium', 'O verso livre foi adotado pelos modernistas de 22.', true, 'Mário de Andrade e Oswald de Andrade o usaram.'],
  ['mc4', 'g09', 'hard', 'O concretismo aproximou a poesia de:', 'artes visuais e design', 'romance naturalista', 'teatro medieval', 'crônica jornalística'],
  ['tf', 'g10', 'hard', 'A poesia marginal dos anos 1970 dialogou com o concretismo e com a contracultura.', true, 'Mimeógrafos e linguagem coloquial marcaram a época.'],
]);

export default gen;
