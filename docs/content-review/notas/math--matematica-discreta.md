# Revisão — mathematics/matematica-discreta

- Data: 24/12/2026
- Revisor: agente lote 10
- Status: precisa de correções
- Resumo: As 130 questões foram recalculadas individualmente e todos os gabaritos estão corretos (cardinalidades, contagem, lema do aperto de mãos, árvores, recorrências, aritmética modular, Kruskal/Prim/Dijkstra/Bellman-Ford, número cromático, P/NP/NP-completo), com distratores plausíveis. A teoria, porém, é boilerplate idêntico nas 13 lições: todas trazem os mesmos bullets sobre grafos/árvores/recorrências, as mesmas fórmulas (aperto de mãos, Euler plano, congruências) e o mesmo exemplo de grafo com 4 vértices e 5 arestas; lições de conjuntos, contagem, indução, algoritmos, coloração e complexidade não trazem conteúdo do próprio tópico. Restam achados menores de typo, estilo e dificuldade.

## Achados

| Severidade | Localização (skill/questão + arquivo) | Problema | Sugestão |
|---|---|---|---|
| maior | Todas as 13 lições (lessons/101…305, ex.: `101-mat29-conjuntos-finitos.md`, `305-mat29-teoria-da-complexidade-computacional.md`) | Boilerplate idêntico entre skills: mesmos 4 bullets ("Grafos modelam relações…", "Árvores são…", "Recorrências…", "Aritmética modular…"), mesmas fórmulas ($\sum \deg(v)=2|E|$, $V-E+F=2$, $a\equiv b \pmod n$) e o mesmo exemplo (grafo com 4 vértices e 5 arestas) em todas as lições. Lições não desenvolvem o próprio tópico: 101 (conjuntos finitos) fala só de grafos; 103 (princípios de contagem) não traz princípio multiplicativo/aditivo; 205 (indução) não menciona caso base nem passo indutivo; 305 (complexidade) não enuncia P, NP nem NP-completo. Sem exemplos passo a passo do tópico, erros comuns ou conexão com pré-requisitos. | Reescrever cada lição com conteúdo específico do skill: definição, notação, exemplo resolvido passo a passo e erro típico (ex.: indução: prova de 2+4+…+2n = n(n+1) com base e passo explícitos; complexidade: definições de P, NP e redução polinomial com exemplo). |
| menor | `mat29-arvores-g10` (questions/questoes.yml) | Typo na alternativa b: "o vértice distinguido" (a grafia correta é "distinto"). | Corrigir para "o vértice distinto que serve de origem a todas as hierarquias". |
| menor | `mat29-conjuntos-finitos-g02` (questions/questoes.yml) | Estrangeirismo no enunciado: "Quantos subsets (partes)…" mistura inglês e português. | Usar "Quantos subconjuntos (partes) o conjunto … possui?". |
| menor | `mat29-relacoes-e-funcoes-discretas-g05` (questions/questoes.yml) | Explicação com redação truncada: "Definição mesma: uma imagem só". | Reescrever: "Mesma definição: cada elemento tem exatamente uma imagem". |
| menor | `mat29-relacoes-e-funcoes-discretas-g06` (questions/questoes.yml) | Dificuldade "hard" em skill básico (order_index 102) para contar relações binárias num conjunto de 2 elementos (2⁴ = 16), conceito que a lição (boilerplate de grafos) não ensina. | Manter, mas ensinar relações como subconjuntos de A×B na lição 102 ou rebaixar a dificuldade. |
| menor | `mat29-inducao-matematica-g06` (questions/questoes.yml) | Dificuldade "hard" para a soma geométrica direta 2⁰+2¹+2²+2³+2⁴ = 31, conteúdo simples para um skill intermediário (205). | Rebaixar para "easy"/"medium" ou substituir por exercício que exija de fato o passo indutivo. |

## Correções aplicadas

