-- V3 — Recursos externos por tema
-- Cada tema aponta para vídeos do YouTube ou leituras externas (blog, curso ou
-- referência). O conteúdo não é embutido: a interface abre o link em outra aba
-- e o estado "visto" fica apenas no localStorage do navegador.

CREATE TABLE subject_resource (
    id UUID PRIMARY KEY,
    content_node_id UUID NOT NULL,
    title VARCHAR(200) NOT NULL,
    url VARCHAR(500) NOT NULL,
    kind VARCHAR(20) NOT NULL, -- video, article
    order_index INT NOT NULL DEFAULT 0,
    CONSTRAINT fk_subject_resource_content_node
        FOREIGN KEY (content_node_id) REFERENCES content_node(id),
    CONSTRAINT uq_subject_resource_url UNIQUE (content_node_id, url),
    CONSTRAINT ck_subject_resource_kind CHECK (kind IN ('video', 'article')),
    CONSTRAINT ck_subject_resource_order_index_non_negative CHECK (order_index >= 0)
);

CREATE INDEX idx_subject_resource_content_node
    ON subject_resource (content_node_id, order_index);
