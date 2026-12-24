---
skill: nat-primos
title: "Números primos e compostos"
---

Um **número primo** é um natural maior que 1 que tem exatamente dois divisores positivos: 1 e ele mesmo. Um **número composto** tem mais de dois divisores. O número 1 não é primo nem composto.

### Exemplos

- **Primos**: 2, 3, 5, 7, 11, 13, 17, 19, 23, 29, …
- **Compostos**: 4 ($2\times2$), 6 ($2\times3$), 8, 9 ($3\times3$), 10, 12, …

O 2 é o único primo par: todo outro par é divisível por 2, logo composto.

### Crivo de Eratóstenes

Para listar primos até um limite, risque os múltiplos de cada primo crescente:

1. Escreva os números de 2 até o limite.
2. Marque 2 como primo e risque seus múltiplos (4, 6, 8, …).
3. O próximo não riscado (3) é primo: risque seus múltiplos (6, 9, 12, …).
4. Repita com 5, 7, … até chegar ao limite.

O que sobrar não riscado são os primos.

### Decomposição em fatores primos

Todo número composto se decompõe de forma única em fatores primos (**Teorema Fundamental da Aritmética**).

**Exemplo 4.** $60$: $60 = 2 \times 30 = 2 \times 2 \times 15 = 2 \times 2 \times 3 \times 5 = 2^2 \times 3 \times 5$.

**Exemplo 5.** $84$: $84 = 2 \times 42 = 2 \times 2 \times 21 = 2^2 \times 3 \times 7$.

### Teste rápido de primalidade

Para saber se $n$ é primo, teste divisores primos até $\sqrt{n}$. Se nenhum dividir $n$, então $n$ é primo.

**Exemplo 6.** É 97 primo? $\sqrt{97} \approx 9,8$. Teste primos até 9: 2 (não, ímpar), 3 ($9+7=16$, não), 5 (não termina em 0/5), 7 ($97 = 7\times13+6$, não). Logo 97 é primo.

### Erros comuns

- **Achar que 1 é primo**: não, tem apenas um divisor.
- **Achar que todo ímpar é primo**: 9, 15, 21, 25, 27 são ímpares e compostos.
- **Achar que 91 é primo**: $91 = 7 \times 13$ — é composto (armadilha clássica).
- **Pular a raiz quadrada no teste**: testar divisores até $n$ é desnecessário; até $\sqrt{n}$ basta.

### Conexões

Primos alimentam o MDC/MMC (lição seguinte) e a fatoração usada em expressões algébricas e equações.
