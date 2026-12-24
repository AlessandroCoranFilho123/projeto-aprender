---
skill: mat04-dizimas-periodicas
title: "Dízimas periódicas"
---

Divida $1$ por $3$ e a divisão nunca termina em resto zero: o algarismo $3$ se repete para sempre, $0{,}333\ldots$ Isso é uma **dízima periódica**: um decimal infinito em que um bloco de algarismos — o **período** — se repete indefinidamente. Nesta lição você identifica períodos, classifica as dízimas e aprende a transformação mais útil de todas: convertê-las em fração (**fração geratriz**).

### Período e notação

O **período** é o bloco que se repete:

- $0{,}333\ldots$: período $3$ (um algarismo). Notação: $0{,}\overline{3}$.
- $0{,}121212\ldots$: período $12$ (dois algarismos): $0{,}\overline{12}$.
- $2{,}3151515\ldots$: período $15$; o algarismo $3$ antes dele **não** se repete. Notação: $2{,}3\overline{15}$.

### Simples e composta

- **Dízima simples**: o período começa logo depois da vírgula. Exemplos: $0{,}\overline{5} = 0{,}555\ldots$ e $0{,}\overline{12} = 0{,}121212\ldots$.
- **Dízima composta**: existe uma **parte não periódica** entre a vírgula e o período. Exemplo: $0{,}1\overline{6} = 0{,}1666\ldots$ (parte não periódica: $1$; período: $6$).

A classificação importa porque cada tipo tem sua regra de geratriz.

### Fração geratriz: dízima simples

Regra: **numerador = período; denominador = tantos noves quantos os algarismos do período.**

$$
0{,}\overline{3} = \frac{3}{9} = \frac{1}{3} \qquad 0{,}\overline{6} = \frac{6}{9} = \frac{2}{3} \qquad 0{,}\overline{12} = \frac{12}{99} = \frac{4}{33}
$$

**Por que a regra funciona** (dedução que você deve saber fazer): seja $x = 0{,}333\ldots$. Multiplicando por $10$, a vírgula anda uma casa e a parte decimal fica igual:

$$
10x = 3{,}333\ldots
$$

Subtraindo as duas igualdades, a cauda infinita se cancela:

$$
10x - x = 3{,}333\ldots - 0{,}333\ldots \implies 9x = 3 \implies x = \frac{3}{9} = \frac{1}{3}
$$

Com período de $2$ algarismos, multiplica-se por $100$ em vez de $10$; com $3$ algarismos, por $1000$ — daí os denominadores $99$ e $999$.

### Fração geratriz: dízima composta

Regra:

- **Numerador**: (parte não periódica + período) $-$ (parte não periódica);
- **Denominador**: tantos $9$s quantos os algarismos do período, **seguidos de** tantos $0$s quantos os algarismos da parte não periódica.

**Exemplo.** $0{,}1\overline{6} = 0{,}1666\ldots$:

$$
0{,}1\overline{6} = \frac{16 - 1}{90} = \frac{15}{90} = \frac{1}{6}
$$

Um $9$ (período com $1$ algarismo) e um $0$ (parte não periódica com $1$ algarismo).

**Dedução.** Seja $x = 0{,}1666\ldots$. Multiplique por $10$ e por $100$ para alinhar as caudas periódicas:

$$
10x = 1{,}666\ldots \qquad 100x = 16{,}666\ldots
$$

Subtraindo: $100x - 10x = 16{,}666\ldots - 1{,}666\ldots = 15$, logo $90x = 15$ e $x = \frac{15}{90} = \frac{1}{6}$. Repare que a subtração é exatamente o "menos a parte não periódica" da regra.

### Exemplo passo a passo

**Exemplo.** Ache a fração geratriz de $0{,}2\overline{3} = 0{,}2333\ldots$.

1. Classifique: composta (parte não periódica $2$; período $3$).
2. Numerador: $23 - 2 = 21$.
3. Denominador: um $9$ (período com $1$ algarismo) e um $0$ (parte não periódica com $1$ algarismo): $90$.
4. Fração: $\frac{21}{90}$; simplifique por $3$: $\frac{7}{30}$.

$$
0{,}2\overline{3} = \frac{21}{90} = \frac{7}{30}
$$

Conferência: $7 \div 30 = 0{,}2333\ldots$ ✓

### O quadro geral

Toda dízima periódica é um número **racional**: pode ser escrita como fração de dois inteiros. Os decimais finitos ($0{,}25$) e os próprios inteiros ($3$) também são racionais. O que **não** é racional tem expansão decimal infinita **sem** período repetitivo (como $\pi$) — esse é assunto de outro tema.

### Erros comuns

- **Truncar a dízima**: $0{,}333\ldots = 0{,}3$ é **falso**; $0{,}3$ é aproximação. A igualdade é com $\frac{1}{3}$.
- **Contar errado os noves e os zeros**: a quantidade de $9$s é o número de algarismos do **período**; a de $0$s é o número de algarismos da **parte não periódica**.
- **Esquecer de subtrair a parte não periódica** na dízima composta: $0{,}1\overline{6} \ne \frac{16}{90}$.
- **Usar o bloco errado como período**: em $2{,}3\overline{15}$, o período é $15$ — não $315$ nem $31$.
- **Esquecer de simplificar**: $\frac{12}{99} = \frac{4}{33}$, $\frac{15}{90} = \frac{1}{6}$, $\frac{21}{90} = \frac{7}{30}$.

### E agora?

Com as dízimas, o tema se fecha: você já sabe representar, comparar, operar e converter **todos** os racionais em forma decimal. Na lição final, as operações combinadas com decimais, frações, potências e raízes usam tudo isso de uma vez.
