---
skill: mat30-teorema-chines-dos-restos
title: "Teorema chinês dos restos"
---

O teorema chinês dos restos (TCR) diz que, dado um sistema de congruências com módulos dois a dois coprimos, existe uma solução e ela é única módulo o produto dos módulos. É o princípio de "dividir para conquistar" da aritmética modular.

No nível avançado, espera-se que você conecte o tópico a definições mais gerais, analise casos-limite e explique o raciocínio com precisão.

**Neste tópico:** resolver sistemas de congruências com módulos apropriados.

### Enunciado

Se $n_1, n_2, \dots, n_k$ são dois a dois coprimos, o sistema

$$
\begin{aligned}
x &\equiv r_1 \pmod{n_1}\\
x &\equiv r_2 \pmod{n_2}\\
&\;\vdots\\
x &\equiv r_k \pmod{n_k}
\end{aligned}
$$

tem solução, e toda solução é congruente módulo $N = n_1 \cdot n_2 \cdots n_k$.

### Exemplo: o problema de Sun Zi

Sun Zi (século III) pedia um número com restos 2, 3 e 2 nas divisões por 3, 5 e 7:

$$
x \equiv 2 \pmod 3,\qquad x \equiv 3 \pmod 5,\qquad x \equiv 2 \pmod 7.
$$

Os módulos 3, 5, 7 são dois a dois coprimos, então o TCR se aplica e a solução é única módulo $3 \cdot 5 \cdot 7 = 105$.

Verifique $x = 23$:

- $23 = 7 \cdot 3 + 2 \implies 23 \equiv 2 \pmod 3$ ✓
- $23 = 4 \cdot 5 + 3 \implies 23 \equiv 3 \pmod 5$ ✓
- $23 = 3 \cdot 7 + 2 \implies 23 \equiv 2 \pmod 7$ ✓

Logo a solução é $x \equiv 23 \pmod{105}$, e o menor positivo é 23.

### Condição necessária

Os módulos devem ser dois a dois coprimos. Sem isso, os restos podem ser incompatíveis (ex. $x \equiv 1 \pmod 2$ e $x \equiv 0 \pmod 4$ não tem solução, pois o primeiro exige ímpar e o segundo exige par).

### Isomorfismo

O TCR estabelece um isomorfismo de anéis

$$
\mathbb{Z}/(n_1 n_2)\mathbb{Z} \;\cong\; \mathbb{Z}/n_1\mathbb{Z} \times \mathbb{Z}/n_2\mathbb{Z},
$$

ou seja, um resto módulo o produto corresponde unicamente a um par de restos locais.

### Aplicação no RSA

O TCR é usado na decodificação rápida do RSA: trabalha-se módulo $p$ e módulo $q$ separadamente e depois se costra o resultado, o que é muito mais rápido que trabalhar direto módulo $n = pq$.

### Erros comuns

- Aplicar o TCR quando os módulos não são coprimos: a solução pode não existir ou não ser única.
- Esquecer que a unicidade é módulo o produto $n_1 n_2 \cdots n_k$, não módulo cada $n_i$.
- Confundir "menor solução positiva" com "única solução": há infinitas, diferindo por múltiplos do produto dos módulos.
