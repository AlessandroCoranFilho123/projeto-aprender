# Revisão — mathematics/algebra

- Data: 24/12/2026
- Revisor: agente lote 3
- Status: precisa de correções
- Resumo: As 130 questões (10 por skill) estão consistentes: todas as respostas foram recalculadas e conferem, os distratores são plausíveis, o LaTeX é válido e os ids/front matter estão coerentes. A teoria, porém, é o ponto fraco: as 13 lições são o mesmo boilerplate genérico copiado entre skills (mesmos "Conceitos essenciais", mesmas fórmulas de produtos notáveis e mesmo exemplo $3x+2x-4+5=5x+1$ em 11 delas), sem exemplo passo a passo nem erros comuns. Skills avançados (frações, radicais, identidades, manipulação) não apresentam nenhuma fórmula do próprio tópico.

## Achados

| Severidade | Localização (skill/questão + arquivo) | Problema | Sugestão |
|---|---|---|---|
| maior | Todas as 13 lições (lessons/101…304, ex.: `101-mat07-introducao-a-algebra.md`, `302-mat07-radicais-algebricos.md`, `304-mat07-manipulacao-algebrica-avancada.md`) | Boilerplate idêntico entre skills: mesmo parágrafo de abertura, mesmo bloco "Conceitos essenciais" (mencionando produtos notáveis/fatoração já na lição "Introdução à álgebra") e mesma lista de fórmulas (quadrado da soma/diferença e diferença de quadrados) em todas, inclusive em Radicais, Identidades e Manipulação avançada — sem regra de radicais, de expoentes ou de frações algébricas. Exemplo único e trivial ($3x+2x-4+5=5x+1$) repetido em 11 lições; não há notação, exemplo passo a passo nem erros comuns. Não ensina quem vê o tópico pela primeira vez. | Reescrever cada lição com conteúdo específico do skill: contexto → notação → exemplo passo a passo → erros comuns, com as fórmulas do tópico (ex.: radicais: $\sqrt{a}\cdot\sqrt{b}=\sqrt{ab}$, $\sqrt[n]{a^m}=a^{m/n}$; frações: simplificação e operações) e conexão explícita com os pré-requisitos. |
| menor | `204-mat07-produtos-notaveis.md` e `205-mat07-fatoracao-algebrica.md` (lessons/) | Duplicação de conteúdo: em 204 o primeiro bullet de "Fórmulas e propriedades" repete os três bullets seguintes; em 205 o primeiro bullet ("Fator comum, agrupamento, diferença de quadrados e trinômio quadrado perfeito") sobrepõe o bullet "Fator comum: $ab+ac=a(b+c)$". Além disso, as lições básicas 101–104 apresentam produtos notáveis e fatoração (conteúdo dos skills 204–205) como se já fossem conhecidos. | Remover as duplicações e ajustar a lista de fórmulas de cada lição ao escopo do skill (básico sem produtos notáveis). |
| menor | `mat07-identidades-algebricas-g09` (questions/questoes.yml) | Afirmação "Para todo n, vale $(a\cdot b)^n = a^n \cdot b^n$" sem domínio de n nem condições: para expoente negativo é necessário $a,b\ne0$ (com $a=0$ e $n<0$ a identidade falha). | Precisar o enunciado: "para todo expoente natural n" ou "para todo inteiro n, com $a,b\ne0$". |
| menor | `mat07-polinomios-g04` (questions/questoes.yml) | Explicação confusa: "\"nômio\" = termo/parte do nome" não é uma etimologia correta nem ajuda quem está vendo o tema pela primeira vez. | Reescrever: "mono = 1 termo, bi = 2 termos, tri = 3 termos; o sufixo indica a quantidade de termos". |
| menor | `mat07-polinomios-g10` (questions/questoes.yml) | Dificuldade "hard" para subtração direta de termos semelhantes: $(x^2+3x)-(x^2-x)=4x$ — conteúdo de skill intermediário resolvido em um passo. | Rebaixar para "medium" ou usar um caso que exija reagrupamento não trivial. |## Correções aplicadas (24/12/2026)

### Lições (achado maior)
- As **13 lições foram reescritas** do zero (`101`…`304`), removendo o boilerplate copiado (mesmo exemplo `3x+2x-4+5=5x+1` em 11 delas). Cada lição agora traz contexto → notação → exemplos passo a passo → erros comuns, com o conteúdo próprio do skill: frações algébricas (condições de existência), radicais, identidades/produtos notáveis e manipulação avançada; lições 101–104 sem antecipar produtos notáveis; duplicações removidas (bullet do quadrado da soma/diferença e fator comum em 204/205). Front matter, nomes de arquivo, ids de skills e pré-requisitos preservados.

### Questões (achados menores)
- `mat07-polinomios-g04`: explicação reescrita — prefixo grego indica a quantidade de termos.
- `mat07-polinomios-g10`: dificuldade `hard` → `medium`.
- `mat07-identidades-algebricas-g09`: enunciado precisado — "expoente natural n ≥ 1 e quaisquer números a e b"; explicação menciona a restrição para expoentes negativos.

### Verificação
- `analyze-questions.mjs`: 0 erros, 130 questões. `content-math.test.ts` (KaTeX estrito) e demais gates executados na consolidação.
- Nenhum id, tipo de questão, order_index ou pré-requisito alterado; 10 questões por skill preservadas.
