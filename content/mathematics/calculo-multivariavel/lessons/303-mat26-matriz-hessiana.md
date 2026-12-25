---
skill: mat26-matriz-hessiana
title: "Matriz Hessiana"
---

A matriz Hessiana reúne as derivadas parciais de segunda ordem de uma função e é a ferramenta que classifica pontos críticos em duas ou mais variáveis.

Esta lição está no nível **avançado** do tema Cálculo multivariável. Pressupõe multiplicadores de Lagrange (`mat26-multiplicadores-de-lagrange`) e prepara campos vetoriais (`mat26-campos-vetoriais`).

### Definição

Para $f(x, y)$ de classe $C^2$, a Hessiana é

$$
H = \begin{pmatrix}
f_{xx} & f_{xy} \\
f_{yx} & f_{yy}
\end{pmatrix}
$$

Sob continuidade das derivadas mistas (teorema de Schwarz), $f_{xy} = f_{yx}$, então a Hessiana é simétrica.

Seu determinante

$$
D = \det(H) = f_{xx}\,f_{yy} - f_{xy}^2
$$

é usado no teste da segunda derivada (ver lição de máximos e mínimos).

**Exemplo.** Para $f(x, y) = x^3 + y^3$, monte a Hessiana e calcule $f_{xx}$ em $(1, 1)$.

1. Primeiras: $f_x = 3x^2$, $f_y = 3y^2$.
2. Segundas: $f_{xx} = 6x$, $f_{yy} = 6y$, $f_{xy} = f_{yx} = 0$.
3. Hessiana:

$$
H = \begin{pmatrix}
6x & 0 \\
0 & 6y
\end{pmatrix}
$$

4. Em $(1, 1)$: $f_{xx} = 6 \cdot 1 = 6$, e $\det(H) = 6 \cdot 6 - 0 = 36 > 0$.

### Erros comuns

- Achar que $f_{xy}$ e $f_{yx}$ podem ser diferentes sem mais: são iguais quando as derivadas mistas são contínuas.
- Confundir a Hessiana (matriz de segundas) com o gradiente (vetor de primeiras).
- Esquecer que o determinante $D$ sozinho não classifica: precisa do sinal de $f_{xx}$ quando $D > 0$.
