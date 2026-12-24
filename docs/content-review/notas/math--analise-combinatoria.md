# Revisão — mathematics/analise-combinatoria

- Data: 24/12/2026
- Revisor: agente lote 7
- Status: precisa de correções
- Resumo: As 120 questões foram todas recalculadas e estão corretas (permutações com repetição, arranjos, combinações, inclusão-exclusão, gavetas, coeficientes e teorema binomial conferem um a um), com bons distratores e explicações que nomeiam o erro típico. A teoria, porém, é boilerplate: as 12 lições têm o mesmo texto genérico, e lições avançadas não mostram a fórmula/ideia do próprio tópico.

## Achados

| Severidade | Localização (skill/questão + arquivo) | Problema | Sugestão |
|---|---|---|---|
| maior | Todas as 12 lições (lessons/101…305, ex.: `303-mat20-principio-das-gavetas-de-dirichlet.md`, `305-mat20-teorema-binomial.md`) | Boilerplate idêntico entre skills: mesma lista de fórmulas (n!, Pₙ, Aₙₚ, Cₙₚ) e mesmo exemplo (C(5,2)=10) em todas as lições. A lição do princípio das gavetas (303) não menciona o princípio em nenhum momento; a do teorema binomial (305) não enuncia o teorema nem o termo geral; a de coeficientes binomiais (304) não fala do triângulo de Pascal nem da recorrência. Sem exemplos passo a passo do tópico nem erros comuns. | Reescrever cada lição com conteúdo específico: definição, notação, exemplo resolvido passo a passo e erro típico do skill (ex.: gavetas: enunciado "n+1 objetos em n gavetas" + exemplo prático; teorema binomial: $(a+b)^n=\sum_k C(n,k)a^{n-k}b^k$ com exemplo numérico). |
| menor | `mat20-permutacao-simples-g06` e `-g07` (questions/questoes.yml) | Dificuldade "hard" para permutação circular, conteúdo padrão de nível intermediário (skill order_index 202). | Rebaixar para "medium". |
| menor | `mat20-fatorial-g08` (questions/questoes.yml) | Afirmação Verdadeira ("fatorial cresce mais rápido que qualquer exponencial") marcada "hard" num skill básico/intermediário sem a lição ter tratado compartação de crescimento; conceito não ensinado em nenhum lugar da trilha. | Manter, mas incluir o ponto na lição do fatorial ou rebaixar a dificuldade. |
