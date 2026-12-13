import { notFound } from 'next/navigation';
import TrailDetail from '@/components/roadmap/TrailDetail';
import ContentError from '@/components/content/ContentError';
import { loadSubjectOverviews, SubjectOverview } from '@/lib/content';
import { friendlyApiMessage } from '@/services/api-error';

export const dynamic = 'force-dynamic';

interface Props {
  params: Promise<{ subjectId: string }>;
}

export default async function SubjectRoadmapPage({ params }: Props) {
  const { subjectId } = await params;
  let subjects: SubjectOverview[];

  try {
    subjects = await loadSubjectOverviews();
  } catch (error) {
    return <ContentError message={friendlyApiMessage(error)} />;
  }

  const subject = subjects.find((item) => item.id === subjectId);
  if (!subject) {
    notFound();
  }

  return <TrailDetail subject={subject} />;
}
