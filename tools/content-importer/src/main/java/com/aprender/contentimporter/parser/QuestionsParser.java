package com.aprender.contentimporter.parser;

import com.aprender.contentimporter.YamlLoader;
import com.aprender.contentimporter.model.OptionDef;
import com.aprender.contentimporter.model.QuestionDef;

import java.io.IOException;
import java.nio.file.Path;
import java.util.ArrayList;
import java.util.List;
import java.util.Map;

/**
 * Lê questions/questoes.yml. A coerência do gabarito é validada globalmente.
 */
public final class QuestionsParser {

    private QuestionsParser() {
    }

    public static List<QuestionDef> parse(Path path) throws IOException {
        Map<String, Object> raw = YamlLoader.loadMap(path);
        if (!(raw.get("questions") instanceof List<?> list)) {
            throw new IllegalArgumentException("Campo 'questions' ausente ou invalido em " + path);
        }

        List<QuestionDef> questions = new ArrayList<>();
        for (Object item : list) {
            Map<String, Object> questionRaw = YamlValues.asMap(item, path, "question");
            QuestionDef question = new QuestionDef();
            question.setId(YamlValues.asString(questionRaw.get("id")));
            question.setType(YamlValues.asString(questionRaw.get("type")));
            question.setDifficulty(YamlValues.asString(questionRaw.get("difficulty")));
            question.setPrimarySkill(YamlValues.asString(questionRaw.get("primary_skill")));
            question.setStatement(YamlValues.asString(questionRaw.get("statement")));
            question.setExplanation(YamlValues.asString(questionRaw.get("explanation")));
            question.setAnswer(questionRaw.get("answer"));
            question.setSourceFile(path.toString());

            Object skillsRaw = questionRaw.get("skills");
            if (skillsRaw != null) {
                question.setSkills(YamlValues.asStringList(
                        skillsRaw, path, "skills da questao " + question.getId()));
            }

            Object optionsRaw = questionRaw.get("options");
            if (optionsRaw != null) {
                if (!(optionsRaw instanceof List<?> optionList)) {
                    throw new IllegalArgumentException(
                            "Campo 'options' invalido na questao " + question.getId() + " em " + path);
                }
                List<OptionDef> options = new ArrayList<>();
                for (Object optionItem : optionList) {
                    Map<String, Object> optionRaw = YamlValues.asMap(
                            optionItem, path, "option da questao " + question.getId());
                    OptionDef option = new OptionDef();
                    option.setId(YamlValues.asString(optionRaw.get("id")));
                    option.setText(YamlValues.asString(optionRaw.get("text")));
                    option.setCommonError(YamlValues.asString(optionRaw.get("common_error")));
                    options.add(option);
                }
                question.setOptions(options);
            }
            questions.add(question);
        }
        return questions;
    }
}
