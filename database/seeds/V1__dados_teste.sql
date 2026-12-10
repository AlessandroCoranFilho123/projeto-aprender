-- Aprender+ v1 — Dados de teste para desenvolvimento local
-- Insere um subject de Matematica/Fundamentos com skills, questoes e opcoes.
-- IDs UUID sao gerados deterministricamente a partir dos codigos de conteúdo.

DO $$
DECLARE
    v_subject_id UUID;
    v_skill_id UUID;
    v_question_id UUID;
    v_version_id UUID;
BEGIN
    -- 1. Content node: subject Fundamentos (mathematics)
    v_subject_id := gen_random_uuid();

    INSERT INTO content_node (id, parent_id, type, title, slug, discipline, order_index)
    VALUES (v_subject_id, NULL, 'subject', 'Fundamentos — números naturais e operações básicas',
            'fundamentos', 'mathematics', 1);

    -- 2. Skill: Números naturais e contagem
    v_skill_id := gen_random_uuid();
    INSERT INTO skill (id, content_node_id, code, name, description, order_index)
    VALUES (v_skill_id, v_subject_id, 'nat-numeros-naturais',
            'Números naturais e contagem',
            'Ler, escrever e ordenar números naturais; entender o sistema de numeração decimal.', 1);

    -- 3. Skill: Adição de um dígito
    INSERT INTO skill (id, content_node_id, code, name, description, order_index)
    VALUES (gen_random_uuid(), v_subject_id, 'nat-add-single-digit',
            'Adição de um dígito',
            'Somar números naturais de um dígito (até 9 + 9), usando contagem e decomposição.', 2);

    -- 4. Pré-requisito: adição depende de números naturais
    INSERT INTO skill_prerequisite (skill_id, prerequisite_skill_id)
    SELECT s.id, p.id
    FROM skill s, skill p
    WHERE s.code = 'nat-add-single-digit' AND p.code = 'nat-numeros-naturais';

    -- 5. Questão multiple_choice: Quanto é 4 + 3?
    v_question_id := gen_random_uuid();
    INSERT INTO question (id, skill_id, type, difficulty, slug)
    SELECT gen_random_uuid(), s.id, 'multiple_choice', 'easy', 'nat-add-001'
    FROM skill s WHERE s.code = 'nat-add-single-digit';

    -- 6. Versão 1 corrente da questão
    v_version_id := gen_random_uuid();
    INSERT INTO question_version (id, question_id, version_number, statement_md, answer_json, explanation_md, created_at, is_current)
    SELECT v_question_id, q.id, 1, 'Quanto é $4 + 3$?',
           '{"type":"exact_integer","value":"b"}',
           'Começando em 4 e somando 3 unidades, chegamos em 7: $4 + 3 = 7$.',
           CURRENT_TIMESTAMP, TRUE
    FROM question q WHERE q.slug = 'nat-add-001';

    -- 7. Opções da questão
    INSERT INTO question_option (id, question_version_id, option_id, text_md, is_correct, common_error)
    SELECT gen_random_uuid(), vv.id, 'a', '$6$', FALSE, 'contou um número a menos'
    FROM question_version vv WHERE vv.id = v_version_id;

    INSERT INTO question_option (id, question_version_id, option_id, text_md, is_correct, common_error)
    SELECT gen_random_uuid(), vv.id, 'b', '$7$', TRUE, NULL
    FROM question_version vv WHERE vv.id = v_version_id;

    INSERT INTO question_option (id, question_version_id, option_id, text_md, is_correct, common_error)
    SELECT gen_random_uuid(), vv.id, 'c', '$8$', FALSE, 'contou um número a mais'
    FROM question_version vv WHERE vv.id = v_version_id;

    INSERT INTO question_option (id, question_version_id, option_id, text_md, is_correct, common_error)
    SELECT gen_random_uuid(), vv.id, 'd', '$5$', FALSE, 'somou 1 em vez de 3'
    FROM question_version vv WHERE vv.id = v_version_id;

    -- 8. Questão true_false: 5 + 5 = 10
    v_question_id := gen_random_uuid();
    INSERT INTO question (id, skill_id, type, difficulty, slug)
    SELECT gen_random_uuid(), s.id, 'true_false', 'easy', 'nat-add-002'
    FROM skill s WHERE s.code = 'nat-add-single-digit';

    v_version_id := gen_random_uuid();
    INSERT INTO question_version (id, question_id, version_number, statement_md, answer_json, explanation_md, created_at, is_current)
    SELECT v_question_id, q.id, 1, 'A soma $5 + 5$ é igual a $10$.',
           '{"type":"boolean","value":true}',
           '$5 + 5 = 10$. A afirmação é verdadeira.',
           CURRENT_TIMESTAMP, TRUE
    FROM question q WHERE q.slug = 'nat-add-002';

    -- 9. Questão numeric: 6 + 2 = ?
    v_question_id := gen_random_uuid();
    INSERT INTO question (id, skill_id, type, difficulty, slug)
    SELECT gen_random_uuid(), s.id, 'numeric', 'easy', 'nat-add-003'
    FROM skill s WHERE s.code = 'nat-add-single-digit';

    v_version_id := gen_random_uuid();
    INSERT INTO question_version (id, question_id, version_number, statement_md, answer_json, explanation_md, created_at, is_current)
    SELECT v_question_id, q.id, 1, 'Qual é o resultado de $6 + 2$? (responda apenas com o número)',
           '{"type":"exact_integer","value":8}',
           'Começando em 6 e somando 2 unidades, chegamos em 8: $6 + 2 = 8$.',
           CURRENT_TIMESTAMP, TRUE
    FROM question q WHERE q.slug = 'nat-add-003';

    RAISE NOTICE 'Dados de teste inseridos com sucesso.';
END $$;