-- V5 — Recursos externos por habilidade
-- Cada habilidade aponta para vídeos do YouTube ou leituras externas.
-- O conteúdo não é embutido: a interface abre o link em outra aba
-- e o estado "visto" fica apenas no localStorage do navegador.

CREATE TABLE skill_resource (
    id UUID PRIMARY KEY,
    skill_id UUID NOT NULL,
    title VARCHAR(200) NOT NULL,
    url VARCHAR(500) NOT NULL,
    kind VARCHAR(20) NOT NULL, -- video, article
    order_index INT NOT NULL DEFAULT 0,
    CONSTRAINT fk_skill_resource_skill
        FOREIGN KEY (skill_id) REFERENCES skill(id),
    CONSTRAINT uq_skill_resource_url UNIQUE (skill_id, url),
    CONSTRAINT ck_skill_resource_kind CHECK (kind IN ('video', 'article')),
    CONSTRAINT ck_skill_resource_order_index_non_negative CHECK (order_index >= 0)
);

CREATE INDEX idx_skill_resource_skill
    ON skill_resource (skill_id, order_index);
