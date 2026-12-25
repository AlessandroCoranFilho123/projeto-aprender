---
skill: mat30-congruencias
title: "Congruências"
---

Congruências são a forma de dizer que dois números têm o mesmo resto ao dividir por um mesmo módulo. Elas generalizam a aritmética dos restos e são o coração da aritmética modular.

No nível intermediário, você deve combinar esse conceito com os anteriores (divisibilidade, primos, fatoração), escolher o método adequado e justificar cada passagem.

**Neste tópico:** estudar equivalência de números em relação a um módulo.

### Notação

Dizemos que $a$ é **congruente** a $b$ módulo $n$, escrito

$$
a \equiv b \pmod n,
$$

quando $n$ divide a diferença $a - b$, ou seja, quando $a$ e $b$ deixam o mesmo resto na divisão por $n$.

Equivalentemente, $a = b + k \cdot n$ para algum inteiro $k$.

Exemplo: $17 \equiv 2 \pmod 5$, pois $17 - 2 = 15$ é múltiplo de 5. Ambos deixam resto 2 ao dividir por 5.

### Operações com congruências

Se $a \equiv b \pmod n$ e $c \equiv d \pmod n$, então:

- $a + c \equiv b + d \pmod n$
- $a - c \equiv b - d \pmod n$
- $a \cdot c \equiv b \cdot d \pmod n$
- $a^k \equiv b^k \pmod n$ para inteiro $k \ge 0$

Isso permite trabalhar com os restos como se fossem números comuns.

Exemplo passo a passo: calcule $3^4 \pmod 5$.

$3^4 = 81$, e $81 = 16 \cdot 5 + 1$, então

$$
3^4 \equiv 1 \pmod 5.
$$

### Sistema completo de resíduos

Os restos possíveis módulo $n$ formam o conjunto

$$
\{0, 1, 2, \dots, n-1\}.
$$

Cada classe de congruência tem exatamente um representante nesse conjunto.

### Cancelamento (cuidado!)

Cancelar um fator numa congruência só é garantido quando esse fator é coprimo com o módulo.

Contraexemplo: $2x \equiv 2y \pmod 4$ **não** implica $x \equiv y \pmod 4$. Tome $x = 1, y = 3$: $2 \equiv 6 \pmod 4$ (ambos resto 2), mas $1 \not\equiv 3 \pmod 4$. O fator 2 não é coprimo com 4.

### Erros comuns

- Achar que se pode "dividir" sempre numa congruência: divisão exige inverso multiplicativo, que só existe se o fator for coprimo com o módulo.
- Esquecer que $a \equiv b \pmod n$ depende do módulo: $17 \equiv 2 \pmod 5$ é verdadeiro, mas $17 \equiv 2 \pmod 3$ é falso ($17 \equiv 2 \pmod 3$ → $17-2=15$ é múltiplo de 3, então é verdadeiro na verdade; melhor exemplo: $10 \equiv 1 \pmod 3$ é verdadeiro, $10 \equiv 1 \pmod 4$ é falso).
- Confundir congruência com igualdade: $a \equiv b \pmod n$ não quer dizer $a = b$, apenas que diferem por um múltiplo de $n$.
