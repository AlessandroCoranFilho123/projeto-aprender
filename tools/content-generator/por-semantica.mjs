// Gerador de questões do tema Semântica (8 skills, 80 questões).
// Todo gabarito é conceitual; uso:
//   node tools/content-generator/run.mjs tools/content-generator/por-semantica.mjs content/portuguese/semantica/questions/questoes.yml --write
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

add('por-denotacao-conotacao', [
  ['mc4', 'g01', 'easy', 'O sentido literal e objetivo de uma palavra é chamado de:', 'denotação', 'conotação', 'polissemia', 'ambiguidade'],
  ['tf', 'g02', 'easy', 'Na conotação, a palavra ganha sentido figurado ou subjetivo.', true, 'Ex.: ele é uma pedra no meu caminho.'],
  ['mc4', 'g03', 'easy', 'Em "O leão é um animal carnívoro", a palavra "leão" está em sentido:', 'denotativo', 'conotativo', 'irônico', 'pejorativo'],
  ['tf', 'g04', 'medium', 'Em "Aquele advogado é um leão", a palavra "leão" está empregada em sentido conotativo.', true, 'Indica agressividade ou destreza, não o animal.'],
  ['mc4', 'g05', 'medium', 'A conotação predomina em:', 'textos literários e publicitários', 'bulas de remédio', 'manuais técnicos', 'leis'],
  ['tf', 'g06', 'medium', 'A denotação é o sentido dicionarizado e é mais comum em textos científicos.', true, 'Busca-se objetividade e precisão.'],
  ['mc4', 'g07', 'medium', 'Em "Ele partiu", o uso figurado de "partiu" para morrer é:', 'eufemismo conotativo', 'denotação', 'ambiguidade sintática', 'hiponímia'],
  ['tf', 'g08', 'medium', 'Uma mesma palavra pode ser usada em sentido denotativo ou conotativo, conforme o contexto.', true, 'O contexto decide o sentido.'],
  ['mc4', 'g09', 'hard', 'Em "Ele estourou de raiva", a expressão destaca:', 'sentido conotativo, ligado ao excesso emocional', 'sentido denotativo de explosão', 'sentido técnico de química', 'sentido jurídico'],
  ['tf', 'g10', 'hard', 'A conotação pode variar conforme a cultura, o contexto e a época.', true, 'Sentidos avaliativos são historicamente marcados.'],
]);

add('por-sinonimos-antonimos', [
  ['mc4', 'g01', 'easy', 'Palavras de sentido semelhante são chamadas de:', 'sinônimos', 'antônimos', 'homônimos', 'parônimos'],
  ['tf', 'g02', 'easy', 'Antônimos são palavras de sentido contrário.', true, 'Ex.: alto e baixo.'],
  ['mc4', 'g03', 'easy', 'É um par de sinônimos:', 'casa e moradia', 'claro e escuro', 'manga e manga', 'caçar e cassar'],
  ['tf', 'g04', 'medium', 'Sinônimos perfeitos existem em todos os casos e podem ser trocados sem alterar o sentido.', false, 'Há sinônimos imperfeitos, com matizes de sentido e uso diferentes.'],
  ['mc4', 'g05', 'medium', 'É um par de antônimos:', 'simplicidade e complexidade', 'carro e automóvel', 'caminho e via', 'conserto e concerto'],
  ['tf', 'g06', 'medium', 'Sinônimos podem ter graus de intensidade diferentes.', true, 'Ex.: triste e arrasado, medo e pavor.'],
  ['mc4', 'g07', 'medium', 'A substituição de uma palavra por sinônimo na escrita permite:', 'evitar repetições e ajustar o registro', 'mudar o tema do texto', 'criar uma rima obrigatória', 'eliminar o sujeito'],
  ['tf', 'g08', 'medium', 'Antônimos podem ser formados com prefixos, como em feliz e infeliz.', true, 'A antonímia também ocorre por derivação.'],
  ['mc4', 'g09', 'hard', 'Em "A cidade enfrentou um inverno rigoroso", o sinônimo mais adequado de rigoroso é:', 'severo', 'bondoso', 'brando', 'alegre'],
  ['tf', 'g10', 'hard', 'Os sinônimos podem variar conforme a região e o contexto, como em abóbora e jerimum.', true, 'Variação regional e de registro.'],
]);

