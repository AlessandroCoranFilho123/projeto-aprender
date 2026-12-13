import type { Metadata } from 'next';
import React from 'react';
import Sidebar from '@/components/layout/Sidebar';
import 'katex/dist/katex.min.css';
import './globals.css';

export const metadata: Metadata = {
  title: 'Projeto Aprender',
  description:
    'Plataforma de estudos orientada por métodos de aprendizagem com base em evidências',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="pt-BR">
      <body>
        <div className="app">
          <Sidebar />
          <main className="main">{children}</main>
        </div>
      </body>
    </html>
  );
}
