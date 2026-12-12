# Auditoria 03 — Segurança

## 1. Identificação e resultado executivo

| Campo | Valor |
|---|---|
| Data | 11/12/2026 |
| Baseline | branch `master`, commit `49eec5a` |
| Técnica | Revisão estática de superfície de API, configuração, containers, renderização, dados locais, segredos e histórico |
| Verificações executadas | `npm --prefix frontend audit` e varreduras manuais `git grep`/`git log -S` |
| Resultado | **Boa postura local e nenhuma vulnerabilidade explorável identificada na superfície atual; há lacunas importantes antes de exposição pública** |
| Achados | 1 alto condicional, 3 médios e 3 baixos |
| Premissa do projeto | Sem login na v1 por ADR-0003; recomendações não propõem adicionar autenticação sem nova discussão |

A ausência de login reduz muito o modelo de ameaças: não há sessão, senha, dado pessoal no servidor nem mutação persistente de usuário. Os dados locais guardados no navegador contêm apenas IDs de conteúdo e resultado da tentativa. As principais medidas de contenção já existem: CORS restrito, portas em loopback, containers não-root, Actuator mínimo e mensagens de erro sem stack trace.

O risco central é operacional: **a API é pública por decisão, mas não tem rate limiting nem controles de abuso**. Isso não é uma invasão de dados hoje, porém pode drenar recursos do plano gratuito e interromper o serviço. A segunda lacuna é de postura defensiva: faltam CSP/HSTS no frontend, varredura de dependências do backend, scanning dedicado de segredos e observabilidade de segurança.

### Sumário priorizado

| ID | Severidade | Achado |
|---|---|---|
| SEC-01 | **Alta condicional** | API sem rate limiting/controle de abuso; alto se exposta publicamente |
| SEC-02 | **Média** | Sem CSP e HSTS no frontend para a implantação planejada |
| SEC-03 | **Média** | Sem scanning dedicado de segredos nem varredura de dependências do backend |
| SEC-04 | **Média** | Sem logs/métricas orientadas a segurança e limites de uso |
| SEC-05 | **Baixa** | YAML do conteúdo é lido com loader padrão, sem schema/Opções seguras explícitas |
| SEC-06 | **Baixa** | SQL de criação de banco no perfil local concatena nome de banco, embora seja constante |
| SEC-07 | **Baixa** | Frontend expõe mensagem de erro técnica da API diretamente ao usuário |

## 2. Escopo, método e fontes

Foram revisados:

- todos os controllers e DTOs do backend;
- configuração principal, perfil local e perfil de teste;
- `WebConfig`, CORS, Actuator e configuração de erros;
- Dockerfiles, `docker-compose.yml`, `.dockerignore`, `.gitignore` e `.env.example`;
- importador, parsing YAML, SQL e credenciais via propriedades;
- frontend: cliente HTTP, Markdown/KaTeX, progresso local e headers do Next;
- scripts locais, hook de pré-commit e documentação de segurança.

Comandos e buscas executadas:

| Verificação | Resultado |
|---|---|
| `npm --prefix frontend audit` | **0 vulnerabilidades** |
| `git grep` por chaves, tokens, senhas e padrões de URI com credencial | Nenhum segredo real |
| `git grep` por `<script`, `javascript:`, `onerror=`, `onload=`, `<iframe`, `data:text/html` em `content/` | Nenhum resultado |
| `git grep` por tags YAML globais (`!!python`) em `content/` | Nenhum resultado |
| `git log --all -S` para variáveis sensíveis | Apenas introdução de placeholders/configuração, não valores reais |
| `grep` por `dangerouslySetInnerHTML` | 3 ocorrências, todas na saída de KaTeX |
| `grep` por `@Valid`, `@ControllerAdvice`, `RateLimi` | Nenhuma ocorrência no backend |

## 3. Modelo de ameaças da v1

### 3.1 Superfície de API

| Endpoint | Entrada | Estado atual | Risco principal |
|---|---|---|---|
| `GET /api/subjects` | nenhuma | leitura pública | abuso de requisições |
| `GET /api/subjects/{subjectId}/skills` | UUID | leitura pública | abuso de requisições |
| `GET /api/subjects/{subjectId}/skills/{skillId}` | UUIDs | leitura pública | abuso de requisições |
| `GET /api/skills/{skillId}/lesson` | UUID | leitura pública | abuso de requisições |
| `GET /api/skills/{skillId}/questions[?difficulty=]` | UUID + enum validado | leitura pública | listagem completa e abuso |
| `POST /api/skills/{skillId}/questions/{questionId}/attempt` | UUIDs + string ≤ 200 | correção no servidor | chamadas repetidas/força-bruta |
| `GET /api/hello` e `/api/health` | nenhuma | simples | baixo |
| `GET /actuator/health` | nenhuma | exposto apenas `health`, sem detalhes | baixo |

