-- Espelho do schema V2 do backend para os testes do importador.
-- A fonte de verdade permanece backend/src/main/resources/db/migration.
-- Mantenha este arquivo alinhado à migração mais recente.

CREATE TABLE content_node (
    id UUID PRIMARY KEY,
    parent_id UUID,
    type VARCHAR(50) NOT NULL,
    title VARCHAR(200) NOT NULL,
    slug VARCHAR(200) NOT NULL,
    discipline VARCHAR(50) NOT NULL,
    order_index INT NOT NULL DEFAULT 0,
    CONSTRAINT fk_content_node_parent FOREIGN KEY (parent_id) REFERENCES content_node(id),
    CONSTRAINT ck_content_node_order_index_non_negative CHECK (order_index >= 0)
);

CREATE UNIQUE INDEX uq_content_node_subject_slug
    ON content_node (discipline, slug)
    WHERE type = 'subject';

CREATE TABLE subject_resource (
    id UUID PRIMARY KEY,
    content_node_id UUID NOT NULL,
    title VARCHAR(200) NOT NULL,
    url VARCHAR(500) NOT NULL,
    kind VARCHAR(20) NOT NULL,
    order_index INT NOT NULL DEFAULT 0,
    CONSTRAINT fk_subject_resource_content_node
        FOREIGN KEY (content_node_id) REFERENCES content_node(id),
    CONSTRAINT uq_subject_resource_url UNIQUE (content_node_id, url),
    CONSTRAINT ck_subject_resource_kind CHECK (kind IN ('video', 'article')),
    CONSTRAINT ck_subject_resource_order_index_non_negative CHECK (order_index >= 0)
);

CREATE INDEX idx_subject_resource_content_node
    ON subject_resource (content_node_id, order_index);

CREATE TABLE skill (
    id UUID PRIMARY KEY,
    content_node_id UUID NOT NULL,
    code VARCHAR(200) NOT NULL UNIQUE,
    name VARCHAR(200) NOT NULL,
    description TEXT,
    order_index INT NOT NULL DEFAULT 0,
    CONSTRAINT fk_skill_content_node FOREIGN KEY (content_node_id) REFERENCES content_node(id),
    CONSTRAINT ck_skill_order_index_non_negative CHECK (order_index >= 0)
);

CREATE TABLE skill_prerequisite (
    skill_id UUID NOT NULL,
    prerequisite_skill_id UUID NOT NULL,
    PRIMARY KEY (skill_id, prerequisite_skill_id),
    CONSTRAINT fk_sp_skill FOREIGN KEY (skill_id) REFERENCES skill(id),
    CONSTRAINT fk_sp_prerequisite FOREIGN KEY (prerequisite_skill_id) REFERENCES skill(id)
);

CREATE TABLE lesson (
    id UUID PRIMARY KEY,
    skill_id UUID NOT NULL,
    title VARCHAR(200) NOT NULL,
    content_markdown TEXT NOT NULL,
    order_index INT NOT NULL DEFAULT 0,
    CONSTRAINT fk_lesson_skill FOREIGN KEY (skill_id) REFERENCES skill(id),
    CONSTRAINT uq_lesson_skill UNIQUE (skill_id),
    CONSTRAINT ck_lesson_order_index_non_negative CHECK (order_index >= 0)
);

CREATE TABLE question (
    id UUID PRIMARY KEY,
    primary_skill_id UUID NOT NULL,
    type VARCHAR(30) NOT NULL,
    difficulty VARCHAR(20) NOT NULL,
    slug VARCHAR(200) NOT NULL,
    CONSTRAINT fk_question_primary_skill FOREIGN KEY (primary_skill_id) REFERENCES skill(id),
    CONSTRAINT uq_question_slug UNIQUE (slug),
    CONSTRAINT ck_question_type CHECK (type IN ('multiple_choice', 'true_false', 'numeric')),
    CONSTRAINT ck_question_difficulty CHECK (difficulty IN ('easy', 'medium', 'hard'))
);

CREATE TABLE question_version (
    id UUID PRIMARY KEY,
    question_id UUID NOT NULL,
    version_number INT NOT NULL DEFAULT 1,
    statement_md TEXT NOT NULL,
    answer_json JSONB NOT NULL,
    explanation_md TEXT NOT NULL,
    created_at TIMESTAMPTZ NOT NULL DEFAULT CURRENT_TIMESTAMP,
    is_current BOOLEAN NOT NULL DEFAULT FALSE,
    CONSTRAINT fk_qv_question FOREIGN KEY (question_id) REFERENCES question(id),
    CONSTRAINT uq_question_version UNIQUE (question_id, version_number),
    CONSTRAINT ck_question_version_number_positive CHECK (version_number > 0)
);

CREATE UNIQUE INDEX uq_question_version_current
    ON question_version (question_id)
    WHERE is_current;

CREATE TABLE question_option (
    id UUID PRIMARY KEY,
    question_version_id UUID NOT NULL,
    option_id VARCHAR(10) NOT NULL,
    text_md TEXT NOT NULL,
    is_correct BOOLEAN NOT NULL DEFAULT FALSE,
    common_error TEXT,
    CONSTRAINT fk_qo_question_version FOREIGN KEY (question_version_id) REFERENCES question_version(id),
    CONSTRAINT uq_question_version_option UNIQUE (question_version_id, option_id)
);

CREATE TABLE question_skill (
    question_id UUID NOT NULL,
    skill_id UUID NOT NULL,
    PRIMARY KEY (question_id, skill_id),
    CONSTRAINT fk_qs_question FOREIGN KEY (question_id) REFERENCES question(id),
    CONSTRAINT fk_qs_skill FOREIGN KEY (skill_id) REFERENCES skill(id)
);

ALTER TABLE question
    ADD CONSTRAINT fk_question_primary_skill_in_question_skill
    FOREIGN KEY (id, primary_skill_id)
    REFERENCES question_skill (question_id, skill_id)
    DEFERRABLE INITIALLY DEFERRED;

CREATE TABLE catalog_publication (
    id UUID PRIMARY KEY,
    status VARCHAR(20) NOT NULL,
    git_commit VARCHAR(64),
    content_checksum CHAR(64) NOT NULL,
    counts JSONB NOT NULL DEFAULT '{}'::jsonb,
    started_at TIMESTAMPTZ NOT NULL,
    finished_at TIMESTAMPTZ NOT NULL,
    error_message TEXT,
    CONSTRAINT ck_catalog_publication_status CHECK (status IN ('succeeded', 'failed')),
    CONSTRAINT ck_catalog_publication_times CHECK (finished_at >= started_at)
);

CREATE INDEX idx_content_node_discipline_type_order
    ON content_node (discipline, type, order_index);
CREATE INDEX idx_skill_content_node_order
    ON skill (content_node_id, order_index);
CREATE INDEX idx_question_primary_skill
    ON question (primary_skill_id);
CREATE INDEX idx_question_skill_skill
    ON question_skill (skill_id, question_id);
CREATE INDEX idx_qo_version
    ON question_option (question_version_id);
CREATE INDEX idx_catalog_publication_status
    ON catalog_publication (status, finished_at DESC);
