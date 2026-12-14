import { connection } from 'next/server';
import TrailIndex from '@/components/roadmap/TrailIndex';
import ContentError from '@/components/content/ContentError';
import { loadSubjectOverviews, SubjectOverview } from '@/lib/content';
import { friendlyApiMessage } from '@/services/api-error';

export const metadata = { title: 'Trilha' };

export default async function SubjectsPage() {
  await connection();
  let subjects: SubjectOverview[];

  try {
    subjects = await loadSubjectOverviews();
  } catch (error) {
    return <ContentError message={friendlyApiMessage(error)} />;
  }

  return <TrailIndex subjects={subjects} />;
}
