# Revisão — mathematics/conjuntos-numericos

- Data: 24/12/2026
- Revisor: agente lote 1
- Status: precisa de correções
- Resumo: As 80 questões estão todas corretas (todas as respostas e explicações conferidas uma a uma, com recálculo numérico quando aplicável) e bem distribuídas por tipo. O problema grave é a teoria: as 8 lições são o mesmo boilerplate idêntico trocando apenas a linha "Neste tópico" e o nível, com fórmulas de números complexos aparecendo na lição de naturais e um exemplo de classificação √2/0,75 na lição de forma polar. Nenhuma lição ensina de fato o conteúdo do seu skill.

## Achados

| Severidade | Localização (skill/questão + arquivo) | Problema | Sugestão |
|---|---|---|---|
| maior | mat02-numeros-naturais — lessons/101-mat02-numeros-naturais.md | Boilerplate genérico idêntico às demais lições do tema: a seção "Fórmulas e propriedades" traz ℚ, forma algébrica z=a+bi, módulo e forma polar — nada sobre ℕ (que é o skill); exemplo classifica √2 e 0,75, fora do skill. Não há definição de ℕ, sucessor/antecessor, nem conexão com o nível básico. | Reescrever: definição de ℕ (convenção 0 ou não), sucessor/antecessor, representação na reta, fechamento (soma sim, subtração não), exemplos e erros comuns. |
| maior | mat02-numeros-inteiros — lessons/102-mat02-numeros-inteiros.md | Mesmo boilerplate; o skill descreve positivos, negativos, zero e reta numérica, mas a lição não menciona ℤ em nenhum lugar (mesmo conteúdo das lições 101 e 201+). | Reescrever: definição de ℤ, oposto e módulo, reta numérica, comparação de negativos, exemplos com temperatura/dívida e erros comuns (−3 > −8). |
| maior | mat02-numeros-racionais — lessons/201-mat02-numeros-racionais.md | Mesmo boilerplate; não trata dízimas periódicas (exatas e periódicas), fração geratriz nem a definição de ℚ como conteúdo do skill. | Reescrever: definição de ℚ, decimais finitos e dízimas, fração geratriz passo a passo, exemplos e erros comuns. |
| maior | mat02-numeros-irracionais — lessons/202-mat02-numeros-irracionais.md | Mesmo boilerplate; o skill cita √2 e π, mas a lição não os usa como exemplos centrais nem explica por que √2 é irracional (ex.: argumento por contradição esboçado). | Reescrever: definição, exemplos clássicos (√2, π), estimativa de √2 entre inteiros, erros comuns (achar todo √ irracional). |
| maior | mat02-numeros-reais — lessons/203-mat02-numeros-reais.md | Mesmo boilerplate; não desenvolve ℝ = ℚ ∪ irracionais nem a ideia de reta real preenchida. | Reescrever: união de conjuntos, reta real, densidade de ℚ e "buracos" em ℚ, exemplos e erros comuns. |
| maior | mat02-numeros-complexos — lessons/301-mat02-numeros-complexos.md | Mesmo boilerplate; tem apenas um exemplo alusivo ((2+3i)+(1−5i)=3−2i, correto), mas não introduz i, parte real/imaginária nem o plano de Argand como ensina o skill. | Reescrever: motivação (x²+1=0), definição de i, Re/Im, plano complexo, exemplos resolvidos e erros comuns. |
| maior | mat02-forma-algebrica-e-polar-dos-complexos — lessons/302-mat02-forma-algebrica-e-polar-dos-complexos.md | Mesmo boilerplate e o exemplo final é "Classifique √2 e 0,75" — nada a ver com forma trigonométrica/polar, que é o skill inteiro (módulo, argumento, conversões). | Reescrever: z=r(cos θ + i sen θ), cálculo de r e θ, conversões algébrica↔polar passo a passo, exemplos e erros comuns. |
| maior | mat02-operacoes-com-numeros-complexos — lessons/303-mat02-operacoes-com-numeros-complexos.md | Mesmo boilerplate; traz apenas a fórmula do produto e o exemplo (1+i)(1−i)=2, sem ensinar soma, subtração, divisão (conjugado) e potências de i. | Reescrever: as cinco operações com exemplos resolvidos (incluindo divisão por conjugado e iⁿ cíclico), erros comuns (esquecer i²=−1). |
| menor | mat02-numeros-naturais-g10 e mat02-numeros-inteiros-g10 — questions/questoes.yml | Dificuldade `hard` em skills básicos (order 101/102) para conteúdo que é conceitual-fácil ("x+5=2 em ℕ"; "−9 > −10"). | Rebaixar para `easy`/`medium` ou trocar por questões realmente desafiadoras do nível. |
| menor | mat02-numeros-racionais-g03 e -g06 — questions/questoes.yml | Questões quase duplicadas: ambas verdadeiro/falso afirmam que dízima periódica é racional (g03 com 0,333... e g06 genérica). | Manter uma; substituir a outra por fração geratriz de dízima composta (ex.: 0,1666...). |
| menor | mat02-forma-algebrica-e-polar-dos-complexos-g10 — questions/questoes.yml | Afirmação "Dois números complexos iguais têm o mesmo módulo e o mesmo argumento" só é verdadeira com argumento definido a menos de 2π (a explicação admite isso, o enunciado não). | Precisar no enunciado ("a menos de voltas completas") ou reformular como "mesma posição no plano". |
| menor | mat02-numeros-inteiros-g05 — questions/questoes.yml | Explicação diz "o sinal vem do número de maior módulo (−8)"; em "3 − 8" o número de maior módulo é 8 (subtraendo); a forma com −8 só aparece reescrevendo 3+(−8), o que não é mostrado. | Ajustar a redação: "reescrevendo 3 − 8 como 3 + (−8), o sinal segue o de −8, que tem maior módulo". |
## Correções aplicadas (24/12/2026)

### Lições (achados maiores)
- As **8 lições foram reescritas** (`101`…`303`): números naturais (ℕ, sucessor/antecessor, fechamento), inteiros (ℤ, oposto, módulo, reta numérica), racionais (fração geratriz, dízimas finitas e periódicas), irracionais (√2, π, irracionalidade), reais (ℚ ∪ irracionais, densidade), complexos (i, Re/Im, plano de Argand-Gauss), forma polar (módulo, argumento, conversões) e operações com complexos (soma, produto, divisão por conjugado, potências de i). As fórmulas de complexos não aparecem mais nas lições de ℕ nem o exemplo √2/0,75 na lição de forma polar. Front matter, nomes de arquivo e ids preservados.

### Questões (achados menores)
- `mat02-numeros-naturais-g10`: dificuldade `hard` → `medium`.
- `mat02-numeros-inteiros-g10`: dificuldade `hard` → `easy`.
- `mat02-numeros-inteiros-g05`: explicação reescrita (reescrever `3−8 = 3+(−8)` antes de citar o sinal do maior módulo).
- `mat02-numeros-racionais-g06`: questão duplicada substituída por "fração geratriz de `0,1666…`" (alternativa correta `1/6`).
- `mat02-forma-algebrica-e-polar-dos-complexos-g10`: enunciado precisado ("argumentos diferem, no máximo, por voltas completas").

### Verificação
- `analyze-questions.mjs`: 0 erros, 80 questões; KaTeX validado por `content-math.test.ts`; `depth-build.mjs --check` OK.
- Nenhum id, tipo de questão ou order_index alterado.
