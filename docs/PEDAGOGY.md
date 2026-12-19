# Pedagogia — projeto-aprender

Métodos de aprendizagem implementados como comportamento do sistema, não apenas como texto. Documentação em português (pt-BR); não afirmamos "comprovado cientificamente" sem citar fonte.

Referência de partida: **Dunlosky, Rawson, Marsh, Nathan & Willingham (2013), "Improving Students' Learning With Effective Learning Techniques"**, _Psychological Science in the Public Interest_.

---

## 1. Métodos e estado real

| Método | Papel no produto | Evidência | Estado na v1 |
|---|---|---|---|
| **Prática de recuperação (active recall)** | Responder questões após estudar, sem consultar a resposta. | Forte | **Implementado**: prática por skill, correção no servidor e explicação após a tentativa. |
| **Repetição espaçada** | Revisar itens errados/vencidos em intervalos crescentes (SM-2; avaliar FSRS depois). | Forte | **Não implementado**: depende de login e de `review_state`; a antiga rota placeholder `/revisao` foi removida em 18/12/2026. |
| **Exemplos resolvidos** | Teoria e exemplos passo a passo antes dos exercícios. | Boa | **Implementado** no conteúdo das lições, com KaTeX. |
| **Intercalação** | Misturar habilidades relacionadas nas sessões. | Razoável | **Parcial**: a sessão amostra questões da skill escolhida; não há fila intercalada entre skills. |
| **Autoexplicação / Feynman** | Campo opcional "explique com suas palavras". | Pouca/específica | **Não implementado**. |
| **Prática deliberada** | Priorizar a habilidade mais fraca. | Interpretação escolar | **Parcial**: o painel mostra skills fracas e pré-requisitos fracos; não há recomendação automática de sessão. |
| **Feedback corretivo** | Mostrar acerto/erro, resposta correta e explicação. | Forte | **Implementado** após cada tentativa. |

---

## 2. Como o fluxo funciona hoje

1. O aluno escolhe disciplina → tema → habilidade na trilha.
2. Lê a lição (Markdown + LaTeX) com teoria e exemplos resolvidos.
3. Inicia uma sessão de prática com dificuldade e quantidade (1–50).
4. O servidor amostra questões **sem gabarito** e devolve a versão exibida.
5. O aluno responde; o servidor corrige e devolve `correct`, `correctAnswer`, `explanation` e a versão.
6. O frontend registra a tentativa no `localStorage` e atualiza o painel:
   - **Dominado**: ≥ 2 tentativas e ≥ 75% de acerto;
   - **Em andamento**: ≥ 45% de acerto;
   - **Revisar**: < 45%;
   - **Base fraca**: pré-requisito com tentativas e acerto < 50%.
7. Ao final, a sessão é registrada no histórico local.

O servidor não recebe o histórico; ele apenas corrige a resposta enviada. Limpar os dados do site apaga o progresso.

---

## 3. O que ainda não existe

- **Revisão espaçada (SM-2/FSRS):** exige usuário, item de revisão e persistência; hoje o progresso é local e não há fila de revisão.
- **Recomendação automática:** o painel destaca pontos fracos, mas não monta uma sessão personalizada.
- **Intercalação entre skills:** a sessão é sempre de uma skill; listas mistas ficam para quando houver mais questões.
- **Autoexplicação:** não há campo de resposta aberta nem avaliação.
- **Metacognição explícita:** não há solicitação de confiança antes da resposta.

Essas lacunas estão registradas no [`ROADMAP.md`](ROADMAP.md). Qualquer implementação que envolva conta e dados pessoais exige ADR e revisão de segurança/LGPD.

---

## 4. Conteúdo matemático

Todo texto matemático (teoria, enunciados, alternativas, explicações) é **Markdown com LaTeX**, renderizado com **KaTeX** no frontend. O renderer é próprio, sem HTML bruto; KaTeX usa `trust: false`.

Regras editoriais:

- Nenhum conteúdo matemático é inventado: todo gabarito e explicação deve ser verificável.
- A resolução é mostrada para revisão humana antes de publicar.
- A correção é sempre no servidor; o gabarito nunca é enviado antes da tentativa.
- Respostas numéricas aceitam fração não simplificada (`2/4` = `1/2`), vírgula decimal brasileira e tolerância de `1e-9`.

A lacuna atual é de **quantidade de questões**, não de formato: 370 questões em 37 das 434 habilidades — Fundamentos (160), Frações (110) e Porcentagem (100), com 10 questões por habilidade nesses temas; os demais temas ainda não têm questões (meta de 10 por habilidade; o validador emite aviso, FUN-01).

---

## 5. Referências

- Dunlosky, J., Rawson, K. A., Marsh, E. J., Nathan, M. J., & Willingham, D. T. (2013). Improving Students' Learning With Effective Learning Techniques: Promising Directions From Cognitive and Educational Psychology. _Psychological Science in the Public Interest_, 14(1), 4–58.
- Pashler, H., Bain, P. M., Bottge, B. A., Graesser, A., Koedinger, K., McDaniel, M., & Metcalfe, J. (2007). Organizing Instruction and Study to Improve Student Learning. _IES Practice Guide_.
- SuperMemo (Piotr Wozniak). SM-2 algorithm for spaced repetition.
