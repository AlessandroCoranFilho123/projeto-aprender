import { beforeEach, describe, expect, it, vi } from 'vitest';
import {
  PROGRESS_EVENT,
  accuracyChipClassName,
  accuracyClassName,
  accuracyFromSummaries,
  accuracyOf,
  attemptsByDay,
  attemptsForSkill,
  attemptsForSkills,
  attemptsInLastDays,
  currentAccuracyBySkill,
  distinctAttemptedQuestions,
  latestAttemptsByQuestion,
  MASTERY_WINDOW_DAYS,
  MIN_ATTEMPTS_FOR_DIAGNOSIS,
  masteredSkillIds,
  progressPercent,
  readAttempts,
  readSessions,
  recordAttempt,
  recordSession,
  summarizeAttemptsBySkill,
  type Attempt,
} from './progress';

const attempts: Attempt[] = [
  {
    id: '1',
    skillId: 'a',
    skillName: 'Habilidade A',
    questionId: 'q1',
    correct: true,
    at: new Date().toISOString(),
    questionVersionId: 'v1',
    versionNumber: 1,
  },
  {
    id: '2',
    skillId: 'a',
    skillName: 'Habilidade A',
    questionId: 'q2',
    correct: true,
    at: new Date().toISOString(),
    questionVersionId: 'v2',
    versionNumber: 2,
  },
  {
    id: '3',
    skillId: 'b',
    skillName: 'Habilidade B',
    questionId: 'q3',
    correct: false,
    at: new Date().toISOString(),
    questionVersionId: 'v3',
    versionNumber: 1,
  },
];

