---
skill: mat28-decomposicao-em-valores-singulares-svd
title: "Decomposição em valores singulares (SVD)"
---

## Objetivo

Ao final desta lição, você será capaz de decompor matrizes em componentes que revelam suas propriedades estruturais.

## Teoria

A álgebra linear estuda espaços vetoriais, transformações lineares e suas representações matriciais. Base, dimensão e autovalores revelam a estrutura dos espaços.

No nível avançado, espera-se que você conecte o tópico a definições mais gerais, analise casos-limite e explique o raciocínio com precisão.

**Neste tópico:** decompor matrizes em componentes que revelam suas propriedades estruturais.

### Conceitos essenciais

- Vetores podem ser somados e multiplicados por escalares.
- Um conjunto é base quando é linearmente independente e gera o espaço.
- A dimensão é o número de vetores de uma base.
- Autovalores e autovetores descrevem direções preservadas por uma transformação.
- Este tópico pertence ao tema **Álgebra linear — espaços vetoriais e transformações** e está no nível **avançado**.

### Fórmulas e propriedades

- Combinação linear: $v=\alpha_1v_1+\cdots+\alpha_nv_n$.
- Transformação linear: $T(u+v)=T(u)+T(v)$ e $T(\alpha v)=\alpha T(v)$.
- Autovalor: $Av=\lambda v$, com $v\ne0$.
- Polinômio característico: $\det(A-\lambda I)=0$.

## Como estudar e resolver

1. Identifique o espaço vetorial e o conjunto de vetores.
2. Teste independência linear e geração.
3. Determine uma base e a dimensão.
4. Para autovalores, resolva $\det(A-\lambda I)=0$.

## Exemplo

**Exemplo.** Os vetores $(1,0)$ e $(0,1)$ formam a base canônica de $\mathbb{R}^2$, que tem dimensão $2$.

## Erros comuns

- Confundir independência linear com ortogonalidade.
- Achar que todo conjunto gerador é base.
- Esquecer que autovetores não podem ser nulos.

## Conexões

- **Pré-requisito:** Formas quadráticas
- **Próximo passo:** pratique com questões e revisões.

## Resumo

- Decomposição em valores singulares (SVD) faz parte de Álgebra linear — espaços vetoriais e transformações.
- O objetivo principal é decompor matrizes em componentes que revelam suas propriedades estruturais.
- Antes dele, revise **Formas quadráticas**.
- Ao terminar, pratique com questões e revise os erros.
