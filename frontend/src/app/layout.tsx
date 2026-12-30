import type { Metadata } from 'next';
import React from 'react';
import Script from 'next/script';
import { Bricolage_Grotesque, Instrument_Sans } from 'next/font/google';
import Sidebar from '@/components/layout/Sidebar';
import { THEME_INIT_SCRIPT } from '@/lib/theme';
import './globals.css';

const headingFont = Bricolage_Grotesque({
  subsets: ['latin'],
  weight: ['500', '600', '700'],
  variable: '--font-head',
  display: 'swap',
});

const bodyFont = Instrument_Sans({
  subsets: ['latin'],
  weight: ['400', '500', '600'],
  variable: '--font-body',
  display: 'swap',
});

export const metadata: Metadata = {
  title: {
    default: 'Projeto Aprender',
    template: '%s · Projeto Aprender',
  },
  description:
    'Plataforma de estudos orientada por métodos de aprendizagem com base em evidências',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="pt-BR"
      className={`${headingFont.variable} ${bodyFont.variable}`}
    >
      <body>
        {/* Aplica o tema salvo (ou o do sistema) antes da primeira pintura,
            evitando flash do tema errado durante a hidratacao. */}
        <Script
          id="theme-init"
          strategy="beforeInteractive"
          dangerouslySetInnerHTML={{ __html: THEME_INIT_SCRIPT }}
        />
        <div className="app">
          <Sidebar />
          <main className="main">
            <div className="main-inner">{children}</div>
          </main>
        </div>
      </body>
    </html>
  );
}
