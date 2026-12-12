# Auditoria 07 — Funcional

## 1. Identificação e resultado executivo

| Campo | Valor |
|---|---|
| Data | 11/12/2026 |
| Baseline | branch `master`, commit `49eec5a` |
| Técnica | Revisão de fluxos de produto, contratos, conteúdo estrutural e comportamento das telas |
| Escopo | Trilha, lição, prática, correção, histórico, revisão e cobertura de conteúdo |
| Resultado | **Fluxo principal funciona para o tema com questões, mas o produto ainda não entrega prática consistente no currículo completo** |
| Achados | 1 alto, 4 médios, 3 baixos |
| Verificação dinâmica | Sem execução de app nesta auditoria; evidências vêm de código, configuração e parsing do conteúdo |

O fluxo pedagógico central está implementado: listar disciplinas → ver tema → estudar lição → responder questão → ver correção → salvar histórico local. Isso é um avanço real. Porém, das 434 skills do currículo, apenas 8 têm questões; as outras 426 ficam sem prática. Para um produto cujo núcleo é praticar e corrigir, essa é a maior lacuna funcional atual.

### Sumário priorizado

| ID | Severidade | Achado |
|---|---|---|
| FUN-01 | **Alta** | Apenas 28 questões para 434 skills; 8 de 16 skills de fundamentos têm prática |
| FUN-02 | **Média** | A rota `/disciplinas/[discipline]` não ordena temas por `orderIndex` |
| FUN-03 | **Média** | Rotas de lição/questão não tratam skill inexistente como erro |
| FUN-04 | **Média** | O botão “Encerrar sem salvar” é impreciso e pode não sair da sessão ativa |
| FUN-05 | **Média** | Dashboard usa rótulos mais fortes que os dados exibidos em alguns estados |
| FUN-06 | **Baixa** | Rota de questão individual não é alcançada pela navegação |
| FUN-07 | **Baixa** | Histórico de sessões pode divergir do histórico de tentativas |
| FUN-08 | **Baixa** | Estrutura de lições não é uniforme entre as 434 lições |

## 2. Fluxos implementados

### 2.1 Fluxo principal

| Etapa | Implementação | Estado |
|---|---|---|
| Ver painel | `/` carrega subjects, skills e progresso local | implementado |
| Ver trilha | `/subjects` agrupa disciplinas | implementado |
| Ver disciplina | `/disciplinas/[discipline]` mostra temas | implementado, sem ordenação explícita |
| Ver tema | `/subjects/[subjectId]` lista skills por nível | implementado |
| Estudar lição | `/skills/[skillId]/lesson` carrega lição | implementado |
| Praticar | `/praticar` ou `/skills/[skillId]/questions` | implementado |
| Corrigir resposta | `POST /attempt` no servidor | implementado |
| Ver histórico | `/historico` mostra sessões locais | implementado |
| Revisão espaçada | `/revisao` | placeholder explícito |

### 2.2 Regras pedagógicas implementadas

| Regra | Estado |
|---|---|
| Progresso sem login | implementado com `localStorage` |
| Correção no servidor | implementada |
| Gabarito só após tentativa | implementado nos DTOs |
| Explicação após tentativa | implementada |
| Domínio por skill | parcial: acurácia local + 2 tentativas em `progress.ts`, porém inconsistente com a trilha |
| Pré-requisitos como aviso | parcial: aviso de pré-requisito fraco, sem bloqueio |
| Revisão espaçada | fora da v1 e marcada como planejada |

## 3. Pontos fortes funcionais

