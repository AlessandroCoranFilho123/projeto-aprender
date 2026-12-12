# Auditoria 01 — Arquitetura

## 1. Identificação e resultado executivo

| Campo | Valor |
|---|---|
| Data | 11/12/2026 |
| Baseline | branch `master`, commit `49eec5a` |
| Técnica | Revisão estática de código, configuração, conteúdo estrutural, documentação e anexos |
| Escopo | Frontend Next.js, backend Spring Boot, PostgreSQL/Flyway, importador e contratos entre esses componentes |
| Resultado | **Arquitetura coerente para uma fatia vertical local, mas com riscos altos de integridade e de evolução** |
| Achados | 4 altos, 1 médio-alto, 4 médios e 4 divergências documentais/de diagrama |
| Execução dinâmica | Não realizada nesta auditoria; conclusões de desempenho são estáticas e serão verificadas separadamente |

A separação física entre frontend, backend, conteúdo e importador é clara e adequada ao monorepo. A distinção entre Git como fonte autoral, PostgreSQL como projeção consultável e `localStorage` como progresso local também é compreensível. Os principais problemas não exigem trocar a stack ou adotar microsserviços: exigem fechar os invariantes dos contratos existentes.

Os quatro riscos altos são:

1. a versão da questão vista pelo estudante não faz parte do contrato da tentativa;
2. o importador faz upserts, mas não reconcilia o banco com o snapshot do Git;
3. o modelo N:N entre questões e skills é persistido e documentado, porém ignorado pela API;
4. a inicialização pode terminar com a aplicação aberta e o conteúdo ausente ou desatualizado.

### Sumário priorizado

| ID | Severidade | Achado | Componentes |
|---|---|---|---|
| ARQ-01 | **Alta** | Versionamento de questões não atravessa importador, DTO, correção e histórico | Importador, API, frontend |
| ARQ-02 | **Alta** | Banco derivado não é reconciliado com a fonte Git | Importador, PostgreSQL |
| ARQ-03 | **Alta** | Relação N:N de questões e skills é ignorada nas consultas e tentativas | Domínio, repositórios, API |
| ARQ-04 | **Alta** | Inicialização/release não integra o importador de forma confiável | Compose, scripts, pipeline |
| ARQ-05 | **Média-alta** | Fan-out HTTP e N+1 em duas camadas | Frontend, services, repositories |
| ARQ-06 | **Média** | Cliente REST confunde falhas com conteúdo legitimamente vazio | Frontend, contrato de erros |
| ARQ-07 | **Média** | Contratos TypeScript e Java são duplicados e já divergem | API, DTOs |
| ARQ-08 | **Média** | Validação local ao pacote não garante invariantes do catálogo completo | Importador, currículo |
| ARQ-09 | **Média** | Cardinalidade de lições é contraditória e admite associação por posição | Schema, importador, API |

## 2. Fontes, cobertura e método

Foram usados como evidência:

- o checkout local, que prevalece em caso de divergência;
- `ingest.txt`, com 616 arquivos declarados, todos presentes no checkout;
- `mermaid.txt`, cujos 20 links para arquivos/diretórios foram validados localmente;
- `README.md`, `docs/ARCHITECTURE.md`, `docs/DATABASE.md`, `docs/ROADMAP.md`, ADRs e especificação inicial;
- código de produção, migrations, scripts e configuração dos quatro módulos.

O anexo de ingestão marca 28 entradas como binárias, incluindo 27 arquivos de conteúdo. Essas entradas não foram tratadas como conteúdo vazio ou inválido: o arquivo local correspondente é a fonte de análise. O anexo também não contém `frontend/package-lock.json` nem `frontend/src/app/icon.svg`, reforçando a necessidade do checkout para as auditorias posteriores.

Inventário aproximado do baseline:

| Área | Inventário |
|---|---:|
| Arquivos versionados no repositório | 621 |
| Conteúdo | 34 `skills.yml`, 434 lições e 1 arquivo de questões |
| Backend | 35 classes Java de produção |
| Importador | 6 classes Java de produção |
| Frontend | 28 arquivos TypeScript/TSX em `src` |
| ADRs | 11 |

A revisão seguiu os fluxos de ponta a ponta, em vez de avaliar cada camada isoladamente:

1. `content/ → validação → JDBC → PostgreSQL`;
2. `PostgreSQL → repository → service → controller → DTO`;
3. `Server/Client Components → api.ts → API`;
4. `GET da questão → POST da tentativa → correção → progresso local`.

