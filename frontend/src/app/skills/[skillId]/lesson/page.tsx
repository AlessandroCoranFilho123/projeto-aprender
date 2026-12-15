import type { Metadata } from 'next';
import { connection } from 'next/server';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import MarkdownRenderer from '@/components/MarkdownRenderer';
import ContentError from '@/components/content/ContentError';
import { api, Lesson } from '@/services/api';
import { ApiError, friendlyApiMessage } from '@/services/api-error';
import { findSkillContext, SkillContext } from '@/lib/content';

interface Props {
  params: Promise<{ skillId: string }>;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  await connection();
  const { skillId } = await params;
  try {
    const lesson = await api.getLesson(skillId);
    return { title: lesson.title };
  } catch {
    return { title: 'Lição' };
  }
}

type Loaded =
  | { ok: true; context: SkillContext; lesson: Lesson }
  | { ok: false; message: string };

async function load(skillId: string): Promise<Loaded> {
  try {
    const [context, lesson] = await Promise.all([
      findSkillContext(skillId),
      api.getLesson(skillId),
    ]);
    return { ok: true, context, lesson };
  } catch (error) {
    if (error instanceof ApiError && error.kind === 'not-found') {
      notFound();
    }
    return { ok: false, message: friendlyApiMessage(error) };
  }
}

export default async function LessonPage({ params }: Props) {
  await connection();
  const { skillId } = await params;
  const loaded = await load(skillId);

  if (!loaded.ok) {
    return <ContentError message={loaded.message} />;
  }

  const { context, lesson } = loaded;

  return (
    <div>
      <Link href={`/subjects/${context.subjectId}`} className="back">
        ← Voltar para a trilha
      </Link>

      <div className="meta" style={{ maxWidth: 880, marginBottom: 10 }}>
        <span>
          <span className="chip n">{context.subjectTitle}</span>{' '}
          <span className="chip">{context.skill.name}</span>
        </span>
        <span>Teoria e exemplos</span>
      </div>

      <article className="sheet">
        <h1 style={{ marginBottom: 18 }}>{lesson.title}</h1>
        <MarkdownRenderer markdown={lesson.contentMarkdown} />

        <div className="row" style={{ marginTop: 26 }}>
          <Link href={`/skills/${skillId}/questions`} className="btn">
            Praticar com questões
          </Link>
          <Link href={`/subjects/${context.subjectId}`} className="btn o">
            Voltar à trilha
          </Link>
        </div>
      </article>
    </div>
  );
}
