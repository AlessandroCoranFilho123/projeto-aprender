'use client';

import React, { useState } from 'react';
import PracticeRunner from '@/components/practice/PracticeRunner';
import { difficultyLabel, disciplineLabel, SubjectOverview } from '@/lib/content';
import { api, Question } from '@/services/api';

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

type DisciplineOption = {
  id: string;
  label: string;
  subjects: SubjectOverview[];
};

let sessionSequence = 0;

function nextSessionId(skillId: string) {
  sessionSequence += 1;
  return `${skillId}-${sessionSequence}`;
}

function shuffle<T>(items: T[]): T[] {
  const copy = [...items];
  for (let index = copy.length - 1; index > 0; index -= 1) {
    const randomIndex = Math.floor(Math.random() * (index + 1));
    [copy[index], copy[randomIndex]] = [copy[randomIndex], copy[index]];
  }
  return copy;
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

  const disciplines: DisciplineOption[] = [];
  for (const item of subjects) {
    const existing = disciplines.find(
      (discipline) => discipline.id === item.discipline
    );
    if (existing) {
      existing.subjects.push(item);
    } else {
      disciplines.push({
        id: item.discipline,
        label: disciplineLabel(item.discipline),
        subjects: [item],
      });
    }
  }
  for (const discipline of disciplines) {
    discipline.subjects.sort((a, b) => a.orderIndex - b.orderIndex);
  }
  disciplines.sort((a, b) => a.label.localeCompare(b.label, 'pt-BR'));

  const disciplineSubjects =
    disciplines.find((discipline) => discipline.id === disciplineId)?.subjects ??
    [];
  const subject =
    disciplineSubjects.find((item) => item.id === subjectId) ??
    disciplineSubjects[0];
  const skills = subject?.skills ?? [];
  const skill = skills.find((item) => item.id === skillId) ?? skills[0];

  const difficultyCounts = skill?.difficultyCounts ?? {};
  const totalAvailable = skill?.questionCount ?? 0;
  const available =
    difficulty === 'all'
      ? totalAvailable
      : (difficultyCounts[difficulty] ?? 0);

  function handleDisciplineChange(nextDisciplineId: string) {
    const nextDiscipline = disciplines.find(
      (discipline) => discipline.id === nextDisciplineId
    );
    const nextSubject = nextDiscipline?.subjects[0];

    setDisciplineId(nextDisciplineId);
    setSubjectId(nextSubject?.id ?? '');
    setSkillId(nextSubject?.skills[0]?.id ?? '');
    setError(null);
  }

  function handleSubjectChange(nextSubjectId: string) {
    const nextSubject = disciplineSubjects.find(
      (item) => item.id === nextSubjectId
    );

    setSubjectId(nextSubjectId);
    setSkillId(nextSubject?.skills[0]?.id ?? '');
    setError(null);
  }

  async function handleStartSession() {
    if (!subject || !skill) return;

    setLoading(true);
    setError(null);

    try {
      let questions = await api.listQuestions(
        skill.id,
        difficulty === 'all' ? undefined : difficulty
      );

      if (difficulty !== 'all') {
        questions = questions.filter(
          (question) => question.difficulty === difficulty
        );
      }

      if (questions.length === 0) {
        const level =
          difficulty === 'all'
            ? 'neste tópico'
            : `no nível ${difficultyLabel(difficulty).toLowerCase()}`;
        setError(
          totalAvailable > 0
            ? `Nenhuma questão ${level}. Este tópico tem ${totalAvailable} ${
                totalAvailable === 1 ? 'questão' : 'questões'
              } no total; selecione "Todas" para praticar.`
            : 'Este tópico ainda não tem questões disponíveis.'
        );
        return;
      }

      questions = shuffle(questions).slice(0, Math.min(count, questions.length));

      setActive({
        id: nextSessionId(skill.id),
        questions,
        skillId: skill.id,
        skillName: skill.name,
        subjectTitle: subject.title,
        difficulty,
      });
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } catch (startError) {
      setError(
        startError instanceof Error
          ? startError.message
          : 'Não foi possível carregar as questões.'
      );
    } finally {
      setLoading(false);
    }
  }

  if (active) {
    return (
      <div>
        <button
          type="button"
          className="back"
          onClick={() => setActive(null)}
        >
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
          <h2>Conteúdo indisponível</h2>
          <p>
            Não foi possível carregar os temas. Verifique se o backend está
            rodando e recarregue a página.
          </p>
          <code>start-dev.bat</code>
        </div>
      ) : (
        <div className="card narrow pad-lg">
          <div className="filters">
            <label>
              Disciplina
              <select
                value={disciplineId}
                onChange={(event) =>
                  handleDisciplineChange(event.target.value)
                }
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
              <select
                value={skill?.id ?? ''}
                onChange={(event) => {
                  setSkillId(event.target.value);
                  setError(null);
                }}
              >
                {skills.map((item) => (
                  <option key={item.id} value={item.id}>
                    {item.name}
                  </option>
                ))}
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
                    available === 1 ? 'questão disponível' : 'questões disponíveis'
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
