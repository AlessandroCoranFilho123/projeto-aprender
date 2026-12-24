---
skill: mat03-simplificacao-de-fracoes
title: "Simplificação de frações"
---

Duas frações podem parecer diferentes e valer a mesma coisa: $\frac{1}{2}$ e $\frac{4}{8}$ valem o mesmo. **Simplificar** é encontrar a forma mais enxuta com o mesmo valor, dividindo numerador e denominador pelo mesmo número até que não dê mais para dividir — a chamada **forma irredutível**.

### Simplificação por divisão sucessiva

Divida numerador e denominador por um mesmo divisor diferente de 1, repetidamente:

$$\frac{12}{18} \xrightarrow{\div 2} \frac{6}{9} \xrightarrow{\div 3} \frac{2}{3}$$

Como $\gcd(2, 3) = 1$, a fração $\frac{2}{3}$ é irredutível — não há mais divisor comum além de 1.

### Simplificação por MDC

Mais rápido quando os números são grandes: calcule o máximo divisor comum (MDC) entre numerador e denominador e divida ambos por ele:

$$\frac{84}{126}: \quad \text{MDC}(84, 126) = 42 \Rightarrow \frac{84 \div 42}{126 \div 42} = \frac{2}{3}$$

MDC por decomposição simultânea: divida os dois ao mesmo tempo pelos primos comuns até não sobrar fator comum: $84|2, 126|2 \Rightarrow 42|3, 63|3 \Rightarrow 14|7, 21|7 \Rightarrow 2|, 3|$ → MDC $= 2 \times 3 \times 7 = 42$.

### Frações equivalentes

Multiplicar ou dividir numerador e denominador pelo mesmo número não altera o valor: $\frac{3}{5} = \frac{6}{10} = \frac{60}{100}$. É a propriedade que permite comparar frações de denominadores diferentes (veja a lição de comparação). Simplificar é o caminho inverso: mapear de volta ao representante mínimo.

### Exemplos

**Exemplo 1.** Simplifique $\frac{36}{48}$.

$\text{MDC}(36, 48) = 12 \Rightarrow \frac{36 \div 12}{48 \div 12} = \frac{3}{4}$.

**Exemplo 2.** Simplifique $\frac{45}{75}$.

$\text{MDC}(45, 75) = 15 \Rightarrow \frac{45 \div 15}{75 \div 15} = \frac{3}{5}$.

**Exemplo 3.** Simplifique $\frac{2x}{6x}$ (com $x \ne 0$).

$\frac{2x}{6x} = \frac{1}{3}$: cortamos o fator comum $2x$. Em álgebra, só podemos cortar **fatores** comuns, nunca parcelas.

**Exemplo 4.** Qual fração é irredutível?

- $\frac{9}{15}$: mdc $= 3 \Rightarrow \frac{3}{5}$ (ainda dá para simplificar antes de chegar lá);
- $\frac{7}{12}$: mdc $= 1$ — já é irredutível.

### Erros comuns

- **Simplificar somando/subtraindo**: cortar o 2 de $\frac{2+3}{2+7}$ alegando que vale $\frac{3}{7}$. Corte só vale entre **fatores**: $\frac{2\cdot 3}{2 \cdot 7} = \frac{3}{7}$, mas $\frac{2+3}{2+7} = \frac{5}{9}$.
- **Dividir só um dos termos**: $\frac{6}{9} \neq \frac{6}{9 \div 3} = \frac{6}{3} = 2$. O mesmo divisor deve atingir numerador e denominador.
- **Parar cedo demais**: $\frac{24}{36} \to \frac{12}{18}$ ainda é simplificável: $\frac{12}{18} = \frac{2}{3}$.
- **Confundir com desconto**: 50% é $\frac{50}{100} = \frac{1}{2}$, não $\frac{50}{100} = \frac{5}{10}$ (imensa utilidade prática dessa simplificação!).

### Conexões

Simplificar é pré-requisito de tudo o que vem a seguir: somar frações (denominadores menores), comparar (mesmo denominador), converter decimais e simplificar expressões algébricas nas lições avançadas.
