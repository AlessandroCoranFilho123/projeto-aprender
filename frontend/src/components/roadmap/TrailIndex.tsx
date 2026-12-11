'use client';

import Link from 'next/link';
import React from 'react';
import { disciplineLabel, SubjectOverview } from '@/lib/content';
import { accuracyOf, attemptsForSkills } from '@/lib/progress';
import { useProgress } from '@/lib/useProgress';

type TrailIndexProps = {
  subjects: SubjectOverview[];
};

export default function TrailIndex({ subjects }: TrailIndexProps) {
  const { attempts } = useProgress();

  const byDiscipline = new Map<string, SubjectOverview[]>();
  for (const subject of subjects) {
    const list = byDiscipline.get(subject.discipline) ?? [];
    list.push(subject);
    byDiscipline.set(subject.discipline, list);
  }

  const disciplines = [...byDiscipline.entries()]
    .map(([discipline, items]) => {
      const skillIds = items.flatMap((item) =>
        item.skills.map((skill) => skill.id)
      );
      return {
        discipline,
        label: disciplineLabel(discipline),
        themeCount: items.length,
        skillCount: skillIds.length,
        questionCount: items.reduce((total, item) => total + item.questionCount, 0),
        accuracy: accuracyOf(attemptsForSkills(attempts, skillIds)),
      };
    })
    .sort((a, b) => a.label.localeCompare(b.label, 'pt-BR'));

  return (
    <div>
      <h1>Trilha</h1>
      <p className="lead">
        Escolha uma disciplina para ver os temas, do básico ao avançado.
      </p>

      {disciplines.length === 0 ? (
        <div className="card empty">
          <h2>Conteúdo indisponível</h2>
          <p>
            Não foi possível carregar as disciplinas. Verifique se o backend
            está rodando e recarregue a página.
          </p>
          <code>start-dev.bat</code>
        </div>
      ) : (
        <div className="grid g2">
          {disciplines.map((discipline) => {
            const value = discipline.accuracy ?? 0;
            const className =
              discipline.accuracy === null
                ? ''
                : value < 45
                  ? 'low'
                  : value >= 75
                    ? 'hi'
                    : '';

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
                  <span className={`chip ${discipline.accuracy === null ? 'n' : 'g'}`}>
                    {discipline.accuracy === null
                      ? 'novo'
                      : `${discipline.accuracy}% médio`}
                  </span>
                </div>
                <p className="small muted" style={{ margin: '0 0 8px' }}>
                  {discipline.themeCount}{' '}
                  {discipline.themeCount === 1 ? 'tema' : 'temas'} ·{' '}
                  {discipline.skillCount} habilidades · {discipline.questionCount}{' '}
                  questões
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
