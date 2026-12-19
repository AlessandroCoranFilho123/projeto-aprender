// Gerador de questões do tema Literatura Clássica (9 skills, 90 questões).
// Uso: node tools/content-generator/run.mjs tools/content-generator/por-literatura-classica.mjs content/portuguese/literatura-classica/questions/questoes.yml --write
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

add('por-literatura-colonial', [
  ['mc4', 'g01', 'easy', 'A literatura jesuítica (séculos XVI e XVII) tinha como objetivo:', 'a catequese dos indígenas', 'o entretenimento da corte', 'a sátira política', 'o romance urbano'],
  ['tf', 'g02', 'easy', 'José de Anchieta escreveu autos catequéticos e obras em tupi.', true, 'O teatro jesuítico ensinava a fé aos indígenas.'],
  ['mc4', 'g03', 'easy', 'A carta de Pero Vaz de Caminha (1500) é considerada:', 'o documento fundador da literatura brasileira', 'o primeiro romance brasileiro', 'um soneto', 'uma épica'],
  ['tf', 'g04', 'medium', 'Gregório de Matos escreveu poesia lírica e sátira no século XVII.', true, 'Poemas sagrados, amorosos e satíricos, na Bahia colonial.'],
  ['mc4', 'g05', 'medium', 'Os autos jesuíticos usavam como recurso principal:', 'o teatro para ensinar a doutrina', 'a sátira política', 'o romance policial', 'a poesia concreta'],
  ['tf', 'g06', 'medium', 'A produção literária colonial seguiu a tradição portuguesa.', true, 'Língua, temas e formas vieram da metrópole.'],
  ['mc4', 'g07', 'medium', 'O Barroco chegou à Bahia principalmente com:', 'Gregório de Matos', 'Gonçalves Dias', 'Machado de Assis', 'Castro Alves'],
  ['tf', 'g08', 'medium', 'A poesia do ciclo do ouro em Minas (século XVIII) antecede o Arcadismo.', true, 'Poemas anônimos de temas religioso e popular.'],
  ['mc4', 'g09', 'hard', 'A literatura colonial refletia principalmente:', 'a vida e a sociedade do período colonial', 'a industrialização', 'a guerra fria', 'o urbanismo moderno'],
  ['tf', 'g10', 'hard', 'A literatura colonial não tinha autonomia: nascia no contexto da colônia.', true, 'Só no século XIX se afirma uma literatura nacional.'],
]);

add('por-barroco', [
  ['mc4', 'g01', 'medium', 'O Barroco (século XVII) caracteriza-se pelo:', 'conflito entre carne e espírito', 'simplicidade pastoral', 'objetividade científica', 'verso livre'],
  ['tf', 'g02', 'medium', 'Gregório de Matos é o principal poeta barroco brasileiro.', true, 'Sua produção incluiu poesia sagrada, amorosa e satírica.'],
  ['mc4', 'g03', 'medium', 'O conceptismo caracteriza-se por:', 'jogos de ideias e de palavras', 'exageros sensoriais', 'simplicidade popular', 'verso branco'],
  ['tf', 'g04', 'medium', 'O cultismo privilegia a forma e o vocabulário rebuscado.', true, 'Jogos sonoros e alusões cultas marcam o culteranismo.'],
  ['mc4', 'g05', 'medium', 'A antítese barroca é:', 'a aproximação de ideias opostas', 'o exagero', 'a comparação', 'a personificação'],
  ['tf', 'g06', 'medium', 'O Barroco dialoga com a Contrarreforma.', true, 'A Igreja usava a arte na defesa da fé.'],
  ['mc4', 'g07', 'medium', 'A hipérbole barroca é:', 'o exagero intencional', 'a suavização', 'a omissão', 'a síntese'],
  ['tf', 'g08', 'medium', 'A poesia barroca brasileira foi produzida sobretudo na Bahia.', true, 'Gregório de Matos viveu e escreveu em Salvador.'],
  ['mc4', 'g09', 'hard', 'O apelido de Gregório de Matos era:', 'Boca do Inferno', 'Poço das Vertentes', 'Trovador', 'Príncipe dos Poetas'],
  ['tf', 'g10', 'hard', 'O Barroco oscila entre o pecado e a salvação.', true, 'A angústia religiosa marca os poetas barrocos.'],
]);

