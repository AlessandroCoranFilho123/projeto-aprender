---
skill: mat14-inclinacao-de-retas
title: "Inclinação de retas"
---

A inclinação de uma reta mede o quão "inclinada" ela está em relação ao eixo x. No plano cartesiano, ela se expressa pelo coeficiente angular e permite classificar retas como paralelas ou perpendiculares — relações fundamentais em geometria analítica.

### Notação

O coeficiente angular $m$ de uma reta que passa por $(x_1, y_1)$ e $(x_2, y_2)$ é:

$$m = \frac{y_2 - y_1}{x_2 - x_1}$$

Ele é também a tangente do ângulo $\theta$ que a reta forma com o eixo x positivo:

$$m = \tan(\theta)$$

Relações entre retas:

- **Paralelas**: têm o mesmo coeficiente angular ($m_1 = m_2$), mas interceptos diferentes.
- **Perpendiculares**: o produto de seus coeficientes angulares é $-1$ ($m_1 \cdot m_2 = -1$), exceto nos casos envolvendo retas verticais.
- Uma reta **vertical** ($x = \text{constante}$) não tem coeficiente angular definido (divisão por zero).
- Uma reta **horizontal** ($y = \text{constante}$) tem coeficiente angular $m = 0$.

### Exemplo

Verifique se as retas de coeficientes angulares $2$ e $-\frac{1}{2}$ são perpendiculares.

Calcule o produto:

$$2 \times \left(-\frac{1}{2}\right) = -1$$

Como o produto é $-1$, as retas são perpendiculares.

Outro exemplo: a reta $y = x$ tem coeficiente angular $1$, então forma com o eixo x um ângulo $\theta$ tal que $\tan(\theta) = 1$, ou seja, $\theta = 45^\circ$.

### Erros comuns

- Achar que retas com o mesmo coeficiente angular são a mesma reta: elas podem ser paralelas e distintas.
- Esquecer que o produto $-1$ vale apenas para retas não verticais; a reta vertical é perpendicular à reta horizontal, mas o coeficiente angular da vertical não existe.
- Confundir o coeficiente angular com o ângulo em si: $m = \tan(\theta)$, não $m = \theta$.

Este tópico pertence ao tema **Geometria analítica — geometria utilizando álgebra** e está no nível **intermediário**. Pressupõe a equação da reta e prepara a equação da circunferência e o estudo de cônicas.