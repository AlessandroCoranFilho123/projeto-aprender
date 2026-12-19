// Gerador de questões do tema Estática (10 skills, 100 questões).
// Todo gabarito numérico é calculado aqui. Uso:
//   node tools/content-generator/run.mjs tools/content-generator/fis-estatica.mjs content/physics/estatica/questions/questoes.yml --write
import {
  randint,
  pick,
  numeric,
  trueFalse,
  mc4,
} from './lib.mjs';

const gen = [];
const G = 10; // gravidade adotada nas questões (m/s²)

/* ---------- 1) fis-conceito-estatica ---------- */
{
  const s = 'fis-conceito-estatica';
  const f1 = randint(20, 60);
  const f2 = randint(5, f1 - 1);
  const W = 20 * randint(10, 20);
  const p1 = 20 * randint(2, W / 20 - 2);
  const m = randint(20, 90);
  const u1 = 10 * randint(2, 6);
  const u2 = 10 * randint(2, 6);
  gen.push(
    mc4('fis-conceito-estatica-g01', 'easy', s,
      'Para um corpo rígido estar em equilíbrio, é necessário que:',
      'a força resultante e o momento resultante sejam nulos',
      'apenas a força resultante seja nula',
      'apenas o momento resultante seja nulo',
      'o corpo esteja em repouso absoluto',
      'Equilíbrio completo exige as duas condições: translação (soma das forças = 0) e rotação (soma dos momentos = 0).'),
    trueFalse('fis-conceito-estatica-g02', 'easy', s,
      'Um corpo em equilíbrio translacionário pode ainda estar girando com velocidade angular constante.', true,
      'Sem momento resultante, o giro com velocidade constante não muda; o equilíbrio de rotação exige soma dos momentos nula, não corpo parado.'),
    numeric('fis-conceito-estatica-g03', 'easy', s,
      `Duas forças de ${f1} N e ${f2} N, de sentidos opostos, atuam sobre um corpo. Que módulo deve ter uma terceira força, em newtons, para o corpo ficar em equilíbrio? (responda só o número)`,
      f1 - f2,
      `Para soma nula: F3 = ${f1} − ${f2} = ${f1 - f2} N, no sentido da menor.`),
    mc4('fis-conceito-estatica-g04', 'easy', s,
      'Um livro parado sobre uma mesa está em equilíbrio porque:',
      'a força normal da mesa equilibra seu peso',
      'não sofre nenhuma força',
      'a gravidade deixa de agir sobre ele',
      'ele não tem massa',
      'Normal para cima e peso para baixo têm o mesmo módulo: força resultante nula.'),
    numeric('fis-conceito-estatica-g05', 'medium', s,
      `Um corpo de peso ${W} N está suspenso em equilíbrio por dois cabos verticais. Um deles suporta ${p1} N. Que força, em newtons, suporta o outro? (responda só o número)`,
      W - p1,
      `Soma das tensões = peso: ${W} − ${p1} = ${W - p1} N.`),
    trueFalse('fis-conceito-estatica-g06', 'medium', s,
      'A estática é o ramo da física que estuda corpos em equilíbrio.', true,
      'Estática analisa corpos com força e momento resultantes nulos (repouso ou MRU).'),
    mc4('fis-conceito-estatica-g07', 'medium', s,
      'A condição de equilíbrio de rotação afirma que a soma dos momentos de força:',
      'deve ser nula',
      'deve ser máxima',
      'deve ser igual ao peso',
      'deve ser positiva',
      'Momentos no mesmo sentido somam, em sentido oposto subtraem; equilíbrio exige soma nula.'),
    numeric('fis-conceito-estatica-g08', 'medium', s,
      `Qual é o peso, em newtons, de um corpo de ${m} kg parado sobre uma mesa? Adote g = 10 m/s². (responda só o número)`,
      m * G,
      `P = m × g = ${m} × ${G} = ${m * G} N.`),
    mc4('fis-conceito-estatica-g09', 'medium', s,
      'Um corpo que se move em linha reta com velocidade constante está em equilíbrio porque:',
      'a força resultante sobre ele é nula',
      'ele não sofre gravidade',
      'sua aceleração é máxima',
      'ele está no vácuo',
      'Velocidade constante (MRU) implica aceleração nula e, pela 2ª lei, força resultante nula.'),
    numeric('fis-conceito-estatica-g10', 'hard', s,
      `Duas forças verticais para cima, de ${u1} N e ${u2} N, sustentam um corpo em equilíbrio. Que módulo deve ter uma terceira força, em newtons, para o equilíbrio? (responda só o número)`,
      u1 + u2,
      `A terceira força equilibra as duas: ${u1} + ${u2} = ${u1 + u2} N, para baixo.`)
  );
}