describe('progress', () => {
  beforeEach(() => {
    window.localStorage.clear();
  });

  it('calcula a acurácia', () => {
    expect(accuracyOf(attempts)).toBe(67);
    expect(accuracyOf([])).toBeNull();
  });

  it('filtra tentativas por habilidade', () => {
    expect(attemptsForSkill(attempts, 'a')).toHaveLength(2);
    expect(attemptsForSkill(attempts, 'b')).toHaveLength(1);
    expect(attemptsForSkills(attempts, ['a', 'b'])).toHaveLength(3);
    expect(attemptsForSkills(attempts, ['c'])).toHaveLength(0);
  });

  it('marca habilidades dominadas somente com pelo menos 2 acertos de 75%', () => {
    expect([...masteredSkillIds(attempts)]).toEqual(['a']);
  });

  it('conta questões distintas de tentativas migradas de attempts:v1 para o domínio', () => {
    // Migradas do v1: sem questionVersionId/versionNumber, mas com questionId.
    const migrated: Attempt[] = ['q1', 'q2'].map((questionId, index) => ({
      id: `legacy-${index}`,
      skillId: 'a',
      skillName: 'Habilidade A',
      questionId,
      correct: true,
      at: new Date().toISOString(),
      questionVersionId: null,
      versionNumber: null,
    }));

    expect([...masteredSkillIds(migrated)]).toEqual(['a']);
  });

  it('não marca como dominada a mesma questão repetida', () => {
    const repeated: Attempt[] = Array.from({ length: 4 }, (_, index) => ({
      ...attempts[0],
      id: `repetida-${index}`,
      questionId: 'q1',
    }));

    expect([...masteredSkillIds(repeated)]).toEqual([]);
  });

  it('exige duas questões distintas recentes para marcar domínio', () => {
    const old = new Date();
    old.setDate(old.getDate() - (MASTERY_WINDOW_DAYS + 1));
    const stale: Attempt[] = ['q1', 'q2'].map((questionId, index) => ({
      ...attempts[0],
      id: `antiga-${index}`,
      questionId,
      at: old.toISOString(),
    }));

    expect([...masteredSkillIds(stale)]).toEqual([]);
    expect(MIN_ATTEMPTS_FOR_DIAGNOSIS).toBe(2);
  });

  it('devolve a contagem dos últimos sete dias', () => {
    const days = attemptsByDay(attempts, 7);
    expect(days).toHaveLength(7);
    expect(days.reduce((total, day) => total + day.count, 0)).toBe(3);
  });

  it('considera apenas tentativas recentes em attemptsInLastDays', () => {
    const old = new Date();
    old.setDate(old.getDate() - 10);
    const recent: Attempt[] = [
      ...attempts,
      {
        id: '4',
        skillId: 'a',
        skillName: 'Habilidade A',
        questionId: 'q4',
        correct: true,
        at: old.toISOString(),
        questionVersionId: null,
        versionNumber: null,
      },
    ];

    expect(attemptsInLastDays(recent, 7)).toHaveLength(3);
    expect(attemptsInLastDays(recent, 30)).toHaveLength(4);
  });

  it('conta questões distintas respondidas para a barra de progresso', () => {
    // Repetir a mesma questão não aumenta o progresso (conclusão), só o acerto.
    const withRepeats: Attempt[] = [
      ...attempts,
      { ...attempts[0], id: '4', questionId: 'q1' },
      { ...attempts[2], id: '5', questionId: 'q3' },
    ];

    expect(distinctAttemptedQuestions(attempts)).toBe(3);
    expect(distinctAttemptedQuestions(withRepeats)).toBe(3);
    expect(distinctAttemptedQuestions([])).toBe(0);
    expect(distinctAttemptedQuestions(attempts, ['a'])).toBe(2);
    expect(distinctAttemptedQuestions(attempts, new Set(['a', 'b']))).toBe(3);
    expect(distinctAttemptedQuestions(attempts, ['c'])).toBe(0);
    expect(distinctAttemptedQuestions(attempts, [])).toBe(0);
  });

  it('calcula o percentual de progresso limitado entre 0 e 100', () => {
    expect(progressPercent(0, 10)).toBe(0);
    expect(progressPercent(5, 10)).toBe(50);
    expect(progressPercent(10, 10)).toBe(100);
    expect(progressPercent(12, 10)).toBe(100);
    expect(progressPercent(1, 3)).toBe(33);
    expect(progressPercent(2, 3)).toBe(67);
    expect(progressPercent(0, 0)).toBe(0);
    expect(progressPercent(3, 0)).toBe(0);
  });

  it('persiste tentativas no localStorage e avisa os ouvintes', () => {
    const listener = vi.fn();
    window.addEventListener(PROGRESS_EVENT, listener);

    const attempt = recordAttempt({
      skillId: 'a',
      questionId: 'q1',
      correct: true,
      questionVersionId: 'version-1',
      versionNumber: 1,
    });

    window.removeEventListener(PROGRESS_EVENT, listener);

    expect(listener).toHaveBeenCalledTimes(1);
    expect(attempt.id).toBeTruthy();
    expect(Number.isNaN(new Date(attempt.at).getTime())).toBe(false);
    expect(readAttempts()).toEqual([attempt]);
  });

  it('recusa registrar tentativa sem a versão corrigida', () => {
    expect(() =>
      recordAttempt({
        skillId: 'a',
        questionId: 'q1',
        correct: true,
        questionVersionId: '',
        versionNumber: 0,
      })
    ).toThrow(/versao da questao/);

    expect(readAttempts()).toEqual([]);
  });

  it('migra tentativas v1 uma única vez e marca a versão como desconhecida', () => {
    const legacy = [
      {
        id: 'legacy-1',
        skillId: 'a',
        questionId: 'q1',
        correct: true,
        at: new Date().toISOString(),
      },
    ];
    window.localStorage.setItem(
      'projeto-aprender:attempts:v1',
      JSON.stringify(legacy)
    );

    const migrated = readAttempts();
    expect(migrated).toHaveLength(1);
    expect(migrated[0]).toMatchObject({
      id: 'legacy-1',
      questionVersionId: null,
      versionNumber: null,
    });
    expect(
      window.localStorage.getItem('projeto-aprender:attempts:v2')
    ).not.toBeNull();
  });

  it('descarta apenas entradas inválidas sem apagar o histórico válido', () => {
    const valid = {
      id: 'valid-1',
      skillId: 'a',
      skillName: 'Habilidade A',
      questionId: 'q1',
      correct: false,
      at: new Date().toISOString(),
      questionVersionId: 'version-1',
      versionNumber: 4,
    };
    window.localStorage.setItem(
      'projeto-aprender:attempts:v2',
      JSON.stringify([valid, { id: 'broken' }])
    );

    expect(readAttempts()).toEqual([valid]);
  });

  it('agrupa tentativas por questão mantendo a mais recente', () => {
    const older = {
      ...attempts[0],
      id: 'older',
      questionId: 'q1',
      correct: false,
      at: new Date(Date.now() - 60_000).toISOString(),
    };
    const newer = {
      ...attempts[0],
      id: 'newer',
      questionId: 'q1',
      correct: true,
      at: new Date().toISOString(),
      versionNumber: 2,
    };

    const grouped = latestAttemptsByQuestion([older, newer, attempts[2]]);
    expect(grouped).toHaveLength(2);
    expect(grouped[0].id).toBe('newer');
    expect(grouped[1].id).toBe('3');
  });

  it('resume tentativas por skill em índice único', () => {
    const summaries = summarizeAttemptsBySkill(attempts);

    expect(summaries.get('a')).toEqual({ count: 2, correct: 2 });
    expect(summaries.get('b')).toEqual({ count: 1, correct: 0 });
    expect(accuracyFromSummaries(summaries, ['a'])).toBe(100);
    expect(accuracyFromSummaries(summaries, ['a', 'b'])).toBe(67);
    expect(accuracyFromSummaries(summaries, ['inexistente'])).toBeNull();
    expect(accuracyFromSummaries(summaries, [])).toBeNull();
  });

  it('currentAccuracyBySkill substitui o erro antigo pela tentativa mais recente', () => {
    // Cenário do usuário: errou uma na primeira sessão e refez acertando tudo.
    const refacao: Attempt[] = [
      { ...attempts[0], id: 'r1', questionId: 'q1', correct: false },
      { ...attempts[0], id: 'r2', questionId: 'q1', correct: true },
      { ...attempts[0], id: 'r3', questionId: 'q2', correct: true },
    ];

    // Histórico completo daria 67% (2/3); o estado atual é 100%.
    expect(currentAccuracyBySkill(refacao).get('a')).toBe(100);
  });

  it('currentAccuracyBySkill isola skills e arredonda como accuracyFromSummaries', () => {
    const multi: Attempt[] = [
      {
        ...attempts[0],
        id: 'm1',
        skillId: 'x',
        questionId: 'qx',
        correct: true,
      },
      {
        ...attempts[2],
        id: 'm2',
        skillId: 'y',
        questionId: 'qy',
        correct: false,
      },
    ];
    const rounding: Attempt[] = [
      {
        ...attempts[0],
        id: 'n1',
        skillId: 'r',
        questionId: 'n1',
        correct: true,
      },
      {
        ...attempts[0],
        id: 'n2',
        skillId: 'r',
        questionId: 'n2',
        correct: true,
      },
      {
        ...attempts[2],
        id: 'n3',
        skillId: 'r',
        questionId: 'n3',
        correct: false,
      },
    ];

    const current = currentAccuracyBySkill([...multi, ...rounding]);
    expect(current.get('x')).toBe(100);
    expect(current.get('y')).toBe(0);
    expect(current.get('r')).toBe(67); // 2/3 = 66,67 -> 67
    expect(currentAccuracyBySkill([]).size).toBe(0);
  });

  it('classifica acurácia com os mesmos limiares em toda a interface', () => {
    expect(accuracyClassName(null)).toBe('');
    expect(accuracyClassName(44)).toBe('low');
    expect(accuracyClassName(45)).toBe('');
    expect(accuracyClassName(74)).toBe('');
    expect(accuracyClassName(75)).toBe('hi');
    expect(accuracyChipClassName(null)).toBe('n');
    expect(accuracyChipClassName(44)).toBe('a');
    expect(accuracyChipClassName(75)).toBe('g');
  });

  it('persiste sessões da mais recente para a mais antiga', () => {
    const first = recordSession({
      subjectTitle: 'Fundamentos',
      skillNames: ['Adição'],
      total: 3,
      correct: 2,
    });
    const second = recordSession({
      subjectTitle: 'Frações',
      skillNames: ['Frações'],
      total: 4,
      correct: 1,
    });

    const sessions = readSessions();
    expect(sessions).toHaveLength(2);
    expect(sessions[0].id).toBe(second.id);
    expect(sessions[1].id).toBe(first.id);
    expect(sessions[0].subjectTitle).toBe('Frações');
  });

  it('mantém no máximo 50 sessões no histórico', () => {
    for (let index = 0; index < 51; index += 1) {
      recordSession({
        subjectTitle: 'Fundamentos',
        skillNames: ['Adição'],
        total: 1,
        correct: index % 2,
      });
    }

    expect(readSessions()).toHaveLength(50);
  });

  it('ignora armazenamento corrompido ou com formato inesperado', () => {
    window.localStorage.setItem('projeto-aprender:attempts:v1', '{nao-e-json');
    expect(readAttempts()).toEqual([]);

    window.localStorage.setItem('projeto-aprender:attempts:v1', '{"a":1}');
    expect(readAttempts()).toEqual([]);

    window.localStorage.setItem('projeto-aprender:attempts:v2', '{nao-e-json');
    expect(readAttempts()).toEqual([]);

    window.localStorage.setItem('projeto-aprender:sessions:v1', '"texto"');
    expect(readSessions()).toEqual([]);
  });

  it('usa nomes de chave e de evento estáveis', () => {
    expect(PROGRESS_EVENT).toBe('projeto-aprender:progress');
  });

  it('rejeita tentativas cujas entradas não são registros ou faltam campos', () => {
    const base = {
      id: 'a1',
      skillId: 'sk',
      skillName: 'Habilidade',
      questionId: 'q1',
      correct: true,
      at: new Date().toISOString(),
      questionVersionId: 'v1',
      versionNumber: 1,
    };
    const invalidas = [
      null,
      'texto',
      42,
      [],
      { ...base, id: '' },
      { ...base, skillId: '' },
      { ...base, questionId: '' },
      { ...base, correct: 'sim' },
      { ...base, at: 'não-é-data' },
    ];
    window.localStorage.setItem(
      'projeto-aprender:attempts:v2',
      JSON.stringify(invalidas)
    );

    expect(readAttempts()).toEqual([]);
  });

  it('normaliza versão e nome da tentativa quando vierem vazios ou inválidos', () => {
    const base = {
      id: 'a1',
      skillId: 'sk',
      questionId: 'q1',
      correct: true,
      at: new Date().toISOString(),
    };
    window.localStorage.setItem(
      'projeto-aprender:attempts:v2',
      JSON.stringify([
        { ...base, skillName: '', questionVersionId: '', versionNumber: 0 },
        {
          ...base,
          skillName: 'Ok',
          questionVersionId: 'v9',
          versionNumber: 2.5,
        },
      ])
    );

    const attempts = readAttempts();
    expect(attempts).toHaveLength(2);
    expect(attempts[0]).toMatchObject({
      skillName: null,
      questionVersionId: null,
      versionNumber: null,
    });
    expect(attempts[1]).toMatchObject({
      skillName: 'Ok',
      questionVersionId: 'v9',
      versionNumber: null,
    });
  });

  it('descarta sessões com qualquer campo inválido', () => {
    const valid = {
      id: 's1',
      at: new Date().toISOString(),
      subjectTitle: 'Fundamentos',
      skillNames: ['Adição'],
      total: 3,
      correct: 2,
    };
    const invalidas = [
      null,
      { ...valid, id: '' },
      { ...valid, at: 'x' },
      { ...valid, subjectTitle: 42 },
      { ...valid, skillNames: 'Adição' },
      { ...valid, skillNames: [1] },
      { ...valid, total: -1 },
      { ...valid, total: 1.5 },
      { ...valid, correct: -1 },
      { ...valid, correct: 4 },
    ];
    window.localStorage.setItem(
      'projeto-aprender:sessions:v1',
      JSON.stringify([valid, ...invalidas])
    );

    const sessions = readSessions();
    expect(sessions).toHaveLength(1);
    expect(sessions[0].id).toBe('s1');
  });

  it('classifica a acurácia nos limiares exatos da barra e do chip', () => {
    expect(accuracyChipClassName(44)).toBe('a');
    expect(accuracyChipClassName(45)).toBe('');
    expect(accuracyChipClassName(60)).toBe('');
    expect(accuracyChipClassName(74)).toBe('');
    expect(accuracyChipClassName(75)).toBe('g');
    expect(accuracyClassName(44)).toBe('low');
    expect(accuracyClassName(45)).toBe('');
    expect(accuracyClassName(74)).toBe('');
    expect(accuracyClassName(75)).toBe('hi');
  });

  it('resolve empates de timestamp mantendo a tentativa mais recente', () => {
    const same = new Date().toISOString();
    const first: Attempt = {
      ...attempts[0],
      id: 'first',
      questionId: 'q1',
      at: same,
      correct: false,
    };
    const second: Attempt = {
      ...attempts[0],
      id: 'second',
      questionId: 'q1',
      at: same,
      correct: true,
    };

    const grouped = latestAttemptsByQuestion([first, second]);
    expect(grouped).toHaveLength(1);
    expect(grouped[0].id).toBe('second');
  });

  it('ordena o agrupamento da mais recente para a mais antiga', () => {
    const now = Date.now();
    const older: Attempt = {
      ...attempts[0],
      id: 'older',
      questionId: 'qa',
      at: new Date(now - 2000).toISOString(),
    };
    const newer: Attempt = {
      ...attempts[0],
      id: 'newer',
      questionId: 'qb',
      at: new Date(now).toISOString(),
    };

    expect(
      latestAttemptsByQuestion([older, newer]).map((item) => item.id)
    ).toEqual(['newer', 'older']);
  });

  it('só marca domínio com duas questões distintas acima da meta na janela', () => {
    const now = new Date().toISOString();
    const mk = (id: string, questionId: string, correct: boolean): Attempt => ({
      ...attempts[0],
      id,
      questionId,
      correct,
      at: now,
    });

    expect([
      ...masteredSkillIds([mk('d1', 'q1', true), mk('d2', 'q2', true)]),
    ]).toEqual(['a']);
    expect([...masteredSkillIds([mk('u1', 'q1', true)])]).toEqual([]);
    expect([
      ...masteredSkillIds([mk('m1', 'q1', true), mk('m2', 'q2', false)]),
    ]).toEqual([]);
  });

  it('recusa tentativa com versão ausente, zero ou não inteira', () => {
    expect(() =>
      recordAttempt({
        skillId: 'a',
        questionId: 'q1',
        correct: true,
        questionVersionId: 'v1',
        versionNumber: 1.5,
      })
    ).toThrow(/versao da questao/);

    expect(() =>
      recordAttempt({
        skillId: 'a',
        questionId: 'q1',
        correct: true,
        questionVersionId: '',
        versionNumber: 1,
      })
    ).toThrow(/versao da questao/);
  });

  it('monta o calendário diário com rótulos de três letras e datas ordenadas', () => {
    const days = attemptsByDay(attempts, 7);

    expect(days).toHaveLength(7);
    for (const day of days) {
      expect(day.label).toHaveLength(3);
      expect(day.date).toMatch(/^\d{4}-\d{2}-\d{2}$/);
    }
    expect(days[6].date >= days[0].date).toBe(true);
  });
});
