---
skill: nat-grandes
title: "Operações com números grandes"
---

Nesta lição você vai aprender, do zero, a ler, escrever, comparar e operar com números de muitos algarismos — milhares, milhões e bilhões. A ideia central é uma só: **no sistema decimal, o valor de um algarismo depende da posição que ele ocupa**. Entenda isso e todo o resto fica lógico.

### Como funciona o sistema decimal

O sistema decimal tem apenas **10 algarismos** (0 a 9) e usa a **posição** para dar valores enormes a eles. Cada casa vale **10 vezes** a casa imediatamente à sua direita:

| Ordem (da direita) | Casa | Valor de 1 unidade nessa casa |
|---|---|---|
| 1ª | unidade | 1 |
| 2ª | dezena | 10 |
| 3ª | centena | 100 |
| 4ª | unidade de milhar | 1.000 |
| 5ª | dezena de milhar | 10.000 |
| 6ª | centena de milhar | 100.000 |
| 7ª | unidade de milhão | 1.000.000 |
| 8ª | dezena de milhão | 10.000.000 |
| 9ª | centena de milhão | 100.000.000 |
| 10ª | unidade de bilhão | 1.000.000.000 |

Repare no padrão: a cada **3 casas**, o nome da classe muda (unidades simples → milhares → milhões → bilhões) e o valor é multiplicado por 1.000. Por isso é útil escrever os números em **grupos de 3 algarismos**, separados por ponto:

$$
7.345.210
$$

Esse número se lê: **sete milhões, trezentos e quarenta e cinco mil, duzentos e dez**. Ele tem 7 algarismos e ocupa as ordens até a casa das unidades de milhão.

### Valor posicional na prática

Pegue o número $502.318$ e conte as ordens **de trás para a frente**:

- $8$ → unidades
- $1$ → dezenas
- $3$ → centenas
- $2$ → unidades de milhar
- $0$ → dezenas de milhar
- $5$ → centenas de milhar

Ou seja, o algarismo $5$ vale $5 \times 100.000 = 500.000$, e o $0$ não é "nada": ele é um **espaço reservado** que mostra que não há dezenas de milhar. Trocar um $0$ por outro algarismo muda todo o número.

Outros exemplos diretos:

- Em $17.345$, o $7$ está na casa dos milhares, então vale $7.000$.
- $7$ centenas de milhar valem $7 \times 100.000 = 700.000$.
- $4.000.000$ tem 6 zeros: é $4 \times 10^6$ (4 milhões).

### Decomposição: o número "aberto"

Todo número pode ser escrito como uma soma do tipo "valor de cada algarismo". Isso se chama **decomposição** (ou forma expandida):

$$
3.254 = 3.000 + 200 + 50 + 4
$$

Uma versão mais compacta usa potências de 10:

$$
3.254 = 3 \times 10^3 + 2 \times 10^2 + 5 \times 10^1 + 4 \times 10^0
$$

A decomposição é a ponte entre "ver" o número e "operar" com ele: é ela que justifica os transportes e empréstimos das operações.

### Comparar e ordenar números grandes

Para saber qual de dois números é maior:

1. **Conte os algarismos.** O número com mais algarismos é maior (todo número de 7 algarismos é maior que qualquer número de 6).
2. **Empatou? Compare algarismo a algarismo, da esquerda para a direita.** O primeiro em que diferirem decide.

Exemplo: ordene $8.901$, $8.999$, $9.081$ e $9.018$.

- Todos têm 4 algarismos, então compare da esquerda: $9.081$ e $9.018$ começam com $9$; os outros dois, com $8$. Logo, os dois primeiros são maiores.
- Entre $9.081$ e $9.018$: as centenas são $0$ e $0$; nas dezenas, $8 > 1$. Então $9.081 > 9.018$.

Ordem completa: $9.081 > 9.018 > 8.999 > 8.901$.

Dois fatos úteis que decorrem disso:

- O **maior número de 6 algarismos** é $999.999$ (todos os lugares preenchidos com 9).
- O **sucessor** de um número é ele mais $1$. O sucessor de $9.999.999$ é $10.000.000$: o $+1$ "transborda" todas as casas, como um odômetro que volta ao zero e avança uma casa.

### Adição com transporte

Some $1.258 + 3.467$ coluna por coluna, **da direita para a esquerda**:

$$
\begin{array}{r}
1.258\\
+ 3.467\\
\hline
4.725
\end{array}
$$

Passo a passo:

