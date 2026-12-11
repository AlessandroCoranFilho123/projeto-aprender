---
skill: mat19-distribuicao-binomial
title: "Distribuição binomial"
---

## Objetivo

Ao final desta lição, você será capaz de modelar experimentos com quantidade fixa de tentativas independentes e dois resultados possíveis.

## Teoria

Probabilidade mede a chance de eventos em experimentos aleatórios. Ela formaliza incerteza com espaço amostral, eventos e distribuições.

No nível avançado, espera-se que você conecte o tópico a definições mais gerais, analise casos-limite e explique o raciocínio com precisão.

**Neste tópico:** modelar experimentos com quantidade fixa de tentativas independentes e dois resultados possíveis.

### Conceitos essenciais

- O espaço amostral reúne todos os resultados possíveis.
- Um evento é um subconjunto do espaço amostral.
- Eventos independentes não alteram a probabilidade um do outro.
- A probabilidade condicional atualiza a chance de um evento com informação adicional.
- Este tópico pertence ao tema **Probabilidade — análise de eventos aleatórios** e está no nível **avançado**.

### Fórmulas e propriedades

- $P(A)=\frac{|A|}{|\Omega|}$ em espaços equiprováveis.
- $P(A\cup B)=P(A)+P(B)-P(A\cap B)$.
- $P(A|B)=\frac{P(A\cap B)}{P(B)}$.
- Bayes: $P(A|B)=\frac{P(B|A)P(A)}{P(B)}$.

## Como estudar e resolver

1. Liste ou descreva o espaço amostral.
2. Identifique o evento de interesse.
3. Conte casos favoráveis e possíveis ou use uma regra de probabilidade.
4. Verifique se o resultado está entre $0$ e $1$.

## Exemplo

**Exemplo.** Qual é a probabilidade de sair número par em um dado de seis faces?

$$P=\frac{3}{6}=\frac12=50\%.$$

## Erros comuns

- Contar resultados repetidos como se fossem distintos.
- Somar probabilidades de eventos não disjuntos sem descontar a interseção.
- Confundir independência com exclusividade mútua.

## Conexões

- **Pré-requisito:** Variância e desvio padrão probabilísticos
- **Próximo passo:** Distribuição de Poisson

## Resumo

- Distribuição binomial faz parte de Probabilidade — análise de eventos aleatórios.
- O objetivo principal é modelar experimentos com quantidade fixa de tentativas independentes e dois resultados possíveis.
- Antes dele, revise **Variância e desvio padrão probabilísticos**.
- Depois, siga para **Distribuição de Poisson**.
