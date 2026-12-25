---
skill: mat29-aritmetica-modular
title: "Aritmética modular"
---

A **aritmética modular** trabalha com restos de divisão inteira por um número fixo $n$ chamado **módulo**. Dois inteiros que diferem por um múltiplo de $n$ são considerados equivalentes ("estão na mesma classe"). É chamada de "aritmética do relógio" porque, como um relógio de 12 horas, após completar o ciclo volta ao início.

### Notação

- $a \bmod n$: resto da divisão de $a$ por $n$, sempre em $\{0, 1, \dots, n-1\}$.
- $a \equiv b \pmod n$ (ler "a é congruente a b módulo n"): $n$ divide a diferença $a - b$, ou seja, $a$ e $b$ têm o mesmo resto pela divisão por $n$.
- $\mathbb{Z}_n$: conjunto das classes de restos $\{0, 1, \dots, n-1\}$.
- Operações (adição, subtração, multiplicação) podem ser feitas módulo $n$ em qualquer etapa; o resultado é o mesmo de fazer ao final.

### Exemplo passo a passo

Calcule $(13 + 9) \bmod 10$.

1. Some normalmente: $13 + 9 = 22$.
2. Calcule o resto de 22 dividido por 10: $22 = 2 \times 10 + 2$.
3. O resto é 2, então $(13 + 9) \bmod 10 = 2$.

Verificação fazendo módulo antes: $13 \bmod 10 = 3$ e $9 \bmod 10 = 9$; $3 + 9 = 12$; $12 \bmod 10 = 2$. Mesmo resultado.

### Erros comuns

- Achar que $a \equiv b \pmod n$ significa "$a$ é menor que $b$": significa que $n$ divide $a - b$.
- Esquecer que o resto de um número negativo deve ser normalizado para $\{0, \dots, n-1\}$ (ex.: $-1 \equiv 4 \pmod 5$).
- Acreditar que divisão é sempre permitida módulo $n$: só é segura quando o divisor é coprimo com $n$.
- Confundir "$a \bmod n$" (operação que retorna um resto) com "$a \equiv b \pmod n$" (relação de equivalência).

### Conexões

Pré-requisito: Recorrência (mat29-recorrencia), que lida com sequências definidas recursivamente. É requisito de Indução matemática (mat29-inducao-matematica).

---

> **Nota de consistência:** esta lição foi reescrita com conteúdo próprio do skill (módulo, congruência, $\mathbb{Z}_n$, aritmética do relógio), substituindo o boilerplate genérico que aparecia em todas as 13 lições do tema.
