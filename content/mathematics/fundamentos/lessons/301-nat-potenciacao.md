---
skill: nat-potenciacao
title: "Potenciação"
---

A **potenciação** é uma multiplicação repetida: $a^n$ significa multiplicar a base $a$ por si mesma $n$ vezes. A base é $a$ e o expoente é $n$.

### Leitura e exemplos

- $2^3 = 2 \times 2 \times 2 = 8$ ("2 elevado a 3" ou "2 ao cubo").
- $5^2 = 5 \times 5 = 25$ ("5 elevado a 2" ou "5 ao quadrado").
- $10^4 = 10 \times 10 \times 10 \times 10 = 10.000$.

### Propriedades das potências (mesma base)

| Propriedade | Fórmula | Exemplo |
|---|---|---|
| Produto | $a^m \times a^n = a^{m+n}$ | $2^3 \times 2^2 = 2^5 = 32$ |
| Quociente | $a^m \div a^n = a^{m-n}$ | $2^5 \div 2^2 = 2^3 = 8$ |
| Potência de potência | $(a^m)^n = a^{m \cdot n}$ | $(2^3)^2 = 2^6 = 64$ |
| Potência de produto | $(ab)^n = a^n \times b^n$ | $(2 \times 3)^2 = 2^2 \times 3^2 = 36$ |
| Expoente zero | $a^0 = 1$ ($a \ne 0$) | $7^0 = 1$ |

### Atenção ao sinal (erro clássico)

$$(-2)^4 = (-2)\times(-2)\times(-2)\times(-2) = 16$$
$$-2^4 = -(2\times2\times2\times2) = -16$$

O parênteses muda tudo: $(-a)^n$ eleva o número negativo; $-a^n$ eleva só o positivo e depois inverte o sinal.

**Exemplo 5.** $3^2 \times 3^4 = 3^{2+4} = 3^6 = 729$.

**Exemplo 6.** $(5^2)^3 = 5^{2\times3} = 5^6 = 15.625$.

**Exemplo 7.** $a \cdot a^3 \neq a^4$? Na verdade $a \cdot a^3 = a^1 \cdot a^3 = a^{1+3} = a^4$. O erro comum é pensar que $a \cdot a^3 = a^3$ (esquecer que o $a$ solto tem expoente 1).

### Erros comuns

- **Somar expoentes de bases diferentes**: $2^3 \times 3^2 \neq 6^5$. Só se somam expoentes com a **mesma base**.
- **Multiplicar expoentes na potência de produto**: $(ab)^n = a^n b^n$, não $(ab)^{n^2}$.
- **Confundir $(-a)^n$ com $-a^n$**: veja o exemplo acima.

### Conexões

Potenciação é a operação inversa da radiciação (lição seguinte) e aparece em notação científica, juros compostos e crescimento exponencial.
