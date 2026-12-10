import { api } from '@/services/api';
import Link from 'next/link';
import RoadmapGraph from '@/components/roadmap/RoadmapGraph';
import Progress from '@/components/ui/Progress';
import { Skill } from '@/services/api';

interface Props {
  params: Promise<{ subjectId: string }>;
}

export default async function SubjectRoadmapPage({ params }: Props) {
  const { subjectId } = await params;
  const skills: Skill[] = await api.listSkills(subjectId);

  // Ler progresso do localStorage (sem login, v1 mantém progresso local)
  const completed = JSON.parse(
    localStorage.getItem(`aprender-completed:${subjectId}`) || '[]'
  ) as string[];

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <Link href="/subjects" className="btn-ghost text-sm">
            ← Todos os temas
          </Link>
          <h1 className="text-2xl font-bold text-slate-900 mt-2">Roadmap de habilidades</h1>
          <p className="text-slate-600">
            Siga a ordem dos pré-requisitos. Habilidades cinzas estão bloqueadas.
          </p>
        </div>
        <div className="flex items-center gap-2 text-sm">
          <span className="w-2 h-2 rounded-full bg-green-500"></span>
          <span className="text-slate-600">Concluída</span>
          <span className="w-2 h-2 rounded-full bg-aprender-600 ml-3"></span>
          <span className="text-slate-600">Disponível</span>
        </div>
      </div>

      <RoadmapGraph skills={skills} completedSkillIds={completed} />

      <div className="bg-slate-50 rounded-xl border border-slate-200 p-5 mt-4">
        <h3 className="font-semibold text-slate-900 mb-2">Progresso</h3>
        <Progress value={Math.round((completed.length / skills.length) * 100)} label={`${completed.length} de ${skills.length} habilidades`} />
      </div>
    </div>
  );
}