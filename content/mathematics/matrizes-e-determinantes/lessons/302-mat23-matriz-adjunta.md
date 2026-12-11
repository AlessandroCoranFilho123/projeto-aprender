---
skill: mat23-matriz-adjunta
title: "Matriz adjunta"
---

## Objetivo

Ao final desta lição, você será capaz de calcular matrizes adjuntas e utilizá-las na obtenção de inversas.

## Teoria

Matrizes organizam números em linhas e colunas e representam transformações lineares. Operações matriciais e determinantes sintetizam sistemas e mudanças de base.

No nível avançado, espera-se que você conecte o tópico a definições mais gerais, analise casos-limite e explique o raciocínio com precisão.

**Neste tópico:** calcular matrizes adjuntas e utilizá-las na obtenção de inversas.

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

- **Pré-requisito:** Matriz inversa
- **Próximo passo:** Autovalores e autovetores

## Resumo

- Matriz adjunta faz parte de Matrizes e determinantes — estruturas numéricas organizadas.
- O objetivo principal é calcular matrizes adjuntas e utilizá-las na obtenção de inversas.
- Antes dele, revise **Matriz inversa**.
- Depois, siga para **Autovalores e autovetores**.
