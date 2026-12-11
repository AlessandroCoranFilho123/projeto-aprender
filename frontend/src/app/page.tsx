import Dashboard from '@/components/dashboard/Dashboard';
import { loadSubjectOverviews, SubjectOverview } from '@/lib/content';

export const dynamic = 'force-dynamic';

export default async function Home() {
  let subjects: SubjectOverview[] = [];

  try {
    subjects = await loadSubjectOverviews();
  } catch {
    subjects = [];
  }

  return <Dashboard subjects={subjects} />;
}
