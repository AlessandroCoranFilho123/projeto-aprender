package com.aprender.backend.repository;

import com.aprender.backend.domain.SubjectResource;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.Collection;
import java.util.List;
import java.util.UUID;

@Repository
public interface SubjectResourceRepository extends JpaRepository<SubjectResource, UUID> {
    List<SubjectResource> findByContentNodeIdInOrderByContentNodeIdAscOrderIndexAsc(
            Collection<UUID> contentNodeIds);
}
