// Gerador de questões do tema Fundamentos da Língua Portuguesa (12 skills, 120 questões).
// Uso: node tools/content-generator/run.mjs tools/content-generator/por-fundamentos.mjs content/portuguese/fundamentos/questions/questoes.yml --write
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

add('por-sistema-escrita', [
  ['mc4', 'g01', 'easy', 'O alfabeto português usa:', '26 letras (com 5 de uso restrito a palavras estrangeiras)', '23 letras', '21 letras', '30 letras'],
  ['tf', 'g02', 'easy', 'Os dígrafos (ch, lh, nh, rr, ss, etc.) representam um único som.', true, 'Por isso não se separam na divisão de sílabas.'],
  ['num', 'g03', 'easy', 'Quantas sílabas a palavra "computador" tem? (responda só o número)', 4, 'com-pu-ta-dor: 4 sílabas.'],
  ['mc4', 'g04', 'easy', 'A sílaba tônica é:', 'a sílaba mais forte da palavra', 'a primeira sílaba sempre', 'a última sílaba sempre', 'a sílaba fraca'],
  ['tf', 'g05', 'medium', 'Na divisão de sílabas, dígrafos como ch, lh e nh não se separam.', true, 'Ex.: "fi-chas" se divide em fi-chas, nunca em f-hicas.'],
  ['num', 'g06', 'medium', 'Quantas sílabas a palavra "sapato" tem? (responda só o número)', 3, 'sa-pa-to: 3 sílabas.'],
  ['mc4', 'g07', 'medium', 'Encontro consonantal é:', 'duas ou mais consoantes sem vogal entre elas (ex.: "prato": pr)', 'duas vogais juntas', 'uma sílaba tônica', 'um dígrafo'],
  ['tf', 'g08', 'medium', 'Nomes próprios iniciam com letra maiúscula.', true, 'Regra geral do sistema de escrita.'],
  ['mc4', 'g09', 'hard', 'Um ditongo é:', 'encontro de duas vogais na mesma sílaba', 'vogal tônica sozinha', 'consoante + vogal', 'três vogais em sílabas diferentes'],
  ['tf', 'g10', 'hard', 'O hiato ocorre quando vogais de sílabas diferentes ficam juntas (ex.: "sa-ú-de").', true, 'Cada vogal em sua sílaba: não há ditongo.'],
]);

add('por-ortografia-acentuacao', [
  ['mc4', 'g01', 'easy', 'São todas acentuadas por regra geral:', 'toda proparoxítona', 'toda oxítona', 'toda paroxítona', 'nenhuma palavra é acentuada'],
  ['tf', 'g02', 'easy', 'Palavras proparoxítonas (antepenúltima sílaba tônica) são sempre acentuadas.', true, 'Ex.: médico, lâmpada, fácil.'],
  ['mc4', 'g03', 'easy', 'São oxítonas acentuadas:', 'café e jacaré', 'casa e bola', 'mesa e livro', 'papel e fácil'],
  ['tf', 'g04', 'medium', 'Paroxítonas terminadas em -s, -es, -ais, -eis, -oi, -ois, -ung, -uns são acentuadas.', true, 'Ex.: bíceps e fáceis seguem a regra.'],
  ['mc4', 'g05', 'medium', 'É proparoxítona:', 'médico', 'café', 'cidade', 'inglês'],
  ['tf', 'g06', 'medium', 'O acento diferencial em "sábado" (substantivo) o distingue de "sabado" (verbo).', true, 'O acento distingue homônimos.'],
  ['mc4', 'g07', 'medium', 'Após o Acordo Ortográfico, "veem":', 'sem acento circunflexo', 'com acento circunflexo', 'com acento agudo', 'com trema'],
  ['tf', 'g08', 'medium', 'O trema (ü) foi abolido pelo Acordo Ortográfico; hoje se escreve "pinguim" sem ele.', true, 'Em "país", o sinal sobre o i marca o hiato da vogal.'],
  ['mc4', 'g09', 'hard', 'A palavra "inglês" é acentuada por ser:', 'oxítona terminada em -s', 'proparoxítona', 'paroxítona terminada em -l', 'monossílabo tônico'],
  ['tf', 'g10', 'hard', 'O acento indicativo de crase é um acento grave (à) usado na fusão de preposição a com o a.', true, 'Ex.: Vou à escola (a + a).'],
]);

