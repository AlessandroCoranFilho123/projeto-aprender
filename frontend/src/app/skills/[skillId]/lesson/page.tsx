import { api } from '@/services/api';
import Link from 'next/link';
import LessonContent from '@/components/lesson/LessonContent';
import { Lesson } from '@/services/api';

interface Props {
  params: Promise<{ skillId: string }>;
}

export default async function LessonPage({ params }: Props) {
  const { skillId } = await params;
  const lesson: Lesson = await api.getLesson(skillId);

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <Link
          href="/subjects"
          className="btn-ghost text-sm"
        >
          ← Voltar aos temas
        </Link>
        <h1 className="text-2xl font-bold text-slate-900">{lesson.title}</h1>
      </div>

      <LessonContent
        title={lesson.title}
        markdown={lesson.contentMarkdown}
        skillId={skillId}
      />
    </div>
  );
}