/* ---------- 2) fis-momento-de-forca ---------- */
{
  const s = 'fis-momento-de-forca';
  const F = randint(5, 40);
  const d = randint(2, 10);
  const lev = pick([[10, 6, 20, 3], [15, 4, 10, 6], [8, 9, 12, 6], [25, 4, 20, 5]]);
  const tau = pick([[60, 20, 3], [100, 25, 4], [72, 8, 9]]);
  const t1 = 10 * randint(4, 10);
  const t2 = 10 * randint(1, 3);
  const bal = pick([[600, 2, 400, 3], [500, 3, 300, 5], [800, 3, 600, 4], [300, 4, 200, 6]]);
  gen.push(
    numeric('fis-momento-de-forca-g01', 'easy', s,
      `Uma força de ${F} N é aplicada perpendicularmente a ${d} m de um eixo. Qual é o momento dessa força, em N·m? (responda só o número)`,
      F * d,
      `M = F × d = ${F} × ${d} = ${F * d} N·m.`),
    trueFalse('fis-momento-de-forca-g02', 'easy', s,
      'No SI, o momento de uma força é medido em newton·metro (N·m).', true,
      'Momento = força × braço; a unidade é N·m.'),
    mc4('fis-momento-de-forca-g03', 'easy', s,
      'O momento de uma força em relação a um ponto é máximo quando:',
      'a força é perpendicular ao braço de alavanca',
      'a força é paralela ao braço de alavanca',
      'a força é nula',
      'o braço de alavanca é nulo',
      'M = F·d·sen θ: com θ = 90°, sen 90° = 1 e o momento atinge o máximo F·d.'),
    numeric('fis-momento-de-forca-g04', 'medium', s,
      `Numa alavanca, aplica-se uma força de ${lev[0]} N a ${lev[1]} m do fulcro. A que distância do fulcro deve agir uma força de ${lev[2]} N para o equilíbrio? (responda só o número, em metros)`,
      lev[3],
      `F1·d1 = F2·d2: ${lev[0]} × ${lev[1]} = ${lev[2]} × d2; d2 = ${lev[3]} m.`),
    mc4('fis-momento-de-forca-g05', 'medium', s,
      'O momento de força depende:',
      'da intensidade da força e da distância ao eixo',
      'apenas da força',
      'apenas da distância',
      'da velocidade do corpo',
      'M = F·d: tanto a força quanto a distância ao eixo de rotação importam.'),
    numeric('fis-momento-de-forca-g06', 'medium', s,
      `Uma força de ${tau[1]} N, perpendicular à alavanca, produz um momento de ${tau[0]} N·m. Qual é o braço de alavanca, em metros? (responda só o número)`,
      tau[2],
      `d = M ÷ F = ${tau[0]} ÷ ${tau[1]} = ${tau[2]} m.`),
    trueFalse('fis-momento-de-forca-g07', 'medium', s,
      ' Dobrar o braço de alavanca, mantendo a força, dobra o momento.', true,
      'M = F·d é proporcional a d: dobro do braço, dobro do momento.'),
    numeric('fis-momento-de-forca-g08', 'medium', s,
      `Dois momentos de forças opostos, de ${t1} N·m e ${t2} N·m, atuam no mesmo corpo. Qual é o módulo do momento resultante, em N·m? (responda só o número)`,
      t1 - t2,
      `Sentidos opostos subtraem: ${t1} − ${t2} = ${t1 - t2} N·m.`),
    mc4('fis-momento-de-forca-g09', 'medium', s,
      'Uma gangorra está em equilíbrio quando:',
      'os momentos das pesas em relação ao apoio são iguais e de sentidos opostos',
      'as pesas têm a mesma massa',
      'as distâncias ao apoio são iguais',
      'o apoio está no centro geométrico',
      'Equilíbrio de rotação: F1·d1 = F2·d2 (momentos iguais e opostos).'),
    numeric('fis-momento-de-forca-g10', 'hard', s,
      `Numa gangorra, uma criança de ${bal[0]} N senta-se a ${bal[1]} m do apoio. A que distância do apoio deve sentar-se uma criança de ${bal[2]} N para o equilíbrio? (responda só o número, em metros)`,
      bal[3],
      `${bal[0]} × ${bal[1]} = ${bal[2]} × d: d = ${bal[0] * bal[1]} ÷ ${bal[2]} = ${bal[3]} m.`)
  );
}

