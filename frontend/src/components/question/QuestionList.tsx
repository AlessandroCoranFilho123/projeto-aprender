import React from 'react';
import { Question } from '@/services/api';
import QuestionCard from './QuestionCard';

type QuestionListProps = {
  questions: Question[];
  skillId: string;
};

export default function QuestionList({ questions, skillId }: QuestionListProps) {
  if (questions.length === 0) {
    return (
      <div className="text-center py-12">
        <p className="text-slate-500">Nenhuma questão disponível para esta habilidade.</p>
      </div>
    );
  }

  return (
    <div className="space-y-3">
      {questions.map((q) => (
        <QuestionCard key={q.id} question={q} skillId={skillId} />
      ))}
    </div>
  );
}