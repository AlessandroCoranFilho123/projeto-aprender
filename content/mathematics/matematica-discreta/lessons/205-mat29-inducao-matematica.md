---
skill: mat29-inducao-matematica
title: "Indução matemática"
---

A **indução matemática** é um método de prova que estabelece que uma propriedade $P(n)$ vale para todos os inteiros $n$ a partir de um valor inicial. Funciona como uma fileira de dominós: se o primeiro cai (caso base) e a queda de qualquer um faz o próximo cair (passo indutivo), então todos caem.

### Notação

- $P(n)$: proposição que depende do inteiro $n$.
- **Caso base**: mostra que $P(n_0)$ é verdadeira para o valor inicial $n_0$ (geralmente $n_0 = 0$ ou $n_0 = 1$).
- **Passo indutivo**: assume $P(k)$ verdadeira (hipótese indutiva) para um $k \ge n_0$ arbitrário, e deduz que $P(k+1)$ também é verdadeira.
- Conclusão: $P(n)$ vale para todo $n \ge n_0$.
- Indução forte: no passo indutivo, assume-se que $P$ vale para todos os valores de $n_0$ até $k$ (não apenas para $k$), para provar $P(k+1)$.

### Exemplo passo a passo

Prove que a soma dos primeiros $n$ números pares é $n(n+1)$, ou seja,
$$2 + 4 + \dots + 2n = n(n+1).$$

**Caso base ($n = 1$):** a soma dos primeiros 1 números pares é 2. A fórmula dá $1 \times (1+1) = 2$. Confere.

**Hipótese indutiva:** suponha que, para algum $k \ge 1$,
$$2 + 4 + \dots + 2k = k(k+1).$$

**Passo indutivo:** prove para $k+1$:
$$2 + 4 + \dots + 2k + 2(k+1).$$
Pela hipótese, a parte até $2k$ é $k(k+1)$. Logo a soma é
$$k(k+1) + 2(k+1) = (k+1)(k + 2) = (k+1)((k+1)+1).$$
Que é exatamente a fórmula com $n$ substituído por $k+1$. Pronto: se vale para $k$, vale para $k+1$.

Como o caso base vale e o passo indutivo é válido, a fórmula vale para todo $n \ge 1$.

### Erros comuns

- Esquecer o caso base: sem ele, não há ponto de partida e a prova colapsa.
- Assumir o que quer provar no passo indutivo (usar $P(k+1)$ como verdadeiro): deve-se deduzir $P(k+1)$ a partir de $P(k)$.
- Acreditar que indução serve só para somas: ela prova qualquer propriedade sobre inteiros (divisibilidade, desigualdades, propriedades de estruturas recursivas).
- Usar indução fraca quando é necessária a forte (ex.: propriedades de Fibonacci, onde $a_n$ depende de $a_{n-1}$ e $a_{n-2}$).

### Conexões

Pré-requisito: Aritmética modular (mat29-aritmetica-modular), usada em provas de divisibilidade por indução. É requisito de Algoritmos combinatórios (mat29-algoritmos-combinatorios), que fundamenta a correção de algoritmos recursivos.

---

> **Nota de consistência:** esta lição foi reescrita com conteúdo próprio do skill (caso base, hipótese indutiva, passo indutivo, prova de $2+4+\dots+2n=n(n+1)$), substituindo o boilerplate genérico que aparecia em todas as 13 lições do tema.
