// Gerador de questões do tema Fundamentos da Química (12 skills, 120 questões).
// Todo gabarito numérico é calculado aqui. Uso:
//   node tools/content-generator/run.mjs tools/content-generator/qui-fundamentos.mjs content/chemistry/fundamentos/questions/questoes.yml --write
import {
  randint,
  pick,
  numeric,
  trueFalse,
  mc4,
} from './lib.mjs';

const gen = [];

/* ---------- 1) qui-materia-estados ---------- */
{
  const s = 'qui-materia-estados';
  const t1 = pick([27, 77, 127, 227]);
  gen.push(
    mc4('qui-materia-estados-g01', 'easy', s,
      'No estado gasoso, as partículas são:',
      'muito afastadas e em movimento rápido e desordenado',
      'presas em posições fixas',
      'justapostas e ordenadas',
      'paradas',
      'Sólido: partículas fixas; líquido: juntas mas móveis; gasoso: livres e rápidas.'),
    trueFalse('qui-materia-estados-g02', 'easy', s,
      'No estado sólido, as partículas vibram em posições fixas.', true,
      'As forças intermoleculares mantêm cada partícula no seu lugar.'),
    mc4('qui-materia-estados-g03', 'easy', s,
      'A passagem direta do sólido para o gasoso chama-se:',
      'sublimação',
      'fusão',
      'vaporização',
      'condensação',
      'Exemplos clássicos: iodo e naftalina passam direto do sólido para o gás.'),
    trueFalse('qui-materia-estados-g04', 'easy', s,
      'No estado líquido, as partículas estão juntas mas podem escorrer unas sobre as outras.', true,
      'Por isso o líquido toma a forma do recipiente e mantém volume próprio.'),
    mc4('qui-materia-estados-g05', 'medium', s,
      'A mudança de gás para líquido chama-se:',
      'condensação (ou licuação)',
      'solidificação',
      'sublimação',
      'ionização',
      'Nuvens formam-se por condensação do vapor de água.'),
    numeric('qui-materia-estados-g06', 'medium', s,
      `Converta ${t1} °C para kelvin. (responda só o número)`,
      t1 + 273,
      `K = °C + 273 = ${t1} + 273 = ${t1 + 273} K.`),
    mc4('qui-materia-estados-g07', 'medium', s,
      'À pressão de 1 atm, a água funde a 0 °C e ferve a:',
      '100 °C', '50 °C', '0 °C', '212 °C',
      'Pontos de fusão e ebulição da água ao nível do mar: 0 °C e 100 °C.'),
    trueFalse('qui-materia-estados-g08', 'medium', s,
      'O plasma é um estado da matéria formado por gases ionizados.', true,
      'Estrelas e relâmpagos são plasmas: elétrons arrancados dos átomos.'),
    mc4('qui-materia-estados-g09', 'medium', s,
      'Ordenando do maior para o menor movimento das partículas:',
      'gás, líquido, sólido',
      'sólido, líquido, gás',
      'líquido, sólido, gás',
      'gás, sólido, líquido',
      'Mais energia térmica mais movimento: gás acima de líquido acima de sólido.'),
    trueFalse('qui-materia-estados-g10', 'hard', s,
      'A solidificação é a mudança do estado líquido para o sólido, com liberação de calor.', true,
      'Processo exotérmico: a substância cede energia ao ambiente ao congelar.')
  );
}

