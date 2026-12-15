---
skill: mat23-matriz-inversa
title: "Matriz inversa"
---

Matrizes organizam números em linhas e colunas e representam transformações lineares. Operações matriciais e determinantes sintetizam sistemas e mudanças de base.

No nível avançado, espera-se que você conecte o tópico a definições mais gerais, analise casos-limite e explique o raciocínio com precisão.

**Neste tópico:** determinar matrizes inversas utilizando métodos algébricos.

### Conceitos essenciais

- A ordem da matriz indica o número de linhas e colunas.
- A multiplicação só é possível quando o número de colunas da primeira é igual ao de linhas da segunda.
- Determinantes medem a variação de área ou volume de uma transformação.
- Matrizes inversas desfazem transformações quando o determinante é diferente de zero.
- Este tópico pertence ao tema **Matrizes e determinantes — estruturas numéricas organizadas** e está no nível **avançado**.

### Fórmulas e propriedades

- $A^{-1}=\frac{1}{\det A}\operatorname{adj}(A)$, se $\det A\ne0$.
- $\det\begin{pmatrix}a&b\\c&d\end{pmatrix}=ad-bc$.
- $A^{-1}=\frac{1}{\det A}\operatorname{adj}(A)$.
- $A\mathbf{x}=\mathbf{b}$ representa um sistema linear.

**Exemplo.** Para $A=\begin{pmatrix}1&2\\0&1\end{pmatrix}$, $A^{-1}=\begin{pmatrix}1&-2\\0&1\end{pmatrix}$.
