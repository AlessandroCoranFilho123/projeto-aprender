---
skill: mat30-teorema-de-fermat
title: "Teorema de Fermat"
---

## Objetivo

Ao final desta lição, você será capaz de estudar o pequeno teorema de Fermat e suas aplicações.

## Teoria

A teoria dos números investiga propriedades dos inteiros: divisibilidade, primos, congruências e equações diofantinas. Seus resultados sustentam a criptografia moderna.

No nível intermediário, você deve combinar esse conceito com os anteriores, escolher o método adequado e justificar cada passagem.

**Neste tópico:** estudar o pequeno teorema de Fermat e suas aplicações.

### Conceitos essenciais

- O algoritmo da divisão garante quociente e resto únicos.
- Todo inteiro maior que $1$ pode ser fatorado em primos de forma única.
- Congruências preservam operações de soma e multiplicação.
- MDC e MMC conectam divisibilidade e fatoração.
- Este tópico pertence ao tema **Teoria dos números — propriedades profundas dos inteiros** e está no nível **intermediário**.

### Fórmulas e propriedades

- Se $p$ é primo e $p\nmid a$, então $a^{p-1}\equiv1\pmod p$.
- $a=bq+r$, com $0\le r<b$.
- $\operatorname{mdc}(a,b)\cdot\operatorname{mmc}(a,b)=ab$ para $a,b>0$.
- Pequeno teorema de Fermat: $a^{p-1}\equiv1\pmod p$ se $p$ é primo e $p\nmid a$.
- Euler: $a^{\varphi(n)}\equiv1\pmod n$ se $\gcd(a,n)=1$.

## Como estudar e resolver

1. Identifique o que se pede: divisor, primo, resto ou solução inteira.
2. Use fatoração, algoritmo de Euclides ou congruências.
3. Reduza o problema a módulos menores quando possível.
4. Verifique a solução por substituição.

## Exemplo

**Exemplo.** $2^{10}\equiv1\pmod{11}$.

## Erros comuns

- Confundir divisor com múltiplo.
- Achar que $1$ é primo.
- Aplicar o teorema de Fermat sem verificar as hipóteses.

## Conexões

- **Pré-requisito:** Aritmética modular
- **Próximo passo:** Teorema chinês dos restos

## Resumo

- Teorema de Fermat faz parte de Teoria dos números — propriedades profundas dos inteiros.
- O objetivo principal é estudar o pequeno teorema de Fermat e suas aplicações.
- Antes dele, revise **Aritmética modular**.
- Depois, siga para **Teorema chinês dos restos**.
