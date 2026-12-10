import { useState } from 'react';
import { api } from '@/services/api';
import Link from 'next/link';
import MarkdownRenderer from '@/components/MarkdownRenderer';
import { Question, AttemptRequest, AttemptResponse } from '@/services/api';

interface Props {
  params: { skillId: string; questionId: string };
}

export default function QuestionPage({ params }: Props) {
  const [question, setQuestion] = useState<Question | null>(null);
  const [answer, setAnswer] = useState('');
  const [result, setResult] = useState<AttemptResponse | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function loadQuestion() {
    try {
      const questions: Question[] = await api.listQuestions(params.skillId);
      const q = questions.find((x) => x.id === params.questionId) ?? null;
      setQuestion(q);
    } catch (e) {
      setError('Não foi possível carregar a questão.');
    }
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!question) return;
    setLoading(true);
    setError(null);
    try {
      const res: AttemptResponse = await api.submitAttempt(
        params.skillId,
        params.questionId,
        answer,
      );
      setResult(res);
    } catch (e) {
      setError(e instanceof Error ? e.message : 'Erro ao responder.');
    } finally {
      setLoading(false);
    }
  }

  if (!question) {
    return (
      <main className="min-h-screen bg-slate-50 text-slate-900 p-6">
        {loading ? (
          <p>Carregando questão...</p>
        ) : (
          <p className="text-red-600">{error ?? 'Questão não encontrada.'}</p>
        )}
        <Link href="/" className="mt-4 text-slate-600 hover:text-aprender-600">
          ← Voltar ao início
        </Link>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-slate-50 text-slate-900 p-6">
      <nav className="mb-6">
        <Link
          href={`/skills/${params.skillId}/questions`}
          className="text-sm text-slate-600 hover:text-aprender-600"
        >
          ← Voltar às questões
        </Link>
      </nav>
      <h1 className="text-3xl font-bold mb-6">Questão</h1>
      <div className="bg-white p-6 rounded-xl border border-slate-200 mb-6">
        <MarkdownRenderer markdown={question.statement} />
        <form onSubmit={handleSubmit} className="mt-6 space-y-3">
          {question.type === 'multiple_choice' && question.options ? (
            question.options.map((opt) => (
              <label key={opt.optionId} className="flex items-center gap-3 p-3 border rounded hover:bg-slate-50 cursor-pointer">
                <input
                  type="radio"
                  name="answer"
                  value={opt.optionId}
                  checked={answer === opt.optionId}
                  onChange={(e) => setAnswer(e.target.value)}
                  className="text-aprender-600"
                />
                <span>{opt.text}</span>
              </label>
            ))
          ) : question.type === 'true_false' ? (
            <>
              <label className="flex items-center gap-3 p-3 border rounded hover:bg-slate-50 cursor-pointer">
                <input
                  type="radio"
                  name="answer"
                  value="true"
                  checked={answer === 'true'}
                  onChange={(e) => setAnswer(e.target.value)}
                  className="text-aprender-600"
                />
                <span>Verdadeiro</span>
              </label>
              <label className="flex items-center gap-3 p-3 border rounded hover:bg-slate-50 cursor-pointer">
                <input
                  type="radio"
                  name="answer"
                  value="false"
                  checked={answer === 'false'}
                  onChange={(e) => setAnswer(e.target.value)}
                  className="text-aprender-600"
                />
                <span>Falso</span>
              </label>
            </>
          ) : (
            // numeric
            <div className="flex items-center gap-3">
              <label className="text-sm font-medium">Resposta (número):</label>
              <input
                type="text"
                value={answer}
                onChange={(e) => setAnswer(e.target.value)}
                placeholder="ex.: 8 ou 2/4"
                className="flex-1 border rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-aprender-500"
              />
            </div>
          )}
          {error && (
            <p className="text-sm text-red-600">{error}</p>
          )}
          <button
            type="submit"
            disabled={loading || !answer}
            className="px-6 py-2 bg-aprender-600 text-white rounded-lg text-sm font-semibold disabled:opacity-50 hover:bg-aprender-700 transition"
          >
            {loading ? 'Enviando…' : 'Responder'}
          </button>
        </form>
      </div>

      {result && (
        <div className={`p-6 rounded-xl border ${result.correct ? 'border-green-200 bg-green-50' : 'border-red-200 bg-red-50'}`}>
          <h3 className={`font-semibold mb-2 ${result.correct ? 'text-green-800' : 'text-red-800'}`}>
            {result.correct ? 'Correto! ✅' : 'Que pena, não foi dessa vez. ❌'}
          </h3>
          <p className="text-slate-700 mb-4">
            <MarkdownRenderer markdown={result.explanation} />
          </p>
          <p className="text-sm text-slate-600">
            <strong>Resposta correta:</strong> {result.correctAnswer}
          </p>
          <Link
            href={`/skills/${params.skillId}/questions`}
            className="mt-4 inline-block text-sm text-aprender-600 hover:text-aprender-700"
          >
            ← Outra questão
          </Link>
        </div>
      )}
    </main>
  );
}