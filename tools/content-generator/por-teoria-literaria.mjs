// Gerador de questões do tema Teoria Literária (7 skills, 70 questões).
// Todo gabarito é conceitual; uso:
//   node tools/content-generator/run.mjs tools/content-generator/por-teoria-literaria.mjs content/portuguese/teoria-literaria/questions/questoes.yml --write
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

add('por-generos-literarios', [
  ['mc4', 'g01', 'easy', 'Os três gêneros literários clássicos são:', 'lírico, épico e dramático', 'romance, conto e novela', 'poesia, música e pintura', 'crônica, fábula e lenda'],
  ['tf', 'g02', 'easy', 'O gênero lírico expressa sentimentos e emoções por meio do eu lírico.', true, 'Predominam a subjetividade e o ritmo.'],
  ['mc4', 'g03', 'easy', 'A epopeia pertence ao gênero:', 'épico ou narrativo', 'lírico', 'dramático', 'jornalístico'],
  ['tf', 'g04', 'medium', 'No gênero dramático, a história se desenvolve por meio do diálogo e da ação das personagens.', true, 'O teatro é o espaço do gênero dramático.'],
  ['mc4', 'g05', 'medium', 'O gênero narrativo se caracteriza por:', 'um narrador que conta uma história com personagens e ações', 'emissão subjetiva de sentimentos', 'diálogo direto sem narrador', 'textos sem ficção'],
  ['tf', 'g06', 'medium', 'O conto é um gênero narrativo curto, com poucas personagens e ação concentrada.', true, 'O enredo costuma ser único e breve.'],
  ['mc4', 'g07', 'medium', 'A tragédia e a comédia são subgêneros:', 'dramáticos', 'líricos', 'narrativos curtos', 'jornalísticos'],
  ['tf', 'g08', 'medium', 'A crônica é um gênero que parte de fatos cotidianos para uma reflexão leve ou crítica.', true, 'Muitas vezes publicada em jornais e revistas.'],
  ['mc4', 'g09', 'hard', 'A elegia, a ode e o soneto pertencem ao gênero:', 'lírico', 'dramático', 'épico', 'híbrido'],
  ['tf', 'g10', 'hard', 'Um texto literário pode misturar gêneros, como o romance-reportagem.', true, 'A hibridização é comum na literatura moderna.'],
]);

add('por-narrador-focalizacao', [
  ['mc4', 'g01', 'easy', 'O narrador que participa da história como personagem é o:', 'narrador-personagem', 'narrador-observador', 'narrador onisciente', 'narrador-autor'],
  ['tf', 'g02', 'easy', 'O narrador-observador não participa da história e conta em 3ª pessoa.', true, 'Pode ser onisciente ou limitado.'],
  ['mc4', 'g03', 'easy', 'O narrador que sabe tudo sobre as personagens, inclusive pensamentos, é:', 'onisciente', 'testemunha', 'protagonista', 'personagem secundária'],
  ['tf', 'g04', 'medium', 'O narrador-personagem pode ser protagonista ou testemunha dos fatos.', true, 'Ex.: Bentinho em Dom Casmurro é protagonista.'],
  ['mc4', 'g05', 'medium', 'Quando o narrador só conta o que percebe, sem acessar a mente das personagens, a focalização é:', 'externa', 'zero', 'interna', 'onipotente'],
  ['tf', 'g06', 'medium', 'O foco narrativo em primeira pessoa limita a visão aos acontecimentos presenciados pelo narrador.', true, 'Há sempre um ponto de vista parcial.'],
  ['mc4', 'g07', 'medium', 'Em Dom Casmurro, o narrador conta a história em:', 'primeira pessoa, como personagem', 'terceira pessoa onisciente', 'segunda pessoa', 'terceira pessoa impessoal'],
  ['tf', 'g08', 'medium', 'O narrador onisciente pode emitir comentários e julgamentos sobre os fatos.', true, 'Chama-se narrador intruso ou intrometido.'],
  ['mc4', 'g09', 'hard', 'O narrador que participa da história, mas não é o protagonista, chama-se:', 'narrador testemunha (homodiegético)', 'narrador autodiegético', 'narrador heterodiegético', 'narrador onisciente'],
  ['tf', 'g10', 'hard', 'A escolha do foco narrativo influencia a interpretação dos fatos pelo leitor.', true, 'O ponto de vista orienta o julgamento.'],
]);