/* ---------- 2) qui-propriedades-materia ---------- */
{
  const s = 'qui-propriedades-materia';
  const dens = pick([[200, 50, 4], [150, 50, 3], [300, 100, 3], [240, 60, 4], [180, 90, 2], [400, 80, 5]]);
  gen.push(
    mc4('qui-propriedades-materia-g01', 'easy', s,
      'Propriedade extensiva é aquela que:',
      'depende da quantidade de matéria (ex.: massa)',
      'não depende da quantidade (ex.: densidade)',
      'envolve reação química',
      'é sempre intensiva',
      'Massa e volume dependem da amostra; densidade e ponto de fusão não.'),
    trueFalse('qui-propriedades-materia-g02', 'easy', s,
      'A densidade é uma propriedade intensiva.', true,
      'Densidade não varia com o tamanho da amostra: é característica da substância.'),
    numeric('qui-propriedades-materia-g03', 'easy', s,
      `Um corpo de massa ${dens[0]} g ocupa volume de ${dens[1]} cm³. Qual é a sua densidade, em g/cm³? (responda só o número)`,
      dens[2],
      `d = m ÷ V = ${dens[0]} ÷ ${dens[1]} = ${dens[2]} g/cm³.`),
    mc4('qui-propriedades-materia-g04', 'easy', s,
      'São propriedades físicas:',
      'cor, densidade e ponto de fusão',
      'combustibilidade e oxidação',
      'acidez e basicidade apenas',
      'toxicidade e reatividade',
      'Propriedades físicas podem ser medidas sem alterar a substância.'),
    trueFalse('qui-propriedades-materia-g05', 'easy', s,
      'Combustibilidade é uma propriedade química.', true,
      'Envolve transformação da substância (queima): só se observa durante reação.'),
    numeric('qui-propriedades-materia-g06', 'medium', s,
      `Um líquido de densidade ${dens[2]} g/cm³ ocupa ${dens[1]} cm³. Qual é a sua massa, em gramas? (responda só o número)`,
      dens[0],
      `m = d × V = ${dens[2]} × ${dens[1]} = ${dens[0]} g.`),
    mc4('qui-propriedades-materia-g07', 'medium', s,
      'O ponto de ebulição da água ao nível do mar (1 atm) é uma propriedade:',
      'intensiva e física',
      'extensiva e química',
      'intensiva e química',
      'extensiva e física',
      'Não depende da quantidade e pode ser medida sem alterar a identidade da água.'),
    trueFalse('qui-propriedades-materia-g08', 'medium', s,
      'Densidade é definida como massa dividida por volume.', true,
      'd = m/V: unidades comuns g/cm³ (sólidos/líquidos) e g/L (gases).'),
    mc4('qui-propriedades-materia-g09', 'medium', s,
      'A mudança de estado físico da água (gelo, líquido, vapor) é:',
      'mudança física: a substância continua sendo H₂O',
      'mudança química: formam-se novas substâncias',
      'uma reação de decomposição',
      'uma combustão',
      'Mesmas moléculas, arranjo diferente: mudança de estado é física.'),
    trueFalse('qui-propriedades-materia-g10', 'hard', s,
      'Propriedades intensivas permitem identificar substâncias.', true,
      'Densidade, ponto de fusão e ebulição são como impressões digitais de cada substância.')
  );
}

/* ---------- 3) qui-substancias-misturas ---------- */
{
  const s = 'qui-substancias-misturas';
  const dados = [
    ['mc4', 'g01', 'easy', 'Substância pura é aquela que:', 'tem composição química fixa', 'sempre é líquida', 'mistura vários componentes', 'nunca pode ser separada', 'Água destilada e cloreto de sódio são substâncias puras.'],
    ['tf', 'g02', 'easy', 'O ar atmosférico é uma mistura homogênea.', true, 'Os gases estão na mesma fase: aspecto uniforme.'],
    ['mc4', 'g03', 'easy', 'Substância simples e composta diferem porque:', 'a simples tem um só elemento; a composta, mais de um', 'a simples é sempre sólida', 'a composta é sempre líquida', 'a simples é sempre gasosa', 'O₂ é simples; H₂O e NaCl são compostos.'],
    ['tf', 'g04', 'easy', 'A água é um composto químico formado por hidrogênio e oxigênio.', true, 'H₂O: proporção fixa entre os átomos.'],
    ['mc4', 'g05', 'medium', 'São exemplos de mistura heterogênea:', 'água e óleo, e granito', 'água com sal e ar', 'aço e bronze', 'soro e água destilada', 'Nos heterogêneos é possível distinguir as fases.'],
    ['tf', 'g06', 'medium', 'Água com sal dissolvido é uma mistura homogênea (solução).', true, 'O sal se distribui uniformemente: uma só fase.'],
    ['mc4', 'g07', 'medium', 'Em um composto, os elementos estão combinados em:', 'proporções fixas (leis de Proust)', 'proporções variáveis', 'qualquer quantidade', 'apenas átomos iguais', 'Na água: 8 g de oxigênio para 1 g de hidrogênio.'],
    ['tf', 'g08', 'medium', 'O bronze (liga de cobre e estanho) é uma mistura homogênea no estado sólido.', true, 'Ligas metálicas são soluções sólidas.'],
    ['mc4', 'g09', 'medium', 'A água destilada é classificada como:', 'substância pura composta', 'mistura homogênea', 'mistura heterogênea', 'elemento', 'Um só tipo de molécula: H₂O.'],
    ['tf', 'g10', 'hard', 'Misturas podem ser separadas por métodos físicos, sem reação química.', true, 'Filtração, destilação e decantação não alteram as substâncias.']
  ];
  for (const q of dados) {
    const id = `qui-substancias-misturas-${q[1]}`;
    if (q[0] === 'tf') gen.push(trueFalse(id, q[2], s, q[3], q[4], q[5]));
    else gen.push(mc4(id, q[2], s, q[3], q[4], q[5], q[6], q[7], q[8]));
  }
}

