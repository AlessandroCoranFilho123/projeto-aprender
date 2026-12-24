---
skill: mat07-manipulacao-algebrica-avancada
title: "Manipulação algébrica avançada"
---

Chegar ao topo da trilha de Álgebra é saber **escolher a ferramenta**: fatorar, desenvolver, usar uma identidade ou elevar ao quadrado — sempre preservando a equivalência da expressão e atenção aos domínios. Este skill reúne as técnicas em estratégias para problemas que não se resolvem "de olhômetro".

### Técnica 1 — elevar ao quadrado para descobrir quantidades novas

Conhecer uma soma permite calcular somas relacionadas. O truque é elevar os dois lados ao quadrado e **manter o termo do meio**.

**Exemplo 1.** Se $x + \frac{1}{x} = 3$, quanto vale $x^2 + \frac{1}{x^2}$?

1. Eleve ao quadrado: $\left(x + \frac{1}{x}\right)^2 = 3^2$.
2. Desenvolva o lado esquerdo (quadrado da soma): $x^2 + 2 \cdot x \cdot \frac{1}{x} + \frac{1}{x^2} = 9$.
3. O termo do meio é $2 \cdot x \cdot \frac{1}{x} = 2$: resta $x^2 + 2 + \frac{1}{x^2} = 9$.
4. Isole: $x^2 + \frac{1}{x^2} = 9 - 2 = 7$.

**Exemplo 2.** Se $x - \frac{1}{x} = 2$, quanto vale $x^2 + \frac{1}{x^2}$?

1. Ao quadrado: $x^2 - 2 + \frac{1}{x^2} = 4$ (agora o termo do meio é $-2$).
2. Isole: $x^2 + \frac{1}{x^2} = 4 + 2 = 6$.

A geral: $\left(x \pm \frac{1}{x}\right)^2 = x^2 + \frac{1}{x^2} \pm 2$. Observe a sutileza: no exemplo 1 o resultado é $7$, no exemplo 2 é $6$ — o sinal do meio muda tudo. E note também: saber $x + \frac{1}{x}$ **não fixa** $x$ (há dois valores possíveis); a soma pedida, porém, fica determinada.

### Técnica 2 — soma e produto (relações de Girard)

Muitas vezes não precisamos encontrar $x$ e $y$ separadamente: a **soma** e o **produto** já bastam.

**Exemplo 3.** Se $x + y = 5$ e $xy = 6$, quanto vale $x^2 + y^2$?

1. Parta do quadrado da soma: $(x+y)^2 = x^2 + 2xy + y^2$.
2. Isole o que queremos: $x^2 + y^2 = (x+y)^2 - 2xy$.
3. Substitua: $5^2 - 2 \times 6 = 25 - 12 = 13$.

**Conexão com equações:** as raízes de $x^2 - 5x + 6 = 0$ são $2$ e $3$ (fatorando: $(x-2)(x-3)$), com soma $5$ e produto $6$ — exatamente os dados do exemplo. Em geral, para $x^2 - sx + p = 0$, a soma das raízes é $s$ e o produto é $p$ (relações de Girard/Vieta).

### Técnica 3 — fatorar para resolver

Se um **produto é zero**, então pelo menos um fator é zero. Essa propriedade transforma equações fatoradas em leitura direta:

**Exemplo 4.** Resolva $x^2 - 3x + 2 = 0$.

1. Fatore (trinômio com soma $-3$ e produto $+2$): $(x-1)(x-2) = 0$.
2. Pelo princípio do produto nulo: $x - 1 = 0$ ou $x - 2 = 0$.
3. Raízes: $x = 1$ ou $x = 2$.
4. **Conferência:** $1 - 3 + 2 = 0$ ✓ e $4 - 6 + 2 = 0$ ✓.

Cuidado com o inverso: $x^2 = 16$ **não** tem só a raiz $4$ — tem duas, $x = 4$ e $x = -4$, pois $(-4)^2 = 16$ também. Quadráticas têm, em geral, duas raízes.

### Técnica 4 — combinar equações (eliminação)

Duas equações com as mesmas letras podem ser **somadas** para eliminar uma incógnita:

**Exemplo 5.** Se $x + y = 10$ e $x - y = 4$, quanto vale $x$?

1. Some as duas equações: $(x+y) + (x-y) = 10 + 4$.
2. Os $y$ se cancelam: $2x = 14$.
3. $x = 7$ (e, por consequência, $y = 3$: $7 + 3 = 10$ ✓).

### Uma identidade de fechamento

A identidade $(x+y)^2 - (x-y)^2 = 4xy$ (skill de identidades) aparece com frequência em simplificações:

**Exemplo 6.** $(x+y)^2 - (x-y)^2 = 4xy$. Expandindo: $(x^2+2xy+y^2) - (x^2-2xy+y^2) = 4xy$ ✓ — os quadrados se cancelam e os meios se somam.

### Erros comuns

- **Elevar ao quadrado sem o termo do meio:** $(x + \frac{1}{x})^2$ não é $x^2 + \frac{1}{x^2}$; falta o $2$. Esquecer o $2$ é o erro clássico desta técnica.
- **Trocar o sentido da conta:** conhecido $x^2 + \frac{1}{x^2}$, a soma $x + \frac{1}{x}$ sai subtraindo $2$ (e não somando): $(x+\frac1x)^2 = x^2+\frac1{x^2}+2$.
- **Perder raiz negativa:** $x^2 = 16$ tem $x = \pm 4$; responder só $4$ perde metade das soluções.
- **Aplicar propriedade do produto nulo fora de hora:** $(x-1)(x-2) = 0$ implica fator nulo; $(x-1)(x-2) = 6$ **não** implica nada parecido.
- **Manipular sem checar domínio:** em expressões com frações ou radicais, todo valor encontrado precisa pertencer ao domínio (denominador não nulo, radicando não negativo).

### Fim de trilha

Você chegou ao último skill de Álgebra: das letras que substituem números (Introdução) às transformações que preservam equivalências (Manipulação avançada). O próximo passo natural é o tema **Equações**, onde estas mesmas ferramentas — fatoração, identidades, domínio — são usadas para descobrir o valor das incógnitas.
