# Conteúdo — formato, validação e importação

O diretório `content/` é a **fonte de verdade** do currículo. O banco PostgreSQL é derivado desse conteúdo pelo importador; nenhum texto didático deve ser editado apenas no banco. Este guia descreve o formato aceito, as validações e o fluxo de publicação.

Referências relacionadas: [`DATABASE.md`](DATABASE.md), [`ARCHITECTURE.md`](ARCHITECTURE.md), ADRs [0014](adr/0014-uma-licao-por-skill.md), [0015](adr/0015-importacao-snapshot-reconciliado.md), [0016](adr/0016-release-importacao-obrigatoria.md) e [0021](adr/0021-disciplinas-e-idiomas.md).

---

## 1. Estrutura de diretórios

```
content/
└── mathematics/                  # disciplina
    └── fundamentos/              # tema (subject)
        ├── skills.yml            # metadados do tema e habilidades
        ├── lessons/
        │   ├── 101-nat-numeros-naturais.md
        │   └── 102-nat-add-single-digit.md
        └── questions/
            └── questoes.yml
```

Regras de descoberta:

- Um **subject** é qualquer diretório que contenha `skills.yml`; o diretório pai é a **disciplina** e o nome do diretório é o **slug** do subject.
- O importador percorre `content/` (ou `CONTENT_ROOT`) recursivamente e ordena os caminhos para tornar a execução determinística.
- Lições são lidas de `lessons/*.md` em ordem alfabética de nome de arquivo.
- Questões são lidas de `questions/questoes.yml` (nome fixo).
- O `skills.yml` deve declarar `discipline` e `subject` iguais aos nomes dos diretórios; divergência é erro de validação.

---

## 2. `skills.yml`

```yaml
discipline: mathematics
subject: fundamentos
order_index: 1
title: "Fundamentos — números e operações básicas"
description: "Trilha completa de Fundamentos."

resources:
  - title: "Toda Matéria — Frações"
    url: "https://www.todamateria.com.br/fracoes/"
    kind: article
  - title: "Vídeo: frações em 11 minutos (Sandro Curió)"
    url: "https://www.youtube.com/watch?v=BWFnqKYxgMo"
    kind: video

skills:
  - id: nat-numeros-naturais
    name: "Números naturais e contagem"
    description: "Ler, escrever e ordenar números naturais."
    order_index: 101
    prerequisites: []

  - id: nat-add-single-digit
    name: "Adição de um dígito"
    description: "Somar números naturais de um dígito."
    order_index: 102
    prerequisites: [nat-numeros-naturais]
```

| Campo | Obrigatório | Regra |
|---|---|---|
| `discipline` | sim | Igual ao diretório da disciplina (ex.: `mathematics`) |
| `subject` | sim | Igual ao diretório do tema (ex.: `fundamentos`) |
| `order_index` | sim | Inteiro não negativo; ordena o tema dentro da disciplina |
| `title` | sim | Título exibido na interface |
| `description` | não | Texto de apoio |
| `resources` | sim | Lista não vazia de vídeos e/ou leituras externas do tema |
| `resources[].title` | sim | Título exibido no link |
| `resources[].url` | sim | URL absoluta `http(s)`; sem duplicatas dentro do tema |
| `resources[].kind` | sim | `video` (apenas YouTube) ou `article` (blog, curso ou referência) |
| `skills` | sim | Lista não vazia |
| `skills[].id` | sim | Código único **global**; estável para sempre |
| `skills[].name` | sim | Nome exibido |
| `skills[].description` | não | Texto de apoio |
| `skills[].order_index` | sim | Inteiro não negativo; níveis derivam dele (101+ Básico, 201+ Intermediário, 301+ Avançado) |
| `skills[].prerequisites` | não | Lista de códigos de skill existentes; o grafo global deve ser acíclico |