/* ---------- 4) qui-separacao-misturas ---------- */
{
  const s = 'qui-separacao-misturas';
  const ms = 100 * randint(2, 8);
  const pc = pick([10, 20, 25, 40, 50]);
  const dados = [
    ['mc4', 'g01', 'easy', 'A filtração separa:', 'sólidos insolúveis de líquidos', 'sólidos dissolvidos em líquidos', 'líquidos imiscíveis', 'gases diferentes', 'O papel de filtro retém o sólido; o líquido passa.'],
    ['tf', 'g02', 'easy', 'A destilação separa componentes com pontos de ebulição diferentes.', true, 'O mais volátil evapora primeiro e é condensado à parte.'],
    ['mc4', 'g03', 'easy', 'A decantação separa:', 'sólidos que se depositam no fundo do líquido', 'gases misturados', 'solutos dissolvidos', 'solutos iônicos', 'Barro sedimenta e o líquido é transferido.'],
    ['tf', 'g04', 'medium', 'A cristalização recupera o sólido dissolvido em um solvente.', true, 'Evapora-se o solvente e o sólido cristaliza.'],
    ['num', 'g05', 'medium', `Uma mistura de ${ms} g contém ${pc}% de sal. Quantos gramas de sal ela contém? (responda só o número)`, (ms * pc) / 100, `massa de sal = ${ms} × ${pc}% = ${(ms * pc) / 100} g.`],
    ['mc4', 'g06', 'medium', 'O funil separatório é usado para:', 'líquidos imiscíveis, como água e óleo', 'sólidos e líquidos', 'gases', 'solutos', 'O líquido mais denso sai primeiro pela torneira.'],
    ['tf', 'g07', 'medium', 'A separação magnética serve para misturas como limalha de ferro e enxofre.', true, 'O ímã atrai o ferro e deixa o enxofre.'],
    ['mc4', 'g08', 'medium', 'A destilação fracionada separa:', 'os componentes do petróleo', 'o sal do mar', 'a areia da água', 'o ouro da areia', 'Cada faixa de temperatura reúne um produto diferente.'],
    ['tf', 'g09', 'hard', 'A cromatografia separa componentes pela diferença de afinidade com as fases.', true, 'Quanto mais o componente interage com a fase estacionária, menos ele avança.'],
    ['mc4', 'g10', 'hard', 'Para separar uma mistura de água e etanol (líquidos miscíveis), usa-se:', 'destilação simples', 'filtração', 'decantação simples', 'separação magnética', 'O etanol (78 °C) evapora antes da água (100 °C).']
  ];
  for (const q of dados) {
    const id = `qui-separacao-misturas-${q[1]}`;
    if (q[0] === 'tf') gen.push(trueFalse(id, q[2], s, q[3], q[4], q[5]));
    else if (q[0] === 'num') gen.push(numeric(id, q[2], s, q[3], q[4], q[5]));
    else gen.push(mc4(id, q[2], s, q[3], q[4], q[5], q[6], q[7], q[8]));
  }
}

/* ---------- 5) qui-modelos-atomicos ---------- */
{
  const s = 'qui-modelos-atomicos';
  const dados = [
    ['mc4', 'g01', 'easy', 'Para Dalton (1808), a matéria era formada por:', 'esferas sólidas e indivisíveis', 'átomos com núcleo', 'elétrons em órbitas', 'partículas subatômicas', 'Dalton propôs átomos indivisíveis como blocos construtores da matéria.'],
    ['tf', 'g02', 'easy', 'Thomson descobriu o elétron estudando raios catódicos.', true, 'O feixe se desviava em campos elétricos e magnéticos: carga negativa.'],
    ['mc4', 'g03', 'easy', 'Segundo Rutherford, o núcleo atômico é:', 'pequeno, denso e positivo', 'grande e difuso', 'neutro', 'sem carga', 'A maioria das partículas alfa atravessou a folha de ouro: o átomo é quase vazio.'],
    ['tf', 'g04', 'medium', 'No modelo de Bohr, os elétrons ocupam níveis de energia definidos.', true, 'Saltos entre níveis emitem ou absorvem luz.'],
    ['mc4', 'g05', 'medium', 'O modelo quântico moderno descreve o elétron como:', 'uma nuvem de probabilidade (orbitais)', 'uma partícula em órbita circular', 'uma esfera maciça', 'um pudim de passas', 'Orbital é a região de maior probabilidade de encontrar o elétron.'],
    ['tf', 'g06', 'medium', 'Democritus propôs filosoficamente que a matéria é formada por átomos indivisíveis.', true, 'Atomos significa "aqueles que não cortam" em grego.'],
    ['mc4', 'g07', 'medium', 'Chadwick completou a descrição do núcleo ao descobrir:', 'o nêutron', 'o próton', 'o elétron', 'o fóton', 'Em 1932, o nêutron completou a descrição do núcleo atômico.'],
    ['tf', 'g08', 'medium', 'O modelo de Rutherford é chamado de modelo planetar.', true, 'Elétrons girariam ao redor de um núcleo positivo carregado.'],
    ['mc4', 'g09', 'medium', 'O modelo do "pudim de passas" é de:', 'Thomson', 'Dalton', 'Rutherford', 'Bohr', 'Elétrons negativos mergulhados em uma massa positiva.'],
    ['tf', 'g10', 'hard', 'O número atômico (número de prótons) identifica o elemento químico.', true, 'Mudar o número de prótons muda o elemento.']
  ];
  for (const q of dados) {
    const id = `qui-modelos-atomicos-${q[1]}`;
    if (q[0] === 'tf') gen.push(trueFalse(id, q[2], s, q[3], q[4], q[5]));
    else gen.push(mc4(id, q[2], s, q[3], q[4], q[5], q[6], q[7], q[8]));
  }
}