/* ---------- 3) fis-alavancas ---------- */
{
  const s = 'fis-alavancas';
  const lav = pick([[20, 3, 60, 1], [30, 2, 10, 6], [15, 4, 10, 6], [40, 5, 100, 2]]);
  const bra = pick([[60, 10, 6], [80, 20, 4], [100, 25, 4]]);
  const lav2 = pick([[10, 6, 20, 3], [60, 1, 10, 6], [25, 4, 20, 5]]);
  gen.push(
    mc4('fis-alavancas-g01', 'easy', s,
      'A lei das alavancas afirma que, em equilíbrio:',
      'a força multiplicada pelo braço da força é igual à resistência multiplicada pelo braço da resistência',
      'as duas forças são sempre iguais',
      'os dois braços são sempre iguais',
      'a soma das forças é nula',
      'F·dF = R·dR: momentos iguais em torno do fulcro.'),
    trueFalse('fis-alavancas-g02', 'easy', s,
      'Na alavanca de 1ª classe, o fulcro está entre a força e a resistência.', true,
      'Exemplo: gangorra e tesoura; na 2ª classe a resistência fica entre fulcro e força (carretela); na 3ª, a força entre fulcro e resistência (pinça).'),
    numeric('fis-alavancas-g03', 'easy', s,
      `Numa alavanca, uma força de ${lav[0]} N é aplicada a ${lav[1]} m do fulcro. Que resistência, em newtons, fica equilibrada a ${lav[3]} m do fulcro? (responda só o número)`,
      lav[2],
      `F·dF = R·dR: ${lav[0]} × ${lav[1]} = R × ${lav[3]}; R = ${lav[2]} N.`),
    mc4('fis-alavancas-g04', 'easy', s,
      'São, respectivamente, exemplos de alavanca de 2ª e de 3ª classe:',
      'carretela e pinça',
      'gangorra e alicate de corte',
      'gangorra e carretela',
      'martelo e tesoura',
      'Carretela: resistência no meio (2ª classe). Pinça: força aplicada no meio (3ª classe). Gangorra e tesoura são de 1ª classe.'),
    numeric('fis-alavancas-g05', 'medium', s,
      `Uma alavanca tem braço da força de ${bra[0]} cm e braço da resistência de ${bra[1]} cm. Qual é a vantagem mecânica? (responda só o número)`,
      bra[2],
      `VM = braço da força ÷ braço da resistência = ${bra[0]} ÷ ${bra[1]} = ${bra[2]}.`),
    trueFalse('fis-alavancas-g06', 'medium', s,
      'Quanto maior o braço da força em relação ao braço da resistência, menor a força necessária.', true,
      'F = R·dR/dF: aumentar dF reduz F proporcionalmente.'),
    mc4('fis-alavancas-g07', 'medium', s,
      'Alavancas de 3ª classe (como a pinça e o antebraço):',
      'têm vantagem de velocidade e amplitude, não de força',
      'multiplicam sempre a força',
      'têm o fulcro entre força e resistência',
      'não obedece à lei das alavancas',
      'Na 3ª classe a força aplica-se entre fulcro e resistência: F > R, mas o movimento na resistência é maior e mais rápido.'),
    numeric('fis-alavancas-g08', 'medium', s,
      `Numa alavanca, uma força de ${lav2[0]} N é aplicada a ${lav2[1]} m do fulcro. Que resistência, em newtons, ela equilibra a ${lav2[3]} m do fulcro? (responda só o número)`,
      lav2[2],
      `F·dF = R·dR: R = ${lav2[0]} × ${lav2[1]} ÷ ${lav2[3]} = ${lav2[2]} N.`),
    trueFalse('fis-alavancas-g09', 'medium', s,
      'Numa alavanca ideal (sem peso e atrito), o trabalho é conservado.', true,
      'Ganho de força é compensado por perda de distância: F·dF = R·dR.'),
    mc4('fis-alavancas-g10', 'hard', s,
      'Um pé de cabra é usado para arrancar pregos. Ele multiplica a força porque:',
      'o braço da força é muito maior que o braço da resistência',
      'o fulcro está na ponta',
      'a resistência é nula',
      'ele não tem braço de alavanca',
      'F·dF = R·dR com dF >> dR implica F << R: força pequena no cabo gera força grande na ponta.')
  );
}

/* ---------- 4) fis-centro-de-gravidade ---------- */
{
  const s = 'fis-centro-de-gravidade';
  const L = 2 * randint(3, 9);
  const cg = randint(20, 80);
  gen.push(
    mc4('fis-centro-de-gravidade-g01', 'easy', s,
      'Em um corpo homogêneo e de forma regular (como uma esfera), o centro de gravidade está:',
      'no centro geométrico',
      'sempre na base',
      'na superfície',
      'fora do corpo',
      'Homogêneo + simétrico => centro de gravidade coincide com o centro geométrico.'),
    trueFalse('fis-centro-de-gravidade-g02', 'easy', s,
      'O centro de gravidade de um corpo pode estar fora da matéria dele (ex.: argola).', true,
      'Num argola ou biscoito, todo o material está na borda, mas o centro de gravidade fica no vazio central.'),
    mc4('fis-centro-de-gravidade-g03', 'easy', s,
      'O método do fio de prumo para localizar o centro de gravidade de uma chapa consiste em:',
      'suspender a chapa por dois pontos diferentes e traçar as verticais; a interseção marca o centro',
      'pesar a chapa em uma balança',
      'medir a espessura da chapa',
      'aquecer a chapa até deformar',
      'Em suspensão, o centro de gravidade fica sempre na vertical da suspensão; duas verticais bastam para achar o ponto.'),
    numeric('fis-centro-de-gravidade-g04', 'medium', s,
      `Uma barra homogênea de ${L} m de comprimento está apoiada por suas extremidades. A que distância de uma extremidade está o centro de gravidade? (responda só o número, em metros)`,
      L / 2,
      `Corpo homogêneo: centro de gravidade no ponto médio: ${L} ÷ 2 = ${L / 2} m.`),
    trueFalse('fis-centro-de-gravidade-g05', 'medium', s,
      'Num corpo rígido, o centro de gravidade tem posição fixa em relação ao corpo.', true,
      'Rígido = não deforma; a posição relativa do centro de gravidade não muda com orientação ou transporte.'),
    mc4('fis-centro-de-gravidade-g06', 'medium', s,
      'Numa barra não homogênea (mais densa de um lado), o centro de gravidade:',
      'desloca-se para o lado mais pesado',
      'fica sempre no meio geométrico',
      'desaparece',
      'vai para a extremidade leve',
      'O centro de gravidade é a média ponderada das posições: o lado mais pesado puxa o ponto de equilíbrio para perto dele.'),
    numeric('fis-centro-de-gravidade-g07', 'medium', s,
      `Uma barra NÃO homogênea de 1 m (100 cm) de comprimento fica em equilíbrio horizontal apoiada a ${cg} cm de uma das extremidades. A que distância dessa extremidade está o centro de gravidade? (responda só o número, em cm)`,
      cg,
      'Em equilíbrio, o apoio está exatamente sob o centro de gravidade: a distância é a do ponto de apoio.'),
    trueFalse('fis-centro-de-gravidade-g08', 'medium', s,
      'A linha de ação do peso de um corpo sempre passa pelo centro de gravidade.', true,
      'Em diagramas, o peso do corpo pode ser representado como aplicado no centro de gravidade.'),
    mc4('fis-centro-de-gravidade-g09', 'medium', s,
      'Carros esportivos são baixos para:',
      'baixar o centro de gravidade e aumentar a estabilidade',
      'reduzir a massa',
      'aumentar o centro de gravidade',
      'Centro de gravidade baixo + base larga = maior estabilidade em curvas.'),
    mc4('fis-centro-de-gravidade-g10', 'hard', s,
      'Um corpo suspenso por um fio, em equilíbrio, tem o ponto de suspensão:',
      'na vertical acima do centro de gravidade',
      'abaixo do centro de gravidade',
      'na horizontal com o centro de gravidade',
      'a qualquer posição',
      'Na suspensão, o momento do peso em relação ao ponto de suspensão é nulo só quando este está na mesma vertical do centro de gravidade.')
  );
}

