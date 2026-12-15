'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import BrandMark from './BrandMark';

type NavItem = {
  href: string;
  label: string;
  match: (pathname: string) => boolean;
  badge?: string;
};

const items: NavItem[] = [
  {
    href: '/',
    label: 'Painel',
    match: (pathname) => pathname === '/',
  },
  {
    href: '/subjects',
    label: 'Trilha',
    match: (pathname) =>
      pathname.startsWith('/subjects') ||
      pathname.startsWith('/disciplinas') ||
      pathname.startsWith('/skills'),
  },
  {
    href: '/praticar',
    label: 'Praticar',
    match: (pathname) => pathname.startsWith('/praticar'),
  },
  {
    href: '/simulados',
    label: 'Simulados',
    match: (pathname) => pathname.startsWith('/simulados'),
  },
  {
    href: '/historico',
    label: 'Histórico',
    match: (pathname) => pathname.startsWith('/historico'),
  },
  {
    href: '/revisao',
    label: 'Revisão',
    match: (pathname) => pathname.startsWith('/revisao'),
    badge: 'em breve',
  },
];

export default function Sidebar() {
  const pathname = usePathname() ?? '/';

  return (
    <aside className="side">
      <Link href="/" className="brand" aria-label="Projeto Aprender — início">
        <BrandMark />
        <span className="brand-name">Projeto Aprender</span>
      </Link>

      <nav className="nav" aria-label="Principal">
        {items.map((item) => {
          const active = item.match(pathname);
          return (
            <Link
              key={item.href}
              href={item.href}
              aria-current={active ? 'page' : undefined}
            >
              <span className="nav-label">{item.label}</span>
              {item.badge ? (
                <span className="nav-badge">{item.badge}</span>
              ) : null}
            </Link>
          );
        })}
      </nav>
    </aside>
  );
}
