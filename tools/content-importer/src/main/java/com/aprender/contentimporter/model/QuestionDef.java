package com.aprender.contentimporter.model;

import java.util.List;
import java.util.Map;

public class QuestionDef {

    private String id;
    private String type;
    private String difficulty;
    private List<String> skills;
    private String primarySkill;
    private String statement;
    private List<OptionDef> options;
    private Object answer;
    private String explanation;
    private String sourceFile;

    public String getId() { return id; }
    public void setId(String id) { this.id = id; }

    public String getType() { return type; }
    public void setType(String type) { this.type = type; }

    public String getDifficulty() { return difficulty; }
    public void setDifficulty(String difficulty) { this.difficulty = difficulty; }

    public List<String> getSkills() { return skills; }
    public void setSkills(List<String> skills) { this.skills = skills; }

    public String getPrimarySkill() { return primarySkill; }
    public void setPrimarySkill(String primarySkill) { this.primarySkill = primarySkill; }

    public String getStatement() { return statement; }
    public void setStatement(String statement) { this.statement = statement; }

    public List<OptionDef> getOptions() { return options; }
    public void setOptions(List<OptionDef> options) { this.options = options; }

    public Object getAnswer() { return answer; }
    public void setAnswer(Object answer) { this.answer = answer; }

    public String getExplanation() { return explanation; }
    public void setExplanation(String explanation) { this.explanation = explanation; }

    public String getSourceFile() { return sourceFile; }
    public void setSourceFile(String sourceFile) { this.sourceFile = sourceFile; }

    /**
     * Skill primária efetiva: explícita no YAML ou, quando há uma única skill,
     * a própria skill. Nunca infere pela posição quando há mais de uma.
     */
    public String effectivePrimarySkill() {
        if (primarySkill != null && !primarySkill.isBlank()) {
            return primarySkill;
        }
        if (skills != null && skills.size() == 1) {
            return skills.get(0);
        }
        return null;
    }

    public Map<String, Object> answerAsMap() {
        if (answer instanceof Map<?, ?> map) {
            @SuppressWarnings("unchecked")
            Map<String, Object> typed = (Map<String, Object>) map;
            return typed;
        }
        return null;
    }
}
