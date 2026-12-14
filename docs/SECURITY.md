# Segurança — modelo de ameaça e controles

Documento técnico de segurança do projeto-aprender. A política de divulgação de vulnerabilidades está no [`../SECURITY.md`](../SECURITY.md). Operação e recuperação estão em [`DEPLOY.md`](DEPLOY.md).

**Princípio central:** a v1 não tem login e não coleta dados pessoais. O banco armazena apenas conteúdo derivado de `content/`; o progresso do estudante fica no navegador. A superfície pública é a API de leitura e a correção de tentativas, sem escrita de conteúdo por usuários.

---

## 1. Ativos

| Ativo | Onde vive | Impacto se comprometido |
|---|---|---|
| Credenciais do banco | Render/Neon e `.env` local | Leitura/escrita do catálogo e indisponibilidade |
| Conteúdo do catálogo | Git (`content/`) e banco derivado | Conteúdo incorreto, XSS via Markdown/LaTeX |
| Corretude do gabarito | Banco e API de tentativa | Fraude pedagógica, respostas erradas |
| Disponibilidade da API | Render/Neon | Plataforma inacessível |
| Deploy hook do Render | GitHub Actions secret | Deploy não autorizado |
| Progresso do aluno | `localStorage` do navegador | Perda local; não há dado no servidor |
| Código e dependências | GitHub, npm, Maven | Supply chain |

Não há senhas de usuário, tokens de sessão, e-mail, CPF, dados de pagamento ou analytics de terceiros.

---

## 2. Modelo de ameaça

| Ameaça | Cenário | Controles |
|---|---|---|
| Abuso de API | Raspagem, força bruta em tentativas, custo no Render/Neon | Rate limit por IP, consultas limitadas, endpoint agregado, proxy do Render |
| XSS | Markdown/LaTeX malicioso em conteúdo | Markdown simplificado sem HTML bruto; KaTeX com `trust: false`; CSP |
| Injeção SQL | Entrada do usuário em consultas | JPA com parâmetros; nenhuma concatenação de entrada em SQL |
| Vazamento de erro | Stack trace/SQL em resposta | `ApiExceptionHandler`, `server.error.*=never`, Actuator sem detalhes |
| CORS indevido | Origem maliciosa chamando a API | Allowlist explícita por ambiente, sem credenciais |
| Clickjacking | Iframe da aplicação | `frame-ancestors 'none'`, `X-Frame-Options: DENY` |
| Supply chain | Dependência comprometida | OSV-Scanner, `npm audit`, versões fixadas, Dependabot semanal |
| Segredo commitado | `.env` ou token no Git | `.gitignore`, Gitleaks no CI, revisão de diff |
| Conteúdo inválido | YAML malicioso ou gigante | SnakeYAML `SafeConstructor`, limites de tamanho/profundidade/aliases, validação global |
| Deploy não autorizado | Push direto na `master` | CI obrigatório, deploy via `workflow_run`, hook secreto |
| Container escapando | Processo comprometido | Usuário não-root, `read_only`, `cap_drop`, `no-new-privileges`, limites |
| Indisponibilidade do free tier | Neon/Render suspensos ou lentos | Healthcheck, timeouts de pool, deploy com smoke test |

---

## 3. Controles implementados

### 3.1 Entrada e API

- Path variables UUID são convertidas pelo Spring e falham como `INVALID_REQUEST`.
- `limit` da sessão de prática é inteiro entre 1 e 50; dificuldade é enum fechado.
- `answer` tem no máximo 200 caracteres e não pode ser vazio.
- A tentativa exige `questionVersionId`; versão de outra questão é rejeitada (`QUESTION_VERSION_MISMATCH`).
- Erros usam `application/problem+json` com `code` estável e `traceId` apenas em 5xx; detalhes internos ficam no log.
- Não há endpoint de escrita de conteúdo, cadastro, login ou upload.

### 3.2 Rate limit

