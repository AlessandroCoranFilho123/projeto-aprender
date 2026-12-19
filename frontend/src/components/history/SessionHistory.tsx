'use client';

import Link from 'next/link';
import { useState } from 'react';
import { accuracyChipClassName } from '@/lib/progress';
import { useProgress } from '@/lib/useProgress';

const SESSIONS_PER_PAGE = 10;

function formatDate(value: string): string {
  return new Date(value).toLocaleString('pt-BR', {
    day: '2-digit',
    month: '2-digit',
    hour: '2-digit',
    minute: '2-digit',
  });
}

export default function SessionHistory() {
  const { sessions, ready } = useProgress();
  const [page, setPage] = useState(0);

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

  // Paginação estilo commits do GitHub: páginas de 10 sessões, da mais
  // recente para a mais antiga. O número "Sessão N" continua global.
  const pageCount = Math.max(1, Math.ceil(sessions.length / SESSIONS_PER_PAGE));
  const currentPage = Math.min(page, pageCount - 1);
  const pageStart = currentPage * SESSIONS_PER_PAGE;
  const visibleSessions = sessions.slice(
    pageStart,
    pageStart + SESSIONS_PER_PAGE
  );

  if (!ready) {
    return (
      <div>
        <h1>Histórico</h1>
        <div className="card empty">
          <p>Carregando histórico…</p>
        </div>
      </div>
    );
  }

  if (sessions.length === 0) {
    return (
      <div>
        <h1>Histórico</h1>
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
      </div>
    );
  }

  return (
    <div>
      <h1>Histórico</h1>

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
                {visibleSessions.map((session, index) => {
                  const percent =
                    session.total > 0
                      ? Math.round((session.correct / session.total) * 100)
                      : 0;
                  const chipClass = accuracyChipClassName(percent);
                  const position = sessions.length - (pageStart + index);

                  return (
                    <tr key={session.id}>
                      <td>Sessão {position}</td>
                      <td>{formatDate(session.at)}</td>
                      <td>{session.skillNames.join(', ')}</td>
                      <td>{session.total}</td>
                      <td>{session.correct}</td>
                      <td>
                        <span className={`chip ${chipClass}`}>{percent}%</span>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>

          {pageCount > 1 ? (
            <nav
              className="row sp"
              aria-label="Paginação do histórico"
              style={{ marginTop: 14 }}
            >
              <button
                type="button"
                className="btn o sm"
                onClick={() => setPage(currentPage - 1)}
                disabled={currentPage === 0}
              >
                ← Mais recentes
              </button>
              <span className="small muted">
                Página {currentPage + 1} de {pageCount}
              </span>
              <button
                type="button"
                className="btn o sm"
                onClick={() => setPage(currentPage + 1)}
                disabled={currentPage === pageCount - 1}
              >
                Mais antigas →
              </button>
            </nav>
          ) : null}
        </div>
      </div>
    </div>
  );
}
