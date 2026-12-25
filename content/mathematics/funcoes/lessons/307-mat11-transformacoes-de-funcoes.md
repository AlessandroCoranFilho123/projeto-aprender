---
skill: mat11-transformacoes-de-funcoes
title: "Transformações de funções"
---

Transformar uma função significa mover, espelhar ou esticar seu gráfico sem mudar a família a que ela pertence. Partindo de uma função base $f(x)$, cria-se $g(x)$ alterando a entrada ($x$) ou a saída ($f(x)$). Essas regras valem para qualquer função: afim, quadrática, modular, exponencial, etc. Este tópico consolida o estudo de gráficos iniciado nas skills anteriores e é usada no estudo completo de funções para localizar vértices e assíntotas.

### Notação e regras

| Transformação | Efeito no gráfico |
|---|---|
| $f(x) + k$, $k > 0$ | desloca $k$ unidades para **cima** |
| $f(x) + k$, $k < 0$ | desloca $|k|$ unidades para **baixo** |
| $f(x + h)$, $h > 0$ | desloca $h$ unidades para a **esquerda** |
| $f(x + h)$, $h < 0$ | desloca $|h|$ unidades para a **direita** |
| $-f(x)$ | reflete em relação ao **eixo x** |
| $f(-x)$ | reflete em relação ao **eixo y** |

### Exemplo passo a passo

Seja $f(x) = x^2$ e $g(x) = (x - 3)^2 + 2$. O vértice de $f$ é $(0, 0)$. Ache o vértice de $g$.

1. A forma $(x - h)^2 + k$ tem vértice $(h, k)$.
2. Aqui $h = 3$ (deslocamento 3 para a direita) e $k = 2$ (deslocamento 2 para cima).
3. Vértice de $g$: $(3, 2)$. Soma das coordenadas: $3 + 2 = 5$.

### Erros comuns

- Achar que $f(x + h)$ com $h > 0$ desloca para a direita: é o **contrário**, vai para a esquerda (antiintuitivo, pois age na entrada).
- Confundir $-f(x)$ (reflexão no eixo x, inverte $y$) com $f(-x)$ (reflexão no eixo y, inverte $x$).
- Esquecer que transformações dentro dos parênteses atuam em $x$ (efeito "invertido") e fora atuam em $y$ (efeito direto).
