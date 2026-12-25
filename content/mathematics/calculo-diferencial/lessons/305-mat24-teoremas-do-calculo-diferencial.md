---
skill: mat24-teoremas-do-calculo-diferencial
title: "Teoremas do cálculo diferencial"
---

Dois teoremas centrais conectam a derivada local ao comportamento global da função. O **teorema do valor médio** diz que, em algum ponto, a taxa instantânea iguala a taxa média do intervalo. O **teorema de Rolle** é o caso especial em que a função tem o mesmo valor nas extremidades.

**Neste tópico:** estudar os teoremas de Rolle, do valor médio e outras propriedades. Este tópico pertence ao tema **Cálculo diferencial — derivadas e taxas de variação** e está no nível **avançado**.

### Notação

**Teorema do Valor Médio (TVM):** se $f$ é contínua em $[a,b]$ e derivável em $(a,b)$, existe $c \in (a,b)$ tal que

$$
f'(c) = \frac{f(b) - f(a)}{b - a}
$$

**Teorema de Rolle:** se, além disso, $f(a) = f(b)$, então existe $c \in (a,b)$ com $f'(c) = 0$.

### Exemplo passo a passo

Para $f(x) = x^2$ em $[0, 2]$, encontre $c$ do TVM.

Taxa média:

$$
\frac{f(2) - f(0)}{2 - 0} = \frac{4 - 0}{2} = 2
$$

$$
f'(x) = 2x
$$

Igualando: $2c = 2 \Rightarrow c = 1$. Então em $c = 1$ a tangente é paralela à secante dos pontos $(0,0)$ e $(2,4)$.

### Erros comuns

- **Esquecer as hipóteses:** o TVM exige continuidade em $[a,b]$ e derivabilidade em $(a,b)$. Se falhar (exemplo: $f(x) = |x|$ em $[-1,1]$, não derivável em $0$), o teorema não se aplica.
- **Confundir Rolle com TVM geral:** Rolle exige $f(a) = f(b)$; o TVM vale para quaisquer alturas.
- **Achar que $c$ é único:** o teorema garante a **existência** de ao menos um $c$, pode haver mais.

### Conexão com o próximo tópico

Esses teoremas fecham o círculo das aplicações da derivada e introduzem a ideia de derivadas sucessivas, tema das **derivadas de ordem superior** (skill 306).