/* ---------- 5) fis-estabilidade ---------- */
{
  const s = 'fis-estabilidade';
  gen.push(
    mc4('fis-estabilidade-g01', 'easy', s,
      'A estabilidade de um corpo aumenta quando:',
      'a base de apoio é maior e o centro de gravidade é mais baixo',
      'a base é menor e o centro de gravidade é mais alto',
      'o corpo é mais alto',
      'o corpo é mais leve',
      'Base larga + centro de gravidade baixo = corpo mais difícil de tombar.'),
    trueFalse('fis-estabilidade-g02', 'easy', s,
      'Um corpo tomba quando a vertical pelo centro de gravidade sai da base de apoio.', true,
      'Com a linha do peso fora da base, o momento da gravidade gira o corpo contra o solo.'),
    mc4('fis-estabilidade-g03', 'easy', s,
      'Carros de corrida são projetados muito baixos para:',
      'reduzir o centro de gravidade e evitar capotagens',
      'ficar mais leves',
      'aumentar a altura',
      'Centro de gravidade baixo aumenta a estabilidade em curvas e frenagens.'),
    trueFalse('fis-estabilidade-g04', 'medium', s,
      'Quanto mais larga a base de apoio, mais estável o corpo tende a ser.', true,
      'Base larga faz a vertical do centro de gravidade sair da base só em inclinações maiores.'),
    mc4('fis-estabilidade-g05', 'medium', s,
      'Um caminhão cargueiro com carga alta tomba com mais facilidade porque:',
      'o centro de gravidade do conjunto sobe',
      'a base de apoio aumenta',
      'o peso diminui',
      'a fricção diminui',
      'Carga alta eleva o centro de gravidade; em curvas, a vertical do peso sai da base com mais facilidade.'),
    trueFalse('fis-estabilidade-g06', 'medium', s,
      'Em veículos, curvar em alta velocidade aumenta o risco de capotagem.', true,
      'Numa curva, a força centrípeta inclina o veículo; a vertical do centro de gravidade pode sair da base externa.'),
    mc4('fis-estabilidade-g07', 'medium', s,
      'Um ônibus de dois andares é menos estável que um de andar único porque:',
      'tem o centro de gravidade mais alto',
      'tem massa menor',
      'tem base mais larga',
      'tem menos peso por roda',
      'Com o peso concentrado no andar superior, o centro de gravidade fica mais alto e a estabilidade lateral menor.'),
    trueFalse('fis-estabilidade-g08', 'medium', s,
      'Por isso, cargas pesadas em navios e caminhões são estivadas na parte mais baixa.', true,
      'Estivar peso embaixo baixa o centro de gravidade e aumenta a estabilidade.'),
    mc4('fis-estabilidade-g09', 'hard', s,
      'Em um ônibus em movimento, o passageiro em pé abre as pernas e se segura para:',
      'aumentar a base de apoio e não tombar',
      'diminuir o centro de gravidade do ônibus',
      'anular a inércia',
      'reduzir a massa do corpo',
      'Base maior (pernas afastadas) + apoio manual ampliam a estabilidade pessoal em arranques e curvas.'),
    mc4('fis-estabilidade-g10', 'hard', s,
      'Um cone apoia-se facilmente sobre a base, mas tomba com facilidade lateral porque:',
      'sua base é pequena e o centro de gravidade relativamente alto',
      'sua massa é grande',
      'ele é fabricado de metal',
      'a gravidade não age nele',
      'Base estreita + centro de gravidade a 1/4 da altura: a vertical do peso sai da base em qualquer inclinação pequena.')
  );
}

