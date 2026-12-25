# Revisão — mathematics/matematica-financeira

- Data: 24/12/2026
- Revisor: agente lote 6
- Status: precisa de correções
- Resumo: As 14 lições são o mesmo template boilerplate do tema (mesmas frases e mesmas fórmulas de juros simples/compostos em todas, com o mesmo exemplo de R$ 1000 a 2%), sem teoria específica de cada skill — inclusive nas lições avançadas (TIR, VPL, amortização), onde o exemplo não tem relação com o skill. As 140 questões têm todas respostas aritmeticamente corretas (recalculadas, inclusive com verificação numérica), mas há enunciados numéricos de taxa/TIR sem unidade explícita e uma afirmação V/F imprecisa para n = 1.

## Achados

| Severidade | Localização (skill/questão + arquivo) | Problema | Sugestão |
|---|---|---|---|
| maior | Todas as 14 lições (content/mathematics/matematica-financeira/lessons/*.md) | Boilerplate: seções "Conceitos essenciais"/"Fórmulas e propriedades" idênticas em todas as lições (J=Cit, M=C(1+i)^t, taxa equivalente) e o mesmo exemplo (R$ 1000, 2% ao mês) repetido; a lição 101 (sistema monetário) e a 306 (TIR) não mencionam em nenhum momento o conteúdo dos seus próprios skills. Sem exemplo passo a passo do skill, sem erros comuns, sem conexão com pré-requisitos. | Reescrever cada lição com teoria específica do skill (ex.: TIR: definição, cálculo por tentativa/interpolação, relação com VPL; amortização: montagem de linha SAC/Price), exemplo resolvido passo a passo e erros típicos. |
| maior | mat17-juros-compostos-g06 (questions/questoes.yml, V/F) | "Com taxa positiva, juros compostos rendem mais que juros simples no mesmo prazo" é falso para n = 1 (os dois regimes coincidem); a própria explicação qualifica com "para n ≥ 2", mas o enunciado não. | Reescrever: "para prazo maior que um período de capitalização, juros compostos rendem pelo menos tanto quanto simples (mais, a partir do 2º período)". |
| maior | questões numéricas de taxa sem unidade: mat17-juros-simples-g06, mat17-capital-taxa-tempo-e-montante-g02 e g05, mat17-taxas-proporcionais-e-equivalentes-g01, g05 e g08, mat17-taxa-interna-de-retorno-tir-g01, g04, g07 e g10 (questions/questoes.yml) | Enunciados pedem "qual foi a taxa?"/"qual é a TIR? (responda apenas com o número)" sem dizer se a resposta é em porcento ou em decimal; o gabarito exige o valor em porcento (ex.: 10, não 0,10), o que torna a resposta ambígua para quem responde 0,1. | Padronizar os enunciados com "em porcento" (como já fazem descontos-e-acrescimos-g08, lucro-e-prejuizo-g05 e inflacao-g07) ou aceitar ambos os formatos. |
| menor | mat17-capital-taxa-tempo-e-montante-g10 (questions/questoes.yml) | Distratores implausíveis/"piada": "a data de nascimento do devedor" e "o horário da assinatura" não são erros típicos de quem estuda o assunto. | Substituir por distratores plausíveis (ex.: "o prazo de carência", "a data do primeiro vencimento"). |
| menor | mat17-series-de-pagamentos (301) e mat17-valor-presente-e-valor-futuro (303) — questões g01–g10 de cada skill | Skills avançados com questões majoritariamente easy/triviais (somar parcelas sem juros); em VPVF, g01/g05 repetem o mesmo cálculo 121 → 100 já usado em series-de-pagamentos-g06, e o conteúdo do skill overlapa juros compostos/capital-taxa (202/203), parecendo reposição de nível em vez de aprofundamento. | Elevar o nível: equivalência de múltiplos fluxos, data focal, escolha entre regimes; remover ou variar as questões repetidas. |
| menor | mat17-taxa-interna-de-retorno-tir g01, g07 e g10 (questions/questoes.yml) | Três questões são o mesmo cálculo (razão 1,21 = 1,1² → TIR 10%) com números diferentes; repetitivas para um skill avançado. | Variar: prazos ≠ 2, fluxo com mais parcelas, TIR não exata exigindo aproximação/interpolação. |

## Correções aplicadas

**Questões (questions/questoes.yml) — 14 questões tocadas, ids/tipos e 10 questões/skill preservados.**

Maiores:
- mat17-juros-compostos-g06 (V/F): enunciado reescrito para "prazo maior que um período de capitalização ... (mais, a partir do 2º período)"; gabarito mantido `true`, explicação ajustada (n = 1 os regimes coincidem). Verificado: i > 0, n ≥ 2 ⇒ (1+i)ⁿ > 1 + i·n.
- mat17-juros-simples-g06, mat17-capital-taxa-tempo-e-montante-g02 e g05, mat17-taxas-proporcionais-e-equivalentes-g01, g05 e g08, mat17-taxa-interna-de-retorno-tir-g01, g04, g07 e g10: enunciados padronizados com ", em porcento?" (eliminando ambiguidade decimal vs porcento). Gabaritos reconfirmados por cálculo (`node -e`): 3, 10, 10, 5, 2, 36, 10, 20, 10, 10.
- mat17-capital-taxa-tempo-e-montante-g10 (MC): distratores "piada" ("data de nascimento do devedor", "horário da assinatura") substituídos por "o prazo de carência" e "a data do primeiro vencimento"; gabarito mantido (b).

Menores (nível/repetição):
- mat17-series-de-pagamentos (301) g01, g03, g06, g08, g10: reescritas para medium, com equivalência de múltiplos fluxos, montante de série com juros, data focal e PV de parcelas com juros (valores recalculados: 200, 220, 200, 200, 400).
- mat17-valor-presente-e-valor-futuro (303) g05, g09: g05 variada (PV de 1.210 em 2 anos a 10% → 1.000) para não repetir series-de-pagamentos-g06; g09 elevada a medium (VF de 600 a 10% por 2 anos → 726).
- mat17-taxa-interna-de-retorno-tir (306) g01, g07, g10: variadas para prazos/valores distintos (g01: 100→133,10 em 3 anos, TIR 10%; g07: 500→720 em 2 anos, TIR 20%; g10: 500→605 em 1 ano, TIR 21%).

**Lições (lessons/*.md) — todas as 14 reescritas com conteúdo próprio do skill:**
101-sistema-monetario, 102-descontos-e-acrescimos, 103-lucro-e-prejuizo, 201-juros-simples, 202-juros-compostos, 203-capital-taxa-tempo-e-montante, 204-taxas-proporcionais-e-equivalentes, 205-inflacao-e-poder-de-compra, 301-series-de-pagamentos, 302-amortizacao, 303-valor-presente-e-valor-futuro, 304-fluxo-de-caixa, 305-valor-presente-liquido-vpl, 306-taxa-interna-de-retorno-tir.
Cada lição segue contexto → notação → exemplo passo a passo → erros comuns, com profundidade compatível ao nível (101–199 básico, 201–299 intermediário, 301+ avançado), LaTeX KaTeX estrito, pt-BR, sem H1 duplicando o título, front matter (`skill:`, `title:`) e nomes de arquivo preservados.

**Não alterados:** ids de skills, order_index, prerequisites, resources, ids de questões, arquivos de outros temas, docs/CONTENT-REVIEW.md e notas de outros temas.

**Gates executados:** analyze-questions.mjs (0 erros), duplicates.mjs --subject matematica-financeira (0 pares duplicados), check-depth.mjs (política de profundidade OK). content-math.test.ts (LaTeX KaTeX) e importador Java `--validate-only` em execução; resultado a confirmar abaixo.

**Itens pendentes:** nenhum achado da nota ficou pendente. Aguardando confirmação dos gates content-math.test.ts e importador --validate-only.
