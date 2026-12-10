import React from 'react';
import MarkdownRenderer from '@/components/MarkdownRenderer';
import Card from '@/components/ui/Card';
import Button from '@/components/ui/Button';
import Link from 'next/link';

type LessonContentProps = {
  title: string;
  markdown: string;
  skillId: string;
};

export default function LessonContent({
  title,
  markdown,
  skillId,
}: LessonContentProps) {
  return (
    <div className="space-y-6">
      <Card>
        <div className="px-6 py-4 border-b border-slate-100">
          <h1 className="text-2xl font-bold text-slate-900">{title}</h1>
        </div>
        <div className="p-6">
          <MarkdownRenderer markdown={markdown} />
        </div>
      </Card>

      <div className="flex justify-end">
        <Link
          href={`/skills/${skillId}/questions`}
          className="btn-primary"
        >
          Praticar com questões →
        </Link>
      </div>
    </div>
  );
}