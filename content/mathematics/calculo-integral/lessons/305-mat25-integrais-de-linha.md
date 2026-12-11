---
skill: mat25-integrais-de-linha
title: "Integrais de linha"
---

## Objetivo

Ao final desta lição, você será capaz de integrar campos escalares ou vetoriais ao longo de curvas.

## Teoria

O cálculo integral estuda acumulação e áreas. A integral recupera uma quantidade total a partir de uma taxa de variação.

No nível avançado, espera-se que você conecte o tópico a definições mais gerais, analise casos-limite e explique o raciocínio com precisão.

**Neste tópico:** integrar campos escalares ou vetoriais ao longo de curvas.

### Conceitos essenciais

- A primitiva é uma função cuja derivada é a função original.
- A integral indefinida representa uma família de primitivas.
- A integral definida calcula acumulação em um intervalo.
- O teorema fundamental conecta derivação e integração.
- Este tópico pertence ao tema **Cálculo integral — integrais e acumulação** e está no nível **avançado**.

### Fórmulas e propriedades

- $\int x^n\,dx=\frac{x^{n+1}}{n+1}+C$ ($n\ne-1$).
- $\int_a^b f(x)\,dx=F(b)-F(a)$.
- Substituição: $\int f(g(x))g'(x)\,dx=\int f(u)\,du$.
- Partes: $\int u\,dv=uv-\int v\,du$.

## Como estudar e resolver

1. Identifique a função e os limites de integração.
2. Procure uma primitiva imediata ou uma técnica adequada.
3. Aplique substituição, partes ou frações parciais.
4. Derive o resultado para conferir e some a constante na integral indefinida.

## Exemplo

**Exemplo.** Calcule $\int 2x\,dx$.

$$\int 2x\,dx=x^2+C.$$

Conferindo: $(x^2+C)'=2x$.

## Erros comuns

- Esquecer a constante $C$ na integral indefinida.
- Trocar os limites ao usar substituição.
- Integrar produtos termo a termo sem verificar a técnica.

## Conexões

- **Pré-requisito:** Integrais triplas
- **Próximo passo:** Integrais de superfície

## Resumo

- Integrais de linha faz parte de Cálculo integral — integrais e acumulação.
- O objetivo principal é integrar campos escalares ou vetoriais ao longo de curvas.
- Antes dele, revise **Integrais triplas**.
- Depois, siga para **Integrais de superfície**.
