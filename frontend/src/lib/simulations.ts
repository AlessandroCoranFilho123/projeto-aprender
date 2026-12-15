export type SimulationLink = {
  label: string;
  url: string;
};

export type SimulationYear = {
  year: number;
  links: SimulationLink[];
};

export type SimulationInstitution = {
  id: string;
  name: string;
  description: string;
  /** Acervo completo, quando o site oficial não tem uma página por ano. */
  archive?: SimulationLink;
  years: SimulationYear[];
};

const ENEM_YEARS = [2020, 2021, 2022, 2023, 2024, 2025, 2026];
const FUVEST_YEARS = [2020, 2021, 2022, 2023, 2024, 2025, 2026];
const UNICAMP_YEARS = [2020, 2021, 2022, 2023, 2024, 2025, 2026];

function enemYear(year: number): SimulationYear {
  const base = `https://download.inep.gov.br/enem/provas_e_gabaritos/${year}`;
  return {
    year,
    links: [
      { label: 'Prova · Dia 1', url: `${base}_PV_impresso_D1_CD1.pdf` },
      { label: 'Gabarito · Dia 1', url: `${base}_GB_impresso_D1_CD1.pdf` },
      { label: 'Prova · Dia 2', url: `${base}_PV_impresso_D2_CD5.pdf` },
      { label: 'Gabarito · Dia 2', url: `${base}_GB_impresso_D2_CD5.pdf` },
    ],
  };
}

function unicampYear(year: number): SimulationYear {
  const url =
    year === 2020
      ? 'https://www.comvest.unicamp.br/vestibulares-anteriores/ingresso-2020/'
      : year === 2021
        ? 'https://www.comvest.unicamp.br/ingresso-2021-comvest/'
        : `https://www.comvest.unicamp.br/ingresso-${year}/`;
  return { year, links: [{ label: 'Provas e gabaritos', url }] };
}

export const SIMULATION_INSTITUTIONS: SimulationInstitution[] = [
  {
    id: 'enem',
    name: 'ENEM',
    description:
      'Provas e gabaritos oficiais do Exame Nacional do Ensino Médio, por ano, publicados pelo INEP.',
    years: ENEM_YEARS.map(enemYear),
  },
  {
    id: 'fuvest',
    name: 'Fuvest',
    description:
      'Acervo oficial da Fuvest com as provas e os gabaritos de cada edição do vestibular da USP.',
    years: FUVEST_YEARS.map((year) => ({
      year,
      links: [
        {
          label: 'Provas e gabaritos',
          url: `https://www.fuvest.br/acervo-vestibular/${year}/`,
        },
      ],
    })),
  },
  {
    id: 'unicamp',
    name: 'Unicamp',
    description:
      'Provas e gabaritos oficiais do vestibular da Unicamp, organizados por ano pela Comvest.',
    years: UNICAMP_YEARS.map(unicampYear),
  },
  {
    id: 'ufsc',
    name: 'UFSC',
    description:
      'Provas e gabaritos do Vestibular Unificado UFSC/IFSC/IFC, do vestibular de 1998 até o mais recente.',
    archive: {
      label: 'Abrir acervo de provas anteriores',
      url: 'https://vestibularunificado2026.ufsc.br/provas-anteriores/',
    },
    years: [],
  },
];

export function simulationYearCount(
  institutions: SimulationInstitution[]
): number {
  return institutions.reduce(
    (total, institution) => total + institution.years.length,
    0
  );
}
