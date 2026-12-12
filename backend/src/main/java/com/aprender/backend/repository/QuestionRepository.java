package com.aprender.backend.repository;

import com.aprender.backend.domain.Question;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;
import java.util.List;
import java.util.UUID;

@Repository
public interface QuestionRepository extends JpaRepository<Question, UUID> {
    List<Question> findByPrimarySkillId(UUID skillId);

    List<Question> findByPrimarySkillIdAndDifficulty(UUID skillId, String difficulty);

    long countByPrimarySkillId(UUID skillId);

    @Query("select q.primarySkillId as skillId, count(q) as total from Question q " +
           "where q.primarySkillId in :skillIds group by q.primarySkillId")
    List<SkillQuestionCount> countBySkillIds(@Param("skillIds") List<UUID> skillIds);

    @Query("select q.primarySkillId as skillId, q.difficulty as difficulty, count(q) as total " +
           "from Question q where q.primarySkillId in :skillIds " +
           "group by q.primarySkillId, q.difficulty")
    List<SkillDifficultyCount> countBySkillIdsGroupByDifficulty(
            @Param("skillIds") List<UUID> skillIds);

    interface SkillQuestionCount {
        UUID getSkillId();
        long getTotal();
    }

    interface SkillDifficultyCount {
        UUID getSkillId();
        String getDifficulty();
        long getTotal();
    }
}