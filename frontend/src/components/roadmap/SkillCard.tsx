import Link from 'next/link';
import React from 'react';
import Badge from '@/components/ui/Badge';
import Card, { CardBody, CardHeader } from '@/components/ui/Card';
import { Skill } from '@/services/api';

type SkillCardProps = {
  skill: Skill;
  completed?: boolean;
  available?: boolean;
};

export default function SkillCard({
  skill,
  completed = false,
  available = true,
}: SkillCardProps) {
  const prereqText =
    skill.prerequisiteCodes && skill.prerequisiteCodes.length > 0
      ? `Requires: ${skill.prerequisiteCodes.join(', ')}`
      : 'No prerequisites';

  return (
    <Card className="card-hover group">
      <CardHeader className="flex items-start justify-between gap-3 pb-3">
        <div className="flex items-center gap-2">
          <span className={`w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold ${
            completed
              ? 'bg-green-600 text-white'
              : available
              ? 'bg-aprender-600 text-white'
              : 'bg-slate-200 text-slate-500'
          }`}>
            {skill.orderIndex}
          </span>
          <Link
            href={`/skills/${skill.id}/lesson`}
            className={`
              text-lg font-semibold text-slate-900 group-hover:text-aprender-600
              ${!available ? 'text-slate-400' : ''}
              ${completed ? 'line-through text-slate-400' : ''}
            `}
          >
            {skill.name}
          </Link>
        </div>
        <Badge variant={(skill.difficulty || 'neutral') as any}>
          {skill.difficulty ? skill.difficulty.charAt(0).toUpperCase() + skill.difficulty.slice(1) : '—'}
        </Badge>
      </CardHeader>
      <CardBody className="pb-3">
        <p className="text-sm text-slate-600 mb-3">{skill.description}</p>
        <p className="text-xs text-slate-500 font-medium mb-3">{prereqText}</p>
        {!available ? (
          <span className="text-xs text-orange-600 font-medium">
            Conclua os pré-requisitos para desbloquear
          </span>
        ) : (
          <Link
            href={`/skills/${skill.id}/lesson`}
            className="inline-flex items-center gap-1 text-xs font-semibold text-aprender-600 hover:text-aprender-700"
          >
            Estudar <span>→</span>
          </Link>
        )}
      </CardBody>
    </Card>
  );
}