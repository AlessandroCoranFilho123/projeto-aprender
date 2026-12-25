---
skill: mat26-funcoes-de-duas-variaveis
title: "Funções de duas variáveis"
---

No cálculo de uma variável, uma função associa a cada número $x$ um único valor $f(x)$. No cálculo multivariável, uma função de duas variáveis associa a cada ponto $(x, y)$ do plano um único valor real $z = f(x, y)$. Pense na temperatura de uma placa metálica: ela depende do ponto onde você mede, ou seja, de duas coordenadas ao mesmo tempo.

Esta lição é o ponto de partida do tema **Cálculo multivariável — funções de várias variáveis** (habilidade `mat26`, nível **básico**). Ela pressupõe apenas funções de uma variável e o plano cartesiano, e prepara o próximo skill (`mat26-dominio-e-imagem-multivariaveis`), que identifica onde essas funções estão definidas e quais valores atingem.

### Notação

Uma função de duas variáveis é escrita como

$$
f: D \subseteq \mathbb{R}^2 \to \mathbb{R}, \qquad (x, y) \mapsto z = f(x, y)
$$

- $x$ e $y$ são as **variáveis independentes**.
- $z = f(x, y)$ é a **variável dependente** (a imagem).
- $D \subseteq \mathbb{R}^2$ é o **domínio**: o conjunto dos pares $(x, y)$ para os quais $f$ está definida.
- O gráfico de $f$ é uma superfície no espaço tridimensional, com os eixos $x$, $y$ no "chão" e $z$ como altura.

**Exemplo.** Considere $f(x, y) = x^2 + y^2$. Em $(3, 4)$:

$$
f(3, 4) = 3^2 + 4^2 = 9 + 16 = 25
$$

O ponto $(3, 4)$ do plano corresponde à altura $z = 25$ na superfície.

### Curvas de nível

Como não conseguimos desenhar facilmente uma superfície 3D no papel, usamos **curvas de nível**: para uma constante $c$, o conjunto de pontos $(x, y)$ onde $f(x, y) = c$ é uma curva no plano. Cada curva é uma "cota" de mesma altura, como nos mapas topográficos.

Para $f(x, y) = x^2 + y^2$, a curva de nível $c = 25$ é $x^2 + y^2 = 25$, ou seja, a circunferência de raio 5 centrada na origem.

### Erros comuns

- Achar que a função retorna "dois valores" (um para $x$, outro para $y$): ela retorna **um único valor real** $f(x, y)$.
- Confundir domínio (pares de entrada) com imagem (valores de saída).
- Esquecer que $(x, y)$ e $(y, x)$ podem gerar valores diferentes quando a função não é simétrica (ex.: $f(x, y) = x - y$).