/* ---------- 6) qui-estrutura-atomica ---------- */
{
  const s = 'qui-estrutura-atomica';
  const nucl = pick([[11, 23, 12], [26, 56, 30], [8, 16, 8], [79, 197, 118]]);
  const cat = pick([[11, 1, 10], [12, 2, 10], [26, 3, 23], [20, 2, 18]]);
  const dados = [
    ['num', 'g01', 'easy', `Um átomo tem ${nucl[0]} prótons e número de massa ${nucl[1]}. Quantos nêutrons ele possui? (responda só o número)`, nucl[2], `nêutrons = A − Z = ${nucl[1]} − ${nucl[0]} = ${nucl[2]}.`],
    ['tf', 'g02', 'easy', 'Isótopos são átomos com mesmo número de prótons e números de nêutrons diferentes.', true, 'Carbono-12, carbono-13 e carbono-14 são isótopos do carbono.'],
    ['mc4', 'g03', 'easy', 'São isótopos do carbono:', 'C-12, C-13 e C-14', 'CO2, CO e C', 'diamante, grafite e fuligem', 'gelo, água e vapor', 'Mesmo Z = 6 e massas diferentes: 12, 13 e 14.'],
    ['num', 'g04', 'medium', `Um cátion com carga ${cat[1]}+ tem ${cat[0]} prótons. Quantos elétrons ele possui? (responda só o número)`, cat[2], `Elétrons = prótons − carga = ${cat[0]} − ${cat[1]} = ${cat[2]}.`],
    ['mc4', 'g05', 'medium', 'O número atômico (Z) de um elemento é igual ao número de:', 'prótons', 'nêutrons', 'prótons mais nêutrons', 'nêutrons mais elétrons', 'Z define o elemento; A = Z + N.'],
    ['tf', 'g06', 'medium', 'O número de massa (A) é a soma de prótons e nêutrons.', true, 'Nêutrons e prótons são nucleons: A = Z + N.'],
    ['mc4', 'g07', 'medium', 'A partícula de massa desprezível no átomo é:', 'o elétron', 'o próton', 'o nêutron', 'a partícula alfa', 'A massa do elétron é cerca de 1/1836 da do próton.'],
    ['num', 'g08', 'medium', `Um átomo tem ${nucl[0]} prótons e ${nucl[2]} nêutrons. Qual é o seu número de massa? (responda só o número)`, nucl[1], `A = Z + N = ${nucl[0]} + ${nucl[2]} = ${nucl[1]}.`],
    ['tf', 'g09', 'medium', 'Quase toda a massa do átomo está concentrada no núcleo.', true, 'Núcleo minúsculo e denso: elétrons ocupam o espaço restante.'],
    ['mc4', 'g10', 'hard', 'A unidade de massa atômica (u) é definida como 1/12 da massa de:', 'um átomo de carbono-12', 'um átomo de hidrogênio', 'um próton', 'um nêutron', 'O carbono-12 é o padrão de massas atômicas.']
  ];
  for (const q of dados) {
    const id = `qui-estrutura-atomica-${q[1]}`;
    if (q[0] === 'tf') gen.push(trueFalse(id, q[2], s, q[3], q[4], q[5]));
    else if (q[0] === 'num') gen.push(numeric(id, q[2], s, q[3], q[4], q[5]));
    else gen.push(mc4(id, q[2], s, q[3], q[4], q[5], q[6], q[7], q[8]));
  }
}

