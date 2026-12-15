package com.aprender.backend.repository;

import com.aprender.backend.domain.ContentNode;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;
import java.util.List;
import java.util.Optional;
import java.util.UUID;

@Repository
public interface ContentNodeRepository extends JpaRepository<ContentNode, UUID> {
    List<ContentNode> findByTypeOrderByDisciplineAscOrderIndexAsc(String type);

    Optional<ContentNode> findByTypeAndSlug(String type, String slug);

    long countByType(String type);
}
