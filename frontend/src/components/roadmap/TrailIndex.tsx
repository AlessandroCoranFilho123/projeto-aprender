'use client';

import Link from 'next/link';
import { groupSubjectsByDiscipline, SubjectOverview } from '@/lib/content';
import {
  accuracyClassName,
  accuracyFromSummaries,
  summarizeAttemptsBySkill,
} from '@/lib/progress';
import { useMemo } from 'react';
import { useProgress } from '@/lib/useProgress';

type TrailIndexProps = {
  subjects: SubjectOverview[];
};

export default function TrailIndex({ subjects }: TrailIndexProps) {
  const { attempts } = useProgress();
  const summaries = useMemo(
    () => summarizeAttemptsBySkill(attempts),
    [attempts]
  );

  const disciplines = useMemo(
    () =>
      groupSubjectsByDiscipline(subjects).map((group) => {
        const skillIds = group.subjects.flatMap((subject) =>
          subject.skills.map((skill) => skill.id)
        );
        return {
          discipline: group.id,
          label: group.label,
          themeCount: group.subjects.length,
          skillCount: skillIds.length,
          accuracy: accuracyFromSummaries(summaries, skillIds),
        };
      }),
    [subjects, summaries]
  );

  return (
    <div>
      <h1>Trilha</h1>
      <p className="lead">
        Escolha uma disciplina para ver os temas, do básico ao avançado.
      </p>

      {disciplines.length === 0 ? (
        <div className="card empty">
          <h2>Catálogo vazio</h2>
          <p>
            Nenhum tema foi publicado ainda. Rode o importador de conteúdo ou
            volte mais tarde.
          </p>
        </div>
      ) : (
        <div className="grid g2">
          {disciplines.map((discipline) => {
            const value = discipline.accuracy ?? 0;
            const className = accuracyClassName(discipline.accuracy);

            return (
              <Link
                href={`/disciplinas/${encodeURIComponent(discipline.discipline)}`}
                className="card"
                key={discipline.discipline}
              >
                <div className="row sp" style={{ alignItems: 'flex-start' }}>
                  <div>
                    <span className="chip n">Disciplina</span>
                    <h2 style={{ margin: '8px 0 4px' }}>{discipline.label}</h2>
                  </div>
                  <span
                    className={`chip ${discipline.accuracy === null ? 'n' : 'g'}`}
                  >
                    {discipline.accuracy === null
                      ? 'novo'
                      : `${discipline.accuracy}% acerto`}
                  </span>
                </div>
                <p className="small muted" style={{ margin: '0 0 8px' }}>
                  {discipline.themeCount}{' '}
                  {discipline.themeCount === 1 ? 'tema' : 'temas'} ·{' '}
                  {discipline.skillCount}{' '}
                  {discipline.skillCount === 1 ? 'habilidade' : 'habilidades'}
                </p>
                <span className={`track ${className}`}>
                  <i style={{ width: `${value}%` }} />
                </span>
              </Link>
            );
          })}
        </div>
      )}
    </div>
  );
}
