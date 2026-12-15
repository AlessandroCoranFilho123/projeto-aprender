---
skill: mat30-numeros-primos
title: "Números primos"
---

A teoria dos números investiga propriedades dos inteiros: divisibilidade, primos, congruências e equações diofantinas. Seus resultados sustentam a criptografia moderna.

No nível básico, a prioridade é compreender o significado, reconhecer os elementos envolvidos e resolver casos diretos com segurança.

**Neste tópico:** investigar propriedades e distribuição dos números primos.

### Conceitos essenciais

- O algoritmo da divisão garante quociente e resto únicos.
- Todo inteiro maior que $1$ pode ser fatorado em primos de forma única.
- Congruências preservam operações de soma e multiplicação.
- MDC e MMC conectam divisibilidade e fatoração.
- Este tópico pertence ao tema **Teoria dos números — propriedades profundas dos inteiros** e está no nível **básico**.

### Fórmulas e propriedades

- Um primo tem exatamente dois divisores positivos: $1$ e ele mesmo.
- $a=bq+r$, com $0\le r<b$.
- $\operatorname{mdc}(a,b)\cdot\operatorname{mmc}(a,b)=ab$ para $a,b>0$.
- Pequeno teorema de Fermat: $a^{p-1}\equiv1\pmod p$ se $p$ é primo e $p\nmid a$.
- Euler: $a^{\varphi(n)}\equiv1\pmod n$ se $\gcd(a,n)=1$.

**Exemplo.** $29$ é primo; $91=7\cdot13$ não é.
