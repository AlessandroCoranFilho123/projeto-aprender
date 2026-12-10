# Pedagogia — projeto-aprender

Métodos de aprendizagem implementados como comportamento do sistema, não apenas como texto. Documentação em português (pt-BR); não afirmamos "comprovado cientificamente" sem citar fonte.

Referência de partida: **Dunlosky, Rawson, Marsh, Nathan & Willingham (2013), "Improving Students' Learning With Effective Learning Techniques"**, _Psychological Science in the Public Interest_.

---

## 1. Métodos implementados na v1

| Método | Papel no produto | Nível de evidência | Observação |
|---|---|---|---|
| **Prática de recuperação (active recall)** | Exercícios antes de reler a teoria; o aluno tenta responder sem consultar. | Forte | O sistema coloca questões após exemplos resolvidos, forçando a recuperação da memória. |
| **Repetição espaçada** | Fila de revisão com `review_state` por usuário e item (futuro, fase 4). Começar com **SM-2**; avaliar FSRS depois. | Forte | Ainda não implementado na v1 (sem login). Modelo preparado para comportar SM-2 e FSRS. |
| **Exemplos resolvidos** | Exemplos apresentados antes dos exercícios, com retirada gradual de apoio. | Boa | Reduz carga cognitiva do iniciante; efeito de reversão de expertise para quem já domina. |
| **Intercalação** | Listas de revisão mistas entre habilidades relacionadas. | Razoável | Iniciante precisa de blocos primeiro; a intercalação vem após domínio inicial. |
| **Autoexplicação / Feynman** | Campo opcional "explique com suas palavras" (não corrigido automaticamente). | Pouca/específica | Apoio à autoexplicação; não vira gatekeeper de progresso. |
| **Prática deliberada** | Recomendar questões na habilidade mais fraca. | Interpretação escolar | Baseada em desempenho; ainda não implementado na v1. |

---

## 2. Como cada método entra no sistema (v1 vs futuro)

- **v1 (sem login):** prática de recuperação via exercícios após exemplos; exemplos resolvidos com KaTeX; ordem natural de dificuldade (fácil → médio → difícil).
- **Fase 4 (futuro, com login):** `review_state` com SM-2, fila de revisão de erradas/vencidas, recomendações por habilidade fraca.

---

## 3. Conteúdo matemático

Todo texto matemático (teoria, enunciados, alternativas, explicações) é **Markdown com LaTeX**, renderizado com **KaTeX** no frontend. Isso foi definido antes de qualquer conteúdo ser escrito.

---

## 4. Questões e gabaritos

- Nenhum conteúdo matemático é inventado: todo gabarito e explicação deve ser verificável.
- Ao gerar questões, a resolução é mostrada para revisão humana.
- Correção sempre no servidor; o gabarito nunca é enviado ao frontend antes da tentativa.

---

## 5. Referências

- Dunlosky, J., Rawson, K. A., Marsh, E. J., Nathan, M. J., & Willingham, D. T. (2013). Improving Students' Learning With Effective Learning Techniques: Promising Directions From Cognitive and Educational Psychology. _Psychological Science in the Public Interest_, 14(1), 4–58.
- Pashler, H., Bain, P. M., Bottge, B. A., Graesser, A., Koedinger, K., McDaniel, M., & Metcalfe, J. (2007). Organizing Instruction and Study to Improve Student Learning. _IES Practice Guide_.
- SuperMemo (Piotr Wozniak). SM-2 algorithm for spaced repetition.
