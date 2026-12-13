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

export const dynamic = 'force-dynamic';

interface Props {
  params: Promise<{ skillId: string }>;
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
      <p className="lead">
        {context.skill.name} · {session.availableCount}{' '}
        {session.availableCount === 1
          ? 'questão disponível'
          : 'questões disponíveis'}{' '}
        · {session.items.length} nesta sessão. A correção é feita no servidor.
      </p>

      <PracticeRunner
        key={`${skillId}-${session.items.map((item) => item.id).join('-')}`}
        questions={session.items}
        skillId={skillId}
        skillName={context.skill.name}
        subjectTitle={context.subjectTitle}
      />
    </div>
  );
}