Não há endpoints de escrita persistente, upload, conta, sessão ou token. Isso é um fator positivo importante.

### 3.2 Ativos e controles

| Ativo | Local | Sensibilidade | Controles encontrados |
|---|---|---|---|
| Conteúdo | Git e PostgreSQL | público | validação de importação; API não expõe gabarito antes da tentativa |
| Gabarito/explicação | PostgreSQL | público por natureza, mas restrito durante sessão | não está em `QuestionDTO`/`QuestionOptionDTO`; explicação só após tentativa |
| Progresso do estudante | `localStorage` | não sensível | apenas IDs, acerto e data; nunca enviado ao servidor |
| Credenciais de banco | ambiente | sensível | `.env` ignorado; Compose exige `POSTGRES_PASSWORD` |
| Código/containers | repositório/imagens | integridade | containers não-root, `no-new-privileges`, portas em loopback |

### 3.3 Ameaças relevantes

1. **Abuso de recursos:** chamadas automatizadas a leitura e correção sem limite.
2. **XSS via conteúdo:** injeção por Markdown/LaTeX.
3. **Exposição de segredo:** valor real em `.env`, código, log ou imagem.
4. **Dado corrompido:** conteúdo YAML inválido ou gabarito malformado.
5. **Exposição indevida do banco:** porta do PostgreSQL acessível fora do host.
6. **Diagnóstico público:** stack trace, detalhes do Actuator ou mensagens internas.

## 4. Pontos fortes confirmados

1. **Segredos versionados apenas como placeholders.** `.env.example:5,11` contém valores vazios, não credenciais.
2. **Bloqueio de `.env`.** `.gitignore:2-4` ignora `.env`/`.env.*` e mantém `!.env.example`.
3. **Hook local de proteção.** `.githooks/pre-commit:5-18` impede commit de `.env` staged e de padrões comuns de chave privada/AWS/OpenAI.
4. **Sem segredo no bundle do frontend.** Apenas `NEXT_PUBLIC_API_URL` é público por natureza; a URL interna no servidor usa `INTERNAL_API_URL` (`frontend/src/services/api.ts:1-9`).
5. **CORS restrito por origem configurável.** `WebConfig.java:17-29` permite somente origens configuradas e apenas `GET`, `POST` e `OPTIONS`; não habilita credenciais.
6. **Gabarito retido até a tentativa.** `QuestionDTO.java:13-16` omite resposta/explicação; `QuestionOptionDTO.java:5-9` omite `isCorrect` e `commonError`.
7. **Correção no servidor.** A explicação e resposta correta só fazem parte de `QuestionAttemptResponse`, depois do envio da tentativa.
8. **Resposta de entrada limitada.** O controller rejeita `answer` nulo, vazio ou maior que 200 (`QuestionController.java:35-38`).
9. **Dificuldade com whitelist.** `QuestionService.java:28-29,43-54` aceita apenas `easy`, `medium` e `hard`.
10. **Consultas parametrizadas.** Repositórios usam Spring Data/JPA e o importador usa `PreparedStatement` para dados.
11. **Erros sem vazamento.** `application.properties:25-33` expõe apenas `/actuator/health`, desativa detalhes e omite stack trace, mensagem e binding errors.
12. **KaTeX com `trust: false`.** `MarkdownRenderer.tsx:247-258` desabilita confiança em extensões perigosas e faz fallback para texto escapado.
13. **Não uso de HTML bruto no conteúdo.** O parser renderiza Markdown como texto/elementos React; `dangerouslySetInnerHTML` ocorre apenas em `MarkdownRenderer.tsx:199,221,230`, com saída de KaTeX.
14. **Dados locais mínimos.** `progress.ts:1-7` guarda somente IDs, acerto e data; não há token, nome, e-mail ou resposta textual pessoal.
15. **Containers endurecidos.** Ambos Dockerfiles usam usuário não-root; Compose aplica `no-new-privileges` e publica apenas em `127.0.0.1` (`docker-compose.yml:10-16,36-44,61-64`).
16. **Banco exige senha no Compose.** `docker-compose.yml:9,34` usa `${POSTGRES_PASSWORD:?...}`, recusando inicialização sem valor.

## 5. Achados detalhados

### SEC-01 — API sem rate limiting ou controle de abuso

