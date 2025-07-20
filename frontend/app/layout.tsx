import React from 'react';
import type { Metadata } from 'next';

// Metadata para SEO (opcional)
export const metadata: Metadata = {
  title: 'Controle Financeiro',
  description: 'Aplicação para controle de finanças pessoais',
};

interface LayoutProps {
  readonly children: React.ReactNode;
}
export default function RootLayout({ children }: LayoutProps) {
  return (
    <html lang="pt-br">
      <head>
        <meta charSet="utf-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
      </head>
      <body>
        {children}
      </body>
    </html>
  );
}