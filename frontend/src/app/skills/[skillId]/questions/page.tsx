import { api } from '@/services/api';
import Link from 'next/link';
import QuestionList from '@/components/question/QuestionList';
import { Question } from '@/services/api';

interface Props {
  params: { skillId: string };
}

export default async function QuestionsPage({ params }: Props) {
  const questions: Question[] = await api.listQuestions(params.skillId);

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <Link
          href={`/skills/${params.skillId}/lesson`}
          className="btn-ghost text-sm"
        >
          ← Voltar à lição
        </Link>
        <h1 className="text-2xl font-bold text-slate-900">Questões de prática</h1>
      </div>
      <p className="text-slate-600">
        Tente responder cada questão. A correção é feita no servidor.
      </p>

      <QuestionList questions={questions} skillId={params.skillId} />
    </div>
  );
}