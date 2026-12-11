---
skill: mat23-autovalores-e-autovetores
title: "Autovalores e autovetores"
---

## Objetivo

Ao final desta lição, você será capaz de determinar valores e vetores associados a transformações lineares.

## Teoria

Matrizes organizam números em linhas e colunas e representam transformações lineares. Operações matriciais e determinantes sintetizam sistemas e mudanças de base.

No nível avançado, espera-se que você conecte o tópico a definições mais gerais, analise casos-limite e explique o raciocínio com precisão.

**Neste tópico:** determinar valores e vetores associados a transformações lineares.

### Conceitos essenciais

- A ordem da matriz indica o número de linhas e colunas.
- A multiplicação só é possível quando o número de colunas da primeira é igual ao de linhas da segunda.
- Determinantes medem a variação de área ou volume de uma transformação.
- Matrizes inversas desfazem transformações quando o determinante é diferente de zero.
- Este tópico pertence ao tema **Matrizes e determinantes — estruturas numéricas organizadas** e está no nível **avançado**.

### Fórmulas e propriedades

- $Av=\lambda v$, com $v\ne0$; $\det(A-\lambda I)=0$.
- $\det\begin{pmatrix}a&b\\c&d\end{pmatrix}=ad-bc$.
- $A^{-1}=\frac{1}{\det A}\operatorname{adj}(A)$.
- $A\mathbf{x}=\mathbf{b}$ representa um sistema linear.

## Como estudar e resolver

1. Verifique as dimensões antes de operar.
2. Para multiplicar, combine linha por coluna.
3. Calcule determinantes e verifique se a matriz é invertível.
4. Interprete o resultado como transformação ou sistema.

## Exemplo

**Exemplo.** $A=\operatorname{diag}(2,3)$ tem autovalores $2$ e $3$.

## Erros comuns

- Multiplicar matrizes na ordem trocada.
- Achar que toda matriz quadrada é invertível.
- Somar matrizes de dimensões diferentes.

## Conexões

- **Pré-requisito:** Matriz adjunta
- **Próximo passo:** Diagonalização de matrizes

## Resumo

- Autovalores e autovetores faz parte de Matrizes e determinantes — estruturas numéricas organizadas.
- O objetivo principal é determinar valores e vetores associados a transformações lineares.
- Antes dele, revise **Matriz adjunta**.
- Depois, siga para **Diagonalização de matrizes**.
