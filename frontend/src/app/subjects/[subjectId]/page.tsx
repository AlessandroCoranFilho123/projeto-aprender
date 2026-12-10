import { api } from '@/services/api';
import Link from 'next/link';
import { Skill } from '@/services/api';

interface Props {
  params: { subjectId: string };
}

export default async function SubjectRoadmapPage({ params }: Props) {
  const skills: Skill[] = await api.listSkills(params.subjectId);

  return (
    <main className="min-h-screen bg-slate-50 text-slate-900 p-6">
      <h1 className="text-3xl font-bold mb-6">Roadmap de habilidades</h1>
      <p className="text-slate-600 mb-8">
        Siga a ordem dos pré-requisitos. Cada habilidade desbloqueia a próxima.
      </p>
      <div className="space-y-4">
        {skills.map((skill) => (
          <SkillCard key={skill.id} skill={skill} />
        ))}
      </div>
    </main>
  );
}

function SkillCard({ skill }: { skill: Skill }) {
  const hasPrereqs = skill.prerequisiteCodes && skill.prerequisiteCodes.length > 0;
  return (
    <Link
      href={`/skills/${skill.id}/lesson`}
      className="block p-6 bg-white rounded-xl border border-slate-200 hover:shadow-md transition"
    >
      <div className="flex items-start gap-4">
        <span className="text-lg font-bold text-slate-700">
          {skill.orderIndex}
        </span>
        <div className="flex-1">
          <h2 className="text-lg font-semibold text-slate-900">{skill.name}</h2>
          <p className="text-sm text-slate-500 mt-1">{skill.description}</p>
          {hasPrereqs && (
            <p className="text-xs text-orange-600 mt-2 font-medium">
              Pré-requisitos: {skill.prerequisiteCodes?.join(', ')}
            </p>
          )}
        </div>
      </div>
    </Link>
  );
}