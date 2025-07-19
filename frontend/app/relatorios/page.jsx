"use client";

import React, { useState } from 'react';
import {
  Box,
  Button,
  Typography,
  Grid,
  Paper,
  MenuItem,
  Menu,
  LinearProgress,
} from '@mui/material';
import FilterListIcon from '@mui/icons-material/FilterList';
import PictureAsPdfIcon from '@mui/icons-material/PictureAsPdf';
import TrendingUpIcon from '@mui/icons-material/TrendingUp';
import TrendingDownIcon from '@mui/icons-material/TrendingDown';
 

const despesasPorCategoria = [
  { nome: 'Alimentação', percentual: 27, valor: 'R$ 890,00', cor: '#F44336' },
  { nome: 'Transporte', percentual: 20, valor: 'R$ 650,00', cor: '#7C3AED' },
  { nome: 'Entretenimento', percentual: 13, valor: 'R$ 420,00', cor: '#03DAC5' },
  { nome: 'Contas', percentual: 12, valor: 'R$ 380,00', cor: '#005457' },
  { nome: 'Saúde', percentual: 10, valor: 'R$ 310,00', cor: '#4CAF50' },
  { nome: 'Outros', percentual: 18, valor: 'R$ 592,00', cor: '#985EFF' },
];

export default function RelatoriosPage() {
  const [anchorElPeriodo, setAnchorElPeriodo] = useState(null);
  const [anchorElCategoria, setAnchorElCategoria] = useState(null);
  const [periodo, setPeriodo] = useState('Mês atual');
  const [categoria, setCategoria] = useState('Todas as categorias');

  const handleClickPeriodo = (event) => {
    setAnchorElPeriodo(event.currentTarget);
  };
  const handleClosePeriodo = () => {
    setAnchorElPeriodo(null);
  };

  const handleClickCategoria = (event) => {
    setAnchorElCategoria(event.currentTarget);
  };
  const handleCloseCategoria = () => {
    setAnchorElCategoria(null);
  };

  const selecionarOpcao = (setter, valor, closeMenu) => {
    setter(valor);
    closeMenu();
  };

  return (
    <Box sx={{ width: '100%', p: 3, backgroundColor: '#FFFFFF' }}>
      <Typography variant="h4" fontWeight="bold" sx={{ color: '#000000' }}>Relatórios</Typography>
      <Typography variant="body1" sx={{ color: '#757575' }}>Análise detalhada das suas finanças</Typography>

      <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 2, alignItems: 'center', my: 4 }}>
        <Button variant="outlined" endIcon={<FilterListIcon />} onClick={handleClickPeriodo}>
          Período: {periodo}
        </Button>
        <Menu anchorEl={anchorElPeriodo} open={Boolean(anchorElPeriodo)} onClose={handleClosePeriodo}>
          <MenuItem onClick={() => selecionarOpcao(setPeriodo, 'Mês Atual', handleClosePeriodo)}>Mês Atual</MenuItem>
          <MenuItem onClick={() => selecionarOpcao(setPeriodo, 'Mês Anterior', handleClosePeriodo)}>Mês Anterior</MenuItem>
        </Menu>

        <Button variant="outlined" endIcon={<FilterListIcon />} onClick={handleClickCategoria}>
          Categoria: {categoria}
        </Button>
        <Menu anchorEl={anchorElCategoria} open={Boolean(anchorElCategoria)} onClose={handleCloseCategoria}>
          <MenuItem onClick={() => selecionarOpcao(setCategoria, 'Todas as categorias', handleCloseCategoria)}>Todas as Categorias</MenuItem>
          <MenuItem onClick={() => selecionarOpcao(setCategoria, 'Alimentação', handleCloseCategoria)}>Alimentação</MenuItem>
        </Menu>

        <Button variant="contained" startIcon={<PictureAsPdfIcon />} sx={{ backgroundColor: '#6200EE', ml: 'auto' }}>
          EXPORTAR PDF
        </Button>
      </Box>

      <Grid container spacing={3}>
        <Grid item xs={12} md={4}>
          <Paper elevation={2} sx={{ p: 2, backgroundColor: '#FFFFFF' }}>
            <Typography variant="body2" sx={{ color: '#757575' }}>Receita do Mês</Typography>
            <Typography variant="h5" fontWeight="bold" sx={{ color: '#3C8F35' }}>R$ 5.300,00</Typography>
            <Typography variant="caption" sx={{ color: '#757575', display: 'flex', alignItems: 'center' }}>
              <TrendingUpIcon fontSize="small" sx={{ color: '#3C8F35', mr: 0.5 }} /> +12% em relação ao mês anterior
            </Typography>
          </Paper>
        </Grid>
        <Grid item xs={12} md={4}>
          <Paper elevation={2} sx={{ p: 2, backgroundColor: '#FFFFFF' }}>
            <Typography variant="body2" sx={{ color: '#757575' }}>Despesas do Mês</Typography>
            <Typography variant="h5" fontWeight="bold" sx={{ color: '#F44336' }}>R$ 3.247,85</Typography>
            <Typography variant="caption" sx={{ color: '#757575', display: 'flex', alignItems: 'center' }}>
              <TrendingDownIcon fontSize="small" sx={{ color: '#F44336', mr: 0.5 }} /> -5% em relação ao mês anterior
            </Typography>
          </Paper>
        </Grid>
        <Grid item xs={12} md={4}>
          <Paper elevation={2} sx={{ p: 2, backgroundColor: '#FFFFFF' }}>
            <Typography variant="body2" sx={{ color: '#757575' }}>Saldo líquido</Typography>
            <Typography variant="h5" fontWeight="bold" sx={{ color: '#A978FE' }}>R$ 2.052,15</Typography>
            <Typography variant="caption" sx={{ color: '#757575' }}>
              -5% em relação ao mês anterior
            </Typography>
          </Paper>
        </Grid>
      </Grid>
      
      <Grid container spacing={3} sx={{ mt: 1 }}>
        <Grid item xs={12} lg={6}>
            <Paper elevation={2} sx={{ p: 2, height: '100%', backgroundColor: '#FFFFFF' }}>
                <Typography variant="h6" fontWeight="bold" gutterBottom>Evolução Mensal - Receitas vs Despesas</Typography>
                <Typography variant="body2" color="text.secondary">Gráfico simulado.</Typography>
            </Paper>
        </Grid>
        <Grid item xs={12} lg={6}>
            <Paper elevation={2} sx={{ p: 2, height: '100%', backgroundColor: '#FFFFFF' }}>
                <Typography variant="h6" fontWeight="bold" gutterBottom>Despesas po categoria</Typography>
                <Box sx={{ mt: 2 }}>
                    {despesasPorCategoria.map((cat) => (
                        <Box key={cat.nome} sx={{ mb: 2 }}>
                            <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 0.5 }}>
                                <Typography variant="body2">{cat.nome}</Typography>
                                <Typography variant="body2" fontWeight="bold">
                                  {cat.percentual}% <Typography component="span" variant="caption" color="text.secondary" sx={{ml: 1}}>{cat.valor}</Typography>
                                </Typography>
                            </Box>
                            <LinearProgress variant="determinate" value={cat.percentual} sx={{ height: 8, borderRadius: 5, '& .MuiLinearProgress-bar': { backgroundColor: cat.cor } }} />
                        </Box>
                    ))}
                </Box>
            </Paper>
        </Grid>
      </Grid>

       <Paper elevation={2} sx={{ p: 2, mt: 3, backgroundColor: '#FFFFFF' }}>
        <Typography variant="h6" fontWeight="bold" gutterBottom>Progresso das Metas Financeiras</Typography>
        <Grid container spacing={4} sx={{ mt: 1 }}>
            <Grid item xs={12} md={6}>
                <Typography variant="body2" fontWeight="medium">Meta de Economia Mensal</Typography>
                <LinearProgress variant="determinate" value={75} sx={{ height: 10, borderRadius: 5, my: 1, '& .MuiLinearProgress-bar': { backgroundColor: '#A978FE' } }} />
                <Typography variant="caption" color="text.secondary">75% da meta atingida</Typography>
            </Grid>
            <Grid item xs={12} md={6}>
                <Typography variant="body2" fontWeight="medium">Limite de Gastos</Typography>
                <LinearProgress variant="determinate" value={79} sx={{ height: 10, borderRadius: 5, my: 1, '& .MuiLinearProgress-bar': { backgroundColor: '#3C8F35' } }} />
                <Typography variant="caption" color="text.secondary">79% abaixo do limite</Typography>
            </Grid>
        </Grid>
       </Paper>
    </Box>
  );
}