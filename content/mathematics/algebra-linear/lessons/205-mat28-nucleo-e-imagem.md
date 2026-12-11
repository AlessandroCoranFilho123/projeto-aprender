---
skill: mat28-nucleo-e-imagem
title: "Núcleo e imagem"
---

## Objetivo

Ao final desta lição, você será capaz de identificar os conjuntos associados aos vetores que são enviados para zero e aos resultados possíveis de uma transformação.

## Teoria

A álgebra linear estuda espaços vetoriais, transformações lineares e suas representações matriciais. Base, dimensão e autovalores revelam a estrutura dos espaços.

No nível intermediário, você deve combinar esse conceito com os anteriores, escolher o método adequado e justificar cada passagem.

**Neste tópico:** identificar os conjuntos associados aos vetores que são enviados para zero e aos resultados possíveis de uma transformação.

### Conceitos essenciais

- Vetores podem ser somados e multiplicados por escalares.
- Um conjunto é base quando é linearmente independente e gera o espaço.
- A dimensão é o número de vetores de uma base.
- Autovalores e autovetores descrevem direções preservadas por uma transformação.
- Este tópico pertence ao tema **Álgebra linear — espaços vetoriais e transformações** e está no nível **intermediário**.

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

- **Pré-requisito:** Transformações lineares
- **Próximo passo:** Autovalores e autovetores

## Resumo

- Núcleo e imagem faz parte de Álgebra linear — espaços vetoriais e transformações.
- O objetivo principal é identificar os conjuntos associados aos vetores que são enviados para zero e aos resultados possíveis de uma transformação.
- Antes dele, revise **Transformações lineares**.
- Depois, siga para **Autovalores e autovetores**.