### Questões (questoes.yml) — 5 correções menores, gabaritos mantidos e conferidos por cálculo
- `mat29-arvores-g10`: corrigido typo "distinguido" → "distinto" na alternativa b. Não houve alteração de gabarito.
- `mat29-conjuntos-finitos-g02`: corrigido estrangeirismo "subsets (partes)" → "subconjuntos (partes)" no enunciado. Gabarito 8 = 2³ conferido.
- `mat29-relacoes-e-funcoes-discretas-g05`: reescrita explicação truncada ("Definição mesma: uma imagem só") → "Mesma definição: cada elemento do domínio tem exatamente uma imagem no contradomínio...". Gabarito true mantido.
- `mat29-relacoes-e-funcoes-discretas-g06`: dificuldade rebaixada de "hard" para "easy" (skill básico 102; contar relações binárias em 2 elementos é 2⁴ = 16, conferido). A lição 102 agora ensina relações como subconjuntos de A×B.
- `mat29-inducao-matematica-g06`: dificuldade rebaixada de "hard" para "easy" (skill intermediário 205; soma 2⁰+...+2⁴ = 31, conferido). Gabaritos e 10 questões por skill preservados.

### Lições (lessons/) — 13 lições reescritas (todas eram boilerplate idêntico)
Todas as 13 lições do tema tinham o mesmo boilerplate (4 bullets genéricos de grafos, fórmulas de aperto de mãos/Euler/congruências, exemplo de grafo com 4 vértices e 5 arestas) sem conteúdo do próprio skill. Cada uma foi reescrita com: contexto, notação, exemplo resolvido passo a passo com resultado explícito, erros comuns e conexões (pré-requisito/próximo skill), respeitando o nível (101–103 básico, 201–205 intermediário, 301–305 avançado). Front matter (`skill:`, `title:`) e nomes de arquivo preservados. Não há H1 duplicando o título. LaTeX válido em KaTeX estrito. pt-BR.
- 101-mat29-conjuntos-finitos.md: cardinalidade, união, interseção, produto cartesiano, conjunto das partes, inclusão-exclusão.
- 102-mat29-relacoes-e-funcoes-discretas.md: relação como subconjunto de A×B, função, injetora/sobrejetora/bijeta, contagem de funções e relações binárias.
- 103-mat29-principios-de-contagem.md: princípio multiplicativo, princípio aditivo, permutação, arranjo, combinação.
- 201-mat29-teoria-dos-grafos.md: vértices/arestas, grau, lema do aperto de mãos, grafo completo, circuito euleriano.
- 202-mat29-arvores.md: árvore conexa acíclica, n−1 arestas, caminho único, floresta, árvore com raiz.
- 203-mat29-recorrencia.md: relação de recorrência, caso base, forma fechada, torre de Hanói.
- 204-mat29-aritmetica-modular.md: módulo, congruência a ≡ b (mod n), Zₙ, aritmética do relógio.
- 205-mat29-inducao-matematica.md: caso base, hipótese indutiva, passo indutivo, prova de 2+4+...+2n = n(n+1), indução forte.
- 301-mat29-algoritmos-combinatorios.md: busca exhaustiva, backtracking, poda, heurística, permutações.
- 302-mat29-grafos-ponderados.md: peso da aresta, árvore geradora mínima, Kruskal, Prim.
- 303-mat29-caminhos-minimos.md: Dijkstra, Bellman-Ford, Floyd-Warshall, BFS, caminho mínimo.
- 304-mat29-coloracao-de-grafos.md: número cromático χ(G), bipartido, clique, ciclo ímpar, teorema das quatro cores.
- 305-mat29-teoria-da-complexidade-computacional.md: P, NP, NP-completo, NP-difícil, redução polinomial, P vs NP.

### Gates executados após a correção
- `node tools/quality/analyze-questions.mjs`: 0 erros editoriais; matematica-discreta completo (13 skills × 10 questões = 130), sem avisos.
- `node tools/quality/duplicates.mjs`: 0 pares de enunciados duplicados.
- `node tools/quality/check-depth.mjs`: OK (matemática cobre básico/intermediário/avançado).
- `npm --prefix frontend test`: 20.113 testes passados, incluindo content-math.test (LaTeX KaTeX estrito).