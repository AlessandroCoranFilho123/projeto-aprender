import TrailIndex from '@/components/roadmap/TrailIndex';
import ContentError from '@/components/content/ContentError';
import { loadSubjectOverviews, SubjectOverview } from '@/lib/content';
import { friendlyApiMessage } from '@/services/api-error';

export const dynamic = 'force-dynamic';

export default async function SubjectsPage() {
  let subjects: SubjectOverview[];

  try {
    subjects = await loadSubjectOverviews();
  } catch (error) {
    return <ContentError message={friendlyApiMessage(error)} />;
  }

  return <TrailIndex subjects={subjects} />;
}