- 300 leituras e 30 tentativas por IP a cada 60 segundos (configurável).
- Cabeçalhos `X-RateLimit-Limit`, `X-RateLimit-Remaining` e `Retry-After`.
- O IP do rate limit é resolvido pela própria aplicação (`ClientAddressResolver`), usando a **última** entrada de `X-Forwarded-For` — a acrescentada pelo proxy mais próximo (a Render), que o cliente não controla — com fallback para o peer TCP quando o cabeçalho está ausente ou inválido. O resolvedor é independente do `ForwardedHeaderFilter` do Spring (que usa a primeira entrada e, na prática, não está em vigor neste setup); não confie no `RemoteAddr` reescrito.
- Entrada só de `X-Forwarded-For` forjável pelo cliente (as entradas à esquerda) é ignorada; IPv6 é agrupado por /64 e IPv4-mapeado em IPv6 é normalizado para IPv4.
- Desligue a confiança no cabeçalho com `APP_RATE_LIMIT_TRUST_FORWARDED_FOR=false` se a aplicação ficar exposta diretamente, sem proxy.
- Medição (14/12/2026): com 35 requisições de tentativa com entradas à esquerda aleatórias, exatamente 30 passam e 5 levam 429 — o bucket segue a última entrada, não a primeira.
- As leituras feitas pelo Next (SSR) saem com os IPs de egresso da Vercel, poucos e compartilhados; o limite por IP é cego nesse caminho. Quem limita de verdade para o tráfego público é o proxy da Vercel/Render/Cloudflare; o limite da aplicação é a segunda linha.
- O estado do limite é em memória por instância, sem agregação entre instâncias.
- O 429 responde `application/problem+json` (`RATE_LIMITED`), e o filtro CORS roda antes do rate limit, então o navegador enxerga o 429 real (não um erro de CORS); `Retry-After` e `X-RateLimit-*` são expostos via `Access-Control-Expose-Headers`.
- Estado em memória, adequado a uma instância. Em escala horizontal, o limite primário deve ficar no proxy/CDN.
- O filtro não registra IP nem corpo; registra categoria, método, rota, limite e janela.

### 3.3 Cabeçalhos do frontend

Gerados em `frontend/src/lib/security-headers.mjs` e aplicados pelo `next.config.mjs`:

- `Content-Security-Policy`: `default-src 'self'`; scripts da própria origem e inline do bootstrap do Next; `connect-src` restrito à origem e à API; `object-src 'none'`; `base-uri 'self'`; `form-action 'self'`; `frame-ancestors 'none'`; `upgrade-insecure-requests` em produção.
- `X-Content-Type-Options: nosniff`
- `X-Frame-Options: DENY`
- `Referrer-Policy: strict-origin-when-cross-origin`
- `Permissions-Policy: camera=(), microphone=(), geolocation=()`
- `Strict-Transport-Security` em produção (`max-age=31536000; includeSubDomains`)

`'unsafe-inline'` é necessário para o bootstrap inline do Next; `'unsafe-eval'` existe apenas em desenvolvimento. Ao adicionar um domínio externo (fonte, imagem, API), atualize a CSP e os testes.

### 3.4 Renderização de conteúdo

- O renderer de Markdown é próprio e cobre títulos, listas, citação, código, negrito, código inline e LaTeX; **não renderiza HTML bruto**.
- KaTeX usa `throwOnError: false` e `trust: false`; macros perigosas e `\href` não são confiáveis.
- O conteúdo é revisado no Git antes de ser importado; a importação valida estrutura e gabarito, mas a revisão editorial continua sendo humana.
- Links externos, quando existirem em conteúdo, devem ser evitados ou revisados; a CSP não os executa.

### 3.5 Banco e migrações

- Flyway aplica V1/V2; `baseline-on-migrate=false` impede marcar schema desconhecido como versionado.
- `ddl-auto=validate`: o Hibernate não altera o schema.
- A V2 adiciona constraints de versão corrente única, tipo/dificuldade, ordem não negativa e integridade de questão/skill.
- O importador roda em transação com advisory lock e só publica após validação global.
- O backend usa pool pequeno (5 por padrão) e timeouts explícitos para Neon/Render.
- Acesso ao Neon é privado; a connection string não é logada nem versionada.

### 3.6 Observabilidade e erros

- `/actuator/health` é o único endpoint do Actuator exposto, sem detalhes.
- `server.error.include-stacktrace/message/binding-errors=never`.
- Log de requisições: método, rota, status e duração apenas para 4xx/5xx ou requisições acima de 1 s; sem corpo, query string, IP ou cabeçalhos.
- Erros 5xx recebem `traceId` de 8 caracteres, presente na resposta e no log para correlação.
- O healthcheck fica fora do log para não poluir o Render.

### 3.7 CORS

- Allowlist explícita em `APP_CORS_ORIGINS`, sem barra final, métodos `GET`, `POST`, `OPTIONS`.
- Sem `allowCredentials`: não há cookie de sessão na v1.
- Em produção, apenas o domínio da Vercel.

### 3.8 Segredos e supply chain

- `.gitignore` bloqueia `.env`, `.env.*`, chaves, dumps e `backend/.pgdata/`.
- `.env.example` contém apenas placeholders.
- Gitleaks roda com histórico completo no CI.
- OSV-Scanner roda em push, PR e semanalmente sobre Maven e npm.
- Dependabot abre PRs semanais para npm, Maven (backend e importador) e GitHub Actions, com limite de 5 PRs por ecossistema.
- `npm audit --audit-level=high` bloqueia o job do frontend.
- Ações do GitHub são fixadas por versão maior (`@v5`, `@v4`) e workflows têm `permissions: contents: read`; o deploy usa `permissions: {}` e consome apenas o secret do hook.
- Imagens Docker usam tags com digest quando aplicável e multi-stage; a imagem final não contém Maven nem código-fonte.