add('por-arcadismo', [
  ['mc4', 'g01', 'medium', 'O Arcadismo (século XVIII) valoriza:', 'a vida simples no campo (bucolismo)', 'a vida urbana', 'o industrialismo', 'o individualismo'],
  ['tf', 'g02', 'medium', 'Nos poemas árcades, os pastores usam nomes falsos.', true, 'Fingimento pastoral: os poetas fingem-se pastores.'],
  ['mc4', 'g03', 'medium', 'A principal obra árcade brasileira é:', 'Marília de Dirceu, de Tomás Antônio Gonzaga', 'Os Lusíadas', 'Memórias Póstumas', 'Lira dos Vinte Anos'],
  ['tf', 'g04', 'medium', 'O Arcadismo floresceu em Minas Gerais, no século XVIII.', true, 'Gonzaga e Cláudio Manoel da Costa são os poetas mineiros.'],
  ['mc4', 'g05', 'medium', 'O locus amoenus árcade é:', 'a natureza idealizada', 'a cidade grande', 'o deserto', 'a fábrica'],
  ['tf', 'g06', 'medium', 'O lema árcade é carpe diem: aproveitar o dia.', true, 'Aproveitar o momento presente.'],
  ['mc4', 'g07', 'medium', 'O contexto intelectual do Arcadismo é:', 'o século das Luzes (razão)', 'a fé cega', 'a censura', 'a guerra'],
  ['tf', 'g08', 'medium', 'A poesia árcade tem tom simples e usa a redondilha.', true, 'Redondilhas maiores e temas pastoris.'],
  ['mc4', 'g09', 'hard', 'Marília de Dirceu é poesia:', 'lírica (poemas de amor)', 'épica', 'satírica', 'didática'],
  ['tf', 'g10', 'hard', 'O Arcadismo faz a transição do Barroco para o Neoclassicismo.', true, 'Equilíbrio e ordem neoclássicos.'],
]);

add('por-romantismo-1-geracao', [
  ['mc4', 'g01', 'medium', 'A 1ª geração romântica brasileira é marcada pelo:', 'nacionalismo e indianismo', 'ceticismo', 'urbanismo', 'cientificismo'],
  ['tf', 'g02', 'medium', 'Suspiros Poéticos e Sussurros (1836) marca o início do Romantismo brasileiro.', true, 'Poema de Gonçalves de Magalhães.'],
  ['mc4', 'g03', 'medium', 'O índio na 1ª geração romântica é:', 'o herói nacional', 'o vilão', 'um coadjuvante', 'alvo de sátira'],
  ['tf', 'g04', 'medium', 'A Canção do Exílio é de Gonçalves Dias.', true, 'Poema escrito na Europa, com saudosismo da pátria.'],
  ['mc4', 'g05', 'medium', 'A 1ª geração tem forte:', 'saudosismo (nostalgia)', 'cinismo', 'cientificismo', 'urbanismo'],
  ['tf', 'g06', 'medium', 'Gonçalves Dias morreu no naufrágio do navio Buenos Ayres.', true, 'O afundamento ocorreu em 1864.'],
  ['mc4', 'g07', 'medium', 'O indianismo romântico:', 'exalta o indígena como símbolo da pátria', 'critica a colonização', 'ignora o passado', 'idealiza o europeu'],
  ['tf', 'g08', 'medium', 'A 1ª geração é chamada também de indianista ou nacionalista.', true, 'Busca de identidade nacional.'],
  ['mc4', 'g09', 'hard', 'Na Canção do Exílio, o eu lírico:', 'sente saudades do Brasil', 'celebra a Europa', 'descreve a cidade', 'nega o passado'],
  ['tf', 'g10', 'hard', 'O Romantismo brasileiro nasce no contexto da Independência.', true, 'A literatura passa a construir um imaginário nacional.'],
]);

