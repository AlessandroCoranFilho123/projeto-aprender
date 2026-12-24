---
skill: mat07-produtos-notaveis
title: "Produtos notáveis"
---

Multiplicar polinômios termo a termo funciona, mas repete trabalho: algumas multiplicações aparecem **tão frequentemente** que a matemática deu nome e fórmula pronta a elas. São os **produtos notáveis**: padrões reconhecidos pela estrutura, resolvidos de imediato.

### Quadrado da soma

$$
(a + b)^2 = a^2 + 2ab + b^2
$$

Em palavras: **primeiro ao quadrado, mais dobro do produto dos dois, mais segundo ao quadrado**.

**Exemplo 1.** $(x + 3)^2$

1. Primeiro ao quadrado: $x^2$.
2. Dobro do produto: $2 \cdot x \cdot 3 = 6x$.
3. Segundo ao quadrado: $3^2 = 9$.
4. Resultado: $x^2 + 6x + 9$.

**Exemplo 2.** $(2x + 1)^2$ — aqui o "primeiro" é $2x$, cuidado:

1. $(2x)^2 = 4x^2$ (o coeficiente também se eleva!).
2. $2 \cdot 2x \cdot 1 = 4x$.
3. $1^2 = 1$.
4. Resultado: $4x^2 + 4x + 1$.

### Quadrado da diferença

$$
(a - b)^2 = a^2 - 2ab + b^2
$$

Igual ao anterior, mas o termo do meio é **negativo**.

**Exemplo 3.** $(x - 2)^2$

1. $x^2$.
2. $-2 \cdot x \cdot 2 = -4x$.
3. $2^2 = 4$.
4. Resultado: $x^2 - 4x + 4$.

### Produto da soma pela diferença

$$
(a + b)(a - b) = a^2 - b^2
$$

**Primeiro ao quadrado menos segundo ao quadrado.** Os termos do meio se cancelam — por isso o resultado tem só dois termos (é a base da fatoração por diferença de quadrados).

**Exemplo 4.** $(x + 5)(x - 5)$

1. $x^2 - 5^2$.
2. Resultado: $x^2 - 25$.

### Caso geral: $(x + a)(x + b)$

Quando ambos os fatores têm a **mesma letra** com sinais possivelmente diferentes:

$$
(x + a)(x + b) = x^2 + (a + b)x + ab
$$

O termo do meio é a **soma** $a+b$; o último é o **produto** $ab$.

**Exemplo 5.** $(x + 2)(x + 3)$

1. Termo do meio: $(2 + 3)x = 5x$.
2. Último termo: $2 \times 3 = 6$.
3. Resultado: $x^2 + 5x + 6$.

### Usar para calcular valores numéricos

Os produtos notáveis também aceleram contas numéricas:

- $(x + 1)^2$ com $x = 4$: $(4+1)^2 = 5^2 = 25$.
- $(x - 1)(x + 1)$ com $x = 6$: $6^2 - 1^2 = 36 - 1 = 35$.
- $(x + 2)(x - 2)$ com $x = 5$: $5^2 - 2^2 = 25 - 4 = 21$.

### Erros comuns

- **Esquecer o termo do meio:** $(a+b)^2 \ne a^2 + b^2$. O "$2ab$" é justamente o que diferencia o quadrado da soma da simples soma dos quadrados. Teste com $a=b=1$: $(1+1)^2 = 4$, e $1^2 + 1^2 = 2$.
- **Trocar o sinal do meio:** $(a-b)^2$ tem $-2ab$, não $+2ab$.
- **Elevar só a letra e esquecer o coeficiente:** $(2x+1)^2$ começa com $(2x)^2 = 4x^2$, não $2x^2$.
- **Aplicar a fórmula errada:** $(x+5)(x-5)$ é diferença de quadrados ($x^2 - 25$); $(x+5)(x+5)$ é quadrado da soma ($x^2 + 10x + 25$). Olhe a estrutura antes de escolher.
- **Confundir com adição:** $(x+3)^2$ não é $x^2 + 9$ nem $2x + 6$: é produto consigo mesmo, não soma.

### E agora?

Cada fórmula acima pode ser lida nos dois sentidos: de $(a+b)^2$ para $a^2+2ab+b^2$ chama-se **desenvolver**; o caminho inverso é **fatorar**. O skill seguinte é dedicado a esse caminho inverso: a **fatoração algébrica**.
