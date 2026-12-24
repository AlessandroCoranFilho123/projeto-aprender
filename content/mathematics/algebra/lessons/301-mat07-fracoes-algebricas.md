---
skill: mat07-fracoes-algebricas
title: "Frações algébricas"
---

Fração numérica com letra no lugar dos números: $\frac{x+1}{x-1}$, $\frac{2x}{x^2-4}$. As regras de frações de Fundamentos continuam valendo — mas agora a **fatoração** (skill 205) entra como ferramenta central, e aparece uma preocupação nova: o **domínio**, o conjunto de valores de $x$ para os quais a expressão existe.

### Definição e domínio

Uma **fração algébrica** é uma razão $\frac{A}{B}$ em que $A$ e $B$ são expressões algébricas (polinômios, em geral), com $B$ não nulo.

**Regra de existência:** a fração só está definida quando o **denominador não é zero**. O valor que anula o denominador fica **fora do domínio**.

**Exemplo 1.** Domínio de $\frac{x+1}{x-1}$.

1. O denominador é $x - 1$.
2. $x - 1 = 0$ quando $x = 1$.
3. Domínio: todo número real **exceto** $x = 1$.

Guarde esse cuidado: ele vai acompanhar cada simplificação à frente.

### Simplificação: fatore e cancele fatores

Simplificar é dividir numerador e denominador pelo mesmo fator — o que se apoia na identidade $\frac{k \cdot A}{k \cdot B} = \frac{A}{B}$ (com $k \ne 0$). O caminho é sempre: **fatore os dois lados, cancele os fatores comuns**.

**Exemplo 2.** Simplifique $\frac{x^2 - 1}{x - 1}$, com $x \ne 1$.

1. Fatore o numerador (diferença de quadrados): $x^2 - 1 = (x-1)(x+1)$.
2. $\frac{(x-1)(x+1)}{(x-1)}$: o fator $(x-1)$ aparece em cima e embaixo — cancela.
3. Resultado: $x + 1$, **com a condição** $x \ne 1$.

**Exemplo 3.** Simplifique $\frac{4x}{8x^2}$.

1. Fatore: $\frac{4 \cdot x}{4 \cdot 2 \cdot x \cdot x}$.
2. Cancele o $4$ e um $x$: $\frac{1}{2x}$.
3. Resultado: $\frac{1}{2x}$, com $x \ne 0$.

**Aviso importante:** a simplificação **não amplia o domínio**. $\frac{x^2-1}{x-1}$ e $x+1$ dão o mesmo valor para todo $x \ne 1$, mas a primeira **não existe** em $x = 1$ (vira $0/0$), enquanto a segunda vale $2$. Equalidade de expressões exige igualdade de domínio.

### Multiplicação e divisão

$$
\frac{a}{b} \cdot \frac{c}{d} = \frac{ac}{bd} \qquad\qquad \frac{a}{b} \div \frac{c}{d} = \frac{a}{b} \cdot \frac{d}{c}
$$

Na multiplicação, **cancele fatores antes de multiplicar** — o resultado já sai simplificado.

**Exemplo 4.** $\frac{x}{x+2} \cdot \frac{x+2}{3}$

1. O fator $(x+2)$ cancela (com $x \ne -2$).
2. Resultado: $\frac{x}{3}$.

**Exemplo 5.** $\frac{x}{2} \div \frac{3}{x}$ (com $x \ne 0$)

1. Inverta a segunda fração e multiplique: $\frac{x}{2} \cdot \frac{x}{3}$.
2. Resultado: $\frac{x^2}{6}$.
3. **Conferência** com $x = 2$: $\frac{2}{2} \div \frac{3}{2} = 1 \cdot \frac{2}{3} = \frac{2}{3}$, e $\frac{x^2}{6} = \frac{4}{6} = \frac{2}{3}$ ✓.

### Adição e subtração

**Mesmo denominador:** soma o numerador, mantém o denominador.

$$
\frac{x}{x-1} + \frac{3}{x-1} = \frac{x+3}{x-1} \qquad (x \ne 1)
$$

**Denominadores diferentes:** iguale denominadores (multiplicando cada fração pelos fatores que faltam) e só então some os numeradores.

**Exemplo 6.** $\frac{1}{x} + \frac{1}{2}$

1. MMC dos denominadores: $2x$.
2. $\frac{1}{x} = \frac{2}{2x}$ e $\frac{1}{2} = \frac{x}{2x}$.
3. $\frac{2}{2x} + \frac{x}{2x} = \frac{x+2}{2x}$ (com $x \ne 0$).
4. **Conferência** com $x = 2$: $\frac{1}{2} + \frac{1}{2} = 1$ e $\frac{2+2}{4} = 1$ ✓.

### Erros comuns

- **Cancelar termos em vez de fatores:** em $\frac{x+3}{3}$, o $3$ **não** cancela com o $x$ do numerador (são termos somados, não fatores). O certo: $\frac{x+3}{3} = \frac{x}{3} + 1$.
- **Cancelar dentro de soma:** $\frac{1}{x} + \frac{1}{2}$ não permite "cancelar" nada antes de igualar denominadores.
- **Esquecer o domínio:** todo cancelamento ou simplificação carrega a condição do que foi cancelado ($x \ne 1$, $x \ne 0$, ...).
- **Somar denominadores:** $\frac{1}{x} + \frac{1}{2} \ne \frac{2}{x+2}$. Denominador só se mantém na adição; numerador é que se soma.
- **Dividir "invertendo" quem não deve:** inverte-se apenas a **segunda** fração (a que é divisora).

### E agora?

Frações algébricas preparam dois usos diretos: **radicais** (que convivem com frações em expressões mais complexas) e a resolução de equações fracionárias no tema Equações. O próximo skill, **Radicais algébricos**, traz as regras de raízes com variáveis.
