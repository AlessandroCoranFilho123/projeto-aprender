-- V6 — Remove os recursos externos (vídeos e leituras).
-- A plataforma é um catálogo de questões: a curadoria de materiais de estudo
-- (subject_resource da V3 e skill_resource da V5) foi descontinuada. As tabelas
-- caem nos bancos que já aplicaram V3/V5; em bancos novos são criadas e
-- removidas na mesma sequência de migrações, sem efeito colateral.

DROP TABLE IF EXISTS skill_resource;
DROP TABLE IF EXISTS subject_resource;