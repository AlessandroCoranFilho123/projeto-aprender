import Link from 'next/link';
import PracticeRunner from '@/components/practice/PracticeRunner';
import { findSkillContext, loadSkillQuestions } from '@/lib/content';

export const dynamic = 'force-dynamic';

interface Props {
  params: Promise<{ skillId: string }>;
}

export default async function QuestionsPage({ params }: Props) {
  const { skillId } = await params;
  const [context, questions] = await Promise.all([
    findSkillContext(skillId),
    loadSkillQuestions(skillId),
  ]);

  const skillName = context?.skill.name ?? 'Prática';
  const subjectTitle = context?.subject.title ?? 'Projeto Aprender';

  return (
    <div>
      <Link href={`/skills/${skillId}/lesson`} className="back">
        ← Voltar à lição
      </Link>
      <h1>Praticar</h1>
      <p className="lead">
        {skillName} · {questions.length} questões no banco. A correção é feita
        no servidor.
      </p>

      <PracticeRunner
        key={`${skillId}-${questions.length}`}
        questions={questions}
        skillId={skillId}
        skillName={skillName}
        subjectTitle={subjectTitle}
      />
    </div>
  );
}
