---
skill: fis-hidrostatica
title: "Hidrostática"
---

A **hidrostática** estuda os fluidos **em equilíbrio** (líquidos e gases que fluem e não possuem forma própria).

### Pressão

**Pressão** é a força aplicada perpendicularmente por unidade de área:

$$
P = \frac{F}{A}
$$

No SI, a unidade é o **pascal** (Pa), e $1\ \mathrm{Pa} = 1\ \mathrm{N/m^2}$. Por isso um prego afunda a parede com pouca força (área pequena, pressão grande), enquanto tênis de neve evitam que a pessoa afunde na neve (área grande, pressão pequena).

### Pressão hidrostática

Numa coluna de líquido, a pressão depende da **profundidade** e da **densidade** do líquido:

$$
p = d \cdot g \cdot h
$$

Ela **não depende** da forma nem da quantidade de líquido (paradoxo hidrostático): a uma mesma profundidade, a pressão é a mesma em todas as direções. A **pressão atmosférica** ao nível do mar é de cerca de $10^5$ Pa (equivale a 76 cm de mercúrio) e é medida com o **barômetro**; ela diminui com a altitude.

### Princípio de Pascal

A pressão aplicada a um fluido **confinado** se transmite integralmente em todas as direções. É o princípio da **prensa hidráulica**: forças grandes se obtêm de forças pequenas quando as áreas dos pistões são diferentes:

$$
\frac{F_1}{A_1} = \frac{F_2}{A_2}
$$

### Princípio de Arquimedes

Todo corpo **imerso** num fluido sofre um empuxo $E$ para cima, igual ao **peso do fluido deslocado**:

$$
E = d_{fluido} \cdot g \cdot V_{deslocado}
$$

- Se $E < P$ (peso do corpo), o corpo **afunda**;
- Se $E = P$ com o corpo totalmente imerso, ele fica em **equilíbrio neutro**: permanece com qualquer posição dentro do líquido;
- Se o corpo **flutua**, $E = P$ com parte do volume fora do líquido — é o princípio dos navios (deslocamento de água) e dos balões, que contêm gases menos densos que o ar ao redor.

### Exemplo 1

Qual é a pressão hidrostática (manométrica) a 10 m de profundidade na água ($d = 1000\ \mathrm{kg/m^3}$, $g = 10\ \mathrm{m/s^2}$)?

Resolução: $p = d \cdot g \cdot h = 1000 \times 10 \times 10 = 10^5$ Pa — cerca de uma atmosfera de pressão adicional sobre o mergulhador.

### Exemplo 2

Numa prensa hidráulica, o pistão pequeno tem área de 10 cm² e o grande, de 500 cm². Que força se obtém no pistão grande aplicando 100 N no pequeno?

Resolução: $\frac{100}{10} = \frac{F_2}{500}$, logo $F_2 = 100 \times 50 = 5000$ N — a força é multiplicada 50 vezes.

### Exemplo 3

Um corpo de volume 0,02 m³ é totalmente imerso na água. Qual é o empuxo? Se seu peso é 150 N, o corpo afunda ou flutua?

Resolução: $E = 1000 \times 10 \times 0{,}02 = 200$ N. Como $E > P$ (200 N > 150 N), o corpo **sobe e flutua**; em regime, parte do volume fica fora da água, deslocando apenas 0,015 m³ (empuxo = peso = 150 N).