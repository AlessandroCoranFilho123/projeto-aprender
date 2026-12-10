import { api } from '@/services/api';
import Link from 'next/link';
import { Question } from '@/services/api';

interface Props {
  params: { skillId: string };
}

export default async function QuestionsPage({ params }: Props) {
  const questions: Question[] = await api.listQuestions(params.skillId);

  return (
    <main className="min-h-screen bg-slate-50 text-slate-900 p-6">
      <nav className="mb-6">
        <Link
          href={`/skills/${params.skillId}/lesson`}
          className="text-sm text-slate-600 hover:text-aprender-600"
        >
          ← Voltar à lição
        </Link>
      </nav>
      <h1 className="text-3xl font-bold mb-6">Questões de prática</h1>
      <p className="text-slate-600 mb-8">
        Tente responder cada questão antes de olhar a teoria novamente. A correção é feita no servidor.
      </p>
      <div className="space-y-4">
        {questions.map((q) => (
          <QuestionCard key={q.id} question={q} skillId={params.skillId} />
        ))}
      </div>
    </main>
  );
}

function QuestionCard({
  question,
  skillId,
}: {
  question: Question;
  skillId: string;
}) {
  return (
    <Link
      href={`/skills/${skillId}/questions/${question.id}`}
      className="block p-6 bg-white rounded-xl border border-slate-200 hover:shadow-md transition"
    >
      <div className="flex items-start gap-4">
        <span className="text-lg font-bold text-slate-700">Q</span>
        <div className="flex-1">
          <p className="text-lg text-slate-900">{question.statement}</p>
          <div className="mt-2 flex flex-wrap gap-2">
            <span className="text-xs px-2 py-1 bg-slate-100 text-slate-600 rounded">
              {question.type}
            </span>
            <span className="text-xs px-2 py-1 bg-slate-100 text-slate-600 rounded">
              {question.difficulty}
            </span>
          </div>
        </div>
      </div>
    </Link>
  );
}