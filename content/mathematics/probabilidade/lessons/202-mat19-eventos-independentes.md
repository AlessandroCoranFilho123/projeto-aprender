---
skill: mat19-eventos-independentes
title: "Eventos independentes"
---

Dois eventos são **independentes** quando o ocorrer de um não altera a probabilidade do outro. Lançar uma moeda duas vezes é o exemplo clássico: o primeiro lançamento não "influencia" o segundo; a moeda não tem memória.

### Notação

Se $A$ e $B$ são independentes, a regra do produto vale:

$$
P(A \text{ e } B) = P(A \cap B) = P(A) \times P(B)
$$

Uma consequência útil: se $A$ e $B$ são independentes, então

$$
P(B \mid A) = P(B)
$$

ou seja, saber que $A$ ocorreu não muda a chance de $B$.

### Exemplo resolvido passo a passo

**Questão.** Lançando duas moedas honestas, qual a probabilidade de sair cara nas duas?

**Passo 1 — identificar os eventos.** $A$ = "cara na primeira moeda", $P(A) = 1/2 = 50\%$. $B$ = "cara na segunda moeda", $P(B) = 50\%$.

**Passo 2 — confirmar independência.** Lançamentos de moeda são independentes (um não afeta o outro).

**Passo 3 — aplicar a regra do produto.**

$$
P(A \cap B) = 50\% \times 50\% = 0{,}5 \times 0{,}5 = 0{,}25 = 25\%
$$

### Outro exemplo

**Questão.** Se $P(A) = 40\%$ e $P(B) = 50\%$, e os eventos são independentes, qual é $P(A \text{ e } B)$?

$$
P(A \cap B) = 0{,}4 \times 0{,}5 = 0{,}2 = 20\%
$$

### Conexões

Este skill depende de `mat19-uniao-e-intersecao-de-eventos` (precisa entender o que é "A e B", a interseção). A independência é essencial para `mat19-probabilidade-condicional` (onde $P(B \mid A) = P(B)$ caracteriza exatamente a independência) e é a base da distribuição binomial (`mat19-distribuicao-binomial`), que pressupõe ensaios independentes com probabilidade constante.

### Erros comuns

- **Falácia do apostador:** achar que, após várias caras, "deve sair coroa" para compensar. Em eventos independentes, o histórico não muda a próxima chance.
- Aplicar a regra do produto ($P(A)\times P(B)$) a eventos dependentes (ex.: sorteios sem reposição), onde a probabilidade do segundo muda após o primeiro.
- Confundir independência com exclusividade: eventos exclusivos não podem acontecer juntos ($P(A \cap B) = 0$); independentes podem, e sua interseção é o produto.
