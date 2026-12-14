import { connection } from 'next/server';
import PracticeLauncher from '@/components/practice/PracticeLauncher';
import ContentError from '@/components/content/ContentError';
import { loadSubjectOverviews, SubjectOverview } from '@/lib/content';
import { friendlyApiMessage } from '@/services/api-error';

export const metadata = { title: 'Praticar' };

interface Props {
  searchParams: Promise<{ skill?: string }>;
}

export default async function PracticePage({ searchParams }: Props) {
  await connection();
  const { skill } = await searchParams;
  let subjects: SubjectOverview[];

  try {
    subjects = await loadSubjectOverviews();
  } catch (error) {
    return <ContentError message={friendlyApiMessage(error)} />;
  }

  return <PracticeLauncher subjects={subjects} initialSkillId={skill} />;
}
