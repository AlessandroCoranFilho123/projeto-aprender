---
skill: mat24-limites
title: "Limites"
---

O cálculo diferencial começa com uma pergunta simples: o que acontece com o valor de $f(x)$ quando $x$ se aproxima, cada vez mais, de um número $a$ — sem necessariamente chegar nele? Essa ideia de "aproximação" é o **limite**, e ela é a base de tudo: derivada, continuidade e taxas de variação.

**Neste tópico:** compreender o comportamento de funções quando a variável se aproxima de determinado valor. Este tópico pertence ao tema **Cálculo diferencial — derivadas e taxas de variação** e está no nível **básico**.

### Notação

Escreve-se

$$
\lim_{x \to a} f(x) = L
$$

e lê-se "o limite de $f(x)$ quando $x$ tende a $a$ é igual a $L$". Isso significa que, fazendo $x$ se aproximar de $a$ pelos dois lados, os valores de $f(x)$ se aproximam de $L$. O limite não depende apenas do valor de $f$ **em** $a$, mas do que acontece **perto** de $a$.

### Exemplos passo a passo

**Exemplo 1.** Limite de uma função contínua por substituição direta.

$$
\lim_{x \to 3} (2x + 1)
$$

Como $2x+1$ é um polinômio (contínua em todo lugar), basta substituir $x = 3$:

$$
2 \times 3 + 1 = 7
$$

$$
\lim_{x \to 3} (2x + 1) = 7
$$

**Exemplo 2.** Indeterminação $0/0$ resolvida por fatoração.

$$
\lim_{x \to 1} \frac{x^2 - 1}{x - 1}
$$

Substituir direto dá $0/0$, que é indeterminada. Fatorando o numerador:

$$
\frac{x^2 - 1}{x - 1} = \frac{(x - 1)(x + 1)}{x - 1} = x + 1 \quad (x \neq 1)
$$

Agora o limite é direto:

$$
\lim_{x \to 1} (x + 1) = 2
$$

$$
\lim_{x \to 1} \frac{x^2 - 1}{x - 1} = 2
$$

### Erros comuns

- **Confundir limite com valor no ponto:** o limite olha a vizinhança de $a$, não apenas o valor $f(a)$. Uma função pode nem estar definida em $a$ e mesmo assim ter limite lá.
- **Achar que $0/0$ é infinito:** $0/0$ é uma indeterminação, não um valor definido. Pode resultar em qualquer número (ou não existir), e exige fatoração, simplificação ou outro recurso.
- **Substituir direto em indeterminações:** se substituir $x=a$ der $0/0$ ou $\infty/\infty$, não pare por aí: simplifique a expressão antes de calcular o limite.

### Conexão com o próximo tópico

Limites laterais (skill 102) refinam essa ideia, observando a aproximação apenas de um dos lados — essencial para entender quando o limite comum existe ou não.
