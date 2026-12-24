---
skill: mat07-fatoracao-algebrica
title: "Fatoração algébrica"
---

**Fatorar** é o caminho inverso de desenvolver: em vez de multiplicar e obter uma soma de termos, partimos de uma soma e a reescrevemos como **produto de fatores**. É a operação que dá "forma" às expressões — e que viabiliza simplificar frações e resolver equações nos temas seguintes.

$$
\underbrace{x^2 - 9}_{\text{soma (forma desenvolvida)}} \qquad \longleftrightarrow \qquad \underbrace{(x-3)(x+3)}_{\text{produto (forma fatorada)}}
$$

A regra de ouro: **fatorou, multiplicou de volta — tem que voltar ao original**. Sempre confira.

### Ferramenta 1 — fator comum

Procure o que aparece em **todos** os termos e coloque na frente do parênteses.

**Exemplo 1.** $2x + 2y$

1. O fator comum é $2$: $2x + 2y = 2 \cdot x + 2 \cdot y$.
2. Resultado: $2(x + y)$.

**Exemplo 2.** $x^2 - 4x$

1. O comum é $x$: $x \cdot x - x \cdot 4$.
2. Resultado: $x(x - 4)$.

**Exemplo 3.** $6x^2 + 9x$

1. O maior fator comum de $6x^2$ e $9x$ é $3x$.
2. Resultado: $3x(2x + 3)$.

Dica: tire o fator comum **antes** de tentar qualquer outra ferramenta — ele simplifica tudo que vem depois.

### Ferramenta 2 — agrupamento

Quando não há fator comum em todos, agrupe os termos **de dois em dois**, fatore cada par e procure um parêntese repetido.

**Exemplo 4.** $xy + 2y + x + 2$

1. Agrupe: $(xy + 2y) + (x + 2)$.
2. Fatore cada grupo: $y(x + 2) + 1(x + 2)$.
3. O parênteses $(x + 2)$ é comum: $(x + 2)(y + 1)$.
4. **Conferência:** $(x+2)(y+1) = xy + x + 2y + 2$ ✓.

### Ferramenta 3 — diferença de quadrados

$$
a^2 - b^2 = (a - b)(a + b)
$$

Reconhece-se quando há **dois termos, ambos quadrados perfeitos, ligados por menos**.

**Exemplo 5.** $x^2 - 9$

1. $x^2$ é quadrado de $x$; $9 = 3^2$.
2. Resultado: $(x - 3)(x + 3)$.

**Exemplo 6.** $x^2 - 16 = (x - 4)(x + 4)$ (pois $16 = 4^2$).

Atenção: **soma** de quadrados ($x^2 + 9$) **não se fator**a com essa fórmula — não existe $(x+3)(x-3)$, que developmentaria para $x^2 - 9$.

### Ferramenta 4 — trinômio quadrado perfeito

$$
a^2 + 2ab + b^2 = (a + b)^2 \qquad a^2 - 2ab + b^2 = (a - b)^2
$$

Reconhece-se quando os "extremos" são quadrados perfeitos e o termo do meio é **o dobro do produto** das raízes deles.

**Exemplo 7.** $x^2 + 6x + 9$

1. $x^2 = (x)^2$ e $9 = (3)^2$.
2. Termo do meio esperado: $2 \cdot x \cdot 3 = 6x$ ✓ (bate com o $6x$).
3. Resultado: $(x + 3)^2$.

### Ferramenta 5 — trinômio $x^2 + sx + p$

Para trinômios cujos extremos são quadrados perfeitos, procure **dois números** que:

- **multiplicados** deem o termo independente $p$;
- **somados** deem o coeficiente $s$ do termo do meio.

**Exemplo 8.** $x^2 + 5x + 6$

1. Produto $+6$ e soma $+5$: os números são $2$ e $3$.
2. Resultado: $(x + 2)(x + 3)$.

**Exemplo 9.** $x^2 - 5x + 6$

1. Produto $+6$ e soma $-5$: os números são $-2$ e $-3$ (dois negativos: produto positivo, soma negativa).
2. Resultado: $(x - 2)(x - 3)$.

### Erros comuns

- **Pular o fator comum:** em $6x^2 + 9x$, escrever só $3(2x^2 + 3x)$ deixa a fatoração incompleta — o certo é $3x(2x + 3)$.
- **Fatorar soma de quadrados:** $x^2 + 9$ não fatorava em fatores lineares (com números reais). Não invente $(x+3)(x-3)$: isso dá $x^2 - 9$.
- **Esquecer o sinal na caça aos números:** para soma $-5$ e produto $+6$, os números são $-2$ e $-3$; usar $2$ e $-3$ (soma $-1$) não fecha.
- **Confiar no olho sem conferir:** multiplique o resultado fatorado de volta; se não reconstruir a expressão original, revise.
- **Trocar as ferramentas:** $x^2 - 9$ é diferença de quadrados; $x^2 + 6x + 9$ é trinômio quadrado perfeito. A estrutura decide.

### E agora?

Fatoração é o pré-requisito direto das **frações algébricas**: simplificar $\frac{x^2-1}{x-1}$ é nada mais que cancelar um fator comum — exatamente o que aprendemos aqui.
