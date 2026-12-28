package com.aprender.backend.repository;

import com.aprender.backend.domain.SkillResource;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;
import java.util.List;
import java.util.UUID;

@Repository
public interface SkillResourceRepository extends JpaRepository<SkillResource, UUID> {
    List<SkillResource> findBySkillIdOrderByOrderIndexAsc(UUID skillId);
}
