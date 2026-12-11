import Link from 'next/link';
import { api } from '@/services/api';
import MarkdownRenderer from '@/components/MarkdownRenderer';
import { findSkillContext } from '@/lib/content';

export const dynamic = 'force-dynamic';

interface Props {
  params: Promise<{ skillId: string }>;
}

export default async function LessonPage({ params }: Props) {
  const { skillId } = await params;

  const [context, lesson] = await Promise.all([
    findSkillContext(skillId),
    api.getLesson(skillId),
  ]);

  return (
    <div>
      <Link
        href={context ? `/subjects/${context.subject.id}` : '/subjects'}
        className="back"
      >
        ← Voltar para a trilha
      </Link>

      <div className="meta" style={{ maxWidth: 880, marginBottom: 10 }}>
        <span>
          {context ? (
            <>
              <span className="chip n">{context.subject.title}</span>{' '}
              <span className="chip">{context.skill.name}</span>
            </>
          ) : (
            <span className="chip n">Lição</span>
          )}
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
          <Link
            href={context ? `/subjects/${context.subject.id}` : '/subjects'}
            className="btn o"
          >
            Voltar à trilha
          </Link>
        </div>
      </article>
    </div>
  );
}
