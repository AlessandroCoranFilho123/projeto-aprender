import React from 'react';

type CardProps = {
  children: React.ReactNode;
  className?: string;
  hover?: boolean;
};

export default function Card({
  children,
  className,
  hover = false,
}: CardProps) {
  return (
    <div
      className={`
        bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden
        transition-all duration-200
        ${hover ? 'hover:border-aprender-200 hover:shadow-md' : ''}
        ${className ?? ''}
      `}
    >
      {children}
    </div>
  );
}

type CardHeaderProps = {
  children: React.ReactNode;
  className?: string;
};

export function CardHeader({ children, className }: CardHeaderProps) {
  return (
    <div className={`px-6 py-4 border-b border-slate-100 ${className ?? ''}`}>
      {children}
    </div>
  );
}

type CardBodyProps = {
  children: React.ReactNode;
  className?: string;
};

export function CardBody({ children, className }: CardBodyProps) {
  return (
    <div className={`px-6 py-4 ${className ?? ''}`}>
      {children}
    </div>
  );
}

type CardFooterProps = {
  children: React.ReactNode;
  className?: string;
};

export function CardFooter({ children, className }: CardFooterProps) {
  return (
    <div className={`px-6 py-3 border-t border-slate-100 bg-slate-50 ${className ?? ''}`}>
      {children}
    </div>
  );
}