---
skill: mat21-inducao-matematica
title: "Indução matemática"
---

A indução matemática prova que uma propriedade $P(n)$ vale para todo número natural $n$, comparando-a a uma fila de dominós: derrube o primeiro e garanta que cada um derruba o seguinte.

Neste tópico (nível avançado): demonstrar propriedades válidas para conjuntos de números naturais.

### Princípio da indução

Para provar que $P(n)$ vale para todo $n \in \mathbb{N}$:

1. **Caso base:** mostre que $P(1)$ (ou $P(0)$, conforme a convenção) vale.
2. **Passo indutivo:** assuma que $P(k)$ vale para um $k$ arbitrary (hipótese indutiva) e mostre que $P(k+1)$ vale.

Conclusão: $P(n)$ vale para todo $n \in \mathbb{N}$.

Isso funciona porque os naturais são **bem ordenados**: todo subconjunto não vazio de $\mathbb{N}$ tem um mínimo, então não há "buraco" onde a cadeia possa quebrar.

### Exemplo passo a passo: soma dos primeiros $n$ ímpares

Prove: $1 + 3 + \cdots + (2n - 1) = n^2$.

- **Caso base** ($n = 1$): $1 = 1^2$ ✓.
- **Hipótese indutiva:** suponha $1 + 3 + \cdots + (2k - 1) = k^2$.
- **Passo indutivo:** some o próximo ímpar, $2k + 1$, aos dois lados:
  $$k^2 + (2k + 1) = k^2 + 2k + 1 = (k + 1)^2.$$
  Logo $P(k+1)$ vale.

Pelo princípio da indução, a fórmula vale para todo $n \in \mathbb{N}$.

Confira numericamente: soma dos primeiros 4 ímpares, $1 + 3 + 5 + 7 = 16 = 4^2$ ✓.

### Outro exemplo clássico: $1 + 2 + \cdots + n = \dfrac{n(n+1)}{2}$

- **Caso base** ($n = 1$): $1 = \dfrac{1 \cdot 2}{2} = 1$ ✓.
- **Hipótese indutiva:** suponha $1 + 2 + \cdots + k = \dfrac{k(k+1)}{2}$.
- **Passo indutivo:** some $(k + 1)$:
  $$\frac{k(k+1)}{2} + (k+1) = (k+1)\left(\frac{k}{2} + 1\right) = \frac{(k+1)(k+2)}{2} = \frac{(k+1)\big((k+1)+1\big)}{2}.$$
  Logo $P(k+1)$ vale.

### Erros comuns

- Esquecer o caso base: sem ele, a fila de dominós não começa.
- Assumir o que se quer provar dentro do passo indutivo (o passo deve deduzir $P(k+1)$ a partir de $P(k)$, não afirmar $P(k+1)$ de saída).
- Usar indução em conjunto não bem ordenado (por exemplo, $\mathbb{R}$ não funciona com esse princípio direto).
- Errar o índice: provar $P(k) \Rightarrow P(k+1)$; pular etapas (como $P(k) \Rightarrow P(k+2)$) exige ajustar a base.

### Conexão

A indução é um dos métodos de demonstração (lição anterior) e é essencial para propriedades sobre números naturais, sequências e recursão.