Não renomeie o `id` de uma skill existente: ele determina o UUID (`UUID.nameUUIDFromBytes(code)`), o vínculo com lições/questões e o progresso no navegador. Prefira criar uma nova skill e ajustar os pré-requisitos.

### 2.1 Recursos externos do tema

Cada tema deve apontar para **pelo menos um** vídeo do YouTube ou leitura externa (blog, curso ou referência). O importador valida que `url` é absoluta e usa `http(s)`, que `kind` é `video` ou `article`, que vídeos usam um domínio do YouTube e que não há URLs duplicadas no mesmo tema. O limite é de 20 recursos por tema.

O conteúdo **não é embutido** na aplicação: não use iframe, player ou cópia do texto. A página do tema apenas mostra o link, que abre em outra aba com `rel="noopener noreferrer"`. O botão "Marcar como visto" grava a URL em `localStorage` (`projeto-aprender:resources:v1`), sem chamada de escrita à API e sem autenticação.

---

## 3. Lições

Cada lição é um arquivo Markdown com front matter:

```markdown
---
skill: nat-numeros-naturais
title: "Números naturais e contagem"
---

Texto de teoria em Markdown com LaTeX: $2 + 3 = 5$.

### Exemplo 1

Quanto é $2 + 3$? Resolução: $2 + 3 = 5$.
```

| Campo | Obrigatório | Regra |
|---|---|---|
| `skill` | sim | Código de skill existente; **sem fallback posicional** (ADR-0014) |
| `title` | sim | Título da lição; a página já renderiza esse título |
| corpo | sim | Conteúdo não vazio |

Regras adicionais:

- **No máximo uma lição por skill.** O importador falha se dois arquivos apontarem para a mesma skill, mesmo em temas diferentes.
- O nome do arquivo é apenas ordenação e organização; não é usado para inferir a skill.
- Não repita o título da lição em um `H1` no corpo: a página renderiza `lesson.title`.
- Markdown e LaTeX são renderizados com KaTeX com `trust: false`; não use HTML bruto ou comandos que dependam de confiança.
- Evite `\href`, `\url` e macros customizadas; o conteúdo deve funcionar apenas com o que o KaTeX suporta com segurança.
- Os arquivos usam UTF-8 e o KaTeX do projeto **não suporta** `@{}` de espaçamento de coluna nem `\cline` (notação de contas armadas); use `\overset{n}{d}` para a retenção e `\hline` para as linhas. Cifrão literal em texto (ex.: preços) deve ser escapado com `\$` (`R\$ 1.000`) para não confundir o parser de matemática.

### Formato das lições

As lições trazem **somente teoria e exemplos resolvidos**, sem as seções de meta-instrução `## Objetivo`, `## Pré-requisitos`, `## Como estudar e resolver`, `## Exercícios`, `## Autoexplicação (opcional)`, `## Erros comuns`, `## Conexões`, `## Resumo` e sem o título `## Teoria` — a página já renderiza o título da lição. Os exemplos resolvidos aparecem como subtítulos `### Exemplo` (ou `### Exemplo 1`, `### Exemplo 2`…). O importador valida front matter, skill única e corpo não vazio, mas **não exige headings específicos**.

O LaTeX de todo o conteúdo é validado em modo estrito pelo teste `frontend/src/lib/content-math.test.ts` (roda no `npm test` do frontend): cada bloco `$…$`/`$$…$$` de `content/**/*.md` precisa ser aceito pelo KaTeX com `strict: 'error'`. LaTeX inválido quebra o teste.

---

## 4. Questões (`questoes.yml`)

O arquivo tem uma lista `questions:`. Tipos aceitos: `multiple_choice`, `true_false` e `numeric`.

### 4.1 Múltipla escolha

