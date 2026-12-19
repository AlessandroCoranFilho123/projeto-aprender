// Gerador de questões do tema Química Orgânica (9 skills, 90 questões).
// Todo gabarito numérico é calculado aqui. Uso:
//   node tools/content-generator/run.mjs tools/content-generator/qui-organica.mjs content/chemistry/quimica-organica/questions/questoes.yml --write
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

add('qui-conceito-organica', [
  ['mc4', 'g01', 'easy', 'A química orgânica estuda:', 'os compostos do carbono (em geral)', 'apenas os metais', 'as reações nucleares', 'somente os sais'],
  ['tf', 'g02', 'easy', 'O carbono forma quatro ligações covalentes.', true, 'Tetravalência: base de toda a química orgânica.'],
  ['mc4', 'g03', 'easy', 'Graças à tetravalência, o carbono pode formar:', 'cadeias, ramificações e anéis estáveis', 'apenas moléculas lineares', 'somente gases', 'apenas compostos iônicos'],
  ['tf', 'g04', 'medium', 'A síntese da ureia por Wöhler (1828) refutou a teoria do vitalismo.', true, 'Composto orgânico obtido a partir de material inorgânico.'],
  ['mc4', 'g05', 'medium', 'Hidrocarbonetos são compostos formados por:', 'carbono e hidrogênio apenas', 'carbono e oxigênio', 'nitrogênio e carbono', 'carbono e enxofre'],
  ['tf', 'g06', 'medium', 'Grupos funcionais determinam as propriedades químicas das moléculas orgânicas.', true, 'Mesma cadeia com grupos diferentes dá compostos de famílias distintas.'],
  ['mc4', 'g07', 'medium', 'Entre as ligações carbono-carbono, a mais curta e forte é:', 'tripla', 'simples', 'dupla', 'todas iguais'],
  ['tf', 'g08', 'medium', 'CO₂, carbonatos e CO são considerados compostos inorgânicos.', true,
      'Exceções históricas: compostos do carbono sem esqueleto C-H.'],
  ['mc4', 'g09', 'hard', 'A capacidade do carbono de formar quatro ligações permite:', 'um número enorme de compostos orgânicos', 'apenas 100 compostos', 'moléculas instáveis sempre', 'somente cadeias lineares'],
  ['tf', 'g10', 'hard', 'O carbono pode formar ligações simples, duplas e triplas consigo mesmo e com outros átomos.', true, 'Base da diversidade das moléculas orgânicas.'],
]);

add('qui-hidrocarbonetos', [
  ['mc4', 'g01', 'easy', 'Alcanos são hidrocarbonetos:', 'saturados, com todas as ligações simples', 'com ligação dupla', 'com ligação tripla', 'aromáticos'],
  ['tf', 'g02', 'easy', 'Alcanos têm fórmula geral CnH₂ₙ₊₂.', true, 'Metano CH₄, etano C₂H₆, propano C₃H₈.'],
  ['mc4', 'g03', 'easy', 'Alcenos possuem pelo menos uma ligação:', 'dupla', 'simples', 'tripla', 'iônica'],
  ['num', 'g04', 'medium', 'Quantos hidrogênios tem o alcano de 8 carbonos (octano)? (responda só o número)', 18, 'CnH₂ₙ₊₂: 2 × 8 + 2 = 18.'],
  ['mc4', 'g05', 'medium', 'O etino (acetileno) é usado em solda porque:', 'sua combustão com oxigênio atinge alta temperatura', 'é mais leve que o ar', 'é sólido', 'não queima'],
  ['tf', 'g06', 'medium', 'O eteno (etileno) está associado à maturação de frutos.', true, 'Hormônio vegetal que acelera a maturação.'],
  ['num', 'g07', 'medium', 'Quantos hidrogênios tem o alceno de 5 carbonos (fórmula CnH₂ₙ)? (responda só o número)', 10, 'CnH₂ₙ: 2 × 5 = 10.'],
  ['tf', 'g08', 'medium', 'Cicloalcanos têm fórmula geral CnH₂ₙ, como os alcenos.', true, 'O anel reduz dois hidrogênios em relação ao alcano de mesma cadeia.'],
  ['mc4', 'g09', 'hard', 'O benzeno pertence à classe dos:', 'hidrocarbonetos aromáticos', 'alcanos', 'alcenos', 'alquinos'],
  ['num', 'g10', 'hard', 'Quantos hidrogênios tem o butano (C₄H₁₀)? Confirme pela fórmula: 2 × 4 + 2. (responda só o número)', 10, 'CnH₂ₙ₊₂ com n = 4: 10 hidrogênios.'],
]);

