---
skill: mat07-radicais-algebricos
title: "Radicais algébricos"
---

Radicais são a operação inversa da potenciação: em vez de perguntar "quanto vale $x^2$?", a raiz pergunta "que número, ao quadrado, dá $9$?". Com letras dentro da raiz, as regras de expoentes (skill 201) ganham uma nova cara — e os **domínios** ficam ainda mais importantes, porque raiz de número negativo não existe nos reais.

### A raiz principal

$\sqrt{a}$ (lê-se "raiz quadrada de $a$") é o número **não negativo** que, elevado ao quadrado, devolve $a$:

$$
\sqrt{a} = b \quad \Longleftrightarrow \quad b^2 = a \ \text{ e } \ b \ge 0
$$

- $\sqrt{25} = 5$ (e não $-5$: a raiz **principal** é a não negativa; $-5$ é outra raiz, mas não "a raiz").
- Consequência fundamental: $\sqrt{x^2} = x$ **somente para** $x \ge 0$. Para $x$ negativo, $\sqrt{x^2} = -x$ (o resultado nunca é negativo). Em resumo: $\sqrt{x^2} = |x|$.
- **Domínio:** $\sqrt{A}$ exige $A \ge 0$ (dentro da raiz quadrada, expressões reais não podem ser negativas).

### Raiz ↔ expoente fracionário

A ponte entre radicais e potências estende a leitura de expoentes a valores fracionários:

$$
\sqrt[n]{a^m} = a^{m/n} \qquad \text{em particular} \qquad \sqrt{a} = a^{1/2}
$$

Lê-se "raiz $n$-ésima de $a$ elevado a $m$": o índice da raiz vira denominador do expoente, e o expoente de dentro vira numerador. Exemplo: $\sqrt{x^3} = x^{3/2}$. É essa leitura que transforma as regras de raízes em regras de expoentes — e vice-versa.

### Regras de operação (para radicandos não negativos)

1. **Produto:** $\sqrt{a} \cdot \sqrt{b} = \sqrt{ab}$, com $a, b \ge 0$.
2. **Quociente:** $\frac{\sqrt{a}}{\sqrt{b}} = \sqrt{\frac{a}{b}}$, com $a \ge 0$ e $b > 0$.
3. **Raiz de quadrado perfeito sai:** $\sqrt{x^2} = x$ para $x \ge 0$.

**Atenção:** a raiz **não** se distribui sobre soma:

$$
\sqrt{9 + 16} = \sqrt{25} = 5 \quad \text{e NÃO} \quad \sqrt{9} + \sqrt{16} = 3 + 4 = 7
$$

### Simplificar radicais

A técnica é escrever o radicando como produto que contém um quadrado perfeito e tirar o que pode para fora:

**Exemplo 1.** Simplifique $\sqrt{50}$.

1. $50 = 25 \times 2$, com $25$ quadrado perfeito.
2. $\sqrt{50} = \sqrt{25} \cdot \sqrt{2} = 5\sqrt{2}$.

**Exemplo 2.** Simplifique $\sqrt{9x^2}$, com $x \ge 0$.

1. $\sqrt{9x^2} = \sqrt{9} \cdot \sqrt{x^2}$.
2. $\sqrt{9} = 3$ e $\sqrt{x^2} = x$ (a condição $x \ge 0$ garante).
3. Resultado: $3x$.

**Exemplo 3.** Simplifique $\sqrt{x^3}$, com $x \ge 0$.

1. $x^3 = x^2 \cdot x$.
2. $\sqrt{x^3} = \sqrt{x^2} \cdot \sqrt{x} = x\sqrt{x}$.

### Operar com radicais

**Soma e subtração:** só entre **radicais semelhantes** (mesmo radicando simplificado):

$$
2\sqrt{3} + 5\sqrt{3} = 7\sqrt{3} \qquad \text{mas} \qquad \sqrt{2} + \sqrt{3} \text{ não reduz}
$$

**Multiplicação:** use a regra do produto e simplifique:

$$
\sqrt{2} \cdot \sqrt{8} = \sqrt{16} = 4 \qquad\qquad \sqrt{x} \cdot \sqrt{x} = x \ (x \ge 0)
$$

### Racionalização

Convenção matemática: não se deixa raiz em denominador. Para tirar, multiplique numerador e denominador pelo fator que "complete" o quadrado:

**Exemplo 4.** Racionalize $\frac{1}{\sqrt{2}}$.

1. Multiplique cima e baixo por $\sqrt{2}$: $\frac{1 \cdot \sqrt{2}}{\sqrt{2} \cdot \sqrt{2}}$.
2. $\sqrt{2} \cdot \sqrt{2} = 2$.
3. Resultado: $\frac{\sqrt{2}}{2}$.

**Conferência numérica:** $\frac{1}{\sqrt{2}} \approx 0{,}707$ e $\frac{\sqrt{2}}{2} \approx \frac{1{,}414}{2} \approx 0{,}707$ ✓.

### Erros comuns

- **Distribuir a raiz na soma:** $\sqrt{a+b} \ne \sqrt{a} + \sqrt{b}$. A raiz só "abre" sobre produtos e quocientes.
- **Escrever $\sqrt{x^2} = x$ sem condição:** vale para $x \ge 0$; para $x < 0$, o resultado é $-x$ (a raiz principal nunca é negativa).
- **Somar radicandos diferentes:** $\sqrt{2} + \sqrt{3}$ não é $\sqrt{5}$ nem $2\sqrt{5}$; só se somam radicais semelhantes.
- **Ignorar o domínio:** $\sqrt{x-3}$ exige $x \ge 3$; em $x = 1$ não existe valor real.
- **Deixar raiz no denominador:** $\frac{1}{\sqrt{2}}$ deve ser racionalizado para $\frac{\sqrt{2}}{2}$ — o valor é o mesmo, a forma é a convenção.

### E agora?

Com radicais, frações e produtos notáveis na caixa de ferramentas, o próximo skill unifica tudo sob um conceito: as **identidades algébricas** — igualdades que valem para todos os valores das variáveis (com as condições de domínio sempre à vista).