add('por-classes-gramaticais', [
  ['mc4', 'g01', 'easy', 'Qual alternativa apresenta uma classe gramatical?', 'substantivo', 'número', 'gênero', 'caso'],
  ['tf', 'g02', 'easy', 'O substantivo nomeia seres, objetos, lugares e sentimentos.', true, 'Ex.: menina, escola, alegria.'],
  ['mc4', 'g03', 'easy', 'Em "menina bonita", "bonita" é:', 'adjetivo', 'substantivo', 'advérbio', 'verbo'],
  ['tf', 'g04', 'easy', 'O verbo exprime ação, estado ou fenômeno da natureza.', true, 'Correr, estar, chover.'],
  ['mc4', 'g05', 'medium', 'Em "Comprei um livro", "um" é:', 'artigo indeterminativo', 'preposição', 'advérbio', 'conjunção'],
  ['tf', 'g06', 'medium', 'O pronome substitui ou acompanha o substantivo.', true, 'Ex.: ela, este, aquele, meu.'],
  ['mc4', 'g07', 'medium', 'Em "Saí de casa", a palavra "de" é:', 'preposição', 'advérbio', 'conjunção', 'pronome'],
  ['tf', 'g08', 'medium', 'As conjunções ligam palavras ou orações (e, mas, porque...).', true, 'Ex.: Estudei, mas não passei.'],
  ['mc4', 'g09', 'hard', 'Em "Ele chegou ontem", "ontem" é:', 'advérbio de tempo', 'adjetivo', 'substantivo', 'pronome'],
  ['tf', 'g10', 'hard', 'Interjeições expressam emoções (Ah! Que susto!).', true, 'Classe invariável e tipicamente isolada na oração.'],
]);

add('por-verbos', [
  ['mc4', 'g01', 'easy', 'Quanto à terminação do infinitivo, os verbos se dividem em:', 'três grupos: -ar, -er e -ir', 'todos terminam em -ar', 'só dois grupos', 'apenas pelo tempo'],
  ['tf', 'g02', 'easy', 'Os modos verbais são indicativo, subjuntivo e imperativo.', true, 'Fato, hipótese e ordem/pedido.'],
  ['mc4', 'g03', 'easy', 'Em "Que eu faça", o verbo está no:', 'subjuntivo', 'indicativo', 'imperativo', 'infinitivo'],
  ['tf', 'g04', 'medium', 'Ser, ir e ter são verbos irregulares.', true, 'Não seguem os modelos regulares de conjugação.'],
  ['mc4', 'g05', 'medium', 'Em "cantar, vender e partir", os grupos são, respectivamente:', '1º, 2º e 3º', 'todos do 1º grupo', '3º, 2º e 1º', '2º, 1º e 3º'],
  ['num', 'g06', 'medium', 'Na lista "cantar, vender, falar e partir", quantos verbos pertencem ao 1º grupo (-ar)? (responda só o número)', 2, 'cantar e falar: 2 verbos em -ar.'],
  ['tf', 'g07', 'medium', 'O gerúndio (cantando) e o particípio (cantado) são formas nominais do verbo.', true, 'Frequentemente usados em locuções verbais.'],
  ['mc4', 'g08', 'medium', 'Em "nós cantamos", o verbo está na:', '1ª pessoa do plural', '3ª pessoa do singular', '2ª pessoa do plural', 'infinitivo'],
  ['tf', 'g09', 'hard', 'O verbo "haver" no sentido de existir é impessoal e fica na 3ª pessoa do singular.', true, 'Ex.: "Há dois livros na mesa" (nunca "hão dois livros").'],
  ['mc4', 'g10', 'hard', 'Em "Eu cantarei quando puder", os modos verbais são:', 'futuro do presente e subjuntivo', 'subjuntivo e imperativo', 'infinitivo e gerúndio', 'imperativo e indicativo'],
]);