add('qui-nomenclatura-organica', [
  ['mc4', 'g01', 'easy', 'Na nomenclatura IUPAC, o radical (met, et, prop, but...) indica:', 'o número de carbonos da cadeia principal', 'o grupo funcional', 'a ramificação', 'a massa molar'],
  ['tf', 'g02', 'easy', 'O sufixo -ano indica alcanos; -eno, alcenos; -ino, alquinos.', true, 'Sufixos informam o tipo de ligação.'],
  ['mc4', 'g03', 'easy', 'O C₄H₁₀ de cadeia normal chama-se:', 'butano', 'pentano', 'propano', 'metano'],
  ['num', 'g04', 'medium', 'Quantos carbonos totais tem o 2,2-dimetilbutano? (responda só o número)', 6, 'Butano (4) + 2 metilas (2) = 6 carbonos.'],
  ['tf', 'g05', 'medium', 'O sufixo -ol indica álcoois.', true, 'Etanol, propanol: OH ligado à cadeia.'],
  ['mc4', 'g06', 'medium', 'O CH₃COOH (ácido acético) chama-se pela IUPAC:', 'ácido etanoico', 'ácido metanoico', 'etanol', 'étano'],
  ['num', 'g07', 'medium', 'Quantos carbonos totais tem o 3-etil-2-metilpentano? (responda só o número)', 8, 'Pentano (5) + etila (2) + metila (1) = 8 carbonos.'],
  ['tf', 'g08', 'medium', 'A numeração da cadeia começa pela extremidade mais próxima do substituinte ou grupo funcional.', true, 'Menor localizador possível.'],
  ['mc4', 'g09', 'hard', 'O 2-metilpropano é outro nome de:', 'isobutano (C₄H₁₀ ramificado)', 'neopentano', 'butano normal', 'propano'],
  ['tf', 'g10', 'hard', 'O sufixo -oico (ácido) indica ácidos carboxílicos.', true, 'Ácido etanoico, ácido propanoico...'],
]);

add('qui-funcoes-oxigenadas', [
  ['mc4', 'g01', 'easy', 'A função álcool é caracterizada pelo grupo:', 'hidroxila (-OH) ligado a carbono saturado', 'carbonila (C=O)', 'carboxila (-COOH)', 'éter (-O-)'],
  ['tf', 'g02', 'easy', 'Aldeídos têm o grupo -CHO na extremidade da cadeia.', true, 'Ex.: metanal (formaldeído) e etanal.'],
  ['mc4', 'g03', 'easy', 'Cetonas têm o grupo carbonila (C=O):', 'no interior da cadeia', 'na extremidade', 'ligado a OH', 'ausente'],
  ['tf', 'g04', 'medium', 'Ácidos carboxílicos têm o grupo -COOH.', true, 'Ácido etanoico (acético), ácido benzóico...'],
  ['mc4', 'g05', 'medium', 'Ésteres estão associados a:', 'aromas e odores agradáveis (frutas)', 'odor de peixe', 'cor vermelha', 'sabor salgado'],
  ['tf', 'g06', 'medium', 'Éteres têm oxigênio entre duas cadeias (R-O-R\').', true, 'Ex.: dietil éter, solvente laboratorial.'],
  ['mc4', 'g07', 'medium', 'O metanol é:', 'tóxico; o etanol é o álcool de bebidas', 'inofensivo como o etanol', 'um ácido carboxílico', 'um éter'],
  ['num', 'g08', 'medium', 'Quantos grupos -OH o glicerol (propano-1,2,3-triol) possui? (responda só o número)', 3, 'Triol: três hidroxilas na cadeia de 3 carbonos.'],
  ['mc4', 'g09', 'hard', 'A acetona (removedor de esmalte) é uma:', 'cetona (propanona)', 'álcool', 'aldeído', 'ácido'],
  ['tf', 'g10', 'hard', 'O formaldeído (metanal) é usado em conservantes e resinas.', true, 'Solução aquosa: formalina.'],
]);

