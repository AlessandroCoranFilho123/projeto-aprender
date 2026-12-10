export const metadata = {
  title: 'Aprender+',
  description: 'Plataforma de estudos orientada por métodos de aprendizagem com base em evidências',
};

import React from 'react';

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="pt-BR">
      <body>{children}</body>
    </html>
  );
}
