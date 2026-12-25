---
skill: mat19-teorema-de-bayes
title: "Teorema de Bayes"
---

O teorema de Bayes serve para **atualizar uma probabilidade** quando recebemos uma nova evidência. Partindo de uma crença inicial (prior) e de uma verossimilhança (chance da evidência dado cada hipótese), chegamos à crença atualizada (posterior). É a ferramenta central de diagnóstico médico, filtros de spam e inferência estatística.

### Notação

O teorema expressa a probabilidade condicional $P(A \mid B)$ (posterior de $A$ dado a evidência $B$) como:

$$
P(A \mid B) = \frac{P(B \mid A)\, P(A)}{P(B)}
$$

onde:

- $P(A)$ é o **prior** (probabilidade de $A$ antes da evidência).
- $P(B \mid A)$ é a **verossimilhança** (chance da evidência $B$ se $A$ for verdade).
- $P(B)$ é a **evidência total**, calcula-se pela lei da probabilidade total:

$$
P(B) = P(B \mid A)\,P(A) + P(B \mid \text{não }A)\,P(\text{não }A)
$$

### Exemplo resolvido passo a passo

**Questão.** Uma doença atinge 1% de uma população. O teste acerta 99% dos doentes e dá falso positivo em 5% dos sadios. Diante de um teste positivo, qual a probabilidade de a pessoa ser doente?

**Passo 1 — definir os eventos.** $D$ = doente, $+$ = teste positivo. $P(D) = 1\% = 0{,}01$, $P(\text{não }D) = 99\% = 0{,}99$.

**Passo 2 — verossimilhança e falso positivo.** $P(+ \mid D) = 99\% = 0{,}99$ (sensibilidade). $P(+ \mid \text{não }D) = 5\% = 0{,}05$ (falso positivo).

**Passo 3 — evidência total $P(+)$.**

$$
P(+) = P(+ \mid D)P(D) + P(+ \mid \text{não }D)P(\text{não }D)
$$

$$
P(+) = (0{,}99 \times 0{,}01) + (0{,}05 \times 0{,}99) = 0{,}0099 + 0{,}0495 = 0{,}0594
$$

**Passo 4 — aplicar Bayes.**

$$
P(D \mid +) = \frac{P(+ \mid D)\,P(D)}{P(+)} = \frac{0{,}99 \times 0{,}01}{0{,}0594} = \frac{0{,}0099}{0{,}0594} \approx 0{,}1667 = 16{,}67\%
$$

Mesmo com um teste muito acurado, um positivo em doença rara indica doente apenas em cerca de 17% dos casos: os falsos positivos entre os muitos sadios superam os verdadeiros positivos.

### Conexões

Este skill depende de `mat19-analise-combinatoria` (pré-requisito declarado) e, indiretamente, de `mat19-probabilidade-condicional` (Bayes inverte justamente uma condicional). A lei da probabilidade total usada no denominador é o mesmo princípio da regra da adição de `mat19-uniao-e-intersecao-de-eventos`.

### Erros comuns

- **Confusão da inversa:** concluir que $P(\text{doente} \mid \text{positivo}) \approx P(\text{positivo} \mid \text{doente})$. Elas são diferentes e ignorar a taxa base ($P(D)$) leva a superestimar o risco.
- Esquecer o denominador $P(B)$: muitos calculam apenas $P(B \mid A)\times P(A)$ e deixam de normalizar pela evidência total.
- Acreditar que um teste "acurado" garante posterior alta; a prevalência da doença domina quando ela é rara.
