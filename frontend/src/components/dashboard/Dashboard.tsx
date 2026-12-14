'use client';

import Link from 'next/link';
import { useMemo } from 'react';
import { groupSubjectsByDiscipline, SubjectOverview } from '@/lib/content';
import {
  ACCURACY_LOW,
  ACCURACY_TARGET,
  MIN_ATTEMPTS_FOR_DIAGNOSIS,
  accuracyClassName,
  accuracyFromSummaries,
  accuracyOf,
  attemptsByDay,
  attemptsInLastDays,
  summarizeAttemptsBySkill,
} from '@/lib/progress';
import { useProgress } from '@/lib/useProgress';

type DashboardProps = {
  subjects: SubjectOverview[];
};

export default function Dashboard({ subjects }: DashboardProps) {
  const { attempts, ready } = useProgress();

  const weekAttempts = useMemo(
    () => attemptsInLastDays(attempts, 7),
    [attempts]
  );
  const weekAccuracy = accuracyOf(weekAttempts);
  const days = useMemo(() => attemptsByDay(attempts, 7), [attempts]);
  const maxDay = Math.max(1, ...days.map((day) => day.count));
  const summaries = useMemo(
    () => summarizeAttemptsBySkill(attempts),
    [attempts]
  );

  const disciplinePerformance = useMemo(
    () =>
      groupSubjectsByDiscipline(subjects)
        .map((group) => {
          const skillIds = group.subjects.flatMap((subject) =>
            subject.skills.map((skill) => skill.id)
          );
          const answerCount = skillIds.reduce(
            (total, id) => total + (summaries.get(id)?.count ?? 0),
            0
          );
          return {
            discipline: group.id,
            label: group.label,
            answerCount,
            accuracy: accuracyFromSummaries(summaries, skillIds),
          };
        })
        .sort((a, b) => a.label.localeCompare(b.label, 'pt-BR')),
    [subjects, summaries]
  );

  const mostStudied = disciplinePerformance.reduce<{
    label: string;
    answerCount: number;
  } | null>((current, discipline) => {
    if (
      discipline.answerCount > 0 &&
      (!current || discipline.answerCount > current.answerCount)
    ) {
      return { label: discipline.label, answerCount: discipline.answerCount };
    }
    return current;
  }, null);

  const mostStudiedLabel = mostStudied ? mostStudied.label : '—';

  const weakSkills = useMemo(
    () =>
      subjects
        .flatMap((subject) =>
          subject.skills.map((skill) => {
            const summary = summaries.get(skill.id);
            const answerCount = summary?.count ?? 0;
            const accuracy =
              !summary || answerCount === 0
                ? null
                : Math.round((summary.correct / answerCount) * 100);
            return {
              ...skill,
              subjectTitle: subject.title,
              answerCount,
              accuracy,
            };
          })
        )
        .filter(
          (skill) =>
            skill.accuracy !== null &&
            skill.answerCount >= MIN_ATTEMPTS_FOR_DIAGNOSIS &&
            skill.accuracy < ACCURACY_LOW
        )
        .sort((a, b) => (a.accuracy ?? 0) - (b.accuracy ?? 0))
        .slice(0, 3),
    [subjects, summaries]
  );

  return (
    <div aria-busy={!ready}>
      <h1>Painel</h1>
      <p className="lead">Seu desempenho recente e onde focar.</p>

      {subjects.length === 0 ? (
        <div className="card empty">
          <h2>Catálogo vazio</h2>
          <p>O conteúdo ainda está sendo preparado. Volte em breve.</p>
        </div>
      ) : (
        <div className="stack">
          <div className="grid g3">
            <div className="card stat">
              <b>{weekAttempts.length}</b>
              <span>questões nos últimos 7 dias</span>
            </div>
            <div className="card stat">
              <b>{weekAccuracy === null ? '—' : `${weekAccuracy}%`}</b>
              <span>de acerto nos últimos 7 dias</span>
            </div>
            <div className="card stat">
              <b className="word">{mostStudiedLabel}</b>
              <span>disciplina mais estudada</span>
            </div>
          </div>

          <div className="grid g2">
            <div className="card">
              <h2>Desempenho por disciplina</h2>
              {disciplinePerformance.map((discipline) => {
                const value = discipline.accuracy ?? 0;
                const className = accuracyClassName(discipline.accuracy);

                return (
                  <div className="bar" key={discipline.discipline}>
                    <div>
                      <span>{discipline.label}</span>
                      <span>
                        {discipline.accuracy === null
                          ? 'sem dados'
                          : `${discipline.accuracy}%`}
                      </span>
                    </div>
                    <span className={`track ${className}`}>
                      <i style={{ width: `${value}%` }} />
                      <u
                        style={{ left: `${ACCURACY_TARGET}%` }}
                        aria-hidden="true"
                      />
                    </span>
                  </div>
                );
              })}
              <p className="small muted">
                A linha escura é a meta de {ACCURACY_TARGET}%. O progresso fica
                salvo neste navegador.
              </p>
            </div>

            <div className="card">
              <h2>Pontos fracos agora</h2>
              {weakSkills.length > 0 ? (
                <>
                  {weakSkills.map((skill) => (
                    <div className="topic" key={skill.id}>
                      <div className="row sp">
                        <span>{skill.name}</span>
                        <span className="chip a">{skill.accuracy}%</span>
                      </div>
                    </div>
                  ))}
                  <Link
                    href={`/praticar?skill=${weakSkills[0].id}`}
                    className="btn o mt-16"
                  >
                    Praticar o ponto mais fraco
                  </Link>
                </>
              ) : (
                <>
                  <p className="muted small">
                    Ainda não há dados suficientes. Responda algumas questões
                    para descobrir onde focar.
                  </p>
                  <Link href="/praticar" className="btn o mt-16">
                    Ir para Praticar
                  </Link>
                </>
              )}
            </div>
          </div>

          <div className="card">
            <h2>Questões por dia</h2>
            <svg
              viewBox="0 0 280 128"
              style={{ width: '100%', maxWidth: 520 }}
              role="img"
              aria-label="Questões respondidas por dia na última semana"
              aria-describedby="weekly-attempts-table"
            >
              {days.map((day, index) => {
                const height = (day.count / maxDay) * 72;
                const x = index * 40 + 8;
                const y = 96 - height;
                return (
                  <g key={day.date}>
                    <rect
                      x={x}
                      y={y}
                      width={26}
                      height={Math.max(height, 2)}
                      rx={4}
                      fill={day.count ? 'var(--blue)' : 'var(--line)'}
                    />
                    <text
                      x={x + 13}
                      y={116}
                      fontSize={11}
                      textAnchor="middle"
                      fill="var(--ink2)"
                    >
                      {day.label}
                    </text>
                    {day.count > 0 ? (
                      <text
                        x={x + 13}
                        y={y - 6}
                        fontSize={11}
                        textAnchor="middle"
                        fill="var(--ink)"
                      >
                        {day.count}
                      </text>
                    ) : null}
                  </g>
                );
              })}
            </svg>
            <ul id="weekly-attempts-table" className="sr-only">
              {days.map((day) => (
                <li key={day.date}>
                  {day.date}: {day.count}{' '}
                  {day.count === 1 ? 'questão' : 'questões'}
                </li>
              ))}
            </ul>
            <p className="small muted" style={{ marginTop: 8 }}>
              Cada resposta enviada entra neste gráfico, inclusive quando você
              erra.
            </p>
          </div>
        </div>
      )}
    </div>
  );
}
