'use client';

import Link from 'next/link';
import React, { useMemo } from 'react';
import { disciplineLabel, SubjectOverview } from '@/lib/content';
import {
  ACCURACY_LOW,
  MIN_ATTEMPTS_FOR_DIAGNOSIS,
  currentAccuracyBySkill,
  distinctAttemptedQuestions,
  masteredSkillIds,
  progressPercent,
  summarizeAttemptsBySkill,
} from '@/lib/progress';
import { useProgress } from '@/lib/useProgress';
import SubjectResources from './SubjectResources';

type PrerequisiteSkill = {
  id: string;
  code: string;
  name: string;
};

type TrailDetailProps = {
  subject: SubjectOverview;
  /** Pré-requisitos que podem estar em outros temas; sem eles o aviso de base fraca nunca aparece fora deste tema. */
  prerequisiteSkills?: PrerequisiteSkill[];
};

const LEVEL_NAMES = ['Básico', 'Intermediário', 'Avançado'] as const;

function levelOf(orderIndex: number): number {
  if (orderIndex >= 300) return 2;
  if (orderIndex >= 200) return 1;
  return 0;
}

export default function TrailDetail({
  subject,
  prerequisiteSkills = [],
}: TrailDetailProps) {
  const { attempts } = useProgress();
  const mastered = useMemo(() => masteredSkillIds(attempts), [attempts]);
  const summaries = useMemo(
    () => summarizeAttemptsBySkill(attempts),
    [attempts]
  );
  // Rótulos de desempenho usam a acurácia atual (última tentativa por questão);
  // o histórico completo fica só como gate de volume no aviso de base fraca.
  const currentAccuracies = useMemo(
    () => currentAccuracyBySkill(attempts),
    [attempts]
  );
  const sorted = useMemo(
    () => [...subject.skills].sort((a, b) => a.orderIndex - b.orderIndex),
    [subject.skills]
  );
  const skillsByCode = useMemo(() => {
    const map = new Map<string, PrerequisiteSkill>();
    for (const skill of prerequisiteSkills) {
      map.set(skill.code, skill);
    }
    for (const skill of sorted) {
      map.set(skill.code, skill);
    }
    return map;
  }, [sorted, prerequisiteSkills]);

  const levels = LEVEL_NAMES.map((name, index) => ({
    name,
    skills: sorted.filter((skill) => levelOf(skill.orderIndex) === index),
  })).filter((level) => level.skills.length > 0);
  return (
    <div>
      <Link
        href={`/disciplinas/${encodeURIComponent(subject.discipline)}`}
        className="back"
      >
        ← Voltar para {disciplineLabel(subject.discipline)}
      </Link>
      <h1>{subject.title}</h1>

      <SubjectResources resources={subject.resources ?? []} />

      {levels.map((level) => (
        <section className="lvl" key={level.name}>
          <h2>{level.name}</h2>
          <div className="steps">
            {level.skills.map((skill) => {
              const accuracy = currentAccuracies.get(skill.id) ?? null;
              const isMastered = mastered.has(skill.id);
              const status =
                accuracy === null
                  ? {
                      label: 'Não iniciado',
                      className: 'n',
                      color: 'var(--muted)',
                    }
                  : isMastered
                    ? {
                        label: `Dominado ${accuracy}%`,
                        className: 'g',
                        color: 'var(--green)',
                      }
                    : accuracy >= ACCURACY_LOW
                      ? {
                          label: `Em andamento ${accuracy}%`,
                          className: '',
                          color: 'var(--blue)',
                        }
                      : {
                          label: `Revisar ${accuracy}%`,
                          className: 'a',
                          color: 'var(--coral)',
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
                  accuracy: currentAccuracies.get(prerequisite.id) ?? null,
                  attempts: summaries.get(prerequisite.id)?.count ?? 0,
                }))
                .filter(
                  (prerequisite) =>
                    prerequisite.attempts >= MIN_ATTEMPTS_FOR_DIAGNOSIS &&
                    prerequisite.accuracy !== null &&
                    prerequisite.accuracy < ACCURACY_LOW
                );

              const dotStyle: React.CSSProperties = {
                borderColor: status.color,
                background: mastered.has(skill.id) ? status.color : undefined,
              };

              return (
                <article
                  className="step"
                  id={`skill-${skill.id}`}
                  key={skill.id}
                >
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

                  <span className="track hi" style={{ marginTop: 10 }}>
                    <i
                      style={{
                        width: `${progressPercent(
                          distinctAttemptedQuestions(attempts, [skill.id]),
                          skill.questionCount
                        )}%`,
                      }}
                    />
                  </span>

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

                  {skill.resources && skill.resources.length > 0 ? (
                    <div className="skill-resources" style={{ marginTop: 10 }}>
                      <div className="row sp" style={{ alignItems: 'baseline', marginBottom: 6 }}>
                        <span className="chip n">Vídeo</span>
                      </div>
                      <ul className="res-list">
                        {skill.resources.map((resource) => (
                          <li className="res" key={resource.url}>
                            <a
                              href={resource.url}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="res-link"
                            >
                              <span
                                className="yt-icon"
                                aria-hidden="true"
                                title="Abrir no YouTube"
                              >
                                ▶
                              </span>
                              {resource.title}
                              <span aria-hidden="true"> ↗</span>
                            </a>
                          </li>
                        ))}
                      </ul>
                    </div>
                  ) : null}
                </article>
              );
            })}
          </div>
        </section>
      ))}
    </div>
  );
}
