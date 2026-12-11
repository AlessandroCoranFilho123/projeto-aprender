---
skill: mat30-congruencias
title: "Congruências"
---

## Objetivo

Ao final desta lição, você será capaz de estudar equivalência de números em relação a um módulo.

## Teoria

A teoria dos números investiga propriedades dos inteiros: divisibilidade, primos, congruências e equações diofantinas. Seus resultados sustentam a criptografia moderna.

No nível intermediário, você deve combinar esse conceito com os anteriores, escolher o método adequado e justificar cada passagem.

**Neste tópico:** estudar equivalência de números em relação a um módulo.

### Conceitos essenciais

- O algoritmo da divisão garante quociente e resto únicos.
- Todo inteiro maior que $1$ pode ser fatorado em primos de forma única.
- Congruências preservam operações de soma e multiplicação.
- MDC e MMC conectam divisibilidade e fatoração.
- Este tópico pertence ao tema **Teoria dos números — propriedades profundas dos inteiros** e está no nível **intermediário**.

### Fórmulas e propriedades

- $a\equiv b\pmod n\iff n\mid(a-b)$.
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

**Exemplo.** $17\equiv2\pmod5$ porque $17-2=15$ é múltiplo de $5$.

## Erros comuns

- Confundir divisor com múltiplo.
- Achar que $1$ é primo.
- Aplicar o teorema de Fermat sem verificar as hipóteses.

## Conexões

- **Pré-requisito:** Fatoração em primos
- **Próximo passo:** Equações diofantinas

## Resumo

- Congruências faz parte de Teoria dos números — propriedades profundas dos inteiros.
- O objetivo principal é estudar equivalência de números em relação a um módulo.
- Antes dele, revise **Fatoração em primos**.
- Depois, siga para **Equações diofantinas**.
