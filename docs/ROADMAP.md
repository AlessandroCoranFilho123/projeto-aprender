# Roadmap — projeto-aprender

Roadmap por fatias verticais. Cada fase entrega algo testável antes de avançar.

---

## Visão geral de temas (Matemática)

Ordem sugerida **apenas como visão geral** (a ordem real vem do grafo de pré-requisitos entre habilidades):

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

**Atualização:** o currículo completo de Matemática já está implementado em `content/mathematics/` (34 temas, 434 habilidades e 434 lições). A lista acima permanece como visão histórica das grandes áreas; a ordem real vem do grafo de pré-requisitos de cada tema.

**Cobertura de prática (FUN-01):** a teoria cobre todo o currículo, mas o banco de questões cobre apenas o tema inicial Fundamentos — 28 questões em 8 das 16 habilidades. A UI declara essa lacuna (“Prática em breve” e contagem por habilidade); ampliar as questões é trabalho contínuo de conteúdo, não uma pendência de engenharia das fases atuais.

---

## Fases

### Fase 0 — Fundação de decisões
- Documentos (ARCHITECTURE, DATABASE, PEDAGOGY, ROADMAP, CONTRIBUTING)
- ADRs para cada decisão tomada
- DER aprovado e formato de conteúdo definido
- Regras de correção numérica (fração não simplificada aceita, vírgula decimal brasileira)

### Fase 1 — Esqueleto
- Repositório criado (GitHub); CI (GitHub Actions) planejado
- Docker Compose (Postgres + backend + frontend)
- Backend e frontend "hello world" com testes rodando
- Linters e formatadores (Spotless, ESLint, Prettier, tsc)

### Fase 2 — Conteúdo do tema inicial (Fundamentos: adição, subtração, multiplicação, divisão)
- Habilidades, grafo de pré-requisitos (`skills.yml`)
- Lições em Markdown + LaTeX
- ~20 a 30 questões reais (múltipla escolha, verdadeiro/falso, resposta numérica)
- Importador com validação (IDs únicos, ausência de ciclos, gabarito coerente, questão vinculada a habilidade)

### Fase 3 — Fatia vertical de estudo
- API + telas: listar temas → roadmap → estudar teoria/exemplos → responder questões → ver correção e explicação → ver domínio por habilidade
- Correção sempre no servidor
- Tipos de questão: múltipla escolha, verdadeiro/falso, resposta numérica

### Fase 4 — Revisão
- `review_state` com SM-2
- Fila de revisão de erradas/vencidas
- Recomendações por habilidade fraca

### Fase 5 — Endurecimento
- Testes E2E (Playwright)
- Revisão de segurança
- Performance de consultas
- Documentação de instalação

### Fases seguintes
- Novas matérias (Português, História, Física, etc.)
- Novos tipos de questão
- Questões paramétricas com template
- Teste diagnóstico
- Contas públicas (após ADR de dados/consentimento)
- Deploy

---

## Fora do escopo da v1

Contribuições públicas de conteúdo, simulados, associação de elementos, preenchimento de lacunas, resposta textual aberta, resolução passo a passo corrigida automaticamente, gamificação, notificações, app mobile, bloqueio rígido de progressão.