1. **Fluxo pedagógico é completo no núcleo.** O usuário consegue estudar e responder no mesmo caminho.
2. **Correção é no servidor.** O frontend não decide acerto localmente.
3. **Histórico local é coerente com a decisão sem login.** Não promete sincronização.
4. **A rota `/revisao` é honesta.** Explica que a revisão espaçada depende de fase futura.
5. **Painel tem métricas úteis.** Mostra últimos 7 dias, disciplina mais estudada, desempenho por disciplina e pontos fracos.
6. **Trilha detalha habilidades por nível.** `TrailDetail` classifica Básico, Intermediário e Avançado conforme `orderIndex`.
7. **Aviso de pré-requisito fraco existe.** `TrailDetail.tsx:66-81` mostra pré-requisitos com tentativas e acerto abaixo de 50%.
8. **Conteúdo está bem estruturado.** 434 skills têm lições, todas com front matter válido e skill conhecida.
9. **Questões existentes são estruturalmente válidas.** As 28 questões têm IDs únicos, skills, answer, explanation e gabaritos coerentes.

## 4. Achados detalhados

### FUN-01 — Prática não cobre o currículo completo

**Severidade: alta. Tipo: lacuna de produto.**

#### Evidências

- `content/mathematics/` tem 34 subjects, 434 skills e 434 lições.
- Existe apenas um arquivo de questões: `content/mathematics/fundamentos/questions/questoes.yml`.
- Esse arquivo contém 28 questões.
- Os 34 `skills.yml` têm ordens únicas de 1 a 34.
- Em `fundamentos`, há 16 skills, mas apenas 8 têm questões.
- As 426 skills fora dessas 8 não têm nenhuma questão.

#### Impacto

A promessa de currículo completo é verdadeira para teoria, mas não para prática. O usuário pode abrir quase qualquer habilidade e ver “0 questões”. Isso enfraquece o objetivo central do produto: recuperar conhecimento através de prática.

#### Recomendação

1. Declarar explicitamente no README/ROADMAP que questões estão completas apenas no tema inicial.
2. Definir meta progressiva de cobertura, por exemplo 10 questões por skill ou por subject.
3. Priorizar skills de cada subject antes de criar novos subjects.
4. Impedir publicação de subject sem questões em todas as skills, se isso for regra de produto.
5. Quando não houver questões, desabilitar “Praticar este tema” na trilha em vez de enviar o usuário para tela vazia.

#### Critério de aceite

O catálogo expõe cobertura de questões por skill e a UI não apresenta “Praticar” como disponível quando não há questão.

---

### FUN-02 — Temas de disciplina não são ordenados por `orderIndex`

**Severidade: média. Tipo: comportamento fora da promessa da UI.**

#### Evidências

- `ContentNodeRepository.findByType("subject")` não especifica ordenação (`ContentNodeRepository.java:10-12`).
- `loadSubjectOverviews()` também não ordena subjects (`frontend/src/lib/content.ts:44-61`).
- `TrailIndex` agrupa por disciplina e ordena disciplinas, mas não os subjects dentro de cada grupo (`TrailIndex.tsx:16-36`).
- `DisciplineTrail` recebe `subjects` e os mapeia diretamente (`DisciplineTrail.tsx:28-64`).
- A documentação promete temas “em ordem, do básico ao avançado” (`docs/UI.md:11`).

#### Impacto

A ordem de temas pode depender da ordem de retorno do banco, o que não é garantia estável em PostgreSQL. O usuário pode ver um tema avançado antes de um básico.

#### Recomendação

Ordenar no backend ou no agregador por disciplina + `orderIndex`. Preferir backend para manter o contrato previsível.

---

### FUN-03 — Skill inexistente não gera erro claro em lição/prática

**Severidade: média. Tipo: tratamento de estado inválido.**

#### Evidências

- `/skills/[skillId]/lesson` não chama `notFound()` quando `context` é `null`; mostra lição sintética (`lesson/page.tsx:20-45`).
- `/skills/[skillId]/questions` também não chama `notFound()`; mostra “0 questões no banco” (`questions/page.tsx:13-30`).
- Em contraste, `/subjects/[subjectId]` chama `notFound()` quando o subject não existe (`subjects/[subjectId]/page.tsx:21-24`).

