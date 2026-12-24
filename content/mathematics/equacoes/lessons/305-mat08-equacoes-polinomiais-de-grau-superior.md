---
skill: mat08-equacoes-polinomiais-de-grau-superior
title: "Equações polinomiais de grau superior"
---

Uma **equação polinomial** é uma equação da forma $P(x) = 0$, onde $P$ é um polinômio — soma de termos $a_n x^n$ com expoentes inteiros não negativos. O **grau** é o maior expoente com coeficiente não nulo. Você já resolveu grau $1$ (primeiro grau), grau $2$ (segundo grau) e grau $4$ par (biquadradas). Este skill une e amplia tudo: equações de grau $3$, $4$, $5$ ou mais, em que a fórmula única de Bhaskara não existe — e a estratégia vira **fatorar**.

### O teorema que rege o tópico

**Teorema fundamental da álgebra:** toda equação polinomial de grau $n$ (com coeficientes reais ou complexos, $n \geq 1$) tem **exatamente $n$ raízes em $\mathbb{C}$, contando multiplicidades**. Corolários práticos:

- Um polinômio de grau $n$ tem **no máximo $n$ raízes reais** — e cada raiz real $r$ corresponde a um fator $(x - r)$.
- Polinômios de **grau ímpar** têm **pelo menos uma raiz real**: o gráfico vai de $-\infty$ a $+\infty$ (ou vice-versa) e necessariamente cruza o eixo $x$. Toda cúbica, toda quántica... perdão: **toda cúbica tem ao menos uma raiz real** — as demais podem ser complexas.
- Polinômios de grau par podem não ter raiz real alguma: $x^2 + 1 = 0$ não tem; $x^4 + 4 = 0$ (biquadrada do skill 203) não tem.

### A regra do produto nulo, em cascata

O motor de todas as fatorações é a regra do produto nulo: $A \cdot B = 0 \iff A = 0$ ou $B = 0$. Com três fatores, $A \cdot B \cdot C = 0$ implica $A = 0$ ou $B = 0$ ou $C = 0$ — e o processo se repete até sobrar equações de primeiro grau.

### Métodos de fatoração

1. **Fator comum (colher):** $x^3 - 4x = 0 \Rightarrow x(x^2 - 4) = 0$. Sempre o primeiro passo quando todos os termos têm $x$.
2. **Diferença de quadrados:** $x^2 - 4 = (x - 2)(x + 2)$; em geral $a^2 - b^2 = (a - b)(a + b)$.
3. **Soma e diferença de cubos:** $a^3 - b^3 = (a - b)(a^2 + ab + b^2)$ e $a^3 + b^3 = (a + b)(a^2 - ab + b^2)$. Exemplo: $x^3 - 8 = (x - 2)(x^2 + 2x + 4)$ — e o trinômio não fatiável... não tem raiz real ($\Delta = 4 - 16 < 0$), confirmando que $x = 2$ é a única raiz real da cúbica.
4. **Agrupamento:** para polinômios de 4 ou mais termos sem fator comum óbvio: $x^3 - 3x^2 - 4x + 12 = x^2(x - 3) - 4(x - 3) = (x - 3)(x^2 - 4)$.
5. **Raiz racional + divisão (Bhaskara de polinômios):** se $P$ tem coeficientes inteiros e alguma raiz racional $\frac{p}{q}$ existe, então $p$ divide o termo independiente e $q$ divide o coeficiente líder. Testa-se os candidatos (ex.: para $x^3 - x - 6$... hmm, candidatos a $\pm1, \pm2, \pm3, \pm6$), achou-se a raiz $r$, divide-se $P(x)$ por $(x - r)$ e o polinômio cai de grau — e recursivamente até o grau $2$, que Bhaskara resolve.
6. **Substituição (biquadradas e primas):** $x^4 - 13x^2 + 36 = 0$ com $y = x^2$; $x^6 - 7x^3 - 8 = 0$ com $y = x^3$.

### Exemplos passo a passo

**Exemplo 1.** Resolva $x^3 - 4x = 0$.

1. Fatore o comum: $x(x^2 - 4) = 0$.
2. Diferença de quadrados: $x(x - 2)(x + 2) = 0$.
3. Produto nulo em cascata: $x = 0$ ou $x = 2$ ou $x = -2$.
4. Três raízes reais — o máximo para grau $3$ ✓. Verificação de uma: $2^3 - 4 \times 2 = 8 - 8 = 0$ ✓.

