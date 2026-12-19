'use client';

import Link from 'next/link';
import {
  disciplineIcon,
  groupSubjectsByDiscipline,
  SubjectOverview,
} from '@/lib/content';
import { distinctAttemptedQuestions, progressPercent } from '@/lib/progress';
import { useMemo } from 'react';
import { useProgress } from '@/lib/useProgress';
import TrailSearch from './TrailSearch';

type TrailIndexProps = {
  subjects: SubjectOverview[];
};

export default function TrailIndex({ subjects }: TrailIndexProps) {
  const { attempts } = useProgress();

  const disciplines = useMemo(
    () =>
      groupSubjectsByDiscipline(subjects).map((group) => {
        const skillIds = group.subjects.flatMap((subject) =>
          subject.skills.map((skill) => skill.id)
        );
        const questionCount = group.subjects.reduce(
          (total, subject) => total + subject.questionCount,
          0
        );
        const done = distinctAttemptedQuestions(attempts, skillIds);
        return {
          discipline: group.id,
          label: group.label,
          themeCount: group.subjects.length,
          skillCount: skillIds.length,
          progress: progressPercent(done, questionCount),
        };
      }),
    [subjects, attempts]
  );

  return (
    <div>
      <h1>Trilha</h1>

      {disciplines.length === 0 ? (
        <div className="card empty">
          <h2>Catálogo vazio</h2>
          <p>O conteúdo ainda está sendo preparado. Volte em breve.</p>
        </div>
      ) : (
        <TrailSearch subjects={subjects}>
          <div className="grid g2">
            {disciplines.map((discipline) => {
              const value = discipline.progress;

              return (
                <Link
                  href={`/disciplinas/${encodeURIComponent(discipline.discipline)}`}
                  className="card"
                  key={discipline.discipline}
                >
                  <div className="row sp" style={{ alignItems: 'flex-start' }}>
                    <div>
                      <span className="chip n">Disciplina</span>
                      <h2 style={{ margin: '8px 0 4px' }}>
                        <span aria-hidden="true">
                          {disciplineIcon(discipline.discipline)}
                        </span>{' '}
                        {discipline.label}
                      </h2>
                    </div>
                    <span className="chip n">
                      {discipline.progress}% progresso
                    </span>
                  </div>
                  <p className="small muted" style={{ margin: '0 0 8px' }}>
                    {discipline.themeCount}{' '}
                    {discipline.themeCount === 1 ? 'tema' : 'temas'} ·{' '}
                    {discipline.skillCount}{' '}
                    {discipline.skillCount === 1 ? 'habilidade' : 'habilidades'}
                  </p>
                  <span className="track hi">
                    <i style={{ width: `${value}%` }} />
                  </span>
                </Link>
              );
            })}
          </div>
        </TrailSearch>
      )}
    </div>
  );
}
