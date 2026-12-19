# Specs de trilha completa (`depth-specs`)

Cada arquivo `depth-specs/<disciplina>/<tema>.mjs` descreve um tema novo da
trilha. `tools/content-generator/depth-build.mjs` transforma o spec em:

- `content/<disciplina>/<tema>/skills.yml`;
- uma lição Markdown por skill em `lessons/` (sem H1 e sem seções de
  meta-instrução);
- `questions/questoes.yml` com exatamente **10 questões por skill**
  (`<skill>-g01` … `<skill>-g10`), geradas de forma determinística.

O construtor só grava em diretórios novos (ou já gerados por ele — marcador
`# gerado por tools/content-generator/depth-build.mjs`). Temas curados
manualmente nunca são sobrescritos.

## Contrato do spec

```js
export default {
  discipline: 'physics',
  subject: 'mecanica-analitica',
  orderIndex: 23, // único na disciplina
  title: 'Mecânica analítica — ...',
  description: 'Trilha completa de ..., do básico ao avançado.',
  context: 'Frase curta de contextualização usada no início das lições.', // opcional
  resources: [
    { title: 'Wikipédia — Mecânica analítica', url: 'https://pt.wikipedia.org/wiki/Mec%C3%A2nica_anal%C3%ADtica', kind: 'article' },
  ],
  skills: [
    {
      id: 'fis-mecanica-analitica-coordenadas-generalizadas', // único GLOBAL, kebab-case, prefixo fis-/qui-/por-
      name: 'Coordenadas generalizadas',
      description: 'Uma frase curta com o que o estudante deve ser capaz de fazer.',
      order: 301, // 101–199 básico; 201–299 intermediário; 301+ avançado
      prerequisites: [], // apenas ids existentes; prefira ids do próprio tema
      concepts: [
        // [conceito, definição correta, erro comum]
        ['Coordenadas generalizadas', 'variáveis independentes que descrevem a configuração do sistema', 'coordenadas cartesianas fixas que não admitem vínculos'],
        ['Graus de liberdade', 'número de coordenadas independentes que descrevem a configuração', 'número total de partículas do sistema, mesmo com vínculos'],
        ['Vínculo holonômico', 'restrição que pode ser escrita como equação entre coordenadas e tempo', 'restrição que depende apenas das velocidades generalizadas'],
      ],
      formulas: ['$L = T - V$'], // opcional
      apps: ({ randint, decimal }) => [ // opcional: 0 a 10 questões extras (mc/tf/numeric)
        // { type: 'numeric', statement: '...', value: <calculado>, explanation: '...' },
        // { type: 'mc', statement: '...', correct: '...', wrong: ['...', '...', '...'], explanation: '...' },
        // { type: 'tf', statement: '...', answer: true, explanation: '...' },
      ], // ou um array fixo; também pode ser omitido
    },
  ],
};
```

## Como as questões são geradas

Cada linha de `concepts` rende até 4 questões conceituais:

1. múltipla escolha direta — “Em relação a `<conceito>`, qual afirmação está
   correta?” (definição correta + erro comum + definições de outros conceitos);
2. verdadeiro/falso verdadeira — “`<conceito>`: `<definição correta>`.”;
3. múltipla escolha inversa — “Qual conceito corresponde à descrição:
   `<definição correta>`?”;
4. verdadeiro/falso falsa — “`<conceito>`: `<erro comum>`.”.

O gerador usa as aplicações (`apps`) primeiro e completa até 10 com as
questões conceituais. Sem `apps`, saem 10 questões conceituais (2 conceitos
completos + as 2 primeiras do 3º). Com 2 aplicações, saem 2 aplicações + 8
conceituais. Não é preciso escrever 10 questões à mão.

## Regras editoriais

- **Aplicações autorais:** cada skill precisa de pelo menos **2 apps** (questões próprias, específicas da skill); skills com `formulas` precisam de **3**, sendo ao menos uma numérica. O `depth-build` recusa gerar abaixo disso.
- **Enunciados únicos no catálogo:** nenhuma questão pode repetir o enunciado de outra skill ou tema. O `analyze-questions` trata duplicata como erro e `node tools/quality/duplicates.mjs --subject <slug>` lista os pares de um subject. Os templates conceituais usam o termo e a definição no enunciado, então conceitos repetidos entre skills geram duplicata: diferencie o termo/definição (mais específico ao nível da skill) ou troque por uma app autoral.
- **3 conceitos no mínimo por skill**, cada um com termo, definição correta e
  erro comum. A definição correta e o erro comum devem ser distintos e
  específicos (nada de “é importante”, “depende do caso”).
- Sem ponto final no fim de definições/erros (o gerador acrescenta a
  pontuação). Aspas duplas dentro do texto são escapadas automaticamente, mas
  prefira aspas simples ou a palavra “chamado”.
- `id` de skill único no catálogo global. Use prefixos `fis-`, `qui-` ou `por-`
  e nunca reutilize um id existente.
- `order` dentro da faixa do nível: 101–199 básico, 201–299 intermediário,
  301+ avançado. O nível da skill e a dificuldade das questões derivam dele.
- `prerequisites`: apenas ids existentes. Para evitar erro, use `[]` na
  primeira skill do tema e o id da skill anterior nas demais.
- `resources`: ao menos um recurso externo; use links reais (Wikipédia em
  português, Brasil Escola, Toda Matéria etc.), com `kind: 'article'`, e URLs
  únicas dentro do tema. Não invente ids de vídeos do YouTube.
- `apps` numéricas devem **calcular** o gabarito (nunca digitar o valor à mão
  quando puder derivar dos operandos) e a explicação deve mostrar a conta.
  Para decimais use `decimal(valor)` (vírgula); para inteiros use `value`
  inteiro; para fração use string `"3/4"`. Sempre inclua “responda apenas com o
  número” ou deixe o gerador acrescentar (ele acrescenta se não houver
  “responda”).
- Em `apps` de múltipla escolha, `wrong` deve ter exatamente 3 distratores
  distintos entre si e do gabarito, plausíveis e sem ambiguidade.
- Markdown/LaTeX: use fórmulas simples e válidas no KaTeX (`$F = m a$`,
  `$\Delta s = v_0 t + \frac{1}{2} a t^2$`). Evite macros customizadas,
  `\href`, `\url`, `\text{...}` com acentos e cifrão literal sem escape
  (`R\$ 10`). Texto em português do Brasil.

## Comandos

```sh
# gerar um tema específico
node tools/content-generator/depth-build.mjs --subject physics/mecanica-analitica
# gerar uma disciplina inteira
node tools/content-generator/depth-build.mjs --disc physics
# conferir se content/ está em dia com os specs
node tools/content-generator/depth-build.mjs --check
```
