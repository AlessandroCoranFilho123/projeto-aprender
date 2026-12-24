---
skill: mat08-equacoes-trigonometricas
title: "Equações trigonométricas"
---

Uma **equação trigonométrica** é uma equação em que a incógnita é um **ângulo** e aparecem as funções seno, cosseno e tangente, como $\operatorname{sen} x = \frac{1}{2}$ ou $\cos x = -1$. Diferente de tudo que você viu até aqui, essas equações **quase nunca têm solução única**: seno, cosseno e tangente são **periódicas** — repetem valores — e cada solução encontrada abre caminho para uma **família infinita** de soluções.

### Notação e o círculo unitário

Trabalharemos em **graus**: uma volta completa mede $360^\circ$. (Existe outra unidade de ângulo, o radiano, usada em trigonometria avançada; aqui, graus bastam.)

O **círculo unitário** (circunferência de raio $1$ centrada na origem) define as funções para qualquer ângulo: para um ângulo $x$, o ponto correspondente na circunferência tem coordenadas $(\cos x, \operatorname{sen} x)$. Daí:

- $\operatorname{sen} x$ é a **ordenada** (altura) do ponto;
- $\cos x$ é a **abscissa** (posição horizontal);
- $\operatorname{tg} x = \frac{\operatorname{sen} x}{\cos x}$ (definida quando $\cos x \neq 0$).

**Periodicidade:** girar $360^\circ$ volta ao mesmo ponto. Então $\operatorname{sen}(x + 360^\circ k) = \operatorname{sen} x$ e $\cos(x + 360^\circ k) = \cos x$, para todo inteiro $k$. A tangente tem período menor: $\operatorname{tg}(x + 180^\circ k) = \operatorname{tg} x$.

### Valores notáveis (decore estes)

| Ângulo | $\operatorname{sen}$ | $\cos$ |
|---|---|---|
| $0^\circ$ | $0$ | $1$ |
| $30^\circ$ | $\frac{1}{2}$ | $\frac{\sqrt{3}}{2}$ |
| $45^\circ$ | $\frac{\sqrt{2}}{2}$ | $\frac{\sqrt{2}}{2}$ |
| $60^\circ$ | $\frac{\sqrt{3}}{2}$ | $\frac{1}{2}$ |
| $90^\circ$ | $1$ | $0$ |

E os ângulos suplementares, que vivem no 2º quadrante: $\operatorname{sen}(180^\circ - a) = \operatorname{sen} a$ (o seno é positivo também no 2º quadrante) e $\cos(180^\circ - a) = -\cos a$ (o cosseno lá é negativo).

### As equações fundamentais e suas soluções gerais

Resolver $\operatorname{sen} x = k$ significa: **quais pontos do círculo unitário têm ordenada $k$?** A resposta são ângulos, e a periodicidade gera famílias. Com $k$ nos valores admissíveis ($-1 \leq k \leq 1$):

**Seno:** $\operatorname{sen} x = \operatorname{sen} a$ tem soluções gerais

$$
x = a + 360^\circ k \qquad \text{ou} \qquad x = 180^\circ - a + 360^\circ k, \quad k \in \mathbb{Z}.
$$

São **duas famílias**: o ângulo $a$ (1º quadrante) e o seu **suplementar** $180^\circ - a$ (2º quadrante), cada uma repetida a cada volta. Exemplo: $\operatorname{sen} x = \frac{1}{2}$ dá $x = 30^\circ + 360^\circ k$ ou $x = 150^\circ + 360^\circ k$.

**Cosseno:** $\cos x = \cos a$ tem soluções gerais

$$
x = a + 360^\circ k \qquad \text{ou} \qquad x = -a + 360^\circ k, \quad k \in \mathbb{Z},
$$

ou seja, $x = \pm a + 360^\circ k$ (simetria em torno do eixo horizontal). Exemplo: $\cos x = \frac{1}{2}$ dá $x = 60^\circ + 360^\circ k$ ou $x = -60^\circ + 360^\circ k$ (que é o mesmo que $300^\circ + 360^\circ k$).

**Tangente:** $\operatorname{tg} x = \operatorname{tg} a$ tem solução **única por período**:

$$
x = a + 180^\circ k, \quad k \in \mathbb{Z}.
$$

Exemplo: $\operatorname{tg} x = 1$ dá $x = 45^\circ + 180^\circ k$: em $[0^\circ, 360^\circ)$, são $45^\circ$ (1º quadrante) e $225^\circ$ (3º quadrante).

**Casos-limite úteis:**

- $\operatorname{sen} x = 0 \Rightarrow x = 180^\circ k$ (ângulos "deitados": $0^\circ, 180^\circ, 360^\circ, \ldots$).
- $\cos x = 0 \Rightarrow x = 90^\circ + 180^\circ k$ ($90^\circ, 270^\circ, \ldots$).
- $\operatorname{sen} x = 1 \Rightarrow x = 90^\circ + 360^\circ k$; $\operatorname{sen} x = -1 \Rightarrow x = 270^\circ + 360^\circ k$.
- $\cos x = 1 \Rightarrow x = 360^\circ k$; $\cos x = -1 \Rightarrow x = 180^\circ + 360^\circ k$.
- Se $|k| > 1$, $\operatorname{sen} x = k$ e $\cos x = k$ **não têm solução** (ordenada e abscissa do círculo unitário nunca passam de $1$ em módulo).

### Exemplos passo a passo

