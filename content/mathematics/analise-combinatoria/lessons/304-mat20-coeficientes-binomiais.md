---
skill: mat20-coeficientes-binomiais
title: "Coeficientes binomiais"
---

O **coeficiente binomial** $C(n, k)$ (lido "$n$ escolhe $k$") conta de quantas maneiras se escolhe $k$ elementos entre $n$ distintos, sem ordem e sem repetição. Ele aparece como coeficiente no desenvolvimento de $(a+b)^n$ e organiza o **triângulo de Pascal**.

Neste nível avançado, você deve usar a fórmula, a recorrência de Pascal e a simetria $C(n,k) = C(n, n-k)$.

### Notação

$$
C(n, k) = \binom{n}{k} = \frac{n!}{k! \, (n-k)!}
$$

Propriedades fundamentais:

- **Simetria:** $\binom{n}{k} = \binom{n}{n-k}$ (escolher quem entra é escolher quem fica de fora).
- **Regra de Pascal:** $\binom{n}{k} = \binom{n-1}{k-1} + \binom{n-1}{k}$ (cada coeficiente é a soma dos dois acima dele no triângulo).
- **Soma de uma linha:** $\sum_{k=0}^{n} \binom{n}{k} = 2^n$.

### Exemplo passo a passo

Quanto vale $C(5, 2)$ e qual é a soma dos coeficientes da linha 4 do triângulo de Pascal?

1. Calcule $C(5, 2)$:

$$
C(5, 2) = \frac{5!}{2! \, 3!} = \frac{5 \times 4}{2 \times 1} = 10
$$

2. A linha 4 do triângulo de Pascal é $1, 4, 6, 4, 1$. Sua soma:

$$
1 + 4 + 6 + 4 + 1 = 16 = 2^4
$$

Então $C(5, 2) = 10$ e a soma da linha 4 é **16**.

### Erros comuns

- **Confundir $\binom{n}{k}$ com $\binom{k}{n}$.** A simetria é $\binom{n}{k} = \binom{n}{n-k}$, não trocar $n$ e $k$ de lugar.
- **Esquecer a interseção ao somar linhas.** Cada linha $n$ do triângulo soma $2^n$ porque cada um dos $n$ elementos tem duas opções ("dentro ou fora").

---

Este tópico pertence ao tema **Análise combinatória — contagem e possibilidades** e está no nível **avançado**.
