// Gerador de questões do tema Sintaxe do Período Composto (10 skills, 100 questões).
// Todo gabarito é conceitual; uso:
//   node tools/content-generator/run.mjs tools/content-generator/por-sintaxe-composta.mjs content/portuguese/sintaxe-composta/questions/questoes.yml --write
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

add('por-transitividade', [
  ['mc4', 'g01', 'easy', 'O verbo que não precisa de complemento é:', 'intransitivo', 'transitivo direto', 'transitivo indireto', 'transitivo direto e indireto'],
  ['tf', 'g02', 'easy', 'Verbo transitivo direto pede complemento sem preposição obrigatória.', true, 'Ex.: Comprei um livro.'],
  ['mc4', 'g03', 'easy', 'Em "Gosto de música", o verbo "gostar" é:', 'transitivo indireto', 'transitivo direto', 'intransitivo', 'de ligação'],
  ['tf', 'g04', 'medium', 'O verbo "chegar" em "Ele chegou cedo" é intransitivo.', true, 'Cedo é adjunto adverbial, não complemento.'],
  ['mc4', 'g05', 'medium', 'Em "Dei o livro ao aluno", o verbo é:', 'transitivo direto e indireto', 'intransitivo', 'de ligação', 'transitivo direto apenas'],
  ['tf', 'g06', 'medium', 'O verbo de ligação liga o sujeito a um predicativo.', true, 'Ex.: Ela está cansada.'],
  ['mc4', 'g07', 'medium', 'Em "Ela parece feliz", "parece" é verbo:', 'de ligação', 'transitivo direto', 'transitivo indireto', 'intransitivo'],
  ['tf', 'g08', 'medium', 'O objeto indireto vem regido de preposição.', true, 'Ex.: Preciso de ajuda.'],
  ['mc4', 'g09', 'hard', 'Em "Assisti ao filme ontem", o verbo "assistir" é:', 'transitivo indireto (sentido de ver)', 'transitivo direto', 'intransitivo', 'de ligação'],
  ['tf', 'g10', 'hard', 'O objeto direto pode ser preposicionado em casos como "Ele ama a Deus".', true, 'Ocorre por ênfase ou estilo.'],
]);

add('por-termos-da-oracao', [
  ['mc4', 'g01', 'easy', 'Os termos essenciais da oração são:', 'sujeito e predicado', 'objeto direto e indireto', 'adjunto e aposto', 'vocativo e predicativo'],
  ['tf', 'g02', 'easy', 'O sujeito é o termo sobre o qual se declara algo no predicado.', true, 'Ex.: Os alunos estudaram.'],
  ['mc4', 'g03', 'easy', 'Em "Os alunos entregaram os trabalhos", o sujeito é:', 'os alunos', 'os trabalhos', 'entregaram', 'alunos'],
  ['tf', 'g04', 'medium', 'O predicado nominal tem como núcleo um nome (predicativo).', true, 'Ex.: Ele está feliz.'],
  ['mc4', 'g05', 'medium', 'Em "Ele comprou um carro novo", "um carro novo" é:', 'objeto direto', 'objeto indireto', 'predicativo', 'aposto'],
  ['tf', 'g06', 'medium', 'O complemento nominal completa o sentido de substantivo, adjetivo ou advérbio.', true, 'Ex.: amor à pátria; fiel ao amigo.'],
  ['mc4', 'g07', 'medium', 'Em "João, venha aqui!", "João" é:', 'vocativo', 'sujeito', 'aposto', 'objeto direto'],
  ['tf', 'g08', 'medium', 'O agente da passiva pratica a ação na voz passiva.', true, 'Ex.: O livro foi lido por Paulo.'],
  ['mc4', 'g09', 'hard', 'Em "Chovia muito ontem", o sujeito é:', 'inexistente', 'oculto', 'indeterminado', 'simples'],
  ['tf', 'g10', 'hard', 'Na oração "Há problemas nesta cidade", o verbo haver é impessoal e não tem sujeito.', true, 'O termo problemas funciona como objeto direto.'],
]);

