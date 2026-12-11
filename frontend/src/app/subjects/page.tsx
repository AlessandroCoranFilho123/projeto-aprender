import TrailIndex from '@/components/roadmap/TrailIndex';
import { loadSubjectOverviews, SubjectOverview } from '@/lib/content';

export const dynamic = 'force-dynamic';

export default async function SubjectsPage() {
  let subjects: SubjectOverview[] = [];

  try {
    subjects = await loadSubjectOverviews();
  } catch {
    subjects = [];
  }

  return <TrailIndex subjects={subjects} />;
}
