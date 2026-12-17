import { describe, expect, it } from 'vitest';
import { SIMULATION_INSTITUTIONS, simulationYearCount } from './simulations';

describe('catálogo de simulados', () => {
  it('cataloga ENEM de 2020 a 2026 com prova e gabarito dos dois dias', () => {
    const enem = SIMULATION_INSTITUTIONS.find(
      (institution) => institution.id === 'enem'
    );

    expect(enem?.years.map((item) => item.year)).toEqual([
      2020, 2021, 2022, 2023, 2024, 2025, 2026,
    ]);
    expect(enem?.years[0].links).toHaveLength(4);
    expect(enem?.years[0].links.map((link) => link.url)).toEqual([
      'https://download.inep.gov.br/enem/provas_e_gabaritos/2020_PV_impresso_D1_CD1.pdf',
      'https://download.inep.gov.br/enem/provas_e_gabaritos/2020_GB_impresso_D1_CD1.pdf',
      'https://download.inep.gov.br/enem/provas_e_gabaritos/2020_PV_impresso_D2_CD5.pdf',
      'https://download.inep.gov.br/enem/provas_e_gabaritos/2020_GB_impresso_D2_CD5.pdf',
    ]);
  });

  it('usa apenas links https e identificadores únicos', () => {
    const ids = SIMULATION_INSTITUTIONS.map((institution) => institution.id);
    const urls = SIMULATION_INSTITUTIONS.flatMap((institution) => [
      ...(institution.archive ? [institution.archive.url] : []),
      ...institution.years.flatMap((item) =>
        item.links.map((link) => link.url)
      ),
    ]);

    expect(new Set(ids).size).toBe(ids.length);
    expect(urls.every((url) => url.startsWith('https://'))).toBe(true);
  });

  it('conta os anos catalogados por instituição', () => {
    expect(simulationYearCount(SIMULATION_INSTITUTIONS)).toBe(21);
    const ufsc = SIMULATION_INSTITUTIONS.find(
      (institution) => institution.id === 'ufsc'
    );
    expect(ufsc?.archive?.url).toContain('provas-anteriores');
  });

  it('monta o link da Unicamp com o tratamento especial de 2020 e 2021', () => {
    const unicamp = SIMULATION_INSTITUTIONS.find(
      (institution) => institution.id === 'unicamp'
    );
    const urlPorAno = (year: number) =>
      unicamp?.years.find((item) => item.year === year)?.links[0]?.url;

    expect(urlPorAno(2020)).toBe(
      'https://www.comvest.unicamp.br/vestibulares-anteriores/ingresso-2020/'
    );
    expect(urlPorAno(2021)).toBe(
      'https://www.comvest.unicamp.br/ingresso-2021-comvest/'
    );
    expect(urlPorAno(2022)).toBe(
      'https://www.comvest.unicamp.br/ingresso-2022/'
    );
  });

  it('monta o link da Fuvest a partir do ano', () => {
    const fuvest = SIMULATION_INSTITUTIONS.find(
      (institution) => institution.id === 'fuvest'
    );
    expect(fuvest?.years[0].links[0].url).toBe(
      'https://www.fuvest.br/acervo-vestibular/2020/'
    );
    expect(fuvest?.years[6].links[0].url).toBe(
      'https://www.fuvest.br/acervo-vestibular/2026/'
    );
  });

  it('rotula os links do ENEM e identifica cada instituição', () => {
    const enem = SIMULATION_INSTITUTIONS.find(
      (institution) => institution.id === 'enem'
    );
    expect(enem?.years[0].links.map((link) => link.label)).toEqual([
      'Prova · Dia 1',
      'Gabarito · Dia 1',
      'Prova · Dia 2',
      'Gabarito · Dia 2',
    ]);
    expect(SIMULATION_INSTITUTIONS.map((item) => item.id)).toEqual([
      'enem',
      'fuvest',
      'unicamp',
      'ufsc',
    ]);
    expect(SIMULATION_INSTITUTIONS.map((item) => item.name)).toEqual([
      'ENEM',
      'Fuvest',
      'Unicamp',
      'UFSC',
    ]);
  });
});
