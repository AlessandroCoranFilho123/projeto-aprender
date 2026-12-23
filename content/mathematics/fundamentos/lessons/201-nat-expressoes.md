---
skill: nat-expressoes
title: "Expressões numéricas"
---

Uma **expressão numérica** é uma sequência de números, operações e sinais de agrupamento, como $20 - 2 \times 6 + 1$ ou $\{10 + [2 \times (3 + 1)]\} \div 2$. Não basta calcular na ordem em que os símbolos aparecem: existe uma **ordem de prioridade** entre as operações.

### Ordem das operações

1. **Sinais de agrupamento** — parênteses $( )$, colchetes $[\,]$ e chaves $\{\,\}$: primeiro o mais interno.
2. **Potenciação e radiciação**.
3. **Multiplicação e divisão**.
4. **Adição e subtração**.

Dentro do mesmo nível de prioridade, resolve-se **da esquerda para a direita**.

### Sinais de agrupamento

A convenção brasileira usa três tipos de agrupamento, na ordem $( ) \to [\,] \to \{\,\}$:

$$
\{10 + [2 \times (3 + 1)]\} \div 2
$$

1. Parênteses (o mais interno): $(3 + 1) = 4$.
2. Colchetes: $[2 \times 4] = 8$.
3. Chaves: $\{10 + 8\} = 18$.
4. Por fim: $18 \div 2 = 9$.

O tipo de sinal não muda a matemática: o que importa é resolver **de dentro para fora**. As três formas existem para deixar visível onde cada agrupamento começa e termina.

### Empate: esquerda para direita

Quando duas operações têm a mesma prioridade, a regra é resolver da esquerda para a direita. Veja:

$$
20 - 2 \times 6 + 1
$$

A multiplicação vem primeiro:

$$
20 - 12 + 1
$$

Agora subtração e adição têm a mesma prioridade. Da esquerda para direita:

$$
(20 - 12) + 1 = 8 + 1 = 9
$$

O resultado é $9$, **não** $20 - (12 + 1) = 7$: essa segunda conta resolveria a adição antes da subtração que está mais à esquerda.

O mesmo vale para multiplicação e divisão:

$$
8 \div 2 \times 4 = (8 \div 2) \times 4 = 4 \times 4 = 16
$$

e **não** $8 \div (2 \times 4) = 1$.

A subtração e a divisão não são associativas: $a - b - c = (a - b) - c$, não $a - (b - c)$; $a \div b \div c = (a \div b) \div c$, não $a \div (b \div c)$.

### A exceção: potências encadeadas

A potenciação é a exceção à regra da esquerda para direita: potências encadeadas associam da **direita para a esquerda**:

$$
2^{3^2} = 2^{(3^2)} = 2^9 = 512
$$

e não $(2^3)^2 = 8^2 = 64$. Com parênteses, a intenção fica explícita.

### Exemplos

**Exemplo 1.** $3 + 4 \times 2$

A multiplicação tem prioridade sobre a adição: $4 \times 2 = 8$, e depois $3 + 8 = 11$.

$$
3 + 4 \times 2 = 11
$$

**Exemplo 2.** $(3 + 4) \times 2$

Agora os parênteses vêm primeiro: $3 + 4 = 7$, e depois $7 \times 2 = 14$.

$$
(3 + 4) \times 2 = 14
$$

**Exemplo 3.** $2 + 3^2 \times (5 - 1)$

1. Parênteses: $5 - 1 = 4$.
2. Potência: $3^2 = 9$.
3. Multiplicação: $9 \times 4 = 36$.
4. Adição: $2 + 36 = 38$.

$$
2 + 3^2 \times (5 - 1) = 38
$$

**Exemplo 4.** $36 \div [6 \times (2 + 1)]$

1. Parênteses: $2 + 1 = 3$.
2. Colchetes: $6 \times 3 = 18$.
3. Divisão: $36 \div 18 = 2$.

$$
36 \div [6 \times (2 + 1)] = 2
$$

### Erros comuns

- Somar antes de multiplicar: $3 + 4 \times 2$ não é $(3 + 4) \times 2 = 14$.
- Resolver da direita para esquerda no empate: $20 - 12 + 1$ não é $20 - 13 = 7$.
- Ignorar o agrupamento mais interno e "pular" etapas.
- Confundir $(-3)^2 = 9$ com $-3^2 = -9$: sem parênteses, a potência vem antes do sinal negativo.