## 3. Arquitetura efetivamente implementada

```mermaid
flowchart LR
  author[Autor em content/] --> importer[ContentImporter<br/>processo Java/JDBC]
  importer --> validator[Validação por pacote]
  validator --> importer
  importer --> db[(PostgreSQL<br/>projeção do conteúdo)]
  flyway[Flyway] --> db

  browser[Browser] --> next[Next.js<br/>Server + Client Components]
  next -->|REST no servidor ou navegador| api[Spring Boot REST]
  api --> services[Services]
  services --> repositories[Spring Data JPA]
  repositories --> db
  api -->|correção sem persistir tentativa| next
  next --> storage[(localStorage<br/>tentativas e sessões)]
```

### Responsabilidades reais

- **Git/`content/`**: fonte autoral versionada.
- **Importador**: executável independente, com `main` próprio, que lê YAML/Markdown e grava diretamente via JDBC (`tools/content-importer/src/main/java/com/aprender/contentimporter/ContentImporter.java:32-35,58-66`).
- **Backend**: executa Flyway, valida o modelo JPA, lê conteúdo e corrige tentativas em memória. Não importa o currículo nem persiste progresso.
- **Frontend**: usa Server Components em lição e questões (`force-dynamic`) e Client Components para interação; o servidor Next pode usar `INTERNAL_API_URL` (`frontend/src/services/api.ts:4-9`).
- **`localStorage`**: mantém até 1.000 tentativas e 50 sessões no navegador (`frontend/src/lib/progress.ts:20-23,74-97`).

Essa arquitetura é mais simples que uma solução distribuída por microsserviços e deve ser preservada. O trabalho recomendado é de **consolidação de invariantes e contratos**, não de reescrita.

## 4. Pontos fortes

1. **Fronteiras físicas claras.** Frontend, backend, conteúdo e importador estão separados no monorepo; o importador não depende das entidades JPA do backend.
2. **Schema controlado.** Flyway é responsável pelo DDL e Hibernate usa `validate`, evitando alteração implícita do schema (`backend/src/main/resources/application.properties:4-12`).
3. **Camadas majoritariamente compreensíveis.** Skills, lições e questões seguem controller/service/repository; services usam transações de leitura.
4. **Menos vazamento de persistência para a web.** `spring.jpa.open-in-view=false` reduz lazy loading acidental durante serialização (`application.properties:12`).
5. **Gabarito separado do DTO de leitura.** `QuestionDTO` não contém resposta/explicação e `QuestionOptionDTO` omite `isCorrect` e `commonError` (`QuestionDTO.java:13-16`; `QuestionOptionDTO.java:5-9`).
6. **Identidades determinísticas.** UUIDs derivados de códigos estáveis favorecem reimportação sem trocar identificadores (`ContentImporter.java:478-480`).
7. **Transação de publicação.** O importador desativa autocommit e confirma ao final do percurso, evitando publicação parcial no caminho de exceção (`ContentImporter.java:58-69`).
8. **Progresso local compatível com a decisão sem login.** O backend permanece sem estado de estudante; o histórico não é enviado ao servidor.
9. **Cliente HTTP centralizado.** As chamadas REST estão concentradas em `frontend/src/services/api.ts`, em vez de URLs espalhadas pelos componentes.
10. **Agregações parciais já existem.** Contagens totais e por dificuldade de questões por skill são feitas em lote (`QuestionRepository.java:19-27`), oferecendo um padrão a reutilizar.

## 5. Achados detalhados

### ARQ-01 — Versionamento de questões não é implementado de ponta a ponta

**Severidade: alta. Tipo: defeito estrutural confirmado.**

#### Evidências

- O importador grava sempre `version_number = 1` e sobrescreve enunciado, gabarito e explicação dessa versão (`ContentImporter.java:417-429`).
- `QuestionDTO` não expõe `questionVersionId` nem `versionNumber` (`backend/src/main/java/com/aprender/backend/dto/QuestionDTO.java:8-13`).
- `QuestionAttemptRequest` contém apenas `answer` (`QuestionAttemptRequest.java:3-14`).
- A correção busca novamente a versão atual, não a versão exibida no GET (`QuestionService.java:91-95`).
- A tentativa local guarda `questionId`, mas não a versão (`frontend/src/lib/progress.ts:1-7`).
- A regra documentada afirma que editar enunciado/gabarito cria uma nova versão (`docs/DATABASE.md:104-106`).
- Existe índice não único em `(question_id, is_current)`, enquanto o repository pressupõe resultado único (`V1__initial_schema.sql:83-88`; `QuestionVersionRepository.java:8-10`).

