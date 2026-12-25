---
skill: mat27-sistemas-de-equacoes-diferenciais
title: "Sistemas de equações diferenciais"
---

Um sistema de equações diferenciais envolve várias funções desconhecidas e suas derivadas, geralmente escrito na forma matricial $\mathbf{x}' = A\mathbf{x}$, onde $\mathbf{x} = (x_1, \dots, x_n)$ é o vetor de estado e $A$ é uma matriz de coeficientes constantes. As soluções se constroem a partir dos autovalores e autovetores de $A$.

### Contexto

Sistemas modelam populações interagentes (predador-presa), circuitos acoplados, mecanismos com vários graus de liberdade. Cada equação do sistema descreve uma variável de estado, e a matriz $A$ codifica como cada variável influencia as outras. O comportamento de longo prazo (decrescimento, crescimento, oscilação, sela) é determinado pelos autovalores de $A$.

### Notação

- $\mathbf{x}' = A\mathbf{x}$: sistema linear homogêneo de primeira ordem com coeficientes constantes.
- Autovalor $\lambda$ e autovetor $\mathbf{v}$: $A\mathbf{v} = \lambda\mathbf{v}$.
- Solução associada a um autovalor: $\mathbf{x}(t) = e^{\lambda t}\mathbf{v}$.
- Solução geral: combinação linear das soluções associadas a cada autovalor (princípio da superposição).
- Matriz exponencial: $\mathbf{x}(t) = e^{At}\mathbf{x}(0)$, análoga à solução escalar $y = e^{kt}y(0)$.
- Estabilidade: autovalores com parte real negativa dão soluções que decaem para zero (equilíbrio estável).

### Exemplo resolvido passo a passo

Considere o sistema diagonal
$$
x_1' = -x_1, \qquad x_2' = -3x_2,
$$
cuja matriz é $A = \begin{pmatrix} -1 & 0 \\ 0 & -3 \end{pmatrix}$, com autovalores $-1$ e $-3$.

1. Como as equações são independentes, resolva cada uma separadamente.
2. Para $x_1' = -x_1$: solução $x_1(t) = C_1e^{-t}$.
3. Para $x_2' = -3x_2$: solução $x_2(t) = C_2e^{-3t}$.
4. Solução geral do sistema:
   $$
   \mathbf{x}(t) = \begin{pmatrix} C_1e^{-t} \\ C_2e^{-3t} \end{pmatrix}.
   $$
5. Como ambos os autovalores são negativos ($-1$ e $-3$), $e^{-t} \to 0$ e $e^{-3t} \to 0$ quando $t \to \infty$: toda solução decai para a origem. O equilíbrio $\mathbf{x} = \mathbf{0}$ é assintoticamente estável.

### Erros comuns

- **Esquecer que cada autovalor gera uma direção própria.** A solução é uma combinação, não uma única exponencial.
- **Confundir autovalor negativo com instabilidade.** Parte real negativa implica decaimento (estabilidade); parte real positiva, crescimento (instabilidade).
- **Achar que autovalor zero faz a solução crescer.** $e^{0\cdot t} = 1$: a direção correspondente é constante (não decai nem cresce).
- **Esquecer a condição inicial do vetor.** $\mathbf{x}(0)$ determina as constantes $C_1, C_2$.

### Ligação com os pré-requisitos

Requisita equações homogêneas (204): princípio da superposição e espaço vetorial de soluções. Pressupõe noções de álgebra linear (autovalores, autovetores, matriz). Aqui o estado é um vetor e a solução usa a matriz exponencial, preparando a transformada de Laplace (302) e a análise de estabilidade em sistemas dinâmicos (307).
