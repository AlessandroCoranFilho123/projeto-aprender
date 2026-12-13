package com.aprender.backend.repository;

import com.aprender.backend.domain.QuestionVersion;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;
import java.util.Collection;
import java.util.List;
import java.util.UUID;

@Repository
public interface QuestionVersionRepository extends JpaRepository<QuestionVersion, UUID> {
    QuestionVersion findByQuestionIdAndIsCurrentTrue(UUID questionId);

    List<QuestionVersion> findByQuestionIdInAndIsCurrentTrue(Collection<UUID> questionIds);
}
