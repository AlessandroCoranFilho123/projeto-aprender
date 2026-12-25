---
skill: mat13-relacao-de-euler
title: "Relação de Euler"
---

A **relação de Euler** é uma descoberta surpreendente: para todo **poliedro convexo**, o número de vértices, arestas e faces segue uma conta fixa. Essa lição ensina a fórmula e quando ela se aplica — lembre que ela não foi usada nas lições anteriores (Elementos dos sólidos, 102), que contam os elementos diretamente.

### Notação (importante)

Nesta lição, as letras têm um sentido específico da teoria dos poliedros:

- **$V$**: número de **vértices** (quinas do sólido).
- **$A$**: número de **arestas** (bordas onde duas faces se encontram).
- **$F$**: número de **faces** (superfícies planas).

Atenção: aqui $V$ **não** é volume e $A$ **não** é área — são apenas contagens de elementos do poliedro. Isso evita confusão com as lições de Volume (201) e Área superficial (202).

### A fórmula de Euler

Para todo poliedro convexo:

$$
V - A + F = 2
$$

O número $2$ é chamado de **característica de Euler** e é o mesmo para todo poliedro convexo (cubo, tetraedro, pirâmide, octaedro etc.). A fórmula só vale para **poliedros convexos**: não vale para corpos redondos (esfera, cilindro, cone) nem para poliedros com "buracos" (como um toro).

**Exemplo 1. Cubo.** Um cubo tem $V = 8$ vértices, $A = 12$ arestas e $F = 6$ faces:

$$
V - A + F = 8 - 12 + 6 = 2.
$$

**Exemplo 2. Tetraedro.** O poliedro mais simples tem $V = 4$, $A = 6$, $F = 4$:

$$
V - A + F = 4 - 6 + 4 = 2.
$$

**Exemplo 3. Pirâmide de base quadrada.** Tem $V = 5$ vértices, $A = 8$ arestas e $F = 5$ faces:

$$
V - A + F = 5 - 8 + 5 = 2.
$$

Como se vê, o resultado é sempre $2$. Se você conhece dois dos três números, descobre o terceiro: por exemplo, se $V = 6$ e $F = 8$, então $A = V + F - 2 = 6 + 8 - 2 = 12$.

### Conexão com os próximos tópicos

A relação de Euler fecha o ciclo dos elementos dos sólidos (102) e prepara a **Geometria dos poliedros** (303), onde você classifica sólidos platônicos e arquimedianos justamente contando vértices, arestas e faces.

### Erros comuns

- Aplicar a fórmula a corpos redondos: a esfera não é poliedro (não tem faces planas), então Euler não se aplica.
- Confundir $V$ com volume ou $A$ com área: nesta lição são apenas contagens.
- Esquecer a **convexidade**: a fórmula exige poliedro convexo; superfícies com buracos (toro) têm característica diferente (0).
