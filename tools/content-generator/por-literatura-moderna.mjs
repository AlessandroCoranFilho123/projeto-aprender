// Gerador de questões do tema Literatura Moderna e Contemporânea (7 skills, 70 questões).
// Todo gabarito é conceitual; uso:
//   node tools/content-generator/run.mjs tools/content-generator/por-literatura-moderna.mjs content/portuguese/literatura-moderna/questions/questoes.yml --write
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

add('por-semana-de-22', [
  ['mc4', 'g01', 'easy', 'A Semana de Arte Moderna ocorreu em:', 'fevereiro de 1922, em São Paulo', '1930, no Rio de Janeiro', '1945, em São Paulo', '1900, no Rio de Janeiro'],
  ['tf', 'g02', 'easy', 'A Semana de 22 rompeu com o academicismo e o Parnasianismo.', true, 'O evento propôs uma arte nova, brasileira e livre.'],
  ['mc4', 'g03', 'easy', 'Foi um dos organizadores da Semana de 22:', 'Mário de Andrade', 'Machado de Assis', 'Castro Alves', 'Olavo Bilac'],
  ['tf', 'g04', 'medium', 'O público vaiou parte das apresentações da Semana, como a exposição de Anita Malfatti.', true, 'A ruptura modernista gerou escândalo na elite conservadora.'],
  ['mc4', 'g05', 'medium', 'A Semana de 22 incluiu exposição de artes plásticas com obras de:', 'Anita Malfatti e Di Cavalcanti', 'Aleijadinho e Mestre Ataíde', 'Portinari e Segall apenas', 'Rodin e Monet'],
  ['tf', 'g06', 'medium', 'O Modernismo buscou uma arte brasileira, valorizando a cultura nacional.', true, 'Buscava identidade própria, sem copiar a Europa.'],
  ['mc4', 'g07', 'medium', 'O marco simbólico do Modernismo brasileiro é:', 'a Semana de Arte Moderna de 1922', 'a publicação de Os Lusíadas', 'o romance O Guarani', 'a fundação da ABL'],
  ['tf', 'g08', 'medium', 'Heitor Villa-Lobos participou da Semana de 22 com concertos.', true, 'Música também entrou na renovação modernista.'],
  ['mc4', 'g09', 'hard', 'A fase heroica do Modernismo (1922 a 1930) caracteriza-se por:', 'espírito de ruptura, humor e verso livre', 'rigor parnasiano e rimas ricas', 'idealização medieval', 'poesia bucólica'],
  ['tf', 'g10', 'hard', 'O Manifesto Antropófago (1928), de Oswald de Andrade, propõe devorar a cultura estrangeira para criar algo novo.', true, 'Antropofagia cultural: assimilação crítica.'],
]);

add('por-modernismo-1-geracao', [
  ['mc4', 'g01', 'easy', 'Macunaíma, o herói sem nenhum caráter, é obra de:', 'Mário de Andrade', 'Oswald de Andrade', 'Graciliano Ramos', 'Jorge Amado'],
  ['tf', 'g02', 'easy', 'Oswald de Andrade escreveu o Manifesto Pau-Brasil.', true, 'Publicado em 1924, valorizava a cultura brasileira.'],
  ['mc4', 'g03', 'easy', 'A revista que marcou o início do Modernismo brasileiro foi:', 'Klaxon', 'Os Lusíadas', 'Revista de Antropofagia apenas', 'Veja'],
  ['tf', 'g04', 'medium', 'A 1ª geração modernista é chamada de fase heroica.', true, 'Momento de destruição de padrões e experimentação.'],
  ['mc4', 'g05', 'medium', 'Pauliceia Desvairada, de Mário de Andrade, é:', 'um livro de poesia', 'um romance naturalista', 'uma peça de teatro clássico', 'um tratado de gramática'],
  ['tf', 'g06', 'medium', 'O verso livre e a linguagem coloquial marcam a 1ª geração modernista.', true, 'Liberdade formal e aproximação da fala brasileira.'],
  ['mc4', 'g07', 'medium', 'Memórias Sentimentais de João Miramar é de:', 'Oswald de Andrade', 'Mário de Andrade', 'Manuel Bandeira', 'Cassiano Ricardo'],
  ['tf', 'g08', 'medium', 'Tarsila do Amaral e Anita Malfatti participaram do movimento modernista.', true, 'As artes plásticas integraram a renovação.'],
  ['mc4', 'g09', 'hard', 'O grupo verde-amarelo e o movimento da Anta valorizavam:', 'um nacionalismo ufanista', 'a arte europeia clássica', 'o romantismo medieval', 'a poesia parnasiana'],
  ['tf', 'g10', 'hard', 'Mário de Andrade pesquisou o folclore e a música popular brasileira.', true, 'Autor de Danças Dramáticas do Brasil e ensaios sobre música.'],
]);

