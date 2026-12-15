---
skill: mat30-equacoes-diofantinas
title: "Equações diofantinas"
---

A teoria dos números investiga propriedades dos inteiros: divisibilidade, primos, congruências e equações diofantinas. Seus resultados sustentam a criptografia moderna.

No nível intermediário, você deve combinar esse conceito com os anteriores, escolher o método adequado e justificar cada passagem.

**Neste tópico:** resolver equações cujas soluções precisam ser números inteiros.

### Conceitos essenciais

- O algoritmo da divisão garante quociente e resto únicos.
- Todo inteiro maior que $1$ pode ser fatorado em primos de forma única.
- Congruências preservam operações de soma e multiplicação.
- MDC e MMC conectam divisibilidade e fatoração.
- Este tópico pertence ao tema **Teoria dos números — propriedades profundas dos inteiros** e está no nível **intermediário**.

### Fórmulas e propriedades

- $a=bq+r$, com $0\le r<b$.
- $\operatorname{mdc}(a,b)\cdot\operatorname{mmc}(a,b)=ab$ para $a,b>0$.
- Pequeno teorema de Fermat: $a^{p-1}\equiv1\pmod p$ se $p$ é primo e $p\nmid a$.
- Euler: $a^{\varphi(n)}\equiv1\pmod n$ se $\gcd(a,n)=1$.

**Exemplo.** Calcule $\operatorname{mdc}(48,18)$ pelo algoritmo de Euclides.

$$48=2\cdot18+12;\quad18=1\cdot12+6;\quad12=2\cdot6+0.$$

Portanto, $\operatorname{mdc}(48,18)=6$.
