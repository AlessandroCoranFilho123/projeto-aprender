'use client';

import React, { useState } from 'react';
import PracticeRunner from '@/components/practice/PracticeRunner';
import { disciplineLabel, SubjectOverview } from '@/lib/content';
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
};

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
    ) ?? subjects[0];

  const initialSkill =
    initialSubject?.skills.find((skill) => skill.id === initialSkillId) ??
    initialSubject?.skills[0];

  const [subjectId, setSubjectId] = useState(initialSubject?.id ?? '');
  const [skillId, setSkillId] = useState(initialSkill?.id ?? '');
  const [difficulty, setDifficulty] = useState('all');
  const [count, setCount] = useState(10);
  const [active, setActive] = useState<ActiveSession | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const subject = subjects.find((item) => item.id === subjectId);
  const skill = subject?.skills.find((item) => item.id === skillId);
  const available = skill?.questionCount ?? 0;

  function handleSubjectChange(nextSubjectId: string) {
    setSubjectId(nextSubjectId);
    const nextSubject = subjects.find((item) => item.id === nextSubjectId);
    setSkillId(nextSubject?.skills[0]?.id ?? '');
    setError(null);
  }

  async function startSession() {
    if (!subject || !skill) return;

    setLoading(true);
    setError(null);

    try {
      let questions = await api.listQuestions(skill.id);

      if (difficulty !== 'all') {
        questions = questions.filter(
          (question) => question.difficulty === difficulty
        );
      }

      questions = shuffle(questions).slice(0, Math.min(count, questions.length));

      if (questions.length === 0) {
        setError(
          'Nenhuma questão disponível com esses filtros. Tente outra dificuldade ou outro tema.'
        );
        return;
      }

      setActive({
        id: `${skill.id}-${Date.now()}`,
        questions,
        skillId: skill.id,
        skillName: skill.name,
        subjectTitle: subject.title,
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

  return (
    <div>
      <h1>Praticar</h1>
      <p className="lead">
        Escolha um tema e responda questões corrigidas no servidor. O gabarito
        só aparece depois da sua tentativa.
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
                value={subjectId}
                onChange={(event) => handleSubjectChange(event.target.value)}
              >
                {subjects.map((item) => (
                  <option key={item.id} value={item.id}>
                    {disciplineLabel(item.discipline)}
                  </option>
                ))}
              </select>
            </label>

            <label>
              Tema
              <select
                value={skillId}
                onChange={(event) => {
                  setSkillId(event.target.value);
                  setError(null);
                }}
              >
                {(subject?.skills ?? []).map((item) => (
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
                <option value="all">Todas</option>
                <option value="easy">Fácil</option>
                <option value="medium">Média</option>
                <option value="hard">Difícil</option>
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
              ? `${available} questões disponíveis neste tema. A sessão usa até ${Math.min(
                  count,
                  available
                )}.`
              : 'Selecione um tema para começar.'}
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
            onClick={startSession}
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
