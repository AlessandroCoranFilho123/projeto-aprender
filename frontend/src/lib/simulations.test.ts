import { describe, expect, it } from 'vitest';
import { SIMULATION_INSTITUTIONS, type SimulationYear } from './simulations';

const YEARS = [2020, 2021, 2022, 2023, 2024, 2025, 2026];
const FUVEST = 'https://www.fuvest.br/wp-content/uploads/';
const ENEM = 'https://download.inep.gov.br/enem/provas_e_gabaritos/';

function institution(id: string) {
  return SIMULATION_INSTITUTIONS.find((item) => item.id === id);
}

/** Projeta [ano, [[rótulo do grupo, ["rótulo|url", ...]], ...]] para comparar. */
function projectYear(item: SimulationYear): unknown {
  return [
    item.year,
    item.groups.map((group) => [
      group.label,
      group.links.map((link) => `${link.label}|${link.url}`),
    ]),
  ];
}

function projection(id: string): unknown[] {
  return (institution(id)?.years ?? []).map(projectYear);
}

function fuvestYear(year: number): unknown {
  const item = institution('fuvest')?.years.find(
    (candidate) => candidate.year === year
  );
  return item ? projectYear(item) : null;
}

describe('catálogo de simulados', () => {
  it('cataloga o ENEM de 2020 a 2026 com Dia 1 e Dia 2 (prova + gabarito)', () => {
    const enem = institution('enem');
    expect(enem?.years.map((item) => item.year)).toEqual(YEARS);

    expect(projection('enem')[0]).toEqual([
      2020,
      [
        [
          'Dia 1',
          [
            `Prova|${ENEM}2020_PV_impresso_D1_CD1.pdf`,
            `Gabarito|${ENEM}2020_GB_impresso_D1_CD1.pdf`,
          ],
        ],
        [
          'Dia 2',
          [
            `Prova|${ENEM}2020_PV_impresso_D2_CD5.pdf`,
            `Gabarito|${ENEM}2020_GB_impresso_D2_CD5.pdf`,
          ],
        ],
      ],
    ]);
    expect(projection('enem')).toHaveLength(7);
  });

  it('cataloga a Fuvest 2020: 1ª fase (prova e gabaritos) e 2ª fase em dois dias', () => {
    expect(fuvestYear(2020)).toEqual([
      2020,
      [
        [
          '1ª fase',
          [
            `Prova|${FUVEST}fuvest_2020_primeira_fase_prova_V.pdf`,
            `Gabarito|${FUVEST}fuvest_2020_primeira_fase_gabaritos.pdf`,
          ],
        ],
        ['2ª fase · Dia 1', [`Prova|${FUVEST}fuv2020_2fase_dia_1.pdf`]],
        ['2ª fase · Dia 2', [`Prova|${FUVEST}fuv2020_2fase_dia_2.pdf`]],
      ],
    ]);
  });

  it('cataloga a Fuvest 2021', () => {
    expect(fuvestYear(2021)).toEqual([
      2021,
      [
        [
          '1ª fase',
          [
            `Prova|${FUVEST}fuvest_2021_primeira_fase.pdf`,
            `Gabarito|${FUVEST}fuvest_2021_primeira_fase_gabarito_v2.pdf`,
          ],
        ],
        ['2ª fase · Dia 1', [`Prova|${FUVEST}fuv2021_2fase_dia_1.pdf`]],
        ['2ª fase · Dia 2', [`Prova|${FUVEST}fuv2021_2fase_dia_2.pdf`]],
      ],
    ]);
  });

  it('cataloga a Fuvest 2022 com os cinco tipos de prova da 1ª fase', () => {
    expect(fuvestYear(2022)).toEqual([
      2022,
      [
        [
          '1ª fase',
          [
            `Prova · Tipo V|${FUVEST}fuvest_2022_primeira_fase_tipo_V.pdf`,
            `Prova · Tipo K|${FUVEST}fuvest_2022_primeira_fase_tipo_K.pdf`,
            `Prova · Tipo Q|${FUVEST}fuvest_2022_primeira_fase_tipo_Q.pdf`,
            `Prova · Tipo X|${FUVEST}fuvest_2022_primeira_fase_tipo_X.pdf`,
            `Prova · Tipo Z|${FUVEST}fuvest_2022_primeira_fase_tipo_Z.pdf`,
            `Gabarito|${FUVEST}fuvest_2022_primeira_fase_gabarito_retificado.pdf`,
          ],
        ],
        [
          '2ª fase · Dia 1',
          [`Prova|${FUVEST}fuvest_2022_segunda_fase_dia_1.pdf`],
        ],
        [
          '2ª fase · Dia 2',
          [`Prova|${FUVEST}fuvest_2022_segunda_fase_dia_2.pdf`],
        ],
      ],
    ]);
  });

  it('cataloga a Fuvest 2023 com os cinco tipos de prova da 1ª fase', () => {
    expect(fuvestYear(2023)).toEqual([
      2023,
      [
        [
          '1ª fase',
          [
            `Prova · Tipo V|${FUVEST}fuvest2023_primeira_fase_prova_V.pdf`,
            `Prova · Tipo K|${FUVEST}fuvest2023_primeira_fase_prova_K.pdf`,
            `Prova · Tipo Q|${FUVEST}fuvest2023_primeira_fase_prova_Q.pdf`,
            `Prova · Tipo X|${FUVEST}fuvest2023_primeira_fase_prova_X.pdf`,
            `Prova · Tipo Z|${FUVEST}fuvest2023_primeira_fase_prova_Z.pdf`,
            `Gabarito|${FUVEST}fuvest2023_gabarito_primeira_fase.pdf`,
          ],
        ],
        [
          '2ª fase · Dia 1',
          [`Prova|${FUVEST}fuvest_2023_segunda_fase_dia_1.pdf`],
        ],
        [
          '2ª fase · Dia 2',
          [`Prova|${FUVEST}fuvest_2023_segunda_fase_dia_2.pdf`],
        ],
      ],
    ]);
  });

  it('cataloga a Fuvest 2024 com os cinco tipos de prova da 1ª fase', () => {
    expect(fuvestYear(2024)).toEqual([
      2024,
      [
        [
          '1ª fase',
          [
            `Prova · Tipo V|${FUVEST}fuvest2024_primeira_fase_prova_V.pdf`,
            `Prova · Tipo K|${FUVEST}fuvest2024_primeira_fase_prova_K.pdf`,
            `Prova · Tipo Q|${FUVEST}fuvest2024_primeira_fase_prova_Q.pdf`,
            `Prova · Tipo X|${FUVEST}fuvest2024_primeira_fase_prova_X.pdf`,
            `Prova · Tipo Z|${FUVEST}fuvest2024_primeira_fase_prova_Z.pdf`,
            `Gabarito|${FUVEST}fuvest2024_gabarito_primeira_fase_retificado_2023-11-24.pdf`,
          ],
        ],
        [
          '2ª fase · Dia 1',
          [`Prova|${FUVEST}fuvest2024_segunda_fase_prova_1dia.pdf`],
        ],
        [
          '2ª fase · Dia 2',
          [`Prova|${FUVEST}fuvest2024_segunda_fase_prova_2dia.pdf`],
        ],
      ],
    ]);
  });

  it('cataloga a Fuvest 2025 com as quatro versões da 1ª fase', () => {
    expect(fuvestYear(2025)).toEqual([
      2025,
      [
        [
          '1ª fase',
          [
            `Prova · V1|${FUVEST}fuvest2025_primeira_fase_prova_V1.pdf`,
            `Prova · V2|${FUVEST}fuvest2025_primeira_fase_prova_V2.pdf`,
            `Prova · V3|${FUVEST}fuvest2025_primeira_fase_prova_V3.pdf`,
            `Prova · V4|${FUVEST}fuvest2025_primeira_fase_prova_V4.pdf`,
            `Gabarito|${FUVEST}fuvest2025_gabarito_primeira_fase.pdf`,
          ],
        ],
        ['2ª fase · Dia 1', [`Prova|${FUVEST}fuvest2025_prova_2fase_dia1.pdf`]],
        ['2ª fase · Dia 2', [`Prova|${FUVEST}fuvest2025_prova_2fase_dia2.pdf`]],
      ],
    ]);
  });

  it('cataloga a Fuvest 2026 com as quatro versões da 1ª fase', () => {
    expect(fuvestYear(2026)).toEqual([
      2026,
      [
        [
          '1ª fase',
          [
            `Prova · V1|${FUVEST}fuvest2026-fase1-prova-V1.pdf`,
            `Prova · V2|${FUVEST}fuvest2026-fase1-prova-V2.pdf`,
            `Prova · V3|${FUVEST}fuvest2026-fase1-prova-V3.pdf`,
            `Prova · V4|${FUVEST}fuvest2026-fase1-prova-V4.pdf`,
            `Gabarito|${FUVEST}fuvest2026-fase1-gabarito.pdf`,
          ],
        ],
        ['2ª fase · Dia 1', [`Prova|${FUVEST}fuvest2026-fase2-dia1-prova.pdf`]],
        ['2ª fase · Dia 2', [`Prova|${FUVEST}fuvest2026-fase2-dia2-prova.pdf`]],
      ],
    ]);
  });

  it('cataloga a Unicamp por ano com o tratamento de 2020 e 2021', () => {
    const unicamp = institution('unicamp');
    expect(unicamp?.years.map((item) => item.year)).toEqual(YEARS);

    expect(projection('unicamp')[0]).toEqual([
      2020,
      [
        [
          'Provas e gabaritos',
          [
            'Abrir página da Comvest|https://www.comvest.unicamp.br/vestibulares-anteriores/ingresso-2020/',
          ],
        ],
      ],
    ]);
    expect(projection('unicamp')[1]).toEqual([
      2021,
      [
        [
          'Provas e gabaritos',
          [
            'Abrir página da Comvest|https://www.comvest.unicamp.br/ingresso-2021-comvest/',
          ],
        ],
      ],
    ]);
    expect(projection('unicamp')[4]).toEqual([
      2024,
      [
        [
          'Provas e gabaritos',
          [
            'Abrir página da Comvest|https://www.comvest.unicamp.br/ingresso-2024/',
          ],
        ],
      ],
    ]);
  });

  it('UFSC aponta para o acervo oficial e não lista anos', () => {
    const ufsc = institution('ufsc');
    expect(ufsc?.archive).toEqual({
      label: 'Abrir acervo de provas anteriores',
      url: 'https://vestibularunificado2026.ufsc.br/provas-anteriores/',
    });
    expect(ufsc?.years).toEqual([]);
  });

  it('usa apenas links https, identificadores únicos e anos com grupos', () => {
    const ids = SIMULATION_INSTITUTIONS.map((item) => item.id);
    expect(new Set(ids).size).toBe(ids.length);

    const urls = SIMULATION_INSTITUTIONS.flatMap((item) => [
      ...(item.archive ? [item.archive.url] : []),
      ...item.years.flatMap((year) =>
        year.groups.flatMap((group) => group.links.map((link) => link.url))
      ),
    ]);
    expect(urls.every((url) => url.startsWith('https://'))).toBe(true);
    expect(new Set(urls).size).toBe(urls.length);

    for (const item of SIMULATION_INSTITUTIONS) {
      for (const year of item.years) {
        expect(year.groups.length).toBeGreaterThan(0);
        for (const group of year.groups) {
          expect(group.links.length).toBeGreaterThan(0);
        }
      }
    }
  });
});
