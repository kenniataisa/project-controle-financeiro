"use client";

import React, { useState } from 'react';
import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Button,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  ToggleButtonGroup,
  ToggleButton,
  Typography,
  Box,
  Checkbox,
  ListItemText,
  OutlinedInput
} from '@mui/material';

interface Props {
  open: boolean;
  onClose: () => void;
}

const categoriasExemplo = [
    'Alimentação',
    'Transporte',
    'Moradia',
    'Lazer',
    'Salário',
    'Saúde',
    'Educação',
    'Outros',
];

export default function FiltrosModal({ open, onClose }: Props) {
  const [tipo, setTipo] = useState('todos');
  const [periodo, setPeriodo] = useState('30dias');
  const [categoriasSelecionadas, setCategoriasSelecionadas] = useState<string[]>([]);

  // Aqui tem uma função para aplicar os filtros
  const handleAplicar = () => {
    // aqui é apenas mostrado apenas os valores
    console.log({
      tipo,
      periodo,
      categorias: categoriasSelecionadas,
    });
    onClose(); // aqui o modal é fechado após aplicar os filtros
  }

  return (
    <Dialog open={open} onClose={onClose} fullWidth maxWidth="xs">
      <DialogTitle sx={{ fontWeight: 'bold' }}>Filtros</DialogTitle>
      <DialogContent>
        {/* aqui foi adicionado o filtro 'tipo' */}
        <Box sx={{ my: 1, display: 'flex', flexDirection: 'column' }}>
            <Typography variant="subtitle2" gutterBottom sx={{ fontWeight: 'medium' }}>Tipo</Typography>
            <ToggleButtonGroup
              value={tipo}
              exclusive
              fullWidth
              onChange={(e, newTipo) => newTipo && setTipo(newTipo)}
            >
              <ToggleButton value="todos">Todos</ToggleButton>
              <ToggleButton value="receitas">Receitas</ToggleButton>
              <ToggleButton value="despesas">Despesas</ToggleButton>
            </ToggleButtonGroup>
        </Box>

        {/* Aqui  foi adicionado o filtro 'categoria' */}
        <Box sx={{ my: 2 }}>
            <FormControl fullWidth>
                <InputLabel>Categoria</InputLabel>
                <Select
                    multiple
                    value={categoriasSelecionadas}
                    onChange={(e) => setCategoriasSelecionadas(e.target.value as string[])}
                    input={<OutlinedInput label="Categoria" />}
                    renderValue={(selected) => (selected as string[]).join(', ')}
                >
                    {categoriasExemplo.map((cat) => (
                    <MenuItem key={cat} value={cat}>
                        <Checkbox checked={categoriasSelecionadas.indexOf(cat) > -1} />
                        <ListItemText primary={cat} />
                    </MenuItem>
                    ))}
                </Select>
            </FormControl>
        </Box>
        
        {/* aqui foi adicionado o filtro 'período' */}
        <Box sx={{ my: 2 }}>
            <Typography variant="subtitle2" gutterBottom sx={{ fontWeight: 'medium' }}>Período</Typography>
            <ToggleButtonGroup
                value={periodo}
                exclusive
                fullWidth
                onChange={(e, newPeriodo) => newPeriodo && setPeriodo(newPeriodo)}
            >
              <ToggleButton value="7dias">7 dias</ToggleButton>
              <ToggleButton value="15dias">15 dias</ToggleButton>
              <ToggleButton value="30dias">30 dias</ToggleButton>
            </ToggleButtonGroup>
        </Box>

      </DialogContent>
      <DialogActions sx={{ p: 3, pt: 1 }}>
        <Button onClick={onClose} sx={{ color: '#1C1B1F' }}>Limpar</Button>
        <Button onClick={handleAplicar} variant="contained" sx={{ bgcolor: '#6200EE', '&:hover': { bgcolor: '#5e00e0' } }}>
          Aplicar Filtros
        </Button>
      </DialogActions>
    </Dialog>
  );
}