---
skill: mat25-antiderivadas
title: "Antiderivadas"
---

O cálculo integral parte de uma pergunta simples: dado o ritmo de variação de uma quantidade, como recuperar a própria quantidade? Se sabemos que a velocidade de um móvel é \(v(t) = 2t\), queremos saber sua posição \(s(t)\). Uma **antiderivada** (ou primitiva) de uma função \(f\) é uma função \(F\) cuja derivada é \(f\), ou seja, \(F'(x) = f(x)\).

### Notação

Escrevemos \(F\) para denotar uma antiderivada de \(f\). Se \(F'(x) = f(x)\), então \(F\) é uma primitiva de \(f\). Por exemplo, como \((x^3)' = 3x^2\), a função \(F(x) = x^3\) é uma antiderivada de \(f(x) = 3x^2\).

### Exemplo passo a passo

**Enunciado.** Encontre uma antiderivada de \(f(x) = 5x^4\).

**Passo 1 — Lembre a regra da potência para derivadas:** \((x^n)' = n\,x^{n-1}\). Para obter \(5x^4\) ao derivar, precisamos de um expoente 5 na função original.

**Passo 2 — Tente \(F(x) = x^5\).** Derivando: \((x^5)' = 5x^4\). Isso já dá \(f(x)\).

**Passo 3 — Confira:** \((x^5)' = 5x^4 = f(x)\). Logo, \(F(x) = x^5\) é uma antiderivada de \(5x^4\).

### Família de antiderivadas

Se \(F\) é uma antiderivada de \(f\), então \(F + C\) também é, para qualquer constante \(C\), pois a derivada de uma constante é zero. Assim, todas as antiderivadas de \(f\) formam uma família \(F(x) + C\).

### Erros comuns

- **Esquecer a constante \(C\).** Escrever apenas \(x^5\) como "a" antiderivada de \(5x^4\) ignora que \(x^5 + 7\), \(x^5 - 3\) etc. também derivam em \(5x^4\).
- **Confundir derivada com antiderivada.** A derivada de \(x^5\) é \(5x^4\); a antiderivada de \(5x^4\) é \(x^5 + C\). As operações andam em sentidos opostos.
- **Aplicar a regra da potência de trás para frente.** Para antiderivar \(x^n\), sobe o expoente e divide pelo novo expoente: \(\int x^n\,dx = \frac{x^{n+1}}{n+1} + C\) (para \(n \ne -1\)).

### Conexão com os pré-requisitos

Esta lição não tem pré-requisitos declarados: é a porta de entrada do cálculo integral. Ela pressupõe apenas familiaridade com derivadas (calculo diferencial) e prepara o terreno para a integral indefinida, onde a notação \(\int f(x)\,dx\) formaliza essa busca por primitivas.