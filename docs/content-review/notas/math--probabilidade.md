# Revisão — mathematics/probabilidade

- Data: 24/12/2026
- Revisor: agente lote 7
- Status: precisa de correções
- Resumo: As 160 questões estão consistentes: todas as respostas recalculadas conferem (inclusive Bayes, binomial, Poisson e exponencial), os distratores são plausíveis e o LaTeX é válido. A teoria, porém, é o ponto fraco: as 16 lições são o mesmo boilerplate genérico copiado entre skills, sem conteúdo específico do tópico — inclusive nos skills avançados (Poisson, exponencial, processos estocásticos), que não apresentam nenhuma fórmula do próprio assunto.

## Achados

| Severidade | Localização (skill/questão + arquivo) | Problema | Sugestão |
|---|---|---|---|
| maior | Todas as 16 lições (lessons/101…308, ex.: `306-mat19-distribuicao-de-poisson.md`, `308-mat19-processos-estocasticos.md`) | Boilerplate idêntico entre skills: mesmo bloco "Conceitos essenciais"/"Fórmulas e propriedades" (espaço amostral, união, condicional, Bayes) e mesmo exemplo ("número par em um dado") em todas. Skills de 301–308 não têm NENHUMA teoria do próprio tópico: não há fórmula binomial, distribuição de Poisson, parâmetro λ, média 1/λ, variância nem Markov em suas lições. Não ensina quem vê o tema pela primeira vez. | Reescrever cada lição com conteúdo específico do skill: contexto → notação → exemplo passo a passo → erros comuns, com as fórmulas do tópico (ex.: Poisson: $P(X=k)=e^{-\lambda}\lambda^k/k!$) e conexão com os pré-requisitos. |
| menor | `mat19-variancia-e-desvio-padrao-probabilisticos-g02` e `-g06` (questions/questoes.yml) | Dificuldade "hard" para cálculo trivial de variância de variável com dois valores equiprováveis ((1+1)/2 = 1). | Rebaixar para "easy"/"medium" ou usar casos com probabilidades desiguais para justificar "hard". |
| menor | `mat19-esperanca-matematica-g08`, `mat19-distribuicao-binomial-g06`, `mat19-distribuicao-exponencial-g02` (questions/questoes.yml) | Itens "easy" com conteúdo trivial dentro de skills avançados (order_index ≥ 301), destoando do nível esperado. | Manter alguns itens de aquecimento, mas equilibrar a distribuição de dificuldade do skill (majoritariamente medium/hard). |
