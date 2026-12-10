import React from 'react';
import { Skill } from '@/services/api';
import SkillCard from './SkillCard';

type RoadmapGraphProps = {
  skills: Skill[];
  completedSkillIds?: string[];
};

export default function RoadmapGraph({
  skills,
  completedSkillIds = [],
}: RoadmapGraphProps) {
  // Ordena por order_index
  const sorted = [...skills].sort((a, b) => a.orderIndex - b.orderIndex);

  // Calcula disponibilidade: uma skill está disponível se todos os pré-requisitos estão completos
  const available = new Set<string>(sorted.map((s) => s.id));
  sorted.forEach((skill) => {
    if (skill.prerequisiteCodes) {
      // Se tem pré-requisitos, só está disponível se todos os pré-reqs estiverem completos
      // (usamos código, mas comparamos com IDs completados - simplificação para v1)
      const allCompleted = skill.prerequisiteCodes.every((code) =>
        completedSkillIds.some((id) => id === code || id === skill.id)
      );
      if (!allCompleted) {
        available.delete(skill.id);
      }
    }
  });

  return (
    <div className="space-y-3">
      {sorted.map((skill) => {
        const isCompleted = completedSkillIds.includes(skill.id);
        const isAvailable = available.has(skill.id) || isCompleted;
        return (
          <SkillCard
            key={skill.id}
            skill={skill}
            completed={isCompleted}
            available={isAvailable}
          />
        );
      })}
    </div>
  );
}