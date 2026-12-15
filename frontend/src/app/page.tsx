import { connection } from 'next/server';
import Dashboard from '@/components/dashboard/Dashboard';
import ContentError from '@/components/content/ContentError';
import { loadSubjectOverviews, SubjectOverview } from '@/lib/content';
import { friendlyApiMessage } from '@/services/api-error';

export const metadata = { title: 'Painel' };

export default async function Home() {
  // Renderiza por requisição (sem pré-render no build), mas mantém o
  // Data Cache dos fetch (revalidate: 300) — ver ADR-0020.
  await connection();
  let subjects: SubjectOverview[];

  try {
    subjects = await loadSubjectOverviews();
  } catch (error) {
    return <ContentError message={friendlyApiMessage(error)} />;
  }

  return <Dashboard subjects={subjects} />;
}