add('qui-funcoes-nitrogenadas', [
  ['mc4', 'g01', 'medium', 'Aminas são derivadas da amônia com grupo:', '-NH₂, -NHR ou -NR₂', '-OH', '-COOH', '-CHO'],
  ['tf', 'g02', 'medium', 'Aminas têm comportamento básico (aceitam prótons).', true, 'O par de elétrons do nitrogênio captura H⁺.'],
  ['mc4', 'g03', 'medium', 'Amidas possuem o grupo:', '-CONH₂', '-COOH', '-OH', '-NO₂'],
  ['tf', 'g04', 'medium', 'Os aminoácidos possuem grupo amino (-NH₂) e carboxila (-COOH).', true, 'Eles formam as proteínas por ligações peptídicas.'],
  ['mc4', 'g05', 'medium', 'A uréia, CO(NH₂)₂, é:', 'um composto nitrogenado presente na urina e usado como fertilizante', 'um álcool', 'um éter', 'um ácido graxo'],
  ['tf', 'g06', 'medium', 'A anilina é amina aromática usada na indústria de corantes.', true, 'Benzeno com o grupo -NH₂: anilina.'],
  ['mc4', 'g07', 'medium', 'As ligações peptídicas unem:', 'aminoácidos em proteínas', 'açúcares em amido', 'ácidos graxos a glicerol', 'núcleos atômicos'],
  ['num', 'g08', 'medium', 'Quantos átomos de nitrogênio tem a molécula de uréia, CO(NH₂)₂? (responda só o número)', 2, 'Dois grupos NH₂: 2 nitrogênios.'],
  ['tf', 'g09', 'medium', 'Odores de peixe em decomposição vêm de aminas (como a putrescina).', true, 'Aminas liberadas por proteínas em decomposição.'],
  ['mc4', 'g10', 'hard', 'O náilon 6,6 é um polímero do tipo:', 'poliamida', 'policloreto de vinila', 'polietileno', 'policarbonato'],
]);

add('qui-isomeria', [
  ['mc4', 'g01', 'medium', 'Isômeros são compostos que têm:', 'fórmula molecular igual e estruturas diferentes', 'propriedades sempre iguais', 'massa molar diferente', 'mesma estrutura e fórmulas diferentes'],
  ['tf', 'g02', 'medium', 'Butano e isobutano (2-metilpropano) são isômeros de C₄H₁₀.', true, 'Mesma fórmula, cadeias diferentes.'],
  ['mc4', 'g03', 'medium', 'Isomeria de posição ocorre quando muda:', 'a posição do grupo funcional ou da dupla ligação', 'a fórmula molecular', 'a massa molar', 'o número de carbonos'],
  ['tf', 'g04', 'medium', 'Etanol e dimetil éter (C₂H₆O) são isômeros funcionais.', true, 'Funções diferentes com a mesma fórmula.'],
  ['mc4', 'g05', 'medium', 'A isomeria geométrica (cis/trans) ocorre em:', 'alcenos com dupla ligação e grupos distintos nos carbonos', 'alcanos', 'álcoois', 'éteres'],
  ['tf', 'g06', 'medium', 'Na isomeria óptica, moléculas são imagens especulares não sobreponíveis (quirais).', true, 'Carbono assimétrico: quatro grupos diferentes.'],
  ['num', 'g07', 'medium', 'Quantos isômeros estruturais o pentano (C₅H₁₂) possui? (responda só o número)', 3, 'n-pentano, isopentano e neopentano.'],
  ['mc4', 'g08', 'medium', 'São isômeros funcionais:', 'etanol e metoximetano (dimetil éter)', 'etanol e metanol', 'butano e pentano', 'etano e eteno'],
  ['tf', 'g09', 'hard', 'A isomeria explica o grande número de compostos orgânicos conhecidos.', true, 'Mesma fórmula, moléculas diferentes, propriedades distintas.'],
  ['num', 'g10', 'hard', 'Quantos isômeros estruturais tem o butano (C₄H₁₀)? (responda só o número)', 2, 'n-butano e isobutano.'],
]);

add('qui-reacoes-organicas', [
  ['mc4', 'g01', 'medium', 'Na substituição, um átomo ou grupo da molécula é:', 'trocado por outro', 'adicionado sem sair nada', 'removido formando dupla', 'fundido com outro'],
  ['tf', 'g02', 'medium', 'Na adição, ligações duplas ou triplas se abrem e novos átomos se ligam.', true, 'Alquenos reagem com H₂, Br₂, HCl...'],
  ['mc4', 'g03', 'medium', 'A eliminação em química orgânica forma:', 'ligações duplas removendo pequenas moléculas', 'sais', 'éteres sempre', 'polímeros'],
  ['tf', 'g04', 'medium', 'Esterificação: ácido carboxílico + álcool → éster + água.', true, 'Reação catalisada por ácido (H₂SO₄).'],
  ['mc4', 'g05', 'medium', 'A saponificação de óleos e gorduras produz:', 'sabões e glicerol', 'gás carbônico', 'metano', 'álcool metílico apenas'],
  ['tf', 'g06', 'medium', 'A combustão completa de hidrocarbonetos produz CO₂ e H₂O.', true, 'Com oxigênio insuficiente, forma CO e fuligem.'],
  ['mc4', 'g07', 'medium', 'A hidrogenação de óleos vegetais produz:', 'gorduras semissólidas (margarina)', 'combustíveis fósseis', 'álcoois', 'sabões'],
  ['num', 'g08', 'medium', 'No eteno + H₂ → etano, o eteno perde a dupla e ganha 2 hidrogênios. Quantos hidrogênios a mais tem o etano que o eteno? (responda só o número)', 2, 'C₂H₄ + 2H → C₂H₆: dois hidrogênios a mais.'],
  ['tf', 'g09', 'medium', 'A água de bromo descolore-se na presença de ligação dupla (insaturação).', true, 'O Br₂ soma à dupla e a cor marrom desaparece.'],
  ['mc4', 'g10', 'hard', 'A fermentação dos açúcares pelas leveduras produz:', 'etanol e CO₂', 'ácido acético', 'metano', 'glicerol apenas'],
]);

