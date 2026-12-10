package com.aprender.contentimporter.model;

import java.util.List;
import java.util.Map;

public class QuestionDef {

    private String id;
    private String type;
    private String difficulty;
    private List<String> skills;
    private String statement;
    private List<OptionDef> options;
    private Object answer;
    private String explanation;

    public String getId() { return id; }
    public void setId(String id) { this.id = id; }

    public String getType() { return type; }
    public void setType(String type) { this.type = type; }

    public String getDifficulty() { return difficulty; }
    public void setDifficulty(String difficulty) { this.difficulty = difficulty; }

    public List<String> getSkills() { return skills; }
    public void setSkills(List<String> skills) { this.skills = skills; }

    public String getStatement() { return statement; }
    public void setStatement(String statement) { this.statement = statement; }

    public List<OptionDef> getOptions() { return options; }
    public void setOptions(List<OptionDef> options) { this.options = options; }

    public Object getAnswer() { return answer; }
    public void setAnswer(Object answer) { this.answer = answer; }

    public String getExplanation() { return explanation; }
    public void setExplanation(String explanation) { this.explanation = explanation; }
}