/* ---------- 7) qui-distribuicao-eletronica ---------- */
{
  const s = 'qui-distribuicao-eletronica';
  const zd = pick([11, 12, 13, 14, 15, 16, 17]);
  const dados = [
    ['num', 'g01', 'easy', `Um elemento tem número atômico ${zd}. Quantos elétrons há em seu nível mais externo (regra simplificada)? (responda só o número)`, zd - 10, `Camadas: 2, 8 e o restante: ${zd} − 10 = ${zd - 10} elétrons no nível externo.`],
    ['mc4', 'g02', 'easy', 'Na regra simplificada, o nível K acomoda no máximo:', '2 elétrons', '8 elétrons', '18 elétrons', '32 elétrons', 'K, L, M e N: 2, 8, 18 e 32 no modelo completo.'],
    ['tf', 'g03', 'easy', 'Na regra simplificada (2-8-8), o nível L acomoda até 8 elétrons.', true, 'Para os primeiros 20 elementos, usa-se 2-8-8.'],
    ['num', 'g04', 'medium', 'Um átomo neutro tem configuração eletrônica 2-8-5. Qual é o seu número atômico? (responda só o número)', 15, 'Z = 2 + 8 + 5 = 15 (fósforo).'],
    ['mc4', 'g05', 'medium', 'Elétrons de valência são os que estão:', 'no nível mais externo', 'no núcleo', 'no nível K', 'em qualquer nível', 'Eles determinam a química do elemento.'],
    ['tf', 'g06', 'medium', 'Os halogênios (grupo 17) têm 7 elétrons de valência.', true, 'F, Cl, Br, I e At: 7 elétrons externos, tendem a ganhar 1.'],
    ['num', 'g07', 'medium', 'Um átomo tem configuração 2-8-1. Quantos elétrons ele possui no total? (responda só o número)', 11, '2 + 8 + 1 = 11 (sódio).'],
    ['mc4', 'g08', 'medium', 'Os gases nobres são pouco reativos porque:', 'têm o nível externo completo', 'não têm elétrons', 'são metais', 'são radioativos', 'Camada externa estável: tendência quase nula de reagir.'],
    ['num', 'g09', 'medium', `Um elemento tem configuração 2-8-7. Quantos elétrons há no nível M? (responda só o número)`, 7, 'O terceiro nível (M) tem 7 elétrons (configuração 2-8-7).'],
    ['tf', 'g10', 'hard', 'O potássio (Z = 19) tem configuração 2-8-8-1 na regra simplificada.', true, 'O 19º elétron entra no nível N antes de preencher M com 18.']
  ];
  for (const q of dados) {
    const id = `qui-distribuicao-eletronica-${q[1]}`;
    if (q[0] === 'tf') gen.push(trueFalse(id, q[2], s, q[3], q[4], q[5]));
    else if (q[0] === 'num') gen.push(numeric(id, q[2], s, q[3], q[4], q[5]));
    else gen.push(mc4(id, q[2], s, q[3], q[4], q[5], q[6], q[7], q[8]));
  }
}

/* ---------- 8) qui-tabela-periodica ---------- */
{
  const s = 'qui-tabela-periodica';
  const dados = [
    ['mc4', 'g01', 'easy', 'A tabela periódica moderna é organizada em ordem crescente de:', 'número atômico', 'massa atômica', 'densidade', 'raio atômico', 'Moseley (1913) reorganizou a tabela pelo número atômico.'],
    ['tf', 'g02', 'easy', 'A tabela de Mendeleev (1869) foi organizada pela massa atômica crescente.', true, 'Mendeleev deixou lacunas para elementos ainda desconhecidos.'],
    ['num', 'g03', 'easy', 'Um elemento do 3º período tem quantos níveis eletrônicos ocupados? (responda só o número)', 3, 'Período = número de camadas ocupadas.'],
    ['mc4', 'g04', 'easy', 'Os metais alcalinos estão no grupo:', '1', '2', '17', '18', 'Li, Na, K: 1 elétron de valência.'],
    ['tf', 'g05', 'easy', 'Os halogênios estão no grupo 17.', true, 'F, Cl, Br, I e At fecham o grupo com 7 elétrons externos.'],
    ['mc4', 'g06', 'medium', 'Os gases nobres estão no grupo:', '18', '1', '16', '2', 'Camada completa: He, Ne, Ar, Kr, Xe e Rn.'],
    ['num', 'g07', 'medium', 'Um elemento do grupo 14 tem quantos elétrons de valência? (responda só o número)', 4, 'Grupos principais: elétrons de valência = unidade do grupo (14 → 4).'],
    ['tf', 'g08', 'medium', 'Metais ocupam a esquerda e o centro; não metais, a direita da tabela.', true, 'A escada de B e Al separa metais de não metais.'],
    ['mc4', 'g09', 'medium', 'Os elementos de transição estão nos grupos:', '3 a 12', '1 e 2', '17 e 18', '13 a 16', 'Metais de transição com propriedades intermediárias.'],
    ['num', 'g10', 'hard', 'Um elemento com configuração 2-8-7 está em qual período? (responda só o número)', 3, 'Três camadas ocupadas (2, 8 e 7): 3º período (cloro).']
  ];
  for (const q of dados) {
    const id = `qui-tabela-periodica-${q[1]}`;
    if (q[0] === 'tf') gen.push(trueFalse(id, q[2], s, q[3], q[4], q[5]));
    else if (q[0] === 'num') gen.push(numeric(id, q[2], s, q[3], q[4], q[5]));
    else gen.push(mc4(id, q[2], s, q[3], q[4], q[5], q[6], q[7], q[8]));
  }
}

