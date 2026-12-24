---
skill: mat05-regra-de-tres-simples
title: "Regra de três simples"
---

A **regra de três simples** é o método padrão para resolver problemas com **duas grandezas proporcionais** quando se conhece três valores e se quer um quarto. "Regra de três" porque se organizam três valores conhecidos para achar o quarto.

Ela funciona nos dois casos que você já estuda: grandezas **diretamente proporcionais** (razão constante, $y/x = k$) e grandezas **inversamente proporcionais** (produto constante, $x \cdot y = k$).

### O método em 4 passos

1. **Identifique as duas grandezas** e a incógnita.
2. **Classifique a relação:** direta (mais → mais) ou inversa (mais → menos).
3. **Monte a proporção.** Caso direto: $\frac{a_1}{a_2} = \frac{b_1}{b_2}$ (razões na mesma ordem). Caso inverso: **inverte-se uma** das razões, o que equivale a usar o produto constante $a_1 \cdot b_1 = a_2 \cdot b_2$.
4. **Resolva pela propriedade fundamental** (multiplicação cruzada) e **verifique** o sentido do resultado.

### Caso direto: exemplo resolvido

Se 5 livros custam R\$ 75, quanto custam 8 livros?

1. Grandezas: quantidade e preço. Mais livros → mais preço: **direta**.
2. Proporção (quantidade sobre quantidade = preço sobre preço): $\frac{5}{8} = \frac{75}{x}$.
3. Cruzado: $5x = 8 \times 75 = 600 \Rightarrow x = 120$.

**Resposta: R\$ 120.** Verificação pelo unitário: R\$ 75 ÷ 5 = R\$ 15 por livro; $8 \times 15 = 120$ ✓.

### Caso inverso: exemplo resolvido

10 operários constroem um muro em 12 dias. Quantos dias 15 operários levam?

1. Grandezas: operários e dias. Mais operários → **menos** dias: **inversa**.
2. Produto constante: $10 \times 12 = 15 \times d$.
3. $120 = 15d \Rightarrow d = 8$.

**Resposta: 8 dias.** Verificação de sentido: mais operários exigem menos dias — $8 < 12$ ✓. Se você tivesse obtido mais dias, teria montado a proporção como direta por engano.

### O teste de sentido

Antes de calcular, pergunte: "se a grandeza conhecida AUMENTAR, a incógnita deve aumentar ou diminuir?" A resposta decide a montagem:

- deve **aumentar** → relação **direta**: $\frac{a_1}{a_2} = \frac{b_1}{b_2}$;
- deve **diminuir** → relação **inversa**: $a_1 \cdot b_1 = a_2 \cdot b_2$.

Esse teste custa um segundo e evita o erro mais comum da regra de três: tratar como direta uma relação que é inversa.

### Outro exemplo inverso: velocidade e tempo

A 60 km/h, uma viagem dura 4 h. A 80 km/h, em quanto tempo a mesma viagem é feita?

Velocidade e tempo são inversas (mesma distância): $60 \times 4 = 240$ km. Com 80 km/h: $80 \times t = 240 \Rightarrow t = 3$ h. Menos tempo, mais velocidade — coerente ✓.

### Erros comuns

- **Classificar errado a relação.** O erro mais frequente é tratar "operários × dias" como direta. Faça o teste de sentido antes de montar.
- **Inverter as duas razões no caso inverso.** Inverter as duas devolve a relação direta original; inverta apenas uma.
- **Misturar unidades.** Compare km com km e horas com horas; converta antes (ex.: 30 min = 0,5 h).
- **Não verificar.** Substitua o resultado no produto (caso inverso) ou na razão (caso direto) e confira o sentido: mais operários → menos dias; mais velocidade → menos tempo.

### Conexões

A regra de três simples cobre duas grandezas. Quando o problema envolve **três ou mais grandezas** (máquinas, dias, horas por dia), o próximo passo é a **regra de três composta**, que aplica o mesmo raciocínio de proporção a cada grandeza, uma por vez.