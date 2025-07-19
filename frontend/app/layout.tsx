// Local: app/layout.jsx

import React from 'react';
import { CssBaseline } from '@mui/material';

// Este é o layout mais básico, que envolve TUDO.
export default function RootLayout({ children }) {
  return (
    <html lang="pt-br">
      <body>
        <CssBaseline />
        {children}
      </body>
    </html>
  );
}