```yaml
questions:
  - id: nat-add-001
    type: multiple_choice
    difficulty: easy
    skills: [nat-add-single-digit]
    statement: "Quanto é $4 + 3$?"
    options:
      - { id: a, text: "$6$", common_error: "contou um número a menos" }
      - { id: b, text: "$7$" }
      - { id: c, text: "$8$", common_error: "contou um número a mais" }
      - { id: d, text: "$5$", common_error: "somou 1 em vez de 3" }
    answer: b
    explanation: "Começando em 4 e somando 3 unidades, chegamos em 7: $4 + 3 = 7$."
```

- `options` deve ter ao menos uma alternativa; `id` de alternativa é único dentro da questão.
- `answer` deve ser o `id` de uma alternativa existente.
- `common_error` é opcional e descreve o erro associado ao distrator.
- A interface não recebe `answer` nem `is_correct` antes da tentativa.

### 4.2 Verdadeiro/falso

```yaml
  - id: nat-add-002
    type: true_false
    difficulty: easy
    skills: [nat-add-single-digit]
    statement: "A soma $5 + 5$ é igual a $10$."
    answer: true
    explanation: "$5 + 5 = 10$. A afirmação é verdadeira."
```

`answer` deve ser booleano (`true`/`false`) ou a string equivalente.

### 4.3 Numérica

```yaml
  - id: nat-add-003
    type: numeric
    difficulty: easy
    skills: [nat-add-single-digit]
    statement: "Qual é o resultado de $6 + 2$? (responda apenas com o número)"
    answer:
      type: exact_integer
      value: 8
    explanation: "Começando em 6 e somando 2 unidades, chegamos em 8: $6 + 2 = 8$."
```

- `answer` deve ser um objeto com `type` e `value`.
- `value` pode ser número ou string; a correção compara o valor esperado com a resposta do aluno.
- A comparação aceita vírgula decimal brasileira, fração não simplificada (`2/4` = `1/2`) e diferença de até `1e-9` para decimais.
- `correctAnswer` devolvido pela API é o valor esperado em texto.

### 4.4 Campos comuns

| Campo | Obrigatório | Regra |
|---|---|---|
| `id` | sim | Código único **global**; estável para sempre |
| `type` | sim | `multiple_choice`, `true_false` ou `numeric` |
| `difficulty` | sim | `easy`, `medium` ou `hard` |
| `skills` | sim | Lista não vazia de códigos existentes, sem duplicatas |
| `primary_skill` | condicional | Obrigatório quando `skills` tem mais de uma; deve pertencer à lista |
| `statement` | sim | Enunciado não vazio, em Markdown/LaTeX |
| `options` | condicional | Obrigatório para `multiple_choice` |
| `answer` | sim | Coerente com o tipo |
| `explanation` | sim | Resolução verificável, não vazia |

O `primary_skill` define a skill dona da questão (contagens e navegação); as demais skills em `skills` também recebem a questão na sessão de prática.

### 4.5 Meta de 10 questões por skill

A meta editorial é ter **10 questões por skill** em todos os temas, e o catálogo atual cumpre a meta inteira: **1.767 skills e 17.670 questões**, 10 por habilidade. O validador continua emitindo um **aviso** (não bloqueia a validação) se alguma skill ficar fora da meta; hoje o aviso não dispara.

Para gerar as questões de um tema sem digitar gabaritos à mão, use `tools/content-generator/`:

```sh
# simula: mostra a contagem por skill, sem gravar
node tools/content-generator/run.mjs tools/content-generator/fundamentos.mjs content/mathematics/fundamentos/questions/questoes.yml
# grava o YAML mesclando as questões geradas às curadas existentes
node tools/content-generator/run.mjs tools/content-generator/fundamentos.mjs content/mathematics/fundamentos/questions/questoes.yml --write
```

