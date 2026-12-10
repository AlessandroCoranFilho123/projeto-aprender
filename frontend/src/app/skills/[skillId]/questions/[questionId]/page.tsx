import { useState } from 'react';
import { api } from '@/services/api';
import Link from 'next/link';
import QuestionForm from '@/components/question/QuestionForm';
import AttemptFeedback from '@/components/question/AttemptFeedback';
import { Question } from '@/services/api';

interface Props {
  params: { skillId: string; questionId: string };
}

export default function QuestionPage({ params }: Props) {
  const [question, setQuestion] = useState<Question | null>(null);
  const [answer, setAnswer] = useState('');
  const [result, setResult] = useState<{ correct: boolean; explanation: string; correctAnswer: string } | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [loaded, setLoaded] = useState(false);

  async function loadQuestion() {
    try {
      const questions: Question[] = await api.listQuestions(params.skillId);
      const q = questions.find((x) => x.id === params.questionId) ?? null;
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
      const res = await api.submitAttempt(params.skillId, params.questionId, answerText);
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
        <CardBody>
          <p className="text-red-600">{error ?? 'Questão não encontrada.'}</p>
          <Link href="/" className="btn-primary mt-4 inline-block">
            Voltar ao início
          </Link>
        </CardBody>
      </Card>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <Link
          href={`/skills/${params.skillId}/questions`}
          className="btn-ghost text-sm"
        >
          ← Voltar às questões
        </Link>
        <h1 className="text-2xl font-bold text-slate-900">Questão</h1>
      </div>

      {!result ? (
        <QuestionForm
          question={{ id: question.id, type: question.type, statement: question.statement, options: question.options }}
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

import Card from '@/components/ui/Card';