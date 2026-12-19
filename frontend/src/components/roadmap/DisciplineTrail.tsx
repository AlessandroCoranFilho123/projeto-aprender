'use client';

import Link from 'next/link';
import {
  disciplineIcon,
  disciplineLabel,
  SubjectOverview,
} from '@/lib/content';
import { distinctAttemptedQuestions, progressPercent } from '@/lib/progress';
import { useProgress } from '@/lib/useProgress';
import TrailSearch from './TrailSearch';

type DisciplineTrailProps = {
  discipline: string;
  subjects: SubjectOverview[];
};

export default function DisciplineTrail({
  discipline,
  subjects,
}: DisciplineTrailProps) {
  const { attempts } = useProgress();

  return (
    <div>
      <Link href="/subjects" className="back">
        ← Voltar para disciplinas
      </Link>
      <h1>
        <span aria-hidden="true">{disciplineIcon(discipline)}</span>{' '}
        {disciplineLabel(discipline)}
      </h1>

      <TrailSearch subjects={subjects} discipline={discipline}>
        <div className="grid g2">
          {subjects.map((subject, index) => {
            const skillIds = subject.skills.map((skill) => skill.id);
            const value = progressPercent(
              distinctAttemptedQuestions(attempts, skillIds),
              subject.questionCount
            );

            return (
              <Link
                href={`/subjects/${subject.id}`}
                className="card"
                key={subject.id}
              >
                <div className="row sp" style={{ alignItems: 'flex-start' }}>
                  <div>
                    <span className="chip n">Tema {index + 1}</span>
                    <h2 style={{ margin: '8px 0 4px' }}>{subject.title}</h2>
                  </div>
                  <span className="chip n">{value}% progresso</span>
                </div>
                <p className="small muted" style={{ margin: '0 0 8px' }}>
                  {subject.skills.length}{' '}
                  {subject.skills.length === 1 ? 'habilidade' : 'habilidades'}
                </p>
                <span className="track hi">
                  <i style={{ width: `${value}%` }} />
                </span>
              </Link>
            );
          })}
        </div>
      </TrailSearch>
    </div>
  );
}