/* ---------- 6) fis-polias ---------- */
{
  const s = 'fis-polias';
  const W = 60 * randint(2, 8);
  const n = pick([2, 3, 4]);
  const Wh = [W, pick([2, 4, 5])]; // [peso, altura] para o trabalho
  gen.push(
    mc4('fis-polias-g01', 'easy', s,
      'Uma polia fixa ideal serve para:',
      'mudar a direção da força, sem multiplicá-la',
      'multiplicar a força por dois',
      'multiplicar a força por quatro',
      'reduzir o trabalho necessário',
      'Na polia fixa, a corda tem um único suporte: F = peso. Ganha-se só convenção de direção (puxar para baixo em vez de para cima).'),
    trueFalse('fis-polias-g02', 'easy', s,
      'Numa polia móvel ideal, a força necessária é a metade do peso.', true,
      'Na polia móvel, dois trechos de corda sustentam o peso: cada um suporta W/2.'),
    numeric('fis-polias-g03', 'easy', s,
      `Usando uma única polia fixa ideal, que força, em newtons, é necessária para sustentar um peso de ${W} N? (responda só o número)`,
      W,
      'Polia fixa não multiplica força: a tensão da corda iguala o peso.'),
    numeric('fis-polias-g04', 'medium', s,
      `Usando uma polia móvel ideal, que força, em newtons, é necessária para sustentar um peso de ${W} N? (responda só o número)`,
      W / 2,
      `Dois trechos de corda sustentam o peso: F = ${W} ÷ 2 = ${W / 2} N.`),
    numeric('fis-polias-g05', 'medium', s,
      `Numa talha, ${n} trechos de corda sustentam o bloco móvel. Que força, em newtons, é necessária para sustentar um peso de ${W} N? (responda só o número)`,
      W / n,
      `F = W ÷ n = ${W} ÷ ${n} = ${W / n} N.`),
    mc4('fis-polias-g06', 'medium', s,
      'Num sistema de polias ideal, ganhar força custa:',
      'uma distância proporcionalmente maior puxada na corda',
      'mais trabalho total',
      'menos energia',
      'nenhum custo',
      'Trabalho conservado: F·d = W·h. Força pela metade exige o dobro de corda puxada.'),
    trueFalse('fis-polias-g07', 'medium', s,
      'Num sistema ideal de polias, o trabalho realizado é o mesmo que elevar o peso diretamente.', true,
      'Sem atrito e com polias sem massa, W_força = W_pesagem: máquinas não criam energia.'),
    numeric('fis-polias-g08', 'medium', s,
      `Qual é o trabalho, em joules, para elevar um peso de ${Wh[0]} N a uma altura de ${Wh[1]} m com velocidade constante? (responda só o número)`,
      Wh[0] * Wh[1],
      `W_trab = peso × altura = ${Wh[0]} × ${Wh[1]} = ${Wh[0] * Wh[1]} J.`),
    mc4('fis-polias-g09', 'medium', s,
      'Num sistema real (com atrito), a força necessária para levantar um peso é:',
      'maior que a força ideal calculada',
      'igual à força ideal',
      'menor que a força ideal',
      'nula',
      'Parte do trabalho vai para vencer o atrito: a força real supera F = W/n.'),
    trueFalse('fis-polias-g10', 'medium', s,
      'Uma única polia fixa não multiplica força.', true,
      'Com um suporte de corda, a tensão iguala o peso: vantagem mecânica 1.')
  );
}

