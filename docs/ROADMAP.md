# Roadmap — projeto-aprender

Roadmap por fatias verticais e pela remediação das auditorias. Cada fase entrega algo testável antes de avançar. O status detalhado da remediação fica em [`auditorias/README.md`](auditorias/README.md).

---

## 1. Estado atual

O **MVP de estudo e prática** está entregue e a **remediação das auditorias (Fases 0–8)** foi concluída:

| Fase | Entrega | Status |
|---:|---|---|
| 0 | Fundação de decisões, ADRs e DER | Concluída |
| 1 | Esqueleto do monorepo, Docker Compose e hello world | Concluída |
| 2 | Currículo de Matemática e importador validado | Concluída |
| 3 | Fatia vertical: estudar, responder, corrigir e acompanhar | Concluída |
| 4 | Banco: invariantes, versionamento e migração V2 | Concluída |
| 5 | Segurança, dependências e infraestrutura de CI/CD | Concluída |
| 6 | API v1, contrato OpenAPI, frontend e correções funcionais | Concluída |
| 7 | Desempenho (roadmap agregado, cache, bundle) e UI/UX | Concluída |
| 8 | Documentação real e reexecução das auditorias | Concluída |

O que o produto faz hoje:

- trilha completa de Matemática (34 temas, 434 habilidades, 434 lições);
- três novas disciplinas iniciadas — **Língua Portuguesa, Química e Física** — com o tema Fundamentos cadastrado (36 habilidades e 36 lições de teoria; o banco de questões dessas skills segue o fluxo contínuo de conteúdo, como o FUN-01);
- lições em Markdown/LaTeX renderizadas com KaTeX;
- prática com correção no servidor para múltipla escolha, verdadeiro/falso e resposta numérica;
- progresso local por skill (domínio, em andamento, revisar, pré-requisito fraco);
- recursos externos por tema (vídeos e leituras) com marcação de "visto" no navegador;
- catálogo de simulados oficiais (ENEM, Fuvest, Unicamp e UFSC) organizado por ano;
- histórico de sessões no navegador;
- API pública v1 com contrato OpenAPI, cache/ETag, rate limit e erros tipados;
- deploy contínuo de conteúdo: merge na master com CI verde importa o catálogo no Neon automaticamente (workflow `Deploy Content (Neon)`).

**Lacuna conhecida (FUN-01):** a teoria cobre todo o currículo. O banco de questões cobre 37 das 434 habilidades — **Fundamentos** (160 questões), **Frações** (110) e **Porcentagem** (100), com 10 questões por habilidade nesses temas — e os demais temas ainda não têm questões (meta: 10 por habilidade; o validador emite aviso). A UI declara "Prática em breve" e a contagem por habilidade; ampliar as questões é trabalho contínuo de conteúdo, não uma pendência de engenharia das fases concluídas.

---

## 2. Visão geral dos temas (Matemática)

A ordem real vem do grafo de pré-requisitos entre habilidades. A lista abaixo é apenas uma visão histórica das grandes áreas:

1. Fundamentos (números naturais, adição, subtração, multiplicação, divisão, propriedades, expressões numéricas)
2. Frações e decimais
3. Divisibilidade e primos (múltiplos, divisores, MMC, MDC, fatoração)
4. Razão, proporção e porcentagem
5. Potenciação e radiciação
6. Álgebra básica
7. Equações e inequações
8. Funções
9. Geometria plana
10. Geometria espacial
11. Trigonometria
12. Sequências e progressões
13. Probabilidade e estatística
14. Matemática avançada (logaritmos, exponenciais, limites, derivadas, integrais)

O currículo completo está em `content/mathematics/`; a ordem e os pré-requisitos estão em `skills.yml`.

---

## 3. Próximos passos

### 3.1 Conteúdo (prioridade de produto)

- Ampliar o banco de questões: Fundamentos, Frações e Porcentagem estão completos (370 questões, 10 por habilidade); faltam 397 habilidades em 31 temas — começar pelos que têm mais habilidades dependentes (meta: 10 por habilidade, FUN-01).
- Revisar gabaritos e explicações com revisão humana antes de publicar.

### 3.2 Revisão espaçada e recomendações

- Depende de login e de uma decisão de dados/consentimento (ADR-0003/0004).
- Modelo previsto: `review_state` com SM-2, fila de erradas/vencidas e recomendação por skill fraca.
- Só entra depois de autenticação, autorização e retenção definidas em ADR.

### 3.3 Expansão

- Novas disciplinas (Português, História, Física etc.) apenas cadastrando conteúdo.
- Novos tipos de questão (associação, preenchimento de lacunas, resposta aberta).
- Questões paramétricas com template.
- Teste diagnóstico.

### 3.4 Operação

- Executar o smoke test e o runbook de [`DEPLOY.md`](DEPLOY.md).
- Monitorar o custo/limite do Neon e do Render.

---

## 4. Fora do escopo da v1

- Contas públicas e sincronização de progresso entre dispositivos.
- Contribuições públicas de conteúdo.
- Simulados interativos com correção automática.
- Gamificação e notificações.
- Correção automática de resposta textual aberta.
- Bloqueio rígido de progressão.
- App mobile.
- Analytics de terceiros e coleta de dados pessoais.

Qualquer item acima exige uma nova ADR, revisão de segurança e, quando envolver dados pessoais, avaliação de LGPD.

---

## 5. Critérios de avanço

- Um comportamento novo só é considerado pronto com teste e gate verde.
- Desempenho só muda com medição registrada.
- Conteúdo só é publicado após validação (`--validate-only`) e revisão editorial.
- Decisão estrutural vira ADR; mudança de schema vira migração aditiva.
- Produção só é considerada atualizada após importação no Neon e smoke test.
