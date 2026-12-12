# Auditoria 10 — Interface e Experiência do Usuário

## 1. Identificação e resultado executivo

| Campo | Valor |
|---|---|
| Data | 11/12/2026 |
| Baseline | branch `master`, commit `49eec5a` |
| Técnica | Revisão de rotas, componentes, estados visuais, acessibilidade, semântica HTML, responsividade e microcopy |
| Resultado | **Interface coesa e acessível para o fluxo básico, mas com estados de erro confusos, feedback inconsistente e pontos de escalabilidade visual/UX** |
| Achados | 3 médios, 3 baixos |
| Verificação dinâmica | Sem navegação manual no navegador nesta auditoria |

A UI tem identidade visual consistente, semântica de navegação e acessibilidade acima do comum para v1: `aria-current`, `aria-pressed`, `role="status"`, `role="alert"`, labels, foco visível e responsividade. O maior problema funcional é não distinguir backend offline de conteúdo ausente; isso pode induzir o usuário a recarregar ou pensar que não há questões.

### Sumário priorizado

| ID | Severidade | Achado |
|---|---|---|
| UX-01 | **Média** | Estados de erro são transformados em “conteúdo indisponível/vazio” |
| UX-02 | **Média** | Feedback de progresso local não é uniforme entre telas |
| UX-03 | **Média** | Acessibilidade não cobre tabela de histórico e cards grandes |
| UX-04 | **Baixa** | Layout pode ficar longo e repetitivo com catálogo grande |
| UX-05 | **Baixa** | Microcopy inconsistente de salvar/encerrar |
| UX-06 | **Baixa** | Sem design tokens centralizados para cores/status/espaçamento |

## 2. Pontos fortes

1. **Layout consistente.** Sidebar escura, cartões, chips, trilha e ficha de questão seguem um estilo visual coerente.
2. **Semântica de navegação.** `<nav aria-label="Principal">` e `aria-current` na rota ativa.
3. **Foco visível.** `:focus-visible` com outline e offset em `globals.css:58-61`.
4. **Feedback de status.** Erro usa `role="alert"`; resultado de resposta usa `role="status"`.
5. **Acessibilidade em controle de resposta.** Alternativas são `<button>` com `aria-pressed` e letras visíveis.
6. **Rótulos acessíveis.** Resposta numérica tem `<label htmlFor="numeric-answer">`.
7. **Responsividade básica.** Em `max-width: 900px`, sidebar passa a horizontal, grids colapsam e opções viram uma coluna.
8. **Motion preference.** `prefers-reduced-motion` desativa scroll suave e transição da barra.
9. **Estados vazios explícitos.** Cartões “Conteúdo indisponível”, “Sem questões disponíveis” e “Nenhuma sessão ainda” evitam tela em branco.
10. **Relevância pedagógica.** Trilha mostra domínio, pré-requisito fraco e quantidade de questões.
11. **Gráfico acessível.** SVG com `role="img"` e `aria-label`.
12. **Identidade visual clara.** Paleta e tipos tipográficos mantêm aparência consistente.

## 3. Achados detalhados

### UX-01 — Estados de erro são confundidos com conteúdo ausente

**Severidade: média. Tipo: clareza de estado.**

#### Evidências

- `api.ts` captura falhas e retorna `[]` ou lição sintética (`api.ts:79-123`).
- `Dashboard`, `TrailIndex`, `PracticeLauncher` mostram “Conteúdo indisponível” quando `subjects.length === 0`.
- `PracticeRunner` mostra “Este tema ainda não tem questões importadas” quando `questions.length === 0`.
- Isso pode aparecer tanto em backend offline quanto em skill sem questões.

#### Impacto

Usuário pode recarregar pensando em erro ou acreditar que não há questões quando backend está fora. Difícil dar suporte.

#### Recomendação

1. Distinguir três estados: `loading`, `error`, `empty`.
2. Mostrar mensagem e ação específica: “Backend indisponível — verificar conexão” vs “Sem questões ainda”.
3. Ação clara: botão “Tentar novamente” em vez de “Verifique se o backend está rodando”.
4. Logar erro técnico no console/observabilidade sem expor stack trace.

---

### UX-02 — Feedback de progresso não é uniforme

**Severidade: média. Tipo: consistência e confiança.**

#### Evidências

- Cada tentativa é salva imediatamente (`PracticeRunner.tsx:152-158`).
- Sessão só é registrada no final (`PracticeRunner.tsx:175-188`).
- Painel usa tentativas individuais.
- Histórico mostra apenas sessões.
- Textos variam entre “progresso”, “histórico”, “sessão concluída”, “salvo no navegador”.
- Botão “Encerrar sem salvar” não reflete tentativas já salvas.

#### Impacto

Usuário pode não entender que dado está salvo ou o que será perdido ao encerrar.

#### Recomendação

