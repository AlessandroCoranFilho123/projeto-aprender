---
skill: mat26-limites-de-varias-variaveis
title: "Limites de várias variáveis"
---

No cálculo de uma variável, $x$ se aproxima de $a$ por dois lados (esquerda e direita). Com duas variáveis, $(x, y)$ se aproxima de $(a, b)$ por **infinitos caminhos** no plano. Por isso, o limite só existe se a função se aproxima do mesmo valor independentemente do caminho escolhido.

Esta lição está no nível **intermediário** do tema Cálculo multivariável. Pressupõe domínio e imagem (`mat26-dominio-e-imagem-multivariaveis`) e prepara as derivadas parciais (`mat26-derivadas-parciais`).

### Definição

Dizemos que

$$
\lim_{(x,y)\to(a,b)} f(x, y) = L
$$

se, para todo caminho no plano que leva $(x, y)$ a $(a, b)$, os valores $f(x, y)$ se aproximam de $L$. Se existirem dois caminhos com limites diferentes, o limite **não existe**.

**Exemplo.** Mostre que o limite de $\dfrac{xy}{x^2 + y^2}$ na origem não existe.

Pelo eixo $x$ ($y = 0$):

$$
\frac{x \cdot 0}{x^2 + 0} = \frac{0}{x^2} = 0 \quad \longrightarrow \quad 0
$$

Pela reta $y = x$:

$$
\frac{x \cdot x}{x^2 + x^2} = \frac{x^2}{2x^2} = \frac{1}{2} \quad \longrightarrow \quad \frac{1}{2}
$$

Como $0 \neq \frac{1}{2}$, o limite depende do caminho e **não existe**.

### Limites por substituição direta

Polinômios e funções racionais (onde o denominador não se anula) são contínuas, então o limite vale por substituição direta.

**Exemplo.** $\lim_{(x,y)\to(1,2)} (x + y)$.

A função é contínua, então:

$$
\lim_{(x,y)\to(1,2)} (x + y) = 1 + 2 = 3
$$

### Erros comuns

- Achar que basta testar caminhos retas (ou apenas o eixo $x$ e o eixo $y$): basta **um** caminho parabólico discordar para o limite não existir.
- Confundir "limite não existe" com "limite é infinito".
- Esquecer que o ponto $(a, b)$ pode não pertencer ao domínio; o limite olha a vizinhança, não o valor no ponto.