add('por-romantismo-2-e-3-geracoes', [
  ['mc4', 'g01', 'medium', 'A 2ª geração romântica é marcada pela:', 'poesia social (abolicionista)', 'poesia pastoral', 'poesia concreta', 'poesia científica'],
  ['tf', 'g02', 'medium', 'Castro Alves é o principal poeta social do Brasil.', true, 'Autor de Espumas Flutuantes e O Navio Negreiro.'],
  ['mc4', 'g03', 'medium', 'A 3ª geração romântica (ultrarromantismo) é marcada pelo:', 'mal do século (byronismo)', 'nacionalismo', 'objetividade', 'catarse religiosa'],
  ['tf', 'g04', 'medium', 'Álvares de Azevedo escreveu Lira dos Vinte Anos.', true, 'Publicada postumamente: o autor morreu aos 21 anos.'],
  ['mc4', 'g05', 'medium', 'Temas do ultrarromantismo:', 'morte, tristeza e amor inalcançável', 'trabalho e fábrica', 'vida campesina', 'ciência positiva'],
  ['tf', 'g06', 'medium', 'Casimiro de Abreu é o poeta da nostalgia da infância perdida.', true, 'Poesia saudosista e simples.'],
  ['mc4', 'g07', 'medium', 'José de Alencar, prosador do Romantismo, é autor de:', 'Iracema e O Guarani', 'O Cortiço', 'Memórias Póstumas', 'Broquéis'],
  ['tf', 'g08', 'medium', 'A poesia da 2ª geração engajada luta contra a escravidão.', true, 'Em O Navio Negreiro, Castro Alves combatia a escravidão.'],
  ['mc4', 'g09', 'hard', 'Iracema retrata principalmente:', 'o encontro entre o europeu e a mulher indígena', 'a vida urbana do Rio', 'a guerra do Paraguai', 'a vida cortesã'],
  ['tf', 'g10', 'hard', 'A 3ª geração é chamada também de ultrarromantismo ou byronismo.', true, 'Influência de Lord Byron e de Lamartine.'],
]);

add('por-realismo-naturalismo', [
  ['mc4', 'g01', 'medium', 'O Realismo no Brasil começa em 1881 com:', 'Memórias Póstumas de Brás Cubas', 'O Cortiço', 'Iracema', 'Lucíola'],
  ['tf', 'g02', 'medium', 'O líder do Naturalismo é Émile Zola.', true, 'O naturalismo aplica métodos científicos à literatura.'],
  ['mc4', 'g03', 'medium', 'O Cortiço, de Aluísio Azevedo, pertence ao:', 'Naturalismo', 'Arcadismo', 'Barroco', 'Simbolismo'],
  ['tf', 'g04', 'medium', 'Para o Naturalismo, o comportamento é determinado por hereditariedade, meio e momento.', true, 'Determinismo naturalista.'],
  ['mc4', 'g05', 'medium', 'A marca de Machado de Assis é:', 'análise psicológica e ironia', 'exaltação do índio', 'poesia pastoral', 'misticismo religioso'],
  ['tf', 'g06', 'medium', 'O narrador de Memórias Póstumas é um morto (defunto autor).', true, 'Brás Cubas escreve suas memórias após a morte.'],
  ['mc4', 'g07', 'medium', 'Em O Cortiço, o cortiço funciona como:', 'personagem coletiva', 'narrador em 1ª pessoa', 'símbolo da liberdade', 'vilão da trama'],
  ['tf', 'g08', 'medium', 'O Realismo oferece visão crítica da sociedade burguesa.', true, 'Tipos humanos observados criticamente.'],
  ['mc4', 'g09', 'hard', 'O Realismo português é representado por:', 'Eça de Queirós (Os Maias)', 'José Saramago', 'Camões', 'Bocage'],
  ['tf', 'g10', 'hard', 'Zola escreveu Germinal, sobre a vida dos mineiros.', true, 'Romance naturalista sobre greves de mineiros (1891).'],
]);

add('por-parnasianismo-simbolismo', [
  ['mc4', 'g01', 'medium', 'O Parnasianismo prega:', 'arte pela arte', 'arte social', 'catequese', 'nacionalismo'],
  ['tf', 'g02', 'medium', 'O Parnasianismo cultiva o soneto e a linguagem rebuscada.', true, 'Forma rigorosa e vocabulário culto.'],
  ['mc4', 'g03', 'medium', 'São poetas parnasianos brasileiros:', 'Olavo Bilac', 'Gonçalves Dias', 'Castro Alves', 'Cruz e Sousa'],
  ['tf', 'g04', 'medium', 'Cruz e Sousa é o maior poeta simbolista brasileiro.', true, 'Autor de Broquéis e Missal.'],
  ['mc4', 'g05', 'medium', 'O Parnasianismo opunha-se à:', 'subjetividade romântica', 'forma clássica', 'objetividade', 'musicalidade'],
  ['tf', 'g06', 'medium', 'O Simbolismo valoriza sugestão, musicalidade e misticismo.', true, 'Sugere em vez de afirmar.'],
  ['mc4', 'g07', 'medium', 'Cruz e Sousa é autor de:', 'Broquéis', 'Marília de Dirceu', 'Os Maias', 'Germinal'],
  ['tf', 'g08', 'medium', 'O Parnasianismo valoriza a descrição objetiva e a perfeição formal.', true, 'Objetividade e escultura verbal.'],
  ['mc4', 'g09', 'hard', 'A sinestesia simbolista é:', 'a mistura de sentidos', 'o exagero', 'a comparação', 'a rima'],
  ['tf', 'g10', 'hard', 'Parnasianismo e Simbolismo conviveram no fim do século XIX.', true, 'Dois movimentos coexistiram no mesmo período.'],
]);

