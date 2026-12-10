-- Aprender+ v1 — Esquema inicial de conteúdo
-- Fonte: docs/DATABASE.md (DER)

CREATE TABLE content_node (
    id UUID PRIMARY KEY,
    parent_id UUID,
    type VARCHAR(50) NOT NULL,        -- subject, topic, module, subtopic
    title VARCHAR(200) NOT NULL,
    slug VARCHAR(200) NOT NULL,
    discipline VARCHAR(50) NOT NULL,  -- mathematics, portuguese, ...
    order_index INT NOT NULL DEFAULT 0,
    CONSTRAINT fk_content_node_parent FOREIGN KEY (parent_id) REFERENCES content_node(id)
);

CREATE TABLE skill (
    id UUID PRIMARY KEY,
    content_node_id UUID NOT NULL,
    code VARCHAR(50) NOT NULL UNIQUE, -- ex.: nat-add-single-digit
    name VARCHAR(200) NOT NULL,
    description TEXT,
    order_index INT NOT NULL DEFAULT 0,
    CONSTRAINT fk_skill_content_node FOREIGN KEY (content_node_id) REFERENCES content_node(id)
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
    content_markdown TEXT NOT NULL,   -- Markdown + LaTeX
    order_index INT NOT NULL DEFAULT 0,
    CONSTRAINT fk_lesson_skill FOREIGN KEY (skill_id) REFERENCES skill(id)
);

CREATE TABLE question (
    id UUID PRIMARY KEY,
    skill_id UUID NOT NULL,
    type VARCHAR(30) NOT NULL,        -- multiple_choice, true_false, numeric
    difficulty VARCHAR(20) NOT NULL,  -- easy, medium, hard
    slug VARCHAR(200) NOT NULL,
    CONSTRAINT fk_question_skill FOREIGN KEY (skill_id) REFERENCES skill(id)
);

CREATE TABLE question_version (
    id UUID PRIMARY KEY,
    question_id UUID NOT NULL,
    version_number INT NOT NULL DEFAULT 1,
    statement_md TEXT NOT NULL,       -- Markdown + LaTeX
    answer_json JSONB NOT NULL,       -- gabarito estruturado
    explanation_md TEXT NOT NULL,     -- resolução passo a passo
    created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
    is_current BOOLEAN NOT NULL DEFAULT FALSE,
    CONSTRAINT fk_qv_question FOREIGN KEY (question_id) REFERENCES question(id),
    CONSTRAINT uq_question_version UNIQUE (question_id, version_number)
);

CREATE TABLE question_option (
    id UUID PRIMARY KEY,
    question_version_id UUID NOT NULL,
    option_id VARCHAR(10) NOT NULL,   -- a, b, c, d
    text_md TEXT NOT NULL,            -- Markdown + LaTeX
    is_correct BOOLEAN NOT NULL DEFAULT FALSE,
    common_error TEXT,                -- erro comum associado ao distrator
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

-- Índices úteis para consultas da API
CREATE INDEX idx_skill_content_node ON skill(content_node_id);
CREATE INDEX idx_lesson_skill ON lesson(skill_id);
CREATE INDEX idx_question_skill ON question(skill_id);
CREATE INDEX idx_qv_question_current ON question_version(question_id, is_current);
CREATE INDEX idx_qo_version ON question_option(question_version_id);