/* ---------- 9) qui-ligacoes-quimicas ---------- */
{
  const s = 'qui-ligacoes-quimicas';
  const dados = [
    ['mc4', 'g01', 'easy', 'A ligação iônica ocorre tipicamente entre:', 'um metal e um não metal, com transferência de elétrons', 'dois não metais, com compartilhamento', 'dois metais, com elétrons livres', 'átomos nobres'],
    ['tf', 'g02', 'easy', 'Na ligação covalente, os átomos compartilham pares de elétrons.', true, 'Típica entre não metais: H₂O, CO₂ e CH₄.'],
    ['mc4', 'g03', 'easy', 'Na ligação metálica, os elétrons de valência:', 'formam um "mar de elétrons" entre cátions fixos', 'são transferidos para átomos vizinhos', 'permanecem presos a cada átomo', 'são ejetados do metal'],
    ['num', 'g04', 'medium', 'Sódio (1 elétron externo) reage com cloro (7 elétrons externos) formando NaCl. Quantos elétrons são transferidos por átomo? (responda só o número)', 1, 'O sódio doa 1 elétron; o cloro recebe 1: Na⁺ e Cl⁻.'],
    ['mc4', 'g05', 'medium', 'A ligação no cloreto de sódio (NaCl) é:', 'iônica', 'covalente', 'metálica', 'de hidrogênio', 'O metal doa um elétron ao não metal: Na⁺ e Cl⁻.'],
    ['tf', 'g06', 'medium', 'Uma ligação dupla compartilha dois pares de elétrons.', true, 'No O₂, os dois átomos compartilham dois pares de elétrons.'],
    ['mc4', 'g07', 'medium', 'A ligação nas moléculas de água (H₂O) é:', 'covalente polar', 'iônica', 'metálica', 'de coordenação', 'Oxigênio e hidrogênio compartilham pares: ligação covalente polar.'],
    ['num', 'g08', 'medium', 'A molécula de CO₂ tem duas ligações duplas (O=C=O). Quantos pares de elétrons são compartilhados no total? (responda só o número)', 4, 'Duas duplas: 2 × 2 = 4 pares compartilhados.'],
    ['tf', 'g09', 'medium', 'Compostos iônicos formam cristais com pontos de fusão altos.', true, 'Fortes atrações eletrostáticas no retículo cristalino.'],
    ['mc4', 'g10', 'hard', 'A ligação no amoníaco (NH₃) é:', 'covalente (N com H)', 'iônica', 'metálica', 'ponte de hidrogênio', 'Nitrogênio e hidrogênio são não metais: ligação covalente.'],
  ];
  for (const q of dados) {
    const id = `qui-ligacoes-quimicas-${q[1]}`;
    if (q[0] === 'tf') gen.push(trueFalse(id, q[2], s, q[3], q[4], q[5]));
    else if (q[0] === 'num') gen.push(numeric(id, q[2], s, q[3], q[4], q[5]));
    else gen.push(mc4(id, q[2], s, q[3], q[4], q[5], q[6], q[7], q[8]));
  }
}

