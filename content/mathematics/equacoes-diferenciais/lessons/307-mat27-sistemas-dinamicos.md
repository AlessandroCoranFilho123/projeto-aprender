---
skill: mat27-sistemas-dinamicos
title: "Sistemas dinâmicos"
---

## Objetivo

Ao final desta lição, você será capaz de analisar estabilidade, trajetórias e comportamento de sistemas ao longo do tempo.

## Teoria

Equações diferenciais relacionam uma função desconhecida às suas derivadas. Elas modelam crescimento, decaimento, oscilações e sistemas dinâmicos.

No nível avançado, espera-se que você conecte o tópico a definições mais gerais, analise casos-limite e explique o raciocínio com precisão.

**Neste tópico:** analisar estabilidade, trajetórias e comportamento de sistemas ao longo do tempo.

### Conceitos essenciais

- A ordem da equação é a ordem da derivada mais alta.
- Uma solução geral contém constantes que são determinadas por condições iniciais.
- Equações separáveis podem ser resolvidas isolando variáveis e integrando.
- Transformadas convertem equações diferenciais em equações algébricas.
- Este tópico pertence ao tema **Equações diferenciais — modelagem de fenômenos dinâmicos** e está no nível **avançado**.

### Fórmulas e propriedades

- Separável: $\frac{dy}{dx}=g(x)h(y)\Rightarrow\frac{dy}{h(y)}=g(x)\,dx$.
- Linear de 1ª ordem: $y'+P(x)y=Q(x)$; fator integrante $\mu=e^{\int P(x)dx}$.
- Laplace: $\mathcal{L}\{y'\}=sY(s)-y(0)$.

## Como estudar e resolver

1. Classifique a equação: ordem, linearidade, separabilidade.
2. Escolha o método de solução adequado.
3. Encontre a solução geral e aplique as condições iniciais.
4. Verifique substituindo a solução na equação original.

## Exemplo

**Exemplo.** Resolva $y'=2y$.

$$\frac{dy}{y}=2\,dx\Rightarrow\ln|y|=2x+C\Rightarrow y=Ce^{2x}.$$

## Erros comuns

- Perder a solução constante ao separar variáveis.
- Esquecer a constante de integração.
- Aplicar a transformada de Laplace sem as condições iniciais.

## Conexões

- **Pré-requisito:** Equação de Laplace
- **Próximo passo:** pratique com questões e revisões.

## Resumo

- Sistemas dinâmicos faz parte de Equações diferenciais — modelagem de fenômenos dinâmicos.
- O objetivo principal é analisar estabilidade, trajetórias e comportamento de sistemas ao longo do tempo.
- Antes dele, revise **Equação de Laplace**.
- Ao terminar, pratique com questões e revise os erros.
