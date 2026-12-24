---
skill: mat05-escalas
title: "Escalas"
---

Uma **escala** é uma razão entre uma medida no desenho (mapa, planta, maquete) e a medida correspondente no mundo real:

$$
\text{escala} = \frac{\text{medida no desenho}}{\text{medida real}}
$$

Ambas as medidas precisam estar na **mesma unidade** — por isso o domínio da conversão de unidades é parte inseparável do assunto. A escala $1 : n$ ("um para $n$") significa que 1 unidade no desenho vale $n$ unidades no real.

### Redução e ampliação

- **Redução** ($1 : n$, com $n > 1$): o desenho é **menor** que o real. Casos: mapas ($1 : 100.000$), plantas de casas ($1 : 50$), maquetes ($1 : 50$).
- **Ampliação** ($n : 1$, com $n > 1$): o desenho é **maior** que o real. Casos: peças de relojoeiro desenhadas grandes, circuitos impressos.
- $1 : 1$ é o tamanho natural.

### A conversão que não pode falhar

$$
1 \text{ km} = 1.000 \text{ m} = 100.000 \text{ cm}
$$

Ou seja: para ir de km para cm, multiplique por $100.000$ (acrescente 5 zeros). De cm para km, divida por $100.000$ (corte 5 zeros). Erros de escala quase sempre são erros de conversão, não de proporção.

### Exemplo resolvido 1: do desenho para o real (mapa $1 : 50.000$)

No mapa $1 : 50.000$, 1 cm representa 50.000 cm no real. Quantos km são?

$$
50.000 \text{ cm} = 50.000 \div 100.000 = 0{,}5 \text{ km}
$$

Portanto, neste mapa, **1 cm vale 0,5 km** (ou 500 m). Com isso, 8 cm valem $8 \times 0{,}5 = 4$ km.

### Exemplo resolvido 2: do real para o desenho (planta $1 : 250.000$)

Em um mapa $1 : 250.000$, duas cidades distam 120 km na realidade. Quantos cm as separam no mapa?

1. Converta o real para cm: $120$ km $= 120 \times 100.000 = 12.000.000$ cm.
2. Divida pela escala: $12.000.000 \div 250.000 = 48$ cm.

**Resposta: 48 cm.** Verificação: $48 \times 250.000 = 12.000.000$ cm $= 120$ km ✓.

### Exemplo resolvido 3: ampliação ($20 : 1$)

Uma peça real com 3 mm de comprimento é desenhada em escala $20 : 1$. Quantos cm ela ocupa no desenho?

1. Amplie: $3 \times 20 = 60$ mm.
2. Converta: $60$ mm $= 6$ cm.

**Resposta: 6 cm.** Na ampliação, o desenho é maior que o real — o fator multiplica, não divide.

### Escala em áreas: cuidado com o quadrado

A escala se aplica a **comprimentos**. Para áreas, a razão se aplica ao **quadrado** da escala: uma planta $1 : 100$ representa 1 cm² por 10.000 cm² ($100^2$) reais. Um terreno real de 30 m por 20 m (área 600 m²) aparece na planta com 30 cm por 20 cm, área 600 cm² — confira: $600 \text{ m}^2 = 6.000.000 \text{ cm}^2$, e $6.000.000 \div 10.000 = 600$ cm² ✓.

### Erros comuns

- **Converter errado os zeros.** $1$ km tem 5 zeros em cm ($100.000$), não 3. Confundir isso erra a escala em fator 100.
- **Dividir quando deveria multiplicar (e vice-versa).** Do real para o desenho: divida pela escala. Do desenho para o real: multiplique. Teste de sentido: em redução, o número no desenho é sempre **menor** que o real.
- **Aplicar a escala a áreas sem elevar ao quadrado.** Comprimentos usam a escala; áreas usam a escala ao quadrado.
- **Ignorar unidades mistas.** 1:50.000 em cm e resposta pedida em km exigem a conversão no meio do caminho — faça-a explicitamente.

### Conexões

Escala é divisão proporcional com conversão de unidades: o skill anterior (**Divisão proporcional**) forneceu o método de repartir um total em partes proporcionais; aqui o "total" é a distância real e as partes são as medidas no desenho. O último skill do tema, **Proporcionalidade múltipla**, generaliza tudo isso para relações simultâneas entre várias grandezas.