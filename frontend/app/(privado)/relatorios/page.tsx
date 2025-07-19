"use client";

import React from 'react';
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
import NorthEastIcon from '@mui/icons-material/NorthEast';

type CategoryColor = "error" | "primary" | "secondary" | "info" | "success" | "warning";

const despesasPorCategoria: { nome: string; percentual: number; valor: string; color: CategoryColor; }[] = [
  { nome: 'Alimentação', percentual: 27, valor: 'R$ 890,00', color: 'error' },
  { nome: 'Transporte', percentual: 20, valor: 'R$ 650,00', color: 'primary' },
  { nome: 'Entretenimento', percentual: 13, valor: 'R$ 420,00', color: 'secondary' },
  { nome: 'Contas', percentual: 12, valor: 'R$ 380,00', color: 'info' },
  { nome: 'Saúde', percentual: 10, valor: 'R$ 310,00', color: 'success' },
  { nome: 'Outros', percentual: 18, valor: 'R$ 592,00', color: 'warning' },
];

export default function RelatoriosPage() {
  const [anchorElPeriodo, setAnchorElPeriodo] = React.useState<null | HTMLElement>(null);
  const [anchorElCategoria, setAnchorElCategoria] = React.useState<null | HTMLElement>(null);
  const [periodo, setPeriodo] = React.useState<string>('Mês atual');
  const [categoria, setCategoria] = React.useState<string>('Todas as categorias');

  const handleClickPeriodo = (event: React.MouseEvent<HTMLButtonElement>) => {
    setAnchorElPeriodo(event.currentTarget);
  };

  const handleClosePeriodo = () => {
    setAnchorElPeriodo(null);
  };

  const handleClickCategoria = (event: React.MouseEvent<HTMLButtonElement>) => {
    setAnchorElCategoria(event.currentTarget);
  };

  const handleCloseCategoria = () => {
    setAnchorElCategoria(null);
  };

  return (
    <Box sx={{ width: '100%', p: 3 }}>
      <Typography variant="h4" fontWeight="bold">Relatórios</Typography>
      <Typography variant="body1" color="text.secondary">Análise detalhada das suas finanças</Typography>

      <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 2, alignItems: 'center', my: 4 }}>
        <Button
          variant="outlined"
          endIcon={<FilterListIcon />}
          onClick={handleClickPeriodo}
          aria-controls="menu-periodo"
          aria-haspopup="true"
        >
          Período: {periodo}
        </Button>
        <Menu
          id="menu-periodo"
          anchorEl={anchorElPeriodo}
          open={Boolean(anchorElPeriodo)}
          onClose={handleClosePeriodo}
        >
          <MenuItem onClick={() => { setPeriodo('Mês Atual'); handleClosePeriodo(); }}>Mês Atual</MenuItem>
          <MenuItem onClick={() => { setPeriodo('Mês Anterior'); handleClosePeriodo(); }}>Mês Anterior</MenuItem>
          <MenuItem onClick={() => { setPeriodo('Último Trimestre'); handleClosePeriodo(); }}>Último Trimestre</MenuItem>
          <MenuItem onClick={() => { setPeriodo('Ano Atual'); handleClosePeriodo(); }}>Ano Atual</MenuItem>
        </Menu>

        <Button
          variant="outlined"
          endIcon={<FilterListIcon />}
          onClick={handleClickCategoria}
          aria-controls="menu-categoria"
          aria-haspopup="true"
        >
          Categoria: {categoria}
        </Button>
        <Menu
          id="menu-categoria"
          anchorEl={anchorElCategoria}
          open={Boolean(anchorElCategoria)}
          onClose={handleCloseCategoria}
        >
          <MenuItem onClick={() => { setCategoria('Todas as Categorias'); handleCloseCategoria(); }}>Todas as Categorias</MenuItem>
          <MenuItem onClick={() => { setCategoria('Alimentação'); handleCloseCategoria(); }}>Alimentação</MenuItem>
          <MenuItem onClick={() => { setCategoria('Transporte'); handleCloseCategoria(); }}>Transporte</MenuItem>
          <MenuItem onClick={() => { setCategoria('Contas'); handleCloseCategoria(); }}>Contas</MenuItem>
        </Menu>

        <Box sx={{ ml: 'auto' }}>
          <Button variant="contained" startIcon={<PictureAsPdfIcon />} sx={{ backgroundColor: '#6200EE' }}>
            EXPORTAR PDF
          </Button>
        </Box>
      </Box>

      <Grid container spacing={3}>
        <Grid item xs={12} md={4}>
          <Paper elevation={2} sx={{ p: 2 }}>
            <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'start' }}>
              <Box>
                <Typography variant="body2" color="text.secondary">Receita do Mês</Typography>
                <Typography variant="h5" fontWeight="bold">R$ 5.300,00</Typography>
                <Typography variant="caption" color="success.main" sx={{ display: 'flex', alignItems: 'center' }}>
                  <TrendingUpIcon fontSize="small" sx={{ mr: 0.5 }} /> +12% em relação ao mês anterior
                </Typography>
              </Box>
              <NorthEastIcon color="success" />
            </Box>
          </Paper>
        </Grid>
        <Grid item xs={12} md={4}>
          <Paper elevation={2} sx={{ p: 2 }}>
            <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'start' }}>
              <Box>
                <Typography variant="body2" color="text.secondary">Despesas do Mês</Typography>
                <Typography variant="h5" fontWeight="bold" color="error.main">R$ 3.247,85</Typography>
                <Typography variant="caption" color="error.main" sx={{ display: 'flex', alignItems: 'center' }}>
                  <TrendingDownIcon fontSize="small" sx={{ mr: 0.5 }} /> -5% em relação ao mês anterior
                </Typography>
              </Box>
              <NorthEastIcon color="error" />
            </Box>
          </Paper>
        </Grid>
        <Grid item xs={12} md={4}>
          <Paper elevation={2} sx={{ p: 2 }}>
            <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'start' }}>
              <Box>
                <Typography variant="body2" color="text.secondary">Saldo líquido</Typography>
                <Typography variant="h5" fontWeight="bold">R$ 2.052,15</Typography>
                <Typography variant="caption" color="text.secondary" sx={{ display: 'flex', alignItems: 'center' }}>
                  <TrendingDownIcon fontSize="small" sx={{ mr: 0.5 }} /> -5% em relação ao mês anterior
                </Typography>
              </Box>
              <NorthEastIcon color="action" />
            </Box>
          </Paper>
        </Grid>
      </Grid>

      <Grid container spacing={3} sx={{ mt: 1 }}>
        <Grid item xs={12} lg={6}>
            <Paper elevation={2} sx={{ p: 2, height: '100%' }}>
                <Typography variant="h6" fontWeight="bold" gutterBottom>
                  Evolução Mensal - Receitas vs Despesas
                </Typography>
                <Typography variant="body2" color="text.secondary">
                  Gráfico simulado. Em um projeto real, usaríamos uma biblioteca como Recharts ou Chart.js.
                </Typography>
            </Paper>
        </Grid>
        <Grid item xs={12} lg={6}>
            <Paper elevation={2} sx={{ p: 2, height: '100%' }}>
                <Typography variant="h6" fontWeight="bold" gutterBottom>Despesas por categoria</Typography>
                <Box sx={{ mt: 2 }}>
                    {despesasPorCategoria.map((cat) => (
                        <Box key={cat.nome} sx={{ mb: 2 }}>
                            <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 0.5 }}>
                                <Typography variant="body2">{cat.nome}</Typography>
                                <Typography variant="body2" fontWeight="bold">
                                  {cat.percentual}% <Typography variant="caption" color="text.secondary">{cat.valor}</Typography>
                                </Typography>
                            </Box>
                            <LinearProgress variant="determinate" value={cat.percentual} color={cat.color} />
                        </Box>
                    ))}
                </Box>
            </Paper>
        </Grid>
      </Grid>

       <Paper elevation={2} sx={{ p: 2, mt: 3 }}>
        <Typography variant="h6" fontWeight="bold" gutterBottom>Progresso das Metas Financeiras</Typography>
        <Grid container spacing={4} sx={{ mt: 1 }}>
            <Grid item xs={12} md={6}>
                <Typography variant="body2" fontWeight="medium">Meta de Economia Mensal</Typography>
                <LinearProgress variant="determinate" value={75} sx={{ height: 10, borderRadius: 5, my: 1 }} />
                <Typography variant="caption" color="text.secondary">75% da meta atingida</Typography>
            </Grid>
            <Grid item xs={12} md={6}>
                <Typography variant="body2" fontWeight="medium">Limite de Gastos</Typography>
                <LinearProgress variant="determinate" value={79} color="error" sx={{ height: 10, borderRadius: 5, my: 1 }} />
                <Typography variant="caption" color="text.secondary">79% abaixo do limite</Typography>
            </Grid>
        </Grid>
       </Paper>
    </Box>
  );
}
