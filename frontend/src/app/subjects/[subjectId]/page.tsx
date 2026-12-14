import type { Metadata } from 'next';
import { connection } from 'next/server';
import { notFound } from 'next/navigation';
import TrailDetail from '@/components/roadmap/TrailDetail';
import ContentError from '@/components/content/ContentError';
import { loadSubjectOverviews, SubjectOverview } from '@/lib/content';
import { friendlyApiMessage } from '@/services/api-error';

interface Props {
  params: Promise<{ subjectId: string }>;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  await connection();
  const { subjectId } = await params;
  try {
    const subjects = await loadSubjectOverviews();
    const subject = subjects.find((item) => item.id === subjectId);
    return { title: subject?.title ?? 'Tema' };
  } catch {
    return { title: 'Tema' };
  }
}

export default async function SubjectRoadmapPage({ params }: Props) {
  await connection();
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

  // Pré-requisitos podem estar em outros temas; envia só o mínimo necessário
  // para o aviso de base fraca funcionar fora do tema atual.
  const prerequisiteCodes = new Set(
    subject.skills.flatMap((skill) => skill.prerequisiteCodes ?? [])
  );
  const ownSkillIds = new Set(subject.skills.map((skill) => skill.id));
  const prerequisiteSkills = subjects
    .flatMap((item) => item.skills)
    .filter(
      (skill) => prerequisiteCodes.has(skill.code) && !ownSkillIds.has(skill.id)
    )
    .map((skill) => ({ id: skill.id, code: skill.code, name: skill.name }));

  return (
    <TrailDetail subject={subject} prerequisiteSkills={prerequisiteSkills} />
  );
}
