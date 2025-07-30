"use client";
// professora, ao decorrer do código deixei alguns comentários para a boa compreensão, devido que essa tela me deu mais trabalho do que as outras, então espero que ajude a entender o que foi feito.
import React, { useState } from 'react';
import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Button,
  TextField,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  
} from '@mui/material';
import { type Lancamento } from '../(privado)/lancamentos/page';

interface Props {
  open: boolean;
  onClose: () => void;
  onSalvar: (novoLancamento: Omit<Lancamento, 'id'>) => void;
}

export default function NovoLancamentoModal({ open, onClose, onSalvar }: Props) {

  const [valor, setValor] = useState('');
  const [descricao, setDescricao] = useState('');
  const [tipo, setTipo] = useState('');
  const [categoria, setCategoria] = useState('');
  const [data, setData] = useState('');

  const handleSalvar = () => {
  // aqui, cria o objeto com os dados que o usuário preencheu
  const novoLancamento = {
    valor: parseFloat(valor) || 0, // Converte o texto para número
    descricao: descricao,
    tipo: tipo as 'receita' | 'despesa', // Afirma o tipo
    categoria: categoria,
    data: data,
  };

  
  onSalvar(novoLancamento);

  onClose();
};


  return (
    <Dialog open={open} onClose={onClose} fullWidth maxWidth="sm">
      <DialogTitle sx={{ fontWeight: 'bold' }}>Novo Lançamento</DialogTitle>
      <DialogContent>
        
        <TextField
          autoFocus
          margin="dense"
          id="valor"
          label="Valor (R$)"
          type="number"
          fullWidth
          variant="outlined"
          sx={{ my: 2 }}
          value={valor} // aqui conecta o estado 'valor'
          onChange={(e) => setValor(e.target.value)} // nessa parte, todas as vezes que o usuário atualizar o campo, o estado 'valor' é atualizado
        />
        <TextField
          margin="dense"
          id="descricao"
          label="Descrição (Ex: Supermercado, Salário, etc.)"
          type="text"
          fullWidth
          variant="outlined"
          sx={{ mb: 2 }}
          value={descricao} // já aqui conecta o estado 'descrição'
          onChange={(e) => setDescricao(e.target.value)}
        />
        <FormControl fullWidth sx={{ mb: 2 }}>
          <InputLabel>Tipo</InputLabel>
          <Select
            label="Tipo"
            value={tipo} // aqui conecta o estado 'tipo
            onChange={(e) => setTipo(e.target.value)}
          >
            <MenuItem value={'receita'}>Receita</MenuItem>
            <MenuItem value={'despesa'}>Despesa</MenuItem>
          </Select>
        </FormControl>
        <FormControl fullWidth sx={{ mb: 2 }}>
          <InputLabel>Categoria</InputLabel>
          <Select
            label="Categoria"
            value={categoria} // aqui conecta o estado 'categoria'
            onChange={(e) => setCategoria(e.target.value)}
          >
            <MenuItem value={'alimentacao'}>Alimentação</MenuItem>
            <MenuItem value={'transporte'}>Transporte</MenuItem>
            <MenuItem value={'moradia'}>Moradia</MenuItem>
            <MenuItem value={'lazer'}>Lazer</MenuItem>
            <MenuItem value={'salario'}>Salário</MenuItem>
          </Select>
        </FormControl>
        <TextField
          margin="dense"
          id="data"
          label="Data"
          type="date"
          fullWidth
          variant="outlined"
          InputLabelProps={{ shrink: true }}
          value={data} // aqui conecta o estado 'data'
          onChange={(e) => setData(e.target.value)}
        />
      </DialogContent>
      <DialogActions sx={{ p: 3 }}>
        <Button onClick={onClose} sx={{ color: '#1C1B1F' }}>Cancelar</Button>

        <Button onClick={handleSalvar} variant="contained" sx={{ bgcolor: '#6200EE', '&:hover': { bgcolor: '#5e00e0' } }}>
          Salvar
        </Button>
      </DialogActions>
    </Dialog>
  );
}