/* ---------- 10) qui-propriedades-periodicas ---------- */
{
  const s = 'qui-propriedades-periodicas';
  const dados = [
    ['mc4', 'g01', 'easy', 'Ao longo de um período, o raio atômico:', 'diminui', 'aumenta', 'não varia', 'dobra'],
    ['tf', 'g02', 'easy', 'Em um grupo, o raio atômico aumenta de cima para baixo.', true, 'Mais camadas ocupadas: átomos maiores.'],
    ['mc4', 'g03', 'easy', 'O elemento mais eletronegativo é:', 'o flúor', 'o oxigênio', 'o sódio', 'o carbono'],
    ['tf', 'g04', 'medium', 'A primeira energia de ionização tende a aumentar ao longo de um período.', true, 'Núcleo mais carregado segura melhor os elétrons.'],
    ['num', 'g05', 'medium', 'Um elemento com número atômico 17 (configuração 2-8-7) está em qual período? (responda só o número)', 3, 'Três camadas ocupadas: 3º período.'],
    ['tf', 'g06', 'medium', 'O caráter metálico diminui ao longo de um período.', true, 'À esquerda predominam metais; à direita, não metais.'],
    ['mc4', 'g07', 'medium', 'Um cátion é menor que o átomo neutro correspondente porque:', 'perdeu elétrons da camada externa', 'ganhou prótons', 'aumentou a massa', 'esquentou', 'Sem a repulsão extra, os elétrons restantes se aproximam mais do núcleo.'],
    ['tf', 'g08', 'medium', 'Um ânion é maior que o átomo neutro correspondente.', true, 'Elétrons extras aumentam a repulsão entre elétrons.'],
    ['num', 'g09', 'medium', 'Um elemento com configuração 2-8-7 tem quantos elétrons de valência? (responda só o número)', 7, 'Sete elétrons na última camada (grupo 17).'],
    ['mc4', 'g10', 'hard', 'A eletronegatividade aumenta na direção:', 'do canto superior direito (até o flúor)', 'do canto inferior esquerdo', 'dos grupos para os períodos', 'do centro para as bordas'],
  ];
  for (const q of dados) {
    const id = `qui-propriedades-periodicas-${q[1]}`;
    if (q[0] === 'tf') gen.push(trueFalse(id, q[2], s, q[3], q[4], q[5]));
    else if (q[0] === 'num') gen.push(numeric(id, q[2], s, q[3], q[4], q[5]));
    else gen.push(mc4(id, q[2], s, q[3], q[4], q[5], q[6], q[7], q[8]));
  }
}

/* ---------- 11) qui-nomenclatura-inorganica ---------- */
{
  const s = 'qui-nomenclatura-inorganica';
  const ox = pick([['enxofre', 'H₂SO₄', 6], ['nitrogênio', 'HNO₃', 5], ['fósforo', 'H₃PO₄', 5], ['manganês', 'KMnO₄', 7], ['cromo', 'K₂Cr₂O₇', 6], ['carbono', 'CaCO₃', 4], ['enxofre', 'SO₂', 4], ['carbono', 'CO₂', 4]]);
  const ox2 = pick([['nitrogênio', 'NO₂', 4], ['enxofre', 'H₂SO₃', 4], ['cromo', 'CrO₃', 6], ['manganês', 'MnO₂', 4], ['fósforo', 'P₂O₅', 5], ['cobre', 'CuO', 2]]);
  const dados = [
    ['mc4', 'g01', 'easy', 'O NaCl é chamado de:', 'cloreto de sódio', 'cloreto de potássio', 'sulfato de sódio', 'hidróxido de sódio', 'carbonato de sódio', 'Sódio é o metal (Na) e cloreto, o não metal (Cl).'],
    ['num', 'g02', 'medium', `Qual é o número de oxidação do ${ox[0]} no composto ${ox[1]}? (responda só o número)`, ox[2], `Somando os números de oxidação (H = +1, O = −2) chega-se a ${ox[2]} para o ${ox[0]}.`],
    ['mc4', 'g03', 'medium', 'O FeCl₂ é nomeado pelo sistema Stock como:', 'cloreto de ferro(II)', 'cloreto de ferro(III)', 'carboneto de ferro', 'cloreto de ferro', 'O ferro(+2) leva o numeral II; o ferro(+3), numeral III.'],
    ['tf', 'g04', 'medium', 'O oxigênio tem normalmente número de oxidação −2 nos compostos.', true, 'Exceções: peróxidos (−1) e compostos com flúor.'],
    ['tf', 'g05', 'medium', 'O hidrogênio tem normalmente número de oxidação +1.', true, 'Exceção: hidretos metálicos, como NaH (−1).'],
    ['mc4', 'g06', 'medium', 'No sistema de nomenclatura Stock, o número de oxidação do metal é indicado por:', 'um numeral romano entre parênteses', 'um sinal de mais', 'um subscrito', 'uma seta'],
    ['num', 'g07', 'medium', `Qual é o número de oxidação do ${ox2[0]} no ${ox2[1]}? (responda só o número)`, ox2[2], `A soma das oxidações é zero no composto neutro: use H = +1, O = −2 e resolva para o elemento pedido.`],
    ['mc4', 'g08', 'medium', 'O NaOH é chamado de:', 'hidróxido de sódio', 'cloreto de sódio', 'sulfato de sódio', 'carbonato de sódio'],
    ['tf', 'g09', 'hard', 'A soma dos números de oxidação de todos os átomos de um composto neutro é zero.', true, 'Base para calcular números de oxidação desconhecidos.'],
    ['mc4', 'g10', 'hard', 'O CuSO₄ é nomeado pelo sistema Stock como:', 'sulfato de cobre(II)', 'sulfato de cobre(I)', 'carbonato de cobre', 'sulfeto de cobre', 'O cobre(+2) leva o numeral II no sistema Stock.'],
  ];
  for (const q of dados) {
    const id = `qui-nomenclatura-inorganica-${q[1]}`;
    if (q[0] === 'tf') gen.push(trueFalse(id, q[2], s, q[3], q[4], q[5]));
    else if (q[0] === 'num') gen.push(numeric(id, q[2], s, q[3], q[4], q[5]));
    else gen.push(mc4(id, q[2], s, q[3], q[4], q[5], q[6], q[7], q[8]));
  }
}

