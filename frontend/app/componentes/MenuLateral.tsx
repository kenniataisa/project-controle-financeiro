'use client';

import React from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';

import Drawer from '@mui/material/Drawer';
import List from '@mui/material/List';
import ListItemButton from '@mui/material/ListItemButton';
import ListItemIcon from '@mui/material/ListItemIcon';
import ListItemText from '@mui/material/ListItemText';
import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import Divider from '@mui/material/Divider';
import Avatar from '@mui/material/Avatar';

import AssessmentIcon from '@mui/icons-material/Assessment';
import AddCircleOutlineIcon from '@mui/icons-material/AddCircleOutline';
import InsertChartIcon from '@mui/icons-material/InsertChart';
import StarIcon from '@mui/icons-material/Star';
import PersonIcon from '@mui/icons-material/Person';
import SettingsIcon from '@mui/icons-material/Settings';
import HelpIcon from '@mui/icons-material/Help';
import ExitToAppIcon from '@mui/icons-material/ExitToApp';

const LARGURA_MENU_EXPANDIDO = 240;
const LARGURA_MENU_RECOLHIDO = 80;
const itensPrincipaisDoMenu = [
  { texto: 'Visão Geral', icone: <AssessmentIcon />, rota: '/visao-geral' },
  { texto: 'Lançamentos', icone: <AddCircleOutlineIcon />, rota: '/lancamentos' },
  { texto: 'Relatórios', icone: <InsertChartIcon />, rota: '/relatorios' },
  { texto: 'Metas Financeiras', icone: <StarIcon />, rota: '/metas' },
  { texto: 'Perfil', icone: <PersonIcon />, rota: '/perfil' },
];
const itensSecundariosDoMenu = [
  { texto: 'Configurações', icone: <SettingsIcon />, rota: '/configuracoes' },
  { texto: 'Ajuda / Suporte', icone: <HelpIcon />, rota: '/ajuda' },
  { texto: 'Sair', icone: <ExitToAppIcon />, rota: '/login' },
];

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
const rotaAtual = usePathname();

  return (
    <Drawer
      variant="permanent"
      anchor="left"
      onMouseEnter={onMouseEnter}
      onMouseLeave={onMouseLeave}
    sx={{
        '& .MuiDrawer-paper': {
          boxSizing: 'border-box',
          backgroundColor: '#121212',
          color: '#e0e0e0',
          borderRight: '1px solid #2d2d2d',
        },
      }}
    >
      <Box sx={{ height: '100%', display: 'flex', flexDirection: 'column' }}>
         <Box sx={{ p: 2, textAlign: 'center', height: '96px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <Typography variant="h5" component="h1" fontWeight="bold">
                Organiza+
            </Typography>
        </Box>
         <Divider sx={{ bgcolor: 'grey.800' }}

        <List>
          {itensPrincipaisDoMenu.map((item) => (
            <ListItemButton
              key={item.texto}
              component={Link}
              href={item.rota}
              selected={rotaAtual === item.rota}
                sx={{
                    margin: '4px 8px',
                    borderRadius: '8px',
                    '&.Mui-selected': {
                      backgroundColor: '#ab47bc',
                      color: 'white',
                      '&:hover': { backgroundColor: '#9a3faf' },
                    },
                    '&:hover': { backgroundColor: 'rgba(255, 255, 255, 0.08)' },
                  }}
            >
              <ListItemIcon>{item.icone}</ListItemIcon>
              <ListItemText primary={item.texto} />
            </ListItemButton>
          ))}
        </List>

        <Box sx={{ flexGrow: 1 }} />

        <List>
          {itensSecundariosDoMenu.map((item) => (
            <ListItemButton
              key={item.texto}
              component={Link}
              href={item.rota}
              selected={rotaAtual === item.rota}
                sx={{
                                margin: '4px 8px',
                                borderRadius: '8px',
                                '&.Mui-selected': {
                                  backgroundColor: '#ab47bc',
                                  color: 'white',
                                  '&:hover': { backgroundColor: '#9a3faf' },
                                },
                                '&:hover': { backgroundColor: 'rgba(255, 255, 255, 0.08)' },
                              }}
            >
              <ListItemIcon sx={{ color: 'inherit' }}>{item.icone}</ListItemIcon>
              <ListItemText primary={item.texto} />
            </ListItemButton>
          ))}
        </List>

         <Divider sx={{ bgcolor: 'grey.800' }} />

        <Box sx={{ p: 2, 
            display: 'flex', alignItems: 'center' }}>
            <Avatar sx={{ mr: 2 }}>P</Avatar>
            <Box>
                <Typography variant="body1" fontWeight="bold">Pedro</Typography>
                <Typography variant="body2">pedrojunior@email.com</Typography>
            </Box>
        </Box>
      </Box>
    </Drawer>
  );
}