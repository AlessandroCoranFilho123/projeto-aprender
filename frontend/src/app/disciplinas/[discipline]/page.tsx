import { notFound } from 'next/navigation';
import DisciplineTrail from '@/components/roadmap/DisciplineTrail';
import { loadSubjectOverviews, SubjectOverview } from '@/lib/content';

export const dynamic = 'force-dynamic';

interface Props {
  params: Promise<{ discipline: string }>;
}

export default async function DisciplineTrailPage({ params }: Props) {
  const { discipline } = await params;

  let subjects: SubjectOverview[] = [];
  try {
    subjects = await loadSubjectOverviews();
  } catch {
    subjects = [];
  }

  const themes = subjects
    .filter((subject) => subject.discipline === discipline)
    .sort((a, b) => a.orderIndex - b.orderIndex);

  if (themes.length === 0) {
    notFound();
  }

  return <DisciplineTrail discipline={discipline} subjects={themes} />;
}