/* ---------- 7) fis-maquinas-simples ---------- */
{
  const s = 'fis-maquinas-simples';
  const W = 20 * randint(5, 20);
  const h = randint(1, 4);
  const p = pick([2, 4, 5, 10]);
  const ramp = [W, h, h * p]; // [peso, altura, comprimento da rampa]
  gen.push(
    numeric('fis-maquinas-simples-g01', 'easy', s,
      `Numa rampa sem atrito, que força, em newtons, é necessária para empurrar um corpo de peso ${ramp[0]} N até o topo de uma rampa de ${ramp[1]} m de altura e ${ramp[2]} m de comprimento? (responda só o número)`,
      (ramp[0] * ramp[1]) / ramp[2],
      `F·L = W·h: F = ${ramp[0]} × ${ramp[1]} ÷ ${ramp[2]} = ${(ramp[0] * ramp[1]) / ramp[2]} N.`),
    mc4('fis-maquinas-simples-g02', 'easy', s,
      'Numa rampa ideal, quanto mais longa a rampa para uma mesma altura,:',
      'menor a força necessária',
      'maior a força necessária',
      'menor o trabalho',
      'maior o peso',
      'F = W·h/L: com L maior, F menor (o trabalho W·h é o mesmo).'),
    trueFalse('fis-maquinas-simples-g03', 'easy', s,
      'Numa rampa sem atrito, o trabalho da força de empurrão é igual ao trabalho da gravidade na subida.', true,
      'F·L = W·h: energia conservada; a rampa só distribui o esforço em mais distância.'),
    numeric('fis-maquinas-simples-g04', 'medium', s,
      `Uma rampa tem ${ramp[2]} m de comprimento e ${ramp[1]} m de altura. Qual é a vantagem mecânica ideal da rampa? (responda só o número)`,
      ramp[2] / ramp[1],
      `VM = comprimento ÷ altura = ${ramp[2]} ÷ ${ramp[1]} = ${ramp[2] / ramp[1]}.`),
    mc4('fis-maquinas-simples-g05', 'medium', s,
      'Uma cunha pode ser entendida como:',
      'dois planos inclinados unidos pela base',
      'um plano inclinado enrolado num cilindro',
      'uma alavanca de 1ª classe',
      'uma polia dupla',
      'A cunha (como a do machado) é dois planos inclinados costas com costas; o parafuso é o plano enrolado no cilindro.'),
    trueFalse('fis-maquinas-simples-g06', 'medium', s,
      'O parafuso é um plano inclinado enrolado em torno de um cilindro.', true,
      'A rosca é o plano inclinado; passos mais próximos multiplicam mais a força.'),
    numeric('fis-maquinas-simples-g07', 'medium', s,
      `Numa rampa real de ${ramp[2]} m de comprimento e ${ramp[1]} m de altura, o rendimento é de 50%. Que força, em newtons, é necessária para empurrar um corpo de peso ${ramp[0]} N? (responda só o número)`,
      (2 * ramp[0] * ramp[1]) / ramp[2],
      `Rendimento = W·h ÷ (F·L) = 50%: F = 2 × ${ramp[0]} × ${ramp[1]} ÷ ${ramp[2]} = ${(2 * ramp[0] * ramp[1]) / ramp[2]} N.`),
    mc4('fis-maquinas-simples-g08', 'medium', s,
      'Usar uma rampa em vez de levantar o corpo diretamente tem como efeito:',
      'reduzir a força necessária, aumentado a distância percorrida',
      'reduzir o trabalho total',
      'reduzir a massa do corpo',
      'eliminar a gravidade',
      'O trabalho mínimo (W·h) é o mesmo; a rampa troque força por distância.'),
    trueFalse('fis-maquinas-simples-g09', 'medium', s,
      'Numa máquina real, parte do trabalho gasto vence o atrito e se dissipa em calor.', true,
      'Rendimento < 100%: o trabalho total (F·L) supera o útil (W·h).'),
    mc4('fis-maquinas-simples-g10', 'hard', s,
      'Num parafuso, roscas mais próximas (passo menor) implicam:',
      'maior multiplicação de força para cada volta',
      'menor multiplicação de força',
      'menor distância por volta',
      'mais atrito, sempre inviável',
      'A cada volta, o avanço ao longo do eixo é o passo: passo menor faz a força se multiplicar mais.')
  );
}

/* ---------- 8) fis-aplicacoes-equilibrio ---------- */
{
  const s = 'fis-aplicacoes-equilibrio';
  const Ws = 2 * randint(20, 80);
  const bal = pick([[300, 2, 200, 3], [400, 3, 300, 4], [500, 2, 250, 4], [600, 4, 400, 6]]);
  const WB = 10 * randint(6, 12);
  const cg2 = pick([[4, 100, 60, 1, 95], [6, 120, 60, 2, 100]]); // [L, peso da viga, carga, distância, reação em A]
  gen.push(
    numeric('fis-aplicacoes-equilibrio-g01', 'easy', s,
      `Um corpo de peso ${Ws} N está sustentado por dois cabos verticais idênticos. Qual é a tensão em cada cabo, em newtons? (responda só o número)`,
      Ws / 2,
      `Os dois cabos dividem o peso igualmente: ${Ws} ÷ 2 = ${Ws / 2} N.`),
    mc4('fis-aplicacoes-equilibrio-g02', 'easy', s,
      'Uma escada apoiada em parede lisa não escorrega graças a:',
      'à fricção no piso',
      'peso da escada',
      'normal da parede',
      'gravidade reduzida',
      'Na base, a fricção do piso equilibra a tendência de escorregamento; parede lisa não oferece fricção.'),
    trueFalse('fis-aplicacoes-equilibrio-g03', 'easy', s,
      'No equilíbrio de rotação, a soma dos momentos horários é igual à soma dos momentos antihorários.', true,
      'Condição de equilíbrio: ΣM_horário = ΣM_antihorário em relação a qualquer eixo.'),
    numeric('fis-aplicacoes-equilibrio-g04', 'medium', s,
      `Numa gangorra, uma criança de ${bal[0]} N senta-se a ${bal[1]} m do apoio. A que distância do apoio deve sentar-se uma criança de ${bal[2]} N para o equilíbrio? (responda só o número, em metros)`,
      bal[3],
      `${bal[0]} × ${bal[1]} = ${bal[2]} × d: d = ${bal[0] * bal[1]} ÷ ${bal[2]} = ${bal[3]} m.`),
    mc4('fis-aplicacoes-equilibrio-g05', 'medium', s,
      'O contrapeso de um guindaste serve para:',
      'equilibrar o momento da carga e evitar o tombamento',
      'aumentar o peso da máquina',
      'reduzir a fricção',
      'diminuir a altura da lança',
      'O contrapeso gera momento oposto ao da carga, mantendo a resultante de momentos próxima de zero.'),
    numeric('fis-aplicacoes-equilibrio-g06', 'medium', s,
      `Uma viga homogênea de ${WB} N de peso está apoiada horizontalmente nas duas extremidades. Qual é a reação de cada apoio, em newtons? (responda só o número)`,
      WB / 2,
      'Simetria: cada apoio suporta metade do peso.'),
    trueFalse('fis-aplicacoes-equilibrio-g07', 'medium', s,
      'As reações de apoio de uma viga carregada dependem da posição do centro de gravidade das cargas.', true,
      'Com cargas descentralizadas, o apoio mais próximo da carga maior reage com mais força.'),
    numeric('fis-aplicacoes-equilibrio-g08', 'hard', s,
      `Uma viga de ${cg2[0]} m de comprimento e ${cg2[1]} N de peso está apoiada nas extremidades. Uma carga de ${cg2[2]} N é colocada a ${cg2[3]} m da extremidade A. Qual é a reação do apoio A, em newtons? (responda só o número)`,
      cg2[4],
      `Momentos em torno de B: R_A × ${cg2[0]} = ${cg2[1]} × ${cg2[0] / 2} + ${cg2[2]} × ${cg2[0] - cg2[3]}; R_A = ${cg2[4]} N.`),
    mc4('fis-aplicacoes-equilibrio-g09', 'medium', s,
      'Num cabo vertical que sustenta um corpo em equilíbrio, a tensão é:',
      'igual ao peso do corpo',
      'maior que o peso',
      'menor que o peso',
      'igual ao dobro do peso',
      'Soma das forças nula: a tensão do cabo equilibra exatamente o peso.'),
    trueFalse('fis-aplicacoes-equilibrio-g10', 'hard', s,
      'Num corpo suspenso em equilíbrio por um único cabo, a tensão do cabo é igual ao peso.', true,
      'Única força para cima (tensão) contra o peso: módulos iguais e sentidos opostos.')
  );
}

