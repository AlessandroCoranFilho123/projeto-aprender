'use client';

import Link from 'next/link';
import React from 'react';
import { useProgress } from '@/lib/useProgress';

export default function SessionHistory() {
  const { sessions, ready } = useProgress();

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

  return (
    <div>
      <h1>Histórico</h1>
      <p className="lead">
        Sessões de prática salvas neste navegador. Use para comparar seu
        desempenho ao longo do tempo.
      </p>

      {!ready ? (
        <div className="card empty">
          <p>Carregando histórico…</p>
        </div>
      ) : sessions.length === 0 ? (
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
                <thead>
                  <tr>
                    <th>Sessão</th>
                    <th>Data</th>
                    <th>Tema</th>
                    <th>Questões</th>
                    <th>Acertos</th>
                    <th>%</th>
                  </tr>
                </thead>
                <tbody>
                  {sessions.map((session, index) => {
                    const percent =
                      session.total > 0
                        ? Math.round((session.correct / session.total) * 100)
                        : 0;
                    const chipClass =
                      percent >= 75 ? 'g' : percent < 45 ? 'a' : '';

                    return (
                      <tr key={session.id}>
                        <td>Sessão {sessions.length - index}</td>
                        <td>
                          {new Date(session.at).toLocaleString('pt-BR', {
                            day: '2-digit',
                            month: '2-digit',
                            hour: '2-digit',
                            minute: '2-digit',
                          })}
                        </td>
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
