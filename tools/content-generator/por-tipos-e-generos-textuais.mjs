// Gerador de questões do tema Tipos e Gêneros Textuais (9 skills, 90 questões).
// Todo gabarito é conceitual; uso:
//   node tools/content-generator/run.mjs tools/content-generator/por-tipos-e-generos-textuais.mjs content/portuguese/tipos-e-generos-textuais/questions/questoes.yml --write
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

add('por-narracao', [
  ['mc4', 'g01', 'easy', 'O tipo textual que relata fatos e acontecimentos é a:', 'narração', 'descrição', 'exposição', 'instrução'],
  ['tf', 'g02', 'easy', 'A narração apresenta personagens, tempo, espaço e enredo.', true, 'Os acontecimentos se desenvolvem em sequência.'],
  ['mc4', 'g03', 'easy', 'Em um texto narrativo, a parte em que se apresenta o problema central é a:', 'complicação', 'situação inicial', 'desfecho', 'descrição'],
  ['tf', 'g04', 'medium', 'Na narração, predominam verbos de ação e tempos verbais do passado.', true, 'Pretérito perfeito e imperfeito são comuns.'],
  ['mc4', 'g05', 'medium', 'A sequência narrativa típica é:', 'situação inicial, complicação, clímax e desfecho', 'tese, argumentos e conclusão', 'características, exemplos e comparação', 'ingredientes e modo de preparo'],
  ['tf', 'g06', 'medium', 'O narrador pode ser personagem ou observador.', true, 'O foco narrativo pode ser em 1ª ou 3ª pessoa.'],
  ['mc4', 'g07', 'medium', 'Qual fragmento é tipicamente narrativo?', 'Ele acordou, tomou café e correu para o trabalho', 'A casa era grande e antiga', 'O projeto tem como objetivo reduzir custos', 'Misture os ingredientes e leve ao forno'],
  ['tf', 'g08', 'medium', 'A narração também pode ser encontrada em notícias, crônicas e romances.', true, 'O tipo narrativo aparece em diversos gêneros.'],
  ['mc4', 'g09', 'hard', 'Em uma narrativa, o tempo psicológico ocorre quando:', 'a duração das sensações não corresponde ao relógio', 'os fatos seguem a ordem cronológica', 'há apenas diálogo', 'o narrador não participa'],
  ['tf', 'g10', 'hard', 'Um mesmo texto pode combinar narração com descrição e argumentação.', true, 'Os tipos textuais frequentemente aparecem misturados.'],
]);

add('por-descricao', [
  ['mc4', 'g01', 'easy', 'O tipo textual que apresenta características de seres, objetos ou lugares é a:', 'descrição', 'narração', 'argumentação', 'instrução'],
  ['tf', 'g02', 'easy', 'A descrição usa muitos adjetivos e verbos de estado.', true, 'Ex.: A sala era clara, ampla e silenciosa.'],
  ['mc4', 'g03', 'easy', 'Qual trecho é descritivo?', 'A menina tinha cabelos longos e olhos castanhos', 'A menina saiu correndo pela porta', 'Compre mais e economize', 'Primeiro, bata os ovos'],
  ['tf', 'g04', 'medium', 'A descrição objetiva procura apresentar o objeto de forma precisa e sem juízos pessoais.', true, 'A subjetiva revela impressões e emoções.'],
  ['mc4', 'g05', 'medium', 'A descrição que apresenta impressões e sentimentos de quem descreve é:', 'subjetiva', 'objetiva', 'técnica', 'instrucional'],
  ['tf', 'g06', 'medium', 'A descrição pode ser estática ou dinâmica, conforme os elementos apresentem movimento.', true, 'Ex.: descrever uma paisagem calma ou uma multidão em trânsito.'],
  ['mc4', 'g07', 'medium', 'Em "O vento frio cortava o rosto", a descrição explora:', 'sensações e imagem sensorial', 'argumentos lógicos', 'dados estatísticos', 'ordens'],
  ['tf', 'g08', 'medium', 'A descrição de personagem em narrativa literária chama-se caracterização.', true, 'Pode ser direta ou indireta.'],
  ['mc4', 'g09', 'hard', 'Na descrição científica, a linguagem deve ser:', 'precisa, objetiva e ordenada', 'subjetiva e poética', 'coloquial e irônica', 'imperativa'],
  ['tf', 'g10', 'hard', 'A descrição costuma usar a ordem espacial (de cima para baixo, do geral para o particular).', true, 'Organiza o olhar do leitor.'],
]);

