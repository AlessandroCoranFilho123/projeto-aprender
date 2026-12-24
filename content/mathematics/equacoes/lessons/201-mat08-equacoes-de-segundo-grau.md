---
skill: mat08-equacoes-de-segundo-grau
title: "Equações de segundo grau"
---

Chegou a hora de dar um salto de grau. Nas equações de primeiro grau ($ax + b = 0$), a incógnita aparecia elevada a potência $1$ e havia uma única solução. Nas **equações de segundo grau** (ou **quadráticas**), a incógnita aparece ao quadrado — como em $x^2 - 5x + 6 = 0$ — e o conjunto-solução pode ter **duas raízes, uma raiz dupla ou nenhuma raiz real**.

### Notação: a forma geral

Toda equação de segundo grau pode ser escrita na forma geral

$$
ax^2 + bx + c = 0 \qquad \text{com} \qquad a \neq 0,
$$

onde $a$ é o coeficiente quadrático, $b$ o linear e $c$ o termo independiente. A condição $a \neq 0$ é o que garante o grau $2$: se $a = 0$, o termo $ax^2$ some e sobra uma equação de primeiro grau.

Os casos em que $b = 0$ ou $c = 0$ são chamados de **equações incompletas** e têm resolução especial (veja abaixo); as com $a$, $b$ e $c$ todos não nulos são as **completas**.

### Método 1: raízes diretas (casos incompletos)

**Se $b = 0$** (equação $ax^2 + c = 0$): isole $x^2$ e extraia raiz.

$$
x^2 - 9 = 0 \;\Rightarrow\; x^2 = 9 \;\Rightarrow\; x = \pm 3.
$$

Atenção ao $\pm$: todo número positivo tem **duas** raízes quadradas, uma positiva e outra negativa. Escrever só $x = 3$ é o erro mais clássico do tópico.

**Se $c = 0$** (equação $ax^2 + bx = 0$): colha o fator comum $x$.

$$
x^2 - 3x = 0 \;\Rightarrow\; x(x - 3) = 0 \;\Rightarrow\; x = 0 \;\text{ou}\; x = 3.
$$

A justificativa é a **regra do produto nulo**: se $A \cdot B = 0$, então $A = 0$ ou $B = 0$.

### Método 2: fatoração (equações completas)

Quando o trinômio é fatorável, a regra do produto nulo resolve sem fórmula. Resolva $x^2 - 5x + 6 = 0$:

1. Procure dois números que **somem** $-b = -5$ e **multipliquem** $c = 6$: são $-2$ e $-3$.
2. Fatore: $(x - 2)(x - 3) = 0$.
3. Produto nulo: $x - 2 = 0$ ou $x - 3 = 0$.
4. Raízes: $x = 2$ e $x = 3$.
5. Verificação: $2^2 - 5 \times 2 + 6 = 4 - 10 + 6 = 0$ ✓ e $3^2 - 5 \times 3 + 6 = 9 - 15 + 6 = 0$ ✓.

### Método 3: fórmula de Bhaskara (serve sempre)

Nem todo trinômio fatiável de jeito fácil. Para qualquer equação $ax^2 + bx + c = 0$ com $a \neq 0$:

$$
x = \frac{-b \pm \sqrt{b^2 - 4ac}}{2a}.
$$

A expressão sob a raiz, $\Delta = b^2 - 4ac$, chama-se **discriminante** — no próximo skill ela é o tema central, pois é ela que decide quantas raízes reais a equação tem. Por ora, basta usar a fórmula sem pensar no $\Delta$.

**Exemplo completo.** Resolva $x^2 - 7x + 12 = 0$ por Bhaskara.

1. Identifique: $a = 1$, $b = -7$, $c = 12$.
2. Calcule $\Delta = (-7)^2 - 4 \times 1 \times 12 = 49 - 48 = 1$.
3. Aplique a fórmula: $x = \frac{7 \pm \sqrt{1}}{2} = \frac{7 \pm 1}{2}$.
4. As duas raízes: $x = \frac{7 + 1}{2} = 4$ e $x = \frac{7 - 1}{2} = 3$.
5. Verificação: $4^2 - 7 \times 4 + 12 = 16 - 28 + 12 = 0$ ✓ e $3^2 - 21 + 12 = 0$ ✓.

**Exemplo com raiz dupla.** Resolva $x^2 + 4x + 4 = 0$.

$\Delta = 16 - 16 = 0$, logo $x = \frac{-4 \pm 0}{2} = -2$: as duas raízes coincidem em $-2$ (raiz **dupla**). De fato, $x^2 + 4x + 4 = (x + 2)^2$.

### Relações de Vieta (atalho para conferir)

Para $ax^2 + bx + c = 0$ com raízes $x_1$ e $x_2$:

$$
x_1 + x_2 = -\frac{b}{a} \qquad \text{e} \qquad x_1 \cdot x_2 = \frac{c}{a}.
$$

No exemplo acima ($a=1$, $b=-7$, $c=12$): soma $= 4 + 3 = 7 = -\frac{-7}{1}$ ✓ e produto $= 12 = \frac{12}{1}$ ✓. Use Vieta como **conferência rápida** depois de achar as raízes — e, quando a questão pede apenas a soma ou o produto, ele dá a resposta sem resolver a equação.

### Erros comuns

- **Esquecer o $\pm$** em $x^2 = k$ com $k > 0$: as raízes são $x = \pm\sqrt{k}$, sempre duas.
- **Trocar o sinal de $-b$** na fórmula: com $b = -7$, o $-b$ vale $+7$.
- **Errar o $\Delta$ com $c$ negativo**: em $x^2 - 2x - 3$, $\Delta = 4 - 4 \times 1 \times (-3) = 4 + 12 = 16$ (menos com menos dá mais).
- **Dividir por $x$ nos casos incompletos** ($x^2 = 3x$, por exemplo): isso "elimina" a raiz $x = 0$. O certo é fatorar: $x(x - 3) = 0$.
- **Achar que toda quadrática tem duas raízes reais.** Tem sempre duas raízes **em $\mathbb{C}$** (contando multiplicidades), mas pode não ter nenhuma real — isso é decidido pelo sinal de $\Delta$, no próximo skill.
- **Não identificar $a$, $b$, $c$ com o sinal correto** antes de aplicar a fórmula.

### E agora?

A fórmula de Bhaskara funciona, mas antes de calculá-la vale a pena **prever o que vem**: o próximo skill, **Discriminante**, mostra como o sinal de $\Delta = b^2 - 4ac$ revela, sem nenhum cálculo de raiz, se a equação tem duas raízes reais distintas, uma raiz dupla ou nenhuma raiz real.