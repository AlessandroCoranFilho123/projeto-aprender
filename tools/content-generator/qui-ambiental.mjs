// Gerador de questões do tema Química Ambiental (7 skills, 70 questões).
// Todo gabarito é conceitual; uso:
//   node tools/content-generator/run.mjs tools/content-generator/qui-ambiental.mjs content/chemistry/quimica-ambiental/questions/questoes.yml --write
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

add('qui-poluicao-atmosferica', [
  ['mc4', 'g01', 'easy', 'São poluentes atmosféricos típicos:', 'CO, óxidos de nitrogênio e enxofre, material particulado', 'oxigênio e nitrogênio', 'hélio e argônio', 'vapor de água puro'],
  ['tf', 'g02', 'easy', 'A chuva ácida se forma a partir de SO₂ e NOx, que geram ácidos na atmosfera.', true, 'H₂SO₄ e HNO₃ retornam com a chuva.'],
  ['mc4', 'g03', 'easy', 'Principais fontes de poluição do ar nas cidades:', 'frota de veículos e indústrias', 'florestas intocadas', 'oceanos', 'geiseres'],
  ['tf', 'g04', 'medium', 'A inversão térmica prende os poluentes perto do solo e agrava a poluição.', true, 'Sem convecção, o ar poluído não se dispersa.'],
  ['mc4', 'g05', 'medium', 'O smog fotoquímico se forma pela ação da luz solar sobre:', 'óxidos de nitrogênio e compostos orgânicos voláteis', 'CO₂ e água', 'metano e hélio', 'sal e poeira'],
  ['tf', 'g06', 'medium', 'O monóxido de carbono é tóxico porque se liga à hemoglobina com grande afinidade.', true, 'Ele impede o transporte de O₂ no sangue.'],
  ['mc4', 'g07', 'medium', 'Os CFCs eram problemáticos porque:', 'degradavam a camada de ozônio', 'aqueciam o solo', 'engordavam os rios', 'radicalizavam o ar'],
  ['tf', 'g08', 'medium', 'O Protocolo de Montreal restringiu a produção de CFCs.', true, 'A camada de ozônio mostra sinais de recuperação.'],
  ['mc4', 'g09', 'hard', 'Os principais gases de efeito estufa são:', 'CO₂, CH₄ e N₂O', 'O₂ e N₂', 'He e Ar', 'CO e SO₂'],
  ['tf', 'g10', 'hard', 'As partículas finas (PM2.5) alcançam os alvéolos e atravessam para o sangue.', true, 'Por isso se associam a doenças respiratórias e cardíacas.'],
]);

add('qui-poluicao-da-agua', [
  ['mc4', 'g01', 'easy', 'A eutrofização é causada pelo excesso de:', 'nutrientes (nitrogênio e fósforo) na água', 'areia', 'sal de cozinha', 'oxigênio dissolvido'],
  ['tf', 'g02', 'easy', 'A decomposição de matéria orgânica na água consome oxigênio dissolvido.', true, 'Águas muito orgânicas ficam sem O₂ para os peixes.'],
  ['mc4', 'g03', 'easy', 'O tratamento convencional de água inclui:', 'coagulação, sedimentação, filtração e desinfecção', 'apenas coar', 'apenas ferver', 'adicionar corante'],
  ['tf', 'g04', 'easy', 'A cloração é usada para desinfectar a água tratada.', true, 'Ela elimina microrganismos patogênicos.'],
  ['mc4', 'g05', 'medium', 'A poluição térmica é prejudicial porque:', 'águas mais quentes dissolvem menos oxigênio', 'esquenta os peixes', 'aumenta a densidade', 'reduz a pressão'],
  ['tf', 'g06', 'medium', 'Metais pesados bioacumulam e biomagnificam na cadeia alimentar.', true, 'Predadores de topo concentram maiores doses.'],
  ['mc4', 'g07', 'medium', 'A doença de Minamata foi causada por intoxicação crônica com:', 'mercúrio', 'chumbo', 'arsênio', 'flúor'],
  ['tf', 'g08', 'medium', 'Esgoto tratado reduz doenças de veiculação hídrica.', true, 'Menos patógenos chegam aos rios e mananciais.'],
  ['mc4', 'g09', 'hard', 'Óleos derramados no mar são danosos porque:', 'formam um filme que dificulta a troca de gases', 'aumentam o sal', 'resfriam a água', 'alimentam os peixes'],
  ['tf', 'g10', 'hard', 'A BOD mede o oxigênio consumido por microrganismos ao decompor matéria orgânica.', true, 'BOD alta indica água muito poluída.'],
]);

