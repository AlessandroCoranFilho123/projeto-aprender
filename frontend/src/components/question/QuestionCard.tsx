import Link from 'next/link';
import React from 'react';
import Badge from '@/components/ui/Badge';
import { Question } from '@/services/api';

type QuestionCardProps = {
  question: Question;
  skillId: string;
};

export default function QuestionCard({
  question,
  skillId,
}: QuestionCardProps) {
  return (
    <Link
      href={`/skills/${skillId}/questions/${question.id}`}
      className="block"
    >
      <Card className="card-hover">
        <div className="px-4 py-4">
          <div className="flex items-start justify-between gap-3 mb-3">
            <div className="flex items-center gap-2">
              <span className="w-5 h-5 rounded-full bg-aprender-100 text-aprender-700 text-xs font-bold flex items-center justify-center">
                Q
              </span>
              <span className="text-sm font-semibold text-slate-900">
                {question.statement.length > 60
                  ? question.statement.slice(0, 60) + '…'
                  : question.statement}
              </span>
            </div>
            <Badge variant={question.difficulty as any || 'neutral'}>
              {question.difficulty?.charAt(0).toUpperCase() + question.difficulty?.slice(1) || '—'}
            </Badge>
          </div>
          <p className="text-xs text-slate-500 font-medium mb-3">
            Tipo: {question.type} • {question.options?.length ?? 0} alternativa(s)
          </p>
          <div className="flex justify-end">
            <span className="text-xs font-semibold text-aprender-600">
              Responder →
            </span>
          </div>
        </div>
      </Card>
    </Link>
  );
}

import Card from '@/components/ui/Card';