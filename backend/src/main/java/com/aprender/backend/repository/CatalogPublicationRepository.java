package com.aprender.backend.repository;

import com.aprender.backend.domain.CatalogPublication;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.Optional;
import java.util.UUID;

@Repository
public interface CatalogPublicationRepository extends JpaRepository<CatalogPublication, UUID> {

    Optional<CatalogPublication> findFirstByStatusOrderByFinishedAtDesc(String status);
}