add('por-periodo-composto', [
  ['mc4', 'g01', 'easy', 'Período composto é aquele que tem:', 'duas ou mais orações', 'apenas uma oração', 'só sujeito e verbo', 'somente frases nominais'],
  ['tf', 'g02', 'easy', 'Uma oração é estruturada em torno de um verbo ou locução verbal.', true, 'O número de orações acompanha o número de verbos.'],
  ['mc4', 'g03', 'easy', 'O período composto por coordenação tem orações:', 'independentes entre si', 'que exercem função de substantivo', 'subordinadas umas às outras', 'sem verbos'],
  ['tf', 'g04', 'medium', 'No período composto por subordinação, uma oração exerce função sintática em relação à outra.', true, 'A subordinada depende da principal.'],
  ['mc4', 'g05', 'medium', 'A oração coordenada ligada à anterior sem conjunção é chamada de:', 'assindética', 'sindética', 'substantiva', 'adjetiva'],
  ['tf', 'g06', 'medium', 'Em "Ele chegou e nós saímos", há um período composto.', true, 'Duas orações independentes coordenadas.'],
  ['mc4', 'g07', 'medium', 'Em "Sei que você virá", a oração "que você virá" é:', 'subordinada substantiva objetiva direta', 'coordenada assindética', 'subordinada adjetiva', 'subordinada adverbial causal'],
  ['tf', 'g08', 'medium', 'Oração principal é aquela da qual outra oração depende.', true, 'A subordinada completa ou modifica a principal.'],
  ['mc4', 'g09', 'hard', 'Em "O livro que comprei é bom", há:', 'subordinação (adjetiva) e oração principal', 'apenas coordenação', 'orações assindéticas', 'uma frase sem verbo'],
  ['tf', 'g10', 'hard', 'Um período simples contém exatamente uma oração.', true, 'Ex.: Maria estuda com dedicação.'],
]);

add('por-oracoes-coordenadas', [
  ['mc4', 'g01', 'easy', 'A oração coordenada sindética aditiva é introduzida por:', 'e, nem', 'mas, porém', 'ou, ora', 'pois, logo'],
  ['tf', 'g02', 'easy', 'A conjunção "mas" inicia oração coordenada adversativa.', true, 'Ex.: Estudou, mas não passou.'],
  ['mc4', 'g03', 'easy', 'Em "Ou você estuda, ou você trabalha", a relação é de:', 'alternância', 'adversidade', 'causa', 'conclusão'],
  ['tf', 'g04', 'medium', 'As orações coordenadas assindéticas não são ligadas por conjunção.', true, 'Ex.: Cheguei, vi, venci.'],
  ['mc4', 'g05', 'medium', 'Em "Portanto, não haverá aula amanhã", "portanto" introduz uma coordenada:', 'conclusiva', 'aditiva', 'explicativa', 'alternativa'],
  ['tf', 'g06', 'medium', 'Conjunções conclusivas incluem logo, portanto e então.', true, 'Ex.: Não estudou, logo não passou.'],
  ['mc4', 'g07', 'medium', 'Em "Não saia, pois vou chegar", "pois" introduz uma coordenada:', 'explicativa', 'adversativa', 'conclusiva', 'aditiva'],
  ['tf', 'g08', 'medium', 'A vírgula separa orações coordenadas sindéticas adversativas.', true, 'Ex.: Estudei muito, porém ainda tenho dúvidas.'],
  ['mc4', 'g09', 'hard', 'Em "Ele não é apenas inteligente, mas também esforçado", a relação é de:', 'adição com valor adversativo reforçado', 'alternância', 'causa', 'conclusão'],
  ['tf', 'g10', 'hard', 'As conjunções adversativas podem ser deslocadas dentro da oração, entre vírgulas.', true, 'Ex.: Estudei; não passei, porém.'],
]);

