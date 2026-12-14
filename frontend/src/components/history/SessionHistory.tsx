'use client';

import Link from 'next/link';
import { useMemo } from 'react';
import {
  accuracyChipClassName,
  latestAttemptsByQuestion,
} from '@/lib/progress';
import { useProgress } from '@/lib/useProgress';

function formatDate(value: string): string {
  return new Date(value).toLocaleString('pt-BR', {
    day: '2-digit',
    month: '2-digit',
    hour: '2-digit',
    minute: '2-digit',
  });
}

export default function SessionHistory() {
  const { attempts, sessions, ready } = useProgress();

  const totalQuestions = sessions.reduce(
    (total, session) => total + session.total,
    0
  );
  const totalCorrect = sessions.reduce(
    (total, session) => total + session.correct,
    0
  );
  const average =
    totalQuestions > 0
      ? Math.round((totalCorrect / totalQuestions) * 100)
      : null;

  // Uma linha por questão, com a versão corrigida quando o registro a possui
  // (ADR-0012). Tentativas migradas de v1 aparecem sem versão inventada.
  const latestAttempts = useMemo(
    () => latestAttemptsByQuestion(attempts).slice(0, 20),
    [attempts]
  );
  const hasHistory = sessions.length > 0 || latestAttempts.length > 0;

  return (
    <div>
      <h1>Histórico</h1>
      <p className="lead">
        Sessões de prática e tentativas salvas neste navegador. Use para
        comparar seu desempenho ao longo do tempo.
      </p>

      {!ready ? (
        <div className="card empty">
          <p>Carregando histórico…</p>
        </div>
      ) : !hasHistory ? (
        <div className="card empty">
          <h2>Nenhuma sessão ainda</h2>
          <p>
            Termine uma sessão de prática para registrar o resultado aqui. As
            respostas individuais também alimentam o Painel.
          </p>
          <Link href="/praticar" className="btn">
            Iniciar uma sessão
          </Link>
        </div>
      ) : (
        <div className="stack">
          {sessions.length > 0 ? (
            <>
              <div className="grid g3">
                <div className="card stat">
                  <b>{sessions.length}</b>
                  <span>sessões concluídas</span>
                </div>
                <div className="card stat">
                  <b>{totalQuestions}</b>
                  <span>questões respondidas</span>
                </div>
                <div className="card stat">
                  <b>{average === null ? '—' : `${average}%`}</b>
                  <span>de acerto nas sessões</span>
                </div>
              </div>

              <div className="card">
                <div className="table-wrap">
                  <table className="tbl">
                    <caption className="sr-only">
                      Sessões de prática concluídas neste navegador
                    </caption>
                    <thead>
                      <tr>
                        <th scope="col">Sessão</th>
                        <th scope="col">Data</th>
                        <th scope="col">Tema</th>
                        <th scope="col">Questões</th>
                        <th scope="col">Acertos</th>
                        <th scope="col">%</th>
                      </tr>
                    </thead>
                    <tbody>
                      {sessions.map((session, index) => {
                        const percent =
                          session.total > 0
                            ? Math.round(
                                (session.correct / session.total) * 100
                              )
                            : 0;
                        const chipClass = accuracyChipClassName(percent);

                        return (
                          <tr key={session.id}>
                            <td>Sessão {sessions.length - index}</td>
                            <td>{formatDate(session.at)}</td>
                            <td>{session.skillNames.join(', ')}</td>
                            <td>{session.total}</td>
                            <td>{session.correct}</td>
                            <td>
                              <span className={`chip ${chipClass}`}>
                                {percent}%
                              </span>
                            </td>
                          </tr>
                        );
                      })}
                    </tbody>
                  </table>
                </div>
              </div>
            </>
          ) : null}

          {latestAttempts.length > 0 ? (
            <div className="card">
              <h2>Tentativas por questão</h2>
              <p className="small muted">
                Última resposta de cada questão. A versão aparece quando o
                registro a possui; tentativas antigas mostram a versão como não
                registrada.
              </p>
              <div className="table-wrap">
                <table className="tbl">
                  <caption className="sr-only">
                    Última tentativa registrada por questão, com a versão
                    corrigida quando disponível
                  </caption>
                  <thead>
                    <tr>
                      <th scope="col">Data</th>
                      <th scope="col">Habilidade</th>
                      <th scope="col">Resultado</th>
                      <th scope="col">Versão</th>
                    </tr>
                  </thead>
                  <tbody>
                    {latestAttempts.map((attempt) => (
                      <tr key={attempt.id}>
                        <td>{formatDate(attempt.at)}</td>
                        <td title={attempt.questionId}>
                          {attempt.skillName ?? 'Habilidade não registrada'}
                        </td>
                        <td>
                          <span
                            className={`chip ${attempt.correct ? 'g' : 'a'}`}
                          >
                            {attempt.correct ? 'Acertou' : 'Errou'}
                          </span>
                        </td>
                        <td>
                          {attempt.versionNumber === null
                            ? 'versão não registrada'
                            : `versão ${attempt.versionNumber}`}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          ) : null}

          <p className="small muted">
            O histórico fica no <code>localStorage</code> deste navegador.
            Limpar os dados do site apaga as sessões. Ainda não há conta nem
            sincronização entre dispositivos.
          </p>
        </div>
      )}
    </div>
  );
}
