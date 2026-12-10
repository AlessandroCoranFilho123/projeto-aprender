'use client';

import { useState } from 'react';
import { api } from '@/services/api';
import Link from 'next/link';
import QuestionForm from '@/components/question/QuestionForm';
import AttemptFeedback from '@/components/question/AttemptFeedback';
import Card from '@/components/ui/Card';
import { Question } from '@/services/api';

type QuestionClientProps = {
  skillId: string;
  questionId: string;
};

export default function QuestionClient({
  skillId,
  questionId,
}: QuestionClientProps) {
  const [question, setQuestion] = useState<Question | null>(null);
  const [answer, setAnswer] = useState('');
  const [result, setResult] = useState<{
    correct: boolean;
    explanation: string;
    correctAnswer: string;
  } | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [loaded, setLoaded] = useState(false);

  async function loadQuestion() {
    try {
      const questions: Question[] = await api.listQuestions(skillId);
      const q = questions.find((x) => x.id === questionId) ?? null;
      setQuestion(q);
    } catch (e) {
      setError('Não foi possível carregar a questão.');
    } finally {
      setLoaded(true);
    }
  }

  async function handleAnswer(answerText: string) {
    setSubmitting(true);
    setError(null);
    try {
      const res = await api.submitAttempt(skillId, questionId, answerText);
      setResult({
        correct: res.correct,
        explanation: res.explanation,
        correctAnswer: res.correctAnswer,
      });
    } catch (e) {
      setError(e instanceof Error ? e.message : 'Erro ao responder.');
    } finally {
      setSubmitting(false);
    }
  }

  if (!loaded) {
    return (
      <div className="flex items-center justify-center min-h-[400px]">
        <p className="text-slate-500">Carregando questão…</p>
      </div>
    );
  }

  if (!question || error) {
    return (
      <Card className="text-center py-12">
        <div className="px-6 py-4">
          <p className="text-red-600">{error ?? 'Questão não encontrada.'}</p>
          <Link href="/" className="mt-4 inline-block px-5 py-2.5 bg-aprender-600 text-white rounded-lg text-sm font-semibold hover:bg-aprender-700">
            Voltar ao início
          </Link>
        </div>
      </Card>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <Link
          href={`/skills/${skillId}/questions`}
          className="text-sm text-slate-600 hover:text-aprender-600"
        >
          ← Voltar às questões
        </Link>
        <h1 className="text-2xl font-bold text-slate-900">Questão</h1>
      </div>

      {!result ? (
        <QuestionForm
          question={{
            id: question.id,
            type: question.type,
            statement: question.statement,
            options: question.options,
          }}
          onSubmit={handleAnswer}
          submitting={submitting}
          error={error}
        />
      ) : (
        <AttemptFeedback
          correct={result.correct}
          explanation={result.explanation}
          correctAnswer={result.correctAnswer}
          onNext={() => {
            setResult(null);
            setAnswer('');
            setError(null);
          }}
        />
      )}
    </div>
  );
}