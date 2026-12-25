---
skill: mat16-limites-de-sequencias
title: "Limites de sequências"
---

O **limite de uma sequência** descreve o que acontece com os termos quando a posição $n$ cresce indefinidamente. Alguns termos se aproximam de um número fixo (convergem); outros crescem sem limite, oscilam ou não se estabilizam (divergem).

Esta lição é avançada: pressupõe que você conheça sequências especiais (skill anterior) e agora analisa o comportamento no infinito, com a definição formal e exemplos clássicos.

### Notação

- $\lim\limits_{n\to\infty} a_n = L$: os termos $a_n$ se aproximam de $L$ quando $n$ cresce.
- Definição ($\varepsilon$-$N$): a sequência converge para $L$ se, para todo $\varepsilon > 0$, existe $N$ tal que todo termo com $n > N$ satisfaz $|a_n - L| < \varepsilon$.
- Se não existe tal $L$ finito, dizemos que a sequência **diverge**.

### Exemplo passo a passo

**Exemplo 1.** $\lim\limits_{n\to\infty} \frac{1}{n} = 0$

À medida que $n$ cresce, $1/n$ fica menor: $1/10 = 0,1$; $1/1000 = 0,001$; $1/1000000 = 0,000001$. Os termos se aproximam arbitrariamente de 0, então o limite é $0$.

**Exemplo 2.** $\lim\limits_{n\to\infty} \frac{n+1}{n} = 1$

$$
\frac{n+1}{n} = 1 + \frac{1}{n}
$$

Como $1/n \to 0$, temos $1 + 1/n \to 1$. Por exemplo, $101/100 = 1,01$ e $1001/1000 = 1,001$.

### Exemplos de divergência

- $2, 4, 6, 8, \ldots$ cresce sem limite: diverge.
- $-1, 1, -1, 1, \ldots$ (ou seja $(-1)^n$) oscila entre dois valores e não se aproxima de nenhum: diverge por oscilação.

### Erros comuns

- **Achar que "termo tende a 0" implica que a soma converge.** Isso vale para limites de sequência, mas não para séries: a harmônica $1, 1/2, 1/3, \ldots$ tem termo tendendo a 0, mas sua série diverge (próxima lição).
- **Confundir convergir com ter limite finito.** Toda sequência convergente tem um limite único e finito, mas nem toda sequência com termo se aproximando de algo converge (pode oscilar).
- **Escrever "o limite é infinito" como se fosse um número.** Dizer que diverge para o infinito significa que não há limite finito, não que o limite "é" $\infty$.
