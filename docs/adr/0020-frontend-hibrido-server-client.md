# ADR 0020 — Frontend híbrido: Server Components para conteúdo, Client Components para prática

- **Data:** 12/12/2026
- **Status:** Aceita
- **Decisores:** Projeto Aprender — Fase 3 da remediação das auditorias
- **Achados relacionados:** `ARQ-05`, `PERF-03`, `ESC-05`
- **Substitui:** ADR-0005

## Contexto

A ADR-0005 definiu o Next.js apenas como cliente, sem SSR próprio para conteúdo e sem API routes. A implementação atual usa Server Components assíncronos em lição e questões, com `force-dynamic`, e o `api.ts` escolhe `INTERNAL_API_URL` no servidor ou `NEXT_PUBLIC_API_URL` no navegador. A documentação e o código divergem, e essa divergência afeta deploy, cache, rede e tratamento de erro.

O backend Spring Boot continua sendo a única API e a única fonte de dados. O Next.js não deve virar uma segunda camada de backend.

## Decisão

### 1. Modelo híbrido

- **Server Components** renderizam conteúdo: visão de disciplinas/subjects, trilha de skills, lição e metadados. A chamada ao backend acontece no servidor Next, usando `INTERNAL_API_URL`.
- **Client Components** cuidam de prática, respostas, correção, progresso local, histórico e interações. A chamada acontece no navegador, usando `NEXT_PUBLIC_API_URL`.
- Não existem API routes do Next nem acesso direto ao PostgreSQL. O Spring Boot é a única API.
- A fronteira é explícita por arquivo/componente; um Server Component não importa código que dependa de `window` ou `localStorage`.

### 2. Rede e variáveis

- `INTERNAL_API_URL` é lida apenas no servidor; nunca é embutida no bundle do cliente.
- `NEXT_PUBLIC_API_URL` é pública por definição e aponta para a URL alcançável pelo navegador.
- Nenhum segredo, token ou credencial vai para variável `NEXT_PUBLIC_*`.
- CORS do backend permanece restrito às origens configuradas; o servidor Next não depende de CORS para as chamadas server-side.

### 3. Cache e renderização

- Páginas de conteúdo deixam de usar `force-dynamic` e passam a usar revalidação curta com tag de catálogo, conforme ADR-0019. O conteúdo é público e muda apenas em publicação.
- Páginas de prática, tentativa e histórico são dinâmicas e usam `no-store`.
- Erros de API seguem ADR-0018: estado de erro com retry, sem lição sintética nem lista vazia.
- O build deve mostrar as rotas de conteúdo como estáticas/ISR e as rotas de prática como dinâmicas; a Fase 7 valida com medição.

### 4. Deploy

- O frontend pode ser implantado na Vercel ou em container, desde que `INTERNAL_API_URL` e `NEXT_PUBLIC_API_URL` sejam configuradas corretamente.
- O backend continua independente; a URL pública do backend precisa ser acessível pelo navegador do aluno.
- Em Docker Compose, o servidor Next usa o nome do serviço backend; o navegador usa a URL publicada/loopback.

### 5. Substituição da ADR-0005

A ADR-0005 permanece como registro histórico, mas seu modelo “apenas cliente, sem SSR” não descreve mais a decisão vigente. Esta ADR a substitui integralmente. A decisão de não usar API routes e de manter o Spring Boot como única API permanece.

## Alternativas consideradas

| Alternativa | Prós | Contras | Por que não |
|---|---|---|---|
| Voltar a ser cliente puro (SPA) | Modelo simples, sem SSR | Perde SEO/entrega inicial de lições e ignora o código atual | Regressão sem ganho |
| Migrar todo o conteúdo para Client Components | Uma única forma de buscar dados | Piora primeira renderização, SEO e cache | Desperdiça Server Components |
| Criar API routes no Next como BFF | Pode agregar chamadas | Duplica backend, cache e contrato; aumenta superfície | Contraria a simplicidade do projeto |
| Manter `force-dynamic` em tudo | Sem risco de dado velho | Recarrega conteúdo estável e mantém fan-out | Contraria ADR-0019 |
| Expor `INTERNAL_API_URL` no cliente | Uma variável só | Vaza topologia interna e quebra no navegador | Rejeitado |

## Consequências

- A arquitetura passa a ter uma decisão atualizada e testável, alinhada ao código.
- Páginas de conteúdo podem ser cacheadas e revalidadas; prática continua sempre fresca.
- A Fase 6 ajusta componentes e tratamento de erro; a Fase 7 mede cache, ISR e Web Vitals.
- A documentação de arquitetura da Fase 8 deve refletir o modelo híbrido, não o “cliente puro”.

## Critério de aceite

1. Nenhuma rota de conteúdo usa `force-dynamic`; nenhuma rota de prática é cacheada.
2. O bundle do cliente não contém `INTERNAL_API_URL`.
3. Não existe API route do Next nem acesso direto ao banco.
4. Falha de API em página de conteúdo mostra erro com retry, não conteúdo sintético.
5. O build identifica conteúdo como estático/ISR e prática como dinâmico.
6. A ADR-0005 está marcada como substituída e a documentação aponta para esta decisão.
