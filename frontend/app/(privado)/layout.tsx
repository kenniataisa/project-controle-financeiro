'use client';

import React, { ReactNode } from 'react';
import { Box } from '@mui/material';
import MenuLateral from '../componentes/MenuLateral';

export default function LayoutDoDashboard({ children }: { children: ReactNode }) {
  return (
    <Box sx={{ display: 'flex', height: '100vh' }}>
      <MenuLateral
        estaExpandido={false}
        onMouseEnter={() => {}}
        onMouseLeave={() => {}}
      />

      <Box component="main" sx={{ flexGrow: 1, p: 3 }}>
        {children}
      </Box>
    </Box>
  );
}