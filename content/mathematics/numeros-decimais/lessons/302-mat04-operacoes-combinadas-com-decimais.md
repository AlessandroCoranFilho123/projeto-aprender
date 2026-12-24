---
skill: mat04-operacoes-combinadas-com-decimais
title: "Operações combinadas com decimais"
---

Expressões como $0{,}5 + 0{,}5 \times 2$ ou $(2 - 0{,}5)^2 + \sqrt{0{,}09} \div 0{,}3$ misturam operações, potências, raízes e, às vezes, frações. Para resolvê-las bem, você precisa de duas coisas: a **ordem das operações** (já estudada em Fundamentos, na lição de expressões numéricas) e os cuidados específicos dos decimais revisados aqui. Esta é a lição final do tema: ela junta tudo o que foi construído até aqui.

### Revisão: a ordem das operações

1. **Sinais de agrupamento** — parênteses $( )$, colchetes $[\,]$, chaves $\{\,\}$: primeiro o mais interno.
2. **Potenciação e radiciação**.
3. **Multiplicação e divisão**: da esquerda para a direita.
4. **Adição e subtração**: da esquerda para a direita.

### Potência de decimal: as casas se multiplicam

Elevar um decimal ao quadrado **não** é dobrá-lo, e a vírgula não fica onde está: o produto de $0{,}1 \times 0{,}1$ tem $1 + 1 = 2$ casas decimais.

$$
0{,}1^2 = 0{,}1 \times 0{,}1 = 0{,}01
$$

O resultado é $0{,}01$, e não $0{,}2$: elevar ao quadrado não é dobrar.

$$
1{,}5^2 = 1{,}5 \times 1{,}5 = 2{,}25
$$

Regra geral: o número de casas decimais do resultado da potência é o das casas da base **vezes** o expoente.

### Raiz de decimal: converta em fração

O método mais seguro é escrever o radicando como fração e tirar a raiz do numerador e do denominador separadamente:

$$
\sqrt{0{,}04} = \sqrt{\frac{4}{100}} = \frac{\sqrt{4}}{\sqrt{100}} = \frac{2}{10} = 0{,}2
$$

$$
\sqrt{1{,}44} = \sqrt{\frac{144}{100}} = \frac{12}{10} = 1{,}2
$$

Note o pareamento: $0{,}04$ tem $2$ casas decimais (par), então a raiz tem **metade** delas — $1$ casa. Com número ímpar de casas (como $\sqrt{0{,}2}$), complete com zeros até parar: $0{,}20$.

### Misturando fração e decimal

Quando a expressão tem os dois tipos, converta um dos lados para o outro — em geral, fração → decimal:

$$
\frac{1}{5} = 0{,}2 \quad\Rightarrow\quad 0{,}8 + \frac{1}{5} = 0{,}8 + 0{,}2 = 1
$$

### Exemplos passo a passo

**Exemplo 1.** $0{,}5 + 0{,}5 \times 2$

A multiplicação vem antes da adição: $0{,}5 \times 2 = 1$, e depois $0{,}5 + 1 = 1{,}5$.

$$
0{,}5 + 0{,}5 \times 2 = 1{,}5
$$

O resultado $2$ seria o de $(0{,}5 + 0{,}5) \times 2$ — ou seja, de quem somou antes de multiplicar.

**Exemplo 2.** $(1{,}2 + 0{,}8) \div 0{,}5$

Parênteses primeiro: $1{,}2 + 0{,}8 = 2$; depois $2 \div 0{,}5 = 4$.

$$
(1{,}2 + 0{,}8) \div 0{,}5 = 4
$$

**Exemplo 3.** $(2 - 0{,}5)^2 + \sqrt{0{,}09} \div 0{,}3$

1. Parênteses: $2 - 0{,}5 = 1{,}5$.
2. Potência: $1{,}5^2 = 2{,}25$.
3. Raiz: $\sqrt{0{,}09} = 0{,}3$ (pois $0{,}3 \times 0{,}3 = 0{,}09$).
4. Divisão: $0{,}3 \div 0{,}3 = 1$.
5. Adição: $2{,}25 + 1 = 3{,}25$.

$$
(2 - 0{,}5)^2 + \sqrt{0{,}09} \div 0{,}3 = 3{,}25
$$

**Exemplo 4.** $2{,}5 \times 0{,}4 + 1$

Multiplicação primeiro: $2{,}5 \times 0{,}4 = 1$; depois $1 + 1 = 2$.

$$
2{,}5 \times 0{,}4 + 1 = 2
$$

### Estimativa como rede de segurança

Antes de calcular, estime. No Exemplo 3, $(2 - 0{,}5)^2$ é "quase $1{,}5^2 \approx 2$" e $\sqrt{0{,}09} \div 0{,}3$ vale exatamente $1$: o resultado deve ficar perto de $3$. Se aparecer $23{,}25$ ou $0{,}325$, a vírgula escapou — volte e confira cada etapa.

### Erros comuns

- **Somar (ou subtrair) antes de multiplicar**: respeite a ordem das operações; em $0{,}5 + 0{,}5 \times 2$, a multiplicação primeiro.
- **Achar que $0{,}1^2 = 0{,}2$**: elevar ao quadrado não é dobrar; as casas decimais se multiplicam.
- **Errar o pareamento da raiz**: $\sqrt{0{,}04} = 0{,}2$, e não $0{,}02$ — pois $0{,}02 \times 0{,}02 = 0{,}0004$, enquanto $0{,}2 \times 0{,}2 = 0{,}04$.
- **Não converter a fração antes de operar**: $0{,}8 + \frac{1}{5}$ só fica direto depois de $\frac{1}{5} = 0{,}2$.
- **Ignorar os parênteses** e calcular da esquerda para a direita: em $(1{,}2 + 0{,}8) \div 0{,}5$, o certo é $4$; "pular" o agrupamento daria $1{,}2 + 0{,}8 \div 0{,}5 = 2{,}8$.

### Fechando o tema

Percorra o caminho até aqui: representação por casas decimais, comparação, adição e subtração, multiplicação, divisão, conversão com frações, dízimas periódicas — e agora a combinação de tudo em uma única expressão. Essas habilidades são a base dos próximos temas do catálogo: razão e proporção, porcentagem e matemática financeira rodam sobre decimais todos os dias.
