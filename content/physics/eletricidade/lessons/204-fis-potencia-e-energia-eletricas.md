---
skill: fis-potencia-e-energia-eletricas
title: "Potência e energia elétricas"
---

A **potência elétrica** mede a energia consumida (ou transformada) por segundo:

$$
P = U \cdot i
$$

A unidade é o **watt (W)**: 1 W = 1 V·A. Combinando com a lei de Ohm, chegam outras formas úteis:

$$
P = R \cdot i^2 \qquad\text{e}\qquad P = \frac{U^2}{R}
$$

### Qual fórmula usar?

- **associação em série**: a corrente é a mesma em todos; use $P = R \cdot i^2$. O resistor de **maior** resistência dissipa mais potência;
- **associação em paralelo**: a tensão é a mesma em todos; use $P = U^2/R$. O resistor de **menor** resistência dissipa mais potência.

### Energia e consumo

A energia consumida é a potência multiplicada pelo tempo de uso:

$$
E = P \cdot \Delta t
$$

A unidade prática da conta de luz é o **quilowatt-hora (kWh)**: energia de um aparelho de 1000 W funcionando por 1 hora. Um chuveiro de 5000 W usado por 12 minutos consome 1 kWh.

A fatura soma o consumo em kWh e multiplica pela tarifa (R$/kWh), que inclui encargos e impostos.

### Exemplo 1

Um chuveiro de 5000 W funciona por 30 minutos. Qual é o consumo?

Resolução: $E = 5000 \times 0{,}5 = 2500$ Wh = **2,5 kWh**.

### Exemplo 2

Uma lâmpada de 100 W fica acesa 10 h por dia durante 30 dias. Qual é o consumo mensal?

Resolução: $E = 100 \times 10 \times 30 = 30\,000$ Wh = **30 kWh**.

### Exemplo 3

Dois resistores iguais, um ligado em série e outro em paralelo à mesma fonte. Qual esquenta mais?

Resolução: em **paralelo**: cada resistor recebe a tensão total, e $P = U^2/R$ dá potência máxima. Em série, cada um recebe só metade da tensão, e a potência de cada um cai a um quarto.