add('qui-polimeros', [
  ['mc4', 'g01', 'easy', 'Polímeros são:', 'moléculas gigantes formadas pela repetição de unidades (monômeros)', 'misturas de sais', 'elementos químicos', 'álcoois de cadeia curta'],
  ['tf', 'g02', 'easy', 'O polietileno é obtido pela polimerização do eteno.', true, 'n CH₂=CH₂ → (-CH₂-CH₂-)ₙ.'],
  ['mc4', 'g03', 'easy', 'São polímeros naturais:', 'celulose, amido, proteína e borracha', 'PET e PVC', 'náilon e teflon', 'poliestireno e policarbonato'],
  ['tf', 'g04', 'medium', 'PVC, PET e poliestireno são polímeros sintéticos de uso comum.', true, 'Embalagens, tubos, peças plásticas.'],
  ['mc4', 'g05', 'medium', 'Termoplásticos são:', 'polímeros que amolecem com calor e podem ser retrabalhados', 'polímeros que queimam ao aquecer', 'metais', 'cerâmicos'],
  ['tf', 'g06', 'medium', 'As termorrígidas (reticuladas) não amolecem ao reaquecer.', true, 'Exemplo: resinas epóxi e bakelite.'],
  ['mc4', 'g07', 'medium', 'O PET é usado em:', 'garrafas e embalagens de bebidas', 'tubos de esgoto', 'pneus', 'vidros planos'],
  ['num', 'g08', 'medium', 'Quantos carbonos tem a unidade repetitiva do polietileno (obtida do eteno)? (responda só o número)', 2, 'Eteno C₂H₄: unidade -CH₂-CH₂- com 2 carbonos.'],
  ['tf', 'g09', 'medium', 'A reciclagem de plásticos começa pela separação por tipo de polímero.', true, 'Códigos de resina (1 a 7) facilitam a triagem.'],
  ['mc4', 'g10', 'hard', 'Polímeros biodegradáveis são:', 'aqueles que se degradam por ação de microrganismos', 'os mais resistentes', 'os derivados do petróleo', 'incombustíveis'],
]);

add('qui-petroleo-e-derivados', [
  ['mc4', 'g01', 'easy', 'O petróleo é:', 'uma mistura de hidrocarbonetos de origem fóssil', 'um elemento puro', 'um composto único', 'uma solução salina'],
  ['tf', 'g02', 'easy', 'A destilação fracionada do petróleo separa as frações por ponto de ebulição.', true, 'As frações mais leves sobem até o topo da coluna.'],
  ['mc4', 'g03', 'easy', 'Na coluna de destilação, a fração mais leve (menor ponto de ebulição) é coletada no:', 'topo', 'fundo', 'meio', 'tubo de descarga'],
  ['tf', 'g04', 'medium', 'O cracking quebra moléculas grandes de hidrocarbonetos em moléculas menores.', true, 'Aumenta o rendimento de gasolina.'],
  ['mc4', 'g05', 'medium', 'O GLP (gás de cozinha) é formado principalmente por:', 'propano e butano', 'metano e etano', 'pentano e hexano', 'gasolina e querosene'],
  ['tf', 'g06', 'medium', 'O petróleo é um recurso não renovável em escala humana.', true, 'Forma-se ao longo de milhões de anos.'],
  ['mc4', 'g07', 'medium', 'A octanagem da gasolina indica:', 'a resistência à batida de pino (detonação)', 'a cor do combustível', 'a densidade', 'o ponto de congelamento'],
  ['tf', 'g08', 'medium', 'Derivados do petróleo entram em plásticos, sintéticos, cosméticos e medicamentos.', true, 'Petroquímica: base de milhares de produtos.'],
  ['mc4', 'g09', 'hard', 'O asfalto (betume) é a fração:', 'mais pesada, de maior ponto de ebulição', 'mais leve', 'gasosa', 'de cor clara'],
  ['tf', 'g10', 'hard', 'O reforming catalítico aumenta a octanagem da gasolina.', true, 'Reorganiza moléculas lineares em ramificadas e aromáticas.'],
]);

export default gen;