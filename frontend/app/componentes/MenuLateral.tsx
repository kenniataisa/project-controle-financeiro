'use client';

import React from 'react';
import Drawer from '@mui/material/Drawer';
import Box from '@mui/material/Box';

interface MenuLateralProps {
  estaExpandido: boolean;
  onMouseEnter: () => void;
  onMouseLeave: () => void;
}

export default function MenuLateral({
  estaExpandido,
  onMouseEnter,
  onMouseLeave,
}: MenuLateralProps) {
  return (
    <Drawer
      variant="permanent"
      anchor="left"
      onMouseEnter={onMouseEnter}
      onMouseLeave={onMouseLeave}
    >
      <Box sx={{ height: '100%', display: 'flex', flexDirection: 'column' }}>
        {}
      </Box>
    </Drawer>
  );
}