add('por-interpretacao-texto', [
  ['mc4', 'g01', 'easy', 'A ideia principal de um texto é:', 'o assunto central desenvolvido pelo autor', 'um detalhe do 2º parágrafo', 'o título apenas', 'sempre a última frase'],
  ['tf', 'g02', 'easy', 'Informação implícita é aquela que pode ser inferida a partir do texto.', true, 'Não está escrita diretamente, mas é sustentada por ele.'],
  ['mc4', 'g03', 'easy', 'O objetivo de um texto pode ser:', 'informar, convencer ou entreter', 'apenas informar', 'apenas entreter', 'nenhum'],
  ['tf', 'g04', 'medium', 'Paráfrase é reformular o texto com outras palavras, mantendo o sentido.', true, 'Reescrita fiel ao sentido original.'],
  ['mc4', 'g05', 'medium', 'Fato é:', 'algo verificável; opinião é um julgamento de valor', 'sempre uma ideia pessoal', 'um texto literário', 'uma pergunta'],
  ['tf', 'g06', 'medium', 'O título e os subtítulos ajudam a prever o conteúdo do texto.', true, 'Recursos paratextuais orientam a leitura.'],
  ['mc4', 'g07', 'medium', 'Uma referência anafórica (ex.: "ele", "isso") serve para:', 'retomar algo já dito no texto', 'introduzir um tema novo sem contexto', 'substituir o título', 'marcar o fim do texto'],
  ['tf', 'g08', 'medium', 'Toda inferência precisa ter apoio no texto.', true, 'Interpretação sem evidência textual é chute.'],
  ['mc4', 'g09', 'hard', 'Em um texto argumentativo, a tese é:', 'o ponto de vista defendido pelo autor', 'um exemplo isolado', 'a conclusão de outro texto', 'sempre a primeira frase'],
  ['tf', 'g10', 'hard', 'Coerência garante o sentido global do texto; coesão amarra as partes com conectivos.', true, 'Os dois níveis se completam na leitura.'],
]);

add('por-sintaxe-sujeito-predicado', [
  ['mc4', 'g01', 'easy', 'O sujeito simples é aquele que:', 'tem um só núcleo', 'tem dois núcleos', 'não existe', 'vem sempre antes do verbo'],
  ['tf', 'g02', 'easy', 'O verbo concorda com o sujeito em número e pessoa.', true, 'Regra básica de concordância verbal.'],
  ['mc4', 'g03', 'easy', 'Em "Os alunos estudaram muito", o sujeito é:', 'os alunos', 'estudaram', 'muito', 'inexistente'],
  ['tf', 'g04', 'medium', 'O sujeito oculto (elíptico) é identificado pela terminação do verbo.', true, 'Ex.: "Estudamos ontem" (nós).'],
  ['mc4', 'g05', 'medium', 'Em "Choveu ontem", a oração é:', 'sem sujeito (oração sem sujeito)', 'sujeito oculto', 'sujeito indeterminado', 'sujeito simples'],
  ['tf', 'g06', 'medium', 'O verbo "haver" no sentido de existir é impessoal: a oração não tem sujeito.', true, 'Ex.: "Há problemas" (o verbo fica na 3ª do singular).'],
  ['mc4', 'g07', 'medium', 'O predicado é:', 'o que se declara sobre o sujeito', 'o nome do texto', 'o verbo apenas', 'o sujeito ampliado'],
  ['tf', 'g08', 'medium', 'Em frases nominais ("Que dia bonito!") não há verbo.', true, 'Estrutura sem verbo: nome mais característica.'],
  ['mc4', 'g09', 'hard', 'Em "Vendem-se casas", o sujeito é:', 'casas (sujeito passivo)', 'alguém indeterminado', 'inexistente', 'casa'],
  ['tf', 'g10', 'hard', 'O sujeito pode vir depois do verbo.', true, 'Ex.: "Chegou o carteiro."'],
]);