add('por-subordinadas-substantivas', [
  ['mc4', 'g01', 'easy', 'A oração subordinada substantiva exerce função de:', 'substantivo', 'adjetivo', 'advérbio', 'coordenada'],
  ['tf', 'g02', 'easy', 'As subordinadas substantivas podem ser introduzidas por "que" ou "se".', true, 'Ex.: Quero que você venha; perguntei se ele vem.'],
  ['mc4', 'g03', 'easy', 'Em "É importante que você estude", a oração subordinada é:', 'substantiva subjetiva', 'adjetiva restritiva', 'adverbial causal', 'coordenada aditiva'],
  ['tf', 'g04', 'medium', 'A subordinada substantiva objetiva direta completa o sentido de verbo transitivo direto.', true, 'Ex.: Espero que você venha.'],
  ['mc4', 'g05', 'medium', 'Em "Todos querem que a cidade melhore", a oração destacada é:', 'substantiva objetiva direta', 'substantiva subjetiva', 'adjetiva explicativa', 'adverbial condicional'],
  ['tf', 'g06', 'medium', 'A subordinada substantiva predicativa ocorre com verbo de ligação.', true, 'Ex.: O ideal é que todos participem.'],
  ['mc4', 'g07', 'medium', 'Em "Tenho certeza de que ele virá", a oração é:', 'substantiva completiva nominal', 'substantiva apositiva', 'adjetiva restritiva', 'adverbial temporal'],
  ['tf', 'g08', 'medium', 'A subordinada substantiva apositiva explica um termo da oração principal.', true, 'Ex.: Só peço uma coisa: que ele ouça.'],
  ['mc4', 'g09', 'hard', 'Em "Necessito de que você me ajude", a oração é:', 'substantiva objetiva indireta', 'substantiva objetiva direta', 'substantiva subjetiva', 'adjetiva'],
  ['tf', 'g10', 'hard', 'Na frase "Perguntei se ele estava presente", a oração "se ele estava presente" é substantiva objetiva direta.', true, 'Completa o verbo perguntar.'],
]);

add('por-subordinadas-adjetivas', [
  ['mc4', 'g01', 'easy', 'A oração subordinada adjetiva exerce função de:', 'adjetivo, referindo-se a um termo da oração principal', 'substantivo', 'advérbio', 'conjunção'],
  ['tf', 'g02', 'easy', 'As orações adjetivas são introduzidas por pronome relativo.', true, 'Ex.: O filme que vi era ótimo.'],
  ['mc4', 'g03', 'easy', 'Em "O livro que comprei é novo", a oração destacada é:', 'adjetiva restritiva', 'adjetiva explicativa', 'substantiva objetiva', 'adverbial condicional'],
  ['tf', 'g04', 'medium', 'A adjetiva explicativa é isolada por vírgulas.', true, 'Ex.: Maria, que mora aqui, é médica.'],
  ['mc4', 'g05', 'medium', 'Em "Meu pai, que é engenheiro, viaja muito", a oração é:', 'adjetiva explicativa', 'adjetiva restritiva', 'subordinada adverbial', 'coordenada adversativa'],
  ['tf', 'g06', 'medium', 'O pronome relativo "onde" pode introduzir oração adjetiva.', true, 'Ex.: A casa onde moro é antiga.'],
  ['mc4', 'g07', 'medium', 'Em "A pessoa cujo nome você citou saiu", o pronome relativo é:', 'cujo', 'que', 'qual', 'onde'],
  ['tf', 'g08', 'medium', 'O pronome relativo pode ser omitido em orações adjetivas restritivas.', true, 'Ex.: O filme que vi = O filme que eu vi.'],
  ['mc4', 'g09', 'hard', 'Em "Os alunos que estudaram passaram", o sentido da oração adjetiva é:', 'restritivo: somente os que estudaram', 'explicativo: todos os alunos passaram', 'causal', 'consecutivo'],
  ['tf', 'g10', 'hard', 'A vírgula pode mudar o sentido de uma oração adjetiva.', true, 'Restritiva sem vírgula e explicativa com vírgula.'],
]);

