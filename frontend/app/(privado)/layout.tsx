'use client';

import React, { useState, ReactNode } from 'react';
import { Box } from '@mui/material';
import MenuLateral from '../componentes/MenuLateral';

const LARGURA_MENU_EXPANDIDO = 280;
const LARGURA_MENU_RECOLHIDO = 80;

export default function RootLayout({ children }: { children: ReactNode }) {
    const [estaExpandido, setEstaExpandido] = useState(false);
    const handleMouseEnter = () => setEstaExpandido(true);
    const handleMouseLeave = () => setEstaExpandido(false);
  return (
    <Box sx={{ display: 'flex', height: '100vh' }}>
      <MenuLateral
        estaExpandido={estaExpandido}
        onMouseEnter={handleMouseEnter}
        onMouseLeave={handleMouseLeave}
      />

      <Box component="main" sx={{ flexGrow: 1, p: 3 }}>
        {children}
      </Box>
    </Box>
  );
}