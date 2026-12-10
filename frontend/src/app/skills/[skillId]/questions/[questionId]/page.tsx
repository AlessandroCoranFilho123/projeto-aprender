import { api } from '@/services/api';
import Link from 'next/link';
import { Question } from '@/services/api';
import QuestionClient from './QuestionClient';

interface Props {
  params: Promise<{ skillId: string; questionId: string }>;
}

export default async function QuestionPage({ params }: Props) {
  const { skillId, questionId } = await params;
  return <QuestionClient skillId={skillId} questionId={questionId} />;
}