1. Padronizar terminologia: “tentativas”, “sessões”, “histórico local”.
2. No rodapé ou header, indicar “progresso salvo neste navegador”.
3. Ao encerrar, explicar que tentativas respondidas permanecem, mas sessão não é registrada.
4. Considerar auto-registrar sessão ao responder a última questão.

---

### UX-03 — Acessibilidade não cobre todos os componentes complexos

**Severidade: média. Tipo: acessibilidade.**

#### Evidências

- Tabela de histórico usa `<table>`, `<th>`, `<td>`, mas sem `<caption>` e sem descrição de ordenação.
- Cartões de trilha com `aria-pressed` em alguns casos, mas sem explicações de cor por texto em todos.
- SVG gráfico tem `aria-label`, mas sem tabela alternativa ou dados textuais.
- Não há testes de navegação por teclado em formulários e gráficos.

#### Impacto

Usuários de leitor de tela podem não entender que cores representam domínio/precisa revisar. Tabela sem caption reduz contexto.

#### Recomendação

1. Adicionar `<caption>` à tabela e atributos `scope` nas th.
2. Fornecer dados textuais para gráficos, como lista de dia + contagem.
3. Garantir que todas as cores tenham rótulo textual equivalente.
4. Testar navegação por teclado no runner.
5. Adicionar teste axe-core.

---

### UX-04 — Layout pode ficar longo/repetitivo com catálogo grande

**Severidade: baixa. Tipo: escalabilidade de UI.**

#### Evidências

- 434 skills podem gerar listas longas em trilha e prática.
- `PracticeLauncher` cria selects com muitos itens e sem paginação/filtro.
- `TrailDetail` mostra todos os skills em um subject, sem limite/paginação.
- Sem busca por habilidade/disciplina.

#### Impacto

Navegação se torna cansativa e localização de habilidade pode ser difícil.

#### Recomendação

1. Adicionar busca por disciplina/tema/habilidade.
2. Agrupar por nível e permitir colapsar/expandir.
3. Evitar `<select>` com milhares de itens; usar combobox/searchable.
4. Considerar paginação ou filtros persistentes na trilha.

---

### UX-05 — Microcopy inconsistente de salvar/encerrar

**Severidade: baixa. Tipo: clareza.**

#### Evidências

- “Encerrar sem salvar” aparece em dois momentos do runner, mas tentativas já foram salvas.
- “O resultado foi salvo no histórico deste navegador” aparece apenas na sessão concluída.
- “Nada é enviado para uma conta” aparece só no launcher.

#### Impacto

Mensagens contraditórias podem gerar confusão sobre o que foi salvo.

#### Recomendação

1. Renomear botão para “Encerrar sessão”.
2. Mostrar mensagem persistente sobre armazenamento local.
3. Explicar que cada resposta é registrada imediatamente.

---

### UX-06 — Sem design tokens centralizados

**Severidade: baixa. Tipo: manutenibilidade de UI.**

#### Evidências

- Variáveis CSS existem em `globals.css`, mas cores de status também aparecem diretamente em `Dashboard.tsx` (`#2B50E6`, `#CBD4E3`, `#4A5873`, `#14213D`).
- Estilos inline recorrentes para espaçamento e margens em componentes.
- Estados de status (`low`, `hi`, `n`, `g`) são usados por convenção, não por contrato centralizado.

#### Impacto

Mudanças visuais precisam tocar vários componentes e podem gerar inconsistência.

#### Recomendação

1. Centralizar tokens para cores, espaçamento, tipografia e status.
2. Usar componentes de status/badge/chip.
3. Reduzir estilos inline repetitivos.

## 4. Roteiro de teste UX recomendado

1. Backend indisponível → usuário deve ver estado de erro claro.
2. Skill sem questões → usuário deve ver estado vazio claro.
3. Responder corretamente → deve ver explicação e histórico salvo.
4. Responder errado → deve ver resposta correta e explicação.
5. Encerrar no meio da sessão → deve explicar o que ficou salvo.
6. Navegar por teclado → deve alcançar alternativas, responder, próximo, finalizar.
7. Visualizar gráfico em leitor de tela → deve obter dados equivalentes.
8. Responsivo em 320px, 768px, 1200px.
9. Verificar contraste de chips/badges em modo claro.

## 5. Limitações

- Não houve navegação manual, Lighthouse, WCAG automatizado ou contraste medido por ferramenta nesta auditoria.
- Sem teste em dispositivos reais.
- Sem auditoria visual completa de cada componente.
- Apenas este relatório foi criado.

## 6. Conclusão

A interface já entrega um fluxo pedagógico claro e acessível para a v1. O maior risco agora é de estados ambíguos e escalabilidade da UI com catálogo maior. Prioridade: padronizar feedback, separar erro de vazio, melhorar acessibilidade de componentes complexos e introduzir busca/paginação antes de crescer o catálogo.