add('por-elementos-narrativos', [
  ['mc4', 'g01', 'easy', 'A sequência de acontecimentos de uma narrativa é chamada de:', 'enredo', 'personagem', 'espaço', 'narrador'],
  ['tf', 'g02', 'easy', 'O protagonista é o personagem principal da narrativa.', true, 'O antagonista se opõe a ele.'],
  ['mc4', 'g03', 'easy', 'O momento de maior tensão da narrativa é o:', 'clímax', 'desfecho', 'início', 'epílogo'],
  ['tf', 'g04', 'medium', 'O tempo psicológico é aquele em que as sensações e lembranças alteram a passagem do tempo.', true, 'Diferente do tempo cronológico.'],
  ['mc4', 'g05', 'medium', 'Em uma narrativa, o espaço é:', 'o lugar onde se desenrolam os fatos', 'o personagem principal', 'a voz que narra', 'o conflito central'],
  ['tf', 'g06', 'medium', 'O conflito é o problema ou a oposição que move a narrativa.', true, 'Pode ser interno ou externo.'],
  ['mc4', 'g07', 'medium', 'Personagens construídas com poucos traços fixos são chamadas de:', 'personagens planas (tipo)', 'personagens redondas', 'personagens complexas', 'narradores'],
  ['tf', 'g08', 'medium', 'A verossimilhança é a coerência interna da narrativa, que a torna verossímil para o leitor.', true, 'Não se confunde com verdade real.'],
  ['mc4', 'g09', 'hard', 'Em Vidas Secas, os capítulos funcionam como:', 'quadros autônomos que compõem a trajetória da família', 'cartas do narrador', 'poemas', 'diálogos teatrais'],
  ['tf', 'g10', 'hard', 'O espaço social, como o cortiço em O Cortiço, pode influenciar as ações das personagens.', true, 'O meio determina comportamento no Naturalismo.'],
]);

add('por-intertextualidade', [
  ['mc4', 'g01', 'easy', 'A relação de diálogo entre textos é chamada de:', 'intertextualidade', 'interlocução', 'coesão', 'paráfrase'],
  ['tf', 'g02', 'easy', 'Citar um verso de outro poema em um texto é uma forma de intertextualidade.', true, 'A citação pode ser direta ou indireta.'],
  ['mc4', 'g03', 'easy', 'A paródia é uma forma de intertextualidade que:', 'subverte ou ironiza o texto original', 'repete o original', 'traduz o texto', 'resume o texto'],
  ['tf', 'g04', 'medium', 'A paráfrase reelabora o texto original mantendo seu sentido.', true, 'Explica com outras palavras, sem subverter.'],
  ['mc4', 'g05', 'medium', 'Em Canto de Regresso à Pátria, Oswald de Andrade dialoga parodicamente com:', 'Canção do Exílio, de Gonçalves Dias', 'Os Lusíadas', 'Iracema', 'Memórias Póstumas'],
  ['tf', 'g06', 'medium', 'A alusão é uma referência indireta e breve a um texto, pessoa ou obra.', true, 'Exige do leitor conhecimento prévio.'],
  ['mc4', 'g07', 'medium', 'A epígrafe de um livro geralmente funciona como:', 'referência intertextual que orienta a leitura', 'resumo da obra', 'índice', 'nota de rodapé'],
  ['tf', 'g08', 'medium', 'A intertextualidade pode ocorrer por meio de imagens, como na pintura e na publicidade.', true, 'Não se restringe ao texto verbal.'],
  ['mc4', 'g09', 'hard', 'A paródia exige do leitor:', 'reconhecer o texto-fonte para perceber o efeito de sentido', 'ignorar o contexto', 'decorar a obra', 'ler apenas a conclusão'],
  ['tf', 'g10', 'hard', 'A pastiche imita o estilo de outro autor ou obra sem a intenção crítica da paródia.', true, 'Ex.: imitação de Sherlock Holmes.'],
]);

add('por-escolas-movimentos-geracoes', [
  ['mc4', 'g01', 'easy', 'Uma escola literária é:', 'um movimento estético com características comuns em uma época', 'um autor isolado', 'um gênero textual', 'um tipo de narrador'],
  ['tf', 'g02', 'easy', 'O Barroco, o Arcadismo e o Romantismo são escolas literárias.', true, 'Cada uma tem estilo e contexto próprios.'],
  ['mc4', 'g03', 'easy', 'O Romantismo brasileiro costuma ser dividido em:', 'três gerações', 'duas escolas', 'quatro fases', 'cinco movimentos'],
  ['tf', 'g04', 'medium', 'A noção de geração literária agrupa autores de um mesmo período com afinidades estéticas.', true, 'Ex.: geração de 45.'],
  ['mc4', 'g05', 'medium', 'O Pré-Modismo (início do século XX) é marcado por:', 'autores de transição, como Euclides da Cunha e Lima Barreto', 'poetas parnasianos apenas', 'escritores barrocos', 'romances medievais'],
  ['tf', 'g06', 'medium', 'O estilo de época convive com o estilo individual de cada autor.', true, 'O autor dialoga com seu tempo, mas mantém traços próprios.'],
  ['mc4', 'g07', 'medium', 'O Simbolismo valoriza:', 'musicalidade, sugestão e misticismo', 'objetividade científica', 'rima pobre e humor', 'nacionalismo ufanista'],
  ['tf', 'g08', 'medium', 'O Modernismo brasileiro se consolidou a partir da Semana de 1922.', true, 'Ruptura com o academicismo.'],
  ['mc4', 'g09', 'hard', 'A literatura contemporânea caracteriza-se por:', 'pluralidade de tendências e mistura de gêneros', 'uma única escola dominante', 'retorno exclusivo ao soneto', 'ausência de experimentalismo'],
  ['tf', 'g10', 'hard', 'Estudar escolas literárias ajuda a compreender o contexto histórico e as escolhas estéticas de uma obra.', true, 'Texto e contexto se iluminam mutuamente.'],
]);

