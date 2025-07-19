'use client';

import React from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';

import {
  Drawer, List, ListItemButton, ListItemIcon, ListItemText, Box,
  Typography, Divider, Avatar
} from '@mui/material';

import AssessmentIcon from '@mui/icons-material/Assessment';
import AddCircleOutlineIcon from '@mui/icons-material/AddCircleOutline';
import InsertChartIcon from '@mui/icons-material/InsertChart';
import CategoryIcon from '@mui/icons-material/Category';
import PersonIcon from '@mui/icons-material/Person';
import StarIcon from '@mui/icons-material/Star';
import SettingsIcon from '@mui/icons-material/Settings';
import HelpIcon from '@mui/icons-material/Help';
import ExitToAppIcon from '@mui/icons-material/ExitToApp';

const LARGURA_MENU_EXPANDIDO = 280;
const LARGURA_MENU_RECOLHIDO = 80;

const itensPrincipaisDoMenu = [
    { texto: 'Visão Geral', icone: <AssessmentIcon />, rota: '/visao-geral' },
    { texto: 'Lançamentos', icone: <AddCircleOutlineIcon />, rota: '/lancamentos' },
    { texto: 'Relatórios', icone: <InsertChartIcon />, rota: '/relatorios' },
    { texto: 'Categorias', icone: <CategoryIcon />, rota: '/categorias' },
    { texto: 'Perfil', icone: <PersonIcon />, rota: '/perfil' },
    { texto: 'Metas Financeiras', icone: <StarIcon />, rota: '/metas' },
];

const itensSecundariosDoMenu = [
    { texto: 'Configurações', icone: <SettingsIcon />, rota: '/configuracoes' },
    { texto: 'Ajuda / Suporte', icone: <HelpIcon />, rota: '/ajuda' },
    { texto: 'Sair', icone: <ExitToAppIcon />, rota: '/login' },
];


export default function MenuLateral({ estaExpandido, onMouseEnter, onMouseLeave }) {
  const rotaAtual = usePathname();
  
  const larguraAtual = estaExpandido ? LARGURA_MENU_EXPANDIDO : LARGURA_MENU_RECOLHIDO;

  return (
    <Drawer
      variant="permanent"
      anchor="left"
      PaperProps={{
        onMouseEnter: onMouseEnter,
        onMouseLeave: onMouseLeave,
      }}
      sx={{
        width: larguraAtual,
        flexShrink: 0,
        '& .MuiDrawer-paper': {
          width: larguraAtual,
          boxSizing: 'border-box',
          backgroundColor: '#121212',
          color: '#e0e0e0',
          borderRight: '1px solid #2d2d2d',
          overflowX: 'hidden',
          transition: (theme) => theme.transitions.create('width', {
            easing: theme.transitions.easing.sharp,
            duration: theme.transitions.duration.enteringScreen,
          }),
        },
      }}
    >
      <Box sx={{ height: '100%', display: 'flex', flexDirection: 'column' }}>
        <Box sx={{ p: 2, textAlign: 'center', height: '96px' }}>
          <Typography variant="h5" component="h1" fontWeight="bold" sx={{ color: 'white', whiteSpace: 'nowrap' }}>
            Organiza<Typography component="span" sx={{ color: '#ab47bc' }}>+</Typography>
          </Typography>
          <Typography variant="caption" sx={{ color: 'grey.500', opacity: estaExpandido ? 1 : 0, transition: 'opacity 0.2s', whiteSpace: 'nowrap' }}>
            Sua vida financeira organizada
          </Typography>
        </Box>

        <Divider sx={{ bgcolor: 'grey.800' }} />

        <List>
          {itensPrincipaisDoMenu.map((item) => (
            <ListItemButton
              key={item.texto}
              component={Link}
              href={item.rota}
              selected={rotaAtual === item.rota}
              sx={{
                margin: '4px 8px', borderRadius: '8px',
                '&.Mui-selected': { backgroundColor: '#ab47bc', color: 'white', '&:hover': { backgroundColor: '#9a3faf' } },
                '&:hover': { backgroundColor: 'rgba(255, 255, 255, 0.08)' },
              }}
            >
              <ListItemIcon sx={{ color: 'inherit' }}>{item.icone}</ListItemIcon>
              <ListItemText primary={item.texto} sx={{ whiteSpace: 'nowrap' }} />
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
                margin: '4px 8px', borderRadius: '8px',
                '&.Mui-selected': { backgroundColor: '#ab47bc', color: 'white', '&:hover': { backgroundColor: '#9a3faf' } },
                '&:hover': { backgroundColor: 'rgba(255, 255, 255, 0.08)' },
              }}
            >
              <ListItemIcon sx={{ color: 'inherit' }}>{item.icone}</ListItemIcon>
              <ListItemText primary={item.texto} sx={{ whiteSpace: 'nowrap' }} />
            </ListItemButton>
          ))}
        </List>

        <Divider sx={{ bgcolor: 'grey.800' }} />

        <Box sx={{ p: 2, display: 'flex', alignItems: 'center' }}>
          <Avatar sx={{ mr: 2, bgcolor: '#ab47bc' }}>P</Avatar>
          <Box sx={{ opacity: estaExpandido ? 1 : 0, transition: 'opacity 0.2s', whiteSpace: 'nowrap' }}>
            <Typography variant="body1" fontWeight="bold" sx={{ color: 'white' }}>Pedro</Typography>
            <Typography variant="body2" sx={{ color: 'grey.400' }}>pedrojunior@email.com</Typography>
          </Box>
        </Box>
      </Box>
    </Drawer>
  );
}