add('por-concordancia', [
  ['mc4', 'g01', 'easy', 'Na concordância verbal, o verbo concorda com:', 'o sujeito em número e pessoa', 'o predicado', 'o objeto direto', 'a classe da palavra'],
  ['tf', 'g02', 'easy', '"Houveram problemas" está incorreto; o certo é "houve problemas".', true, 'Haver no sentido de existir é impessoal: fica no singular.'],
  ['mc4', 'g03', 'easy', 'Na concordância nominal, o adjetivo concorda com o substantivo em:', 'gênero e número', 'pessoa e tempo', 'modo e aspecto', 'só número'],
  ['tf', 'g04', 'medium', 'Com dois substantivos de gêneros diferentes, o adjetivo pode ir para o masculino plural.', true, 'Ex.: "A mesa e o sofá estão novos."'],
  ['mc4', 'g05', 'medium', 'Em "É proibida a entrada", "proibida" concorda com "entrada" porque:', 'é adjetivo e o substantivo tem artigo definido', 'é advérbio', 'é verbo', 'é invariável sempre'],
  ['tf', 'g06', 'medium', '"Bastante" como advérbio é invariável; como adjetivo, concorda.', true, 'Ex.: "Eles estudaram bastante"; "Havia bastantes pessoas".'],
  ['mc4', 'g07', 'medium', 'Em "Faz dois anos", o verbo "faz" indica tempo decorrido e é:', 'impessoal (não varia)', 'pessoal', 'reflexivo', 'depessoal'],
  ['tf', 'g08', 'medium', 'Com sujeito composto antes do verbo, o verbo vai para o plural.', true, 'Ex.: "Chegaram o professor e o aluno."'],
  ['mc4', 'g09', 'hard', 'Em "Seguem anexos os documentos", "anexos" concorda com:', 'os documentos (masculino plural)', 'o verbo (sempre)', 'a frase (neutro)', 'anexo (feminino)'],
  ['tf', 'g10', 'hard', '"Meio" como advérbio é invariável ("ela está meio cansada"); como adjetivo, concorda.', true, 'Ex.: "meia hora" (adjetivo).'],
]);

add('por-regencia-crase', [
  ['mc4', 'g01', 'easy', 'A regência verbal estuda:', 'a relação entre o verbo e seus complementos', 'a concordância do adjetivo', 'a colocação pronominal', 'a acentuação'],
  ['tf', 'g02', 'easy', 'O verbo "assistir", no sentido de ver, exige a preposição "a".', true, 'Ex.: "Assisti ao filme."'],
  ['mc4', 'g03', 'easy', 'Ocorre a crase quando há fusão de:', 'preposição "a" com o artigo "a"', 'dois artigos', 'duas preposições', 'verbo e sujeito'],
  ['tf', 'g04', 'medium', 'Não ocorre crase antes de palavras masculinas.', true, 'Ex.: "Vou a pé" (sem crase).'],
  ['mc4', 'g05', 'medium', 'Ocorre crase em:', 'Vou à escola', 'Vou a pé', 'Ele vendeu a casa', 'Comeu a sopa'],
  ['tf', 'g06', 'medium', 'Não ocorre crase antes de verbos.', true, 'Ex.: "Estou disposta a ajudar" (sem crase).'],
  ['mc4', 'g07', 'medium', 'O verbo "referir-se" exige a preposição:', 'a (refiro-me a algo)', 'de', 'em', 'com'],
  ['tf', 'g08', 'medium', 'A expressão "à noite" leva crase por ser locução adverbial feminina.', true, 'Ex.: "Cheguei à noite."'],
  ['mc4', 'g09', 'hard', 'O teste do masculino para a crase consiste em:', 'trocar a palavra feminina por uma masculina: "ao" indica crase no feminino', 'verificar o plural', 'procurar o sujeito', 'analisar o tempo verbal'],
  ['tf', 'g10', 'hard', 'Antes de nomes de cidades, em geral não ocorre crase.', true, 'Ex.: "Vou a Paris" (cidade sem artigo definido).'],
]);