#### Impacto

Um link quebrado ou ID errado não aparece como erro de navegação; aparece como conteúdo vazio ou lição indisponível. Isso dificulta distinguir skill inexistente de backend indisponível ou conteúdo ausente.

#### Recomendação

1. Criar endpoint de contexto por skill.
2. Se a skill não existir, retornar 404 e renderizar `notFound()`.
3. Distinguir “skill inexistente”, “backend indisponível” e “skill sem questões”.

---

### FUN-04 — “Encerrar sem salvar” é impreciso e pode não sair da sessão

**Severidade: média. Tipo: semântica de fluxo.**

#### Evidências

- `PracticeRunner` chama `recordAttempt` imediatamente após cada correção (`PracticeRunner.tsx:152-158`).
- Portanto, a tentativa já foi salva antes do botão aparecer.
- O botão “Encerrar sem salvar” apenas aponta para `/praticar` (`PracticeRunner.tsx:273-275`).
- Se o usuário já está em `/praticar` e há `active` no estado de `PracticeLauncher`, navegar para a mesma rota não necessariamente limpa `active`.
- A mensagem final afirma “O resultado foi salvo no histórico deste navegador” (`PracticeRunner.tsx:94-96`).

#### Impacto

O rótulo promete descartar dados que já foram salvos. Além disso, o usuário pode não conseguir sair da sessão ativa clicando nesse botão.

#### Recomendação

1. Renomear para “Encerrar sessão” ou “Voltar ao início da prática”.
2. Se quiser realmente descartar, precisaria remover tentativas da sessão atual do `localStorage`.
3. Preferir callback `onExit` em `PracticeLauncher` para limpar `active`.
4. Comunicar claramente que cada resposta respondida já foi registrada.

---

### FUN-05 — Dashboard exibe rótulos mais fortes que os dados

**Severidade: média. Tipo: consistência de métrica e rótulo.**

#### Evidências

- `weekAccuracy` usa acurácia dos últimos 7 dias e, se não houver tentativas na semana, cai para acurácia de todo o histórico (`Dashboard.tsx:22-23`), mas o rótulo continua “de acerto recente” (`Dashboard.tsx:113`).
- Se não houver disciplina mais estudada, o componente escolhe `subjects[0].discipline` (`Dashboard.tsx:38-50`), mas o rótulo continua “disciplina mais estudada” (`Dashboard.tsx:117`).
- `TrailDetail` marca “Dominado” com acurácia >= 75, sem exigir 2 tentativas (`TrailDetail.tsx:55-64`).
- `progress.masteredSkillIds` exige 2 tentativas e 75% (`progress.ts:115-133`).

#### Impacto

O painel pode mostrar dado histórico como se fosse recente e uma habilidade como dominada quando a regra de domínio ainda não foi atingida.

#### Recomendação

1. Mostrar “sem dados recentes” quando não houver tentativas nos 7 dias.
2. Mostrar “sem disciplina estudada” quando não houver tentativas.
3. Centralizar a regra de domínio e usar a mesma função em todas as telas.
4. Distinguir “dominado” de “acerto alto em 1 tentativa”.

---

### FUN-06 — Rota de questão individual é inalcançável pela navegação

**Severidade: baixa. Tipo: rota morta ou funcionalidade incompleta.**

#### Evidências

- Existe `/skills/[skillId]/questions/[questionId]`.
- Não há link no frontend para essa rota; a busca por `questions/` retorna apenas a chamada de API.
- A rota não valida se o `questionId` existe; se não achar, inicia do início (`questions/[questionId]/page.tsx:18-19`).

#### Impacto

Pode ser funcionalidade futura, mas hoje é rota sem entrada e sem validação. Um ID inválido não gera 404.

#### Recomendação

Remover a rota ou conectar a navegação e validar a questão. Se permanecer, deve retornar `notFound()` para ID inexistente.

