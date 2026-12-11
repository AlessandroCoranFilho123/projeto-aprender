---
skill: mat23-decomposicao-matricial
title: "Decomposição matricial"
---

## Objetivo

Ao final desta lição, você será capaz de estudar decomposições LU, QR e outras fatorações.

## Teoria

Matrizes organizam números em linhas e colunas e representam transformações lineares. Operações matriciais e determinantes sintetizam sistemas e mudanças de base.

No nível avançado, espera-se que você conecte o tópico a definições mais gerais, analise casos-limite e explique o raciocínio com precisão.

**Neste tópico:** estudar decomposições LU, QR e outras fatorações.

### Conceitos essenciais

- A ordem da matriz indica o número de linhas e colunas.
- A multiplicação só é possível quando o número de colunas da primeira é igual ao de linhas da segunda.
- Determinantes medem a variação de área ou volume de uma transformação.
- Matrizes inversas desfazem transformações quando o determinante é diferente de zero.
- Este tópico pertence ao tema **Matrizes e determinantes — estruturas numéricas organizadas** e está no nível **avançado**.

### Fórmulas e propriedades

- $\det\begin{pmatrix}a&b\\c&d\end{pmatrix}=ad-bc$.
- $A^{-1}=\frac{1}{\det A}\operatorname{adj}(A)$.
- $A\mathbf{x}=\mathbf{b}$ representa um sistema linear.

## Como estudar e resolver

1. Verifique as dimensões antes de operar.
2. Para multiplicar, combine linha por coluna.
3. Calcule determinantes e verifique se a matriz é invertível.
4. Interprete o resultado como transformação ou sistema.

## Exemplo

**Exemplo.** Calcule o determinante de $A=\begin{pmatrix}2&3\\1&4\end{pmatrix}$.

$$\det A=2\cdot4-3\cdot1=5.$$

## Erros comuns

- Multiplicar matrizes na ordem trocada.
- Achar que toda matriz quadrada é invertível.
- Somar matrizes de dimensões diferentes.

## Conexões

- **Pré-requisito:** Diagonalização de matrizes
- **Próximo passo:** pratique com questões e revisões.

## Resumo

- Decomposição matricial faz parte de Matrizes e determinantes — estruturas numéricas organizadas.
- O objetivo principal é estudar decomposições LU, QR e outras fatorações.
- Antes dele, revise **Diagonalização de matrizes**.
- Ao terminar, pratique com questões e revise os erros.
