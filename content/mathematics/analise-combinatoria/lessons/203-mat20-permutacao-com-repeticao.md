---
skill: mat20-permutacao-com-repeticao
title: "Permutação com repetição"
---

## Objetivo

Ao final desta lição, você será capaz de calcular organizações com elementos repetidos.

## Teoria

A análise combinatória conta possibilidades sem enumerar todos os casos. Ela usa princípios multiplicativos, permutações, arranjos e combinações.

No nível intermediário, você deve combinar esse conceito com os anteriores, escolher o método adequado e justificar cada passagem.

**Neste tópico:** calcular organizações com elementos repetidos.

### Conceitos essenciais

- O princípio multiplicativo conta etapas sucessivas multiplicando possibilidades.
- A ordem importa em arranjos e permutações; não importa em combinações.
- Permutações com repetição descontam organizações iguais.
- O triângulo de Pascal organiza coeficientes binomiais.
- Este tópico pertence ao tema **Análise combinatória — contagem e possibilidades** e está no nível **intermediário**.

### Fórmulas e propriedades

- $n!=n(n-1)\cdots1$, com $0!=1$.
- Permutação simples: $P_n=n!$.
- Arranjo: $A_{n,p}=\frac{n!}{(n-p)!}$.
- Combinação: $C_{n,p}=\frac{n!}{p!(n-p)!}$.

## Como estudar e resolver

1. Pergunte se a ordem dos elementos importa.
2. Verifique se há repetição permitida.
3. Escolha entre princípio multiplicativo, permutação, arranjo ou combinação.
4. Calcule e simplifique os fatoriais com cuidado.

## Exemplo

**Exemplo.** De quantas maneiras podemos escolher $2$ pessoas entre $5$?

$$C_{5,2}=\frac{5!}{2!3!}=10.$$

## Erros comuns

- Usar combinação quando a ordem importa.
- Esquecer de dividir pelas repetições.
- Cancelar fatoriais de forma incorreta.

## Conexões

- **Pré-requisito:** Permutação simples
- **Próximo passo:** Arranjo simples

## Resumo

- Permutação com repetição faz parte de Análise combinatória — contagem e possibilidades.
- O objetivo principal é calcular organizações com elementos repetidos.
- Antes dele, revise **Permutação simples**.
- Depois, siga para **Arranjo simples**.