#### Impacto

Uma importação entre o GET e o POST pode fazer o estudante responder ao enunciado antigo e ser corrigido pelo gabarito novo. O histórico não permite saber qual versão sustentou o resultado. Se houver mais de uma versão corrente por falha operacional, a consulta que pressupõe unicidade pode falhar.

#### Recomendação

1. Retornar a identidade da versão no DTO da questão.
2. Exigir essa identidade na tentativa e corrigir exatamente a versão recebida.
3. Criar nova versão quando houver mudança semântica no YAML; não atualizar o conteúdo histórico da versão 1.
4. Registrar a versão na tentativa local e versionar o formato do `localStorage` com migração compatível.
5. Criar índice único parcial em `question_id WHERE is_current`.
6. Criar versão, alternativas e troca de `is_current` na mesma transação.

#### Critério de aceite

Um teste deve obter a versão N, importar uma versão N+1 com outro gabarito e comprovar que a tentativa da versão N continua sendo corrigida pela versão N, enquanto novas listagens recebem N+1.

---

### ARQ-02 — O banco derivado não é reconciliado com a fonte Git

**Severidade: alta. Tipo: defeito estrutural confirmado.**

#### Evidências

- Pré-requisitos removidos do YAML permanecem: há somente `INSERT ... DO NOTHING` (`ContentImporter.java:281-293`).
- O mesmo ocorre com `question_skill` (`ContentImporter.java:401-415`).
- Alternativas ausentes no YAML não são excluídas depois do loop de upsert (`ContentImporter.java:439-473`).
- O update de `question` não atualiza `skill_id`, mesmo se a skill primária mudar (`ContentImporter.java:384-399`).
- A execução percorre somente os pacotes atualmente encontrados; não há reconciliação de subjects, skills ou questões removidos (`ContentImporter.java:43-66,138-152`).

#### Impacto

O PostgreSQL deixa de ser uma projeção reproduzível do Git. Conteúdo excluído pode continuar público, arestas antigas alteram o roadmap, vínculos obsoletos permanecem e alternativas removidas continuam sendo retornadas. Upsert idempotente não equivale a sincronização de snapshot.

#### Recomendação

Implementar publicação de snapshot completo:

1. ler e validar todo o catálogo antes de escrever;
2. carregar staging ou calcular diff por identidades estáveis;
3. aplicar inserts, updates e deletes na ordem das FKs;
4. publicar em uma transação;
5. definir política explícita para conteúdo referenciado por histórico futuro;
6. testar reimportação sem mudanças e sequências de remoção de vínculo, alternativa, questão, skill e subject.

#### Critério de aceite

Após `importar → alterar/remover qualquer elemento na fonte → reimportar`, uma comparação do catálogo publicado com o snapshot esperado não deve apresentar registros órfãos lógicos nem relações obsoletas.

---

### ARQ-03 — O modelo N:N de questões e skills é ignorado pela API

**Severidade: alta. Tipo: contrato de domínio inconsistente.**

#### Evidências

- O DER documenta `question_skill` como N:N e afirma que uma questão pode avaliar múltiplas habilidades (`docs/DATABASE.md:19-20,82-85,107`).
- O importador usa a primeira skill como primária e grava todas em `question_skill` (`ContentImporter.java:379-415`).
- Listagem, filtro e contagens consultam apenas `Question.skillId`, sem join com `QuestionSkill` (`QuestionRepository.java:12-27`).
- A tentativa aceita somente a skill primária (`QuestionService.java:83-89`).

#### Impacto

Quando houver múltiplas skills, a questão não aparecerá nas secundárias, as contagens estarão incompletas e uma tentativa pela rota de uma skill secundária retornará 404. O defeito é estrutural mesmo que o conteúdo atual não explore todas as combinações.

#### Recomendação

Escolher uma semântica única:

- **N:N real:** consultar, contar e validar tentativas por `question_skill`; eliminar ambiguidade sobre a FK primária;
- **uma skill por questão:** remover `question_skill` e enforçar essa cardinalidade na validação e no schema;
- **primária + avaliadas:** explicitar os dois conceitos no modelo, na API e nos critérios de domínio, sem depender da posição zero da lista YAML.

