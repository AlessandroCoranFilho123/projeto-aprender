---
skill: mat05-divisao-proporcional
title: "Divisão proporcional"
---

A **divisão proporcional** distribui um total em partes que guardam uma razão fixa entre si. É o mecanismo por trás de repartição de lucros, rateio de despesas, divisão de heranças e sorteios proporcionais a apostas ou a tempo de serviço.

Existem dois tipos, conforme a razão seja **direta** ou **inversa** em relação às partes.

### Divisão diretamente proporcional

Dividir $T$ em partes diretamente proporcionais a $a$, $b$ e $c$ significa encontrar partes $p_1, p_2, p_3$ tais que:

$$
\frac{p_1}{a} = \frac{p_2}{b} = \frac{p_3}{c} = k
$$

O método é sistemático:

1. **Some** as partes da razão: $S = a + b + c$.
2. Ache a constante: $k = T \div S$ (o valor de "cada parte" da razão).
3. Multiplique: $p_1 = a \cdot k$, $p_2 = b \cdot k$, $p_3 = c \cdot k$.

**Exemplo resolvido.** Divida R\$ 900 entre três sócios diretamente proporcionais a 2, 3 e 4 (suas cotas de investimento).

1. $S = 2 + 3 + 4 = 9$.
2. $k = 900 \div 9 = 100$.
3. Partes: $2 \times 100 = 200$, $3 \times 100 = 300$, $4 \times 100 = 400$.

**Verificação:** $200 + 300 + 400 = 900$ ✓ e $200:300:400 = 2:3:4$ (simplifique por 100) ✓.

### Divisão inversamente proporcional

Agora as partes guardam razão **inversa** com os números da razão: quem "pesa" 1 recebe o **dobro** de quem pesa 2. Formalmente, as partes são proporcionais aos **inversos**:

$$
p_1 : p_2 : p_3 = \frac{1}{a} : \frac{1}{b} : \frac{1}{c}
$$

O método:

1. **Inverta** a razão: escreva $\frac{1}{a} : \frac{1}{b} : \frac{1}{c}$.
2. **Equalize os inversos** multiplicando todos pelo mínimo múltiplo comum (MMC) dos denominadores, para obter uma razão de inteiros.
3. Aplique o método direto sobre a razão invertida.

**Exemplo resolvido.** Divida R\$ 660 de forma inversamente proporcional a 1, 2 e 3.

1. Inversos: $\frac{1}{1} : \frac{1}{2} : \frac{1}{3} = 1 : \frac{1}{2} : \frac{1}{3}$.
2. MMC dos denominadores $= 6$. Multiplique tudo por 6: $6 : 3 : 2$.
3. $S = 6 + 3 + 2 = 11$; $k = 660 \div 11 = 60$.
4. Partes: $6 \times 60 = 360$, $3 \times 60 = 180$, $2 \times 60 = 120$.

**Verificação:** $360 + 180 + 120 = 660$ ✓. E o produto parte × peso é constante: $360 \times 1 = 360$, $180 \times 2 = 360$, $120 \times 3 = 360$ ✓ — essa é a assinatura da divisão inversa.

### Por que a inversão funciona

Na divisão inversa, o produto "parte × peso" deve ser o mesmo para todos: $p_i \cdot a_i = k$. Logo $p_i = k / a_i$, ou seja, as partes são proporcionais aos inversos $1/a_i$. Ignorar a inversão é o erro mais comum: dividir 660 "diretamente" a 1, 2, 3 daria 110, 220, 330 — a ordem das partes ficaria invertida em relação ao correto.

### Erros comuns

- **Esquecer de somar as partes.** O denominador correto é $S = a+b+c$ (ou a soma da razão invertida), nunca o maior termo.
- **Não verificar a soma.** As partes devem somar exatamente o total; se não somarem, houve erro em $k$.
- **Inverter sem equalizar.** Com $\frac{1}{2}$ e $\frac{1}{3}$ na razão, multiplique pelo MMC (6) antes de dividir o total; trabalhar com frações soltas é fonte de erro.
- **Confundir os dois tipos.** "Inversamente proporcional A 2 e 3" não é "diretamente proporcional a 2 e 3": as partes trocam de tamanho relativo (a menor razão recebe a maior parte).

### Conexões

A divisão proporcional aplica diretamente a propriedade fundamental ($\frac{a}{b} = \frac{c}{d} \iff ad = bc$) e a noção de constante ($y = kx$ ou $x \cdot y = k$). O skill seguinte, **Escalas**, é um caso particular de divisão proporcional aplicada a mapas e plantas — com a particularidade de exigir conversão de unidades.