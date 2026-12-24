---
skill: mat08-equacoes-de-primeiro-grau
title: "Equações de primeiro grau"
---

Uma **equação** é uma igualdade entre duas expressões matemáticas que só é verdadeira para certos valores da incógnita — normalmente chamada de $x$. Por exemplo, $2x + 5 = 17$ é uma equação: ela não vale para qualquer $x$, só vale quando $x = 6$. **Resolver uma equação** significa encontrar todos os valores de $x$ que a tornam verdadeira; esse conjunto de valores é o **conjunto-solução**.

### O princípio do equilíbrio

Toda equação pode ser vista como uma balança em equilíbrio: o que está de um lado do sinal de igual tem o mesmo peso do que está do outro. Consequência prática: **qualquer operação bem feita nos dois lados mantém o equilíbrio**.

- Somar (ou subtrair) o mesmo número aos dois lados: não altera a solução.
- Multiplicar (ou dividir) os dois lados pelo mesmo número **não nulo**: não altera a solução.

O que **não** se pode fazer é aplicar a operação em só um lado, ou dividir por zero.

### Notação: a forma $ax + b = 0$

Toda equação do **primeiro grau** (ou **linear**) com uma incógnita pode ser organizada na forma

$$
ax + b = 0 \qquad \text{com} \qquad a \neq 0,
$$

onde $a$ é o coeficiente de $x$ e $b$ é o termo independiente. A solução é obtida isolando $x$ com operações inversas:

$$
ax = -b \quad\Rightarrow\quad x = \frac{-b}{a} \qquad (a \neq 0).
$$

A condição $a \neq 0$ é essencial: é ela que permite dividir por $a$.

### Exemplo passo a passo

**Exemplo 1.** Resolva $2x + 5 = 17$.

1. Subtraia $5$ dos dois lados (operação inversa da adição): $2x = 17 - 5 = 12$.
2. Divida os dois lados por $2$ (operação inversa da multiplicação): $x = 12 \div 2 = 6$.
3. **Verifique** substituindo na equação original: $2 \times 6 + 5 = 12 + 5 = 17$ ✓.

Conjunto-solução: $\{6\}$.

**Exemplo 2.** Resolva $7 - x = 3$.

A incógnita aparece com sinal negativo; isole mesmo assim:

1. Subtraia $7$ dos dois lados: $-x = 3 - 7 = -4$.
2. Multiplique os dois lados por $-1$: $x = 4$.
3. Verificação: $7 - 4 = 3$ ✓.

Cuidado com o sinal no passo 2: é o erro mais comum dessa equação.

**Exemplo 3.** Resolva $6x - 2x = 16$.

Aqui o primeiro passo é **reduzir termos semelhantes** (ambos têm $x$):

1. $6x - 2x = 4x$, então a equação fica $4x = 16$.
2. Divida por $4$: $x = 4$.
3. Verificação: $6 \times 4 - 2 \times 4 = 24 - 8 = 16$ ✓.

### Equações com a incógnita nos dois lados

Quando $x$ aparece dos dois lados, o jogo é **juntar todos os termos com $x$ de um lado e os números do outro**. Resolva $5x - 3 = 2x + 9$:

1. Subtraia $2x$ dos dois lados: $3x - 3 = 9$.
2. Some $3$ aos dois lados: $3x = 12$.
3. Divida por $3$: $x = 4$.
4. Verificação: $5 \times 4 - 3 = 17$ e $2 \times 4 + 9 = 17$ ✓ (os dois lados dão o mesmo valor).

### Erros comuns

- **Passar um termo para o outro lado sem trocar o sinal.** Em $x + 7 = 15$, o $7$ passa subtraindo: $x = 15 - 7 = 8$. Escrever $x = 15 + 7$ é o erro clássico (que "muda de lado" é o termo, e o sinal reflete a operação inversa).
- **Aplicar a operação em só um dos lados.** A balança desequilibra e a solução se perde.
- **Trocar a operação inversa.** Somar e subtrair são inversas entre si; multiplicar e dividir também. Em $3x = 27$, o inverso de multiplicar por $3$ é dividir por $3$ — não subtrair $3$.
- **Esquecer de verificar.** Substituir a solução na equação original leva segundos e elimina quase todo erro de sinal.
- **Achar que $4x = 0$ não tem solução.** Tem: $x = 0$, pois $4 \times 0 = 0$.

### E agora?

Você acabou de resolver equações na forma mais direta. No próximo skill, **Equações com parênteses**, as equações virão com agrupamentos como $3(x + 2) = 14$ — para resolvê-las será preciso um novo instrumento: a propriedade distributiva.