add('por-modernismo-2-geracao', [
  ['mc4', 'g01', 'easy', 'Vidas Secas é obra de:', 'Graciliano Ramos', 'Rachel de Queiroz', 'Jorge Amado', 'Érico Veríssimo'],
  ['tf', 'g02', 'easy', 'O romance de 30 retrata a seca e a miséria no Nordeste.', true, 'Crítica social e regionalismo marcam a geração.'],
  ['mc4', 'g03', 'easy', 'O Quinze é obra de:', 'Rachel de Queiroz', 'Clarice Lispector', 'Cecília Meireles', 'Lygia Fagundes Telles'],
  ['tf', 'g04', 'medium', 'Capitães da Areia é obra de Jorge Amado.', true, 'Romance sobre meninos de rua em Salvador.'],
  ['mc4', 'g05', 'medium', 'A poesia de Carlos Drummond de Andrade pertence à:', '2ª geração modernista', '1ª geração modernista', '3ª geração modernista', 'literatura contemporânea'],
  ['tf', 'g06', 'medium', 'O romance de 30 tem caráter de crítica social.', true, 'Denunciava desigualdades do país.'],
  ['mc4', 'g07', 'medium', 'Fogo Morto é obra de:', 'José Lins do Rego', 'Graciliano Ramos', 'Jorge Amado', 'Érico Veríssimo'],
  ['tf', 'g08', 'medium', 'O Tempo e o Vento é obra de Érico Veríssimo.', true, 'Saga da formação do Rio Grande do Sul.'],
  ['mc4', 'g09', 'hard', 'São Bernardo, de Graciliano Ramos, narra:', 'a ascensão e a decadência de Paulo Honório', 'a vida dos retirantes da seca', 'a infância de um menino de engenho', 'a boemia carioca'],
  ['tf', 'g10', 'hard', 'A 2ª geração abrange a poesia de Cecília Meireles, Murilo Mendes e Vinicius de Moraes.', true, 'Geração de 30 na poesia e no romance.'],
]);

add('por-modernismo-3-geracao', [
  ['mc4', 'g01', 'easy', 'Grande Sertão: Veredas é obra de:', 'Guimarães Rosa', 'Graciliano Ramos', 'Clarice Lispector', 'Jorge Amado'],
  ['tf', 'g02', 'easy', 'A 3ª geração modernista é conhecida como Geração de 45.', true, 'Rigor formal e renovação da linguagem.'],
  ['mc4', 'g03', 'easy', 'Perto do Coração Selvagem é obra de:', 'Clarice Lispector', 'Cecília Meireles', 'Rachel de Queiroz', 'Lygia Bojunga'],
  ['tf', 'g04', 'medium', 'João Cabral de Melo Neto é conhecido pelo rigor formal e pela poesia da pedra.', true, 'Autor de Morte e Vida Severina.'],
  ['mc4', 'g05', 'medium', 'O concretismo brasileiro (1956) tem como expoentes:', 'Haroldo de Campos, Augusto de Campos e Décio Pignatari', 'Drummond, Murilo Mendes e Jorge de Lima', 'Mário de Andrade e Oswald de Andrade', 'Castro Alves e Álvares de Azevedo'],
  ['tf', 'g06', 'medium', 'Grande Sertão: Veredas inova ao misturar oralidade e monólogo interior.', true, 'Riobaldo narra suas memórias em fluxo oral.'],
  ['mc4', 'g07', 'medium', 'Morte e Vida Severina é obra de:', 'João Cabral de Melo Neto', 'Guimarães Rosa', 'Drummond', 'Vinicius de Moraes'],
  ['tf', 'g08', 'medium', 'Clarice Lispector explora a interioridade e o fluxo de consciência.', true, 'A epifania e o estranhamento marcam sua prosa.'],
  ['mc4', 'g09', 'hard', 'A Geração de 45 buscou:', 'rigor formal e retorno a formas fixas', 'verso livre e humor', 'poesia social e jornalística', 'experimentalismo concretista'],
  ['tf', 'g10', 'hard', 'Guimarães Rosa recria a linguagem sertaneja em sua obra.', true, 'Neologismos e sintaxe própria do sertão.'],
]);

add('por-literatura-contemporanea', [
  ['mc4', 'g01', 'easy', 'A poesia marginal brasileira surgiu com força na década de:', '1970', '1920', '1940', '1900'],
  ['tf', 'g02', 'easy', 'Paulo Leminski foi um poeta ligado à poesia marginal e ao concretismo.', true, 'Autor de Distraídos Venceremos e Catatau.'],
  ['mc4', 'g03', 'easy', 'É nome de destaque da literatura periférica brasileira:', 'Ferréz', 'Olavo Bilac', 'Castro Alves', 'Aluísio Azevedo'],
  ['tf', 'g04', 'medium', 'Conceição Evaristo aborda a experiência da mulher negra em sua obra.', true, 'Autora de Ponciá Vicêncio e Olhos d Água.'],
  ['mc4', 'g05', 'medium', 'Leite Derramado é romance de:', 'Chico Buarque', 'Milton Hatoum', 'Michel Laub', 'Daniel Galera'],
  ['tf', 'g06', 'medium', 'A autoficção mistura elementos autobiográficos com ficção.', true, 'Tendência forte na literatura contemporânea.'],
  ['mc4', 'g07', 'medium', 'Relato de um Certo Oriente é obra de:', 'Milton Hatoum', 'Chico Buarque', 'Ferréz', 'Paulo Leminski'],
  ['tf', 'g08', 'medium', 'A ditadura militar (1964 a 1985) marcou a literatura brasileira com censura e engajamento.', true, 'Artistas sofreram perseguição e exílio.'],
  ['mc4', 'g09', 'hard', 'A literatura brasileira contemporânea caracteriza-se por:', 'diversidade de vozes, suportes e temas', 'uniformidade de estilo', 'retorno ao Parnasianismo', 'abandono da prosa'],
  ['tf', 'g10', 'hard', 'A literatura contemporânea inclui a produção de autores da periferia urbana.', true, 'Vozes antes excluídas ganham espaço editorial.'],
]);