add('por-exposicao', [
  ['mc4', 'g01', 'easy', 'O tipo textual que apresenta e explica um tema com objetividade é a:', 'exposição', 'narração', 'instrução', 'descrição'],
  ['tf', 'g02', 'easy', 'A exposição busca informar o leitor sobre um assunto de forma clara.', true, 'Ex.: verbete, texto didático, artigo de divulgação.'],
  ['mc4', 'g03', 'easy', 'O tipo textual que defende um ponto de vista com argumentos é a:', 'argumentação', 'descrição', 'narração', 'indicação'],
  ['tf', 'g04', 'medium', 'A tese é o ponto de vista defendido em um texto argumentativo.', true, 'Os argumentos sustentam a tese.'],
  ['mc4', 'g05', 'medium', 'A sequência típica da argumentação é:', 'tese, argumentos e conclusão', 'situação inicial, complicação e desfecho', 'características e exemplos', 'ingredientes e preparo'],
  ['tf', 'g06', 'medium', 'A exposição usa recursos como definição, exemplificação e comparação.', true, 'Organiza a explicação do tema.'],
  ['mc4', 'g07', 'medium', 'Qual trecho é argumentativo?', 'O uso excessivo de celulares prejudica o sono dos jovens', 'Ela chegou, sentou e ficou em silêncio', 'O céu estava azul e limpo', 'Pegue uma colher de açúcar'],
  ['tf', 'g08', 'medium', 'Conectivos como portanto, logo e assim ajudam a articular argumentos.', true, 'Marcam conclusão e relações lógicas.'],
  ['mc4', 'g09', 'hard', 'Em um texto argumentativo, a contra-argumentação serve para:', 'refutar posições contrárias e fortalecer a tese', 'desviar do tema', 'enumerar objetos', 'descrever personagens'],
  ['tf', 'g10', 'hard', 'Textos expositivos podem recorrer a dados e citações para dar credibilidade à explicação.', true, 'Fontes confiáveis sustentam a informação.'],
]);

add('por-texto-instrucional', [
  ['mc4', 'g01', 'easy', 'O tipo textual que orienta como realizar uma ação é o:', 'instrucional', 'narrativo', 'descritivo', 'argumentativo'],
  ['tf', 'g02', 'easy', 'Receitas, manuais, bulas e tutoriais são textos instrucionais.', true, 'Todos orientam procedimentos.'],
  ['mc4', 'g03', 'easy', 'Nos textos instrucionais, os verbos aparecem com frequência no:', 'imperativo', 'subjuntivo', 'futuro do subjuntivo', 'particípio'],
  ['tf', 'g04', 'medium', 'A linguagem do texto instrucional deve ser clara, objetiva e direta.', true, 'O leitor precisa executar a ação sem dúvida.'],
  ['mc4', 'g05', 'medium', 'A sequência típica do texto instrucional é:', 'lista de materiais e passo a passo', 'tese e argumentos', 'situação inicial e desfecho', 'características e impressões'],
  ['tf', 'g06', 'medium', 'O uso de enumerações ou marcadores ajuda a organizar os passos de um texto instrucional.', true, 'A ordem das ações importa.'],
  ['mc4', 'g07', 'medium', 'Qual texto é um exemplo de gênero instrucional?', 'Manual de instalação de um aparelho', 'Conto de fadas', 'Editorial de jornal', 'Crônica esportiva'],
  ['tf', 'g08', 'medium', 'As instruções devem indicar a ordem correta das ações.', true, 'Inverter etapas pode comprometer o resultado.'],
  ['mc4', 'g09', 'hard', 'Em uma bula de remédio, a linguagem técnica é usada porque:', 'o texto se destina a orientar uso seguro e preciso', 'o público exige poesia', 'a norma pede ambiguidade', 'o texto é narrativo'],
  ['tf', 'g10', 'hard', 'Textos instrucionais podem combinar palavras e imagens para facilitar a compreensão.', true, 'Diagramas e ilustrações orientam o passo a passo.'],
]);

