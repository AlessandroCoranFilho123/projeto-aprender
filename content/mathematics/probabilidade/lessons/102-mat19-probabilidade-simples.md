---
skill: mat19-probabilidade-simples
title: "Probabilidade simples"
---

Já sabemos o que são espaço amostral e evento. Agora queremos calcular, de fato, a chance de um evento acontecer. Quando todos os resultados são igualmente prováveis (casos equiprováveis), usamos a **probabilidade de Laplace**: dividimos os casos favoráveis pelo total de casos possíveis.

Esta é a base de quase todo cálculo elementar de probabilidade.

### Notação

Seja $\Omega$ o espaço amostral e $A$ um evento. Quando todos os resultados de $\Omega$ são equiprováveis:

$$
P(A) = \frac{\text{casos favoráveis a }A}{\text{casos possíveis}} = \frac{|A|}{|\Omega|}
$$

O resultado sempre fica entre $0$ (impossível) e $1$ (certo), ou entre $0\%$ e $100\%$.

### Exemplo resolvido passo a passo

**Questão.** Uma urna tem 2 bolas vermelhas e 6 bolas brancas. Tirando uma bola, qual a probabilidade de ser vermelha?

**Passo 1 — casos possíveis.** Total de bolas: $2 + 6 = 8$, então $|\Omega| = 8$.

**Passo 2 — casos favoráveis.** Bolas vermelhas: 2, então $|A| = 2$.

**Passo 3 — probabilidade.**

$$
P(\text{vermelha}) = \frac{2}{8} = \frac{1}{4} = 0{,}25 = 25\%
$$

### Outro exemplo

**Questão.** Em um lançamento de dado, qual a probabilidade de sair um número ímpar?

Os ímpares são $\{1, 3, 5\}$ (3 casos) de 6 possíveis:

$$
P(\text{ímpar}) = \frac{3}{6} = \frac{1}{2} = 50\%
$$

### Conexões

Este skill aplica diretamente a fórmula $P(A)=|A|/|\Omega|$ aprendida em `mat19-conceitos-fundamentais`. O resultado de probabilidade simples é o insumo dos próximos skills: `mat19-eventos-complementares` (o evento não acontecer), `mat19-uniao-e-intersecao-de-eventos` (um ou mais eventos) e `mat19-probabilidade-condicional` (dado que outro já aconteceu).

### Erros comuns

- Acreditar que toda probabilidade é "metade" (50%): só vale quando há exatamente dois casos equiprováveis.
- Dividir ao contrário (casos possíveis / casos favoráveis): isso daria um número maior que 1, o que não é uma probabilidade válida.
- Esquecer que a fórmula exige casos equiprováveis; se os resultados não têm a mesma chance, não se pode apenas contar casos.
