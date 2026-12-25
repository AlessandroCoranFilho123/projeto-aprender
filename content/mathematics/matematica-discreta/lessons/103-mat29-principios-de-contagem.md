---
skill: mat29-principios-de-contagem
title: "Princípios de contagem"
---

Os **princípios de contagem** são regras fundamentais para contar o número de maneiras de realizar tarefas compostas por etapas, sem precisar listar todas as possibilidades um a um. São a base da análise combinatória e da probabilidade discreta.

### Notação

- **Princípio multiplicativo**: se uma tarefa tem $k$ etapas independentes, com $n_1$ opções na etapa 1, $n_2$ na etapa 2, ..., $n_k$ na etapa $k$, o número total de maneiras é $n_1 \times n_2 \times \dots \times n_k$.
- **Princípio aditivo**: se uma tarefa pode ser feita de $n_1$ maneiras mutuamente exclusivas ou de $n_2$ maneiras mutuamente exclusivas, o total é $n_1 + n_2$ (casos que não se sobrepõem somam).
- Permutação de $n$ elementos distintos: $n!$ ordens diferentes.
- Arranjo de $n$ elementos tomados $r$ a $r$: $P(n,r) = \frac{n!}{(n-r)!}$ (ordem importa, sem repetição).
- Combinação de $n$ elementos tomados $r$ a $r$: $C(n,r) = \binom{n}{r} = \frac{n!}{r!(n-r)!}$ (ordem não importa).

### Exemplo passo a passo

De quantas maneiras 3 camisas e 4 calças formam conjuntos (uma peça de cada)?

1. Escolha da camisa: 3 opções.
2. Escolha da calça: 4 opções.
3. As escolhas são independentes (qualquer camisa combina com qualquer calça).
4. Pelo princípio multiplicativo: $3 \times 4 = 12$ conjuntos distintos.

Outro exemplo (princípio aditivo): quantas maneiras de escolher um número ímpar ou um número menor que 3 dentre $\{1,2,3,4,5\}$?
- Ímpares: $\{1,3,5\}$ (3 opções).
- Menores que 3: $\{1,2\}$ (2 opções).
- Interseção (ímpar e menor que 3): $\{1\}$ (1 opção, contado duas vezes).
- Total: $3 + 2 - 1 = 4$ (os números são $\{1,2,3,5\}$).

### Erros comuns

- Aplicar o princípio multiplicativo a etapas que não são independentes (a escolha de uma afeta as opções da próxima): aí entra o arranjo, não o produto direto.
- Usar o princípio aditivo em casos que se sobrepõem, contando a interseção duas vezes: usar inclusão-exclusão ($n_1 + n_2 - n_1 \cap n_2$).
- Confundir arranjo (ordem importa) com combinação (ordem não importa): $P(5,2) = 20$, mas $C(5,2) = 10$.
- Esquecer que com repetição permitida cada etapa tem todas as opções disponíveis (ex.: código de 3 dígitos com 10 dígitos: $10 \times 10 \times 10 = 1000$).

### Conexões

Pré-requisito: Relações e funções discretas (mat29-relacoes-e-funcoes-discretas), que introduz injeções, bijeções e contagem de funções. É requisito de Teoria dos grafos (mat29-teoria-dos-grafos), usado para contar arestas de grafos completos.

---

> **Nota de consistência:** esta lição foi reescrita com conteúdo próprio do skill (princípio multiplicativo, princípio aditivo, permutação, arranjo, combinação), substituindo o boilerplate genérico que aparecia em todas as 13 lições do tema.
