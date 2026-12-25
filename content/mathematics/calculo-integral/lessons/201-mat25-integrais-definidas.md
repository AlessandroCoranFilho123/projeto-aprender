---
skill: mat25-integrais-definidas
title: "Integrais definidas"
---

Uma **integral definida** calcula a acumulação de uma quantidade sobre um intervalo \([a, b]\). Enquanto a integral indefinida resulta em uma família de funções, a integral definida resulta em um único número: a área assinada sob o gráfico de \(f\) entre \(a\) e \(b\) (positiva acima do eixo, negativa abaixo).

### Notação

\[
\int_a^b f(x)\,dx
\]

O \(a\) é o limite inferior, o \(b\) o limite superior, \(f\) o integrando e \(x\) a variável de integração. Se \(F\) é qualquer antiderivada de \(f\), a regra de Barrow (do teorema fundamental do cálculo) diz:

\[
\int_a^b f(x)\,dx = F(b) - F(a)
\]

A constante \(C\) some na subtração, por isso a integral definida não precisa dela.

### Propriedades úteis

- **Linearidade:** \(\int_a^b [\alpha f(x) + \beta g(x)]\,dx = \alpha\int_a^b f(x)\,dx + \beta\int_a^b g(x)\,dx\).
- **Aditividade do intervalo:** \(\int_a^b f(x)\,dx = \int_a^c f(x)\,dx + \int_c^b f(x)\,dx\).
- **Inversão dos limites:** \(\int_a^b f(x)\,dx = -\int_b^a f(x)\,dx\).
- **Limites iguais:** \(\int_a^a f(x)\,dx = 0\).

### Exemplo passo a passo

**Enunciado.** Calcule \(\int_1^3 (2x + 1)\,dx\).

**Passo 1 — Encontre uma antiderivada do integrando.** A antiderivada de \(2x\) é \(x^2\), e a de \(1\) é \(x\). Logo, \(F(x) = x^2 + x\).

**Passo 2 — Avalie nos limites.** \(F(3) = 3^2 + 3 = 9 + 3 = 12\) e \(F(1) = 1^2 + 1 = 1 + 1 = 2\).

**Passo 3 — Subtraia.** \(\int_1^3 (2x + 1)\,dx = F(3) - F(1) = 12 - 2 = 10\).

O resultado é um número, não uma função: representa a área assinada sob a reta \(y = 2x + 1\) de \(x = 1\) a \(x = 3\).

### Erros comuns

- **Esquecer de avaliar em ambos os limites.** O resultado não é apenas \(F(b)\); deve-se subtrair \(F(a)\).
- **Esquecer o sinal de subtração.** \(\int_a^b f(x)\,dx = F(b) - F(a)\), nunca \(F(a) - F(b)\) nem \(F(b) + F(a)\).
- **Manter a constante \(C\).** Em integral definida, \(F(b) - F(a)\) já cancela \(C\); incluí-la não muda o valor, mas é desnecessário.
- **Confundir área geométrica com área assinada.** Se o gráfico cruza o eixo \(x\) dentro de \([a, b]\), partes negativas subtraem do total.

### Conexão com os pré-requisitos

Esta lição depende de `mat25-integrais-indefinidas`: para calcular \(\int_a^b f(x)\,dx\), primeiro precisamos saber encontrar antiderivadas. Ela é usada diretamente na próxima lição, `mat25-teorema-fundamental-do-calculo`, que justifica formalmente por que \(F(b) - F(a)\) funciona.