**Severidade: alta condicional. Tipo: abuso/DoS e custo operacional.**

#### Evidências

- Não há filtro, bucket, middleware nem proxy documentado de limitação de taxa.
- `QuestionController.java:30-40` aceita tentativas públicas sem limite por IP/usuário.
- `GET /api/skills/{skillId}/questions` materializa todas as questões de uma habilidade (`QuestionRepository.java:13-15`), combinando-se com o N+1 de versões/opções identificado na auditoria de arquitetura.
- O README alerta que não se deve expor backend/banco “sem antes adicionar autenticação, rate limiting e HTTPS” (`README.md:113-118`), mas a API já é pública por decisão (ADR-0003) e o controle de abuso não existe.

#### Impacto

Um atacante pode consumir CPU, conexões JDBC e tráfego de rede com chamadas simples, especialmente ao listar questões e corrigir tentativas. Em plano gratuito, isso pode esgotar quota, gerar custo ou indisponibilidade. Como não há sessão, não há roubo de conta, mas há risco de abuso de serviço.

#### Recomendação

1. Adicionar rate limiting no backend para `/api/**`, com limite mais estrito para POST de tentativa.
2. Se houver proxy/CDN na frente, configurar limite lá também e evitar confiar em `X-Forwarded-For` sem registro do proxy confiável.
3. Definir timeouts de conexão, leitura e pool JDBC.
4. Adicionar cache apenas para conteúdo imutável após corrigir a forma das consultas.
5. Instrumentar métricas por endpoint e alerta para uso anômalo.
6. Não usar autenticação como substituto de rate limiting; mesmo sem login, o limite é necessário.

#### Critério de aceite

Um teste automatizado ou verificação de configuração prova que requisições repetidas recebem 429 após limite definido, e o endpoint de tentativa tem limite mais restrito que leitura.

---

### SEC-02 — Sem CSP e HSTS para a implantação planejada

**Severidade: média condicional. Tipo: postura defensiva web.**

#### Evidências

- `frontend/next.config.js:16-33` define `X-Content-Type-Options`, `X-Frame-Options`, `Referrer-Policy` e `Permissions-Policy`, mas não define `Content-Security-Policy` nem `Strict-Transport-Security`.
- O comentário reconhece que CSP ficou fora enquanto Next injeta scripts inline no HTML inicial.
- A documentação de deploy planeja Vercel/Render, mas não registra headers no proxy nem exigência explícita de HTTPS/HSTS.

#### Impacto

Se o frontend for exposto publicamente, CSP reduz o impacto de um possível XSS e HSTS evita downgrade para HTTP. A ausência não é exploração imediata, mas remove uma camada importante de defesa em profundidade.

#### Recomendação

1. Definir política de CSP por ambiente: no mínimo `default-src 'self'`, `object-src 'none'`, `base-uri 'self'`, `frame-ancestors 'none'` e `connect-src` restrito à API.
2. Adotar nonce/hash para scripts do Next quando viável e evitar `unsafe-inline`/`unsafe-eval` permanentes.
3. Adicionar `Strict-Transport-Security` com `max-age` conservador após confirmar HTTPS.
4. Documentar a responsabilidade de headers entre Vercel/Render e o próprio Next.
5. Automatizar verificação de headers em CI ou teste de integração.

#### Critério de aceite

Um ambiente de produção-like retorna CSP, HSTS e headers básicos verificáveis; nenhum script precisa de `unsafe-eval`.

---

### SEC-03 — Sem scanning dedicado de segredos nem varredura de dependências do backend

**Severidade: média. Tipo: processo de segurança.**

#### Evidências

- `npm audit` do frontend retorna 0 vulnerabilidades.
- Não há plugin OWASP dependency-check, Trivy ou equivalente no backend/importador.
- Não há `.github/workflows`; `docs/CONTRIBUTING.md:43-49` confirma ausência de CI.
- O hook de pré-commit é opcional e explícito ao dizer que não substitui `gitleaks` (`githooks/pre-commit:4` e `.opencode/README.md:21`).
- Dependabot não está configurado.

#### Impacto

Uma chave acidentalmente commitada ou CVE em dependência pode permanecer sem detecção. O histórico atual não revela segredo real, mas o processo não garante proteção contínua.

#### Recomendação

1. Ativar Dependabot para `npm` e Maven.
2. Adicionar scanning de segredos em CI, com verificação do histórico em primeiro run.
3. Adicionar varredura de vulnerabilidades para backend/importador, iniciando por OWASP dependency-check ou alternativa equivalente.
4. Rodar `npm audit` no CI e falhar em vulnerabilidades não aceitas explicitamente.
5. Definir política de triagem: severidade, prazo e exceção documentada.

