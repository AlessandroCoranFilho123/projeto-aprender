-- V2 — invariantes da Fase 4
-- Fonte: ADRs 0012, 0013, 0014, 0015 e 0021; handoff docs/auditorias/03-handoff-fases-4-e-6.md.
-- Regra: reparos automáticos apenas quando o valor correto é determinável; nos demais
-- casos a migração aborta com os registros problemáticos em vez de apagar conteúdo.

-- ---------------------------------------------------------------------------
-- 1. Versão corrente única (DB-01, ADR-0012)
-- ---------------------------------------------------------------------------

-- 1.1 Se houver mais de uma versão corrente, mantém a de maior version_number.
-- O desempate por created_at e id torna o reparo determinístico.
WITH ranked AS (
    SELECT id,
           row_number() OVER (
               PARTITION BY question_id
               ORDER BY version_number DESC, created_at DESC, id DESC
           ) AS rn
    FROM question_version
    WHERE is_current
)
UPDATE question_version qv
SET is_current = FALSE
FROM ranked r
WHERE qv.id = r.id
  AND r.rn > 1;

-- 1.2 Questão com versões e nenhuma corrente recebe a maior versão como corrente.
WITH candidates AS (
    SELECT qv.id,
           row_number() OVER (
               PARTITION BY qv.question_id
               ORDER BY qv.version_number DESC, qv.created_at DESC, qv.id DESC
           ) AS rn
    FROM question_version qv
    WHERE NOT EXISTS (
        SELECT 1
        FROM question_version current
        WHERE current.question_id = qv.question_id
          AND current.is_current
    )
)
UPDATE question_version qv
SET is_current = TRUE
FROM candidates c
WHERE qv.id = c.id
  AND c.rn = 1;

ALTER TABLE question_version
    ADD CONSTRAINT ck_question_version_number_positive
    CHECK (version_number > 0);

DROP INDEX IF EXISTS idx_qv_question_current;
CREATE UNIQUE INDEX uq_question_version_current
    ON question_version (question_id)
    WHERE is_current;

-- DB-08: timestamps com timezone. A conversão preserva o instante assumindo
-- que os valores antigos foram gravados no timezone da sessão do banco.
ALTER TABLE question_version
    ALTER COLUMN created_at TYPE TIMESTAMPTZ
    USING created_at AT TIME ZONE current_setting('TimeZone');

-- ---------------------------------------------------------------------------
-- 2. Skill primária explícita e relação com question_skill (ADR-0013)
-- ---------------------------------------------------------------------------

ALTER TABLE question RENAME COLUMN skill_id TO primary_skill_id;
ALTER TABLE question RENAME CONSTRAINT fk_question_skill TO fk_question_primary_skill;

-- 2.1 A skill primária precisa existir em question_skill antes da FK composta.
DO $$
DECLARE
    missing_count BIGINT;
    sample TEXT;
BEGIN
    SELECT count(*) INTO missing_count
    FROM question q
    WHERE NOT EXISTS (
        SELECT 1
        FROM question_skill qs
        WHERE qs.question_id = q.id
          AND qs.skill_id = q.primary_skill_id
    );

    IF missing_count > 0 THEN
        SELECT string_agg(id::text, ', ' ORDER BY id) INTO sample
        FROM (
            SELECT q.id
            FROM question q
            WHERE NOT EXISTS (
                SELECT 1
                FROM question_skill qs
                WHERE qs.question_id = q.id
                  AND qs.skill_id = q.primary_skill_id
            )
            ORDER BY q.id
            LIMIT 20
        ) missing;

        RAISE EXCEPTION
            'Fase 4: % questão(ões) com primary_skill_id fora de question_skill. Exemplos: %',
            missing_count, sample;
    END IF;
END
$$;

-- A FK composta é deferida para permitir que o importador insira a questão e
-- seus vínculos na mesma transação, em qualquer ordem.
ALTER TABLE question
    ADD CONSTRAINT fk_question_primary_skill_in_question_skill
    FOREIGN KEY (id, primary_skill_id)
    REFERENCES question_skill (question_id, skill_id)
    DEFERRABLE INITIALLY DEFERRED;

