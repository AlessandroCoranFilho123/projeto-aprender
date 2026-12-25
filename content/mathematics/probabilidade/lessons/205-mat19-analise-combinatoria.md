---
skill: mat19-analise-combinatoria
title: "Análise combinatória"
---

Contar possibilidades é o primeiro passo de muitas probabilidades. A **análise combinatória** estuda três instrumentos principais: **permutação** (ordenar todos), **arranjo** (ordenar parte) e **combinação** (escolher um grupo, sem importar a ordem).

### Notação

- **Fatorial:** $n! = n \times (n-1) \times \dots \times 2 \times 1$ (por convenção, $0! = 1$).
- **Permutação de $n$ elementos:** $n!$ (ordena todos os $n$).
- **Arranjo de $n$ elementos tomados $p$ a $p$:** $A(n,p) = \frac{n!}{(n-p)!}$ (ordem importa, nem todos usados).
- **Combinação de $n$ elementos tomados $p$ a $p$:** $C(n,p) = \frac{n!}{p!(n-p)!}$ (ordem não importa).

Regra de ouro: ordem importa → arranjo/permutação; ordem não importa → combinação.

### Exemplo resolvido passo a passo

**Questão.** De quantas maneiras podemos escolher uma dupla de representantes em uma turma de 5 alunos?

**Passo 1 — decidir o instrumento.** Como a ordem dentro da dupla não importa ({Ana, Bruno} é o mesmo que {Bruno, Ana}), usamos combinação.

**Passo 2 — aplicar a fórmula.** $n = 5$, $p = 2$:

$$
C(5,2) = \frac{5!}{2!(5-2)!} = \frac{5 \times 4}{2 \times 1} = \frac{20}{2} = 10
$$

### Outro exemplo

**Questão.** De quantas maneiras escolher um 1º e um 2º lugares entre 5 competidores?

Agora a ordem importa (1º e 2º são cargos distintos), então usamos arranjo:

$$
A(5,2) = \frac{5!}{(5-2)!} = 5 \times 4 = 20
$$

### Conexões

Este skill depende de `mat19-principio-fundamental-da-contagem` (o produto de etapas está por trás dos fatoriais e arranjos). A combinação $C(n,p)$ é usada diretamente na `mat19-distribuicao-binomial` para contar de quantas maneiras escolher quais dos $n$ ensaios deram sucesso.

### Erros comuns

- Usar arranjo quando a ordem não importa (conta grupos distintos várias vezes).
- Usar combinação quando a ordem importa (subestima o número de possibilidades).
- Esquecer que $0! = 1$, o que faz $C(n,0) = 1$ e $C(n,n) = 1$ fecharem corretamente.
