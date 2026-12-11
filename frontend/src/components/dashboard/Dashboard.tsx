'use client';

import Link from 'next/link';
import React from 'react';
import { disciplineLabel, SubjectOverview } from '@/lib/content';
import {
  accuracyOf,
  attemptsByDay,
  attemptsForSkill,
  attemptsForSkills,
  attemptsInLastDays,
} from '@/lib/progress';
import { useProgress } from '@/lib/useProgress';

type DashboardProps = {
  subjects: SubjectOverview[];
};

export default function Dashboard({ subjects }: DashboardProps) {
  const { attempts, ready } = useProgress();

  const weekAttempts = attemptsInLastDays(attempts, 7);
  const weekAccuracy = accuracyOf(weekAttempts) ?? accuracyOf(attempts);
  const days = attemptsByDay(attempts, 7);
  const maxDay = Math.max(1, ...days.map((day) => day.count));

  const attemptsByDiscipline = new Map<string, number>();
  for (const subject of subjects) {
    const count = attemptsForSkills(
      attempts,
      subject.skills.map((skill) => skill.id)
    ).length;
    attemptsByDiscipline.set(
      subject.discipline,
      (attemptsByDiscipline.get(subject.discipline) ?? 0) + count
    );
  }
  let mostStudiedDiscipline: string | null = null;
  let mostStudiedCount = 0;
  for (const [discipline, count] of attemptsByDiscipline) {
    if (count > mostStudiedCount) {
      mostStudiedCount = count;
      mostStudiedDiscipline = discipline;
    }
  }
  const mostStudiedLabel = mostStudiedDiscipline
    ? disciplineLabel(mostStudiedDiscipline)
    : subjects[0]
      ? disciplineLabel(subjects[0].discipline)
      : '—';

  const skillIdsByDiscipline = new Map<string, string[]>();
  for (const subject of subjects) {
    const skillIds = skillIdsByDiscipline.get(subject.discipline) ?? [];
    skillIds.push(...subject.skills.map((skill) => skill.id));
    skillIdsByDiscipline.set(subject.discipline, skillIds);
  }

  const disciplinePerformance = [...skillIdsByDiscipline.entries()]
    .map(([discipline, skillIds]) => {
      const disciplineAttempts = attemptsForSkills(attempts, skillIds);
      return {
        discipline,
        label: disciplineLabel(discipline),
        answerCount: disciplineAttempts.length,
        accuracy: accuracyOf(disciplineAttempts),
      };
    })
    .sort((a, b) => a.label.localeCompare(b.label, 'pt-BR'));

  const weakSkills = subjects
    .flatMap((subject) =>
      subject.skills.map((skill) => {
        const skillAttempts = attemptsForSkill(attempts, skill.id);
        return {
          ...skill,
          subjectTitle: subject.title,
          answerCount: skillAttempts.length,
          accuracy: accuracyOf(skillAttempts),
        };
      })
    )
    .filter(
      (skill) =>
        skill.accuracy !== null && skill.answerCount > 0 && skill.accuracy < 60
    )
    .sort((a, b) => (a.accuracy ?? 0) - (b.accuracy ?? 0))
    .slice(0, 3);

  return (
    <div aria-busy={!ready}>
      <h1>Painel</h1>
      <p className="lead">Seu desempenho recente e onde focar.</p>

      {subjects.length === 0 ? (
        <div className="card empty">
          <h2>Conteúdo indisponível</h2>
          <p>
            Não foi possível carregar os temas. Verifique se o backend está
            rodando e recarregue a página.
          </p>
          <code>start-dev.bat</code>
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
              <span>de acerto recente</span>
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
                const className =
                  discipline.accuracy === null
                    ? ''
                    : value < 45
                      ? 'low'
                      : value >= 75
                        ? 'hi'
                        : '';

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
                      <u style={{ left: '75%' }} aria-hidden="true" />
                    </span>
                  </div>
                );
              })}
              <p className="small muted">
                A linha escura é a meta de 75%. O progresso fica salvo neste
                navegador.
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
                      fill={day.count ? '#2B50E6' : '#CBD4E3'}
                    />
                    <text
                      x={x + 13}
                      y={116}
                      fontSize={11}
                      textAnchor="middle"
                      fill="#4A5873"
                    >
                      {day.label}
                    </text>
                    {day.count > 0 ? (
                      <text
                        x={x + 13}
                        y={y - 6}
                        fontSize={11}
                        textAnchor="middle"
                        fill="#14213D"
                      >
                        {day.count}
                      </text>
                    ) : null}
                  </g>
                );
              })}
            </svg>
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
