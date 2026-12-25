---
skill: mat18-assimetria-e-curtose
title: "Assimetria e curtose"
---

Assimetria e curtose descrevem o **formato** de uma distribuição: se ela é simétrica ou tem cauda longa de um lado (assimetria), e se o pico é agudo ou achatado com caudas pesadas ou leves (curtose). Elas ajudam a decidir se a normal é um bom modelo para os dados.

Esta lição é avançada (303) e pressupõe a distribuição normal (lição anterior, 302).

### Assimetria

A assimetria mede a falta de simetria:

- **Assimétrica positiva (cauda à direita):** a cauda longa puxa a média para a direita. Tipicamente média > mediana > moda.
- **Assimétrica negativa (cauda à esquerda):** a cauda longa puxa a média para a esquerda. Tipicamente média < mediana < moda.
- **Simétrica:** assimetria zero; média ≈ mediana ≈ moda.

### Curtose

A curtose compara o pico e as caudas da distribuição com a normal (referência mesocúrtica):

- **Leptocúrtica:** pico mais alto e caudas mais pesadas que a normal (mais valores extremos).
- **Mesocúrtica:** mesmo perfil da normal.
- **Platicúrtica:** pico mais achatado e caudas mais leves que a normal.

### Exemplo passo a passo

Conjunto: 1, 2, 3, 4, 100.

1. Média: $(1+2+3+4+100) \div 5 = 110 \div 5 = 22$.
2. Mediana: o valor central do conjunto ordenado (1, 2, 3, 4, 100) é 3.
3. Moda: não há repetição (ou considere cada valor com frequência 1) — sem moda única.

Aqui média (22) >> mediana (3): o extremo 100 puxou a média para a direita, sinal de **assimetria positiva**.

### Erros comuns

- **Confundir a direção da cauda.** "Cauda à direita" significa que o extremo fica à direita (valores grandes), o que puxa a média para cima — assimetria positiva, não negativa.
- **Achar que curtose mede "achatamento do pico" só.** Curtose é, sobretudo, o peso das caudas (probabilidade de valores extremos).
- **Assumir média = mediana em qualquer distribuição.** Só em simétricas (ou aproximadamente simétricas).

### Conexões

Assimetria e curtose diagnosticam desvios da normalidade, importante antes de aplicar testes e intervalos de confiança que pressupõem normalidade. Em seguida vem a **correlação** (lição 304), que mede a relação entre duas variáveis.