/* ---------- 9) fis-engrenagens ---------- */
{
  const s = 'fis-engrenagens';
  const eng = pick([[20, 30, 60, 10], [10, 60, 30, 20], [15, 40, 20, 30], [12, 50, 20, 30], [8, 45, 24, 15]]);
  const tor = pick([[10, 20, 60, 30], [15, 10, 30, 45], [8, 24, 12, 4]]);
  const teeth = [20, 30, 10, 60];
  const two = [10, 100, 50, 20, 40, 10];
  gen.push(
    numeric('fis-engrenagens-g01', 'easy', s,
      `A engrenagem A (${eng[0]} dentes) gira a ${eng[1]} rpm e aciona a engrenagem B (${eng[2]} dentes). Com que rotação, em rpm, gira B? (responda só o número)`,
      eng[3],
      `Rotações são inversamente proporcionais aos dentes: rB = ${eng[1]} × ${eng[0]} ÷ ${eng[2]} = ${eng[3]} rpm.`),
    mc4('fis-engrenagens-g02', 'easy', s,
      'Uma engrenagem pequena acionando uma grande faz a grande girar:',
      'mais devagar, com mais torque',
      'mais rápido, com mais torque',
      'mais rápido, com menos torque',
      'mais devagar, com menos torque',
      'Menos voltas por unidade de tempo (rotação menor), mas cada volta transmite mais torque: energia conservada.'),
    trueFalse('fis-engrenagens-g03', 'easy', s,
      'Em duas engrenagens denteadas, o ponto de contato tem a mesma velocidade linear nas duas.', true,
      'Os dentes não escorregam: velocidades tangenciais iguais no contato.'),
    numeric('fis-engrenagens-g04', 'medium', s,
      `Uma engrenagem de ${tor[1]} dentes recebe um torque de ${tor[0]} N·m e aciona outra de ${tor[2]} dentes. Qual é o torque na segunda, em N·m? (responda só o número)`,
      tor[3],
      `Torque é proporcional ao número de dentes: τ2 = ${tor[0]} × ${tor[2]} ÷ ${tor[1]} = ${tor[3]} N·m.`),
    mc4('fis-engrenagens-g05', 'medium', s,
      'Numa bicicleta, pedalar com a coroa grande e a catraca pequena aumenta:',
      'a velocidade da roda, com menos força no pedal',
      'a força no pedal, com menos velocidade',
      'a velocidade e a força ao mesmo tempo',
      'o torque da roda',
      'Relação de transmissão maior: cada volta no pedal gira a roda mais vezes; ganha-se velocidade, perde-se força.'),
    trueFalse('fis-engrenagens-g06', 'medium', s,
      'Engrenagens transmitem torque entre eixos.', true,
      'É a função de sistemas de transmissão: adaptar rotação e torque entre motor e carga.'),
    numeric('fis-engrenagens-g07', 'medium', s,
      `A engrenagem A (${teeth[0]} dentes) gira a ${teeth[1]} rpm e aciona a engrenagem B a ${teeth[2]} rpm. Quantos dentes tem B? (responda só o número)`,
      teeth[3],
      `N_B = N_A × r_A ÷ r_B = ${teeth[0]} × ${teeth[1]} ÷ ${teeth[2]} = ${teeth[3]} dentes.`),
    mc4('fis-engrenagens-g08', 'medium', s,
      'A caixa de mudanças de um caminhão usa engrenagens para:',
      'adaptar rotação e torque às condições de tração',
      'aumentar a massa do veículo',
      'reduzir o atrito a zero',
      'eliminar o consumo',
      'Marchas curtas multiplicam torque (partida e subidas); marchas longas favorecem velocidade (estrada plana).'),
    trueFalse('fis-engrenagens-g09', 'medium', s,
      'Num trem de engrenagens, a relação total é o produto das relações de cada estágio.', true,
      'Cada estágio multiplica a redução: total = (N2/N1) × (N4/N3) etc.'),
    numeric('fis-engrenagens-g10', 'hard', s,
      `A engrenagem 1 (${two[0]} dentes, girando a ${two[1]} rpm) aciona a engrenagem 2 (${two[2]} dentes), que está no mesmo eixo da engrenagem 3 (${two[3]} dentes); a 3 aciona a engrenagem 4 (${two[4]} dentes). Com que rotação, em rpm, gira a engrenagem 4? (responda só o número)`,
      two[5],
      `Estágio 1: ${two[1]} × ${two[0]} ÷ ${two[2]} = ${two[1] * two[0] / two[2]} rpm; estágio 2: ${two[1] * two[0] / two[2]} × ${two[3]} ÷ ${two[4]} = ${two[5]} rpm.`)
  );
}

