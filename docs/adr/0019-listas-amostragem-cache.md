# ADR 0019 — Listas limitadas, amostragem no servidor e cache por publicação

- **Data:** 12/12/2026
- **Status:** Aceita
- **Decisores:** Projeto Aprender — Fase 3 da remediação das auditorias
- **Achados relacionados:** `ARQ-05`, `PERF-02`, `PERF-03`, `ESC-02`, `ESC-05`

## Contexto

O frontend faz fan-out para carregar subjects, varre subjects para descobrir o contexto de uma skill e baixa todas as questões de uma skill para só depois embaralhar e cortar no cliente. O backend consulta pré-requisitos, versão e alternativas item a item. Todas as chamadas usam `no-store`, e as páginas de conteúdo são dinâmicas.

O catálogo atual é pequeno, mas o modelo precisa crescer para centenas de skills e milhares de questões sem transformar cada tela em uma soma de chamadas. Também é preciso decidir onde ficam paginação, amostragem e cache antes de a Fase 7 otimizar.

## Decisão

### 1. Listas de currículo

- `GET /api/v1/subjects` devolve todos os subjects, ordenados por disciplina e `orderIndex`.
- `GET /api/v1/subjects/{slug}/skills` devolve todas as skills do subject, com `questionCount` e `difficultyCounts` agregados.
- `GET /api/v1/skills/{skillId}/lesson` devolve uma única lição.
- Essas listas são completas e limitadas pelo desenho do currículo: não há paginação na v1 para navegação. O limite de segurança do catálogo é o de ADR-0015 (400 subjects desde a expansão de dezembro de 2026, 5.000 skills); ao ultrapassar, a paginação/segmentação vira uma nova decisão arquitetural.
- Nenhuma tela descobre contexto varrendo subjects. O contexto da skill vem do endpoint direto ou do DTO de skill.

### 2. Sessão de prática

- `GET /api/v1/skills/{skillId}/practice-session?limit=10&difficulty=<opcional>` devolve uma amostra aleatória de questões da skill, já limitada e ordenada no servidor.
- `limit` tem padrão 10, mínimo 1 e máximo 50; fora da faixa retorna `400 INVALID_LIMIT`.
- A resposta tem o formato:

```json
{
  "skillId": "uuid",
  "limit": 10,
  "availableCount": 37,
  "items": [ { "id": "uuid", "questionVersionId": "uuid", "versionNumber": 2 } ]
}
```

- `availableCount` é o total elegível antes da amostragem; `items` contém os DTOs completos de questão, sem gabarito.
- Se houver menos questões que o limite, devolve todas; se não houver nenhuma, devolve `items: []` com 200.
- A listagem pública sem limite de todas as questões deixa de existir. Uma necessidade de autoria/administração será uma API própria, não o endpoint de prática.
- A amostragem usa `ORDER BY random()` no PostgreSQL na v1; a Fase 7 mede e troca por estratégia mais eficiente se necessário, sem mudar o contrato.

### 3. Paginação

- Listas ilimitadas futuras (histórico de tentativas no servidor, administração, catálogo grande) usam paginação por cursor, não `offset`.
- Não se adiciona paginação preventiva a listas de currículo atuais.
- O cursor é opaco e estável; a ordenação é explícita e documentada no OpenAPI.

### 4. Cache de conteúdo

- Respostas de conteúdo (`subjects`, skills, lição) enviam:
  - `ETag` forte derivado do `content_checksum` da publicação, do caminho e de um identificador de build (timestamp do `build-info` do plugin do Spring Boot; sem build-info, uma versão de formato fixa);
  - `Cache-Control: public, max-age=0, must-revalidate`;
  - `304 Not Modified` quando `If-None-Match` corresponde.
- O corpo só é montado quando o ETag não bate (corpo sob demanda); a consulta do checksum é memoizada por poucos segundos para não pagar uma query por requisição.
- Reimportar o mesmo checksum não muda o `ETag`; uma publicação com conteúdo diferente muda.
- `practice-session` e tentativas enviam `Cache-Control: no-store` (amostragem aleatória e resposta específica da requisição).
- No Next.js, páginas de conteúdo usam revalidação por tempo curto (5 minutos) com tag de catálogo; a Fase 7 mede e ajusta o valor. Páginas de prática/progresso continuam dinâmicas.
- O navegador não deve cachear tentativas nem sessões de prática.

### 5. Agregações e consultas

- O endpoint de skills do subject calcula contagens com `GROUP BY` em uma consulta, não com uma consulta por skill.
- A sessão de prática carrega questões, versões correntes e alternativas em consultas batch de número constante.
- A tentativa carrega questão, versão informada e alternativas da versão em consultas de número constante.
- O alvo é não ter N+1 em nenhuma rota pública; a Fase 7 verifica com contagem de queries/`EXPLAIN ANALYZE` e registra antes/depois.

## Alternativas consideradas

| Alternativa | Prós | Contras | Por que não |
|---|---|---|---|
| Paginar subjects/skills na v1 | Prepara catálogo enorme | A navegação atual precisa da lista completa e o volume é limitado | Complexidade sem demanda |
| Continuar baixando todas as questões e cortar no cliente | Nenhuma mudança | Transferência e processamento crescem com o catálogo | Contraria `PERF-02` |
| Amostragem no cliente com seed | Menos carga no servidor | Ainda baixa tudo; o cliente vê o conjunto completo | Não resolve o custo |
| `offset` em todas as listas | Familiar | Instável quando o catálogo muda e caro em listas grandes | Cursor é melhor para o futuro |
| Cachear tudo com `no-store` “por segurança” | Simples | Conteúdo público e estável é recarregado sem necessidade | Desperdiça a publicação imutável |
| Cachear tentativas | Menos requisições | Risco de resposta errada e dados específicos | `no-store` é obrigatório |

## Consequências

- A UI de prática passa a pedir a sessão ao servidor e não precisa mais embaralhar/cortar o catálogo completo.
- O endpoint de questões sem limite é removido; testes e componentes que o usavam são atualizados na Fase 6.
- O cache de conteúdo fica atrelado à publicação, o que exige o `content_checksum` de ADR-0015.
- A Fase 7 mede e ajusta revalidação, amostragem e índices; a Fase 4 fornece os índices estruturais.

## Critério de aceite

1. A sessão de prática nunca devolve mais que `limit` questões e nunca expõe gabarito.
2. `limit` inválido retorna `400 INVALID_LIMIT`.
3. O endpoint de skills do subject retorna contagens corretas sem consulta por skill.
4. Conteúdo responde com `ETag`; uma segunda requisição com `If-None-Match` retorna 304 enquanto o checksum não muda.
5. Reimportar o mesmo conteúdo não altera o `ETag`; conteúdo diferente altera.
6. Prática e tentativa respondem `no-store`.
7. Nenhuma rota pública executa N+1; a verificação da Fase 7 registra a contagem de queries.
