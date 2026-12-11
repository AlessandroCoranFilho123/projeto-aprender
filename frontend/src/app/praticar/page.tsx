import PracticeLauncher from '@/components/practice/PracticeLauncher';
import { loadSubjectOverviews, SubjectOverview } from '@/lib/content';

export const dynamic = 'force-dynamic';

interface Props {
  searchParams: Promise<{ skill?: string }>;
}

export default async function PracticePage({ searchParams }: Props) {
  const { skill } = await searchParams;

  let subjects: SubjectOverview[] = [];
  try {
    subjects = await loadSubjectOverviews();
  } catch {
    subjects = [];
  }

  return (
    <PracticeLauncher subjects={subjects} initialSkillId={skill} />
  );
}