add('por-homonimos-paronimos', [
  ['mc4', 'g01', 'easy', 'Palavras com a mesma pronúncia ou grafia, mas sentidos diferentes, são:', 'homônimos', 'sinônimos', 'antônimos', 'polissêmicas'],
  ['tf', 'g02', 'easy', 'Palavras parecidas na pronúncia e na escrita, mas com sentidos diferentes, são parônimas.', true, 'Ex.: eminente e iminente.'],
  ['mc4', 'g03', 'easy', 'Em "O almoço será às 12h", a palavra "almoço" é:', 'substantivo', 'verbo', 'adjetivo', 'advérbio'],
  ['tf', 'g04', 'medium', 'A frase "Vou colher flores" e "Ele pediu a colher" usa a mesma palavra em funções diferentes.', true, 'Homônimos homógrafos: mesma grafia, sons e classes diferentes.'],
  ['mc4', 'g05', 'medium', 'A frase correta com "descrição" é:', 'A descrição do lugar foi detalhada', 'A discrição do lugar foi detalhada', 'A discrição do réu foi aceita na descrição', 'O juiz fez a discrição das provas'],
  ['tf', 'g06', 'medium', 'Caçar e cassar são homônimos homófonos.', true, 'Mesmo som, grafias e sentidos diferentes.'],
  ['mc4', 'g07', 'medium', 'O par "eminente" e "iminente" são:', 'parônimos', 'homônimos perfeitos', 'sinônimos', 'antônimos'],
  ['tf', 'g08', 'medium', 'Deferir (conceder) e diferir (divergir) são parônimos.', true, 'Parecidos, mas com sentidos distintos.'],
  ['mc4', 'g09', 'hard', 'Complete: "O prazo é ____; ele é um ____ jurista."', 'iminente, eminente', 'eminente, iminente', 'eminente, eminente', 'iminente, iminente'],
  ['tf', 'g10', 'hard', 'Homônimos perfeitos têm igual grafia e igual pronúncia, como manga (fruta) e manga (roupa).', true, 'Os sentidos são diferentes e não relacionados.'],
]);

add('por-polissemia', [
  ['mc4', 'g01', 'easy', 'O fato de uma palavra ter vários sentidos relacionados entre si é chamado de:', 'polissemia', 'homonímia', 'antonímia', 'paronímia'],
  ['tf', 'g02', 'easy', 'A palavra "banco" pode significar assento, instituição financeira ou reserva de sangue.', true, 'Os sentidos derivam de um mesmo radical.'],
  ['mc4', 'g03', 'easy', 'Em "Vou à rede bancária", a palavra "rede" tem sentido de:', 'conjunto de instituições', 'tecido de pesca', 'rede de internet', 'armadilha'],
  ['tf', 'g04', 'medium', 'Na polissemia, os significados da palavra são historicamente relacionados.', true, 'Diferente da homonímia, em que as origens são distintas.'],
  ['mc4', 'g05', 'medium', 'A palavra "cabeça" aparece em "cabeça do corpo", "cabeça de equipe"; isso é:', 'polissemia', 'homonímia', 'sinonímia', 'ambiguidade lexical'],
  ['tf', 'g06', 'medium', 'A polissemia é um fenômeno comum em línguas naturais.', true, 'Novos usos ampliam sentidos existentes.'],
  ['mc4', 'g07', 'medium', 'A frase "Ele tem bom coração" dá à palavra "coração" sentido:', 'figurado, pelo procedimento de metonímia', 'literal, orgânico', 'técnico, médico', 'ambíguo'],
  ['tf', 'g08', 'medium', 'Contexto e situação comunicativa ajudam a desfazer a polissemia.', true, 'Selecionam o sentido adequado.'],
  ['mc4', 'g09', 'hard', 'Em "A rede de proteção social foi ampliada", "rede" está no sentido de:', 'sistema interligado de ações', 'tecido para esportes', 'armadilha', 'sinal de internet'],
  ['tf', 'g10', 'hard', 'Palavras polissêmicas podem gerar ambiguidade.', true, 'Sem contexto, mais de um sentido fica disponível.'],
]);

