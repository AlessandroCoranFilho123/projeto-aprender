---
skill: mat02-forma-algebrica-e-polar-dos-complexos
title: "Forma algébrica e polar dos complexos"
---

No skill anterior, todo complexo $z = a + bi$ virou um ponto $(a, b)$ no plano de Argand. Um ponto no plano pode ser descrito de duas maneiras: por coordenadas ("$3$ para a direita, $4$ para cima") ou por **distância e direção** ("$5$ unidades no ângulo de $53{,}13^\circ$"). A segunda descrição é a **forma polar** (ou trigonométrica), e é ela que torna potências, produtos e raízes de complexos triviais. Nesta lição você vai calcular módulo e argumento, converter nos dois sentidos e evitar os erros clássicos de quadrante.

### As duas formas

**Forma algébrica** (a que você já domina):

$$
z = a + bi
$$

**Forma trigonométrica (ou polar):**

$$
z = r(\cos\theta + i\sin\theta)
$$

- $r = |z|$ é o **módulo**: a distância do ponto $(a, b)$ à origem.
- $\theta$ é o **argumento**: o ângulo medido a partir do semieixo real positivo (eixo horizontal) até o vetor que vai da origem ao ponto.

As duas formas descrevem o **mesmo** número — só a coordenada muda.

### Calculando o módulo (Pitágoras)

O módulo é a hipotenusa do triângulo de catetos $a$ e $b$:

$$
r = |z| = \sqrt{a^2 + b^2}
$$

Exemplos:

- $|3 + 4i| = \sqrt{3^2 + 4^2} = \sqrt{9 + 16} = \sqrt{25} = 5$ (a tríade pitagórica $3$-$4$-$5$).
- $|6 + 8i| = \sqrt{36 + 64} = \sqrt{100} = 10$ (o dobro da anterior).
- Para um real $a$: $|a + 0i| = \sqrt{a^2} = |a|$, o **valor absoluto** de sempre. Exemplo: módulo de $-3$ é $3$.

O módulo nunca é negativo — é distância.

### Calculando o argumento (com atenção ao quadrante)

O argumento satisfaz

$$
\tan\theta = \frac{b}{a}
$$

mas a tangente sozinha **não distingue quadrantes opostos** (pois $\tan$ tem período $180^\circ$). O procedure correto:

1. Calcule o ângulo de referência $\alpha$ com $\tan\alpha = \left|\frac{b}{a}\right|$.
2. Posicione o ponto $(a, b)$ no plano e ajuste $\alpha$ ao quadrante:
   - 1º quadrante ($a > 0$, $b > 0$): $\theta = \alpha$;
   - 2º quadrante ($a < 0$, $b > 0$): $\theta = 180^\circ - \alpha$;
   - 3º quadrante ($a < 0$, $b < 0$): $\theta = 180^\circ + \alpha$;
   - 4º quadrante ($a > 0$, $b < 0$): $\theta = 360^\circ - \alpha$ (ou $-\alpha$).
3. Eixos: se $b = 0$ e $a > 0$, $\theta = 0^\circ$; se $a = 0$ e $b > 0$, $\theta = 90^\circ$; se $a < 0$, $\theta = 180^\circ$; se $b < 0$, $\theta = 270^\circ$.

**O argumento não é único:** somar voltas completas não muda o número, pois $\cos$ e $\sin$ têm período $360^\circ$. Assim, $z$ e $z$ "com $\theta + 360^\circ$" têm o mesmo módulo e a mesma posição no plano — é por isso que, ao afirmar "dois complexos iguais têm o mesmo argumento", entenda-se "a menos de voltas completas".

### Conversão: algébrica → polar

**Exemplo 1.** Converta $z = 1 + i$.

