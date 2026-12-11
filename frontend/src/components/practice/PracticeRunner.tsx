'use client';

import Link from 'next/link';
import React, { useEffect, useState } from 'react';
import MarkdownRenderer, { RichText } from '@/components/MarkdownRenderer';
import { api, AttemptResponse, Question } from '@/services/api';
import { difficultyLabel } from '@/lib/content';
import { recordAttempt, recordSession } from '@/lib/progress';

type PracticeRunnerProps = {
  questions: Question[];
  skillId: string;
  skillName: string;
  subjectTitle: string;
  onRestart?: () => void;
};

type AnswerState = {
  selected: string;
  result: AttemptResponse;
};

export default function PracticeRunner({
  questions,
  skillId,
  skillName,
  subjectTitle,
  onRestart,
}: PracticeRunnerProps) {
  const [index, setIndex] = useState(0);
  const [selected, setSelected] = useState<string | null>(null);
  const [answers, setAnswers] = useState<Record<string, AnswerState>>({});
  const [result, setResult] = useState<AttemptResponse | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const [finished, setFinished] = useState(questions.length === 0);

  useEffect(() => {
    setIndex(0);
    setSelected(null);
    setAnswers({});
    setResult(null);
    setError(null);
    setSubmitting(false);
    setFinished(questions.length === 0);
  }, [questions]);

  function restart() {
    setIndex(0);
    setSelected(null);
    setAnswers({});
    setResult(null);
    setError(null);
    setFinished(questions.length === 0);
    onRestart?.();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  if (questions.length === 0) {
    return (
      <div className="card empty">
        <h2>Sem questões disponíveis</h2>
        <p>
          Este tema ainda não tem questões importadas. Rode o importador de
          conteúdo ou escolha outro tema.
        </p>
        <div className="row" style={{ justifyContent: 'center' }}>
          <Link href="/subjects" className="btn">
            Ver trilha
          </Link>
          <Link href={`/skills/${skillId}/lesson`} className="btn o">
            Estudar teoria
          </Link>
        </div>
      </div>
    );
  }

  if (finished) {
    const correct = Object.values(answers).filter(
      (answer) => answer.result.correct
    ).length;
    const percent = Math.round((correct / questions.length) * 100);

    return (
      <div className="card narrow pad-lg">
        <h2>Sessão concluída</h2>
        <p>
          <b>{percent}%</b> de acerto ({correct} de {questions.length}).
        </p>
        <span className={`track ${percent < 45 ? 'low' : percent >= 75 ? 'hi' : ''}`}>
          <i style={{ width: `${percent}%` }} />
        </span>
        <p className="small muted" style={{ marginTop: 8 }}>
          O resultado foi salvo no histórico deste navegador. As tentativas
          também alimentam o seu painel.
        </p>
        <div className="row" style={{ marginTop: 16 }}>
          <Link href="/historico" className="btn">
            Ver no histórico
          </Link>
          <button type="button" className="btn o" onClick={restart}>
            Refazer sessão
          </button>
          <Link href={`/skills/${skillId}/lesson`} className="btn o">
            Rever teoria
          </Link>
        </div>
      </div>
    );
  }

  const question = questions[index];
  const options =
    question.type === 'multiple_choice'
      ? question.options.map((option, optionIndex) => ({
          value: option.optionId,
          label: option.text,
          letter: String.fromCharCode(65 + optionIndex),
        }))
      : question.type === 'true_false'
        ? [
            { value: 'true', label: 'Verdadeiro', letter: 'V' },
            { value: 'false', label: 'Falso', letter: 'F' },
          ]
        : [];

  function displayCorrectAnswer(): React.ReactNode {
    if (!result) return null;

    if (question.type === 'multiple_choice') {
      const option = question.options.find(
        (item) => item.optionId === result.correctAnswer
      );
      return option ? <RichText text={option.text} /> : result.correctAnswer;
    }

    if (question.type === 'true_false') {
      return result.correctAnswer === 'true' ? 'Verdadeiro' : 'Falso';
    }

    return result.correctAnswer;
  }

  async function handleSubmit(event: React.FormEvent) {
    event.preventDefault();
    if (!selected || result || submitting) return;

    setSubmitting(true);
    setError(null);

    try {
      const response = await api.submitAttempt(skillId, question.id, selected);
      recordAttempt({
        skillId,
        questionId: question.id,
        correct: response.correct,
      });
      setAnswers((current) => ({
        ...current,
        [question.id]: { selected, result: response },
      }));
      setResult(response);
    } catch (submitError) {
      setError(
        submitError instanceof Error
          ? submitError.message
          : 'Não foi possível corrigir a resposta.'
      );
    } finally {
      setSubmitting(false);
    }
  }

  function nextQuestion() {
    if (index >= questions.length - 1) {
      const correct = Object.values(answers).filter(
        (answer) => answer.result.correct
      ).length;
      recordSession({
        subjectTitle,
        skillNames: [skillName],
        total: questions.length,
        correct,
      });
      setFinished(true);
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }

    setIndex((current) => current + 1);
    setSelected(null);
    setResult(null);
    setError(null);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  return (
    <form className="sheet" onSubmit={handleSubmit}>
      <div className="meta">
        <span>
          <span className="chip">{skillName}</span>{' '}
          <span className="chip n">{difficultyLabel(question.difficulty)}</span>
        </span>
        <span>
          Questão {index + 1} de {questions.length}
        </span>
      </div>

      <div className="stmt">
        <MarkdownRenderer markdown={question.statement} />
      </div>

      {question.type === 'numeric' ? (
        <div style={{ marginBottom: 18 }}>
          <label className="small muted" htmlFor="numeric-answer">
            Sua resposta (número, fração ou decimal)
          </label>
          <input
            id="numeric-answer"
            className="answer-input"
            style={{ display: 'block', marginTop: 4 }}
            type="text"
            inputMode="decimal"
            autoComplete="off"
            value={selected ?? ''}
            onChange={(event) => setSelected(event.target.value)}
            disabled={Boolean(result) || submitting}
            placeholder="ex.: 8 ou 2/4"
          />
        </div>
      ) : (
        <div className="opts">
          {options.map((option) => {
            const isCorrect = result?.correctAnswer === option.value;
            const isWrong = Boolean(result && !isCorrect && selected === option.value);
            const className = isCorrect ? 'opt ok' : isWrong ? 'opt bad' : 'opt';

            return (
              <button
                type="button"
                key={option.value}
                className={className}
                aria-pressed={selected === option.value}
                onClick={() => setSelected(option.value)}
                disabled={Boolean(result) || submitting}
              >
                <span className="l">{option.letter}</span>
                <span className="opt-text">
                  <RichText text={option.label} />
                </span>
              </button>
            );
          })}
        </div>
      )}

      {error ? (
        <div className="fb bad" role="alert">
          <p>{error}</p>
        </div>
      ) : null}

      {!result ? (
        <div className="row">
          <button
            type="submit"
            className="btn"
            disabled={!selected || submitting}
          >
            {submitting ? 'Corrigindo…' : 'Responder'}
          </button>
          <Link href="/praticar" className="btn o">
            Encerrar sem salvar
          </Link>
        </div>
      ) : (
        <>
          <div className={`fb ${result.correct ? 'ok' : 'bad'}`} role="status">
            <h3>{result.correct ? 'Correto.' : 'Não foi desta vez.'}</h3>
            {!result.correct ? (
              <p>
                <b>Resposta correta:</b> {displayCorrectAnswer()}
              </p>
            ) : null}
            <MarkdownRenderer markdown={result.explanation} />
          </div>

          <div className="row" style={{ marginTop: 16 }}>
            <button type="button" className="btn" onClick={nextQuestion}>
              {index < questions.length - 1
                ? 'Próxima questão'
                : 'Finalizar sessão'}
            </button>
            <Link href="/praticar" className="btn o">
              Encerrar sem salvar
            </Link>
          </div>
        </>
      )}
    </form>
  );
}
