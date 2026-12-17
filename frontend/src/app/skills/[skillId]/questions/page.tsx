import type { Metadata } from 'next';
import { connection } from 'next/server';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import PracticeRunner from '@/components/practice/PracticeRunner';
import ContentError from '@/components/content/ContentError';
import {
  findSkillContext,
  loadPracticeSession,
  SkillContext,
} from '@/lib/content';
import { PracticeSessionResponse } from '@/services/api';
import { ApiError, friendlyApiMessage } from '@/services/api-error';

interface Props {
  params: Promise<{ skillId: string }>;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  await connection();
  const { skillId } = await params;
  try {
    const context = await findSkillContext(skillId);
    return { title: `Praticar ${context.skill.name}` };
  } catch {
    return { title: 'Praticar' };
  }
}

type Loaded =
  | { ok: true; context: SkillContext; session: PracticeSessionResponse }
  | { ok: false; message: string };

async function load(skillId: string): Promise<Loaded> {
  try {
    const [context, session] = await Promise.all([
      findSkillContext(skillId),
      loadPracticeSession(skillId, { limit: 10 }),
    ]);
    return { ok: true, context, session };
  } catch (error) {
    if (error instanceof ApiError && error.kind === 'not-found') {
      notFound();
    }
    return { ok: false, message: friendlyApiMessage(error) };
  }
}

export default async function QuestionsPage({ params }: Props) {
  await connection();
  const { skillId } = await params;
  const loaded = await load(skillId);

  if (!loaded.ok) {
    return <ContentError message={loaded.message} />;
  }

  const { context, session } = loaded;

  return (
    <div>
      <Link href={`/skills/${skillId}/lesson`} className="back">
        ← Voltar à lição
      </Link>
      <h1>Praticar</h1>
      <div className="meta" style={{ marginBottom: 14 }}>
        <span className="chip">{context.skill.name}</span>
        <span className="chip n">{context.subjectTitle}</span>
        <span className="small muted">
          {session.availableCount}{' '}
          {session.availableCount === 1
            ? 'questão disponível'
            : 'questões disponíveis'}
        </span>
      </div>

      <PracticeRunner
        key={`${skillId}-${session.items.map((item) => item.id).join('-')}`}
        questions={session.items}
        skillId={skillId}
        skillName={context.skill.name}
        subjectTitle={context.subjectTitle}
        subjectId={context.subjectId}
      />
    </div>
  );
}
