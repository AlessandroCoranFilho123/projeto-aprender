---
skill: mat03-fracoes-complexas
title: "Frações complexas"
---

Uma **fração complexa** é uma fração cujo numerador, denominador ou ambos são, eles mesmos, frações:

$$\frac{\frac{1}{2}}{\frac{3}{4}}, \qquad \frac{1 + \frac{1}{x}}{1 - \frac{1}{x}}, \qquad \frac{\frac{a+b}{2}}{\frac{a-b}{4}}$$

Não há nenhuma matemática nova aqui: fração complexa é só uma divisão de frações escrita na vertical. O caminho é sempre o mesmo: **dividir a fração de cima pela de baixo**, ou seja, multiplicar a de cima pela inversa da de baixo.

### Método 1: divisão direta

$$\frac{\frac{a}{b}}{\frac{c}{d}} = \frac{a}{b} \times \frac{d}{c} = \frac{ad}{bc}$$

**Exemplo 1.** $\dfrac{\frac{1}{2}}{\frac{3}{4}} = \frac{1}{2} \times \frac{4}{3} = \frac{4}{6} = \frac{2}{3}$.

**Exemplo 2.** $\dfrac{\frac{2}{3} + \frac{1}{6}}{\frac{3}{4}}$: primeiro resolva o numerador: $\frac{2}{3} + \frac{1}{6} = \frac{4}{6} + \frac{1}{6} = \frac{5}{6}$. Depois divida: $\frac{5}{6} \div \frac{3}{4} = \frac{5}{6} \times \frac{4}{3} = \frac{20}{18} = \frac{10}{9}$.

### Método 2: multiplicar pelo MMC dos "denominadores internos"

Multiplique numerador e denominador da fração maior pelo MMC de todos os denominadores que aparecem por dentro dela. Tudo vira fração simples:

**Exemplo 3.** $\dfrac{1 + \frac{1}{2}}{1 - \frac{1}{3}}$: MMC dos internos = 6. Multiplique tudo por 6:

$$\frac{6 \cdot 1 + 6 \cdot \frac{1}{2}}{6 \cdot 1 - 6 \cdot \frac{1}{3}} = \frac{6 + 3}{6 - 2} = \frac{9}{4}$$

Confira pelo método 1: $1 + \frac{1}{2} = \frac{3}{2}$ e $1 - \frac{1}{3} = \frac{2}{3}$; $\frac{3}{2} \div \frac{2}{3} = \frac{3}{2} \times \frac{3}{2} = \frac{9}{4}$ ✓.

### Exemplo com variáveis

**Exemplo 4.** $\dfrac{\frac{1}{x} + \frac{1}{y}}{\frac{1}{x} - \frac{1}{y}}$ com $x = 2$, $y = 3$:

$\frac{1}{2} + \frac{1}{3} = \frac{5}{6}$ e $\frac{1}{2} - \frac{1}{3} = \frac{1}{6}$; então $\frac{5/6}{1/6} = 5$.

Em geral: $\dfrac{\frac{y + x}{xy}}{\frac{y - x}{xy}} = \frac{x+y}{y-x}$ — o fator comum $xy$ corta.

### Erros comuns

- **Inverter a fração errada**: em $\frac{\frac{1}{2}}{\frac{3}{4}}$ inverte-se $\frac{3}{4}$ (a de baixo), nunca $\frac{1}{2}$.
- **Somar direto através da barra**: numerador e denominador são mundos separados — resolva cada um antes de dividir (ou use o método do MMC).
- **Esquecer de simplificar o resultado**: $\frac{20}{18}$ deve virar $\frac{10}{9}$.
- **Cancelar parcelas como se fossem fatores**: em $\dfrac{1 + \frac{1}{2}}{1 - \frac{1}{2}}$ não se corta o $\frac{1}{2}$ "de cima com o de baixo".

### Conexões

Frações complexas são portas de entrada para expressões racionais em álgebra (simplificar $\frac{1/x + 1/y}{1/x - 1/y}$ com símbolos) e aparecem em taxas compostas, resistências em paralelo e fórmulas da física. O método 2 (multiplicar pelo MMC interno) é a técnica que você vai usar o tempo todo em expressões algébricas fracionárias.