/* ---------- 12) qui-reacoes-quimicas ---------- */
{
  const s = 'qui-reacoes-quimicas';
  const comb = pick([['CH₄', 2, 1, 2], ['C₃H₈', 5, 3, 4], ['C₂H₄', 3, 2, 2]]);
  const dados = [
    ['num', 'g01', 'medium', `Na combustão completa de 1 molécula de ${comb[0]}, quantas moléculas de O₂ são consumidas? (responda só o número)`, comb[1], `Balanceamento: 1 ${comb[0]} + ${comb[1]} O₂ → ${comb[2]} CO₂ + ${comb[3]} H₂O.`],
    ['tf', 'g02', 'easy', 'Pela lei de Lavoisier, a massa total dos reagentes é igual à massa total dos produtos.', true, 'Átomos são conservados: nenhuma massa se perde.'],
    ['tf', 'g03', 'easy', 'Equação química balanceada tem o mesmo número de átomos de cada elemento nos dois lados.', true, 'Coeficientes ajustam as moléculas sem alterar as fórmulas.'],
    ['mc4', 'g04', 'easy', 'São tipos de reação química:', 'síntese, decomposição, simples troca e dupla troca', 'apenas combustão', 'apenas neutralização', 'fusão e ebulição'],
    ['num', 'g05', 'medium', `Na combustão completa de 1 molécula de ${comb[0]}, quantas moléculas de CO₂ são produzidas? (responda só o número)`, comb[2], `Balanceamento: 1 ${comb[0]} + ${comb[1]} O₂ → ${comb[2]} CO₂ + ${comb[3]} H₂O.`],
    ['tf', 'g06', 'medium', 'A combustão completa de um hidrocarboneto produz CO₂ e H₂O.', true, 'O carbono vira CO₂; o hidrogênio vira H₂O.'],
    ['mc4', 'g07', 'medium', 'A reação Zn + CuSO₄ → ZnSO₄ + Cu é classificada como:', 'simples troca (deslocamento)', 'síntese', 'decomposição', 'dupla troca'],
    ['num', 'g08', 'medium', `Na combustão completa de 2 moléculas de ${comb[0]}, quantas moléculas de O₂ são consumidas? (responda só o número)`, 2 * comb[1], `Escala 2×: 2 × ${comb[1]} = ${2 * comb[1]} moléculas de O₂.`],
    ['tf', 'g09', 'medium', 'Uma reação de dupla troca pode formar precipitado, como AgCl.', true, 'Íons se recombinam; o cloreto de prata é insolúvel e precipita.'],
    ['mc4', 'g10', 'hard', 'A reação entre ácido e base produz:', 'sal e água (neutralização)', 'óxido e água', 'sal e gás', 'metal e hidrogênio'],
  ];
  for (const q of dados) {
    const id = `qui-reacoes-quimicas-${q[1]}`;
    if (q[0] === 'tf') gen.push(trueFalse(id, q[2], s, q[3], q[4], q[5]));
    else if (q[0] === 'num') gen.push(numeric(id, q[2], s, q[3], q[4], q[5]));
    else gen.push(mc4(id, q[2], s, q[3], q[4], q[5], q[6], q[7], q[8]));
  }
}

export default gen;
