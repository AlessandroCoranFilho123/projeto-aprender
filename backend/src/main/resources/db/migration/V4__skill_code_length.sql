-- Amplia o código da skill para acompanhar o crescimento do catálogo.
-- Os IDs descritivos das trilhas (ex.:
-- fis-materia-condensada-e-topicos-modernos-semicondutores-e-juncoes-pn) passam
-- dos 50 caracteres do esquema inicial; 200 alinha com content_node.slug e
-- question.slug.
ALTER TABLE skill ALTER COLUMN code TYPE VARCHAR(200);
