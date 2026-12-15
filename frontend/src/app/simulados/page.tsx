import type { Metadata } from 'next';
import Link from 'next/link';
import {
  SIMULATION_INSTITUTIONS,
  simulationYearCount,
} from '@/lib/simulations';

export const metadata: Metadata = {
  title: 'Simulados',
};

export default function SimuladosPage() {
  const yearCount = simulationYearCount(SIMULATION_INSTITUTIONS);

  return (
    <div>
      <Link href="/" className="back">
        ← Voltar para o painel
      </Link>
      <h1>Simulados</h1>
      <p className="muted" style={{ maxWidth: 760 }}>
        Provas oficiais de vestibulares anteriores, organizadas por instituição
        e por ano. Abra a prova, resolva no seu ritmo e confira o gabarito
        oficial.
      </p>
      <p className="small muted">
        {yearCount} anos catalogados no ENEM, na Fuvest e na Unicamp, além do
        acervo completo da UFSC.
      </p>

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
            <div className="grid g2">
              {institution.years.map((item) => (
                <article className="card sim" key={item.year}>
                  <div className="row sp" style={{ alignItems: 'baseline' }}>
                    <b>{item.year}</b>
                    <span className="chip n">Prova oficial</span>
                  </div>
                  <div className="row" style={{ marginTop: 10 }}>
                    {item.links.map((link) => (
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
                </article>
              ))}
            </div>
          ) : null}
        </section>
      ))}
    </div>
  );
}