**Exemplo 1.** Resolva $\operatorname{sen} x = \frac{1}{2}$ em graus.

1. Referencial: $\operatorname{sen} 30^\circ = \frac{1}{2}$, então $a = 30^\circ$.
2. Duas famílias: $x = 30^\circ + 360^\circ k$ ou $x = 180^\circ - 30^\circ + 360^\circ k = 150^\circ + 360^\circ k$.
3. no intervalo $[0^\circ, 360^\circ)$: $x = 30^\circ$ e $x = 150^\circ$.

**Exemplo 2.** Quantas soluções tem $\operatorname{sen} x = 0$ no intervalo fechado $[0^\circ, 360^\circ]$?

1. Soluções gerais: $x = 180^\circ k$.
2. No intervalo fechado: $k = 0 \Rightarrow 0^\circ$; $k = 1 \Rightarrow 180^\circ$; $k = 2 \Rightarrow 360^\circ$.
3. **Três soluções** — cuidado com as pontas: $0^\circ$ e $360^\circ$ são ambas incluídas no intervalo fechado e representam o mesmo ponto do círculo, mas contam como dois valores de $x$ distintos.

**Exemplo 3.** Resolva $\cos x = -1$.

1. Referencial: $\cos 180^\circ = -1$.
2. Solução geral: $x = 180^\circ + 360^\circ k$. (A outra família do cosseno, $x = -180^\circ + 360^\circ k$, é a mesma: $-180^\circ + 360^\circ = 180^\circ$.)
3. No círculo unitário, o ponto $(-1, 0)$ corresponde exatamente a $180^\circ$: é o único ponto de abscissa $-1$.

**Exemplo 4.** Resolva $\operatorname{tg} x = 1$ em $[0^\circ, 360^\circ)$.

1. Referencial: $\operatorname{tg} 45^\circ = 1$.
2. Solução geral: $x = 45^\circ + 180^\circ k$.
3. No intervalo: $k = 0 \Rightarrow 45^\circ$; $k = 1 \Rightarrow 225^\circ$. (O próximo, $405^\circ$, já sai do intervalo.)
4. Duas soluções: $45^\circ$ e $225^\circ$ — tangente vale $1$ no 1º e no 3º quadrantes.

### Equações redutíveis

Nem todo problema está na forma direta. Estratégias de redução:

- **Fatoração:** $2\operatorname{sen} x \cos x - \operatorname{sen} x = 0 \Rightarrow \operatorname{sen} x(2\cos x - 1) = 0 \Rightarrow \operatorname{sen} x = 0$ ou $\cos x = \frac{1}{2}$ — e as soluções são a **união** das duas famílias.
- **Argumento dobrado:** $\operatorname{sen}(2x) = \operatorname{sen} x$ se resolve reduzindo com a identidade $\operatorname{sen}(2x) = 2\operatorname{sen} x \cos x$ e fatorando: $\operatorname{sen} x(2\cos x - 1) = 0$.
- **Substituição:** equações do tipo $a\operatorname{sen}^2 x + b\operatorname{sen} x + c = 0$ viram quadráticas na substituição $y = \operatorname{sen} x$ — o mesmo truque das biquadradas (skill 203), com a restrição extra $-1 \leq y \leq 1$ para voltar ao ângulo.

### Erros comuns

- **Dar só uma família no seno.** $\operatorname{sen} x = \frac{1}{2}$ tem $30^\circ$ **e** $150^\circ$ (e as repetições): esquecer o suplementar perde metade das soluções.
- **Usar período $360^\circ$ na tangente.** O período da tangente é $180^\circ$: $\operatorname{tg} x = 1$ tem solução em $45^\circ$ e $225^\circ$, não só em $45^\circ$ e $405^\circ$ (que está fora de $[0^\circ, 360^\circ)$ de qualquer forma).
- **Ignorar as pontas do intervalo.** Em $[0^\circ, 360^\circ]$ (fechado), $\cos x = 1$ tem **duas** soluções: $0^\circ$ e $360^\circ$ — valores distintos de $x$, ainda que o mesmo ponto do círculo. Em $[0^\circ, 720^\circ]$ (fechado), são **três**: $0^\circ$, $360^\circ$ e $720^\circ$. Em intervalos abertos, uma ponta pode entrar ou sair da contagem: sempre teste cada $k$ vizinho às fronteiras.
- **Aceitar $|\operatorname{sen} x| > 1$ ou $|\cos x| > 1$.** $\cos x = \frac{3}{2}$ não tem solução real: o cosseno vive em $[-1, 1]$.
- **Dividir por uma expressão trigonométrica sem discutir o zero.** Em $\operatorname{sen} x \cos x = \operatorname{sen} x$, dividir por $\operatorname{sen} x$ "evapora" as soluções com $\operatorname{sen} x = 0$. Fatore: $\operatorname{sen} x(\cos x - 1) = 0$.
- **Trocar seno por cosseno nos valores notáveis.** $\operatorname{sen} 90^\circ = 1$ e $\cos 90^\circ = 0$ — os papéis se invertem ali.

### E agora?

As soluções gerais com $k \in \mathbb{Z}$ são o ponto mais abstrato deste skill — e o alicerce de toda a trigonometria avançada (equações, identidades, funções periódicas). O último skill do tema, **Equações polinomiais de grau superior** (305), fecha o ciclo: equações de grau $3$, $4$ ou mais, resolvidas com os instrumentos que você já dominou — fatoração, substituição (biquadradas) e análise de graus.