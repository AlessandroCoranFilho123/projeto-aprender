---
skill: mat16-recorrencia
title: "Recorrência"
---

Uma **relação de recorrência** define cada termo de uma sequência a partir dos termos anteriores, em vez de dar uma fórmula direta em função da posição $n$. Por exemplo, "cada termo é o dobro do anterior mais 1" define a sequência sem dizer explicitamente o valor do $100^\circ$ termo.

Esta lição é avançada: além de iterar a recorrência termo a termo, você verá como extrair a **forma fechada** (fórmula direta), a **equação característica** e o **comportamento assintótico** (o que acontece quando $n$ cresce).

### Notação

- $f(n)$ ou $a_n$: termo na posição $n$.
- Recorrência de 1ª ordem: $f(n)$ depende de $f(n-1)$, com um valor inicial (seed) $f(1)$.
- Recorrência de 2ª ordem: $f(n)$ depende de $f(n-1)$ e $f(n-2)$, com dois seeds (ex.: Fibonacci).
- Forma fechada: expressão de $f(n)$ que depende apenas de $n$, sem recorrer a termos anteriores.

### Exemplo passo a passo

Considere $f(1) = 1$ e $f(n) = 2\cdot f(n-1) + 1$.

1. Itere os primeiros termos:
   - $f(1) = 1$
   - $f(2) = 2\cdot 1 + 1 = 3$
   - $f(3) = 2\cdot 3 + 1 = 7$
   - $f(4) = 2\cdot 7 + 1 = 15$
2. Observe o padrão: $1, 3, 7, 15$ são um a menos que potências de 2: $2^1-1, 2^2-1, 2^3-1, 2^4-1$.
3. Forma fechada (verificando): $f(n) = 2^n - 1$. Confira $n=1$: $2^1 - 1 = 1$ ✓.

Com a forma fechada, você calcula qualquer termo direto: $f(10) = 2^{10} - 1 = 1023$, sem iterar 9 vezes.

### Equação característica (2ª ordem)

Para $f(n) = f(n-1) + f(n-2)$ (Fibonacci), assuma $f(n) = x^n$:

$$
x^n = x^{n-1} + x^{n-2} \;\Longrightarrow\; x^2 = x + 1
$$

Essa é a equação característica. Suas raízes dão a forma fechada de Fibonacci (números áureos).

### Comportamento assintótico

- Se $f(n) = f(n-1)/2$ com $f(1) = 1$, os termos são $1, 1/2, 1/4, \ldots$ e tendem a $0$ quando $n \to \infty$.
- Se $f(n) = 2\cdot f(n-1)$ com $f(1) > 0$, os termos crescem sem limite (divergem para o infinito).

### Erros comuns

- **Confundir recorrência com fórmula direta.** Iterar termo a termo funciona para $n$ pequeno, mas para $n = 100$ você precisa da forma fechada.
- **Esquecer os valores iniciais.** Sem $f(1)$ (e $f(2)$ na 2ª ordem) a recorrência não define uma sequência única.
- **Achar que toda recorrência converge.** Algumas divergem (ex.: dobrar sempre) e outras oscilam.
