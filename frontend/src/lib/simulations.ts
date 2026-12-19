export type SimulationLink = {
  label: string;
  url: string;
};

export type SimulationGroup = {
  /** Rótulo do grupo dentro do ano (ex.: "Dia 1", "1ª fase"). */
  label: string;
  links: SimulationLink[];
};

export type SimulationYear = {
  year: number;
  groups: SimulationGroup[];
};

export type SimulationInstitution = {
  id: string;
  name: string;
  description: string;
  /** Acervo completo, quando o site oficial não tem uma página por ano. */
  archive?: SimulationLink;
  years: SimulationYear[];
};

const VESTIBULAR_YEARS = [2020, 2021, 2022, 2023, 2024, 2025, 2026];

function enemYear(year: number): SimulationYear {
  const base = `https://download.inep.gov.br/enem/provas_e_gabaritos/${year}`;
  return {
    year,
    groups: [
      {
        label: 'Dia 1',
        links: [
          { label: 'Prova', url: `${base}_PV_impresso_D1_CD1.pdf` },
          { label: 'Gabarito', url: `${base}_GB_impresso_D1_CD1.pdf` },
        ],
      },
      {
        label: 'Dia 2',
        links: [
          { label: 'Prova', url: `${base}_PV_impresso_D2_CD5.pdf` },
          { label: 'Gabarito', url: `${base}_GB_impresso_D2_CD5.pdf` },
        ],
      },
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
  return {
    year,
    groups: [
      {
        label: 'Provas e gabaritos',
        links: [{ label: 'Abrir página da Comvest', url }],
      },
    ],
  };
}

// O vestibular da USP tem duas fases: a 1ª fase é uma única prova objetiva
// (com gabarito único) e a 2ª fase ocorre em dois dias de prova específica.
// Os nomes dos PDFs mudam a cada edição, então os links são explícitos por
// ano — todos verificados como HTTP 200 no acervo oficial em 18/12/2026.
const FUVEST_BASE = 'https://www.fuvest.br/wp-content/uploads/';

type FuvestYearDocs = {
  firstPhase: SimulationLink[];
  secondDay1: SimulationLink;
  secondDay2: SimulationLink;
};

const FUVEST_DOCS: Record<number, FuvestYearDocs> = {
  2020: {
    firstPhase: [
      {
        label: 'Prova',
        url: `${FUVEST_BASE}fuvest_2020_primeira_fase_prova_V.pdf`,
      },
      {
        label: 'Gabarito',
        url: `${FUVEST_BASE}fuvest_2020_primeira_fase_gabaritos.pdf`,
      },
    ],
    secondDay1: {
      label: 'Prova',
      url: `${FUVEST_BASE}fuv2020_2fase_dia_1.pdf`,
    },
    secondDay2: {
      label: 'Prova',
      url: `${FUVEST_BASE}fuv2020_2fase_dia_2.pdf`,
    },
  },
  2021: {
    firstPhase: [
      {
        label: 'Prova',
        url: `${FUVEST_BASE}fuvest_2021_primeira_fase.pdf`,
      },
      {
        label: 'Gabarito',
        url: `${FUVEST_BASE}fuvest_2021_primeira_fase_gabarito_v2.pdf`,
      },
    ],
    secondDay1: {
      label: 'Prova',
      url: `${FUVEST_BASE}fuv2021_2fase_dia_1.pdf`,
    },
    secondDay2: {
      label: 'Prova',
      url: `${FUVEST_BASE}fuv2021_2fase_dia_2.pdf`,
    },
  },
  2022: {
    firstPhase: [
      {
        label: 'Prova · Tipo V',
        url: `${FUVEST_BASE}fuvest_2022_primeira_fase_tipo_V.pdf`,
      },
      {
        label: 'Prova · Tipo K',
        url: `${FUVEST_BASE}fuvest_2022_primeira_fase_tipo_K.pdf`,
      },
      {
        label: 'Prova · Tipo Q',
        url: `${FUVEST_BASE}fuvest_2022_primeira_fase_tipo_Q.pdf`,
      },
      {
        label: 'Prova · Tipo X',
        url: `${FUVEST_BASE}fuvest_2022_primeira_fase_tipo_X.pdf`,
      },
      {
        label: 'Prova · Tipo Z',
        url: `${FUVEST_BASE}fuvest_2022_primeira_fase_tipo_Z.pdf`,
      },
      {
        label: 'Gabarito',
        url: `${FUVEST_BASE}fuvest_2022_primeira_fase_gabarito_retificado.pdf`,
      },
    ],
    secondDay1: {
      label: 'Prova',
      url: `${FUVEST_BASE}fuvest_2022_segunda_fase_dia_1.pdf`,
    },
    secondDay2: {
      label: 'Prova',
      url: `${FUVEST_BASE}fuvest_2022_segunda_fase_dia_2.pdf`,
    },
  },
  2023: {
    firstPhase: [
      {
        label: 'Prova · Tipo V',
        url: `${FUVEST_BASE}fuvest2023_primeira_fase_prova_V.pdf`,
      },
      {
        label: 'Prova · Tipo K',
        url: `${FUVEST_BASE}fuvest2023_primeira_fase_prova_K.pdf`,
      },
      {
        label: 'Prova · Tipo Q',
        url: `${FUVEST_BASE}fuvest2023_primeira_fase_prova_Q.pdf`,
      },
      {
        label: 'Prova · Tipo X',
        url: `${FUVEST_BASE}fuvest2023_primeira_fase_prova_X.pdf`,
      },
      {
        label: 'Prova · Tipo Z',
        url: `${FUVEST_BASE}fuvest2023_primeira_fase_prova_Z.pdf`,
      },
      {
        label: 'Gabarito',
        url: `${FUVEST_BASE}fuvest2023_gabarito_primeira_fase.pdf`,
      },
    ],
    secondDay1: {
      label: 'Prova',
      url: `${FUVEST_BASE}fuvest_2023_segunda_fase_dia_1.pdf`,
    },
    secondDay2: {
      label: 'Prova',
      url: `${FUVEST_BASE}fuvest_2023_segunda_fase_dia_2.pdf`,
    },
  },
  2024: {
    firstPhase: [
      {
        label: 'Prova · Tipo V',
        url: `${FUVEST_BASE}fuvest2024_primeira_fase_prova_V.pdf`,
      },
      {
        label: 'Prova · Tipo K',
        url: `${FUVEST_BASE}fuvest2024_primeira_fase_prova_K.pdf`,
      },
      {
        label: 'Prova · Tipo Q',
        url: `${FUVEST_BASE}fuvest2024_primeira_fase_prova_Q.pdf`,
      },
      {
        label: 'Prova · Tipo X',
        url: `${FUVEST_BASE}fuvest2024_primeira_fase_prova_X.pdf`,
      },
      {
        label: 'Prova · Tipo Z',
        url: `${FUVEST_BASE}fuvest2024_primeira_fase_prova_Z.pdf`,
      },
      {
        label: 'Gabarito',
        url: `${FUVEST_BASE}fuvest2024_gabarito_primeira_fase_retificado_2023-11-24.pdf`,
      },
    ],
    secondDay1: {
      label: 'Prova',
      url: `${FUVEST_BASE}fuvest2024_segunda_fase_prova_1dia.pdf`,
    },
    secondDay2: {
      label: 'Prova',
      url: `${FUVEST_BASE}fuvest2024_segunda_fase_prova_2dia.pdf`,
    },
  },
  2025: {
    firstPhase: [
      {
        label: 'Prova · V1',
        url: `${FUVEST_BASE}fuvest2025_primeira_fase_prova_V1.pdf`,
      },
      {
        label: 'Prova · V2',
        url: `${FUVEST_BASE}fuvest2025_primeira_fase_prova_V2.pdf`,
      },
      {
        label: 'Prova · V3',
        url: `${FUVEST_BASE}fuvest2025_primeira_fase_prova_V3.pdf`,
      },
      {
        label: 'Prova · V4',
        url: `${FUVEST_BASE}fuvest2025_primeira_fase_prova_V4.pdf`,
      },
      {
        label: 'Gabarito',
        url: `${FUVEST_BASE}fuvest2025_gabarito_primeira_fase.pdf`,
      },
    ],
    secondDay1: {
      label: 'Prova',
      url: `${FUVEST_BASE}fuvest2025_prova_2fase_dia1.pdf`,
    },
    secondDay2: {
      label: 'Prova',
      url: `${FUVEST_BASE}fuvest2025_prova_2fase_dia2.pdf`,
    },
  },
  2026: {
    firstPhase: [
      {
        label: 'Prova · V1',
        url: `${FUVEST_BASE}fuvest2026-fase1-prova-V1.pdf`,
      },
      {
        label: 'Prova · V2',
        url: `${FUVEST_BASE}fuvest2026-fase1-prova-V2.pdf`,
      },
      {
        label: 'Prova · V3',
        url: `${FUVEST_BASE}fuvest2026-fase1-prova-V3.pdf`,
      },
      {
        label: 'Prova · V4',
        url: `${FUVEST_BASE}fuvest2026-fase1-prova-V4.pdf`,
      },
      {
        label: 'Gabarito',
        url: `${FUVEST_BASE}fuvest2026-fase1-gabarito.pdf`,
      },
    ],
    secondDay1: {
      label: 'Prova',
      url: `${FUVEST_BASE}fuvest2026-fase2-dia1-prova.pdf`,
    },
    secondDay2: {
      label: 'Prova',
      url: `${FUVEST_BASE}fuvest2026-fase2-dia2-prova.pdf`,
    },
  },
};

function fuvestYear(year: number): SimulationYear {
  const docs = FUVEST_DOCS[year];
  return {
    year,
    groups: [
      { label: '1ª fase', links: docs.firstPhase },
      { label: '2ª fase · Dia 1', links: [docs.secondDay1] },
      { label: '2ª fase · Dia 2', links: [docs.secondDay2] },
    ],
  };
}

export const SIMULATION_INSTITUTIONS: SimulationInstitution[] = [
  {
    id: 'enem',
    name: 'ENEM',
    description:
      'Provas e gabaritos oficiais do Exame Nacional do Ensino Médio, por dia e por ano, publicados pelo INEP.',
    years: VESTIBULAR_YEARS.map(enemYear),
  },
  {
    id: 'fuvest',
    name: 'Fuvest',
    description:
      'Vestibular da USP em duas fases: 1ª fase com prova objetiva e gabarito; 2ª fase em dois dias de prova específica.',
    years: VESTIBULAR_YEARS.map(fuvestYear),
  },
  {
    id: 'unicamp',
    name: 'Unicamp',
    description:
      'Provas e gabaritos oficiais do vestibular da Unicamp, organizados por ano pela Comvest.',
    years: VESTIBULAR_YEARS.map(unicampYear),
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
