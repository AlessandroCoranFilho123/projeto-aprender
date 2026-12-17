---
skill: fis-transformadores
title: "Transformadores"
---

O **transformador** é um dispositivo estático que altera tensões de corrente alternada usando indução eletromagnética. Ele não tem partes móveis.

### Como funciona

Duas bobinas enrolam um mesmo núcleo de ferro:

- a **bobina primária** recebe a corrente alternada de entrada;
- a corrente alternada cria no núcleo um fluxo magnético **variado**;
- o fluxo variado induz uma tensão na **bobina secundária**.

Como a frequência é a mesma nos dois lados, a razão entre as tensões vale a razão entre os números de espiras:

$$
\frac{V_s}{V_p} = \frac{N_s}{N_p}
$$

em que $V_p$ e $N_p$ são a tensão e as espiras da primária, e $V_s$ e $N_s$ as da secundária.

### Elevador e redutor

- **transformador elevador**: $N_s > N_p$; a tensão de saída é maior;
- **transformador redutor**: $N_s < N_p$; a tensão de saída é menor.

### Conservação da potência

Num transformador ideal, a potência se conserva: $V_p \cdot i_p = V_s \cdot i_s$. Se a tensão sobe, a corrente desce na mesma proporção. É esse o segredo da transmissão de energia: **alta tensão significa corrente baixa**, e as perdas nos fios de transmissão são $R \cdot i^2$. Corrente pequena derruba as perdas drasticamente.

### O sistema elétrico na prática

Na usina, transformadores **elevadores** colocam a tensão em níveis altíssimos (centenas de quilovolts) para a transmissão. Perto dos centros consumidores, transformadores **redutores** rebaixam a tensão até os 127 V ou 220 V das tomadas. O carregador do celular é um adaptador que rebaixa e retifica a tensão da rede.

### Exemplo 1

Um transformador tem 100 espiras na primária e 1000 na secundária. Ligado à rede de 220 V, qual é a tensão secundária?

Resolução: $V_s = V_p \times N_s/N_p = 220 \times 10 = 2200$ V. É um transformador elevador.

### Exemplo 2

Por que a transmissão de energia usa tensão muito alta?

Resolução: para a mesma potência transmitida, tensão alta implica corrente baixa ($P = V \cdot i$). As perdas nos cabos são $R \cdot i^2$: reduzir a corrente pela metade reduz as perdas a um quarto.

### Exemplo 3

Um transformador redutor tem 1000 espiras na primária e 100 na secundária, com 220 V de entrada. Qual é a saída e por que a corrente sobe?

Resolução: $V_s = 220 \times 100/1000 = 22$ V. Como a potência se conserva, com a tensão 10 vezes menor a corrente é 10 vezes maior no lado de saída.