**Exemplo 2.** Resolva $x^3 - 8 = 0$.

1. Diferença de cubos: $(x - 2)(x^2 + 2x + 4) = 0$.
2. $x - 2 = 0 \Rightarrow x = 2$.
3. $x^2 + 2x + 4 = 0$: discriminante $\Delta = 4 - 16 = -12 < 0$ — **nenhuma raiz real**.
4. Única raiz real: $x = 2$ (conferindo: $2^3 = 8$ ✓). As outras duas raízes são complexas, como garante o teorema (3 raízes em $\mathbb{C}$).

**Exemplo 3 (agrupamento).** Resolva $x^3 - 3x^2 - 4x + 12 = 0$.

1. Agrupe em pares: $(x^3 - 3x^2) + (-4x + 12) = x^2(x - 3) - 4(x - 3)$.
2. Fatore o comum $(x - 3)$: $(x - 3)(x^2 - 4) = (x - 3)(x - 2)(x + 2) = 0$.
3. Raízes: $x = 3$, $x = 2$, $x = -2$. A maior é $3$.
4. Verificação da maior: $27 - 27 - 12 + 12 = 0$ ✓.

**Exemplo 4 (fator que nunca zera).** Resolva $x^3 + x = 0$.

1. Fatore: $x(x^2 + 1) = 0$.
2. $x = 0$ ou $x^2 + 1 = 0$. Mas $x^2 + 1 \geq 1 > 0$ para todo real: **impossível**.
3. Única raiz real: $x = 0$. (Grau ímpar garantia pelo menos uma ✓ — e é só uma.)

**Exemplo 5 (grau 5 por monotonia).** Resolva $x^5 = 32$.

1. $x^5 - 32 = 0$. A função $x \mapsto x^5$ é **estritamente crescente** em $\mathbb{R}$ (expoente ímpar), logo assume cada valor uma única vez.
2. $2^5 = 32$, então $x = 2$ é a **única** raiz real.
3. Fatorando de fato: $x^5 - 32 = (x - 2)(x^4 + 2x^3 + 4x^2 + 8x + 16)$, e o fator quártico não tem raiz real (soma de termos positivos para $x$ real... não é exatamente isso — o argumento seguro é a monotonia do passo 1).

### Erros comuns

- **Dividir por $x$ e perder a raiz zero.** Em $x^3 - 4x = 0$, "simplificar por $x$" transforma a equação em $x^2 - 4 = 0$ e esquece $x = 0$. **Fatore, nunca divida** por expressão com incógnita.
- **Aplicar Bhaskara a uma cúbica.** A fórmula é de grau $2$. Em grau maior: primeiro fatorar (comum, agrupamento, raiz racional); Bhaskara entra só no trinômio que sobra.
- **Assumir que grau $n$ tem $n$ raízes reais.** Tem $n$ raízes **em $\mathbb{C}$**; as reais podem ser menos (Exemplos 2 e 4).
- **Errar a fatoração de soma de cubos.** $x^3 + 8 = (x + 2)(x^2 - 2x + 4)$: o fator linear é $(x + 2)$ (raiz $-2$) e o trinômio tem $-2x$ no meio — sinais trocados quebram a verificação.
- **Esquecer a contagem de raízes em biquadradas disfarçadas.** $x^6 - 7x^3 - 8 = 0$ com $y = x^3$: $y^2 - 7y - 8 = 0 \Rightarrow y = 8$ ou $y = -1$; e aqui **ambos** voltam, pois raiz cúbica existe para qualquer sinal: $x = 2$ e $x = -1$. Duas raízes reais — e não quatro, pois $x = \sqrt[3]{y}$ é único (diferente do caso quadrático, com $\pm$).
- **Não verificar.** Substituir cada raiz no polinômio original custa segundos e confirma a fatoração.

### Fechando o tema

Você chegou ao fim da trilha de Equações: do primeiro grau ($ax + b = 0$) às equações polinomiais de grau superior, passando por parênteses, frações, Bhaskara, discriminante, biquadradas, irracionais, literais, exponenciais, logarítmicas, modulares e trigonométricas. O fio condutor é sempre o mesmo: **manter a igualdade, transformar a equação em algo equivalente mais simples e verificar as soluções** — com cada tópico acrescentando uma armadilha nova (raízes estranhas, casos, domínio, famílias periódicas). Revise os exemplos deste skill refazendo cada fatoração no papel: em grau superior, o que decide o problema é quase sempre a fatoração certa.