---
skill: mat11-funcao-definida-por-partes
title: "Função definida por partes"
---

Nem toda função usa uma única expressão para todo valor de $x$. Uma **função definida por partes** escolhe a regra de acordo com o intervalo ou condição em que $x$ se encontra. Isso é útil para modelar situações que mudam de comportamento, como tarifas que variam conforme o consumo. A função modular $|x|$ (skill anterior) é, de fato, um caso particular de função por partes. Este tópico prepara a composição de funções, onde a saída de uma pode cair em diferentes "partes" da outra.

### Notação

Escreve-se com chaves, indicando cada regra e seu intervalo:

$$f(x) = \begin{cases} x + 1 & \text{se } x < 0 \\ x^2 & \text{se } x \geq 0 \end{cases}$$

O **domínio** é a união dos intervalos de todas as partes. Para avaliar $f(a)$, primeiro descubra em qual intervalo $a$ cai e só então use a regra correspondente.

### Exemplo passo a passo

Seja $f(x) = x + 1$ quando $x < 0$ e $f(x) = x^2$ quando $x \geq 0$. Calcule $f(-2)$ e $f(2)$.

1. Para $f(-2)$: como $-2 < 0$, usa a primeira regra: $f(-2) = -2 + 1 = -1$.
2. Para $f(2)$: como $2 \geq 0$, usa a segunda regra: $f(2) = 2^2 = 4$.

Repare no limite $x = 0$: como a segunda regra vale para $x \geq 0$, temos $f(0) = 0^2 = 0$ (não $0 + 1$).

### Erros comuns

- Usar a regra errada no ponto de divisão dos intervalos: preste atenção se o limite é "<" ou "$\le$" (ou ">" ou "$\ge$").
- Achar que toda função por partes é o valor absoluto: $|x|$ é um exemplo, mas existem muitas outras.
- Esquecer que o domínio é a **união** dos intervalos, não a interseção.