### 3.9 Containers

- Processos rodam como usuário `app` (não-root).
- `read_only: true` no backend e no importador do Compose, com `tmpfs` para diretórios temporários; o frontend usa `cap_drop`, `no-new-privileges` e limites, mas não é read-only porque o Next escreve cache em runtime.
- `cap_drop: ALL`, `no-new-privileges: true`, limites de CPU/memória.
- Postgres exposto apenas em `127.0.0.1:5432`; portas locais em loopback.
- O Compose exige `POSTGRES_PASSWORD` e falha sem ele.

### 3.10 Dados pessoais e LGPD

- Não há conta, login, e-mail ou perfil.
- O progresso (tentativas, sessões) fica no `localStorage` do navegador e nunca é enviado ao servidor; limpar os dados do site apaga o progresso.
- A API recebe apenas a resposta de uma questão e a versão; não recebe identidade.
- Logs não registram IP, corpo ou query string. O rate limit mantém IP em memória apenas durante a janela.
- Não há cookies, analytics ou rastreadores de terceiros.
- Se login for implementado, uma nova ADR deve definir base legal, retenção, consentimento e segurança de sessão (ver ADR-0004).

---

## 4. Riscos residuais e decisões aceitas

| Risco | Situação | Decisão |
|---|---|---|
| Ausência de autenticação | API pública por design | Aceito na v1 (ADR-0003); não há dados pessoais nem escrita de conteúdo |
| Rate limit em memória | Não distribuído | Aceito; complementar no proxy/CDN se houver múltiplas instâncias |
| Conteúdo público pode ser copiado | Natureza do produto | Aceito; licença MIT e conteúdo original |
| PRs do Dependabot | Atualizações semanais | Revisar e rodar o CI completo antes do merge; grupos reduzem ruído |
| Free tier do Neon/Render | Suspensão/limites | Aceito; healthcheck e runbook documentados |
| CSP com `unsafe-inline` | Necessário ao Next | Aceito; `object-src`, `base-uri` e `frame-ancestors` restringem o impacto |
| CSP restrita a origens self-hosted | Fontes já são self-hosted via `next/font`; permissões legadas do Google Fonts foram removidas | Fechado em 14/12/2026 |
| Sem WAF dedicado | Proteção do Render | Aceito; rate limit e validação de entrada |

---

## 5. Resposta a incidentes

1. **Conter:** desativar o deploy hook, pausar o serviço no Render ou revogar a credencial afetada.
2. **Rotacionar:** gerar nova senha no Neon, atualizar `APP_DB_PASSWORD` no Render e no ambiente local, e recriar o hook se necessário.
3. **Investigar:** revisar logs do Render, histórico do Git (`git log -p`), execuções do CI e acessos ao painel do Neon.
4. **Erradicar:** remover o segredo do histórico com ferramenta aprovada, após avaliar impacto; não force-push sem decisão explícita.
5. **Recuperar:** reimportar o catálogo, rodar o smoke test e confirmar `/api/v1/health` e `/api/v1/roadmap`.
6. **Aprender:** registrar causa, detecção, correção e ação preventiva em uma ADR ou issue.

Se um segredo real for encontrado no repositório, trate como incidente mesmo que o commit seja antigo: remova, rotacione e verifique o histórico antes de qualquer push.

---

## 6. Checklist de revisão de segurança

- [ ] Nenhum segredo, token, senha ou URL privada no diff.
- [ ] Entrada validada no servidor, com limites e erro tipado.
- [ ] Nenhum gabarito retornado antes da tentativa.
- [ ] CORS restrito à origem correta.
- [ ] CSP/headers atualizados se novos domínios forem usados.
- [ ] Logs sem corpo, query string, IP ou dado pessoal.
- [ ] Dependências auditadas (`npm audit`, OSV) e versões fixadas.
- [ ] Containers não-root, read-only e com capabilities removidas.
- [ ] Migração Flyway compatível e testada; `ddl-auto=validate`.
- [ ] Actuator e springdoc desabilitados em produção.
- [ ] Rate limit e timeouts adequados ao ambiente.
- [ ] `git diff --check` limpo e CI verde.

---

## 7. Referências

- [ADR-0003 — Sem login na v1](adr/0003-sem-login-v1.md)
- [ADR-0004 — Autenticação futura com cookie HttpOnly](adr/0004-autenticacao-futuro-cookie-httponly.md)
- [ADR-0018 — Erros tipados e nullability](adr/0018-erros-tipados-nullability.md)
- [ADR-0019 — Listas, amostragem e cache](adr/0019-listas-amostragem-cache.md)
- [OWASP Top 10](https://owasp.org/www-project-top-ten/)
- [RFC 9457 — Problem Details for HTTP APIs](https://www.rfc-editor.org/rfc/rfc9457)
