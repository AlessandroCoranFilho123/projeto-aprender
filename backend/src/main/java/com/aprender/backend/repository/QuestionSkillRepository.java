package com.aprender.backend.repository;

import com.aprender.backend.domain.QuestionSkill;
import com.aprender.backend.domain.QuestionSkillId;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

@Repository
public interface QuestionSkillRepository extends JpaRepository<QuestionSkill, QuestionSkillId> {

    boolean existsByQuestionIdAndSkillId(java.util.UUID questionId, java.util.UUID skillId);
}
