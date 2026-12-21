# Objetivos de conteúdo — disciplinas para ENEM, vestibulares e concursos

Backlog de disciplinas a cobrir, registrado para não perder de vista. A ordem segue as **áreas oficiais do ENEM** e, em seguida, os blocos comuns e específicos de concursos públicos.

Legenda de status:

- ✅ **Coberto** — já existe disciplina em `content/` (contagem de temas em 21/12/2026: 149 temas e 1.845 habilidades no total).
- ⬜ **Planejado** — disciplina nova a criar; entrada pelo processo do [ADR-0021](adr/0021-disciplinas-e-idiomas.md) (§5) e pela política de profundidade de [`CONTENT.md`](CONTENT.md) (§4.6).

Itens ⬜ são planejamento, não estado implementado (regra 1 de [`README.md`](README.md)).

---

## 1. ENEM — Área 1: Linguagens e suas Tecnologias

| Disciplina | Status | Observações |
|---|---|---|
| Língua Portuguesa | ✅ `portuguese` (34 temas) | Interpretação, gramática, literatura, redação e linguística já cobertas |
| Literatura | ✅ **já está dentro de `portuguese`** | Não criar disciplina nova: `literatura-classica`, `literatura-brasileira-avancada`, `literatura-moderna`, `literatura-portuguesa`, `generos-e-movimentos-literarios`, `teoria-literaria`, `teoria-literatura-critica`, `literaturas-africanas-e-diasporicas`, `literaturas-comparadas-traducao`, `metrica-e-versificacao` |
| Língua Estrangeira — Inglês | ⬜ Planejado | Requer revisão do [ADR-0021](adr/0021-disciplinas-e-idiomas.md) §4 (v1 é monolíngue em PT-BR) antes de criar |
| Língua Estrangeira — Espanhol | ⬜ Planejado | Mesma observação do inglês |
| Artes | ⬜ Planejado | ENEM: artes visuais, dança, música, teatro |
| Educação Física | ⬜ Planejado | ENEM: corpo, saúde, lazer e desempenho |

## 2. ENEM — Área 2: Matemática e suas Tecnologias

| Disciplina | Status | Observações |
|---|---|---|
| Matemática | ✅ `mathematics` (34 temas) | Básica a avançada, incluindo estatística, probabilidade e combinatória |

## 3. ENEM — Área 3: Ciências da Natureza

| Disciplina | Status | Observações |
|---|---|---|
| Física | ✅ `physics` (34 temas) | Inclui astronomia (`astronomia-e-ceu`) |
| Química | ✅ `chemistry` (34 temas) | Inclui bioquímica e radioatividade |
| Biologia | ✅ `biology` (6 temas; 36 habilidades) | `citologia`, `genetica`, `evolucao`, `ecologia`, `fisiologia-humana`, `diversidade-biologica` (botânica e zoologia). Fronteira respeitada: bioquímica permanece em `chemistry/bioquimica` |

## 4. ENEM — Área 4: Ciências Humanas

| Disciplina | Status | Observações |
|---|---|---|
| História | ✅ `history` (7 temas; 42 habilidades) | `pre-historia-antiguidade`, `idade-media`, `expansao-maritima-absolutismo`, `iluminismo-revolucoes`, `brasil-colonia`, `brasil-imperio`, `brasil-republica` — geral, do Brasil e contemporânea |
| Geografia | ⬜ Planejado | Física, humana, econômica e geopolítica |
| Filosofia | ⬜ Planejado | Ética, política, metafísica, epistemologia |
| Sociologia | ⬜ Planejado | Teoria social, trabalho, cultura, movimento sociais |

## 5. Concursos públicos — conhecimentos básicos

| Disciplina | Status | Observações |
|---|---|---|
| Língua Portuguesa | ✅ `portuguese` | Mesmo catálogo do ENEM |
| Raciocínio Lógico-Matemático (RLM) | ✅ parcial | `mathematics/logica-matematica`, `matematica-financeira`, `porcentagem`, `razao-e-proporcao` |
| Informática | ⬜ Planejado | Escritório, rede, segurança, nuvem |
| Atualidades | ⬜ Planejado | Conteúdo com validade limitada; exige política de manutenção/revisão periódica |
| Ética no Serviço Público | ⬜ Planejado | Comum a praticamente todos os editais |

## 6. Concursos públicos — conhecimentos específicos (por cargo)

Todas ⬜ planejadas; a priorização depende de qual público o produto quer atender.

| Disciplina | Status |
|---|---|
| Direito Constitucional | ⬜ Planejado |
| Direito Administrativo | ⬜ Planejado |
| Direito Civil | ⬜ Planejado |
| Direito Penal | ⬜ Planejado |
| Direito Processual Civil | ⬜ Planejado |
| Direito do Trabalho e Processo do Trabalho | ⬜ Planejado |
| Direito Previdenciário | ⬜ Planejado |
| Contabilidade (Geral, Pública e de Custos) | ⬜ Planejado |
| Administração (Geral, Pública, de Pessoas e de Materiais) | ⬜ Planejado |
| Administração Financeira e Orçamentária (AFO) | ⬜ Planejado |
| Auditoria e Controle | ⬜ Planejado |
| Economia | ⬜ Planejado |
| Tecnologia da Informação | ⬜ Planejado |

---

## 7. Checagem de repetição de temas (21/12/2026)

Verificação feita antes de fechar esta lista, para não criar disciplina/tema duplicado:

| Tema candidato | Situação | Onde já está |
|---|---|---|
| Literatura | **Não criar** | 10 temas dentro de `portuguese` (lista na seção 1) |
| Gramática (morfologia, sintaxe, concordância, verbos) | **Não criar** | `portuguese/morfologia-*`, `sintaxe-*`, `verbos-tempos-modos-vozes`, `concordancia-e-regencia` |
| Interpretação de texto | **Não criar** | `portuguese/leitura-e-interpretacao`, `tipos-e-generos-textuais` |
| Redação (ENEM/discursiva) | **Não criar** | `portuguese/producao-textual-e-redacao` |
| Figuras de linguagem / estilo | **Não criar** | `portuguese/figuras-de-linguagem-e-estilo`, `estilistica-retorica` |
| RLM / lógica para concursos | **Não criar** | `mathematics/logica-matematica` e correlatos |
| Astronomia | **Não criar** | `physics/astronomia-e-ceu` |
| Radioatividade | **Não criar** | `chemistry/radioatividade` (e `physics/fisica-nuclear-e-particulas` para a ótica física) |
| Bioquímica | **Não criar** | `chemistry/bioquimica` |

Fronteiras a respeitar ao criar as disciplinas novas:

- **Biologia** não reimplementa bioquímica (já em Química) nem física (já em Física); cobre citologia, genética, evolução, ecologia, fisiologia, botânica e zoologia.
- **Geografia** não reimplementa astronomia/cosmologia (já em Física); cobre cartografia, geografia física, humana, econômica e geopolítica.
- **História, Filosofia e Sociologia** não têm sobreposição com o catálogo atual.
- IDs de skills e questões das disciplinas novas usam prefixos próprios para colisão global (ADR-0021 §2).