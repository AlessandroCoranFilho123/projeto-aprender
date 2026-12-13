import Link from 'next/link';
import PracticeRunner from '@/components/practice/PracticeRunner';
import { findSkillContext, loadSkillQuestions } from '@/lib/content';

export const dynamic = 'force-dynamic';

interface Props {
  params: Promise<{ skillId: string; questionId: string }>;
}

export default async function QuestionPage({ params }: Props) {
  const { skillId, questionId } = await params;
  const [context, questions] = await Promise.all([
    findSkillContext(skillId),
    loadSkillQuestions(skillId),
  ]);

  const startIndex = questions.findIndex(
    (question) => question.id === questionId
  );
  const sessionQuestions =
    startIndex > 0 ? questions.slice(startIndex) : questions;
  const skillName = context?.skill.name ?? 'Prática';
  const subjectTitle = context?.subject.title ?? 'Projeto Aprender';

  return (
    <div>
      <Link href={`/skills/${skillId}/questions`} className="back">
        ← Voltar à prática
      </Link>
      <h1>Praticar</h1>
      <p className="lead">
        {skillName}
        {startIndex > 0
          ? ` · começando pela questão ${startIndex + 1}`
          : ` · ${questions.length} questões`}
      </p>

      <PracticeRunner
        key={`${skillId}-${sessionQuestions[0]?.id ?? 'empty'}-${sessionQuestions.length}`}
        questions={sessionQuestions}
        skillId={skillId}
        skillName={skillName}
        subjectTitle={subjectTitle}
      />
    </div>
  );
}
