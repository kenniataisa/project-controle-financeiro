"use client";

import React from 'react';
import {
  Box,
  Button,
  Typography,
  GridLegacy as Grid,
  Paper,
  MenuItem,
  LinearProgress,
  FormControl,
  InputLabel,
  Select,
  SelectChangeEvent
} from '@mui/material';
import FilterListIcon from '@mui/icons-material/FilterList';
import UploadFileIcon from '@mui/icons-material/UploadFile';
import TrendingUpIcon from '@mui/icons-material/TrendingUp';
import TrendingDownIcon from '@mui/icons-material/TrendingDown';

interface CategoriaData {
  nome: string;
  valorFormatado: string;
  percentual: number;
  hexColor: string;
}

interface EvolucaoData {
    mes: string;
    receitas: number;
    despesas: number;
}

const dadosCategorias: CategoriaData[] = [
  { nome: 'Alimentação', valorFormatado: 'R$ 890,00', percentual: 27, hexColor: '#F44336' },
  { nome: 'Transporte', valorFormatado: 'R$ 650,00', percentual: 20, hexColor: '#985EFF' },
  { nome: 'Entretenimento', valorFormatado: 'R$ 420,00', percentual: 13, hexColor: '#A978FE' },
  { nome: 'Contas', valorFormatado: 'R$ 380,00', percentual: 12, hexColor: '#03DAC5' },
  { nome: 'Saúde', valorFormatado: 'R$ 310,00', percentual: 10, hexColor: '#005457' },
  { nome: 'Outros', valorFormatado: 'R$ 592,00', percentual: 18, hexColor: '#7C3AED' },
];

const dadosEvolucao: EvolucaoData[] = [
    { mes: 'Janeiro', receitas: 4800, despesas: 3500 },
    { mes: 'Fevereiro', receitas: 5100, despesas: 3800 },
    { mes: 'Março', receitas: 5300, despesas: 4100 },
    { mes: 'Abril', receitas: 5000, despesas: 4500 },
    { mes: 'Maio', receitas: 5300, despesas: 3247 },
];

