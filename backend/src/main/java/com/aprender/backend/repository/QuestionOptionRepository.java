package com.aprender.backend.repository;

import com.aprender.backend.domain.QuestionOption;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;
import java.util.Collection;
import java.util.List;
import java.util.UUID;

@Repository
public interface QuestionOptionRepository extends JpaRepository<QuestionOption, UUID> {
    List<QuestionOption> findByQuestionVersionId(UUID questionVersionId);

    List<QuestionOption> findByQuestionVersionIdIn(Collection<UUID> questionVersionIds);

    QuestionOption findByQuestionVersionIdAndIsCorrectTrue(UUID questionVersionId);
}
