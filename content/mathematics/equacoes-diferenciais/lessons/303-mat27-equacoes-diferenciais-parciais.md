---
skill: mat27-equacoes-diferenciais-parciais
title: "Equações diferenciais parciais"
---

Uma equação diferencial em derivadas parciais (EDP) envolve derivadas parciais de uma função de **duas ou mais variáveis independentes**. Ao contrário da EDO, que tem uma só variável (geralmente o tempo), a EDP descreve fenômenos que variam ao mesmo tempo no tempo e no espaço, como a temperatura de uma barra ($u(t,x)$) ou a superfície de uma membrana ($u(x,y)$).

### Contexto

As EDPs são o coração da física matemática: o calor se difunde (equação do calor), ondas se propagam (equação da onda) e campos em equilíbrio satisfazem a equação de Laplace. Uma segunda ordem linear em duas variáveis se classifica pelo **discriminante** $B^2 - 4AC$ dos termos de segunda ordem: $A u_{xx} + B u_{xy} + C u_{yy} + \dots = 0$. Se $B^2 - 4AC < 0$ é elíptica; se $= 0$, parabólica; se $> 0$, hiperbólica.

### Notação

- $u = u(t,x)$ ou $u = u(x,y)$: função desconhecida de várias variáveis.
- $u_t = \partial u/\partial t$, $u_x = \partial u/\partial x$: derivadas parciais primeiras.
- $u_{xx} = \partial^2u/\partial x^2$, $u_{tt} = \partial^2u/\partial t^2$, $u_{xy} = \partial^2u/\partial x\partial y$: derivadas parciais segundas.
- Discriminante de $Au_{xx} + Bu_{xy} + Cu_{yy} + \dots = 0$: $\Delta = B^2 - 4AC$.
- Elíptica ($\Delta < 0$): equação de Laplace ($u_{xx} + u_{yy} = 0$).
- Parabólica ($\Delta = 0$): equação do calor ($u_t = k\,u_{xx}$).
- Hiperbólica ($\Delta > 0$): equação da onda ($u_{tt} = c^2u_{xx}$).

### Exemplo resolvido passo a passo

Classifique a equação $u_{xx} + u_{yy} = 0$.

1. Identifique os coeficientes das derivadas segundas puras e da mistura: aqui $A = 1$ (coeficiente de $u_{xx}$), $B = 0$ (não há termo $u_{xy}$) e $C = 1$ (coeficiente de $u_{yy}$).
2. Calcule o discriminante:
   $$
   \Delta = B^2 - 4AC = 0^2 - 4(1)(1) = -4.
   $$
3. Como $\Delta = -4 < 0$, a equação é **elíptica**. É precisamente a equação de Laplace, que modela equilíbrio (estado estacionário sem fontes).

### Erros comuns

- **Confundir EDO com EDP.** Uma EDO tem uma variável independente; a classificação elíptica/parabólica/hiperbólica só se aplica a EDP de segunda ordem.
- **Achar que toda equação com derivada parcial se classifica por esse discriminante.** O discriminante $B^2 - 4AC$ é para segundas ordens lineares em duas variáveis; outras formas exigem tratamentos distintos.
- **Esquecer o termo misto $Bu_{xy}$.** Se houver $u_{xy}$, seu coeficiente entra no discriminante como $B$.

### Ligação com os pré-requisitos

Requisita a transformada de Laplace (302): transformadas integrais e equações algébricas, que reaparecem ao resolver EDPs por separação de variáveis. Aqui se definem as três equações clássicas (calor, onda, Laplace) que serão estudadas separadamente nos skills seguintes (304, 305, 306).
