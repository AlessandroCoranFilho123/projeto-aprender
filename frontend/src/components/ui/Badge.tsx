import React from 'react';

type BadgeProps = {
  children: React.ReactNode;
  variant?: 'easy' | 'medium' | 'hard' | 'neutral';
  className?: string;
};

const variantClasses: Record<string, string> = {
  easy: 'bg-green-50 text-green-700 border-green-100',
  medium: 'bg-amber-50 text-amber-700 border-amber-100',
  hard: 'bg-red-50 text-red-700 border-red-100',
  neutral: 'bg-slate-50 text-slate-600 border-slate-200',
};

export default function Badge({
  children,
  variant = 'neutral',
  className,
}: BadgeProps) {
  return (
    <span
      className={`inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-medium border ${variantClasses[variant]} ${className ?? ''}`}
    >
      {children}
    </span>
  );
}