"use client";
// professora, ao decorrer do código deixei alguns comentários para a boa compreensão, devido que essa tela me deu mais trabalho do que as outras, então espero que ajude a entender o que foi feito.
import React, { useState } from 'react';
import { Box, Typography, IconButton, Fab, Card, CardContent } from '@mui/material';
import { Search as SearchIcon, FilterList as FilterListIcon, Add as AddIcon } from '@mui/icons-material';

// aqui importei os componentes filtros e novo lançamento
import NovoLancamentoModal from '../../componentes/NovoLancamentoModal';
import FiltrosModal from '../../componentes/FiltrosModal';

export interface Lancamento { id: number; descricao: string; categoria: string; data: string; valor: number; tipo: 'receita' | 'despesa'; }
const lancamentosIniciais: Lancamento[] = [ /* dados do usuário */ ];


export default function MeusLancamentosPage() {
    const [modalLancamentoAberto, setModalLancamentoAberto] = useState(false);
    
    // aqui tem um novo estado para controlar o model de filtros
    const [modalFiltrosAberto, setModalFiltrosAberto] = useState(false); 
    
    const [lancamentos, setLancamentos] = useState<Lancamento[]>(lancamentosIniciais);

    const handleAdicionarLancamento = (novoLancamento: Omit<Lancamento, 'id'>) => {
      setLancamentos(lancamentosAtuais => [ { ...novoLancamento, id: Date.now() }, ...lancamentosAtuais ]);
    };

    return (
        <Box sx={{ p: 3, bgcolor: '#FFFFFF', color: '#1C1B1F', height: '100vh' }}>
            
            <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 4 }}>
                <Typography variant="h5" fontWeight="bold">Meus Lançamentos</Typography>
                <Box>
                    <IconButton sx={{ color: '#1C1B1F' }}><SearchIcon /></IconButton>
                    {/* aqui conectei o clique ao novo "interruptor" */}
                    <IconButton onClick={() => setModalFiltrosAberto(true)} sx={{ color: '#1C1B1F' }}>
                        <FilterListIcon />
                    </IconButton>
                </Box>
            </Box>

            
            <Fab onClick={() => setModalLancamentoAberto(true)} color="primary" sx={{ position: 'absolute', bottom: 32, right: 32, bgcolor: '#1C1B1F', '&:hover': { bgcolor: '#333' } }}>
                <AddIcon />
            </Fab>
            
            <NovoLancamentoModal 
                open={modalLancamentoAberto} 
                onClose={() => setModalLancamentoAberto(false)} 
                onSalvar={handleAdicionarLancamento}
            />

            {/* aqui coloquei um novo modal, conectado ao "interruptor" */}
            <FiltrosModal 
                open={modalFiltrosAberto}
                onClose={() => setModalFiltrosAberto(false)}
            />
        </Box>
    );
}