add('por-generos-jornalisticos', [
  ['mc4', 'g01', 'easy', 'O gênero jornalístico que relata um fato atual de forma objetiva é a:', 'notícia', 'editorial', 'crônica', 'reportagem'],
  ['tf', 'g02', 'easy', 'A notícia costuma responder às perguntas: o quê, quem, quando, onde, como e por quê.', true, 'Esses dados compõem a informação essencial.'],
  ['mc4', 'g03', 'easy', 'O primeiro parágrafo de uma notícia, que resume o fato principal, é chamado de:', 'lide', 'manchete', 'legenda', 'subtítulo'],
  ['tf', 'g04', 'medium', 'O editorial expressa a opinião do veículo de comunicação e costuma ser não assinado.', true, 'Não leva opinião pessoal assinada.'],
  ['mc4', 'g05', 'medium', 'A reportagem diferencia-se da notícia porque:', 'aproxima-se do tema com maior profundidade', 'é mais curta', 'dispensa apuração', 'é sempre opinativa'],
  ['tf', 'g06', 'medium', 'A entrevista é um gênero jornalístico em que se perguntam informações a uma pessoa.', true, 'Pode ser publicada em texto, áudio ou vídeo.'],
  ['mc4', 'g07', 'medium', 'O texto jornalístico que mistura ficção e fato, com humor e crítica, é a:', 'crônica', 'notícia', 'bula', 'resenha técnica'],
  ['tf', 'g08', 'medium', 'A pirâmide invertida organiza a notícia do fato mais importante para os menos importantes.', true, 'Facilita o corte de texto na edição.'],
  ['mc4', 'g09', 'hard', 'Em uma notícia, o uso de adjetivos valorativos deve ser evitado porque:', 'compromete a objetividade e a imparcialidade', 'deixa o texto mais curto', 'facilita o lide', 'é obrigatório na manchete'],
  ['tf', 'g10', 'hard', 'A charge é um gênero jornalístico de humor que combina imagem e crítica social.', true, 'Frequentemente usa a caricatura e a ironia.'],
]);

add('por-multimodalidade', [
  ['mc4', 'g01', 'easy', 'Um texto que combina palavras, imagens e sons é chamado de:', 'multimodal', 'monomodal', 'verbal', 'dissertativo'],
  ['tf', 'g02', 'easy', 'A multimodalidade é a combinação de diferentes linguagens em um mesmo texto.', true, 'Verbal, visual, sonora e gestual podem se integrar.'],
  ['mc4', 'g03', 'easy', 'São exemplos de textos multimodais:', 'tirinhas, infográficos e anúncios publicitários', 'apenas resumos escolares', 'somente poemas escritos', 'apenas cartas manuscritas'],
  ['tf', 'g04', 'medium', 'Em um infográfico, imagem e texto se complementam para transmitir a informação.', true, 'O visual organiza dados e hierarquiza a leitura.'],
  ['mc4', 'g05', 'medium', 'Em uma tirinha, o recurso visual contribui para:', 'construir o humor e complementar a fala dos personagens', 'substituir a história', 'eliminar o texto verbal', 'tornar o texto mais formal'],
  ['tf', 'g06', 'medium', 'A leitura de um texto multimodal exige atenção às imagens, cores, gestos e sons.', true, 'Todos os elementos significam.'],
  ['mc4', 'g07', 'medium', 'Em um anúncio publicitário impresso, a imagem funciona como:', 'elemento persuasivo junto com o texto verbal', 'mera decoração', 'prova científica', 'texto instrucional'],
  ['tf', 'g08', 'medium', 'As legendas ajudam a relacionar a imagem ao texto verbal em textos multimodais.', true, 'Orientam a leitura das imagens.'],
  ['mc4', 'g09', 'hard', 'Quando imagem e texto apontam para sentidos diferentes em um anúncio, ocorre:', 'jogo de sentidos que pode gerar ironia ou crítica', 'erro de grafia', 'texto apenas verbal', 'falta de coerência sempre'],
  ['tf', 'g10', 'hard', 'Gráficos e tabelas são recursos multimodais que sintetizam dados.', true, 'Saber lê-los é essencial na sociedade atual.'],
]);

add('por-generos-digitais', [
  ['mc4', 'g01', 'easy', 'São exemplos de gêneros digitais:', 'e-mail, chat, meme e post em rede social', 'receita, bula e manual', 'conto, romance e novela', 'ofício, requerimento e carta'],
  ['tf', 'g02', 'easy', 'Os gêneros digitais circulam em meio eletrônico e exploram recursos como hiperlinks.', true, 'A leitura pode ser não linear.'],
  ['mc4', 'g03', 'easy', 'O meme é um gênero digital caracterizado por:', 'humor e compartilhamento rápido em redes sociais', 'formalidade jurídica', 'extensão de um romance', 'linguagem técnica'],
  ['tf', 'g04', 'medium', 'A escrita digital costuma ser mais informal e dinâmica, com abreviações e emojis.', true, 'O registro varia conforme o contexto.'],
  ['mc4', 'g05', 'medium', 'Elementos que permitem ao leitor navegar entre páginas são chamados de:', 'hiperlinks', 'parágrafos', 'rubricas', 'legendas'],
  ['tf', 'g06', 'medium', 'O podcast é um gênero digital de áudio, normalmente disponibilizado em episódios.', true, 'Pode ser assinado e distribuído por plataformas.'],
  ['mc4', 'g07', 'medium', 'Um comentário em postagem de rede social é exemplo de gênero:', 'digital interativo', 'instrucional impresso', 'épico', 'jurídico'],
  ['tf', 'g08', 'medium', 'Nos gêneros digitais, a plataforma e o público interferem no modo de escrever.', true, 'Ex.: tweet é breve; post de blog pode ser longo.'],
  ['mc4', 'g09', 'hard', 'A expressão "texto multimodal" está ligada à ideia de que:', 'as linguagens se combinam para construir sentidos', 'só a escrita importa', 'o texto não pode ter imagem', 'o leitor é passivo'],
  ['tf', 'g10', 'hard', 'A leitura crítica dos gêneros digitais também implica avaliar a confiabilidade das fontes.', true, 'Desinformação circula rapidamente em rede.'],
]);

