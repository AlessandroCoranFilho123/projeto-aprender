---
skill: mat24-definicao-de-derivada
title: "Definição de derivada"
---

A derivada mede a **taxa de variação instantânea**: de quanto em quanto uma função muda em um ponto exato. Geometricamente, é o coeficiente angular da reta tangente à curva naquele ponto. Ela nasce como o limite da taxa de variação média quando o intervalo encolhe até zero.

**Neste tópico:** compreender derivadas como limites de taxas de variação. Este tópico pertence ao tema **Cálculo diferencial — derivadas e taxas de variação** e está no nível **intermediário**.

### Notação

$$
f'(x) = \lim_{h \to 0} \frac{f(x+h) - f(x)}{h}
$$

O numerador $f(x+h) - f(x)$ é a variação da função; o denominador $h$ é a variação de $x$. A razão é a inclinação da reta secante, e o limite $h \to 0$ transforma a secante na tangente.

### Exemplo passo a passo

Calcule $f'(x)$ para $f(x) = x^2$ usando a definição, e depois encontre $f'(3)$.

$$
f'(x) = \lim_{h \to 0} \frac{(x+h)^2 - x^2}{h}
$$

Expanda $(x+h)^2 = x^2 + 2xh + h^2$:

$$
f'(x) = \lim_{h \to 0} \frac{x^2 + 2xh + h^2 - x^2}{h}
$$

$$
f'(x) = \lim_{h \to 0} \frac{2xh + h^2}{h} = \lim_{h \to 0} (2x + h)
$$

Com $h \to 0$:

$$
f'(x) = 2x
$$

Avaliando em $x = 3$:

$$
f'(3) = 2 \times 3 = 6
$$

### Erros comuns

- **Esquecer o limite $h \to 0$:** a definição não é apenas a razão de incrementos; é o limite dessa razão quando $h$ tende a zero.
- **Confundir taxa média com instantânea:** a taxa média vale em um intervalo; a derivada vale em um ponto.
- **Tentar substituir $h=0$ antes de simplificar:** a expressão original dá $0/0$ em $h=0$; é preciso simplificar (cancelar $h$) antes de tomar o limite.

### Conexão com o próximo tópico

Com a definição em mãos, as **regras de derivação** (skill 202) permitem derivar sem recorrer ao limite direto a cada vez: potência, soma, produto e quociente.