/* ---------- 10) fis-estatica-corpo-humano ---------- */
{
  const s = 'fis-estatica-corpo-humano';
  const P = randint(10, 50);
  gen.push(
    mc4('fis-estatica-corpo-humano-g01', 'easy', s,
      'O antebraço humano, ao segurar um objeto apoiado na mão, funciona como:',
      'uma alavanca de 3ª classe',
      'uma alavanca de 1ª classe',
      'uma alavanca de 2ª classe',
      'uma polia fixa',
      'O bíceps aplica força entre o cotovelo (fulcro) e a mão (resistência): 3ª classe.'),
    trueFalse('fis-estatica-corpo-humano-g02', 'easy', s,
      'Ficar sobre um pé só reduz a base de apoio em relação a ficar com os dois pés.', true,
      'Base menor exige mais controle muscular para manter a vertical do centro de gravidade dentro dela.'),
    mc4('fis-estatica-corpo-humano-g03', 'easy', s,
      'O bíceps se insere perto do cotovelo; por isso, ao segurar um peso na mão:',
      'a força muscular é muito maior que o peso',
      'a força muscular é igual ao peso',
      'a força muscular é menor que o peso',
      'não há força muscular envolvida',
      'Braço muscular curtíssimo => momento muscular grande só com força alta; ganha-se velocidade e amplitude na mão.'),
    trueFalse('fis-estatica-corpo-humano-g04', 'medium', s,
      'No corpo humano em pé, o centro de gravidade fica na região do abdômen, próxima ao umbigo.', true,
      'Para a maioria das pessoas, o centro de gravidade está um pouco abaixo da cintura, na região abdominal.'),
    mc4('fis-estatica-corpo-humano-g05', 'medium', s,
      'A pinça e o antebraço são exemplos de alavancas de 3ª classe porque:',
      'a força muscular é aplicada entre o fulcro e a resistência',
      'multiplicam sempre a força',
      'o fulcro fica entre força e resistência',
      'a resistência é aplicada no meio',
      'Na 3ª classe, força < resistência, mas o movimento é maior e mais rápido na extremidade.'),
    trueFalse('fis-estatica-corpo-humano-g06', 'medium', s,
      'Ao segurar um peso com o braço estendido, o centro de gravidade do corpo mais o peso se desloca em direção ao peso.', true,
      'O sistema corpo + objeto passa a ter centro de gravidade deslocado para o lado do objeto carregado.'),
    numeric('fis-estatica-corpo-humano-g07', 'hard', s,
      `No antebraço, a mão sustenta uma carga de ${P} N a 30 cm da articulação do cotovelo; o tendão do bíceps se insere a 3 cm do cotovelo. Desprezando o peso do antebraço, qual é a força do bíceps, em newtons? (responda só o número)`,
      10 * P,
      `Momentos em torno do cotovelo: F × 3 = ${P} × 30; F = ${30 * P} ÷ 3 = ${10 * P} N.`),
    trueFalse('fis-estatica-corpo-humano-g08', 'medium', s,
      'A maioria das alavancas do corpo humano é de 3ª classe.', true,
      'O corpo prioriza velocidade e amplitude de movimento em vez de multiplicação de força.'),
    mc4('fis-estatica-corpo-humano-g09', 'medium', s,
      'Em um ser humano em pé, a base de apoio é formada por:',
      'pela área de contato dos pés com o chão',
      'pelo centro de gravidade',
      'pela coluna vertebral',
      'pela massa muscular',
      'A base de apoio em bipedestação é a área de contato dos pés com o chão.'),
    mc4('fis-estatica-corpo-humano-g10', 'hard', s,
      'Carregar uma mochila próxima às costas é mais estável do que carregá-la com o braço estendido para trás porque:',
      'o centro de gravidade do conjunto fica mais próximo da base de apoio',
      'a mochila fica mais leve',
      'a gravidade deixa de agir',
      'o centro de gravidade sobe',
      'Peso afastado do corpo gera momento maior em relação aos pés; aproximá-lo reduz o risco de tombamento para frente/trás.')
  );
}

export default gen;