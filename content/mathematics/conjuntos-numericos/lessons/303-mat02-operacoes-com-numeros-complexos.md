---
skill: mat02-operacoes-com-numeros-complexos
title: "Operações com números complexos"
---

Com a forma algébrica $z = a + bi$ dominada, falta só saber **operar**. A boa notícia: as cinco operações (soma, subtração, multiplicação, divisão e potenciação) seguem regras curtas, e quase tudo se resume a tratar $i$ como "mais um algarismo" com uma única regra extra: $i^2 = -1$. Nesta lição cada operação tem definição, exemplo resolvido e a armadilha típica.

### Soma e subtração: parte a parte

Somam-se (e subtraem-se) as partes **como se fosse** coeficientes separados:

$$(a + bi) + (c + di) = (a + c) + (b + d)\, i$$

**Exemplo 1.** $(2 + 3i) + (1 - 4i)$

- Partes reais: $2 + 1 = 3$.
- Partes imaginárias: $3 + (-4) = -1$.
- Resultado: $3 - i$.

**Exemplo 2.** $(3 + 2i) - (1 + 5i)$

- Reais: $3 - 1 = 2$. Imaginárias: $2 - 5 = -3$.
- Resultado: $2 - 3i$.

Geometricamente (plano de Argand), soma é a "regra do paralelogramo" dos vetores: some as coordenadas $(a, b)$ componente a componente.

Um caso que merece nota: $(1 + 2i) + (3 - 2i) = 4 + 0i = 4$ — um **real**. Somas e produtos de complexos podem cair de volta em ℝ.

### Multiplicação: distributiva + a regra de ouro

Multiplique como dois polinômios, e sempre que aparecer $i^2$, troque por $-1$:

$$(a + bi)(c + di) = ac + adi + bci + bd\,i^2 = (ac - bd) + (ad + bc)\, i$$

**Exemplo 3.** $(2 + i)^2$

$$(2 + i)^2 = 4 + 4i + i^2 = 4 + 4i - 1 = 3 + 4i$$

O passo decisivo é $i^2 = -1$: quem esquece essa troca escreve $4 + 4i + i^2$ e para por aí — ou pior, transforma $i^2$ em $1$ e obtém $5 + 4i$ (errado).

**Exemplo 4.** $(1 + i)(1 - i)$

$$(1 + i)(1 - i) = 1 - i + i - i^2 = 1 - i^2 = 1 - (-1) = 2$$

Os termos em $i$ se cancelam e sobra um **real**. Isso não é coincidência: produto de um complexo pelo seu conjugado (logo abaixo) é sempre real.

### Conjugado: o parceiro que "realiza"

O **conjugado** de $z = a + bi$ é

$$\bar{z} = a - bi$$

(troca o sinal da parte imaginária). A propriedade-chave:

$$z \cdot \bar{z} = (a + bi)(a - bi) = a^2 + b^2 = |z|^2$$

**Exemplo 5.** O conjugado de $3 - 4i$ é $3 + 4i$. E $z \cdot \bar{z} = 3^2 + 4^2 = 25 = |z|^2$ (tríade $3$-$4$-$5$ de novo).

### Divisão: multiplicar em cima e embaixo pelo conjugado

Para dividir $\dfrac{z}{w}$, multiplique numerador e denominador pelo **conjugado de $w$** — isso transforma o denominador em um número real (propriedade acima) e a divisão fica direta:

$$\frac{a + bi}{c + di} = \frac{(a + bi)(c - di)}{(c + di)(c - di)} = \frac{(a + bi)(c - di)}{c^2 + d^2}$$

**Exemplo 6.** $\dfrac{3 + 4i}{1 - i}$

- Conjugado do denominador: $1 + i$.
- Numerador: $(3 + 4i)(1 + i) = 3 + 3i + 4i + 4i^2 = 3 + 7i - 4 = -1 + 7i$.
- Denominador: $(1 - i)(1 + i) = 1 - i^2 = 2$.
- Resultado: $\dfrac{-1 + 7i}{2} = -\dfrac{1}{2} + \dfrac{7}{2}\, i$.

**Exemplo 7.** $\dfrac{1}{i}$

- Multiplique por $\dfrac{i}{i}$ (o conjugado de $i = 0 + 1i$ é $-i$; usar $i$ aqui é mais curto e equivalente): $\dfrac{1}{i} = \dfrac{i}{i^2} = \dfrac{i}{-1} = -i$.
- Conferindo: $(-i) \cdot i = -i^2 = 1$ ✓.

### Potências de $i$: o ciclo de período 4

As potências de $i$ repetem um ciclo de quatro em quatro:

$$
i^1 = i, \qquad i^2 = -1, \qquad i^3 = -i, \qquad i^4 = 1
$$

e o ciclo recomeça: $i^5 = i^4 \cdot i = i$, $i^6 = i^4 \cdot i^2 = -1$, e assim por diante.

Para calcular $i^n$, **divida $n$ por $4$ e olhe o resto**:

- resto $1$ → $i$; resto $2$ → $-1$; resto $3$ → $-i$; resto $0$ → $1$.

**Exemplo 8.** $i^{2026}$

$2026 = 4 \times 506 + 2$, resto $2$ → $i^{2026} = i^2 = -1$.

**Exemplo 9.** $i^{100}$

$100 = 4 \times 25$, resto $0$ → $i^{100} = 1$. (Equivalentemente: $i^{100} = (i^4)^{25} = 1^{25} = 1$.)

**Exemplo 10.** $i \cdot i^3$

$i \cdot i^3 = i^{1+3} = i^4 = (i^2)^2 = (-1)^2 = 1$. Soma de expoentes na mesma base — a regra de potências continua valendo.

### Erros comuns

- **Esquecer $i^2 = -1$** na multiplicação — o erro número 1 do assunto.
- **Tratar $i$ como se fosse variável livre**: $2 + 3i$ **não** é $5i$; partes real e imaginária só se combinam em uma conta de cada vez.
- **Dividir sem conjugado**: $\dfrac{1}{i}$ não é "não dá para fazer"; multiplique em cima e embaixo pelo conjugado e o denominador fica real.
- **Trocar o sinal errado no conjugado**: o conjugado de $3 - 4i$ é $3 + 4i$ (só a parte imaginária inverte; a real fica).
- **Esquecer o ciclo nas potências**: $i^3 = -i$, não $i$; e resto $0$ na divisão por $4$ dá $1$, não $0$.
- **Assumir que o resultado é sempre complexo "com $i$"**: somas e produtos podem dar reais (Exemplos 3 e 4 acima mostram os dois lados).

### E agora?

Você fechou o ciclo completo da trilha: ℕ ⊂ ℤ ⊂ ℚ ⊂ ℝ ⊂ ℂ, com uma operação a mais em cada ampliação. Vale refazer todos os exemplos desta lição no papel, sem olhar a solução, e conferir cada resposta com a propriedade correspondente ($z\bar{z} = |z|^2$, ciclo de $i$, parte a parte).