#### Critério de aceite

Uma questão associada a duas skills deve produzir resultados consistentes em listagem, filtro, contagem por dificuldade, tentativa e progresso nas duas skills, conforme a regra escolhida e documentada.

---

### ARQ-04 — Inicialização e release não integram o importador de forma confiável

**Severidade: alta. Tipo: falha de composição operacional.**

#### Evidências

- O importador é um processo separado (`ContentImporter.java:32-35`).
- O Compose contém PostgreSQL, backend e frontend, mas nenhum job/serviço de importação (`docker-compose.yml:1-67`).
- O script Windows inicia backend e frontend antes da importação (`start-dev.bat:36-43`).
- Se a importação falhar, o script informa que a aplicação abrirá mesmo assim (`start-dev.bat:62-75`).
- Em timeout de portas, também se segue para abrir o navegador (`start-dev.bat:52-57,72-75`).
- Não há workflows em `.github/`; o guia confirma que CI ainda não está configurado (`docs/CONTRIBUTING.md:43-49`).

#### Impacto

`docker compose up` em um volume novo cria schema, mas não o popula. Uma falha de validação pode resultar em aplicação aparentemente inicializada, porém vazia ou desatualizada. Não há unidade de release que relacione migrations, conteúdo e disponibilidade.

#### Recomendação

- Definir um release job único, executado após Flyway e antes de marcar o release como pronto.
- Oferecer serviço one-shot ou perfil explícito do importador no Compose.
- Usar readiness real, não somente portas TCP abertas.
- Falhar de forma visível e com código de saída não zero quando validação/sincronização falhar.
- Não executar importação automática concorrente em todas as réplicas do backend.

#### Critério de aceite

Um ambiente novo deve ficar utilizável por um único fluxo documentado; uma falha de importação deve impedir o estado “pronto” e produzir diagnóstico acionável.

---

### ARQ-05 — Fan-out HTTP e N+1 em duas camadas

**Severidade: média-alta. Tipo: risco estático de desempenho e acoplamento a formas de tela.**

#### Evidências

- `loadSubjectOverviews()` realiza uma chamada de subjects e uma por subject (`frontend/src/lib/content.ts:44-61`).
- `findSkillContext()` percorre subjects sequencialmente até encontrar a skill (`content.ts:64-76`).
- Lição e prática fazem essa descoberta além do recurso principal (`frontend/src/app/skills/[skillId]/lesson/page.tsx:12-18`; `frontend/src/app/skills/[skillId]/questions/page.tsx:11-16`).
- Todas as chamadas usam `cache: 'no-store'` (`frontend/src/services/api.ts:11-19`).
- Para cada skill, o backend consulta pré-requisitos e faz `findById` para cada um (`SkillService.java:77-85`).
- Para cada questão, consulta versão atual e alternativas separadamente (`QuestionService.java:55-79`).
- O launcher baixa todas as questões da skill e só depois embaralha e corta a amostra (`PracticeLauncher.tsx:125-153`).

#### Impacto estimado estaticamente

- Visão geral com `S` subjects: `S + 1` chamadas HTTP.
- Roadmap não vazio com `K` skills e `P` pré-requisitos retornados: aproximadamente `3 + K + P` consultas SQL no service.
- Listagem de `N` questões: aproximadamente `1 + 2N` consultas SQL.

Essas fórmulas decorrem do código, não de profiling. O efeito aumenta latência, pressão no pool JDBC e transferência de dados. Cache não corrige a forma das consultas.

#### Recomendação

1. Criar operações orientadas aos casos de uso: roadmap agregado e contexto direto por `skillId`.
2. Resolver pré-requisitos, versões e alternativas em consultas bulk/projeções.
3. Aplicar dificuldade, amostragem e limite no backend ao iniciar uma sessão.
4. Medir SQL e latência antes/depois; só então avaliar cache e paginação.

---

### ARQ-06 — Falhas de API são convertidas em estados legítimos de conteúdo vazio

**Severidade: média. Tipo: contrato de erro quebrado.**

#### Evidências

- `listSubjects`, `listSkills` e `listQuestions` capturam qualquer erro e retornam `[]` (`frontend/src/services/api.ts:79-94,110-123`).
- `getLesson` transforma qualquer falha em uma lição sintética (`api.ts:96-107`).
- O runner interpreta lista vazia como ausência de conteúdo importado (`PracticeRunner.tsx:59-66`).
- O `try/catch` do launcher não recebe erros de rede/HTTP já engolidos pelo cliente (`PracticeLauncher.tsx:125-169`).