---

### FUN-07 — Histórico de tentativas e de sessões podem divergir

**Severidade: baixa. Tipo: consistência de progresso.**

#### Evidências

- `recordAttempt` salva cada resposta imediatamente.
- `recordSession` só é chamado quando o usuário clica em “Finalizar sessão” (`PracticeRunner.tsx:175-188`).
- Se o usuário responde a última questão e sai antes de clicar “Finalizar”, a tentativa existe, mas a sessão não.
- `/historico` mostra apenas sessões (`SessionHistory.tsx:7-9`).

#### Impacto

Painel e trilha podem mostrar tentativas que não aparecem no histórico de sessões. Isso é coerente tecnicamente, mas pode confundir o usuário.

#### Recomendação

Explicar a diferença na UI ou registrar sessão de forma mais robusta, por exemplo automaticamente ao responder a última questão, com opção de “Refazer sessão” sem duplicar tentativas.

---

### FUN-08 — Estrutura de lições não é uniforme

**Severidade: baixa. Tipo: consistência de conteúdo.**

#### Evidências

- Todas as 434 lições têm front matter, skill, título e seção “Objetivo”.
- 420 lições contêm LaTeX.
- 8 lições de fundamentos usam estrutura diferente, com “Exemplos resolvidos”, “Exercícios” e “Autoexplicação”.
- As outras 426 usam “Teoria”, “Como estudar e resolver”, “Exemplo”, “Erros comuns”, “Conexões” e “Resumo”.

#### Impacto

Não é erro, mas cria experiência inconsistente entre lições e dificulta validação automática.

#### Recomendação

1. Definir em `docs/PEDAGOGY.md` um template mínimo obrigatório.
2. Adicionar validação no importador para seções obrigatórias.
3. Migrar as 8 lições ou declarar dois formatos válidos.

## 5. Cobertura de conteúdo medida

| Métrica | Valor |
|---|---:|
| Subjects de matemática | 34 |
| Skills | 434 |
| Arestas de pré-requisito declaradas | 400 |
| Lições | 434 |
| Lições sem front matter | 0 |
| Lições com skill inválida | 0 |
| Lições com H1 | 0 |
| Lições com LaTeX | 420 |
| Arquivos de questões | 1 |
| Questões | 28 |
| IDs de questões únicos | 28 |
| Skills de fundamentos | 16 |
| Skills de fundamentos com questões | 8 |
| Skills totais com questões | 8 de 434 |

## 6. Relação com outras auditorias

- `ARQ-03` trata a relação N:N entre questões e skills.
- `ARQ-05` e `PERF-01` tratam fan-out e consultas.
- `TST-03` trata ausência de testes de correção.
- `UX-` será tratado na auditoria de interface; aqui o foco é comportamento funcional.

## 7. Plano funcional recomendado

1. Cobrir praticabilidade: definir mínimo de questões por skill e bloquear/avisar onde não há prática.
2. Corrigir ordenação de temas na disciplina.
3. Tratar skill inexistente como 404.
4. Padronizar terminologia de salvar/encerrar sessão.
5. Centralizar regra de domínio e usar rótulos coerentes com dados.
6. Uniformizar template de lições e validar no importador.

## 8. Limitações

- Não houve execução manual do app nesta auditoria.
- Não houve verificação de conteúdo matemático questão por questão além da revisão estrutural e aritmética simples do arquivo de fundamentos.
- A cobertura de questões foi medida pela fonte Git, não pelo banco live.
- Nenhum arquivo foi alterado; apenas este relatório foi criado.

## 9. Conclusão

O núcleo do produto funciona e o conteúdo teórico é bem estruturado. A lacuna dominante é de praticabilidade: quase todo o currículo não tem questões. Antes de adicionar novas disciplinas ou temas, é importante definir o mínimo de cobertura de prática e garantir que a interface comunique com precisão o que está disponível.
