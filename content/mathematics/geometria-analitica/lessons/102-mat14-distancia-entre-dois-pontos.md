---
skill: mat14-distancia-entre-dois-pontos
title: "Distância entre dois pontos"
---

A distância entre dois pontos no plano cartesiano é o comprimento do segmento que os une. Em vez de medir com uma régua, usamos as coordenadas dos pontos e o teorema de Pitágoras: as diferenças entre as abscissas e entre as ordenadas formam os catetos de um triângulo retângulo, e a distância é a hipotenusa.

### Notação

Para dois pontos $A(x_1, y_1)$ e $B(x_2, y_2)$, a distância $d$ é:

$$d = \sqrt{(x_2 - x_1)^2 + (y_2 - y_1)^2}$$

A ordem dos pontos não afeta o resultado, pois elevar ao quadrado elimina o sinal das diferenças.

### Exemplo

Calcule a distância entre $A(1, 2)$ e $B(4, 6)$.

1. Diferença das abscissas: $x_2 - x_1 = 4 - 1 = 3$.
2. Diferença das ordenadas: $y_2 - y_1 = 6 - 2 = 4$.
3. Quadrados: $3^2 = 9$ e $4^2 = 16$.
4. Soma: $9 + 16 = 25$.
5. Raiz quadrada: $d = \sqrt{25} = 5$.

$$d = \sqrt{(4-1)^2 + (6-2)^2} = \sqrt{9 + 16} = \sqrt{25} = 5$$

A distância entre $A$ e $B$ é 5 unidades.

### Erros comuns

- Esquecer de elevar as diferenças ao quadrado antes de somar.
- Somar as diferenças diretamente ($3 + 4 = 7$) em vez de usar a fórmula completa.
- Tentar aplicar a fórmula do plano a pontos do espaço tridimensional (lá são três coordenadas).

Este tópico pertence ao tema **Geometria analítica — geometria utilizando álgebra** e está no nível **básico**. Pressupõe o sistema de coordenadas cartesianas e prepara o cálculo do ponto médio e da equação da reta.