#### Critério de aceite

CI executa secret scanning, `npm audit` e varredura Maven; falso positivo tem exceção registrada com data e revisão.

---

### SEC-04 — Sem logs/métricas orientadas a segurança e limites de uso

**Severidade: média. Tipo: detecção e resposta.**

#### Evidências

- O backend não tem logging explícito de requisições, resultados 429, erros repetidos ou taxa por endpoint.
- O importador usa `System.out`/`System.err`, sem logging estruturado.
- Não há métricas expostas além de `health`, por decisão atual.
- Não há correlação de requisição nem campo de evento de segurança.

#### Impacto

Sem dados, é difícil distinguir tráfego legítimo de abuso, diagnosticar indispnibilidade e responder a incidentes. Rate limiting sem observabilidade também pode bloquear usuários reais sem evidência para ajuste.

#### Recomendação

1. Registrar eventos mínimos: método, rota, status, duração, classe de erro e contagem de rate limit, sem PII.
2. Usar IDs de correlação gerados no backend ou recebidos do proxy confiável.
3. Expor métricas via Micrometer em ambiente controlado, não detalhes internos publicamente.
4. Definir log de segurança separado para eventos como 400/404/429/500 anômalos.
5. Documentar retenção e proibição de segredos/PII em logs.

#### Critério de aceite

Um teste ou simulação mostra eventos suficientes para identificar limite atingido e endpoint afetado, sem expor segredos.

---

### SEC-05 — YAML do conteúdo usa loader padrão sem schema explícito

**Severidade: baixa. Tipo: hardening do pipeline de conteúdo.**

#### Evidências

- `ContentImporter.java:158` e `193` instanciam `new Yaml()` sem `LoaderOptions`/construtor seguro.
- O conteúdo é entrada versionada e hoje confiável, mas pode se tornar contribuição de terceiros no roadmap.
- Não há schema formal ou limite explícito de tamanho/aninhamento no código.

#### Impacto

YAML bem formado, mas malicioso ou excessivamente complexo, pode causar comportamento inesperado no importador. Com SnakeYAML 2.x, o risco de desserialização arbitrária é reduzido em relação a versões antigas, mas o padrão seguro explícito é preferível para entrada futura não confiável.

#### Recomendação

1. Usar `LoaderOptions` com limites explícitos.
2. Usar parser/schema restrito e modelos validados por tipo, alinhado ao achado CQ-02.
3. Falhar em tags globais/locais não esperadas.
4. Definir tamanho máximo de arquivo e profundidade de estrutura.
5. Tratar contribuição de conteúdo como entrada não confiável em ADR futuro.

#### Critério de aceite

Um YAML com tag não permitida, aninhamento excessivo ou tamanho acima do limite é rejeitado com mensagem acionável.

---

### SEC-06 — SQL de criação de banco no perfil local concatena nome

**Severidade: baixa. Tipo: hardening de código.**

#### Evidências

- `LocalEmbeddedPostgresConfig.java:52-62` constrói `select ... where datname = '" + dbName + "'` e `create database " + dbName`.
- O valor atual vem do código, não de entrada externa.

#### Impacto

Não há injeção na configuração atual. Ainda assim, é um padrão frágil caso o nome passe a ser configurável, e o identificador não é aspas-escapado.

#### Recomendação

- Manter o nome como constante, mas usar aspas no identificador e validação `^[a-z_][a-z0-9_]*$`.
- Ou migrar para utilitário de banco com API apropriada.
- Adicionar teste para nome inválido recusado antes da consulta.

---

### SEC-07 — Mensagem de erro técnica do frontend é exposta ao usuário

**Severidade: baixa. Tipo: tratamento de erro e informação.**

#### Evidências

- `api.ts:20-23` monta `API ${status} ${statusText}: ${text}`.
- `PracticeRunner.tsx:164-169` exibe `submitError.message` diretamente quando é `Error`.

#### Impacto

A configuração do backend já reduz vazamento, mas um corpo inesperado de proxy ou erro futuro pode aparecer na interface com texto técnico. Isso prejudica UX e pode expor detalhes operacionais.

#### Recomendação

1. Mostrar mensagem amigável estável por classe de erro (400/404/5xx/rede).
2. Registrar `err` no console ou telemetria controlada, sem PII.
3. Nunca renderizar corpo bruto de resposta ao usuário final.

## 6. Verificações específicas

### 6.1 Injeção