add('por-drummond', [
  ['mc4', 'g01', 'easy', 'Carlos Drummond de Andrade nasceu em:', 'Itabira, Minas Gerais', 'Salvador, Bahia', 'Recife, Pernambuco', 'Porto Alegre, Rio Grande do Sul'],
  ['tf', 'g02', 'easy', 'No meio do caminho tinha uma pedra é verso de Drummond.', true, 'Poema publicado em 1928 e depois em Alguma Poesia.'],
  ['mc4', 'g03', 'easy', 'O livro de estreia de Drummond é:', 'Alguma Poesia (1930)', 'Claro Enigma (1951)', 'A Rosa do Povo (1945)', 'Sentimento do Mundo (1940)'],
  ['tf', 'g04', 'medium', 'Drummond pertence à 2ª geração modernista.', true, 'Geração de 30 na poesia.'],
  ['mc4', 'g05', 'medium', 'E agora, José? é um poema de:', 'Carlos Drummond de Andrade', 'Manuel Bandeira', 'Vinicius de Moraes', 'João Cabral de Melo Neto'],
  ['tf', 'g06', 'medium', 'A poesia de Drummond combina ironia, cotidiano e reflexão existencial.', true, 'O eu lírico questiona o mundo e a própria identidade.'],
  ['mc4', 'g07', 'medium', 'A Rosa do Povo (1945) é marcada por:', 'poesia social e solidariedade', 'poesia bucólica e pastoril', 'sonetos parnasianos', 'poesia religiosa medieval'],
  ['tf', 'g08', 'medium', 'Drummond trabalhou como funcionário público no Rio de Janeiro.', true, 'Chefiou seção no Ministério da Educação.'],
  ['mc4', 'g09', 'hard', 'Confidência do Itabirano trata de:', 'memória, origem e relação com a cidade natal', 'uma viagem a Portugal', 'uma declaração de amor', 'uma sátira política'],
  ['tf', 'g10', 'hard', 'Claro Enigma (1951) marca uma fase mais reflexiva e metafísica de Drummond.', true, 'Retomada de formas clássicas e meditação.'],
]);

add('por-literatura-infantojuvenil', [
  ['mc4', 'g01', 'easy', 'Monteiro Lobato criou:', 'o Sítio do Picapau Amarelo', 'a Turma da Mônica', 'o Menino Maluquinho', 'a Bolsa Amarela'],
  ['tf', 'g02', 'easy', 'Emília, Narizinho e Pedrinho são personagens de Monteiro Lobato.', true, 'O universo do Sítio do Picapau Amarelo.'],
  ['mc4', 'g03', 'easy', 'O Menino Maluquinho é obra de:', 'Ziraldo', 'Ruth Rocha', 'Lygia Bojunga', 'Pedro Bandeira'],
  ['tf', 'g04', 'medium', 'A Bolsa Amarela é obra de Lygia Bojunga.', true, 'Romance infantojuvenil premiado.'],
  ['mc4', 'g05', 'medium', 'Marcelo, Marmelo, Martelo é obra de:', 'Ruth Rocha', 'Ana Maria Machado', 'Ziraldo', 'Cecília Meireles'],
  ['tf', 'g06', 'medium', 'A literatura infantojuvenil pode formar leitores e tratar temas sociais.', true, 'Não se limita a entretenimento.'],
  ['mc4', 'g07', 'medium', 'A Arca de Noé é obra infantil de:', 'Vinicius de Moraes', 'Drummond', 'João Cabral', 'Manuel Bandeira'],
  ['tf', 'g08', 'medium', 'Lobato publicou A Menina do Narizinho Arrebitado em 1920.', true, 'Primeiro livro da série do Sítio.'],
  ['mc4', 'g09', 'hard', 'O Visconde de Sabugosa é:', 'um sabugo de milho animado e cientista', 'um menino do sítio', 'uma boneca de pano', 'um tio avarento'],
  ['tf', 'g10', 'hard', 'Ou Isto ou Aquilo é obra infantil de Cecília Meireles.', true, 'Poesia infantil com jogos sonoros.'],
]);

export default gen;
