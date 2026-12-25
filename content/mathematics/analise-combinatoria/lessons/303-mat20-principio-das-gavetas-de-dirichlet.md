---
skill: mat20-principio-das-gavetas-de-dirichlet
title: "Princípio das gavetas de Dirichlet"
---

O **princípio das gavetas de Dirichlet** (também chamado princípio da casa dos pombos) é um argumento de existência: se você coloca mais objetos do que gavetas disponíveis, pelo menos uma gaveta inevitavelmente fica com mais de um objeto. Ele não diz **qual** gaveta, nem constrói a configuração — apenas garante que a repetição existe.

Neste nível avançado, você deve enunciar o princípio na forma "$n+1$ objetos em $n$ gavetas" e aplicá-lo a situações de garantia de repetições.

### Notação

Se $n+1$ objetos são colocados em $n$ gavetas, então **pelo menos uma gaveta contém dois ou mais objetos**.

Mais geralmente, se $k$ objetos são colocados em $m$ gavetas com $k > m$, então pelo menos uma gaveta contém ao menos dois objetos. A forma generalizada garante que, para garantir $r$ objetos em uma mesma gaveta, são necessários $m(r-1) + 1$ objetos.

### Exemplo passo a passo

Em um grupo de 13 pessoas, garante-se que pelo menos duas fazem aniversário no mesmo mês?

1. Os objetos são as pessoas: 13.
2. As gavetas são os meses do ano: 12.
3. Como $13 > 12$ (ou seja, $n+1 = 13$ objetos em $n = 12$ gavetas), pelo menos uma gaveta (mês) contém duas ou mais pessoas.

Portanto, sim: é **garantido** que pelo menos duas pessoas fazem aniversário no mesmo mês.

### Erros comuns

- **Achar que o princípio identifica a gaveta.** Ele garante a existência de uma gaveta com repetição, mas não diz qual mês nem quais pessoas.
- **Aplicar quando o número de objetos é menor ou igual ao de gavetas.** Com 12 pessoas e 12 meses, não há garantia de repetição (cada um poderia nascer em um mês diferente).

---

Este tópico pertence ao tema **Análise combinatória — contagem e possibilidades** e está no nível **avançado**.