add('qui-contaminacao-do-solo', [
  ['mc4', 'g01', 'medium', 'São fontes de contaminação do solo:', 'vazamentos industriais, agrotóxicos e despejos irregulares', 'chuva ácida leve apenas', 'florestas', 'rios limpos'],
  ['tf', 'g02', 'medium', 'A fitorremediação usa plantas para remover ou estabilizar poluentes do solo.', true, 'Plantas acumuladoras retiram metais do solo.'],
  ['mc4', 'g03', 'medium', 'A biorremediação utiliza:', 'microrganismos para degradar poluentes', 'cal e fertilizantes', 'herbicidas', 'apenas escavação'],
  ['tf', 'g04', 'medium', 'Metais pesados persistem no solo e não são degradados.', true, 'Apenas se deslocam ou se transformam quimicamente.'],
  ['mc4', 'g05', 'medium', 'Aterros sanitários modernos usam:', 'impermeabilização e captação de chorume', 'apenas terra', 'água corrente', 'fogo contínuo'],
  ['tf', 'g06', 'medium', 'O chorume dos aterros pode contaminar o lençol freático.', true, 'Por isso o fundo é impermeabilizado.'],
  ['mc4', 'g07', 'medium', 'A chuva ácida no solo:', 'acidifica o solo e lixivia nutrientes', 'aduba as plantas', 'aumenta a matéria orgânica', 'fixa o carbono'],
  ['tf', 'g08', 'medium', 'Áreas contaminadas por atividades industriais antigas são chamadas brownfields.', true, 'Requerem remediação antes de novo uso.'],
  ['mc4', 'g09', 'hard', 'Entre as técnicas de remediação de solo está:', 'a remoção do solo contaminado', 'adição de mais tinta', 'ignorar o problema', 'cobrir com asfalto apenas'],
  ['tf', 'g10', 'hard', 'O uso correto de agrotóxicos (dose, época e equipamento) reduz a contaminação do solo.', true, 'Segurança agrícola e ambiental andam juntas.'],
]);

add('qui-residuos-solidos', [
  ['mc4', 'g01', 'easy', 'Os três Rs da gestão de resíduos são:', 'reduzir, reutilizar e reciclar', 'recusar, remover e registrar', 'retirar, repostar e revender', 'queimar, enterrar e exportar'],
  ['tf', 'g02', 'easy', 'A coleta seletiva separa os recicláveis na origem.', true, 'Papel, plástico, metal e vidro em recipientes adequados.'],
  ['mc4', 'g03', 'easy', 'Resíduos orgânicos de cozinha e jardim podem virar:', 'composto (adubo)', 'plástico', 'vidro', 'combustível nuclear'],
  ['tf', 'g04', 'medium', 'Pilhas, medicamentos e eletrônicos são resíduos perigosos e não vão ao lixo comum.', true, 'Contêm metais tóxicos e pedem destinação especial.'],
  ['mc4', 'g05', 'medium', 'A logística reversa obriga:', 'fabricantes a recolher produtos e embalagens após o uso', 'o consumidor a pagar mais', 'os municípios a queimar resíduos', 'as indústrias a parar'],
  ['tf', 'g06', 'medium', 'Lixo eletrônico contém chumbo, mercúrio e cádmio.', true, 'Também metais preciosos: a mineração urbana vale a pena.'],
  ['mc4', 'g07', 'medium', 'A incineração com controle de emissões pode:', 'reduzir volume e recuperar energia', 'eliminar todos os resíduos', 'aumentar a poluição sem controle', 'produzir água'],
  ['tf', 'g08', 'medium', 'Aterro sanitário é a destinação final para resíduos não recicláveis.', true, 'Com impermeabilização e controle de chorume e gases.'],
  ['mc4', 'g09', 'hard', 'A compostagem transforma resíduos orgânicos em:', 'adubo (húmus)', 'plástico', 'vidro', 'metal'],
  ['tf', 'g10', 'hard', 'Reduzir o consumo é o primeiro passo da gestão de resíduos.', true, 'Menos resíduo gerado é menos resíduo a tratar.'],
]);

add('qui-agrotoxicos', [
  ['mc4', 'g01', 'easy', 'Agrotóxicos incluem:', 'inseticidas, herbicidas e fungicidas', 'apenas fertilizantes', 'apenas antibióticos', 'apenas vacinas'],
  ['tf', 'g02', 'easy', 'O bioacúmulo de agrotóxicos aumenta ao longo da cadeia alimentar.', true, 'Predadores concentram maiores doses (ex.: DDT em aves).'],
  ['mc4', 'g03', 'easy', 'O DDT foi restringido mundialmente porque:', 'bioacumulava e afinava as cascas de ovos de aves', 'não funcionava', 'era caro', 'evaporava'],
  ['tf', 'g04', 'medium', 'O manejo integrado de pragas combina práticas para reduzir o uso de agrotóxicos.', true, 'Controle biológico, rotação de culturas e monitoramento.'],
  ['mc4', 'g05', 'medium', 'O Bacillus thuringiensis é usado como:', 'bioagrotóxico microbiano', 'herbicida', 'fertilizante', 'aditivo alimentar'],
  ['tf', 'g06', 'medium', 'Respeitar a dose e o intervalo entre aplicação e colheita é essencial.', true, 'Garante resíduos abaixo dos limites legais.'],
  ['mc4', 'g07', 'medium', 'O intervalo entre aplicação e colheita existe para:', 'garantir a degradação do agrotóxico', 'aumentar as pragas', 'evitar a chuva', 'endurecer a planta'],
  ['tf', 'g08', 'medium', 'Neonicotinoides são questionados pelos efeitos sobre abelhas e polinizadores.', true, 'Vários países impuseram restrições para proteger os polinizadores.'],
  ['mc4', 'g09', 'hard', 'O uso de equipamento de proteção individual (EPI) na aplicação de agrotóxicos serve para:', 'reduzir a exposição do aplicador', 'aumentar a eficácia', 'diminuir o custo', 'acelerar a absorção'],
  ['tf', 'g10', 'hard', 'Agrotóxicos aplicados em excesso atingem rios e lençóis freáticos.', true, 'O excesso lixivia o solo e contamina as águas.'],
]);

