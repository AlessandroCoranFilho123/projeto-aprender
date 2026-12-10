'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import React from 'react';

export default function Navbar() {
  const pathname = usePathname();

  return (
    <nav className="sticky top-0 z-40 bg-white border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <div className="flex items-center gap-3">
            <Link
              href="/"
              className="flex items-center gap-2"
            >
              <div className="w-8 h-8 bg-aprender-600 rounded-lg flex items-center justify-center text-white font-bold text-lg">
                A+
              </div>
              <span className="font-bold text-xl tracking-tight">Aprender+</span>
            </Link>
          </div>
          <div className="hidden md:flex items-center gap-1">
            <NavLink href="/" label="Início" />
            <NavLink href="/subjects" label="Temas" active={pathname.startsWith('/subjects')} />
          </div>
          <div className="flex items-center gap-3">
            <Link
              href="/subjects"
              className="btn-primary"
            >
              Começar a estudar
            </Link>
          </div>
        </div>
      </div>
    </nav>
  );
}

function NavLink({ href, label, active }: { href: string; label: string; active?: boolean }) {
  return (
    <Link
      href={href}
      className={`
        px-3 py-2 rounded-md text-sm font-medium transition-colors
        ${active ? 'bg-aprender-50 text-aprender-700' : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900'}
      `}
    >
      {label}
    </Link>
  );
}