add('por-pontuacao', [
  ['mc4', 'g01', 'easy', 'A vírgula em enumerações serve para:', 'separar os elementos da lista', 'separar o sujeito do verbo', 'fechar o período', 'indicar pausa longa'],
  ['tf', 'g02', 'easy', 'Não se separa o sujeito do verbo com vírgula.', true, 'Ex.: "Os alunos, estudaram" está incorreto.'],
  ['mc4', 'g03', 'easy', 'O ponto final indica:', 'o fim de uma oração declarativa', 'uma pergunta', 'uma exclamação', 'uma enumeração'],
  ['tf', 'g04', 'medium', 'Os dois-pontos introduzem enumerações ou explicações.', true, 'Ex.: "Preciso de três coisas: pão, leite e café."'],
  ['mc4', 'g05', 'medium', 'O vocativo é:', 'o ser com quem se fala, isolado por vírgula', 'o sujeito da oração', 'o objeto direto', 'o complemento do nome'],
  ['tf', 'g06', 'medium', 'Antes da conjunção "mas", usa-se vírgula.', true, 'Ex.: "Estudei, mas não passei."'],
  ['mc4', 'g07', 'medium', 'As reticências indicam:', 'suspensão do pensamento ou omissão', 'certeza', 'pergunta', 'ordem'],
  ['tf', 'g08', 'medium', 'O aposto é isolado por vírgulas, dois-pontos ou travessão.', true, 'Ex.: "Brasília, capital do Brasil, é planejada."'],
  ['mc4', 'g09', 'hard', 'O ponto e vírgula é usado para:', 'separar itens de uma enumeração já com vírgulas internas', 'substituir o ponto final', 'indicar pergunta', 'fechar exclamações'],
  ['tf', 'g10', 'hard', 'Travessões e parênteses isolam termos interpolados no texto.', true, 'Ex.: "Ele (o aluno) entregou o trabalho."'],
]);

add('por-coesao-coerencia', [
  ['mc4', 'g01', 'easy', 'O conectivo "portanto" estabelece relação de:', 'conclusão', 'oposição', 'causa', 'tempo'],
  ['tf', 'g02', 'easy', '"Mas" e "contudo" conectam ideias opostas.', true, 'Ex.: "Estudei, mas não passei."'],
  ['mc4', 'g03', 'easy', '"Porque" introduz oração de:', 'causa (explicação)', 'conclusão', 'concessão', 'comparação'],
  ['tf', 'g04', 'medium', 'A anáfora retoma um termo já mencionado para evitar repetição.', true, 'Ex.: "Maria chegou. Ela estava cansada."'],
  ['mc4', 'g05', 'medium', '"Embora" introduz oração de:', 'concessão (contraria a expectativa)', 'causa', 'conclusão', 'finalidade'],
  ['tf', 'g06', 'medium', 'A coesão usa mecanismos como referência, substituição e elipse.', true, 'Evita repetições e amarra o texto.'],
  ['mc4', 'g07', 'medium', 'A coerência textual diz respeito:', 'à lógica e ao sentido global do texto', 'à pontuação', 'às maiúsculas', 'à acentuação'],
  ['tf', 'g08', 'medium', '"Não só... mas também" estabelece relação de adição (progressão).', true, 'Ex.: "Não só estuda, mas também trabalha."'],
  ['mc4', 'g09', 'hard', '"Ou... ou" e "quer... quer" conectam ideias de:', 'alternância (escolha)', 'adição', 'conclusão', 'comparação'],
  ['tf', 'g10', 'hard', 'A elipse omite um termo já identificável pelo contexto.', true, 'Ex.: "Acordou cedo e foi trabalhar" (sujeito omitido).'],
]);

