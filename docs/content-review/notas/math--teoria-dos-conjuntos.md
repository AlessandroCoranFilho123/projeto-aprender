# Revisão — mathematics/teoria-dos-conjuntos

- Data: 24/12/2026
- Revisor: agente lote 8
- Status: precisa de correções
- Resumo: As 130 questões estão matematicamente corretas (todas as respostas e explicações numéricas conferidas; estrutura íntegra, 10 questões por skill, sem ids duplicados nem alternativas órfãs). O problema central é a teoria: as 13 lições são o mesmo boilerplate gerado por template — só título, nível e a linha "Neste tópico" variam — e não ensinam nenhum skill específico. Há também desalinhamento entre o skill "Relações matemáticas" (avançado, reflexividade/simetria/transitividade) e suas questões, que cobram só igualdade/inclusão/pertença de nível básico.

## Achados

| Severidade | Localização (skill/questão + arquivo) | Problema | Sugestão |
|---|---|---|---|
| maior | Todas as 13 lições (lessons/101-mat22-conceito-de-conjuntos.md … 306-mat22-conjuntos-infinitos.md) | Boilerplate idêntico: mesmo parágrafo de abertura, mesmos 5 "Conceitos essenciais" genéricos, mesmas "Fórmulas e propriedades" (união, interseção, produto cartesiano, conjunto das partes) e o mesmo exemplo (A={1,2,3}, B={3,4}) em todas as lições — inclusive em Subconjuntos, Diferença, Complementar, Conjuntos numéricos, Relações, Equivalência, Cardinalidade e Infinitos. Não há contexto → notação → exemplo passo a passo → erros comuns por skill, nem conexão com pré-requisitos; lições avançadas (301–306) têm o mesmo conteúdo básico das lições 101–103. | Reescrever cada lição com conteúdo específico do skill: definição notada, exemplo passo a passo com resultado final, erros comuns (ex.: ∈ vs ⊆; ∅ ⊆ A; 2ⁿ subsets) e remissão aos pré-requisitos declarados. |
| maior | mat22-relacoes-matematicas — questões g01–g10 (questions/questoes.yml) | Skill declarado como avançado (order 303) com descrição "relações binárias, reflexividade, simetria e transitividade", mas nenhuma das 10 questões trata de propriedades de relações binárias; cobrem igualdade de conjuntos, inclusão, pertença e disjunção (conteúdo dos skills 101/103), na maioria em easy/medium. | Substituir/reformular as questões para avaliar reflexividade, simetria, transitividade e classificação de relações, em coerência com o nível avançado e a descrição do skill. |
| menor | mat22-conceito-de-conjuntos-g10 (questions/questoes.yml) | A explicação diz "Só a primeira tem critério objetivo…", mas a alternativa correta ("o conjunto dos vetores do plano") é a terceira da lista; a referência posicional engana. | Reescrever a explicação citando o conteúdo da alternativa ("só 'os vetores do plano' tem critério objetivo…"). |
| menor | mat22-subconjuntos-g08 e mat22-conjunto-das-partes-g06 (questions/questoes.yml) | Questões praticamente duplicadas ("quantos subsets tem ∅" e "quantos elementos tem P(∅)", mesma resposta 1), ambas marcadas hard apesar de ser fato básico. | Diferenciar uma das questões (ex.: contar subsets de {a,b,c} ou de um conjunto com 4 elementos) e rever o rótulo de dificuldade. |
| menor | mat22-diferenca-de-conjuntos-g09 (questions/questoes.yml) | Introduz diferença simétrica (A Δ B), conceito ausente da descrição do skill e das lições (que são boilerplate); a questão em si está correta. | Ou incluir diferença simétrica no skill/lixão correspondente, ou mover a questão para um skill onde o conceito seja pré-requisito declarado. |

## Correções aplicadas

### Lições reescritas (13/13 — todas eram boilerplate)
Todas as lições do tema foram reescritas com conteúdo específico de cada skill, seguindo o padrão contexto → notação → exemplo passo a passo → erros comuns, com profundidade compatível ao nível (101–103 básico, 201–204 intermediário, 301–306 avançado), LaTeX válido (KaTeX estrito), pt-BR, front matter (`skill:`, `title:`) e nomes de arquivo preservados, sem duplicar o título em H1:

- 101-conceito-de-conjuntos, 102-representacao-de-conjuntos, 103-subconjuntos (básico)
- 201-uniao-e-intersecao, 202-diferenca-de-conjuntos, 203-complementar-de-conjuntos, 204-conjuntos-numericos (intermediário)
- 301-conjunto-das-partes, 302-produto-cartesiano, 303-relacoes-matematicas, 304-relacoes-de-equivalencia, 305-cardinalidade, 306-conjuntos-infinitos (avançado)

A lição 202 (diferença de conjuntos) passou a ensinar também diferença simétrica (A Δ B), encerrando o desalinhamento com a questão g09 desse skill.

### Questões corrigidas (questions/questoes.yml)
- mat22-conceito-de-conjuntos-g10: explicação reescrita citando "o conjunto dos vetores do plano" (alternativa correta, 3ª da lista), removendo referência posicional enganosa ("Só a primeira...").
- mat22-subconjuntos-g08: diferenciada de "subsets de ∅" para "subsets de {a,b, c} = 8"; dificuldade hard → medium (não é fato básico duplicado).
- mat22-conjunto-das-partes-g06: dificuldade hard → easy (P(∅) = 1 é fato básico).
- mat22-diferenca-de-conjuntos-g09: mantida; agora coerente pois a lição 202 ensina diferença simétrica.
- mat22-relacoes-matematicas-g01 a g10: substituídas pelas 10 questões avaliando relações binárias, reflexividade, simetria, transitividade e classificação de relações (equivalência), coerentes com o skill avançado (order 303) e sua descrição.

### Preservados (não alterados)
Ids de skills, order_index, prerequisites, resources, ids de questões (exatamente 10 por skill, 130 total), tipos de questão, nomes de arquivo, front matter das lições e arquivos de outros temas. Não foram tocados docs/CONTENT-REVIEW.md nem notas de outros temas.

### Pendentes
Nenhum. Todos os achados da nota (1 maior de lições boilerplate, 1 maior de relações, 4 menores de questões) foram corrigidos. Gates verdes: analyze-questions 0 erros, duplicates 0 pares, content-math.test (KaTeX estrito) 18.859 testes OK.
