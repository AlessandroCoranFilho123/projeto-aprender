---
skill: mat08-equacoes-modulares
title: "Equações modulares"
---

O **módulo** (ou valor absoluto) de um número, escrito $|x|$, mede a **distância** de $x$ até zero na reta numérica — por isso nunca é negativo: $|5| = 5$, $|-5| = 5$, $|0| = 0$. Uma **equação modular** é uma equação em que a incógnita aparece dentro (ou fora) de módulos, como $|x - 2| = 3$ ou $|x - 1| = |x + 1|$. Resolver exige traduzir a distância em linguagem algébrica — e, muitas vezes, abrir a equação em **casos**.

### Notação e a definição de módulo

$$
|x| = \begin{cases} x, & \text{se } x \geq 0, \\ -x, & \text{se } x < 0. \end{cases}
$$

Lê-se: se $x$ é positivo (ou zero), o módulo é ele mesmo; se é negativo, o módulo é o seu **oposto** (que fica positivo). Observe que $-x$ aqui não é "número negativo": se $x = -5$, então $-x = 5$.

### A equação básica: $|A| = k$

A pergunta "$|A| = k$?" é a pergunta "que números estão a distância $k$ da origem?". A resposta depende do sinal de $k$:

- **$k > 0$:** dois números estão a distância $k$ de zero: $A = k$ **ou** $A = -k$. A equação se abre em dois casos.
- **$k = 0$:** só zero está a distância zero: $A = 0$ (solução única).
- **$k < 0$:** distância é sempre $\geq 0$: **nenhuma solução**. $|x| = -3$ não tem solução, ponto final.

### Exemplos passo a passo

**Exemplo 1.** Resolva $|x - 2| = 3$.

1. $k = 3 > 0$, então dois casos:
   - $x - 2 = 3 \Rightarrow x = 5$;
   - $x - 2 = -3 \Rightarrow x = -1$.
2. Verificação: $|5 - 2| = 3$ ✓ e $|-1 - 2| = |-3| = 3$ ✓.

Leitura geométrica: os números a distância $3$ de $2$ são $5$ (três passos à direita) e $-1$ (três passos à esquerda).

**Exemplo 2.** Resolva $|3x - 1| = 5$.

1. Dois casos:
   - $3x - 1 = 5 \Rightarrow 3x = 6 \Rightarrow x = 2$;
   - $3x - 1 = -5 \Rightarrow 3x = -4 \Rightarrow x = -\frac{4}{3}$.
2. Verificação: $|3 \times 2 - 1| = 5$ ✓ e $\left|3 \times \left(-\frac{4}{3}\right) - 1\right| = |-4 - 1| = 5$ ✓.

A maior solução é $2$.

**Exemplo 3 (sem solução).** Resolva $|x + 4| = -2$.

$k = -2 < 0$: módulo nunca é negativo. **Nenhuma solução** — não existe $x$ real com $|x + 4| = -2$.

**Exemplo 4 (dois módulos).** Resolva $|x - 1| = |x + 1|$.

Método 1 (leitura geométrica): $x$ deve estar à **mesma distância** de $1$ e de $-1$. O único ponto equidistante é o ponto médio: $x = 0$ (distância $1$ para ambos).

Método 2 (algébrico): se $|A| = |B|$, então $A = B$ ou $A = -B$:

- $x - 1 = x + 1 \Rightarrow -1 = 1$ (impossível: nenhum $x$);
- $x - 1 = -(x + 1) \Rightarrow x - 1 = -x - 1 \Rightarrow 2x = 0 \Rightarrow x = 0$ ✓.

Verificação: $|0 - 1| = 1$ e $|0 + 1| = 1$ ✓. Solução única: $x = 0$.

### O método dos casos (quando os dois lados têm módulo)

Para equações como $|2x - 1| = |x + 3|$, existe também o método geral:

1. Ache os **pontos de corte**: onde cada expressão dentro do módulo zera ($2x - 1 = 0 \Rightarrow x = \frac{1}{2}$; $x + 3 = 0 \Rightarrow x = -3$).
2. A reta fica dividida em **intervalos** por esses pontos; em cada intervalo, cada expressão tem sinal fixo, e os módulos podem ser abertos sem $|\cdot|$ (trocando por $\pm$ da expressão conforme o sinal).
3. Resolva a equação **sem módulos** em cada intervalo e **mantenha apenas as soluções que pertencem àquele intervalo**.
4. Una as soluções válidas de todos os intervalos.

O erro típico é aceitar uma solução fora do intervalo em que ela foi obtida — ela precisa ser verificada no intervalo (ou na equação original).

### Erros comuns

- **Esquecer o segundo caso.** $|x - 2| = 3$ tem **duas** soluções ($5$ e $-1$); quem resolve só $x - 2 = 3$ responde metade.
- **Achar que $|A| = k$ com $k < 0$ tem solução $\pm$.** Distância negativa não existe: nenhuma solução.
- **Escrever $|x| = -x$ "sempre".** Só quando $x \leq 0$; para $x > 0$, $|x| = x$.
- **No método dos casos, aceitar soluções fora do intervalo.** Cada caso vale apenas na sua faixa; a solução precisa ser conferida lá (ou na equação original).
- **Elevar ao quadrado sem plano.** $|A| = |B|$ pode ser resolvida por $A^2 = B^2$ (que é o mesmo), mas em $|A| = B$ com $B$ possivelmente negativo, elevar ao quadrado gera raízes estranhas — o caminho seguro é a definição em casos.

### E agora?

Você já lidou com equações que se ramificam em casos (como as irracionais com domínio, no skill 204). O próximo skill, **Equações trigonométricas** (304), traz mais uma ramificação, mas periódica: seno, cosseno e tangente **repetem seus valores** a cada volta, e cada solução encontrada gera uma **família infinita** de soluções. Aprender a escrever essas famílias será o desafio central.