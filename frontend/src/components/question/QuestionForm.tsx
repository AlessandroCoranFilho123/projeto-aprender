import { useState } from 'react';
import MarkdownRenderer from '@/components/MarkdownRenderer';
import Badge from '@/components/ui/Badge';
import Button from '@/components/ui/Button';

type QuestionFormProps = {
  question: {
    id: string;
    type: string;
    statement: string;
    options?: Array<{ optionId: string; text: string }>;
  };
  onSubmit: (answer: string) => Promise<void>;
  submitting?: boolean;
  error?: string | null;
};

export default function QuestionForm({
  question,
  onSubmit,
  submitting = false,
  error = null,
}: QuestionFormProps) {
  const [answer, setAnswer] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSubmit(answer);
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      <div className="bg-white p-5 rounded-xl border border-slate-200 mb-4">
        <MarkdownRenderer markdown={question.statement} />
      </div>

      {question.type === 'multiple_choice' && question.options ? (
        <div className="space-y-2">
          {question.options.map((opt) => (
            <label key={opt.optionId} className="block">
              <button
                type="button"
                onClick={() => setAnswer(opt.optionId)}
                className={`w-full text-left p-3 rounded-lg border transition-colors
                  ${answer === opt.optionId
                    ? 'bg-aprender-50 border-aprender-500 text-aprender-700'
                    : 'bg-white border-slate-200 text-slate-700 hover:border-aprender-200'}
                `}
              >
                <span className={`w-5 h-5 rounded-full border flex-shrink-0 shrink-0 ${
                  answer === opt.optionId
                    ? 'bg-aprender-600 border-aprender-600 flex items-center justify-center'
                    : 'border-slate-300'
                }`}>
                  {answer === opt.optionId && (
                    <svg className="w-2.5 h-2.5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M5 13l4 4L19 7" />
                    </svg>
                  )}
                </span>
                <span className="ml-3 text-sm">{opt.text}</span>
              </button>
            </label>
          ))}
        </div>
      ) : question.type === 'true_false' ? (
        <div className="flex gap-4">
          <label className="flex items-center gap-2 p-3 rounded-lg border cursor-pointer transition-colors">
            <input
              type="radio"
              name="answer"
              value="true"
              checked={answer === 'true'}
              onChange={(e) => setAnswer(e.target.value)}
              className="text-aprender-600"
            />
            <span className="text-sm text-slate-700">Verdadeiro</span>
          </label>
          <label className="flex items-center gap-2 p-3 rounded-lg border cursor-pointer transition-colors">
            <input
              type="radio"
              name="answer"
              value="false"
              checked={answer === 'false'}
              onChange={(e) => setAnswer(e.target.value)}
              className="text-aprender-600"
            />
            <span className="text-sm text-slate-700">Falso</span>
          </label>
        </div>
      ) : (
        // numeric
        <div className="space-y-2">
          <label className="block text-sm font-medium text-slate-700">Resposta (número):</label>
          <input
            type="text"
            value={answer}
            onChange={(e) => setAnswer(e.target.value)}
            placeholder="ex.: 8 ou 2/4"
            className="input"
            disabled={submitting}
          />
        </div>
      )}

      {error && (
        <p className="text-sm text-red-600 bg-red-50 px-3 py-2 rounded-lg">{error}</p>
      )}

      <Button
        type="submit"
        variant="primary"
        disabled={submitting || !answer}
        loading={submitting}
      >
        {submitting ? 'Enviando…' : 'Responder'}
      </Button>
    </form>
  );
}