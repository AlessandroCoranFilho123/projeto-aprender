'use client';

import { useState } from 'react';
import PracticeRunner from '@/components/practice/PracticeRunner';
import {
  DisciplineGroup,
  difficultyLabel,
  groupSubjectsByDiscipline,
  SubjectOverview,
} from '@/lib/content';
import { api, Question } from '@/services/api';
import { friendlyApiMessage } from '@/services/api-error';

type PracticeLauncherProps = {
  subjects: SubjectOverview[];
  initialSkillId?: string;
};

type ActiveSession = {
  id: string;
  questions: Question[];
  skillId: string;
  skillName: string;
  subjectTitle: string;
  difficulty: string;
};

let sessionSequence = 0;

function nextSessionId(skillId: string) {
  sessionSequence += 1;
  return `${skillId}-${sessionSequence}`;
}

export default function PracticeLauncher({
  subjects,
  initialSkillId,
}: PracticeLauncherProps) {
  const initialSubject =
    subjects.find((subject) =>
      subject.skills.some((skill) => skill.id === initialSkillId)
    ) ?? [...subjects].sort((a, b) => a.orderIndex - b.orderIndex)[0];

  const initialSkill =
    initialSubject?.skills.find((skill) => skill.id === initialSkillId) ??
    initialSubject?.skills[0];

  const [disciplineId, setDisciplineId] = useState(
    initialSubject?.discipline ?? ''
  );
  const [subjectId, setSubjectId] = useState(initialSubject?.id ?? '');
  const [skillId, setSkillId] = useState(initialSkill?.id ?? '');
  const [difficulty, setDifficulty] = useState('all');
  const [count, setCount] = useState(10);
  const [active, setActive] = useState<ActiveSession | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [skillQuery, setSkillQuery] = useState('');

  const disciplines: DisciplineGroup[] = groupSubjectsByDiscipline(subjects);

  const disciplineSubjects =
    disciplines.find((discipline) => discipline.id === disciplineId)
      ?.subjects ?? [];
  const subject =
    disciplineSubjects.find((item) => item.id === subjectId) ??
    disciplineSubjects[0];
  const skills = subject?.skills ?? [];
  const skill = skills.find((item) => item.id === skillId) ?? skills[0];

  const skillFilter = skillQuery.trim().toLowerCase();
  const visibleSkills = skillFilter
    ? skills.filter(
        (item) =>
          item.name.toLowerCase().includes(skillFilter) ||
          item.code.toLowerCase().includes(skillFilter)
      )
    : skills;

  function handleSkillFilter(value: string) {
    setSkillQuery(value);
    const query = value.trim().toLowerCase();
    if (!query) return;
    const matches = skills.filter(
      (item) =>
        item.name.toLowerCase().includes(query) ||
        item.code.toLowerCase().includes(query)
    );
    if (matches.length > 0 && !matches.some((item) => item.id === skill?.id)) {
      setSkillId(matches[0].id);
      setError(null);
    }
  }

  const difficultyCounts = skill?.difficultyCounts ?? {};
  const totalAvailable = skill?.questionCount ?? 0;
  const available =
    difficulty === 'all' ? totalAvailable : (difficultyCounts[difficulty] ?? 0);

  function handleDisciplineChange(nextDisciplineId: string) {
    const nextDiscipline = disciplines.find(
      (discipline) => discipline.id === nextDisciplineId
    );
    const nextSubject = nextDiscipline?.subjects[0];

    setDisciplineId(nextDisciplineId);
    setSubjectId(nextSubject?.id ?? '');
    setSkillId(nextSubject?.skills[0]?.id ?? '');
    setSkillQuery('');
    setError(null);
  }

  function handleSubjectChange(nextSubjectId: string) {
    const nextSubject = disciplineSubjects.find(
      (item) => item.id === nextSubjectId
    );

    setSubjectId(nextSubjectId);
    setSkillId(nextSubject?.skills[0]?.id ?? '');
    setSkillQuery('');
    setError(null);
  }

  async function handleStartSession() {
    if (!subject || !skill) return;

    setLoading(true);
    setError(null);

    try {
      const session = await api.practiceSession(skill.id, {
        limit: count,
        difficulty: difficulty === 'all' ? undefined : difficulty,
      });

      if (session.items.length === 0) {
        const level =
          difficulty === 'all'
            ? 'neste tópico'
            : `no nível ${difficultyLabel(difficulty).toLowerCase()}`;
        setError(
          session.availableCount > 0
            ? `A sessão não retornou questões ${level}. Tente novamente.`
            : totalAvailable > 0
              ? `Nenhuma questão ${level}. Este tópico tem ${totalAvailable} ${
                  totalAvailable === 1 ? 'questão' : 'questões'
                } no total; selecione "Todas" para praticar.`
              : 'Este tópico ainda não tem questões disponíveis.'
        );
        return;
      }

      setActive({
        id: nextSessionId(skill.id),
        questions: session.items,
        skillId: skill.id,
        skillName: skill.name,
        subjectTitle: subject.title,
        difficulty,
      });
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } catch (startError) {
      setError(friendlyApiMessage(startError));
    } finally {
      setLoading(false);
    }
  }

  if (active) {
    return (
      <div>
        <button type="button" className="back" onClick={() => setActive(null)}>
          ← Nova sessão
        </button>
        <h1>Praticar</h1>
        <p className="lead">
          {active.skillName} · {active.subjectTitle}
          {active.difficulty === 'all'
            ? ''
            : ` · ${difficultyLabel(active.difficulty)}`}
        </p>
        <PracticeRunner
          key={active.id}
          questions={active.questions}
          skillId={active.skillId}
          skillName={active.skillName}
          subjectTitle={active.subjectTitle}
          onExit={() => setActive(null)}
        />
      </div>
    );
  }

  const levelText =
    difficulty === 'all'
      ? 'neste tópico'
      : `no nível ${difficultyLabel(difficulty).toLowerCase()}`;
  const sessionSize = Math.min(count, available);

  return (
    <div>
      <h1>Praticar</h1>
      <p className="lead">
        Escolha disciplina, tema e habilidade. A dificuldade filtra as questões
        no servidor e o gabarito só aparece depois da sua tentativa.
      </p>

      {subjects.length === 0 ? (
        <div className="card empty">
          <h2>Catálogo vazio</h2>
          <p>
            Nenhum tema foi publicado ainda. Rode o importador de conteúdo ou
            volte mais tarde.
          </p>
        </div>
      ) : (
        <div className="card narrow pad-lg">
          <div className="filters">
            <label>
              Disciplina
              <select
                value={disciplineId}
                onChange={(event) => handleDisciplineChange(event.target.value)}
              >
                {disciplines.map((discipline) => (
                  <option key={discipline.id} value={discipline.id}>
                    {discipline.label}
                  </option>
                ))}
              </select>
            </label>

            <label>
              Tema
              <select
                value={subject?.id ?? ''}
                onChange={(event) => handleSubjectChange(event.target.value)}
              >
                {disciplineSubjects.map((item) => (
                  <option key={item.id} value={item.id}>
                    {item.title}
                  </option>
                ))}
              </select>
            </label>

            <label>
              Habilidade
              <input
                type="search"
                placeholder="Filtrar…"
                aria-label="Filtrar opções"
                value={skillQuery}
                onChange={(event) => handleSkillFilter(event.target.value)}
              />
              <select
                aria-label="Habilidade"
                value={skill?.id ?? ''}
                onChange={(event) => {
                  setSkillId(event.target.value);
                  setError(null);
                }}
              >
                {visibleSkills.length === 0 ? (
                  <option value="" disabled>
                    Nenhuma habilidade encontrada
                  </option>
                ) : (
                  visibleSkills.map((item) => (
                    <option key={item.id} value={item.id}>
                      {item.name}
                    </option>
                  ))
                )}
              </select>
            </label>

            <label>
              Dificuldade
              <select
                value={difficulty}
                onChange={(event) => {
                  setDifficulty(event.target.value);
                  setError(null);
                }}
              >
                <option value="all">Todas ({totalAvailable})</option>
                <option value="easy">
                  Fácil ({difficultyCounts.easy ?? 0})
                </option>
                <option value="medium">
                  Média ({difficultyCounts.medium ?? 0})
                </option>
                <option value="hard">
                  Difícil ({difficultyCounts.hard ?? 0})
                </option>
              </select>
            </label>

            <label>
              Questões
              <select
                value={count}
                onChange={(event) => setCount(Number(event.target.value))}
              >
                <option value={5}>5</option>
                <option value={10}>10</option>
                <option value={20}>20</option>
              </select>
            </label>
          </div>

          <p className="small muted">
            {skill
              ? available > 0
                ? `${available} ${
                    available === 1
                      ? 'questão disponível'
                      : 'questões disponíveis'
                  } ${levelText}. A sessão usa até ${sessionSize}.`
                : `Nenhuma questão ${levelText}. ${
                    totalAvailable > 0
                      ? `Este tópico tem ${totalAvailable} no total.`
                      : 'Este tópico ainda não tem questões.'
                  }`
              : 'Selecione um tema e uma habilidade para começar.'}
          </p>

          {error ? (
            <div className="fb bad" role="alert">
              <p>{error}</p>
            </div>
          ) : null}

          <button
            type="button"
            className="btn"
            style={{ marginTop: 14 }}
            onClick={handleStartSession}
            disabled={loading || !skill || available === 0}
          >
            {loading ? 'Carregando…' : 'Iniciar sessão'}
          </button>

          <p className="small muted" style={{ marginTop: 14 }}>
            O progresso e o histórico ficam apenas neste navegador. Nada é
            enviado para uma conta.
          </p>
        </div>
      )}
    </div>
  );
}
