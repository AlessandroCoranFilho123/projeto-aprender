---
skill: mat13-planificacao-de-solidos
title: "Planificação de sólidos"
---

A **planificação** (ou desenvolvimento) de um sólido é o que você obtém quando corta o sólido pelas arestas e "abre" suas faces sobre um plano, como se o sólido fosse uma caixa de papelão que você desmonta. Cada face vira um polígono (ou círculo) plano, e as formas mantêm seus tamanhos originais — nada se estica nem encolhe.

### O que é a planificação

Pense na planificação como o "molde" do sólido: se você recortar o molde e dobrar nas arestas, reconstrói o sólido original. Ela é útil sobretudo para calcular a **área superficial**, pois a área da planificação é igual à área de superfície do sólido.

### Planificações dos principais sólidos

- **Cubo**: 6 quadrados iguais. Existem exatamente **11 planificações distintas** do cubo (não qualquer arranjo de 6 quadrados fecha um cubo).
- **Paralelepípedo**: 6 retângulos (em pares iguais).
- **Prisma**: 2 polígonos iguais (as bases) + tantos retângulos quantos forem os lados da base.
- **Pirâmide**: 1 polígono (base) + tantos triângulos quantos forem os lados da base.
- **Cilindro**: um **retângulo** (a lateral) + **dois círculos** (as bases). O retângulo tem altura $h$ e largura igual ao perímetro da base, $2\pi r$ — daí a lateral medir $2\pi r \times h$.
- **Cone**: um **setor circular** (a lateral) + 1 círculo (a base).

**Exemplo. Planificação de um cilindro.** Um cilindro de raio $r = 3\text{ cm}$ e altura $h = 5\text{ cm}$:
- Lateral: retângulo de $2\pi r \times h = 6\pi \times 5 = 30\pi\text{ cm}^2$.
- Duas bases: $2 \cdot \pi r^2 = 2 \cdot 9\pi = 18\pi\text{ cm}^2$.
- Área total da planificação = área superficial = $30\pi + 18\pi = 48\pi \approx 150,80\text{ cm}^2$.

### Conexão com os próximos tópicos

A planificação liga a área superficial (lição 202) às **interseções** (lição 302): ao cortar um sólido com um plano, você obtém seções planas que, juntas, podem ser pensadas como partes de uma planificação.

### Erros comuns

- Achar que **qualquer** arranjo de 6 quadrados forma um cubo: são apenas 11 das muitas possibilidades.
- Confundir planificação com **projeção** ou **sombra**: a planificação preserva formas e tamanhos; a sombra pode distorcer.
- Achar que a planificação do cilindro é "dois retângulos": é um retângulo (lateral) e dois círculos (bases).
- Esquecer que desdobrar não muda áreas: a área da planificação é igual à área de superfície do sólido.
