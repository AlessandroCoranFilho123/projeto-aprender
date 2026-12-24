---
skill: mat08-equacoes-literais
title: "Equações literais"
---

Até agora, toda equação tinha números e uma incógnita: $x$. Nas **equações literais**, a equação vem recheada de letras — como $ax + b = c$ — e algumas delas **não são a incógnita**: são **parâmetros** (constantes conhecidas ou tratadas como conhecidas). Resolver uma equação literal significa **isolar a incógnita em função dos parâmetros**.

### Incógnita × parâmetro

A distinção é de papel, não de grafia — mas, na prática, convenção e contexto ajudam:

- **Incógnita:** o valor que procuramos (tipicamente $x$).
- **Parâmetro:** um dado da situação, que pode assumir outros valores e muda o comportamento da equação (tipicamente $a$, $b$, $c$...).

Exemplo: em $ax + b = c$ com $x$ incógnita e $a$, $b$, $c$ parâmetros, a "solução" é a fórmula

$$
x = \frac{c - b}{a} \qquad \text{(válida para } a \neq 0\text{)},
$$

obtida com as mesmas operações inversas do skill 101: subtrai $b$ dos dois lados ($ax = c - b$) e divide por $a$.

Quando os parâmetros recebem valores numéricos, a fórmula devolve um número. Exemplo: em $ax + b = c$ com $a = 3$, $b = 1$, $c = 10$: $3x = 10 - 1 = 9 \Rightarrow x = 3$.

### O detalhe que muda tudo: dividir por quem pode ser zero

A fórmula $x = \frac{c-b}{a}$ exige $a \neq 0$ — e em equações literais essa hipótese **precisa ser dita**, porque o parâmetro pode justamente valer zero. O comportamento completo de $ax = b$ (a forma mais básica) depende do parâmetro $a$:

- **$a \neq 0$:** solução única $x = \frac{b}{a}$.
- **$a = 0$ e $b = 0$:** a equação é $0 \cdot x = 0$, verdadeira para **todo** $x$ — infinitas soluções.
- **$a = 0$ e $b \neq 0$:** a equação é $0 \cdot x = b \neq 0$, impossível — **nenhuma** solução.

Essa análise de casos é a assinatura do nível intermediário/avançado: em equações numéricas o coeficiente de $x$ é um número fixo; em literais, ele é uma pergunta em aberto.

### Exemplos passo a passo

**Exemplo 1.** Isole $x$ em $2x + a = 5$.

1. Subtraia $a$ dos dois lados: $2x = 5 - a$.
2. Divida por $2$ (número, nunca zero — sem restrições): $x = \frac{5 - a}{2}$.

Repare que a solução é uma **fórmula em função de $a$**: para $a = 1$, $x = 2$; para $a = 5$, $x = 0$.

**Exemplo 2.** Resolva $ax + b = c$ para $x$, com $a \neq 0$.

1. Subtraia $b$: $ax = c - b$.
2. Divida por $a$: $x = \frac{c - b}{a}$.
3. Verificação simbólica: substituindo de volta, $a \cdot \frac{c-b}{a} + b = (c - b) + b = c$ ✓.

**Exemplo 3.** Resolva $x - a = b$ com $a = 3$ e $b = 8$.

Aqui dá para substituir antes de isolar: $x - 3 = 8 \Rightarrow x = 11$. Em geral, $x = b + a$: "passa o $-a$ somando".

**Exemplo 4 (com parâmetro no denominador).** Resolva $\frac{x}{a} = b$, com $a \neq 0$.

1. Multiplique os dois lados por $a$: $x = ab$.
2. Com $a = 2$ e $b = 4$: $x = 8$.

Se $a$ fosse livre, a hipótese $a \neq 0$ seria obrigatória desde o início (divisão por zero).

**Exemplo 5 (análise de casos).** Discuta as soluções de $ax = b$ em função de $a$ e $b$.

1. Se $a \neq 0$: solução única $x = \frac{b}{a}$.
2. Se $a = 0$ e $b = 0$: todo $x$ resolve (infinitas soluções).
3. Se $a = 0$ e $b \neq 0$: nenhuma solução.

### Erros comuns

- **Dividir por um parâmetro sem discutir o zero.** "Dividir por $a$" só é lícito sabendo $a \neq 0$; omitir a hipótese perde casos inteiros (como $0 \cdot x = 0$).
- **Confundir incógnita com parâmetro.** Pergunte-se quem é o "alvo" da questão: em "resolva em função de $a$", $x$ é a incógnita e $a$ é parâmetro — mesmo que $a$ seja a primeira letra do alfabeto.
- **Tratar o parâmetro como número específico.** A solução de uma equação literal é uma fórmula; só depois, com valores dados, ela vira número.
- **Esquecer sinais ao isolar.** Em $ax + b = c$, o $b$ passa subtraindo: $x = \frac{c - b}{a}$, e não $\frac{c + b}{a}$ (nem $\frac{b - c}{a}$).
- **Não verificar.** A verificação simbérica (Exemplo 2, passo 3) é rápida e pega erros de sinal e de agrupamento.

### E agora?

Você já manipula letras como se fossem números — esse é o pré-requisito direto do nível avançado. No próximo skill, **Equações exponenciais** (301), a incógnita sobe para o expoente ($2^x = 8$), e a manipulação de potências com letras — $(a^m)^n = a^{mn}$, $a^{-n} = \frac{1}{a^n}$ — será a ferramenta central. Depois dela vem o espelho das exponenciais: os **logaritmos** (302).