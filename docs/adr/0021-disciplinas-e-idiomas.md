# ADR 0021 — Disciplinas e idiomas como evolução por dados

- **Data:** 12/12/2026
- **Status:** Aceita
- **Decisores:** Projeto Aprender — Fase 3 da remediação das auditorias
- **Achados relacionados:** `ESC-09`, `ARQ-08`, `ARQ-09`

## Contexto

O modelo atual nasceu para matemática, mas o produto pretende cobrir outras disciplinas. O caminho `content/<discipline>/<subject>` já é genérico, porém o importador, a API e o frontend não têm uma decisão explícita sobre disciplinas, idiomas, IDs globais e tipos de questão. A auditoria aponta risco de cada nova disciplina exigir mudanças estruturais.

Também é preciso delimitar o que é contenido na v1 e o que fica para depois, para não criar colunas e abstrações sem demanda.

## Decisão

### 1. Disciplina é dado, não código

- O conteúdo vive em `content/<discipline>/<subject>/`.
- O campo `discipline` do `skills.yml` é obrigatório e precisa ser igual ao diretório; ele é estável e não é traduzido.
- `content_node` na v1 contém apenas subjects (`type = 'subject'`, `parent_id = NULL`). A hierarquia `topic/module/subtopic` do DER aspiracional não é implementada agora; se necessária, vira uma ADR com migração e UI próprias.
- O backend e o frontend não têm lógica específica de matemática: disciplina é uma string de dados, usada para agrupamento e exibição.
- A API devolve `discipline` no subject; a UI agrupa dinamicamente, sem lista fixa de matérias.

### 2. Identidades globais

- `skill.code` é único no catálogo inteiro, não apenas dentro do subject.
- O ID da questão é único no catálogo inteiro; o UUID continua derivado desse ID para preservar os identificadores existentes.
- O subject é identificado por `(discipline, slug)`; o UUID continua derivado de `discipline::subject`.
- A lição continua derivada da skill (`lesson::<skillCode>`), e a cardinalidade é uma por skill (ADR-0014).
- Novas disciplinas devem usar prefixos de ID que evitem colisão com as existentes. IDs já publicados não mudam; uma colisão é erro de validação, não uma renomeação silenciosa.
- O validador global de ADR-0015 garante unicidade e referências cruzadas em todo o catálogo.

### 3. Tipos de questão fechados na v1

- Os tipos suportados são `multiple_choice`, `true_false` e `numeric`.
- Adicionar um tipo exige ADR, atualização do contrato OpenAPI, validação no importador, renderer no frontend e testes de correção.
- Não haverá registro genérico de plugins de tipo nesta fase; a complexidade não se paga.

### 4. Idiomas

- A v1 é monolíngue em português do Brasil: conteúdo, interface, mensagens de erro e documentação.
- Não são adicionadas colunas de locale nem negociação de idioma agora.
- Quando houver requisito real, uma nova ADR define o locale como dimensão de conteúdo (por exemplo, `content/<locale>/...`), o cabeçalho `Accept-Language` e a estratégia de fallback. A decisão atual não impede essa evolução, mas também não a antecipa.

### 5. Entrada de nova disciplina

O processo para adicionar uma disciplina é:

1. criar `content/<discipline>/<subject>/skills.yml`, lições e questões;
2. validar IDs globalmente únicos e pré-requisitos no DAG global;
3. importar e verificar a publicação;
4. cobrir a disciplina com o teste de importação e a métrica de cobertura de prática;
5. nenhuma alteração de código de backend ou frontend deve ser necessária para o catálogo aparecer.

A cobertura de questões por skill continua sendo métrica de produto (FUN-01/ESC-03), não uma condição de importação nesta fase.

## Alternativas consideradas

| Alternativa | Prós | Contras | Por que não |
|---|---|---|---|
| Criar uma tabela `discipline` agora | Modelo normalizado | Mais joins e migração sem necessidade; disciplina já é string estável | Adiado |
| Implementar a hierarquia topic/module/subtopic | DER “completo” | Sem conteúdo ou UI que usem; aumenta o escopo | Não agora |
| IDs únicos por subject | Evita prefixos | Exige chave composta em todas as rotas e quebra IDs existentes | Custo alto |
| Suportar i18n desde já | Pronto para o futuro | Duplica conteúdo e dobra a complexidade sem demanda | Adiado |
| Permitir tipos de questão arbitrários | Extensível | Correção e renderer viram caixa-preta | Perigoso para o gabarito |

## Consequências

- Uma segunda disciplina é onboarding de conteúdo, não um projeto de arquitetura.
- O catálogo exige disciplina de IDs globalmente única; autores precisam de prefixos claros.
- A documentação para autores (Fase 8) precisa explicar o caminho, o campo `discipline`, os IDs e os limites.
- A v1 permanece simples em hierarquia e idioma, com caminhos de evolução registrados.

## Critério de aceite

1. Um subject de outra disciplina é importado e aparece na API/UI sem alteração de código.
2. `discipline` divergente do diretório falha a validação.
3. Skill ou questão com ID duplicado entre disciplinas falha a validação global.
4. Nenhum componente do frontend tem lista fixa de disciplinas ou lógica matemática acoplada à navegação.
5. O OpenAPI só aceita os três tipos de questão da v1.
6. A documentação não promete hierarquia topic/module/subtopic nem i18n como se estivessem implementados.