add('por-figuras-linguagem', [
  ['mc4', 'g01', 'easy', 'Metáfora é:', 'comparação implícita (sem conectivo comparativo)', 'comparação explícita com "como"', 'exagero', 'personificação'],
  ['tf', 'g02', 'easy', 'A comparação usa conectivos comparativos (como, tal qual, que nem).', true, 'Ex.: "Ela é forte como um touro."'],
  ['mc4', 'g03', 'easy', '"O vento sussurrou nas árvores" é exemplo de:', 'personificação (prosopopeia)', 'metonímia', 'hipérbole', 'antítese'],
  ['tf', 'g04', 'medium', 'A metonímia troca uma palavra por outra de relação contígua (parte pelo todo).', true, 'Ex.: "Li Machado de Assis" (a obra pelo autor).'],
  ['mc4', 'g05', 'medium', '"Já te disse um milhão de vezes" é:', 'hipérbole (exagero)', 'metáfora', 'eufemismo', 'ironia'],
  ['tf', 'g06', 'medium', 'A ironia diz o oposto do que se quer com sentido real.', true, 'Ex.: "Que educação!" dito a quem se comportou mal.'],
  ['mc4', 'g07', 'medium', 'Antítese é:', 'aproximação de palavras com sentidos opostos no mesmo trecho', 'exagero', 'comparação', 'personificação'],
  ['tf', 'g08', 'medium', 'O paradoxo une ideias contraditórias que se anulam (aparentemente).', true, 'Ex.: "Estou morto vivo."'],
  ['mc4', 'g09', 'hard', '"Aquela moça tem olhos de mar" contém:', 'metáfora', 'hipérbole', 'metonímia', 'ironia'],
  ['tf', 'g10', 'hard', 'A sinestesia mistura sentidos em uma expressão.', true, 'Ex.: "voz áspera que se ouve ao toque" (tato com audição).'],
]);

add('por-texto-argumentativo', [
  ['mc4', 'g01', 'medium', 'A estrutura básica do texto dissertativo-argumentativo é:', 'introdução, desenvolvimento e conclusão', 'pergunta e resposta', 'início, meio e fim de uma história', 'título e legenda'],
  ['tf', 'g02', 'medium', 'A tese é o ponto de vista defendido pelo autor.', true, 'Os argumentos sustentam a tese ao longo do texto.'],
  ['mc4', 'g03', 'medium', 'Citar dados estatísticos e autoridades é um tipo de:', 'argumento por autoridade e dados', 'comparação', 'exemplo pessoal', 'definição'],
  ['tf', 'g04', 'medium', 'A refutação enfraquece o argumento adversário e fortalece a própria tese.', true, 'Contraargumentar bem reforça a posição do autor.'],
  ['mc4', 'g05', 'medium', 'Conectivos entre parágrafos ("além disso") garantem:', 'coesão e progressão textual', 'apenas pontuação', 'contradição', 'irrelevância'],
  ['tf', 'g06', 'medium', 'No texto dissertativo-argumentativo, o autor defende um ponto de vista.', true, 'Aqui prevalece a convicção argumentativa.'],
  ['mc4', 'g07', 'medium', 'A conclusão de um texto argumentativo:', 'retoma a tese e fecha o raciocínio', 'introduz tema novo', 'é sempre uma pergunta', 'resume apenas a introdução'],
  ['tf', 'g08', 'medium', 'A impessoalidade é preferida em textos dissertativos formais.', true, 'Evita-se o primeiro singular em geral.'],
  ['mc4', 'g09', 'hard', 'Um exemplo concreto no desenvolvimento:', 'ilustra e sustenta o argumento', 'contradiz a tese', 'não tem função', 'substitui a conclusão'],
  ['tf', 'g10', 'hard', 'Textos opinativos assumem uma posição fundamentada.', true, 'Opinião sem fundamentação é mero juízo de valor.'],
]);

export default gen;
