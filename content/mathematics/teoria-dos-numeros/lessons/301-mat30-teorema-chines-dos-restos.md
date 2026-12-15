---
skill: mat30-teorema-chines-dos-restos
title: "Teorema chinês dos restos"
---

A teoria dos números investiga propriedades dos inteiros: divisibilidade, primos, congruências e equações diofantinas. Seus resultados sustentam a criptografia moderna.

No nível avançado, espera-se que você conecte o tópico a definições mais gerais, analise casos-limite e explique o raciocínio com precisão.

**Neste tópico:** resolver sistemas de congruências com módulos apropriados.

### Conceitos essenciais

- O algoritmo da divisão garante quociente e resto únicos.
- Todo inteiro maior que $1$ pode ser fatorado em primos de forma única.
- Congruências preservam operações de soma e multiplicação.
- MDC e MMC conectam divisibilidade e fatoração.
- Este tópico pertence ao tema **Teoria dos números — propriedades profundas dos inteiros** e está no nível **avançado**.

### Fórmulas e propriedades

- Sistemas com módulos coprimos têm solução única módulo o produto.
- $a=bq+r$, com $0\le r<b$.
- $\operatorname{mdc}(a,b)\cdot\operatorname{mmc}(a,b)=ab$ para $a,b>0$.
- Pequeno teorema de Fermat: $a^{p-1}\equiv1\pmod p$ se $p$ é primo e $p\nmid a$.
- Euler: $a^{\varphi(n)}\equiv1\pmod n$ se $\gcd(a,n)=1$.

**Exemplo.** $x\equiv2\pmod3$ e $x\equiv3\pmod5$ têm solução $x\equiv8\pmod{15}$.
