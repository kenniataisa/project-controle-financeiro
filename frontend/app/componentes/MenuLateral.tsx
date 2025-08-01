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
import Fade from '@mui/material/Fade';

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
    { id: 1, texto: 'Visão Geral', icone: <AssessmentIcon />, rota: '/visao-geral' },
    { id: 2, texto: 'Lançamentos', icone: <AddCircleOutlineIcon />, rota: '/lancamentos' },
    { id: 3, texto: 'Relatórios', icone: <InsertChartIcon />, rota: '/relatorios' },
    { id: 4, texto: 'Metas Financeiras', icone: <StarIcon />, rota: '/metas' },
    // { id: 5, texto: 'Perfil', icone: <PersonIcon />, rota: '/perfil' },
];

const itensSecundariosDoMenu = [
    { id: 6, texto: 'Configurações', icone: <SettingsIcon />, rota: '/configuracao' },
    { id: 7, texto: 'Ajuda / Suporte', icone: <HelpIcon />, rota: '/ajuda' },
    { id: 8, texto: 'Sair', icone: <ExitToAppIcon />, rota: '/login' },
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
    const larguraAtual = estaExpandido ? LARGURA_MENU_EXPANDIDO : LARGURA_MENU_RECOLHIDO;

    const estiloBotao = {
        margin: '4px 8px',
        borderRadius: '8px',
        '&.Mui-selected': {
            backgroundColor: '#ab47bc',
            color: 'white',
            '&:hover': { backgroundColor: '#9a3faf' },
        },
        '&:hover': { backgroundColor: 'rgba(255, 255, 255, 0.08)' },
    };

    return (
        <Drawer
            variant="permanent"
            anchor="left"
            onMouseEnter={onMouseEnter}
            onMouseLeave={onMouseLeave}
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
                    scrollbarWidth: 'none',
                    '&::-webkit-scrollbar': {
                        display: 'none',
                    },
                },
            }}
        >
            <Box sx={{ height: '100%', display: 'flex', flexDirection: 'column' }}>
                <Box sx={{ p: 2, textAlign: 'center', height: '96px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                    {!estaExpandido && (
                        <Typography variant="h5" component="h1" fontWeight="bold" sx={{ color: 'white' }}>
                            O<Typography component="span" sx={{ color: '#ab47bc' }}>+</Typography>
                        </Typography>
                    )}
                    <Fade in={estaExpandido} timeout={300} unmountOnExit>
                        <Box>
                            <Typography variant="h5" component="h1" fontWeight="bold" sx={{ color: 'white', whiteSpace: 'nowrap' }}>
                                Organiza<Typography component="span" sx={{ color: '#ab47bc' }}>+</Typography>
                            </Typography>
                            <Typography
                                variant="caption"
                                sx={{
                                    color: 'grey.500',
                                    opacity: estaExpandido ? 1 : 0,
                                    transition: 'opacity 0.2s',
                                    whiteSpace: 'nowrap',
                                }}
                            >
                                Sua vida financeira organizada
                            </Typography>
                        </Box>
                    </Fade>
                </Box>

                <Divider sx={{ bgcolor: 'grey.800' }} />

                <List>
                    {itensPrincipaisDoMenu.map((item) => (
                        <ListItemButton
                            key={item.id}
                            component={Link}
                            href={item.rota}
                            selected={rotaAtual === item.rota}
                            sx={estiloBotao}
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
                            key={item.id}
                            component={Link}
                            href={item.rota}
                            selected={rotaAtual === item.rota}
                            sx={estiloBotao}
                        >
                            <ListItemIcon sx={{ color: 'inherit' }}>{item.icone}</ListItemIcon>
                            <ListItemText primary={item.texto} sx={{ whiteSpace: 'nowrap' }} />
                        </ListItemButton>
                    ))}
                </List>

                <Divider sx={{ bgcolor: 'grey.800' }} />

                <Box sx={{ p: 2, display: 'flex', alignItems: 'center' }}>
                    <Avatar sx={{ mr: 2, bgcolor: '#ab47bc' }}>P</Avatar>
                    <Box
                        sx={{
                            opacity: estaExpandido ? 1 : 0,
                            transition: 'opacity 0.2s',
                            whiteSpace: 'nowrap',
                        }}
                    >
                        <Typography variant="body1" fontWeight="bold" sx={{ color: 'white' }}>Pedro</Typography>
                        <Typography variant="body2" sx={{ color: 'grey.400' }}>pedrojunior@email.com</Typography>
                    </Box>
                </Box>
            </Box>
        </Drawer>
    );
}