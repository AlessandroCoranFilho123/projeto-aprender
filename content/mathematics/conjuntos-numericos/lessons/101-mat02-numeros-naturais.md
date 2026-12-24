---
skill: mat02-numeros-naturais
title: "Números naturais (ℕ)"
---

Os **números naturais** são os números da contagem: serves para contar objetos, marcar páginas e ordenar pessoas numa fila. Nesta lição você vai ver exatamente o que pertence a esse conjunto, como representá-los na reta numérica e — o mais importante — quais contas "cabem" dentro dele e quais não cabem.

### A definição e a notação

$$
\mathbb{N} = \{0, 1, 2, 3, 4, 5, \ldots\}
$$

- O símbolo $\mathbb{N}$ nomeia o **conjunto** inteiro dos naturais.
- Escrevemos $3 \in \mathbb{N}$ ("3 **pertence** a ℕ") e $-3 \notin \mathbb{N}$ ("−3 **não pertence** a ℕ").
- As reticências ($\ldots$) indicam que a contagem nunca termina: para todo natural existe um próximo.

**Convenção sobre o zero:** na matemática brasileira (e na BNCC), $\mathbb{N}$ **inclui o zero**. Alguns livros escrevem $\mathbb{N}^* = \{1, 2, 3, \ldots\}$ quando querem excluir o zero. Nos materiais deste curso usamos $\mathbb{N} = \{0, 1, 2, \ldots\}$. Em nenhuma das duas convenções existem naturais negativos.

### Sucessor e antecessor

- O **sucessor** de $n$ é $n + 1$. Exemplo: o sucessor de $199$ é $199 + 1 = 200$.
- O **antecessor** de $n$ é $n - 1$, quando $n \neq 0$. Exemplo: o antecessor de $8$ é $8 - 1 = 7$.
- **Zero não tem antecessor em ℕ**: $0 - 1 = -1$ saiu do conjunto. Esse é o primeiro indício de que ℕ é "apertado" demais para algumas contas.

### ℕ na reta numérica

Cada natural ocupa uma posição na reta, com espaçamento igual entre vizinhos:

$$
0 \quad\quad 1 \quad\quad 2 \quad\quad 3 \quad\quad 4 \quad\quad 5 \quad \rightarrow
$$

Dessas posições leem-se duas propriedades úteis:

- $a < b$ quando $a$ está à **esquerda** de $b$ (ex.: $3 < 7$).
- Entre dois naturais **consecutivos** (como $4$ e $5$) não há outro natural.

### O que fecha e o que não fecha em ℕ

Um conjunto é **fechado** para uma operação quando fazer a operação com elementos dele nunca "foge" do conjunto.

| Operação | Fecha em ℕ? | Exemplo |
|---|---|---|
| Adição | **Sim** | $7 + 5 = 12 \in \mathbb{N}$ |
| Multiplicação | **Sim** | $3 \times 4 = 12 \in \mathbb{N}$ |
| Subtração | **Não** | $3 - 5 = -2 \notin \mathbb{N}$ |
| Divisão | **Não** | $7 \div 2 = 3{,}5 \notin \mathbb{N}$ |

Juntar ou repetir objetos nunca sai do conjunto; já "tirar mais do que se tem" ou "repartir em partes" pode sair. Consequência prática: a equação

$$
x + 5 = 2
$$

**não tem solução em ℕ** — a solução seria $x = 2 - 5 = -3$, que não é natural. No próximo skill desta trilha (os inteiros ℤ) essa equação passa a ter solução.

### Exemplos

**Exemplo 1.** Classifique cada número como natural ou não: $0$, $15$, $-4$, $\frac{1}{2}$.

- $0$ é natural (convenção brasileira) e $15$ é natural (contagem).
- $-4$ não é natural: negativos não pertencem a ℕ.
- $\frac{1}{2}$ não é natural: não é um número de contagem (é fracionário).

**Exemplo 2.** Quantos elementos **distintos** tem o conjunto $\{3, 7, 7, 12, 21\}$?

Liste sem repetir: $3$, $7$, $12$, $21$. O $7$ aparece duas vezes na escrita, mas conta uma só vez. Resposta: **4 elementos distintos**.

**Exemplo 3.** Qual é o sucessor e o antecessor de $199$?

- Sucessor: $199 + 1 = 200$.
- Antecessor: $199 - 1 = 198$.

### Erros comuns

- **Esquecer que $0$ é natural** (na convenção brasileira usada neste curso).
- **Achar que todo natural tem antecessor**: $0$ é a exceção: não tem antecessor em ℕ.
- **Supor que a subtração sempre funciona em ℕ**: $3 - 5$ não é natural.
- **Contar elementos repetidos**: em $\{3, 7, 7, 12\}$ há 3 elementos distintos, não 4.
- **Incluir negativos ou frações em ℕ**: $-3$, $0{,}5$ e $\sqrt{2}$ não são naturais.

### E agora?

ℕ resolve contagem, mas não resolve $x + 5 = 2$ nem $3 - 5$. Para isso os números precisam ser "ampliados" para um conjunto que inclua os negativos: é o que fazemos no próximo skill, os **números inteiros (ℤ)**.
