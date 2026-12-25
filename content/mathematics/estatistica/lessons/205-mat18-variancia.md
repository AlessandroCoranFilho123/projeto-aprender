---
skill: mat18-variancia
title: "Variância"
---

A **variância** mede o quanto os valores de um conjunto se afastam, em média, da média aritmética. Enquanto a amplitude só olha os extremos, a variância considera **todos** os dados. Quanto maior a variância, mais dispersos estão os valores.

Esta lição pressupõe a média aritmética (nível 104) e a amplitude (nível 204).

### A fórmula (variância populacional)

Para um conjunto de $n$ valores $x_1, \dots, x_n$ com média $\mu$:

$$
\sigma^2 = \frac{\sum_{i=1}^{n} (x_i - \mu)^2}{n}
$$

O símbolo $\sigma^2$ se lê "sigma ao quadrado" e representa a variância populacional. Cada termo $(x_i - \mu)^2$ é o desvio ao quadrado (deixa tudo positivo e penaliza desvios grandes).

### Exemplo passo a passo

Conjunto: 3, 5, 7, 9 (média = 6).

1. Calcule os desvios em relação à média:
   - $3 - 6 = -3$, $(-3)^2 = 9$
   - $5 - 6 = -1$, $(-1)^2 = 1$
   - $7 - 6 = 1$, $1^2 = 1$
   - $9 - 6 = 3$, $3^2 = 9$
2. Some os quadrados: $9 + 1 + 1 + 9 = 20$.
3. Divida por $n = 4$: $20 \div 4 = 5$.

$$
\sigma^2 = \frac{(3-6)^2 + (5-6)^2 + (7-6)^2 + (9-6)^2}{4} = \frac{9+1+1+9}{4} = \frac{20}{4} = 5
$$

A variância populacional é 5.

Outro exemplo: 2, 4, 4, 4, 5, 5, 7, 9 (média = 5, $n = 8$).

Quadrados dos desvios: $(-3)^2=9$, $(-1)^2=1$, $(-1)^2=1$, $(-1)^2=1$, $0^2=0$, $0^2=0$, $2^2=4$, $4^2=16$.

Soma: $9+1+1+1+0+0+4+16 = 32$.

Variância: $32 \div 8 = 4$.

### Unidades da variância

Como elevamos ao quadrado, a unidade da variância é a unidade dos dados ao quadrado. Se os dados estão em cm, a variância está em cm². Por isso, para voltar à unidade original, usamos a **raiz quadrada da variância**, que é o desvio padrão (lição 206).

### Erros comuns

- **Esquecer de elevar ao quadrado cada desvio antes de somar.** Se somar desvios diretamente, positivos e negativos se cancelam e dão (quase) sempre zero.
- **Dividir pelo número errado.** A variância populacional divide por $n$; a amostral divide por $n-1$ (ver lições de inferência). Neste nível usamos a populacional.
- **Achar que variância pode ser negativa.** É média de quadrados, então é sempre $\ge 0$ (é zero só quando todos os valores são iguais).

### Conexões

A variância quantifica a dispersão considerando todos os valores. O **desvio padrão** (lição 206) tira a raiz quadrada para retornar à unidade original dos dados.
