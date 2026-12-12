# ADR 0014 — Uma lição por skill na v1

- **Data:** 12/12/2026
- **Status:** Aceita
- **Decisores:** Projeto Aprender — Fase 3 da remediação das auditorias
- **Achados relacionados:** `ARQ-09`, `DB-05`

## Contexto

O schema e o DER permitem várias lições por skill, mas o importador grava sempre `lesson::<skillId>` e exclui as demais lições da mesma skill. O service busca uma lista e devolve somente o primeiro item. Além disso, um front matter com skill desconhecida pode cair em associação por posição, associando a teoria à skill errada sem erro.

A documentação promete uma capacidade que o importador e a API não sustentam. É preciso escolher uma cardinalidade e aplicá-la de ponta a ponta.

## Decisão

- Na v1 existe **no máximo uma lição por skill**: `UNIQUE(skill_id)` na tabela `lesson`, criado na Fase 4 após verificar e corrigir eventuais duplicidades existentes.
- O front matter `skill:` é obrigatório e precisa referenciar uma skill existente no catálogo global. Front matter ausente, vazio ou desconhecido é erro de validação.
- O fallback posicional é removido. Nenhuma lição é associada por ordem de arquivo ou de skill.
- Duas lições para a mesma skill no snapshot falham a validação com os dois caminhos de arquivo na mensagem.
- O UUID da lição continua determinístico (`lesson::<skillCode>`), preservando os IDs existentes.
- O importador reconcilia a lição da skill: cria ou atualiza a lição declarada e remove a lição daquela skill que não existe mais no snapshot.
- A API devolve exatamente uma lição por skill. Skill sem lição retorna 404 tipado, não uma lição sintética.
- Múltiplas lições por skill ficam para uma ADR futura. Se forem necessárias, exigirão IDs próprios estáveis, listagem/rotas e remoção da constraint de unicidade; não serão simuladas por ordem.

## Alternativas consideradas

| Alternativa | Prós | Contras | Por que não |
|---|---|---|---|
| Múltiplas lições com IDs próprios | Modelo mais rico | Exige rotas, ordenação, importação e UI novos; o conteúdo atual não usa | Adiado até haver requisito real |
| Manter o schema permissivo e o comportamento atual | Nenhuma migração | Duas lições se sobrescrevem e a documentação continua falsa | Não fecha o invariante |
| Associar por posição quando o front matter falha | “Funciona” em casos simples | Pode ligar teoria à skill errada silenciosamente | Rejeitado |
| Lição opcional por skill | Permite skills sem teoria | Já é o estado atual quando não há arquivo; não muda a cardinalidade | Compatível com a decisão |

## Consequências

- O catálogo fica com uma relação 1:1 entre skill e lição, refletida no schema, no importador, na API e na documentação.
- Autores precisam declarar `skill:` corretamente; erros deixam de ser silenciosos.
- A constraint `UNIQUE(skill_id)` também serve como índice para a busca da lição.
- Uma futura necessidade de múltiplas lições será uma mudança estrutural explícita, não um efeito colateral da ordem dos arquivos.

## Critério de aceite

1. Duas lições para a mesma skill falham a importação e apontam os dois arquivos.
2. Lição com `skill:` ausente ou desconhecida falha a validação.
3. O banco rejeita uma segunda lição para a mesma skill.
4. O `GET` de lição devolve exatamente a lição da skill; skill sem lição retorna 404 tipado.
5. Nenhuma lição é associada por posição em qualquer cenário de erro.
