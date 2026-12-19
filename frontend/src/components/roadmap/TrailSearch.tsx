'use client';

import Link from 'next/link';
import { ReactNode, useMemo, useState } from 'react';
import { disciplineIcon, SubjectOverview } from '@/lib/content';
import { searchTrail } from '@/lib/trailSearch';

type TrailSearchProps = {
  subjects: SubjectOverview[];
  /** Restringe temas e habilidades a uma disciplina (página da disciplina). */
  discipline?: string;
  /** Conteúdo padrão (sem busca) exibido quando a consulta está vazia. */
  children: ReactNode;
};

export default function TrailSearch({
  subjects,
  discipline,
  children,
}: TrailSearchProps) {
  const [query, setQuery] = useState('');
  const trimmed = query.trim();
  const hasQuery = trimmed.length > 0;

  const results = useMemo(
    () => searchTrail(subjects, query, discipline),
    [subjects, query, discipline]
  );

  const total =
    results.disciplines.length +
    results.subjects.length +
    results.skills.length;

  return (
    <div className="trail-search">
      <label>
        Pesquisar na trilha
        <input
          type="search"
          placeholder="Disciplina, tema ou habilidade (ex.: variáveis aleatórias)"
          value={query}
          onChange={(event) => setQuery(event.target.value)}
        />
      </label>

      {!hasQuery ? (
        children
      ) : (
        <section aria-label="Resultados da pesquisa" className="mt-16">
          <p className="small muted" role="status" aria-live="polite">
            {total === 0
              ? `Nenhum resultado para “${trimmed}”.`
              : `${total} ${
                  total === 1 ? 'resultado' : 'resultados'
                } para “${trimmed}”.`}
          </p>

          {results.disciplines.length > 0 ? (
            <div className="search-group">
              <h2>Disciplinas</h2>
              <div className="grid g2">
                {results.disciplines.map((item) => (
                  <Link
                    href={`/disciplinas/${encodeURIComponent(item.id)}`}
                    className="card"
                    key={item.id}
                  >
                    <span className="chip n">Disciplina</span>
                    <h3 className="search-result-title">
                      <span aria-hidden="true">{disciplineIcon(item.id)}</span>{' '}
                      {item.label}
                    </h3>
                    <p className="small muted search-result-meta">
                      {item.subjectCount}{' '}
                      {item.subjectCount === 1 ? 'tema' : 'temas'} ·{' '}
                      {item.skillCount}{' '}
                      {item.skillCount === 1 ? 'habilidade' : 'habilidades'}
                    </p>
                  </Link>
                ))}
              </div>
            </div>
          ) : null}

          {results.subjects.length > 0 ? (
            <div className="search-group">
              <h2>Temas</h2>
              <div className="grid g2">
                {results.subjects.map(({ subject, disciplineLabel }) => (
                  <Link
                    href={`/subjects/${subject.id}`}
                    className="card"
                    key={subject.id}
                  >
                    <span className="chip n">Tema · {disciplineLabel}</span>
                    <h3 className="search-result-title">{subject.title}</h3>
                    <p className="small muted search-result-meta">
                      {subject.skills.length}{' '}
                      {subject.skills.length === 1
                        ? 'habilidade'
                        : 'habilidades'}{' '}
                      · {subject.questionCount}{' '}
                      {subject.questionCount === 1 ? 'questão' : 'questões'}
                    </p>
                  </Link>
                ))}
              </div>
            </div>
          ) : null}

          {results.skills.length > 0 ? (
            <div className="search-group">
              <h2>Habilidades</h2>
              <ul className="search-list">
                {results.skills.map(({ skill, subject, disciplineLabel }) => (
                  <li key={skill.id}>
                    <Link
                      href={`/subjects/${subject.id}#skill-${skill.id}`}
                      className="card"
                    >
                      <span className="chip n">
                        Habilidade · {disciplineLabel} · {subject.title}
                      </span>
                      <h3 className="search-result-title">{skill.name}</h3>
                      <p className="small muted search-result-meta">
                        {skill.questionCount}{' '}
                        {skill.questionCount === 1 ? 'questão' : 'questões'}
                      </p>
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ) : null}
        </section>
      )}
    </div>
  );
}
