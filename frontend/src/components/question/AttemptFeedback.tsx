import MarkdownRenderer from '@/components/MarkdownRenderer';
import React from 'react';

type AttemptFeedbackProps = {
  correct: boolean;
  explanation: string;
  correctAnswer: string;
  onNext: () => void;
};

export default function AttemptFeedback({
  correct,
  explanation,
  correctAnswer,
  onNext,
}: AttemptFeedbackProps) {
  return (
    <div
      className={`p-6 rounded-xl border ${
        correct
          ? 'border-green-200 bg-green-50'
          : 'border-red-200 bg-red-50'
      }`}
    >
      <div className="flex items-start gap-3 mb-4">
        <div className={`w-8 h-8 rounded-full flex items-center justify-center ${
          correct ? 'bg-green-600' : 'bg-red-600'
        } text-white font-bold text-lg shrink-0`}>
          {correct ? '✓' : '✗'}
        </div>
        <div>
          <h3 className={`font-bold ${
            correct ? 'text-green-800' : 'text-red-800'
          }`}>
            {correct ? 'Correto! 🎉' : 'Não foi dessa vez. 💡'}
          </h3>
          <p className="text-sm text-slate-600 mt-1">
            Resposta correta: <strong>{correctAnswer}</strong>
          </p>
        </div>
      </div>

      <div className="bg-white p-4 rounded-lg border border-slate-100 mb-4">
        <h4 className="font-semibold text-slate-900 mb-2">Explicação</h4>
        <MarkdownRenderer markdown={explanation} />
      </div>

      <button
        onClick={onNext}
        className="btn-secondary"
      >
        Outra questão →
      </button>
    </div>
  );
}