- **SQL:** não foram encontradas consultas concatenando entrada de usuário. JPA usa derived queries/projeções; o importador usa placeholders JDBC.
- **Comando/shell:** não há execução de shell com entrada externa.
- **YAML:** loader padrão pode ser endurecido, conforme SEC-05.
- **Markdown:** texto não é interpretado como HTML; ver seção 6.2.

### 6.2 XSS e renderização de conteúdo

| Fonte | Caminho | Tratamento |
|---|---|---|
| Conteúdo Markdown/LaTeX | API → `MarkdownRenderer` | renderizado como elementos React, não HTML bruto |
| LaTeX | `renderMath()` | KaTeX com `trust: false`; saída via `dangerouslySetInnerHTML` |
| Código inline/bloco | React | texto escapado |
| Opções da questão | `RichText` | mesmo pipeline sem HTML bruto |
| Erros | `PracticeRunner` | texto React, mas corpo técnico visível (SEC-07) |

A busca em `content/` não encontrou `<script`, `javascript:`, `onerror`, `onload`, `<iframe` nem `data:text/html`. Recomenda-se um teste automatizado de conteúdo com HTML bruto para impedir regressão.

### 6.3 Autenticação, autorização e CSRF

- Não há login, cookie, token nem sessão; conforme ADR-0003.
- Não há operação persistente associada a usuário no servidor.
- CSRF clássico não se aplica na v1, pois não há credencial automática para roubar.
- Quando autenticação por cookie for introduzida, usar `HttpOnly`, `Secure`, `SameSite` e proteção CSRF conforme ADR-0004; não armazenar token no `localStorage`.

### 6.4 Dados locais

- `localStorage` guarda tentativas e sessões com IDs, `correct` e timestamp.
- Não há dado pessoal, token ou segredo.
- O risco de usuário editar valores é local e aceitável; robustez estrutural é tratada em CQ-07.
- Ao introduzir login, revisar a fronteira entre progresso local e servidor antes de mover dados.

### 6.5 Containers e ambiente

| Controle | Estado |
|---|---|
| Usuário não-root | presente nos dois Dockerfiles |
| `no-new-privileges` | presente nos três serviços do Compose |
| Portas de banco/API/frontend | publicadas apenas em `127.0.0.1` |
| Senha do Compose | obrigatória |
| Imagens por digest | ausente; tratar na auditoria de infraestrutura |
| Limites de recursos | ausentes; tratar na auditoria de infraestrutura |

A auditoria de segurança não substitui a de infraestrutura; achados de imagens, OCI, healthcheck e deploy detalhado ficarão lá.

### 6.6 Segredos

- Nenhum segredo real foi encontrado no checkout ou nos padrões pesquisados.
- `git log --all -S` para variáveis sensíveis não indicou valores reais.
- O hook atual é uma proteção leve local e não scanning completo.
- Recomenda-se primeira execução de scanner completo sobre histórico antes de publicar novos workflows.

## 7. Plano de tratamento

| Ordem | Ações | Motivo |
|---:|---|---|
| 1 | SEC-01 | Impedir abuso antes de qualquer exposição externa |
| 2 | SEC-03 | Criar detecção contínua de segredo/CVE |
| 3 | SEC-04 | Dar visibilidade para rate limiting e resposta |
| 4 | SEC-02 | Completar headers defensivos em produção-like |
| 5 | SEC-05 e SEC-06 | Endurecer pipeline e código local |
| 6 | SEC-07 | Melhorar mensagem de erro sem técnica interna |

## 8. Limitações

- A auditoria foi estática; não houve pentest, fuzzing, brute force ou varredura dinâmica de aplicação.
- O histórico foi pesquisado com padrões específicos, não com scanner completo; a conclusão é “nenhum segredo encontrado pelos padrões testados”, não “histórico certificado limpo”.
- `npm audit` avalia o frontend; não houve varredura OWASP para Maven porque o plugin não está configurado.
- Não foram executados serviços para verificar headers em runtime; a conclusão deriva da configuração versionada.
- Nenhum arquivo foi alterado; apenas este relatório foi criado.

## 9. Conclusão

A superfície atual é pequena e bem contida: não há mutação persistente, segredo no repositório, consulta SQL concatenada, upload ou HTML bruto no conteúdo. Isso é adequado à decisão de v1 sem login. O ponto de maior urgência não é criar autenticação, mas **garantir que a API pública não seja abusada**: adicionar rate limiting, observabilidade e gates contínuos de segredo/CVE. CSP/HSTS e o hardening do pipeline de conteúdo completam a postura para a implantação planejada.