#### Impacto

Indisponibilidade, erro 500, JSON inválido e recurso legitimamente vazio tornam-se indistinguíveis. A interface pode recomendar importação quando o correto seria tratar indisponibilidade; diagnóstico e observabilidade também pioram.

#### Recomendação

Propagar erros de transporte e 5xx; reservar vazio para resposta 200 vazia; tratar 404 apenas onde semanticamente adequado. Um erro tipado ou exceções específicas são suficientes, sem criar uma camada complexa de state management.

---

### ARQ-07 — Contratos TypeScript e Java são duplicados e já divergem

**Severidade: média. Tipo: ausência de fonte de verdade do contrato.**

#### Evidências

- `Skill` TypeScript declara `difficulty` obrigatório (`frontend/src/services/api.ts:35-45`), campo ausente em `SkillDTO` (`backend/src/main/java/com/aprender/backend/dto/SkillDTO.java:7-16`).
- `AttemptResponse.correctAnswer` é `string` não nula no TypeScript (`api.ts:73-77`), mas o backend pode produzir `null` em correções inválidas/incompletas (`QuestionService.java:98-119`).
- `SubjectDTO` está dentro do controller, que acessa repository diretamente, enquanto os demais recursos seguem services/DTOs separados (`SubjectController.java:3-28`).

#### Impacto

O `typecheck` valida uma forma que não necessariamente corresponde ao JSON em runtime. Mudanças futuras podem compilar nos dois projetos e ainda quebrar o consumidor.

#### Recomendação

Publicar OpenAPI e gerar tipos TypeScript, ou adicionar testes de contrato compartilhados. Tipar `type` e `difficulty` como uniões/enums fechados, explicitar nullability real e uniformizar `Subject` sem tornar a arquitetura mais pesada.

---

### ARQ-08 — A validação por pacote não garante invariantes do catálogo completo

**Severidade: média. Tipo: garantia arquitetural ausente; duplicidade atual não foi presumida.**

#### Evidências

- O conjunto de IDs de skills é recriado por pacote (`Validator.java:10-45`).
- Questões são validadas contra as skills do subject atual (`ContentImporter.java:82-97,138-150`).
- Não há registro global de IDs de questões durante a execução.
- O UUID persistido deriva apenas do ID textual da questão (`ContentImporter.java:379-382`).
- Pré-requisitos externos ao pacote são rejeitados (`Validator.java:31-38`).

#### Impacto

IDs de questões duplicados entre arquivos podem convergir para a mesma chave e sobrescrever conteúdo sem erro de validação. Além disso, o DAG implementado é local ao subject; se o roadmap pretendido for global, pré-requisitos entre temas não são representáveis.

#### Recomendação

Adicionar validação global antes da transação, com catálogo de subjects, skills, lições e questões. Registrar em ADR se o grafo é local ou global e testar duplicidades e referências cruzadas.

---

### ARQ-09 — A cardinalidade de lições é contraditória

**Severidade: média. Tipo: modelo e algoritmo divergentes.**

#### Evidências

- O DER e o schema permitem várias lições por skill (`V1__initial_schema.sql:33-40`; `docs/DATABASE.md:15,46-52`).
- O importador usa sempre `lesson::<skillId>` e exclui outras lições da skill (`ContentImporter.java:349-375`).
- O service busca uma lista, mas devolve somente o primeiro item (`LessonService.java:24-36`).
- Front matter com skill desconhecida pode cair em associação por posição (`ContentImporter.java:331-344`).

#### Impacto

Duas lições para a mesma skill podem se sobrescrever. Um identificador incorreto no front matter pode associar teoria à skill errada silenciosamente. A documentação promete uma capacidade que importador e API não sustentam.

#### Recomendação

- Se for **uma lição por skill**: adicionar `UNIQUE(skill_id)`, validar duplicidade na fonte e falhar para front matter inválido.
- Se forem **várias**: usar IDs próprios estáveis, expor listagem/rotas e não excluir as demais no upsert.
- Remover o fallback posicional para uma associação declarada, porém inválida.

## 6. Divergências de documentação e diagrama

Essas divergências têm severidade baixa isoladamente, mas aumentam o risco de manutenção porque descrevem fluxos inexistentes.