add('qui-quimica-verde', [
  ['mc4', 'g01', 'medium', 'A química verde busca:', 'projetar processos e produtos que reduzem ou eliminam substâncias perigosas', 'aumentar a produção a qualquer custo', 'usar mais solventes tóxicos', 'gerar mais resíduos'],
  ['tf', 'g02', 'medium', 'A economia atômica mede quantos átomos dos reagentes vão para o produto.', true, 'Reações com menos subprodutos são mais verdes.'],
  ['mc4', 'g03', 'medium', 'Um princípio da química verde é:', 'prevenir resíduos em vez de tratá-los depois', 'tratar o resíduo no fim', 'queimar tudo', 'enterrar tudo'],
  ['tf', 'g04', 'medium', 'O CO₂ supercrítico pode substituir solventes orgânicos voláteis.', true, 'É atóxico, não inflamável e reaproveitável.'],
  ['mc4', 'g05', 'medium', 'São energias limpas:', 'solar, eólica, hidráulica e biomassa', 'carvão e petróleo', 'diesel e querosene', 'gasolina e GLP'],
  ['tf', 'g06', 'medium', 'Processos catalíticos reduzem resíduos e consumo de energia.', true, 'Catalisadores aceleram de forma seletiva, com menos subprodutos.'],
  ['mc4', 'g07', 'medium', 'São biocombustíveis usados no Brasil:', 'etanol de cana e biodiesel de soja', 'gasolina e GLP', 'diesel mineral', 'querosene de aviação'],
  ['tf', 'g08', 'medium', 'A análise de ciclo de vida avalia impactos da matéria-prima ao descarte.', true, 'Da produção ao destino final do produto.'],
  ['mc4', 'g09', 'hard', 'A química verde valoriza matéria-prima renovável porque:', 'reduz a dependência de recursos fósseis', 'aumenta sempre o custo', 'elimina a necessidade de química', 'torna os produtos tóxicos'],
  ['tf', 'g10', 'hard', 'A prevenção da poluição na fonte é o princípio central da química verde.', true, 'Evitar o resíduo é mais barato e seguro que tratá-lo.'],
]);

add('qui-poluentes-e-saude', [
  ['mc4', 'g01', 'easy', 'A exposição prolongada a material particulado e ozônio está associada a:', 'doenças respiratórias', 'melhora da visão', 'fortalecimento ósseo', 'redução da pressão arterial'],
  ['tf', 'g02', 'easy', 'O chumbo afeta o sistema nervoso, com risco maior para crianças.', true, 'Ele reduz o QI e causa danos de desenvolvimento.'],
  ['mc4', 'g03', 'easy', 'A doença de Minamata está associada ao:', 'mercúrio', 'chumbo', 'arsênio', 'radônio'],
  ['tf', 'g04', 'medium', 'A doença de Itai-itai está associada ao cádmio.', true, 'Causa danos renais e ósseos.'],
  ['mc4', 'g05', 'medium', 'O gás radônio é um poluente radioativo natural que se acumula em:', 'ambientes fechados', 'ar puro', 'água potável', 'solo fértil'],
  ['tf', 'g06', 'medium', 'O arsênio em água de poço pode causar problemas de saúde.', true, 'Regiões com poços contaminados registram intoxicação crônica.'],
  ['mc4', 'g07', 'medium', 'A poluição do ar agrava casos de:', 'asma e alergias respiratórias', 'miopia', 'fraturas ósseas', 'zumbido auditivo apenas'],
  ['tf', 'g08', 'medium', 'Água contaminada com microrganismos causa doenças gastrointestinais.', true, 'Diarreia e cólicas são os quadros mais comuns.'],
  ['mc4', 'g09', 'hard', 'O índice de qualidade do ar serve para:', 'informar a população sobre níveis de poluição', 'medir a temperatura', 'prever o clima', 'controlar o trânsito'],
  ['tf', 'g10', 'hard', 'A exposição crônica é contato prolongado com baixas doses.', true, 'Efeitos à saúde podem surgir ao longo dos anos.'],
]);

export default gen;