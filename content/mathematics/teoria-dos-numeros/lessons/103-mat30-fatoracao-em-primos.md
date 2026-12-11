---
skill: mat30-fatoracao-em-primos
title: "Fatoração em primos"
---

## Objetivo

Ao final desta lição, você será capaz de decompor inteiros em produtos de fatores primos.

## Teoria

A teoria dos números investiga propriedades dos inteiros: divisibilidade, primos, congruências e equações diofantinas. Seus resultados sustentam a criptografia moderna.

No nível básico, a prioridade é compreender o significado, reconhecer os elementos envolvidos e resolver casos diretos com segurança.

**Neste tópico:** decompor inteiros em produtos de fatores primos.

### Conceitos essenciais

- O algoritmo da divisão garante quociente e resto únicos.
- Todo inteiro maior que $1$ pode ser fatorado em primos de forma única.
- Congruências preservam operações de soma e multiplicação.
- MDC e MMC conectam divisibilidade e fatoração.
- Este tópico pertence ao tema **Teoria dos números — propriedades profundas dos inteiros** e está no nível **básico**.

### Fórmulas e propriedades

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

**Exemplo.** Calcule $\operatorname{mdc}(48,18)$ pelo algoritmo de Euclides.

$$48=2\cdot18+12;\quad18=1\cdot12+6;\quad12=2\cdot6+0.$$

Portanto, $\operatorname{mdc}(48,18)=6$.

## Erros comuns

- Confundir divisor com múltiplo.
- Achar que $1$ é primo.
- Aplicar o teorema de Fermat sem verificar as hipóteses.

## Conexões

- **Pré-requisito:** Números primos
- **Próximo passo:** Congruências

## Resumo

- Fatoração em primos faz parte de Teoria dos números — propriedades profundas dos inteiros.
- O objetivo principal é decompor inteiros em produtos de fatores primos.
- Antes dele, revise **Números primos**.
- Depois, siga para **Congruências**.
