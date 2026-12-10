import { api } from '@/services/api';
import Link from 'next/link';
import MarkdownRenderer from '@/components/MarkdownRenderer';
import { Lesson } from '@/services/api';

interface Props {
  params: { skillId: string };
}

export default async function LessonPage({ params }: Props) {
  const lesson: Lesson = await api.getLesson(params.skillId);

  return (
    <main className="min-h-screen bg-slate-50 text-slate-900 p-6">
      <nav className="mb-6">
        <Link
          href="/"
          className="text-sm text-slate-600 hover:text-aprender-600"
        >
          ← Voltar ao início
        </Link>
      </nav>
      <h1 className="text-3xl font-bold mb-6">{lesson.title}</h1>
      <MarkdownRenderer markdown={lesson.contentMarkdown} />
      <div className="mt-8 p-6 bg-blue-50 rounded-xl border border-blue-100">
        <h3 className="font-semibold text-blue-900 mb-2">Próximo passo</h3>
        <p className="text-blue-800 text-sm mb-4">
          Quando se sentir pronto, vá para as questões e pratique o que aprendeu.
        </p>
        <Link
          href={`/skills/${params.skillId}/questions`}
          className="inline-flex items-center gap-2 px-4 py-2 bg-aprender-600 text-white rounded-lg text-sm font-semibold hover:bg-aprender-700 transition"
        >
          Responder questões
        </Link>
      </div>
    </main>
  );
}