---
skill: mat07-polinomios
title: "Polinômios"
---

Monômios têm um termo só. A maioria das expressões que vamos encontrar tem **vários** — e o nome para essas somas de monômios é **polinômio**. Dominar polinômios é dominar a matéria-prima de equações, frações algébricas e de tudo que vem depois nesta trilha.

### Definição e nomenclatura

**Polinômio** é uma soma de um ou mais monômios, em que cada termo tem variável elevada a expoente inteiro **não negativo** ($0, 1, 2, \ldots$).

- $3x + 2$, $x^2 - 4$ e $4x^3 - x + 9$ são polinômios.
- $x^{-1}$, $\sqrt{x}$ e $\frac{1}{x}$ **não** são: expoente negativo, raiz e variável em denominador fogem da definição.

Os nomes contam a quantidade de termos (o prefixo grego diz tudo):

| Termos | Nome | Exemplo |
|---|---|---|
| 1 | monômio | $5x^2$ |
| 2 | binômio | $2x + 3$ |
| 3 | trinômio | $x^2 + 2x + 1$ |

### Grau, termo constante e forma ordenada

- **Grau do polinômio** = maior grau entre seus termos. Em $x^4 + x^2 + 1$, o grau é $4$; em $5x^3 - 2x + 7$, o grau é $3$.
- **Termo constante** é o termo sem letra (grau $0$): em $4x^3 - x + 9$, a constante é $9$.
- Escrever os termos em **ordem de expoentes decrescentes** ($5x^3 - 2x + 7$) é chamado de forma ordenada: organiza a conta e facilita comparar polinômios.

### Avaliar um polinômio

Substitua a letra por um número e calcule respeitando a prioridade:

**Exemplo 1.** Valor de $x^2 + 2x + 1$ quando $x = 3$.

1. $x^2 = 3^2 = 9$.
2. $2x = 2 \times 3 = 6$.
3. Soma: $9 + 6 + 1 = 16$.

Resultado: $16$. (Repare: $16 = (3+1)^2$ — ligação com os produtos notáveis, adiante.)

### Soma de polinômios

Somar polinômios é **juntar termos semelhantes** (skill de redução):

**Exemplo 2.** $(2x + 3) + (x - 1)$

1. Termos com $x$: $2x + x = 3x$.
2. Constantes: $3 + (-1) = 2$.
3. Resultado: $3x + 2$.

### Subtração de polinômios: o menos distribui

Subtrair exige cuidado: o sinal $-$ deve ser aplicado a **todos** os termos do segundo polinômio (equivale a somar o oposto de cada um).

**Exemplo 3.** $(x^2 + 3x) - (x^2 - x)$

1. Retire o parênteses com o sinal distribuído: $x^2 + 3x - x^2 + x$ (note: $-(-x) = +x$).
2. Termos com $x^2$: $x^2 - x^2 = 0$.
3. Termos com $x$: $3x + x = 4x$.
4. Resultado: $4x$.

**Conferência** com $x = 2$: $(4 + 6) - (4 - 2) = 10 - 2 = 8$, e $4x = 8$ ✓.

### Erros comuns

- **Não distribuir o menos:** em $(x^2 + 3x) - (x^2 - x)$, errar é ficar com $x^2 + 3x - x^2 - x = 2x$. O correto é $4x$: o $-(-x)$ vira $+x$.
- **Somar partes literais diferentes:** $x^2 + x$ não reduz; já está simples.
- **Somar expoentes:** $x^2 + x^2 = 2x^2$, não $x^4$ nem $2x^4$ (isso é regra de multiplicação, não de adição).
- **Esquecer que a constante é termo:** em $5x^3 - 2x + 7$, o $7$ também conta na hora de somar ou subtrair.
- **Chamar de polinômio coisas com raiz ou expoente negativo:** $\sqrt{x} = x^{1/2}$ foge da definição.

### E agora?

Com polinômios identificados e soma/subtração resolvidas, faltam as operações que aumentam o "tamanho" das expressões: **multiplicação e divisão**. É o skill seguinte — e ele prepara o terreno para os produtos notáveis.
