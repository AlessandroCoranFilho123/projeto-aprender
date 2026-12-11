---
skill: mat20-principio-das-gavetas-de-dirichlet
title: "Princípio das gavetas de Dirichlet"
---

## Objetivo

Ao final desta lição, você será capaz de demonstrar a existência de repetições em determinadas distribuições de elementos.

## Teoria

A análise combinatória conta possibilidades sem enumerar todos os casos. Ela usa princípios multiplicativos, permutações, arranjos e combinações.

No nível avançado, espera-se que você conecte o tópico a definições mais gerais, analise casos-limite e explique o raciocínio com precisão.

**Neste tópico:** demonstrar a existência de repetições em determinadas distribuições de elementos.

### Conceitos essenciais

- O princípio multiplicativo conta etapas sucessivas multiplicando possibilidades.
- A ordem importa em arranjos e permutações; não importa em combinações.
- Permutações com repetição descontam organizações iguais.
- O triângulo de Pascal organiza coeficientes binomiais.
- Este tópico pertence ao tema **Análise combinatória — contagem e possibilidades** e está no nível **avançado**.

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

- **Pré-requisito:** Princípio da inclusão e exclusão
- **Próximo passo:** Coeficientes binomiais

## Resumo

- Princípio das gavetas de Dirichlet faz parte de Análise combinatória — contagem e possibilidades.
- O objetivo principal é demonstrar a existência de repetições em determinadas distribuições de elementos.
- Antes dele, revise **Princípio da inclusão e exclusão**.
- Depois, siga para **Coeficientes binomiais**.
