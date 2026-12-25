---
skill: mat19-principio-fundamental-da-contagem
title: "Princípio fundamental da contagem"
---

Antes de calcular probabilidades, precisamos contar quantos resultados existem. O **princípio fundamental da contagem** diz que, para etapas feitas em sequência ("uma etapa E a outra"), o total de possibilidades é o **produto** das possibilidades de cada etapa.

### Notação

Se a etapa 1 tem $n_1$ opções, a etapa 2 tem $n_2$ e assim por diante até a etapa $k$, o total de combinações é:

$$
n_1 \times n_2 \times \dots \times n_k
$$

Se, em vez disso, escolhemos **uma** opção entre alternativas mutuamente exclusivas ("uma etapa OU a outra"), somamos as possibilidades.

### Exemplo resolvido passo a passo

**Questão.** Um guarda-roupa tem 3 camisas e 4 calças. Quantas combinações de conjunto (camisa + calça) podem ser formadas?

**Passo 1 — etapa 1 (camisa):** 3 opções.

**Passo 2 — etapa 2 (calça):** 4 opções.

**Passo 3 — produto.** Como escolhemos uma camisa E uma calça:

$$
3 \times 4 = 12
$$

### Outro exemplo

**Questão.** Uma placa tem 2 letras (26 opções cada, repetição permitida) e 3 dígitos (10 opções cada). Quantas placas distintas existem?

$$
26 \times 26 \times 10 \times 10 \times 10 = 676{,}000
$$

### Conexões

Este skill depende de `mat19-probabilidade-condicional` (o produto de etapas aparece também na regra do produto de probabilidades). A contagem é o insumo de `mat19-analise-combinatoria` (arranjos e combinações) e de `mat19-distribuicao-binomial`, onde precisamos contar de quantas maneiras escolher quais ensaios deram sucesso ($C(n,k)$).

### Erros comuns

- Somar quando deveria multiplicar: "etapa 1 E etapa 2" multiplica; apenas "etapa 1 OU etapa 2" soma.
- Esquecer que, sem reposição, o número de opções diminui a cada etapa (ex.: senhas com algarismos distintos: $10 \times 9 \times 8$).
- Contar ordens diferentes como iguais (ou vice-versa) — isso é ajustado em análise combinatória.
