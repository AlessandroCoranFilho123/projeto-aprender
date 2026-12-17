'use client';

import Link from 'next/link';
import React, { useEffect, useRef, useState } from 'react';
import MarkdownRenderer, { RichText } from '@/components/MarkdownRenderer';
import { api, AttemptResponse, Question } from '@/services/api';
import { friendlyApiMessage } from '@/services/api-error';
import { difficultyLabel } from '@/lib/content';
import {
  accuracyClassName,
  recordAttempt,
  recordSession,
} from '@/lib/progress';

// O pai deve remontar este componente com `key` quando a lista de questoes
// muda; o estado interno nao e sincronizado por efeito de proposito.
type PracticeRunnerProps = {
  questions: Question[];
  skillId: string;
  skillName: string;
  subjectTitle: string;
  /** Tema de origem; quando presente, a tela de conclusao oferece "Voltar ao tema". */
  subjectId?: string;
  onRestart?: () => void;
  onExit?: () => void;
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
  subjectId,
  onRestart,
  onExit,
}: PracticeRunnerProps) {
  const [index, setIndex] = useState(0);
  const [selected, setSelected] = useState<string | null>(null);
  const [answers, setAnswers] = useState<Record<string, AnswerState>>({});
  const [result, setResult] = useState<AttemptResponse | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const [sessionRecorded, setSessionRecorded] = useState(false);
  const [finished, setFinished] = useState(questions.length === 0);
  // Gerenciamento de foco: o botão "Responder" desmonta após a correção e o
  // cabeçalho da questão muda de conteúdo; sem foco explícito o SR perde o
  // contexto. Mantido em refs para os efeitos abaixo.
  const nextButtonRef = useRef<HTMLButtonElement>(null);
  const statementRef = useRef<HTMLDivElement>(null);
  const finishedRef = useRef<HTMLHeadingElement>(null);

  useEffect(() => {
    if (result) {
      nextButtonRef.current?.focus();
    }
  }, [result]);

  useEffect(() => {
    if (finished) {
      finishedRef.current?.focus();
    }
  }, [finished]);

  function restart() {
    setIndex(0);
    setSelected(null);
    setAnswers({});
    setResult(null);
    setError(null);
    setSessionRecorded(false);
    setFinished(questions.length === 0);
    onRestart?.();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  if (questions.length === 0) {
    return (
      <div className="card empty">
        <h2>Sem questões disponíveis</h2>
        <p>
          Este tema ainda não tem questões. Escolha outro tema ou volte em
          breve.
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
        <h2 tabIndex={-1} ref={finishedRef}>
          Sessão concluída
        </h2>
        <p>
          <b>{percent}%</b> de acerto ({correct} de {questions.length}).
        </p>
        <span className={`track ${accuracyClassName(percent)}`}>
          <i style={{ width: `${percent}%` }} />
        </span>
        <p className="small muted" style={{ marginTop: 8 }}>
          O resultado foi salvo no histórico deste navegador. As tentativas
          também alimentam o seu painel.
        </p>
        <div className="row" style={{ marginTop: 16 }}>
          {subjectId ? (
            <Link href={`/subjects/${subjectId}`} className="btn">
              Voltar ao tema
            </Link>
          ) : null}
          <button type="button" className="btn o" onClick={restart}>
            Refazer sessão
          </button>
          <Link href={`/skills/${skillId}/lesson`} className="btn o">
            Rever teoria
          </Link>
          <Link href="/historico" className="btn o">
            Ver no histórico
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

    const unavailable = 'Resposta correta indisponível.';
    if (!result.correctAnswer) return unavailable;

    if (question.type === 'multiple_choice') {
      const option = question.options.find(
        (item) => item.optionId === result.correctAnswer
      );
      return option ? <RichText text={option.text} /> : unavailable;
    }

    if (question.type === 'true_false') {
      if (result.correctAnswer === 'true') return 'Verdadeiro';
      if (result.correctAnswer === 'false') return 'Falso';
      return unavailable;
    }

    return result.correctAnswer;
  }

  async function handleSubmit(event: React.FormEvent) {
    event.preventDefault();
    if (!selected || result || submitting) return;

    setSubmitting(true);
    setError(null);

    try {
      const response = await api.submitAttempt(skillId, question.id, {
        answer: selected,
        questionVersionId: question.questionVersionId,
      });
      recordAttempt({
        skillId,
        skillName,
        questionId: question.id,
        correct: response.correct,
        questionVersionId: response.questionVersionId,
        versionNumber: response.versionNumber,
      });

      const nextAnswers: Record<string, AnswerState> = {
        ...answers,
        [question.id]: { selected, result: response },
      };
      setAnswers(nextAnswers);
      setResult(response);

      // A sessao e gravada ao responder a ultima questao, mesmo que o
      // usuario saia antes de clicar em "Finalizar sessao".
      if (
        !sessionRecorded &&
        Object.keys(nextAnswers).length === questions.length
      ) {
        const correct = Object.values(nextAnswers).filter(
          (answer) => answer.result.correct
        ).length;
        recordSession({
          subjectTitle,
          skillNames: [skillName],
          total: questions.length,
          correct,
        });
        setSessionRecorded(true);
      }
    } catch (submitError) {
      setError(friendlyApiMessage(submitError));
    } finally {
      setSubmitting(false);
    }
  }

  function nextQuestion() {
    if (index >= questions.length - 1) {
      setFinished(true);
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }

    setIndex((current) => current + 1);
    setSelected(null);
    setResult(null);
    setError(null);
    window.scrollTo({ top: 0, behavior: 'smooth' });
    // Após desmontar o painel de resultado, devolve o foco para o enunciado.
    statementRef.current?.focus({ preventScroll: true });
  }

  const exitControl = onExit ? (
    <button type="button" className="btn o" onClick={onExit}>
      Encerrar sessão
    </button>
  ) : (
    <Link href="/praticar" className="btn o">
      Encerrar sessão
    </Link>
  );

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

      <div className="stmt" ref={statementRef} tabIndex={-1}>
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
            inputMode="text"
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
            const isWrong = Boolean(
              result && !isCorrect && selected === option.value
            );
            const className = isCorrect
              ? 'opt ok'
              : isWrong
                ? 'opt bad'
                : 'opt';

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
          {exitControl}
        </div>
      ) : (
        <>
          <div
            className={`fb ${result.correct ? 'ok' : 'bad'}`}
            role="status"
            aria-live="polite"
          >
            <h3>{result.correct ? 'Correto.' : 'Não foi desta vez.'}</h3>
            {!result.correct ? (
              <p>
                <b>Resposta correta:</b> {displayCorrectAnswer()}
              </p>
            ) : null}
            <MarkdownRenderer markdown={result.explanation} />
          </div>

          <div className="row" style={{ marginTop: 16 }}>
            <button
              type="button"
              className="btn"
              onClick={nextQuestion}
              ref={nextButtonRef}
            >
              {index < questions.length - 1
                ? 'Próxima questão'
                : 'Finalizar sessão'}
            </button>
            {exitControl}
          </div>
          <p className="small muted" style={{ marginTop: 10 }}>
            As respostas já corrigidas ficam no histórico deste navegador.
          </p>
        </>
      )}
    </form>
  );
}