add('por-literatura-universal', [
  ['mc4', 'g01', 'easy', 'A Ilíada e a Odisseia são atribuídas a:', 'Homero', 'Dante', 'Shakespeare', 'Cervantes'],
  ['tf', 'g02', 'easy', 'Shakespeare escreveu Hamlet e Romeu e Julieta.', true, 'Drama elisabetano inglês.'],
  ['mc4', 'g03', 'easy', 'Dom Quixote é obra de:', 'Cervantes', 'Homero', 'Camões', 'Molière'],
  ['tf', 'g04', 'easy', 'Dante escreveu A Divina Comédia.', true, 'Poema épico-religioso do século XIV.'],
  ['mc4', 'g05', 'medium', 'Os Lusíadas celebram:', 'a viagem de Vasco da Gama à Índia', 'a descoberta da América', 'o império romano', 'a guerra de Troia'],
  ['tf', 'g06', 'medium', 'Molière escreveu Tartufo, comédia sobre um hipócrita.', true, 'Comédia clássica francesa do século XVII.'],
  ['mc4', 'g07', 'medium', 'Fausto é obra de:', 'Goethe', 'Homero', 'Camões', 'Tolstói'],
  ['tf', 'g08', 'medium', 'Dostoiévski escreveu Crime e Castigo.', true, 'Romance psicológico russo.'],
  ['mc4', 'g09', 'hard', 'Guerra e Paz é obra de:', 'Tolstói', 'Dostoiévski', 'Shakespeare', 'Cervantes'],
  ['tf', 'g10', 'hard', 'Hemingway escreveu O Velho e o Mar.', true, 'Novela curta sobre um pescador cubano.'],
]);

add('por-machado-de-assis', [
  ['mc4', 'g01', 'easy', 'Machado de Assis (1839-1908) é considerado:', 'o maior escritor brasileiro', 'um padre jesuíta', 'um poeta modernista', 'um pastor árcade'],
  ['tf', 'g02', 'easy', 'Machado nasceu no Rio de Janeiro, em família pobre, e foi autodidata.', true, 'Ascensão social rara na elite literária.'],
  ['mc4', 'g03', 'medium', 'O narrador de Memórias Póstumas é:', 'Brás Cubas, já morto', 'Bentinho', 'Riobaldo', 'Capitu'],
  ['tf', 'g04', 'medium', 'Memórias Póstumas de Brás Cubas (1881) inicia o Realismo no Brasil.', true, 'Ruptura com o romantismo dominante.'],
  ['mc4', 'g05', 'medium', 'Dom Casmurro levanta a dúvida sobre:', 'a suposta infidelidade de Capitu', 'o herói indianista', 'a vida pastoral', 'a catequese jesuítica'],
  ['tf', 'g06', 'medium', 'Quincas Borba trata da filosofia do Humanitismo.', true, 'Filosofia cômica e crítica social.'],
  ['mc4', 'g07', 'medium', 'É conto de Machado de Assis:', 'Missa do Galo', 'Iracema', 'O Guarani', 'Vidas Secas'],
  ['tf', 'g08', 'medium', 'Machado foi o primeiro presidente da Academia Brasileira de Letras.', true, 'A academia foi fundada em 1897, com Machado entre os fundadores.'],
  ['mc4', 'g09', 'hard', 'O romance Ressurreição (1862) é obra:', 'romântica (primeira fase de Machado)', 'naturalista', 'parnasiana', 'concretista'],
  ['tf', 'g10', 'hard', 'O estilo de Machado é marcado por ironia e profundidade psicológica.', true, 'Metaficção antecipada ao romance moderno.'],
]);

export default gen;