---
skill: mat29-relacoes-e-funcoes-discretas
title: "Relações e funções discretas"
---

Uma **relação** entre dois conjuntos $A$ e $B$ é qualquer subconjunto do produto cartesiano $A \times B$ (conjunto de pares ordenados $(a,b)$ com $a \in A$, $b \in B$). Uma **função** é uma relação especial em que cada elemento do domínio aparece em exatamente um par, ou seja, tem exatamente uma imagem.

### Notação

- $A \times B = \{(a,b) \mid a \in A,\ b \in B\}$: produto cartesiano; $|A \times B| = |A| \cdot |B|$.
- Relação $R \subseteq A \times B$: conjunto de pares ordenados.
- Função $f: A \to B$: cada $a \in A$ tem exatamente uma imagem $f(a) \in B$.
- Injetora (um-para-um): elementos distintos do domínio têm imagens distintas.
- Sobrejetora: todo elemento do contradomínio é imagem de algum elemento do domínio.
- Bijeta: injetora e sobrejetora ao mesmo tempo.
- Relação de equivalência: reflexiva, simétrica e transitiva.
- Número de funções de $A$ (com $|A|=m$) para $B$ (com $|B|=n$): $n^m$ (cada um dos $m$ elementos escolhe entre $n$ imagens).
- Número de relações binárias em um conjunto com $k$ elementos: $2^{k^2}$ (o produto cartesiano tem $k^2$ pares, cada um entra ou não na relação).

### Exemplo passo a passo

Sejam $A = \{1, 2\}$ e $B = \{x, y\}$.

1. Produto cartesiano: $A \times B = \{(1,x), (1,y), (2,x), (2,y)\}$, com $2 \times 2 = 4$ pares.
2. Quantas relações binárias em $A$ existem? O produto $A \times A$ tem $2^2 = 4$ pares; cada um entra ou não na relação, então $2^4 = 16$ relações.
3. Quantas funções de $A$ para $B$? Cada um dos 2 elementos de $A$ escolhe entre 2 imagens: $2^2 = 4$ funções.
4. Exemplo de função injetora de $A$ para $B$: $f(1)=x, f(2)=y$ (imagens distintas). Não é sobrejetora se $B$ tivesse mais elementos que $A$.

### Erros comuns

- Achar que qualquer relação é uma função: a função exige que cada elemento do domínio tenha exatamente uma imagem (não zero, não duas).
- Confundir injetora com sobrejetora: injetora não colide imagens; sobrejetora cobre todo o contradomínio.
- Acreditar que o número de funções de $A$ para $B$ é $|A|^{|B|}$: o correto é $|B|^{|A|}$ (cada elemento do domínio escolhe uma imagem).
- Contar relações binárias como $2^k$ em vez de $2^{k^2}$: o produto cartesiano tem $k^2$ pares, não $k$.

### Conexões

Pré-requisito: Conjuntos finitos (mat29-conjuntos-finitos), que introduz produto cartesiano e cardinalidade. É requisito de Princípios de contagem (mat29-principios-de-contagem), que conta funções, injeções e bijeções.

---

> **Nota de consistência:** esta lição foi reescrita com conteúdo próprio do skill (relação como subconjunto de $A \times B$, função, injetora, sobrejetora, bijeta, contagem de funções e relações), substituindo o boilerplate genérico que aparecia em todas as 13 lições do tema.
