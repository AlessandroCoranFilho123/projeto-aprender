---
skill: mat02-numeros-racionais
title: "Números racionais (ℚ)"
---

Os inteiros resolvem dívidas e subtrações, mas ainda não resolvem "a metade de 1": $1 \div 2$ não é inteiro. Os **números racionais** são a ampliação que permite representar frações, decimais finitos e dízimas periódicas. Nesta lição você vai ver a definição de ℚ, os três tipos de decimal racional e — o coração deste skill — como transformar qualquer dízima em fração (a **fração geratriz**).

### A definição de ℚ

$$
\mathbb{Q} = \left\{ \frac{a}{b} \;\middle|\; a, b \in \mathbb{Z},\ b \ne 0 \right\}
$$

Um número é **racional** quando pode ser escrito como fração de dois inteiros, com denominador diferente de zero. Consequências imediatas:

- Todo inteiro é racional: $-5 = \frac{-5}{1}$ e $0 = \frac{0}{1}$. Logo $\mathbb{Z} \subset \mathbb{Q}$.
- O denominador nunca pode ser zero: $\frac{3}{0}$ não existe (divisão por zero é indefinida).
- Toda fração pode ser **simplificada** para a forma irredutível: $\frac{125}{1000} = \frac{1}{8}$ (dividindo em cima e embaixo por $125$).

### Os três rostos dos racionais: decimais

Todo racional, escrito em decimal, tem uma destas três formas:

1. **Integral**: $3 = \frac{3}{1}$.
2. **Decimal finito** (exato): termina depois de um número finito de casas. Exemplo: $0{,}25 = \frac{25}{100} = \frac{1}{4}$.
3. **Dízima periódica**: as casas decimais se repetem em bloco para sempre (o bloco é o **período**). Exemplos: $0{,}333\ldots$ (período $3$) e $0{,}1666\ldots$ (período $6$).

E o recíproco também vale — este é o teorema que resume o skill:

> Um número é racional **se, e somente se**, sua escrita decimal for finita ou periódica.

### Fração geratriz: dízima simples

Dízima **simples**: a parte decimal é só o período, logo depois da vírgula ($0{,}333\ldots$).

Transforme $x = 0{,}333\ldots$ em fração, passo a passo:

1. Chame a dízima de $x$: $\;x = 0{,}333\ldots$
2. Multiplique por uma potência de $10$ que "empurre" a vírgula para depois do primeiro período. Período com 1 algarismo → multiplique por $10$: $\;10x = 3{,}333\ldots$
3. Subtraia a igualdade do passo 1 da do passo 2: $\;10x - x = 3{,}333\ldots - 0{,}333\ldots$, ou seja, $9x = 3$.
4. Isole: $\;x = \frac{3}{9} = \frac{1}{3}$.

Atalho que decorre disso: **período sobre tantinhos de 9** — $0{,}333\ldots = \frac{3}{9}$, $0{,}777\ldots = \frac{7}{9}$, $0{,}1515\ldots = \frac{15}{99}$.

### Fração geratriz: dízima composta

Dízima **composta**: antes do período se repetir, existe uma parte **não periódica** ($0{,}1666\ldots$: o $1$ não se repete; só o $6$).

Transforme $x = 0{,}1666\ldots$:

1. $x = 0{,}1666\ldots$
2. Multiplique por $10$ para colocar a vírgula **logo antes do período**: $\;10x = 1{,}666\ldots$
3. Multiplique por $100$ para colocar a vírgula **logo depois do primeiro período**: $\;100x = 16{,}666\ldots$
4. Subtraia: $\;100x - 10x = 16{,}666\ldots - 1{,}666\ldots$, ou seja, $90x = 15$.
5. Isole e simplifique: $\;x = \frac{15}{90} = \frac{1}{6}$.

Regra prática que decorre desses passos: numerador = (algarismos da parte não periódica com o período) − (algarismos da parte não periódica); denominador = tantos $9$ quantos os algarismos do período, seguidos de tantos $0$ quantos os algarismos da parte não periódica. Aqui: $\frac{16 - 1}{90} = \frac{15}{90} = \frac{1}{6}$.

### Um caso que surpreende: $0{,}999\ldots = 1$

Pelo atalho das noves: $0{,}999\ldots = \frac{9}{9} = 1$. A dízima **não é "quase 1"** — é exatamente $1$, e portanto racional. (Verificação pela álgebra: $x = 0{,}999\ldots \Rightarrow 10x = 9{,}999\ldots \Rightarrow 9x = 9 \Rightarrow x = 1$.)

### Exemplos

**Exemplo 1.** Classifique: $0{,}75$, $-7$, $\frac{2}{3}$, $0{,}121212\ldots$

- $0{,}75 = \frac{75}{100} = \frac{3}{4}$: racional (decimal finito).
- $-7 = \frac{-7}{1}$: racional (inteiro).
- $\frac{2}{3}$: racional por definição.
- $0{,}121212\ldots = \frac{12}{99} = \frac{4}{33}$: racional (dízima simples, período $12$).

**Exemplo 2.** Ache a fração geratriz de $0{,}555\ldots$

Período com 1 algarismo, dízima simples: $\frac{5}{9}$.

**Exemplo 3.** Ache a fração geratriz de $0{,}41666\ldots$

Parte não periódica: $2$ algarismos ($41$); período: $1$ algarismo ($6$).

- Multiplicando para alinhar a vírgula: $100x = 41{,}666\ldots$ e $1000x = 416{,}666\ldots$.
- Subtraindo: $900x = 416 - 41 = 375$, logo $x = \frac{375}{900} = \frac{5}{12}$ (simplificando por $75$).
- Pela regra prática: numerador $416 - 41 = 375$; denominador um $9$ (período) e dois $0$ (não periódica) → $\frac{375}{900} = \frac{5}{12}$.
- Conferindo: $5 \div 12 = 0{,}41666\ldots$ ✓

### Erros comuns

- **Esquecer a parte não periódica na dízima composta**: $0{,}1666\ldots$ **não** é $\frac{16}{99}$ (esse seria o valor de $0{,}161616\ldots$) nem $\frac{16}{90}$ (que vale $0{,}1777\ldots$). O certo é $\frac{15}{90} = \frac{1}{6}$.
- **Contar os noves errado**: a quantidade de $9$ no denominador é o número de algarismos do **período**, não da parte decimal toda.
- **Achar que $0{,}999\ldots$ é "quase 1"**: é exatamente $1$.
- **Achar que decimal infinito é sempre irracional**: $0{,}333\ldots$ é infinito, mas periódico — logo racional. Só a dízima **não periódica** infinita é irracional (próximo skill).
- **Esquecer que todo inteiro é racional**: escrever $-5$ como fração é lícito ($\frac{-5}{1}$).

### E agora?

Se todo decimal finito ou periódico é racional, o que são os decimais infinitos que **não** periodizam? Eles existem, têm posição na reta e não cabem em nenhuma fração: são os **números irracionais** ($\sqrt{2}$, $\pi$), o assunto do próximo skill.