add('por-correspondencia', [
  ['mc4', 'g01', 'easy', 'A carta pessoal costuma começar com:', 'local e data', 'tese e argumentos', 'ingredientes', 'resumo'],
  ['tf', 'g02', 'easy', 'A carta pessoal usa linguagem informal e destinatário conhecido.', true, 'Há liberdade de registro e assunto.'],
  ['mc4', 'g03', 'easy', 'O documento oficial usado para comunicação entre órgãos públicos chama-se:', 'ofício', 'meme', 'tweet', 'conto'],
  ['tf', 'g04', 'medium', 'O requerimento é um documento em que se solicita algo a uma autoridade.', true, 'Deve ser claro e objetivo.'],
  ['mc4', 'g05', 'medium', 'Em uma correspondência formal, é comum usar:', 'pronomes de tratamento adequados e fecho cortês', 'gírias e abreviações', 'emojis', 'linguagem familiar'],
  ['tf', 'g06', 'medium', 'O e-mail pode ter registro formal ou informal, conforme o destinatário.', true, 'Serve a contextos profissionais e pessoais.'],
  ['mc4', 'g07', 'medium', 'A alternativa que apresenta elementos típicos da correspondência é:', 'vocativo, corpo, despedida e assinatura', 'tese, argumentos e conclusão', 'situação inicial, clímax e desfecho', 'itens e passos'],
  ['tf', 'g08', 'medium', 'A carta argumentativa pode defender uma opinião junto ao destinatário.', true, 'Usada em contextos escolares e de vestibular.'],
  ['mc4', 'g09', 'hard', 'O "Assunto" em um e-mail profissional funciona como:', 'resumo do conteúdo que orienta o destinatário', 'assinatura', 'despedida', 'anexo obrigatório'],
  ['tf', 'g10', 'hard', 'Em documentos oficiais, a norma culta e a clareza são exigências da comunicação.', true, 'A linguagem deve ser acessível e correta.'],
]);

add('por-hibridismo', [
  ['mc4', 'g01', 'easy', 'Hibridismo textual é:', 'a mistura de gêneros ou linguagens em um mesmo texto', 'a repetição de um gênero', 'o resumo de um texto', 'a tradução de uma obra'],
  ['tf', 'g02', 'easy', 'O romance-reportagem é um exemplo de texto híbrido entre literatura e jornalismo.', true, 'Ex.: Cidade de Deus, de Paulo Lins.'],
  ['mc4', 'g03', 'easy', 'Um documentário ficcional combina:', 'elementos de documentário e de ficção', 'apenas dados jornalísticos', 'somente poesia', 'somente instruções'],
  ['tf', 'g04', 'medium', 'A crônica pode mesclar fato cotidiano e ficção.', true, 'Muitas vezes, mistura jornalismo e literatura.'],
  ['mc4', 'g05', 'medium', 'Unir texto verbal e imagem em uma campanha publicitária constitui:', 'hibridismo de linguagens', 'texto narrativo puro', 'gênero épico', 'texto jurídico'],
  ['tf', 'g06', 'medium', 'A prosa poética é um exemplo de hibridismo entre prosa e poesia.', true, 'Tem narrativa com forte trabalho sonoro.'],
  ['mc4', 'g07', 'medium', 'O hibridismo digital pode ocorrer em:', 'posts que misturam texto, vídeo, som e gráficos', 'um manual de instruções', 'uma bula de remédio', 'uma receita de bolo'],
  ['tf', 'g08', 'medium', 'Reconhecer marcas de mais de um gênero em um texto ajuda a compreendê-lo melhor.', true, 'O gênero é flexível e histórico.'],
  ['mc4', 'g09', 'hard', 'A plasticidade dos gêneros significa que:', 'eles se transformam e combinam-se conforme o contexto', 'eles são imutáveis', 'eles nunca se misturam', 'existem apenas três gêneros'],
  ['tf', 'g10', 'hard', 'Os gêneros são práticas sociais e históricas, por isso podem se hibridizar com o tempo.', true, 'Novos suportes e contextos geram novos gêneros.'],
]);

export default gen;
