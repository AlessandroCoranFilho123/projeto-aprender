---
skill: mat20-principio-multiplicativo
title: "Princípio multiplicativo"
---

O **princípio multiplicativo** (ou princípio do produto) é a regra de contagem para quando a escolha se divide em **etapas sucessivas e independentes**: você faz a primeira etapa, depois a segunda, e assim por diante. O total de possibilidades é o produto das opções de cada etapa.

Neste nível básico, o foco é reconhecer a palavra-chave **"e depois"** (ou "um de cada") e multiplicar as contagens das etapas.

### Notação

Se a primeira etapa tem $m$ opções e, para cada uma delas, a segunda etapa tem $n$ opções, então o número total de maneiras de percorrer as duas etapas é:

$$
m \times n
$$

A regra se estende a mais etapas: multiplica as opções de cada uma.

### Exemplo passo a passo

Uma loja tem **3 tipos de chapéu** e **4 tipos de casaco**. De quantos trajes (um chapéu e um casaco) se dispõe?

1. Etapa 1 — escolher o chapéu: 3 opções.
2. Etapa 2 — escolher o casaco: 4 opções, independentemente do chapéu escolhido.
3. Aplique o princípio multiplicativo: $3 \times 4 = 12$.

$$
3 \times 4 = 12
$$

Há **12** trajes possíveis.

### Erros comuns

- **Somar etapas sequenciais.** $3 + 4 = 7$ estaria errado: somar serve para casos alternativos ("ou"), não para etapas exigidas juntas ("e depois").
- **Esquecer a independência.** O princípio multiplicativo pressupõe que a opção da segunda etapa não depende da escolha da primeira. Se depender (por exemplo, casaco só combina com certo chapéu), não se pode simplesmente multiplicar.

---

Este tópico pertence ao tema **Análise combinatória — contagem e possibilidades** e está no nível **básico**.