add('por-leitura-literaria', [
  ['mc4', 'g01', 'easy', 'A leitura literária se diferencia da leitura utilitária porque busca:', 'fruição estética e sentido plural', 'apenas informação prática', 'instruções de uso', 'dados estatísticos'],
  ['tf', 'g02', 'easy', 'Um texto literário admite mais de uma interpretação.', true, 'A polissemia e os recursos expressivos abrem sentidos.'],
  ['mc4', 'g03', 'easy', 'A literatura é uma arte que usa como material:', 'a palavra', 'a pedra', 'o som apenas', 'a imagem apenas'],
  ['tf', 'g04', 'medium', 'O contexto de produção e o contexto do leitor influenciam a leitura de uma obra.', true, 'Leituras mudam conforme época e repertório.'],
  ['mc4', 'g05', 'medium', 'Quando lemos uma obra de ficção, a verossimilhança significa que a história:', 'convence o leitor, sendo coerente com o universo criado', 'precisa ser verdadeira', 'não pode ter fantasia', 'deve ser autobiográfica'],
  ['tf', 'g06', 'medium', 'A leitura crítica de literatura considera tanto a forma quanto o conteúdo da obra.', true, 'Ambos são inseparáveis.'],
  ['mc4', 'g07', 'medium', 'O cânone literário é:', 'o conjunto de obras consideradas referência em determinado contexto', 'a lista de livros proibidos', 'o conjunto de normas gramaticais', 'o índice de um livro'],
  ['tf', 'g08', 'medium', 'A fruição estética é uma das dimensões da leitura literária.', true, 'Prazer, emoção e prazer do texto contam.'],
  ['mc4', 'g09', 'hard', 'Ler um poema exige atenção especial a:', 'sonoridade, ritmo, imagens e escolha lexical', 'apenas ao resumo da história', 'somente à biografia do autor', 'só à ortografia'],
  ['tf', 'g10', 'hard', 'A literatura pode contribuir para a compreensão crítica da sociedade.', true, 'Por meio da ficção, questiona valores e práticas.'],
]);

add('por-analise-de-obra', [
  ['mc4', 'g01', 'easy', 'Na análise de uma obra narrativa, um elemento essencial é:', 'o foco narrativo', 'o número de páginas apenas', 'o preço da edição', 'a cor da capa'],
  ['tf', 'g02', 'easy', 'Analisar uma obra exige observar estrutura, personagens, conflito e linguagem.', true, 'Esses elementos compõem o sentido.'],
  ['mc4', 'g03', 'easy', 'Em A Hora da Estrela, o narrador é:', 'Rodrigo S.M., um narrador-escritor', 'Macabéa', 'Olímpico', 'Madame Carlota'],
  ['tf', 'g04', 'medium', 'Em O Cortiço, o cortiço funciona como personagem coletiva.', true, 'O meio determina os destinos das personagens.'],
  ['mc4', 'g05', 'medium', 'Em Grande Sertão: Veredas, a narração é feita por:', 'Riobaldo, em monólogo', 'um narrador onisciente em 3ª pessoa', 'Diadorim', 'um narrador testemunha infantil'],
  ['tf', 'g06', 'medium', 'Em Vidas Secas, a linguagem econômica e a ausência de nomes dos pais reforçam a desumanização.', true, 'Fabiano e Sinhá Vitória aparecem sem nome próprio.'],
  ['mc4', 'g07', 'medium', 'Em Dom Casmurro, a dúvida sobre a traição de Capitu é reforçada por:', 'o fato de a história ser narrada por Bentinho, personagem interessado', 'um narrador onisciente neutro', 'documentos históricos', 'um coro de personagens'],
  ['tf', 'g08', 'medium', 'Em Memórias Póstumas de Brás Cubas, o narrador é um defunto autor.', true, 'Ele conta as memórias após a morte.'],
  ['mc4', 'g09', 'hard', 'Analisar o tempo em uma obra implica examinar:', 'a distinção entre tempo cronológico e psicológico', 'apenas a data de publicação', 'somente o título', 'o número de capítulos'],
  ['tf', 'g10', 'hard', 'A análise literária não deve apenas resumir a obra, mas interpretar seus recursos e efeitos de sentido.', true, 'Resumo não substitui interpretação.'],
]);

export default gen;
