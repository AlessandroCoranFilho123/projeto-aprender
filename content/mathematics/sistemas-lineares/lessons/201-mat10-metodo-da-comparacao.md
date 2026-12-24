---
skill: mat10-metodo-da-comparacao
title: "Método da comparação"
---

O **método da comparação** é usado quando as duas equações podem ser escritas isolando a **mesma variável**. Como essa variável vale a mesma coisa no sistema todo, as duas expressões isoladas devem ser iguais entre si — daí o nome "comparação".

É mais natural quando ambas as equações já têm uma variável com coeficiente 1, pronta para ser isolada.

### Notação

Dado

$$
\begin{cases}
ax + by = e\\
cx + dy = f
\end{cases}
$$

se isolarmos $x$ nas duas:

$$
x = \frac{e - by}{a} \qquad\text{e}\qquad x = \frac{f - dy}{c}
$$

então, pelo princípio de que ambos valem o mesmo $x$,

$$
\frac{e - by}{a} = \frac{f - dy}{c}
$$

vira uma equação só em $y$.

### Exemplo passo a passo

Resolva

$$
\begin{cases}
x + y = 10\\
x - y = 2
\end{cases}
$$

**Passo 1 — Isolar $x$ nas duas equações:**

Da primeira: $x = 10 - y$.

Da segunda: $x = 2 + y$.

**Passo 2 — Igualar as expressões:**

$$
10 - y = 2 + y
$$

**Passo 3 — Resolver para $y$:**

$$
10 - 2 = y + y \\
8 = 2y \\
y = 4
$$

**Passo 4 — Substituir para achar $x$:**

$$
x = 10 - 4 = 6
$$

Solução: $(6, 4)$. Conferindo: $6 + 4 = 10$ ✓ e $6 - 4 = 2$ ✓.

### Erros comuns

- Isolar variáveis diferentes nas duas equações (ex.: $x$ numa e $y$ noutra), o que não permite comparar diretamente.
- Esquecer de substituir o valor achado de volta para obter a segunda variável.
- Comparar equações que não são do mesmo sistema.

Após dominar substituição, adição e comparação, passamos a sistemas com **três incógnitas**.