DROP INDEX IF EXISTS idx_question_skill;
CREATE INDEX idx_question_primary_skill
    ON question (primary_skill_id);
CREATE INDEX idx_question_skill_skill
    ON question_skill (skill_id, question_id);

-- 2.2 Unicidade lógica do slug da questão no catálogo global.
DO $$
DECLARE
    duplicate_count BIGINT;
    sample TEXT;
BEGIN
    SELECT count(*) INTO duplicate_count
    FROM (
        SELECT slug
        FROM question
        GROUP BY slug
        HAVING count(*) > 1
    ) duplicates;

    IF duplicate_count > 0 THEN
        SELECT string_agg(slug || ' (' || total || ')', ', ' ORDER BY slug) INTO sample
        FROM (
            SELECT slug, count(*) AS total
            FROM question
            GROUP BY slug
            HAVING count(*) > 1
            ORDER BY slug
            LIMIT 20
        ) d;

        RAISE EXCEPTION
            'Fase 4: % slug(s) de questão duplicado(s). Exemplos: %',
            duplicate_count, sample;
    END IF;
END
$$;

ALTER TABLE question
    ADD CONSTRAINT uq_question_slug UNIQUE (slug);

-- ---------------------------------------------------------------------------
-- 3. Uma lição por skill (ADR-0014)
-- ---------------------------------------------------------------------------

DO $$
DECLARE
    duplicate_count BIGINT;
    sample TEXT;
BEGIN
    SELECT count(*) INTO duplicate_count
    FROM (
        SELECT skill_id
        FROM lesson
        GROUP BY skill_id
        HAVING count(*) > 1
    ) duplicates;

    IF duplicate_count > 0 THEN
        SELECT string_agg(skill_id::text || ' (' || total || ')', ', ' ORDER BY skill_id) INTO sample
        FROM (
            SELECT skill_id, count(*) AS total
            FROM lesson
            GROUP BY skill_id
            HAVING count(*) > 1
            ORDER BY skill_id
            LIMIT 20
        ) d;

        RAISE EXCEPTION
            'Fase 4: % skill(s) com mais de uma lição. Exemplos: %',
            duplicate_count, sample;
    END IF;
END
$$;

DROP INDEX IF EXISTS idx_lesson_skill;
ALTER TABLE lesson
    ADD CONSTRAINT uq_lesson_skill UNIQUE (skill_id);
ALTER TABLE lesson
    ADD CONSTRAINT ck_lesson_order_index_non_negative
    CHECK (order_index >= 0);

-- ---------------------------------------------------------------------------
-- 4. Unicidade de subject em content_node (ADR-0021)
-- ---------------------------------------------------------------------------

DO $$
DECLARE
    duplicate_count BIGINT;
    sample TEXT;
BEGIN
    SELECT count(*) INTO duplicate_count
    FROM (
        SELECT discipline, slug
        FROM content_node
        WHERE type = 'subject'
        GROUP BY discipline, slug
        HAVING count(*) > 1
    ) duplicates;

    IF duplicate_count > 0 THEN
        SELECT string_agg(discipline || '::' || slug || ' (' || total || ')',
                          ', ' ORDER BY discipline, slug) INTO sample
        FROM (
            SELECT discipline, slug, count(*) AS total
            FROM content_node
            WHERE type = 'subject'
            GROUP BY discipline, slug
            HAVING count(*) > 1
            ORDER BY discipline, slug
            LIMIT 20
        ) d;

        RAISE EXCEPTION
            'Fase 4: % subject(s) duplicado(s) em content_node. Exemplos: %',
            duplicate_count, sample;
    END IF;
END
$$;

CREATE UNIQUE INDEX uq_content_node_subject_slug
    ON content_node (discipline, slug)
    WHERE type = 'subject';

