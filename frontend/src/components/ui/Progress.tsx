import React from 'react';

type ProgressProps = {
  value: number; // 0 a 100
  label?: string;
  className?: string;
};

export default function Progress({ value, label, className }: ProgressProps) {
  const clamped = Math.max(0, Math.min(100, value));
  return (
    <div className={`w-full ${className ?? ''}`}>
      {label && (
        <div className="flex justify-between text-xs font-medium text-slate-600 mb-1.5">
          <span>{label}</span>
          <span>{clamped}%</span>
        </div>
      )}
      <div className="w-full bg-slate-200 rounded-full h-2.5 overflow-hidden">
        <div
          className="bg-aprender-600 h-2.5 rounded-full transition-all duration-500"
          style={{ width: `${clamped}%` }}
        />
      </div>
    </div>
  );
}