package com.aprender.backend.dto;

public class QuestionAttemptResponse {

    private boolean correct;
    private String explanation;
    private String correctAnswer;

    public QuestionAttemptResponse() {}

    public QuestionAttemptResponse(boolean correct, String explanation, String correctAnswer) {
        this.correct = correct;
        this.explanation = explanation;
        this.correctAnswer = correctAnswer;
    }

    public boolean isCorrect() { return correct; }
    public void setCorrect(boolean correct) { this.correct = correct; }

    public String getExplanation() { return explanation; }
    public void setExplanation(String explanation) { this.explanation = explanation; }

    public String getCorrectAnswer() { return correctAnswer; }
    public void setCorrectAnswer(String correctAnswer) { this.correctAnswer = correctAnswer; }
}