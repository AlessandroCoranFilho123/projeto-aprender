---
skill: mat24-limites-laterais
title: "Limites laterais"
---

Às vezes uma função se comporta de um jeito ao se aproximar de $a$ pela esquerda e de outro jeito pela direita. Isso acontece, por exemplo, em funções definidas "por partes". Os **limites laterais** medem a aproximação de cada lado separadamente.

**Neste tópico:** calcular limites pela esquerda e pela direita. Este tópico pertence ao tema **Cálculo diferencial — derivadas e taxas de variação** e está no nível **básico**.

### Notação

$$
\lim_{x \to a^-} f(x) = L_-
$$

é o **limite pela esquerda**: $x$ se aproxima de $a$ por valores menores que $a$.

$$
\lim_{x \to a^+} f(x) = L_+
$$

é o **limite pela direita**: $x$ se aproxima de $a$ por valores maiores que $a$.

O limite comum $\lim_{x \to a} f(x)$ existe somente quando ambos os limites laterais existem **e são iguais**.

### Exemplo passo a passo

Considere a função definida por partes:

$$
f(x) = \begin{cases}
2x, & x < 2 \\
x + 3, & x \ge 2
\end{cases}
$$

**Limite pela esquerda de 2** ($x \to 2^-$): usamos a primeira regra ($2x$, válida para $x < 2$):

$$
\lim_{x \to 2^-} 2x = 2 \times 2 = 4
$$

**Limite pela direita de 2** ($x \to 2^+$): usamos a segunda regra ($x + 3$, válida para $x \ge 2$):

$$
\lim_{x \to 2^+} (x + 3) = 2 + 3 = 5
$$

Como $4 \neq 5$, os lados não coincidem, então o limite comum $\lim_{x \to 2} f(x)$ **não existe**. A função tem uma descontinuidade de salto em $x = 2$.

### Erros comuns

- **Achar que os dois lados sempre coincidem:** em funções por partes, cada lado pode seguir uma regra diferente e dar valores distintos.
- **Escolher a regra errada do lado errado:** ao calcular o limite pela esquerda de $a$, use a expressão válida para $x < a$; pela direita, a válida para $x > a$ (ou $x \ge a$).
- **Esquecer que o limite comum exige igualdade dos lados:** lados diferentes significam limite inexistente, não "uma média dos dois".

### Conexão com o próximo tópico

Com os limites laterais em mãos, podemos definir **continuidade** (skill 103): uma função é contínua em $a$ quando o limite comum existe e coincide com $f(a)$.