1. Unidades: $8 + 7 = 15$. Escreva o $5$ e guarde o $1$ (que vale 1 dezena) para a próxima coluna.
2. Dezenas: $5 + 6 + 1 = 12$. Escreva o $2$ e guarde o $1$ (1 centena).
3. Centenas: $2 + 4 + 1 = 7$. Escreva o $7$.
4. Unidades de milhar: $1 + 3 = 4$. Escreva o $4$.

Resultado: $1.258 + 3.467 = 4.725$. O "transporte" nada mais é do que levar o que passou de 10 para a casa da esquerda — exatamente o valor posicional em ação.

### Subtração com empréstimo

Calcule $5.003 - 2.468$:

$$
\begin{array}{r}
5.003\\
- 2.468\\
\hline
2.535
\end{array}
$$

Passo a passo (olhando da direita para a esquerda):

1. Unidades: $3$ não dá para subtrair $8$. "Peça emprestado" da casa da esquerda.
2. Dezenas: é $0$, então peça de quem está à esquerda; centenas também é $0$, então pegue das unidades de milhar: $5$ vira $4$, e a cadeia de empréstimos chega às unidades: $3$ vira $13$.
3. Unidades: $13 - 8 = 5$. Dezenas: $9 - 6 = 3$. Centenas: $9 - 4 = 5$. Milhares: $4 - 2 = 2$.

Resultado: $5.003 - 2.468 = 2.535$. O empréstimo é a adição "desfeita": $2.535 + 2.468 = 5.003$, e essa é uma ótima forma de conferir.

### Multiplicação

Multiplique $145 \times 12$ quebrando o $12$ em $10 + 2$ (propriedade distributiva):

1. $145 \times 2 = 290$.
2. $145 \times 10 = 1.450$.
3. $290 + 1.450 = 1.740$.

$$
145 \times 12 = 1.740
$$

É exatamente isso que o "algoritmo" da multiplicação faz na coluna: multiplica por cada algarismo do segundo número (com o deslocamento certo) e soma os resultados parciais.

### Divisão (e o resto)

Divida $1.560 \div 12$ por tentativas parciais, da esquerda para a direita:

1. $15 \div 12 = 1$, resto $3$. Escreva $1$ no quociente.
2. Junte o próximo algarismo: $36 \div 12 = 3$, resto $0$. Escreva $3$.
3. Junte o último algarismo: $0 \div 12 = 0$. Escreva $0$.

Quociente: $130$, e $12 \times 130 = 1.560$, então a divisão é exata.

Quando não é exata, vale a **divisão euclidiana**: todo número $a$ pode ser escrito como

$$
a = b \times q + r \quad \text{com} \quad 0 \le r < b
$$

onde $b$ é o divisor, $q$ o quociente e $r$ o resto. Exemplo: $1.000 \div 7 = 142$ resto $6$, pois $7 \times 142 + 6 = 1.000$ e $6 < 7$.

### Estimativa: sua rede de segurança

Antes de calcular do jeito exato, arredonde e faça uma conta "de ballpark". Se o resultado estiver longe do estimado, houve erro.

Exemplo: $4.980 + 3.150$. Arredonde: $5.000 + 3.000 = 8.000$. A conta exata dá $8.130$ — perto de $8.000$, então o resultado é plausível. Se você tivesse obtido $1.930$ ou $13.130$, saberia na hora que algo saiu errado.

A mesma ideia serve para multiplicação e divisão: $145 \times 12$ é "quase $150 \times 12 = 1.800$", e $1.560 \div 12$ é "pouco menos de $1.600 \div 12 \approx 133$".

### Erros comuns

- **Contar as ordens a partir da esquerda.** As casas são contadas **da direita para a esquerda**; é por isso que $5$ em $502.318$ é centena de milhar, e não unidade.
- **Ignorar os zeros.** Em $502.318$, o $0$ das dezenas de milhar é essencial: sem ele, o número seria outro ($5.231$?).
- **Ler o ponto como vírgula.** Em números naturais brasileiros, o ponto separa **milhares** ($1.000 = mil$); a vírgula é para decimais, outro assunto.
- **Somar/subtrair sem alinhar pela direita.** Alinhe sempre unidades com unidades, dezenas com dezenas.
- **Esquecer o transporte ou o empréstimo** — e não conferir de volta com a operação inversa.

### Para aprofundar

Na página deste tema (Fundamentos — números e operações básicas) há um **vídeo** e **artigos** de referência indicados na seção de recursos: vale assistir e depois refazer cada exemplo desta lição no papel, sem olhar a solução. Entender números grandes é construir segurança posição por posição — e cada exercício conferido é uma posição a mais dominada.