| Fonte | Implementação | Ação |
|---|---|---|
| `docs/ARCHITECTURE.md:31-35` atribui ao backend escrita de conteúdo e importação do repositório | O importador separado grava via JDBC; REST lê conteúdo e corrige sem persistir tentativa | Representar `content/ → importer → DB → backend` |
| `docs/adr/0005-frontend-nextjs-cliente.md:7-20` define Next apenas como cliente e sem SSR | Lição e questões são Server Components assíncronos e dinâmicos; `api.ts` usa URL interna no servidor | Atualizar o ADR para arquitetura híbrida ou reverter conscientemente |
| `docs/DATABASE.md:96-103` descreve árvore `subject → topic → module → subtopic` | O importador cria somente `subject` com `parent_id = null` (`ContentImporter.java:74-76,99-102`); disciplinas são agrupadas por string no frontend | Simplificar o DER para a v1 ou implementar a hierarquia |
| `mermaid.txt:57` rotula repositories como “persists domain entities” | Os services examinados leem conteúdo; a escrita de conteúdo pertence ao importador | Trocar para “lê conteúdo via JPA” e mostrar progresso no browser |

A arquitetura híbrida do Next não é considerada um problema por si só. O problema é a ausência de uma decisão atualizada, pois ela altera deploy, cache, rede, tratamento de erro e fronteiras Server/Client.

## 7. Arquitetura-alvo recomendada

Manter o monorepo e os mesmos quatro componentes, com os seguintes invariantes explícitos:

1. **Conteúdo:** uma execução valida o catálogo inteiro e publica um snapshot reconciliado.
2. **Versões:** toda apresentação e tentativa carrega a identidade da versão da questão.
3. **Domínio:** cardinalidades de `question_skill` e `lesson` são únicas em schema, importador, API e documentação.
4. **Contratos:** OpenAPI ou testes de contrato ligam DTOs Java e tipos TypeScript.
5. **Consultas:** endpoints agregados atendem roadmap e sessão sem loops de consultas por item.
6. **Erros:** vazio, não encontrado, entrada inválida e indisponibilidade têm semânticas distintas.
7. **Release:** migrations e importação são etapas obrigatórias e observáveis antes de readiness.
8. **Frontend:** uma ADR nova registra o modelo híbrido Server/Client e suas regras de cache/rede.

Não se recomenda, neste momento, extrair microsserviços, adicionar fila, introduzir um segundo banco ou criar uma camada genérica de abstração sobre repositories. Essas medidas aumentariam complexidade sem corrigir os defeitos encontrados.

## 8. Plano de tratamento

| Ordem | Ações | Justificativa |
|---:|---|---|
| 1 | ARQ-01 e ARQ-03 | Preservam correção, histórico e semântica do domínio |
| 2 | ARQ-02 e ARQ-08 | Tornam a fonte Git reproduzível e evitam propagação de conteúdo inválido |
| 3 | ARQ-04 | Garante que o conteúdo corrigido seja efetivamente publicado |
| 4 | ARQ-05 | Reduz fan-out e prepara crescimento do catálogo |
| 5 | ARQ-06 e ARQ-07 | Estabilizam contratos e diagnóstico |
| 6 | ARQ-09 e divergências documentais | Fecha cardinalidades e alinha decisões |

## 9. Limitações e verificação

- Esta foi uma auditoria **estática**; nenhum teste, build, benchmark ou chamada HTTP foi executado nesta etapa.
- As fórmulas de consultas são derivadas dos loops e repositories, não de logs SQL ou medição de latência.
- Não se afirma que IDs de questões estejam atualmente duplicados nem que toda questão atual tenha múltiplas skills; os achados ARQ-03 e ARQ-08 identificam ausência de garantia no mecanismo.
- Não foram alterados código, conteúdo, schema ou configuração; apenas este relatório foi criado.
- Riscos específicos de segurança, banco, desempenho, testes, dependências e operação serão aprofundados nas auditorias próprias, sem duplicar aqui suas checklists.

## 10. Conclusão

A base arquitetural é enxuta e apropriada ao projeto. O problema dominante é a **divergência entre o modelo pretendido e o fluxo implementado**, sobretudo em versionamento, cardinalidades, sincronização e publicação. Corrigir esses pontos preserva a simplicidade atual e estabelece uma base confiável para as demais melhorias. A recomendação é não expandir o currículo ou abrir operação pública antes de resolver ARQ-01 a ARQ-04 e formalizar os contratos correspondentes.