add('por-ambiguidade', [
  ['mc4', 'g01', 'easy', 'A duplicidade de sentidos em uma frase chama-se:', 'ambiguidade', 'sinonímia', 'denotação', 'coesão'],
  ['tf', 'g02', 'easy', 'A ambiguidade pode ser um vício de linguagem ou um recurso expressivo.', true, 'Depende da intenção e do contexto.'],
  ['mc4', 'g03', 'easy', 'A frase "Pedro falou com João que estava doente" é ambígua porque:', 'não se sabe quem estava doente', 'falta um verbo', 'há erro de ortografia', 'não há sujeito'],
  ['tf', 'g04', 'medium', 'Reescrever a frase com pronomes ou nomes próprios pode eliminar a ambiguidade.', true, 'Ex.: João, que estava doente, falou com Pedro.'],
  ['mc4', 'g05', 'medium', 'A ambiguidade em textos jurídicos deve ser evitada porque:', 'compromete a clareza e a interpretação', 'deixa o texto mais literário', 'facilita a rima', 'aumenta a extensão'],
  ['tf', 'g06', 'medium', 'A ambiguidade lexical ocorre quando uma palavra polissêmica ou homônima permite mais de um sentido.', true, 'Ex.: banco, manga, velha.'],
  ['mc4', 'g07', 'medium', 'A frase "Vi a menina com o binóculo" é ambígua porque:', 'não se sabe quem usava o binóculo', 'falta concordância', 'o verbo é intransitivo', 'não tem objeto direto'],
  ['tf', 'g08', 'medium', 'Em publicidade e poesia, a ambiguidade pode ser intencional.', true, 'Explora o duplo sentido como recurso.'],
  ['mc4', 'g09', 'hard', 'Para desfazer a ambiguidade sintática, um recurso adequado é:', 'reorganizar os termos da oração', 'aumentar o número de adjetivos', 'usar mais reticências', 'eliminar o verbo'],
  ['tf', 'g10', 'hard', 'A anáfora sem referente claro também pode produzir ambiguidade.', true, 'Ex.: pronomes que podem retomar mais de um antecedente.'],
]);

add('por-campos-semanticos', [
  ['mc4', 'g01', 'easy', 'Conjunto de palavras relacionadas por uma mesma área de significado forma um:', 'campo semântico', 'campo harmônico', 'paradigma verbal', 'período composto'],
  ['tf', 'g02', 'easy', 'Hospital, médico, enfermeira e remédio pertencem ao campo semântico da saúde.', true, 'Palavras de um mesmo universo de sentido.'],
  ['mc4', 'g03', 'easy', 'Pertencem ao mesmo campo semântico:', 'marechal, cabo, soldado e general', 'médico, livro, azul e rápido', 'futebol, caneta e nuvem', 'feliz, mesa e correr'],
  ['tf', 'g04', 'medium', 'A relação entre hipônimos e hiperônimos organiza os campos semânticos.', true, 'Ex.: rosa e margarida são hipônimos de flor.'],
  ['mc4', 'g05', 'medium', 'Na frase "O animal latiu", a palavra "animal" é:', 'hiperônimo de cachorro', 'hipônimo de cachorro', 'sinônimo perfeito de cachorro', 'antônimo de cachorro'],
  ['tf', 'g06', 'medium', 'O uso de hiperônimos pode evitar repetições em um texto.', true, 'Ex.: o veículo em vez de o carro.'],
  ['mc4', 'g07', 'medium', 'O campo semântico explorado em um texto publicitário de alimentos é:', 'sabor, frescor, nutrição e apetite', 'velocidade, motor e combustível', 'sintaxe, oração e sujeito', 'clima, relevo e vegetação'],
  ['tf', 'g08', 'medium', 'Palavras de campos semânticos diferentes podem criar efeitos inesperados, como humor ou estranhamento.', true, 'Misturas de registro produzem efeito expressivo.'],
  ['mc4', 'g09', 'hard', 'Em "A cidade acordou sob chuva", o verbo "acordou" aproxima o campo semântico:', 'humano e urbano, por personificação', 'agrícola e animal', 'jurídico e administrativo', 'esportivo e bélico'],
  ['tf', 'g10', 'hard', 'O campo semântico pode variar historicamente, com palavras que ganham ou perdem uso.', true, 'Novas tecnologias criam novos campos.'],
]);

