import type { Metadata } from 'next';
import React from 'react';
import { Bricolage_Grotesque, Instrument_Sans } from 'next/font/google';
import Sidebar from '@/components/layout/Sidebar';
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
        <div className="app">
          <Sidebar />
          <main className="main">{children}</main>
        </div>
      </body>
    </html>
  );
}
