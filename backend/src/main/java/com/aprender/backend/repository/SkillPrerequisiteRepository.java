package com.aprender.backend.repository;

import com.aprender.backend.domain.SkillPrerequisite;
import com.aprender.backend.domain.SkillPrerequisiteId;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;
import java.util.Collection;
import java.util.List;
import java.util.UUID;

@Repository
public interface SkillPrerequisiteRepository extends JpaRepository<SkillPrerequisite, SkillPrerequisiteId> {
    List<SkillPrerequisite> findBySkillId(UUID skillId);

    List<SkillPrerequisite> findBySkillIdIn(Collection<UUID> skillIds);
}
