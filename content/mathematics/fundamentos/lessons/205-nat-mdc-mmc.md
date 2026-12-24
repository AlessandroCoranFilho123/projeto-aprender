---
skill: nat-mdc-mmc
title: "MDC e MMC"
---

O **MDC** (máximo divisor comum) e o **MMC** (mínimo múltiplo comum) de dois (ou mais) números são os extremos da relação "divide": o maior número que divide a ambos, e o menor número que é múltiplo de ambos.

### MDC por fatoração

Fatore cada número em primos e multiplique os fatores comuns com o menor expoente.

**Exemplo 1.** MDC(18, 24):
- $18 = 2 \times 3^2$
- $24 = 2^3 \times 3$
- Fatores comuns: $2^1$ e $3^1$ → MDC $= 2 \times 3 = 6$.

**Exemplo 2.** MDC(36, 60):
- $36 = 2^2 \times 3^2$
- $60 = 2^2 \times 3 \times 5$
- Comuns: $2^2 \times 3 = 12$.

### MDC por decomposição simultânea

Divida os dois números ao mesmo tempo por primos comuns, até não sobrar fator comum:

```
18 | 2, 24 | 2   →  9 | -, 12 | -
9  | 3, 12 | 3   →  3 | -, 4  | -
3  | -, 4  | -   →  1 | -, 1  | -
```

MDC $= 2 \times 3 = 6$.

### MMC por fatoração

Multiplique todos os fatores primos com o **maior** expoente que aparecer.

**Exemplo 3.** MMC(18, 24): $2^3 \times 3^2 = 8 \times 9 = 72$.

**Exemplo 4.** MMC(36, 60): $2^2 \times 3^2 \times 5 = 4 \times 9 \times 5 = 180$.

### Relação fundamental

$$\text{MDC}(a,b) \times \text{MMC}(a,b) = a \times b$$

Verificação com 18 e 24: $6 \times 72 = 432 = 18 \times 24$ ✓.

### Aplicação: problema de evento repetido

**Exemplo 5.** Duas luzes piscam a cada 6 e 8 minutos. Quando piscam juntas de novo?

Precisamos do MMC(6, 8) = 24: em 24 minutos ambas piscam juntas.

### Erros comuns

- **Trocar MDC por MMC**: MDC divide ambos (é menor ou igual ao menor número); MMC é múltiplo de ambos (é maior ou igual ao maior).
- **Esquecer o maior expoente no MMC**: usar o menor expoente dá o MDC, não o MMC.
- **Achar que MDC(a,b) × MMC(a,b) = a + b**: é produto, não soma.

### Conexões

MDC/MMC são essenciais para somar frações de denominadores diferentes (denominador comum = MMC) e para simplificar frações (dividir por MDC).
