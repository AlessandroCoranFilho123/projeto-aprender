import { notFound } from 'next/navigation';
import TrailDetail from '@/components/roadmap/TrailDetail';
import { loadSubjectOverviews, SubjectOverview } from '@/lib/content';

export const dynamic = 'force-dynamic';

interface Props {
  params: Promise<{ subjectId: string }>;
}

export default async function SubjectRoadmapPage({ params }: Props) {
  const { subjectId } = await params;

  let subjects: SubjectOverview[] = [];
  try {
    subjects = await loadSubjectOverviews();
  } catch {
    subjects = [];
  }

  const subject = subjects.find((item) => item.id === subjectId);
  if (!subject) {
    notFound();
  }

  return <TrailDetail subject={subject} />;
}
