# Revisão — mathematics/estatistica

- Data: 24/12/2026
- Revisor: agente lote 6
- Status: precisa de correções
- Resumo: As 20 lições são o mesmo template boilerplate do tema (mesmas 4 frases de "Conceitos essenciais", mesmas fórmulas de média/variância/z e o mesmo exemplo de média de 4,7,9,10), inclusive nas lições avançadas (testes de hipóteses, regressão múltipla), onde o exemplo não tem relação com o skill. As 200 questões (10 por skill) têm todas respostas corretas (todas recalculadas, variâncias/médias verificadas numericamente), boa qualidade conceptual em inferência/regressão e distratores bem construídos (ex.: interpretação frequenteira correta de IC); restam achados menores de formatação e alinhamento.

## Achados

| Severidade | Localização (skill/questão + arquivo) | Problema | Sugestão |
|---|---|---|---|
| maior | Todas as 20 lições (content/mathematics/estatistica/lessons/*.md) | Boilerplate: as lições 101 (introdução) e 307 (testes de hipóteses), por exemplo, trazem exatamente as mesmas frases, fórmulas (média, variância, desvio, escore z) e o mesmo exemplo de média — nenhuma trata do próprio skill (testes de hipóteses não menciona H0/H1/p-valor em lugar algum). Sem contexto → notação → exemplo passo a passo → erros comuns e sem conexão com pré-requisitos. | Reescrever cada lição com teoria específica do skill (ex.: 307: H0/H1, erros tipo I/II, p-valor, com exemplo resolvido passo a passo), erros típicos e ponte com pré-requisitos; ajustar profundidade ao order_index. |
| menor | mat18-tabelas-estatisticas-g09 e g10 (questions/questoes.yml) | O separador de classe aparece como "⊢" ("a classe 10 ⊢ 25"), caractere provavelmente corrompido (esperava-se "┊" ou "a"/"—"); pode confundir o estudante. | Usar notação clara: "a classe [10, 25]" ou "10 ┊ 25". |
| menor | mat18-graficos-estatisticos-g03 (questions/questoes.yml) | Typo no enunciado: "as barras são desenhadas unas com as outras". | Corrigir para "as barras são desenhadas umas contiguas às outras (sem intervalo)". |
| menor | mat18-assimetria-e-curtose-g10 (questions/questoes.yml) | A questão só pede a média de 1,2,3,4,100; a conexão com o skill (assimetria) existe apenas na explicação — o item em si não avalia assimetria/curtose. | Pedir explicitamente a comparação média × mediana ou classificar a assimetria a partir dos dados. |
| menor | mat18-distribuicoes-de-probabilidade (skill 301, avançado) — questões g01–g10 | Skill de nível avançado com questões majoritariamente easy (discreta × contínua, probabilidade básica de dado/urna); nada de distribuições de probabilidade como tal (binomial/Poisson aplicadas, esperança e variância de VA). | Incluir questões hard de nível avançado (ex.: E[X] e Var de binomial, aplicação de Poisson) ou reposicionar o nível em skills.yml. |
