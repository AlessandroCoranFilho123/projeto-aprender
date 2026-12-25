---
skill: mat30-teorema-de-fermat
title: "Teorema de Fermat"
---

O pequeno teorema de Fermat é uma ferramenta central da aritmética modular: ele reduz potências enormes módulo um primo, viabilizando cálculos que seriam impossíveis à mão.

No nível intermediário, você deve combinar esse conceito com os anteriores (aritmética modular, congruências), escolher o método adequado e justificar cada passagem.

**Neste tópico:** estudar o pequeno teorema de Fermat e suas aplicações.

### Enunciado

Se $p$ é primo e $p$ não divide $a$, então

$$
a^{p-1} \equiv 1 \pmod p.
$$

Existe também a forma que vale para todo inteiro $a$:

$$
a^p \equiv a \pmod p.
$$

### Exemplo passo a passo

Calcule $2^6 \pmod 7$ com $p = 7$ (primo, e 7 não divide 2).

Pelo teorema, $2^{7-1} = 2^6 \equiv 1 \pmod 7$.

Conferindo diretamente: $2^6 = 64 = 9 \cdot 7 + 1$, então $64 \equiv 1 \pmod 7$ ✓.

Outro exemplo: $2^{10} \pmod{11}$ com $p = 11$.

Pelo teorema, $2^{10} \equiv 1 \pmod{11}$. Conferindo: $1024 = 93 \cdot 11 + 1$, então $1024 \equiv 1 \pmod{11}$ ✓.

### O que o teorema NÃO diz

O teorema exige que o módulo seja primo. Se o módulo é composto, a fórmula $a^{n-1} \equiv 1 \pmod n$ pode falhar, mas também pode valer por acaso — por exemplo, $2^8 = 256$ dá resto 4 módulo 9 ($2^8 \equiv 4 \pmod 9$, não 1), mostrando que a fórmula quebra sem primalidade. Entretanto, há compostos para quem a fórmula vale para todas as bases coprimas: são os **números de Carmichael** (ex. 561, 1105, 1729), que produzem falso positivo no teste de primalidade de Fermat.

### Aplicações

O teorema é usado em testes de primalidade e na exponenciação modular rápida, base da aritmética modular prática e de sistemas como RSA.

### Erros comuns

- Achar que o teorema vale para qualquer módulo: exige $p$ primo (ou, na forma geral, $\gcd(a, n) = 1$ com o teorema de Euler).
- Escrever $a^p \equiv 1 \pmod p$: o correto na forma com $a$ é $a^p \equiv a \pmod p$.
- Achar que um composto que "passa" no teste de Fermat é primo: pode ser um número de Carmichael.
