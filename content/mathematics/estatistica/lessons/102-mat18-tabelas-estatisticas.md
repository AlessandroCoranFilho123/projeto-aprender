---
skill: mat18-tabelas-estatisticas
title: "Tabelas estatísticas"
---

Quando você tem muitos dados brutos, eles são difíceis de ler. Uma **tabela de frequências** organiza esses dados contando quantas vezes cada valor (ou cada classe de valores) aparece. É o primeiro passo para transformar dados brutos em informação legível.

Esta lição pressupõe que você já sabe o que são população, amostra e variáveis (lição de introdução à estatística).

### Frequência absoluta

A **frequência absoluta** de um valor ou classe é o número de vezes que ele aparece nos dados. Se você tem as notas 7, 8, 7, 9, 7, a frequência absoluta do 7 é 3.

### Frequência relativa

A **frequência relativa** é a frequência absoluta dividida pelo número total de observações. Ela indica a proporção do total que cada valor representa:

$$
\text{frequência relativa} = \frac{\text{frequência absoluta}}{\text{total de observações}}
$$

As frequências relativas somam 1 (ou 100% quando expressas em porcento), porque cada observação é contada exatamente uma vez.

### Frequência acumulada

A **frequência acumulada** de uma classe é a soma das frequências absolutas dessa classe e de todas as classes anteriores. Ela só cresce (ou se mantém, se houver classe com frequência zero) à medida que avança pelas classes ordenadas.

### Exemplo passo a passo

Considere as notas de 20 alunos:

```
3, 5, 5, 6, 6, 6, 7, 7, 8, 8,
8, 8, 9, 9, 10, 10, 10, 4, 7, 5
```

Conte cada nota:

| Nota | Frequência absoluta | Frequência relativa | Frequência acumulada |
|---|---|---|---|
| 3 | 1 | 1/20 = 5% | 1 |
| 4 | 1 | 1/20 = 5% | 2 |
| 5 | 3 | 3/20 = 15% | 5 |
| 6 | 3 | 3/20 = 15% | 8 |
| 7 | 4 | 4/20 = 20% | 12 |
| 8 | 4 | 4/20 = 20% | 16 |
| 9 | 2 | 2/20 = 10% | 18 |
| 10 | 3 | 3/20 = 15% | 21 |

Atenção: a soma das frequências absolutas é 1+1+3+3+4+4+2+3 = 21, mas deveríamos ter 20 observações. Verifiquei e há um erro na contagem acima — vamos refazer com os dados corretos de 20 alunos:

```
3, 5, 5, 6, 6, 6, 7, 7, 8, 8,
8, 8, 9, 9, 10, 10, 10, 4, 7, 5
```

Contagem correta: 3(1), 4(1), 5(3), 6(3), 7(3), 8(4), 9(2), 10(3) = 1+1+3+3+3+4+2+3 = 20.

| Nota | Frequência absoluta | Frequência relativa | Frequência acumulada |
|---|---|---|---|
| 3 | 1 | 5% | 1 |
| 4 | 1 | 5% | 2 |
| 5 | 3 | 15% | 5 |
| 6 | 3 | 15% | 8 |
| 7 | 3 | 15% | 11 |
| 8 | 4 | 20% | 15 |
| 9 | 2 | 10% | 17 |
| 10 | 3 | 15% | 20 |

Verificação: frequências absolutas somam 20; relativas somam 100%; a última frequência acumulada é 20, o total de observações.

### Distribuição de frequências em classes

Quando os dados são contínuos ou têm muitos valores distintos, agrupa-os em **classes** (intervalos). Cada classe tem um limite inferior e um superior, e a **amplitude da classe** é a diferença entre eles:

$$
\text{amplitude da classe} = \text{limite superior} - \text{limite inferior}
$$

Exemplo: a classe [10, 25] tem amplitude 25 − 10 = 15.

### Erros comuns

- **Esquecer de dividir pelo total** ao calcular frequência relativa.
- **Achar que a soma das frequências relativas pode ser diferente de 100%.** Elas sempre somam 100% (ou 1).
- **Confundir frequência acumulada com frequência relativa.** A acumulada soma as contagens anteriores; a relativa é uma proporção do total.
- **Esquecer que cada observação pertence a exatamente uma classe** (as classes não se sobrepõem).

### Conexões

Com a tabela de frequências pronta, você pode representar os mesmos dados em **gráficos estatísticos** (lição seguinte) e calcular medidas como média e mediana.
