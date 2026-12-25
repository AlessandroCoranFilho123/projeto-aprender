---
skill: mat15-funcoes-trigonometricas-inversas
title: "Funções trigonométricas inversas"
---

Como seno, cosseno e tangente não são injetoras em todo o seu domínio, define-se suas inversas restringindo cada uma a um **ramo principal**. O arco-seno, arco-cosseno e arco-tangente "desfazem" a função original apenas dentro desses intervalos.

**Neste tópico:** arco-seno, arco-cosseno e arco-tangente, com domínios, imagens e composições.

### Ramo principal de cada inversa

| Função | Domínio | Imagem (ramo principal) |
|---|---|---|
| $\arcsin x$ | $[-1,1]$ | $[-\frac{\pi}{2},\frac{\pi}{2}]$ = $[-90^\circ,90^\circ]$ |
| $\arccos x$ | $[-1,1]$ | $[0,\pi]$ = $[0^\circ,180^\circ]$ |
| $\arctan x$ | $\mathbb{R}$ | $(-\frac{\pi}{2},\frac{\pi}{2})$ = $(-90^\circ,90^\circ)$ |

### Composições

Dentro do ramo principal, a composição se desfaz:

$$
\arcsin(\sin\theta)=\theta\quad\text{se }\theta\in[-90^\circ,90^\circ]
$$

Fora desse intervalo, é preciso reduzir ao ramo principal.

**Exemplo.** Quanto vale $\arcsin(\sin120^\circ)$?

$\sin120^\circ=\sin60^\circ=\frac{\sqrt3}{2}$. O arco-seno devolve o valor no ramo principal $[{-90}^\circ,90^\circ]$ cujo seno é $\frac{\sqrt3}{2}$, ou seja:

$$
\arcsin(\sin120^\circ)=\arcsin\frac{\sqrt3}{2}=60^\circ
$$

Não é $120^\circ$, porque $120^\circ$ não está no ramo principal do arco-seno.

Outros exemplos diretos:

- $\arcsin(1)=90^\circ$
- $\arccos(-1)=180^\circ$
- $\arctan(0)=0^\circ$
- $\arcsin(0)=0^\circ$

### Erros comuns

- Acreditar que $\arcsin(\sin\theta)=\theta$ para qualquer $\theta$: só vale dentro do ramo principal.
- Confundir imagem e domínio do arco-cosseno (domínio é $[-1,1]$, imagem é $[0^\circ,180^\circ]$).
- Aplicar inversa a um valor fora de $[-1,1]$ no caso de arco-seno e arco-cosseno.
