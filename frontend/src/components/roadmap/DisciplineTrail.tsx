'use client';

import Link from 'next/link';
import React from 'react';
import { disciplineLabel, SubjectOverview } from '@/lib/content';
import { accuracyOf, attemptsForSkills } from '@/lib/progress';
import { useProgress } from '@/lib/useProgress';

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
      <h1>{disciplineLabel(discipline)}</h1>
      <p className="lead">
        Os temas aparecem em ordem, do básico ao avançado. Comece pelo primeiro
        e avance no seu ritmo.
      </p>

      <div className="grid g2">
        {subjects.map((subject, index) => {
          const accuracy = accuracyOf(
            attemptsForSkills(
              attempts,
              subject.skills.map((skill) => skill.id)
            )
          );
          const value = accuracy ?? 0;
          const className =
            accuracy === null
              ? ''
              : value < 45
                ? 'low'
                : value >= 75
                  ? 'hi'
                  : '';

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
                <span className={`chip ${accuracy === null ? 'n' : 'g'}`}>
                  {accuracy === null ? 'novo' : `${accuracy}% acerto`}
                </span>
              </div>
              <p className="small muted" style={{ margin: '0 0 8px' }}>
                {subject.skills.length}{' '}
                {subject.skills.length === 1 ? 'habilidade' : 'habilidades'}
              </p>
              <span className={`track ${className}`}>
                <i style={{ width: `${value}%` }} />
              </span>
            </Link>
          );
        })}
      </div>
    </div>
  );
}
