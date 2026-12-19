import type { Metadata } from 'next';
import Link from 'next/link';
import { SIMULATION_INSTITUTIONS } from '@/lib/simulations';

export const metadata: Metadata = {
  title: 'Simulados',
};

export default function SimuladosPage() {
  return (
    <div>
      <Link href="/" className="back">
        ← Voltar para o painel
      </Link>
      <h1>Simulados</h1>

      {SIMULATION_INSTITUTIONS.map((institution) => (
        <section className="lvl sim-section" key={institution.id}>
          <h2>{institution.name}</h2>
          <p className="small muted" style={{ margin: '0 0 12px' }}>
            {institution.description}
          </p>

          {institution.archive ? (
            <p style={{ margin: '0 0 12px' }}>
              <a
                href={institution.archive.url}
                target="_blank"
                rel="noopener noreferrer"
                className="btn o sm"
              >
                {institution.archive.label} ↗
              </a>
            </p>
          ) : null}

          {institution.years.length > 0 ? (
            <div className="stack">
              {institution.years.map((item) => {
                const docCount = item.groups.reduce(
                  (total, group) => total + group.links.length,
                  0
                );
                return (
                  <details className="card sim" key={item.year}>
                    <summary>
                      <b>{item.year}</b>
                      <span className="chip n">
                        {docCount} {docCount === 1 ? 'documento' : 'documentos'}
                      </span>
                    </summary>
                    {item.groups.map((group) => (
                      <div className="sim-group" key={group.label}>
                        <span className="sim-group-label">{group.label}</span>
                        <div className="row">
                          {group.links.map((link) => (
                            <a
                              key={link.url}
                              href={link.url}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="btn o sm"
                            >
                              {link.label} ↗
                            </a>
                          ))}
                        </div>
                      </div>
                    ))}
                  </details>
                );
              })}
            </div>
          ) : null}
        </section>
      ))}
    </div>
  );
}
