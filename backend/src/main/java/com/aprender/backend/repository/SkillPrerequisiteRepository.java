package com.aprender.backend.repository;

import com.aprender.backend.domain.SkillPrerequisite;
import com.aprender.backend.domain.SkillPrerequisiteId;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

@Repository
public interface SkillPrerequisiteRepository extends JpaRepository<SkillPrerequisite, SkillPrerequisiteId> {
    List<SkillPrerequisite> findBySkillId(UUID skillId);
}