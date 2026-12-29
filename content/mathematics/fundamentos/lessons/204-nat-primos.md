---
skill: nat-primos
title: "Números primos e compostos"
---

Um **número primo** é um natural maior que 1 que tem exatamente dois divisores positivos: 1 e ele mesmo. Um **número composto** tem mais de dois divisores. O número 1 não é primo nem composto: tem apenas um divisor.

### Exemplos

- **Primos**: 2, 3, 5, 7, 11, 13, 17, 19, 23, 29, …
- **Compostos**: 4 ($2\times2$), 6 ($2\times3$), 8, 9 ($3\times3$), 10, 12, …

O 2 é o **único primo par**: todo par maior que 2 é divisível por 2 e, portanto, composto. O 2 é primo justamente porque seus únicos divisores são 1 e 2.

### Crivo de Eratóstenes

Para listar todos os primos até um limite, risque os múltiplos de cada primo crescente:

1. Escreva os números de 2 até o limite.
2. Marque 2 como primo e risque seus múltiplos (4, 6, 8, …).
3. O próximo não riscado (3) é primo: risque seus múltiplos que sobraram (9, 15, 21, …).
4. Continue com 5, 7, … enquanto o quadrado do primo for menor ou igual ao limite. O que sobrar não riscado são os primos.

**Exemplo 1.** Primos até 30. Escreva 2, 3, …, 30 e risque os múltiplos:

- Múltiplos de 2: risque 4, 6, 8, 10, …, 30.
- Múltiplos de 3 que sobraram: risque 9, 15, 21, 27.
- Múltiplos de 5 que sobraram: risque 25.
- Como $\sqrt{30} \approx 5,5$, não precisa riscar múltiplos de 7 (nem de primos maiores): os primos são 2, 3, 5, 7, 11, 13, 17, 19, 23, 29.

### Decomposição em fatores primos

Todo número composto se decompõe de forma **única** em fatores primos (**Teorema Fundamental da Aritmética**). O caminho é a divisão sucessiva: a cada passo, divida pelo menor primo possível e repita até o quociente ser 1.

**Exemplo 2.** Decomponha 180:

```
180 ÷ 2 = 90
 90 ÷ 2 = 45
 45 ÷ 3 = 15
 15 ÷ 3 = 5
  5 ÷ 5 = 1
```

Logo $180 = 2 \times 2 \times 3 \times 3 \times 5 = 2^2 \times 3^2 \times 5$.

**Exemplo 3.** Em números menores dá para ir direto ao produto: $60 = 2 \times 2 \times 3 \times 5 = 2^2 \times 3 \times 5$ e $84 = 2 \times 2 \times 3 \times 7 = 2^2 \times 3 \times 7$. A árvore de fatores funciona igual — divida o número em dois fatores quaisquer e continue dividindo até sobrarem só primos; pelo teorema da unicidade, o resultado é o mesmo.

### Teste rápido de primalidade

Para saber se $n$ é primo, teste divisores **primos** até $\sqrt{n}$. Se nenhum dividir $n$, então $n$ é primo.

**Por que até $\sqrt{n}$?** Se $n = a \times b$ com $a \le b$, então $a^2 \le a \times b = n$, ou seja, $a \le \sqrt{n}$: todo número composto tem um divisor menor ou igual à sua raiz quadrada. Testar primos além de $\sqrt{n}$ é esforço desperdiçado.

**Exemplo 4.** É 97 primo? $\sqrt{97} \approx 9,8$: teste os primos até 9. É ímpar (2 não); $9+7=16$ não é múltiplo de 3; não termina em 0 ou 5; $97 = 7 \times 13 + 6$. Nenhum deles divide → 97 é primo.

**Exemplo 5.** A armadilha de parar cedo: 143. É ímpar; $1+4+3=8$ não é múltiplo de 3; não termina em 0 ou 5; $143 = 7 \times 20 + 3$. Mas $\sqrt{143} \approx 11,9$: o teste ainda não acabou. E $143 = 11 \times 13$ — é composto. Quem parasse no 7 o daria por primo por engano.

### Erros comuns

- **Achar que 1 é primo**: não é — tem apenas um divisor.
- **Achar que 2 é composto por ser par**: 2 é primo, o único par que é.
- **Achar que todo ímpar é primo**: 9, 15, 21, 25, 27 são ímpares e compostos.
- **Achar que 91 é primo**: $91 = 7 \times 13$ — é composto (armadilha clássica).
- **Parar o teste antes de $\sqrt{n}$**: 143 resiste a 2, 3, 5 e 7, mas $143 = 11 \times 13$. Ir até $n$ é desnecessário: até $\sqrt{n}$ basta.

### Conexões

Primos alimentam o MDC/MMC (lição seguinte) e a fatoração usada para simplificar frações e fatorar expressões algébricas. São também a base da criptografia moderna: o RSA protege mensagens na internet usando a dificuldade de fatorar o produto de dois primos enormes.