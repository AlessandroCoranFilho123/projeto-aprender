---
skill: mat30-distribuicao-dos-numeros-primos
title: "Distribuição dos números primos"
---

Os primos são infinitos, mas ficam mais raros à medida que os números crescem. Esta lição estuda como medir essa raridade e quais padrões a distribuição dos primos segue.

No nível avançado, espera-se que você conecte o tópico a definições mais gerais, analise casos-limite e explique o raciocínio com precisão.

**Neste tópico:** estudar padrões e resultados sobre a ocorrência de números primos.

### A função π(n)

Seja $\pi(n)$ o número de primos menores ou iguais a $n$.

Exemplos (conferidos diretamente):

- $\pi(10) = 4$: 2, 3, 5, 7.
- $\pi(20) = 8$: 2, 3, 5, 7, 11, 13, 17, 19.
- $\pi(30) = 10$: 2, 3, 5, 7, 11, 13, 17, 19, 23, 29.
- $\pi(100) = 25$.

### Teorema dos números primos

O teorema dos números primos afirma que

$$
\pi(n) \sim \frac{n}{\ln n},
$$

isto é, $\pi(n)$ cresce aproximadamente como $n / \ln n$. A densidade de primos perto de $n$ é cerca de $1 / \ln n$, que diminui devagar à medida que $n$ cresce.

Consequência: o $n$-ésimo primo $p_n$ cresce aproximadamente como $n \cdot \ln n$.

### Vãos arbitrariamente grandes

Mesmo que primos sejam infinitos, os intervalos entre primos consecutivos podem ser arbitrariamente grandes.

Para qualquer $n$, considere

$$
(n+1)! + 2,\ (n+1)! + 3,\ \dots,\ (n+1)! + (n+1).
$$

Cada termo $(n+1)! + k$, com $2 \le k \le n+1$, é divisível por $k$ (pois $k$ divide $(n+1)!$ e $k$ divide $k$), logo é composto. São $n$ compostos consecutivos, o que garante um vão entre primos consecutivos de tamanho pelo menos $n$.

Exemplo com $n = 3$: $4! + 2 = 26$, $4! + 3 = 27$, $4! + 4 = 28$ são três compostos consecutivos.

### Erros comuns

- Chamar $(n+1)! + 2, \dots, (n+1)! + (n+1)$ de "primos": são precisamente **compostos**, cada um divisível por seu correspondente $k$.
- Achar que os primos param de existir depois de certo ponto: Euclides prova que são infinitos.
- Confundir a densidade $1/\ln n$ com a contagem exata $\pi(n)$: o teorema dá uma aproximação assintótica, não o valor exato.
