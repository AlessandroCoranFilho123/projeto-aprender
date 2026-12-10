package com.aprender.backend.dto;

public class QuestionAttemptRequest {

    private String answer;

    public QuestionAttemptRequest() {}

    public QuestionAttemptRequest(String answer) {
        this.answer = answer;
    }

    public String getAnswer() { return answer; }
    public void setAnswer(String answer) { this.answer = answer; }
}