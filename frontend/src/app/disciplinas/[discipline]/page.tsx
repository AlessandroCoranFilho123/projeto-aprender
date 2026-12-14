import type { Metadata } from 'next';
import { connection } from 'next/server';
import { notFound } from 'next/navigation';
import DisciplineTrail from '@/components/roadmap/DisciplineTrail';
import ContentError from '@/components/content/ContentError';
import {
  disciplineLabel,
  loadSubjectOverviews,
  SubjectOverview,
} from '@/lib/content';
import { friendlyApiMessage } from '@/services/api-error';

interface Props {
  params: Promise<{ discipline: string }>;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { discipline } = await params;
  return { title: disciplineLabel(discipline) };
}

export default async function DisciplineTrailPage({ params }: Props) {
  await connection();
  const { discipline } = await params;
  let subjects: SubjectOverview[];

  try {
    subjects = await loadSubjectOverviews();
  } catch (error) {
    return <ContentError message={friendlyApiMessage(error)} />;
  }

  const themes = subjects
    .filter((subject) => subject.discipline === discipline)
    .sort((a, b) => a.orderIndex - b.orderIndex);

  if (themes.length === 0) {
    notFound();
  }

  return <DisciplineTrail discipline={discipline} subjects={themes} />;
}
