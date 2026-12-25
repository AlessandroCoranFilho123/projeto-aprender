---
skill: mat24-regra-da-cadeia
title: "Regra da cadeia"
---

Muitas funções são **compostas**: uma função "dentro" de outra, como $(3x+1)^5$ ou $\sin(2x)$. Para derivá-las, usamos a **regra da cadeia**: derivada de fora vezes derivada de dentro.

**Neste tópico:** derivar funções compostas. Este tópico pertence ao tema **Cálculo diferencial — derivadas e taxas de variação** e está no nível **intermediário**.

### Notação

Se $y = f(g(x))$, então

$$
\frac{dy}{dx} = f'(g(x)) \cdot g'(x)
$$

Em palavras: derive a função externa avaliada na interna, e multiplique pela derivada da interna.

### Exemplo passo a passo

Derive $h(x) = (3x + 1)^5$.

Função externa: $(\cdot)^5$, cuja derivada é $5(\cdot)^4$. Função interna: $3x + 1$, cuja derivada é $3$.

Aplicando a cadeia:

$$
h'(x) = 5(3x + 1)^4 \cdot 3 = 15(3x + 1)^4
$$

Outro exemplo com seno: $\dfrac{d}{dx} \sin(3x) = \cos(3x) \cdot 3 = 3\cos(3x)$.

### Erros comuns

- **Esquecer de multiplicar pela derivada de dentro:** é o erro mais frequente. $(3x+1)^5$ não deriva em $5(3x+1)^4$, mas em $15(3x+1)^4$.
- **Derivar a interna duas vezes:** a interna aparece apenas uma vez, como fator multiplicador.
- **Não reconhecer a composição:** toda função da forma $f(\text{algo que não é só }x)$ pede a cadeia.

### Conexão com o próximo tópico

A cadeia é a ferramenta que permite derivar funções **trigonométricas compostas** (skill 204), como $\sin(3x)$ e $\cos(2x)$.
