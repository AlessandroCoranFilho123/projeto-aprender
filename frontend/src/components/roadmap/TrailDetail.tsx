'use client';

import Link from 'next/link';
import React from 'react';
import { disciplineLabel, SubjectOverview } from '@/lib/content';
import {
  ACCURACY_LOW,
  WEAK_PREREQUISITE_ACCURACY,
  accuracyClassName,
  accuracyOf,
  attemptsForSkill,
  masteredSkillIds,
} from '@/lib/progress';
import { useProgress } from '@/lib/useProgress';

type TrailDetailProps = {
  subject: SubjectOverview;
};

const LEVEL_NAMES = ['Básico', 'Intermediário', 'Avançado'] as const;

function levelOf(orderIndex: number): number {
  if (orderIndex >= 300) return 2;
  if (orderIndex >= 200) return 1;
  return 0;
}

export default function TrailDetail({ subject }: TrailDetailProps) {
  const { attempts } = useProgress();
  const mastered = masteredSkillIds(attempts);
  const sorted = [...subject.skills].sort(
    (a, b) => a.orderIndex - b.orderIndex
  );
  const skillsByCode = new Map(sorted.map((skill) => [skill.code, skill]));

  const levels = LEVEL_NAMES.map((name, index) => ({
    name,
    skills: sorted.filter((skill) => levelOf(skill.orderIndex) === index),
  })).filter((level) => level.skills.length > 0);
  const practiceSkills = sorted.filter(
    (skill) => skill.questionCount > 0
  ).length;

  return (
    <div>
      <Link
        href={`/disciplinas/${encodeURIComponent(subject.discipline)}`}
        className="back"
      >
        ← Voltar para {disciplineLabel(subject.discipline)}
      </Link>
      <h1>{subject.title}</h1>
      <p className="lead">
        Do básico ao avançado. Você pode pular etapas; avisamos quando faltar
        base.
      </p>
      <p className="small muted">
        Prática disponível em {practiceSkills} de {sorted.length} habilidades
        deste tema. As demais têm teoria e entram na prática quando receberem
        questões.
      </p>

      {levels.map((level) => (
        <section className="lvl" key={level.name}>
          <h2>{level.name}</h2>
          <div className="steps">
            {level.skills.map((skill) => {
              const skillAttempts = attemptsForSkill(attempts, skill.id);
              const accuracy = accuracyOf(skillAttempts);
              const isMastered = mastered.has(skill.id);
              const status =
                accuracy === null
                  ? { label: 'Não iniciado', className: 'n', color: '#9AA6BD' }
                  : isMastered
                    ? {
                        label: `Dominado ${accuracy}%`,
                        className: 'g',
                        color: '#1F9D6B',
                      }
                    : accuracy >= ACCURACY_LOW
                      ? {
                          label: `Em andamento ${accuracy}%`,
                          className: '',
                          color: '#2B50E6',
                        }
                      : {
                          label: `Revisar ${accuracy}%`,
                          className: 'a',
                          color: '#E4572E',
                        };

              const weakPrerequisites = (skill.prerequisiteCodes ?? [])
                .map((code) => skillsByCode.get(code))
                .filter(
                  (
                    prerequisite
                  ): prerequisite is NonNullable<typeof prerequisite> =>
                    Boolean(prerequisite)
                )
                .map((prerequisite) => ({
                  name: prerequisite.name,
                  accuracy: accuracyOf(
                    attemptsForSkill(attempts, prerequisite.id)
                  ),
                  attempts: attemptsForSkill(attempts, prerequisite.id).length,
                }))
                .filter(
                  (prerequisite) =>
                    prerequisite.attempts > 0 &&
                    prerequisite.accuracy !== null &&
                    prerequisite.accuracy < WEAK_PREREQUISITE_ACCURACY
                );

              const dotStyle: React.CSSProperties = {
                borderColor: status.color,
                background: mastered.has(skill.id) ? status.color : undefined,
              };

              return (
                <article className="step" key={skill.id}>
                  <i className="dot" style={dotStyle} aria-hidden="true" />
                  <div className="row sp" style={{ alignItems: 'flex-start' }}>
                    <div>
                      <b>{skill.name}</b>
                      {skill.description ? (
                        <p
                          className="small muted"
                          style={{ margin: '4px 0 0' }}
                        >
                          {skill.description}
                        </p>
                      ) : null}
                    </div>
                    <span className={`chip ${status.className}`}>
                      {status.label}
                    </span>
                  </div>

                  {skillAttempts.length > 0 ? (
                    <span
                      className={`track ${accuracyClassName(accuracy)}`}
                      style={{ marginTop: 10 }}
                    >
                      <i style={{ width: `${accuracy ?? 0}%` }} />
                    </span>
                  ) : null}

                  {weakPrerequisites.length > 0 ? (
                    <p className="wn">
                      Base fraca:{' '}
                      {weakPrerequisites
                        .map(
                          (prerequisite) =>
                            `${prerequisite.name} (${prerequisite.accuracy}%)`
                        )
                        .join(', ')}
                      .
                    </p>
                  ) : null}

                  <div className="row" style={{ marginTop: 12 }}>
                    <Link
                      href={`/skills/${skill.id}/lesson`}
                      className="btn o sm"
                    >
                      Estudar teoria
                    </Link>
                    {skill.questionCount > 0 ? (
                      <Link
                        href={`/skills/${skill.id}/questions`}
                        className="btn sm"
                      >
                        Praticar este tema
                      </Link>
                    ) : (
                      <span className="chip n">Prática em breve</span>
                    )}
                    <span className="small muted">
                      {skill.questionCount}{' '}
                      {skill.questionCount === 1 ? 'questão' : 'questões'}
                    </span>
                  </div>
                </article>
              );
            })}
          </div>
        </section>
      ))}
    </div>
  );
}
