---
skill: mat04-multiplicacao-de-decimais
title: "Multiplicação de decimais"
---

Quanto é $0{,}5 \times 8$? É a metade de $8$: $4$. Multiplicar por um decimal menor que $1$ significa **tirar uma parte** do número — e esse sentido é mais importante do que qualquer algoritmo, porque é ele que diz se o resultado "faz sentido". Nesta lição você aprende a regra para posicionar a vírgula no produto — e o porquê de essa regra funcionar.

### A regra (e por que ela funciona)

Todo decimal pode ser escrito como fração com denominador $10$, $100$, $1000$, …:

$$
0{,}2 \times 0{,}3 = \frac{2}{10} \times \frac{3}{10} = \frac{6}{100} = 0{,}06
$$

É essa conta de frações que justifica a regra prática:

1. Multiplique os números **ignorando as vírgulas** (como naturais).
2. Some a quantidade de **casas decimais** dos dois fatores.
3. No resultado, separe da direita para a esquerda essa quantidade de casas.

### Exemplo 1: posicionando a vírgula

Calcule $1{,}2 \times 0{,}3$.

1. Ignore as vírgulas: $12 \times 3 = 36$.
2. Casas decimais: $1$ (no $1{,}2$) $+ 1$ (no $0{,}3$) $= 2$.
3. Separe $2$ casas no $36$ (com preenchimento, se faltar dígito):

$$
1{,}2 \times 0{,}3 = 0{,}36
$$

### Exemplo 2: quando o produto "fecha" em um inteiro

$$
0{,}25 \times 4 = \frac{25}{100} \times 4 = \frac{100}{100} = 1
$$

Pelo algoritmo: $25 \times 4 = 100$; com $2$ casas decimais, $1{,}00 = 1$. O resultado pode ser inteiro — a vírgula não "some", ela simplesmente não sobra dígito decimal.

### Exemplo 3: multiplicar por 10, 100, 0,1 e 0,01

Multiplicar por potências de $10$ desloca a vírgula; multiplicar por décimos e centésimos também:

- $1{,}5 \times 10 = 15$ (uma casa para a direita).
- $1{,}5 \times 100 = 150$ (duas casas para a direita).
- $1{,}5 \times 0{,}1 = 0{,}15$ (uma casa para a esquerda).
- $2{,}5 \times 0{,}01 = 0{,}025$ (duas casas para a esquerda).

Multiplicar por $0{,}1$ é o mesmo que dividir por $10$; multiplicar por $0{,}01$ é o mesmo que dividir por $100$.

### O que o produto "conta" antes de você calcular

- Multiplicar por um número **maior que 1** aumenta: $1{,}1 \times 1{,}1 = 1{,}21 > 1{,}1$.
- Multiplicar por um número **entre 0 e 1** (com o outro fator positivo) diminui: $0{,}5 \times 0{,}5 = 0{,}25 < 0{,}5$.
- Multiplicar por $0$ dá $0$, qualquer que seja o outro fator.

Use isso como checagem de plausibilidade: se ao calcular $0{,}2 \times 0{,}3$ aparecesse $0{,}6$, você saberia que algo está errado — o produto tem de ser **menor** que $0{,}3$, pois estamos tirando três décimos dele.

### Exemplo passo a passo

**Exemplo.** Calcule $1{,}5 \times 1{,}2$.

1. Ignore as vírgulas: $15 \times 12 = 180$.
2. Casas decimais: $1 + 1 = 2$.
3. Separe $2$ casas: $1{,}80$, que é $1{,}8$ (zero à direita não altera o valor).

$$
1{,}5 \times 1{,}2 = 1{,}8
$$

Conferência pelas frações: $1{,}5 \times 1{,}2 = \frac{15}{10} \times \frac{12}{10} = \frac{180}{100} = 1{,}8$. O algoritmo e o sentido dão a mesma resposta.

### Erros comuns

- **Contar errado as casas decimais**: $0{,}2 \times 0{,}3$ é $0{,}06$, e não $0{,}6$ (são $2$ casas, não $1$).
- **Alinhar a vírgula** como se fosse adição: na multiplicação as casas são **contadas**, nunca alinhadas.
- **Achar que multiplicar sempre aumenta**: com fator menor que $1$ o produto diminui ($0{,}5 \times 0{,}4 = 0{,}2$).
- **Somar no lugar de multiplicar**: $0{,}2 \times 0{,}3$ não é $0{,}5$ — isso é $0{,}2 + 0{,}3$.
- **Cortar zeros antes da hora**: $1{,}80$ e $1{,}8$ valem o mesmo, mas durante o cálculo é mais seguro manter as casas até o final.

### E agora?

A divisão é a operação inversa da multiplicação — e a propriedade de que "multiplicar dividendos e divisor pelo mesmo número não muda o quociente" é exatamente o que vai resolver divisões com divisor decimal. É a próxima lição.