- Os gabaritos são **calculados** no gerador (nunca digitados à mão), com RNG semeado — a saída é determinística.
- As questões geradas têm IDs no padrão `<skill>-gNN`; o gerador recusa sobrescrever IDs existentes (o merge preserva as questões curadas).
- Cada tema tem seu gerador (`fundamentos.mjs`, `fracoes.mjs`, `porcentagem.mjs`) importando os utilitários de `lib.mjs` (`numeric` só aceita inteiro; `multipleChoice`/`mc4` para 4 alternativas distintas; `trueFalse`).
- Todo distrator deve ter valor diferente do correto (inclusive frações equivalentes, como `4/10` = `2/5`), e o enunciado precisa deixar claro o que é pedido (ex.: "em reais", "só o número").

### 4.6 Política de profundidade das disciplinas

Toda disciplina do catálogo deve cobrir do básico ao avançado, com profundidade comparável à de Matemática (a disciplina de referência). A política é verificada estruturalmente, não só documentada:

- `tools/quality/check-depth.mjs` exige, por disciplina, cobertura dos três níveis: pelo menos uma skill básica (`order_index` 101–199), uma intermediária (201–299) e uma avançada (301+). Não há piso de número de subjects ou de skills totais — a regra é sobre amplitude de níveis, não sobre tamanho. O catálogo atual tem 34 subjects por disciplina, com 434–445 skills e 180+ avançadas em cada uma.
- `node tools/content-generator/depth-build.mjs --check` confere que todo o conteúdo gerado está em dia com os specs determinísticos de `tools/content-generator/depth-specs/` (o contrato do spec está em [`depth-specs/README.md`](../tools/content-generator/depth-specs/README.md)).
- `depth-build` exige **aplicações autorais** por skill: no mínimo 2 apps (3 quando a skill tem `formulas`, com ao menos uma numérica). As apps são questões próprias da skill e ocupam as primeiras posições antes dos templates conceituais.
- **Enunciados únicos:** nenhuma questão pode repetir o enunciado de outra skill ou tema. `tools/quality/duplicates.mjs` lista os pares (com `--subject` para filtrar) e o `analyze-questions` trata duplicata como erro.
- Os dois comandos rodam no CI; uma disciplina nova só é aceita quando atinge os pisos e é reproduzível a partir dos specs.

---

## 5. Validações globais

O importador valida o catálogo inteiro antes de gravar. Principais regras:

- Limites: até **400 subjects**, **5.000 skills** e **50.000 questões**.
- `skills.yml` obrigatório e coerente com os diretórios; subject sem skills é erro.
- Códigos de subject, skill e questão únicos globalmente.
- Pré-requisitos existentes, sem duplicatas e sem ciclos no grafo global.
- Lições com `skill:` existente, uma por skill, com título e corpo.
- Questões com tipo/dificuldade conhecidos, enunciado, explicação e ao menos uma skill válida.
- Gabarito coerente: alternativa existente, booleano válido ou objeto numérico com `type`/`value`.
- YAML carregado com `SafeConstructor`, sem chaves duplicadas, com limites de tamanho (2 milhões de code points), aninhamento (50) e aliases (10).
- Aviso de cobertura: skills fora da meta de 10 questões são listadas em `AVISO:` (não bloqueiam a validação).

Falhas de parsing são agregadas para reportar o máximo de problemas antes de qualquer escrita. O código de saída é `0` apenas em sucesso completo.

---

## 6. IDs determinísticos e versionamento

Os UUIDs são derivados de chaves estáveis (UUID v3 via `UUID.nameUUIDFromBytes`):

| Entidade | Chave |
|---|---|
| Subject | `discipline::slug` |
| Skill | `code` |
| Lição | `lesson::<skillId>` |
| Questão | `question::<id>` |
| Versão da questão | `question_version::<id>::<número>` |
| Alternativa | `question_option::<versionId>::<optionId>` |

Consequências:

- Mudar o `id` de uma questão ou skill cria uma entidade nova, não uma renomeação.
- Editar enunciado, gabarito, explicação ou alternativas de uma questão cria uma **nova versão** e marca a anterior como não corrente.
- A tentativa do aluno é corrigida na versão que ele viu (`questionVersionId`), mesmo que o conteúdo já tenha sido republicado.
- Reimportar o mesmo conteúdo não cria versões nem altera IDs.