add('por-subordinadas-adverbiais', [
  ['mc4', 'g01', 'easy', 'A oração subordinada adverbial exerce função de:', 'adjunto adverbial', 'substantivo', 'adjetivo', 'aposto'],
  ['tf', 'g02', 'easy', 'A conjunção "porque" introduz oração subordinada adverbial causal.', true, 'Ex.: Não fui porque estava doente.'],
  ['mc4', 'g03', 'easy', 'Em "Embora estivesse cansado, ele estudou", a oração é:', 'adverbial concessiva', 'adverbial causal', 'adverbial condicional', 'adverbial temporal'],
  ['tf', 'g04', 'medium', 'A conjunção "se" pode introduzir oração adverbial condicional.', true, 'Ex.: Se chover, não sairemos.'],
  ['mc4', 'g05', 'medium', 'Em "Quando a aula terminou, nós saímos", a oração é:', 'adverbial temporal', 'adverbial causal', 'adverbial final', 'adverbial comparativa'],
  ['tf', 'g06', 'medium', 'A locução "para que" introduz oração adverbial final.', true, 'Ex.: Estudo para que possa ajudar.'],
  ['mc4', 'g07', 'medium', 'Em "Ele correu tanto que perdeu o ônibus", a oração destacada é:', 'adverbial consecutiva', 'adverbial comparativa', 'adverbial causal', 'adverbial concessiva'],
  ['tf', 'g08', 'medium', 'A conjunção "conforme" introduz oração adverbial conformativa.', true, 'Ex.: Faça conforme o professor pediu.'],
  ['mc4', 'g09', 'hard', 'Em "À medida que o tempo passa, a saudade aumenta", a relação é de:', 'proporcionalidade', 'concessão', 'causa', 'conclusão'],
  ['tf', 'g10', 'hard', 'A conjunção "como" pode introduzir oração adverbial comparativa, causal ou conformativa, conforme o contexto.', true, 'O valor depende do uso.'],
]);

add('por-voz-passiva', [
  ['mc4', 'g01', 'easy', 'Na voz passiva, o sujeito:', 'recebe a ação verbal', 'pratica a ação verbal', 'é sempre oculto', 'é inexistente'],
  ['tf', 'g02', 'easy', 'A voz passiva analítica é formada por ser, estar ou ficar mais particípio.', true, 'Ex.: A casa foi construída.'],
  ['mc4', 'g03', 'easy', 'Em "O bolo foi feito pela mãe", o agente da passiva é:', 'pela mãe', 'o bolo', 'foi feito', 'mãe'],
  ['tf', 'g04', 'medium', 'A voz passiva sintética é formada por verbo transitivo direto mais partícula se.', true, 'Ex.: Vendem-se casas.'],
  ['mc4', 'g05', 'medium', 'Em "Vendem-se casas", a voz é:', 'passiva sintética', 'ativa', 'reflexiva', 'passiva analítica'],
  ['tf', 'g06', 'medium', 'Na passagem da ativa para a passiva, o objeto direto vira sujeito.', true, 'Ex.: Paulo leu o livro; O livro foi lido por Paulo.'],
  ['mc4', 'g07', 'medium', 'Em "A menina foi elogiada pelo professor", o sujeito é:', 'a menina (sujeito paciente)', 'o professor', 'elogiada', 'pelo professor'],
  ['tf', 'g08', 'medium', 'A voz reflexiva indica que o sujeito pratica e recebe a ação.', true, 'Ex.: Ele se cortou.'],
  ['mc4', 'g09', 'hard', 'A passagem para a voz passiva exige, em geral, verbo:', 'transitivo direto', 'intransitivo', 'de ligação', 'transitivo indireto'],
  ['tf', 'g10', 'hard', 'Em "Trata-se de um assunto sério", o "se" é partícula de indeterminação do sujeito, não de passividade.', true, 'O verbo é transitivo indireto.'],
]);

