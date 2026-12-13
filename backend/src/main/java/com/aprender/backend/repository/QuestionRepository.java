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

    @Query("select q from Question q join QuestionSkill qs on qs.questionId = q.id "
            + "where qs.skillId = :skillId")
    List<Question> findBySkillId(@Param("skillId") UUID skillId);

    @Query("select q.id from Question q join QuestionSkill qs on qs.questionId = q.id "
            + "where qs.skillId = :skillId")
    List<UUID> findIdsBySkillId(@Param("skillId") UUID skillId);

    @Query(value = "SELECT q.* FROM question q "
            + "JOIN question_skill qs ON qs.question_id = q.id "
            + "WHERE qs.skill_id = :skillId ORDER BY random() LIMIT :limit",
           nativeQuery = true)
    List<Question> findRandomSample(@Param("skillId") UUID skillId, @Param("limit") int limit);

    @Query(value = "SELECT q.* FROM question q "
            + "JOIN question_skill qs ON qs.question_id = q.id "
            + "WHERE qs.skill_id = :skillId AND q.difficulty = :difficulty "
            + "ORDER BY random() LIMIT :limit",
           nativeQuery = true)
    List<Question> findRandomSampleByDifficulty(@Param("skillId") UUID skillId,
                                                @Param("difficulty") String difficulty,
                                                @Param("limit") int limit);

    @Query("select count(distinct qs.questionId) from QuestionSkill qs where qs.skillId = :skillId")
    long countBySkill(@Param("skillId") UUID skillId);

    @Query("select count(distinct qs.questionId) from QuestionSkill qs "
            + "join Question q on q.id = qs.questionId "
            + "where qs.skillId = :skillId and q.difficulty = :difficulty")
    long countBySkillAndDifficulty(@Param("skillId") UUID skillId,
                                   @Param("difficulty") String difficulty);

    @Query("select qs.skillId as skillId, count(distinct qs.questionId) as total "
            + "from QuestionSkill qs where qs.skillId in :skillIds group by qs.skillId")
    List<SkillQuestionCount> countBySkillIds(@Param("skillIds") List<UUID> skillIds);

    @Query("select qs.skillId as skillId, q.difficulty as difficulty, "
            + "count(distinct q.id) as total "
            + "from QuestionSkill qs join Question q on q.id = qs.questionId "
            + "where qs.skillId in :skillIds group by qs.skillId, q.difficulty")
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