---

## 7. Importação e publicação

### 7.1 Validar sem tocar no banco

```sh
mvn -f tools/content-importer/pom.xml exec:java "-Dexec.args=--validate-only"
```

O comando imprime a contagem de subjects, skills, lições e questões e o checksum canônico do catálogo. Skills fora da meta de 10 questões geram um bloco `AVISO:` (não é erro).

### 7.2 Importar

Com o backend/perfil `local` (PostgreSQL embutido na porta 5434):

```powershell
mvn -f tools/content-importer/pom.xml compile exec:java `
  "-Ddb.url=jdbc:postgresql://localhost:5434/aprender" `
  "-Ddb.user=postgres" `
  "-Ddb.pass="
```

O importador:

1. lê e valida o catálogo inteiro;
2. abre uma transação e adquire um advisory lock (`projeto-aprender:content-import`);
3. reconcilia subjects, skills, pré-requisitos, lições, questões, versões e opções;
4. remove registros que não existem mais na fonte;
5. registra a publicação em `catalog_publication` com checksum, commit Git, contagens e horário;
6. só então faz commit.

Por segurança, antes de remover qualquer coisa o importador confere um **freio de remoção**: uma categoria (subjects, skills, questões ou lições) com pelo menos 10 linhas existentes e mais de 20% delas para remover aborta a importação sem gravar nada; um snapshot completamente vazio contra um banco preenchido também é recusado. Nada é removido em caso de recusa. Opções:

```sh
# Simulação: executa a reconciliação e desfaz (nada é gravado)
mvn -f tools/content-importer/pom.xml compile exec:java "-Dexec.args=--plan"

# Teto de remoção maior que 20% (ex.: remoção deliberada de um tema inteiro)
mvn -f tools/content-importer/pom.xml compile exec:java "-Dexec.args=--max-delete-percent=50"

# Zerar o catálogo de propósito (exige as duas flags)
mvn -f tools/content-importer/pom.xml compile exec:java "-Dexec.args=--allow-empty-snapshot"
```

Em caso de falha, a transação é revertida e uma publicação com status de falha é registrada quando o banco está acessível. A recusa do freio de remoção não registra publicação: nada foi tentado.

### 7.3 Checksum

O checksum canônico do catálogo é exibido na validação e gravado em `catalog_publication`. Ele é usado no ETag de conteúdo: reimportar o mesmo conteúdo mantém o ETag; conteúdo diferente o altera. O valor atual do catálogo está registrado em [`auditorias/README.md`](auditorias/README.md).

### 7.4 Release

A ordem de release é sempre **migrate → import → smoke test** (ADR-0016). O backend pode subir com schema pronto e catálogo vazio se a importação for esquecida; por isso o deploy precisa executar o importador e validar `/api/v1/roadmap` antes de ser considerado concluído. Ver [`DEPLOY.md`](DEPLOY.md).

---

## 8. Adicionar conteúdo — checklist

1. Crie ou edite `content/<disciplina>/<tema>/skills.yml` mantendo `discipline`/`subject` iguais aos diretórios.
2. Adicione lições em `lessons/` com front matter `skill:` e `title:`; no máximo uma por skill.
3. Adicione questões em `questions/questoes.yml` com `skills`, gabarito e explicação verificáveis (meta: 10 questões por skill; use `tools/content-generator/` quando o gabarito for calculável).
4. Use `primary_skill` quando a questão avaliar mais de uma skill.
5. Não reutilize IDs e não renomeie IDs existentes.
6. Rode a validação (`--validate-only`) e os testes do importador.
7. Importe no banco local e confira a trilha, a lição e a prática no frontend.
8. Em produção, importe no Neon e faça o smoke test descrito em [`DEPLOY.md`](DEPLOY.md).
