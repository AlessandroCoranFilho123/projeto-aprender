---
skill: mat11-funcoes-irracionais
title: "Funções irracionais"
---

Uma **função irracional** traz a variável dentro de um radical, como $f(x) = \sqrt{x}$. Como a raiz quadrada de um número negativo não existe nos reais, o domínio precisa ser restringido: o radicando tem de ser não negativo. A imagem também é restrita, pois a raiz principal é sempre não negativa. Este tópico estende o estudo de funções além dos polinomiais e racionais, e prepara a análise de domínio e imagem no estudo completo de funções.

### Notação

$$f(x) = \sqrt{g(x)}, \quad \text{com } g(x) \geq 0$$

O domínio é o conjunto de $x$ para o qual o radicando $g(x)$ é maior ou igual a zero. A imagem de $\sqrt{x}$ é $[0, +\infty)$.

### Exemplo passo a passo

Seja $f(x) = \sqrt{x + 1}$.

1. Domínio: $x + 1 \geq 0 \Rightarrow x \geq -1$.
2. Calcule $f(3)$: $f(3) = \sqrt{3 + 1} = \sqrt{4} = 2$.
3. Calcule $f(0)$: $f(0) = \sqrt{1} = 1$. O gráfico começa no ponto $(-1, 0)$ e cresce suavemente.

Uma propriedade importante: para todo real $x$, $\sqrt{x^2} = |x|$ (a raiz principal é não negativa).

### Erros comuns

- Tirar raiz quadrada de um número negativo (não existe nos reais).
- Escrever $\sqrt{x^2} = x$ sem valor absoluto: para $x < 0$, isso daria um resultado negativo, o que não pode ser raiz principal.
- Achar que a imagem de $\sqrt{x}$ inclui negativos: a raiz principal nunca é negativa, então $y \geq 0$.