add('por-pressuposto-inferencia', [
  ['mc4', 'g01', 'easy', 'A informação implícita que não é negada pela negação da frase é o:', 'pressuposto', 'explícito', 'vocativo', 'predicado'],
  ['tf', 'g02', 'easy', 'A frase "Pedro parou de fumar" pressupõe que Pedro fumava.', true, 'A negação mantém o pressuposto: Pedro não parou de fumar, mas fumava.'],
  ['mc4', 'g03', 'easy', 'A conclusão obtida a partir de informações do texto chama-se:', 'inferência', 'cópia', 'transcrição', 'paráfrase'],
  ['tf', 'g04', 'medium', 'A frase "A Maria conseguiu passar" pressupõe que havia dificuldade.', true, 'O verbo conseguir sugere esforço ou empecilho.'],
  ['mc4', 'g05', 'medium', 'Na pergunta "Quem descobriu o Brasil?", o pressuposto é:', 'alguém descobriu o Brasil', 'ninguém descobriu o Brasil', 'o Brasil não existia', 'Pedro Álvares Cabral não era português'],
  ['tf', 'g06', 'medium', 'A inferência deve ter apoio em pistas linguísticas ou no contexto.', true, 'Não pode ser mero chute.'],
  ['mc4', 'g07', 'medium', 'A frase "Ele voltou para casa" pressupõe que ele:', 'estava fora de casa', 'nunca saiu de casa', 'não tem casa', 'mora na rua'],
  ['tf', 'g08', 'medium', 'Pistas como "mas", "ainda" e "já" orientam inferências no texto.', true, 'Conectivos carregam pressupostos e avaliações.'],
  ['mc4', 'g09', 'hard', 'Em "O time venceu, mas jogou mal", o conectivo "mas" orienta a inferência de que:', 'o jogo não foi bom, apesar da vitória', 'o time jogou bem', 'o time perdeu', 'não houve jogo'],
  ['tf', 'g10', 'hard', 'Pressupostos podem ser usados para induzir o leitor a aceitar informações não ditas.', true, 'Estratégia comum em propaganda e política.'],
]);

add('por-semantica-texto', [
  ['mc4', 'g01', 'easy', 'A relação entre as palavras e o sentido no texto é estudada pela:', 'semântica', 'fonética', 'morfologia', 'sintaxe'],
  ['tf', 'g02', 'easy', 'Um texto não pode ser coerente se suas ideias se contradizem.', true, 'A coerência é a lógica interna do texto.'],
  ['mc4', 'g03', 'easy', 'Em um texto, a retomada de um termo por outro (Maria, ela) é um processo de:', 'referenciação', 'rimação', 'paragrafação', 'pontuação'],
  ['tf', 'g04', 'medium', 'O sentido global do texto não depende apenas do significado das palavras isoladas.', true, 'O contexto e as relações internas constroem o sentido.'],
  ['mc4', 'g05', 'medium', 'Em "Ele comprou um carro. O veículo era sustentável", o termo "veículo" é:', 'hiperônimo que evita repetição', 'hipônimo', 'antônimo', 'homônimo'],
  ['tf', 'g06', 'medium', 'A substituição lexical é um recurso de coesão semântica.', true, 'Sinônimos, hiperônimos e expressões referenciais.'],
  ['mc4', 'g07', 'medium', 'A contradição interna de um texto compromete:', 'a coerência', 'a ortografia', 'a acentuação', 'a pontuação'],
  ['tf', 'g08', 'medium', 'A metáfora pode contribuir para a construção de sentidos no texto.', true, 'A linguagem figurada instaura novos sentidos.'],
  ['mc4', 'g09', 'hard', 'A frase "Está calor como em um forno" usa o campo semântico do forno para destacar:', 'a intensidade do calor', 'o frio intenso', 'a força do vento', 'a chuva forte'],
  ['tf', 'g10', 'hard', 'A escolha lexical pode revelar a intenção e o ponto de vista de quem escreve.', true, 'Palavras carregam juízos de valor.'],
]);

export default gen;