export default function RelatoriosPage() {
  const [periodo, setPeriodo] = React.useState<string>('Mês atual');
  const [categoria, setCategoria] = React.useState<string>('Todas as categorias');

  const successColor = '#3CBF35';
  const errorColor = '#F44336';
  const primaryColor = '#6200EE';

  const mudarPeriodo = (event: SelectChangeEvent) => {
    setPeriodo(event.target.value as string);
  };

  const mudarCategoria = (event: SelectChangeEvent) => {
    setCategoria(event.target.value as string);
  };

  return (
    <Box sx={{ width: '100%', p: 4, bgcolor: '#FFFFFF' }}>
      <Typography variant="h4" fontWeight="bold">Relatórios</Typography>
      <Typography variant="body1" color="text.secondary">Análise detalhada das suas finanças</Typography>

      <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 2, alignItems: 'center', my: 4 }}>
        <FormControl sx={{ minWidth: 200 }}>
          <InputLabel id="periodo-select-label">Período</InputLabel>
          <Select
            labelId="periodo-select-label"
            value={periodo}
            label="Período"
            onChange={mudarPeriodo}
            startAdornment={<FilterListIcon sx={{ mr: 1, color: 'action.active' }} />}
          >
            <MenuItem value={'Mês atual'}>Mês atual</MenuItem>
            <MenuItem value={'Mês anterior'}>Mês anterior</MenuItem>
            <MenuItem value={'Último trimestre'}>Último trimestre</MenuItem>
            <MenuItem value={'Ano atual'}>Ano atual</MenuItem>
          </Select>
        </FormControl>

        <FormControl sx={{ minWidth: 220 }}>
          <InputLabel id="categoria-select-label">Categoria</InputLabel>
          <Select
            labelId="categoria-select-label"
            value={categoria}
            label="Categoria"
            onChange={mudarCategoria}
          >
            <MenuItem value={'Todas as categorias'}>Todas as categorias</MenuItem>
            {dadosCategorias.map(cat => (
              <MenuItem key={cat.nome} value={cat.nome}>{cat.nome}</MenuItem>
            ))}
          </Select>
        </FormControl>

        <Box sx={{ ml: 'auto' }}>
          <Button variant="contained" startIcon={<UploadFileIcon />} sx={{ bgcolor: primaryColor, '&:hover': { bgcolor: '#5e00e0' }}}>
            EXPORTAR PDF
          </Button>
        </Box>
      </Box>

      <Grid container spacing={3}>
        <Grid item xs={12} md={4}>
          <Paper elevation={2} sx={{ p: 2 }}>
            <Typography variant="body2" color="text.secondary">Receita do Mês</Typography>
            <Typography variant="h5" fontWeight="bold">R$ 5.300,00</Typography>
            <Typography variant="caption" sx={{ display: 'flex', alignItems: 'center', color: successColor }}>
              <TrendingUpIcon fontSize="small" sx={{ mr: 0.5 }} /> +12% em relação ao mês anterior
            </Typography>
          </Paper>
        </Grid>
        <Grid item xs={12} md={4}>
          <Paper elevation={2} sx={{ p: 2 }}>
            <Typography variant="body2" color="text.secondary">Despesas do Mês</Typography>
            <Typography variant="h5" fontWeight="bold" sx={{ color: errorColor }}>R$ 3.247,85</Typography>
            <Typography variant="caption" sx={{ display: 'flex', alignItems: 'center', color: errorColor }}>
              <TrendingDownIcon fontSize="small" sx={{ mr: 0.5 }} /> -5% em relação ao mês anterior
            </Typography>
          </Paper>
        </Grid>
        <Grid item xs={12} md={4}>
          <Paper elevation={2} sx={{ p: 2 }}>
            <Typography variant="body2" color="text.secondary">Saldo líquido</Typography>
            <Typography variant="h5" fontWeight="bold">R$ 2.052,15</Typography>
            <Typography variant="caption" color="text.secondary" sx={{ display: 'flex', alignItems: 'center' }}>
              -5% em relação ao mês anterior
            </Typography>
          </Paper>
        </Grid>
      </Grid>

      <Grid container spacing={3} sx={{ mt: 1 }}>
        <Grid item xs={12} lg={6}>
            <Paper elevation={2} sx={{ p: 2, height: '100%' }}>
                <Typography variant="h6" fontWeight="bold" gutterBottom>
                    Evolução Mensal - Receitas vs Despesas
                </Typography>
                <Box>
                    {dadosEvolucao.map(item => (
                        <Box key={item.mes} sx={{ mb: 2 }}>
                            <Typography variant="subtitle2" fontWeight="bold">{item.mes}</Typography>
                            <Box sx={{ display: 'flex', alignItems: 'center', mb: 0.5 }}>
                                <Typography variant="body2" sx={{ width: 100 }}>Receitas</Typography>
                                <LinearProgress variant="determinate" value={(item.receitas / 6000) * 100} sx={{ flexGrow: 1, height: 8, borderRadius: 2, '& .MuiLinearProgress-bar': { backgroundColor: successColor } }} />
                                <Typography variant="body2" sx={{ ml: 1 }}>{item.receitas.toLocaleString('pt-BR', {style: 'currency', currency: 'BRL'})}</Typography>
                            </Box>
                             <Box sx={{ display: 'flex', alignItems: 'center' }}>
                                <Typography variant="body2" sx={{ width: 100 }}>Despesas</Typography>
                                <LinearProgress variant="determinate" value={(item.despesas / 6000) * 100} sx={{ flexGrow: 1, height: 8, borderRadius: 2, '& .MuiLinearProgress-bar': { backgroundColor: errorColor } }} />
                                <Typography variant="body2" sx={{ ml: 1 }}>{item.despesas.toLocaleString('pt-BR', {style: 'currency', currency: 'BRL'})}</Typography>
                            </Box>
                        </Box>
                    ))}
                </Box>
            </Paper>
        </Grid>
        <Grid item xs={12} lg={6}>
            <Paper elevation={2} sx={{ p: 2, height: '100%' }}>
                <Typography variant="h6" fontWeight="bold" gutterBottom>Despesas por categoria</Typography>
                <Box sx={{ mt: 2 }}>
                    {dadosCategorias.map((cat) => (
                        <Box key={cat.nome} sx={{ mb: 2, display: 'flex', alignItems: 'center', gap: 2 }}>
                            <Box sx={{ width: 12, height: 12, bgcolor: cat.hexColor, borderRadius: '2px' }} />
                            <Typography variant="body2" sx={{ flexGrow: 1, minWidth: '100px' }}>{cat.nome}</Typography>
                            <Box sx={{ width: '40%', minWidth: '100px' }}>
                                <LinearProgress variant="determinate" value={cat.percentual} sx={{ height: 8, borderRadius: 2, '& .MuiLinearProgress-bar': { backgroundColor: cat.hexColor } }}/>
                            </Box>
                            <Typography variant="body2" fontWeight="bold" sx={{ minWidth: '100px', textAlign: 'right' }}>
                                {cat.percentual}% <Typography variant="caption" color="text.secondary">{cat.valorFormatado}</Typography>
                            </Typography>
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
                <Box sx={{ display: 'flex', justifyContent: 'space-between' }}>
                    <Typography variant="body2" fontWeight="medium">Meta de Economia Mensal</Typography>
                    <Typography variant="body2" color="text.secondary">R$ 1.500,00 / R$ 2.000,00</Typography>
                </Box>
                <LinearProgress variant="determinate" value={75} sx={{ height: 10, borderRadius: 5, my: 1, '& .MuiLinearProgress-bar': { backgroundColor: primaryColor } }} />
                <Typography variant="caption" color="text.secondary">75% da meta atingida</Typography>
            </Grid>
            <Grid item xs={12} md={6}>
                <Box sx={{ display: 'flex', justifyContent: 'space-between' }}>
                    <Typography variant="body2" fontWeight="medium">Limite de Gastos</Typography>
                    <Typography variant="body2" color="text.secondary">R$ 3.247,85 / R$ 4.100,00</Typography>
                </Box>
                <LinearProgress variant="determinate" value={79} sx={{ height: 10, borderRadius: 5, my: 1, '& .MuiLinearProgress-bar': { backgroundColor: successColor } }} />
                <Typography variant="caption" color="text.secondary">79% do limite utilizado</Typography>
            </Grid>
        </Grid>
      </Paper>
    </Box>
  );
}
