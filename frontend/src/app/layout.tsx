export const metadata = {
  title: 'Aprender+',
  description: 'Plataforma de estudos orientada por métodos de aprendizagem com base em evidências',
};

import Navbar from '@/components/layout/Navbar';
import React from 'react';

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="pt-BR">
      <body className="bg-slate-50 text-slate-900">
        <Navbar />
        <main className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          {children}
        </main>
      </body>
    </html>
  );
}