# Revisão — mathematics/sequencias

- Data: 24/12/2026
- Revisor: agente lote 6
- Status: precisa de correções
- Resumo: As 9 lições são o mesmo template boilerplate copiado entre skills (mesmas seções "Conceitos essenciais"/"Fórmulas e propriedades" e até o mesmo exemplo de PA), sem teoria específica do skill, sem exemplo passo a passo e sem erros comuns — problema maior em todo o tema. As 90 questões (10 por skill) estão todas com respostas e explicações corretas (recalculadas uma a uma), distratores plausíveis e bom uso de V/F; ficam apenas ressalvas de nível e redundância.

## Achados

| Severidade | Localização (skill/questão + arquivo) | Problema | Sugestão |
|---|---|---|---|
| maior | Todas as 9 lições (content/mathematics/sequencias/lessons/*.md) | Boilerplate genérico: as seções "Conceitos essenciais" e "Fórmulas e propriedades" são idênticas em todas as lições do tema (mesmas 4 frases + mesmas fórmulas de PA/PG/série), e o mesmo exemplo (PA 2,5,8 → a10=29) aparece inclusive em lições de recorrência, limites e séries. Não há contexto → notação → exemplo passo a passo → erros comuns, nem conexão com os pré-requisitos declarados; a lição 101 (básico, "identificar regularidades") já traz fórmulas de PG e soma infinita, fora do nível. | Reescrever cada lição com conteúdo específico do skill: definição própria, notação, um exemplo resolvido passo a passo relacionado ao skill, erros típicos e ponte com os pré-requisitos; ajustar a profundidade ao order_index. |
| menor | Lições 201-mat16-progressao-aritmetica-pa.md e 202-mat16-progressao-geometrica-pg.md (linhas 22–24) | Duplicação na lista de fórmulas: a primeira bala traz as fórmulas sem rótulo e as duas seguintes repetem as mesmas fórmulas com rótulos "PA:"/"PG:". | Remover a primeira bala duplicada. |
| menor | mat16-recorrencia (skill 301, avançado) — questões g01–g10 em questions/questoes.yml | Skill de nível avançado com questões apenas de iteração direta de recorrência (easy/medium): nada de forma fechada, equação característica ou comportamento assintótico, incompatível com o nível declarado em skills.yml. | Incluir ao menos 2–3 questões hard de nível avançado (ex.: resolver recorrência de 1ª ordem, Fibonacci e forma fechada) ou reposicionar o nível do skill. |
| menor | mat16-series-numericas g01 e g09 (questions/questoes.yml) | Redundância: g01 (numérica, soma 1+1/2+1/4+... = 2) e g09 (V/F, "converge para 2") testam exatamente a mesma série e o mesmo cálculo. | Trocar uma das duas por outro conteúdo (ex.: condição de convergência aplicada, outra série geométrica). |