-- ---------------------------------------------------------------------------
-- 5. Domínios fechados e order_index (ADR-0012, ADR-0021)
-- ---------------------------------------------------------------------------

DO $$
DECLARE
    invalid_count BIGINT;
    sample TEXT;
BEGIN
    SELECT count(*) INTO invalid_count
    FROM question
    WHERE type NOT IN ('multiple_choice', 'true_false', 'numeric')
       OR difficulty NOT IN ('easy', 'medium', 'hard');

    IF invalid_count > 0 THEN
        SELECT string_agg(id || ' (' || type || '/' || difficulty || ')',
                          ', ' ORDER BY id) INTO sample
        FROM (
            SELECT id, type, difficulty
            FROM question
            WHERE type NOT IN ('multiple_choice', 'true_false', 'numeric')
               OR difficulty NOT IN ('easy', 'medium', 'hard')
            ORDER BY id
            LIMIT 20
        ) d;

        RAISE EXCEPTION
            'Fase 4: % questão(ões) com type/difficulty fora do domínio. Exemplos: %',
            invalid_count, sample;
    END IF;
END
$$;

ALTER TABLE question
    ADD CONSTRAINT ck_question_type
    CHECK (type IN ('multiple_choice', 'true_false', 'numeric'));
ALTER TABLE question
    ADD CONSTRAINT ck_question_difficulty
    CHECK (difficulty IN ('easy', 'medium', 'hard'));

DO $$
DECLARE
    invalid_count BIGINT;
    sample TEXT;
BEGIN
    SELECT
        (SELECT count(*) FROM content_node WHERE order_index < 0)
        + (SELECT count(*) FROM skill WHERE order_index < 0)
        + (SELECT count(*) FROM lesson WHERE order_index < 0)
    INTO invalid_count;

    IF invalid_count > 0 THEN
        SELECT string_agg(item, ', ' ORDER BY item) INTO sample
        FROM (
            SELECT 'content_node:' || id AS item
            FROM content_node
            WHERE order_index < 0
            UNION ALL
            SELECT 'skill:' || id
            FROM skill
            WHERE order_index < 0
            UNION ALL
            SELECT 'lesson:' || id
            FROM lesson
            WHERE order_index < 0
            ORDER BY item
            LIMIT 20
        ) invalid;

        RAISE EXCEPTION
            'Fase 4: % registro(s) com order_index negativo. Exemplos: %',
            invalid_count, sample;
    END IF;
END
$$;

ALTER TABLE content_node
    ADD CONSTRAINT ck_content_node_order_index_non_negative
    CHECK (order_index >= 0);
ALTER TABLE skill
    ADD CONSTRAINT ck_skill_order_index_non_negative
    CHECK (order_index >= 0);

-- ---------------------------------------------------------------------------
-- 6. Publicação do catálogo (ADR-0015, ADR-0016)
-- ---------------------------------------------------------------------------

CREATE TABLE catalog_publication (
    id UUID PRIMARY KEY,
    status VARCHAR(20) NOT NULL,
    git_commit VARCHAR(64),
    content_checksum CHAR(64) NOT NULL,
    counts JSONB NOT NULL DEFAULT '{}'::jsonb,
    started_at TIMESTAMPTZ NOT NULL,
    finished_at TIMESTAMPTZ NOT NULL,
    error_message TEXT,
    CONSTRAINT ck_catalog_publication_status
        CHECK (status IN ('succeeded', 'failed')),
    CONSTRAINT ck_catalog_publication_times
        CHECK (finished_at >= started_at)
);

CREATE INDEX idx_catalog_publication_status
    ON catalog_publication (status, finished_at DESC);

-- ---------------------------------------------------------------------------
-- 7. Índices estruturais (DB-04)
-- ---------------------------------------------------------------------------

DROP INDEX IF EXISTS idx_skill_content_node;
CREATE INDEX idx_skill_content_node_order
    ON skill (content_node_id, order_index);
CREATE INDEX idx_content_node_discipline_type_order
    ON content_node (discipline, type, order_index);