- Módulo: $r = \sqrt{1^2 + 1^2} = \sqrt{2}$.
- Argumento: o ponto $(1, 1)$ está no 1º quadrante, com $\tan\theta = \frac{1}{1} = 1$ → $\theta = 45^\circ$ (é a bissetriz do quadrante).
- Forma polar: $z = \sqrt{2}\,(\cos 45^\circ + i\sin 45^\circ)$.
- Conferindo de volta: $\sqrt{2} \cdot \frac{\sqrt{2}}{2} = 1$ para as duas partes ✓.

**Exemplo 2.** Converta $z = -3$.

- Módulo: $r = \sqrt{(-3)^2 + 0^2} = 3$.
- Argumento: o ponto $(-3, 0)$ está sobre o eixo real negativo → $\theta = 180^\circ$.
- Forma polar: $z = 3(\cos 180^\circ + i\sin 180^\circ)$.
- Conferindo: $3 \cdot (-1) + 3 \cdot 0 \cdot i = -3$ ✓.

**Exemplo 3.** Converta $z = 2 + 2i\sqrt{3}$ (o ponto $(2,\ 2\sqrt{3})$, 1º quadrante).

- Módulo: $r = \sqrt{2^2 + (2\sqrt{3})^2} = \sqrt{4 + 12} = \sqrt{16} = 4$.
- Argumento: $\tan\theta = \frac{2\sqrt{3}}{2} = \sqrt{3}$ → $\theta = 60^\circ$ (1º quadrante).
- Forma polar: $z = 4(\cos 60^\circ + i\sin 60^\circ)$.

### Conversão: polar → algébrica

Basta expandir os parênteses: $z = r\cos\theta + (r\sin\theta)\, i$.

**Exemplo 4.** Converta $z = 2(\cos 60^\circ + i\sin 60^\circ)$ para a forma algébrica.

- $\cos 60^\circ = \frac{1}{2}$ e $\sin 60^\circ = \frac{\sqrt{3}}{2}$.
- $z = 2 \cdot \frac{1}{2} + \left(2 \cdot \frac{\sqrt{3}}{2}\right) i = 1 + \sqrt{3}\, i$.

**Exemplo 5.** A forma trigonométrica de $z$ com módulo $2$ e argumento $60^\circ$ é

$$
z = 2(\cos 60^\circ + i\sin 60^\circ)
$$

— módulo fora do parênteses, cosseno **sem** $i$ e seno **com** $i$. Não confunda com $2(\sin 60^\circ + i\cos 60^\circ)$, que é outro número.

### Exemplos de verificação

**Exemplo 6.** Se $|z| = 5$ e a parte real de $z$ é $3$, quanto vale o módulo da parte imaginária?

De $r^2 = a^2 + b^2$: $25 = 9 + b^2 \Rightarrow b^2 = 16 \Rightarrow |b| = 4$. (Tríade $3$-$4$-$5$ de novo; $b$ pode ser $4$ ou $-4$ — o módulo é $4$ nos dois casos.)

### Erros comuns

- **Ignorar o quadrante no argumento**: para $z = -1 - i$, $\tan\theta = \frac{-1}{-1} = 1$ sugere $45^\circ$, mas o ponto $(-1, -1)$ está no 3º quadrante: $\theta = 225^\circ$.
- **Trocar $r$ e $\theta$** na forma polar: $r$ multiplica, $\theta$ é o ângulo.
- **Inverter cosseno e seno**: é $\cos\theta + i\sin\theta$, nessa ordem.
- **Esquecer que o módulo de um real é o valor absoluto**: $|-3| = 3$, nunca $-3$.
- **Tratar o argumento como estritamente único**: ele é determinado a menos de voltas completas ($360^\circ$).
- **Esquecer o $i$ no seno**: $\sin\theta$ multiplica a parte imaginária; $\cos\theta$ é que vira parte real.

### E agora?

Com módulo e argumento, as operações ganham vida nova: multiplicar complexos vira "multiplicar módulos e somar argumentos". No próximo skill fazemos as cinco operações (soma, subtração, multiplicação, divisão e potências) nas duas formas.