add('por-colocacao-pronominal', [
  ['mc4', 'g01', 'easy', 'Na próclise, o pronome átono fica:', 'antes do verbo', 'depois do verbo', 'no meio do verbo', 'depois do sujeito apenas'],
  ['tf', 'g02', 'easy', 'Palavras atrativas, como a negação, exigem próclise.', true, 'Ex.: Não me diga nada.'],
  ['mc4', 'g03', 'easy', 'Na ênclise, o pronome átono vem:', 'depois do verbo', 'antes do verbo', 'no meio do verbo', 'isolado por vírgulas'],
  ['tf', 'g04', 'medium', 'Com verbo no início da frase, usa-se a ênclise.', true, 'Ex.: Digam-me a verdade.'],
  ['mc4', 'g05', 'medium', 'Em "Dir-lhe-ei a verdade", a colocação é:', 'mesóclise', 'próclise', 'ênclise', 'inversão'],
  ['tf', 'g06', 'medium', 'A mesóclise ocorre com verbos no futuro do presente e no futuro do pretérito, sem palavra atrativa.', true, 'Ex.: Dar-te-ia o livro.'],
  ['mc4', 'g07', 'medium', 'Em "Não se preocupe", a colocação do pronome é:', 'próclise', 'ênclise', 'mesóclise', 'ambígua'],
  ['tf', 'g08', 'medium', 'Locuções verbais admitem o pronome antes ou depois do verbo principal, salvo com auxiliar no futuro.', true, 'Ex.: Vou te dizer; Não vou dizer-te.'],
  ['mc4', 'g09', 'hard', 'Em "Ele se arrependeu de tudo", o "se" faz parte de:', 'verbo pronominal (arrepender-se)', 'voz passiva sintética', 'partícula de realce apenas', 'conjunção integrante'],
  ['tf', 'g10', 'hard', 'Com verbos no imperativo afirmativo, usa-se a ênclise.', true, 'Ex.: Levante-se cedo.'],
]);

add('por-locucoes-verbais', [
  ['mc4', 'g01', 'easy', 'Locução verbal é formada por:', 'verbo auxiliar e verbo principal', 'dois substantivos', 'artigo e adjetivo', 'preposição e conjunção'],
  ['tf', 'g02', 'easy', 'Em "Vou estudar", "vou estudar" é uma locução verbal.', true, 'Auxiliar no presente, principal no infinitivo.'],
  ['mc4', 'g03', 'easy', 'Em "Estou estudando muito", o verbo principal é:', 'estudar (no gerúndio)', 'estar', 'muito', 'a locução não tem verbo principal'],
  ['tf', 'g04', 'medium', 'O particípio passado pode formar locução verbal com ter ou haver.', true, 'Ex.: Tenho estudado bastante.'],
  ['mc4', 'g05', 'medium', 'A expressão "tenho estudado" indica:', 'ação que se repete até o presente', 'ação futura', 'ação concluída no passado distante', 'ordem'],
  ['tf', 'g06', 'medium', 'A locução verbal conta como um único verbo para fins de período simples.', true, 'Ex.: Vou viajar amanhã (uma oração).'],
  ['mc4', 'g07', 'medium', 'Em "A casa está sendo construída", a locução verbal está na voz:', 'passiva', 'ativa', 'reflexiva', 'imperativa'],
  ['tf', 'g08', 'medium', 'Perífrases verbais podem expressar aspecto, como início, duração ou término da ação.', true, 'Ex.: Comecei a estudar; estou estudando.'],
  ['mc4', 'g09', 'hard', 'Em "Começou a chover forte", a locução verbal expressa aspecto:', 'inceptivo (início da ação)', 'conclusivo', 'habitual', 'imperativo'],
  ['tf', 'g10', 'hard', 'Em uma locução verbal, apenas o verbo auxiliar recebe as flexões de tempo, modo e pessoa.', true, 'O principal aparece em forma nominal.'],
]);

export default gen;
