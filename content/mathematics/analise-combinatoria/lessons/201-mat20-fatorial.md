---
skill: mat20-fatorial
title: "Fatorial"
---

O **fatorial** de um número natural $n$, escrito $n!$, é o produto de todos os números naturais de $1$ até $n$. Ele aparece naturalmente ao contar ordens: o fatorial de $n$ é exatamente o número de maneiras de ordenar $n$ elementos distintos em uma fila.

Neste nível intermediário, você deve calcular fatoriais, usar a recorrência $n! = n \times (n-1)!$ e reconhecer a convenção $0! = 1$.

### Notação

$$
n! = n \times (n-1) \times (n-2) \times \cdots \times 2 \times 1
$$

com a convenção fundamental:

$$
0! = 1
$$

A recorrência que desfaz o fatorial um fator por vez é:

$$
n! = n \times (n-1)! \qquad (n \ge 1)
$$

### Exemplo passo a passo

Quanto vale $5!$?

1. Escreva o produto: $5! = 5 \times 4 \times 3 \times 2 \times 1$.
2. Calcule aos pares: $5 \times 4 = 20$, depois $20 \times 3 = 60$.
3. Continue: $60 \times 2 = 120$, e $120 \times 1 = 120$.

$$
5! = 5 \times 4 \times 3 \times 2 \times 1 = 120
$$

O valor de $5!$ é **120**.

### Por que $0! = 1$?

Pode parecer estranho, mas $0! = 1$ é uma convenção que mantém as fórmulas da contagem coerentes. Interpretando como "quantas maneiras de ordenar zero elementos", há exatamente **uma** maneira: a fila vazia. Sem essa convenção, fórmulas como arranjos e combinações quebrariam em casos-limite.

### Crescimento do fatorial

O fatorial cresce muito rapidamente — mais rápido que qualquer exponencial $a^n$ para $n$ suficientemente grande. Isso acontece porque $n!$ acumula fatores que vão crescendo ($1, 2, 3, \dots, n$), enquanto $a^n$ sempre multiplica pelo mesmo $a$. Por exemplo, já em $n = 6$:

$$
6! = 720 \quad \text{e} \quad 2^6 = 64
$$

### Erros comuns

- **Achar que $0! = 0$.** Não: $0! = 1$ por convenção.
- **Confundir $n!$ com $n^2$ ou $2^n$.** O fatorial não é potência: $4! = 24$, não $16$ nem $8$.
- **Esquecer a recorrência.** $n! = n \times (n-1)!$ é útil para simplificar razões como $\frac{6!}{4!} = 6 \times 5 = 30$.

---

Este tópico pertence ao tema **Análise combinatória — contagem e possibilidades** e está no nível **intermediário**.
