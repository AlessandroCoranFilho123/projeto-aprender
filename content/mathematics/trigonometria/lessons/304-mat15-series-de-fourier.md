---
skill: mat15-series-de-fourier
title: "Séries de Fourier"
---

Uma **série de Fourier** representa uma função periódica como uma soma (possivelmente infinita) de senos e cossenos de frequências múltiplas de uma frequência fundamental. Cada termo da soma chama-se **harmônico**.

**Neste tópico:** decomposição em harmônicos, coeficientes por integrais, paridade, convergência e aplicações.

### A decomposição

Uma função periódica $f$ de período $2\pi$ se escreve como:

$$
f(x)\sim\frac{a_0}{2}+\sum_{n=1}^{\infty}\bigl(a_n\cos nx+b_n\sin nx\bigr)
$$

O termo $\frac{a_0}{2}$ é a média da função; $a_n\cos nx+b_n\sin nx$ é o $n$-ésimo harmônico.

### Coeficientes por integrais

Os coeficientes são obtidos projetando $f$ na base ortogonal de senos e cossenos:

$$
a_n=\frac1\pi\int_{-\pi}^{\pi}f(x)\cos nx\,dx,\qquad
b_n=\frac1\pi\int_{-\pi}^{\pi}f(x)\sin nx\,dx
$$

A ortogonalidade faz com que cada integral "isole" o respectivo coeficiente.

### Paridade e harmônicos

- Se $f$ é **par**, os senos (ímpares) se anulam: a série tem apenas cossenos e o termo constante.
- Se $f$ é **ímpar**, os cossenos (pares) se anulam: a série tem apenas senos.

**Exemplo.** A onda dente-de-serra é ímpar, então sua série de Fourier contém apenas senos, com harmônicos de todas as ordens e amplitudes decrescentes ($\sim\frac1n$). A "quebra" da dente-de-serra exige muitas frequências para ser reconstruída.

### Aplicações e convergência

Séries de Fourier resolvem a equação do calor e a equação da onda, separando a função em modos que evoluem independentemente. Na prática, aparecem em compressão de áudio e imagens (MP3, JPEG). Sob condições de regularidade, a série converge para o valor da função; em uma descontinuidade, converge para a média dos limites (e ali aparece o **fenômeno de Gibbs**, um excesso de cerca de 9% perto do salto).

### Erros comuns

- Achar que toda função periódica tem série finita: em geral, a série é infinita.
- Confundir função par com função ímpar na hora de decidir se sobram senos ou cossenos.
- Esquecer que os coeficientes vêm de integrais, não de "chute" ou derivações sucessivas.
