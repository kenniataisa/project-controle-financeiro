import React from 'react';
import { Box, 
        GridLegacy as Grid, 
        Typography, 
        Paper, 
        Card, 
        CardContent 
    } from '@mui/material';

export default function VisaoGeralPage() {
    return (<Box sx={{ p: 4, backgroundColor: '#f4f6f8', minHeight: '100vh' }}>
        <Box sx={{ mb: 4 }}>
            <Typography variant="h4" fontWeight="bold">Olá, Pedro! 👋</Typography>
            <Typography variant="body1" color="text.secondary">
                Aqui está um resumo das suas finanças.
            </Typography>
        </Box>

        <Grid container spacing={3}>
            <Grid item xs={12}>
                <Card sx={{ backgroundColor: '#7e57c2', color: 'white', p: 2 }}>
                    <CardContent>
                        <Typography variant="subtitle1">Saldo Total</Typography>
                        <Typography variant="h3" fontWeight="bold">R$ 12.847,32</Typography>
                    </CardContent>
                </Card>
            </Grid>

            <Grid item xs={12} sm={6}>
                <Card>
                    <CardContent>
                        <Typography variant="subtitle1" color="text.secondary">Receita do Mês</Typography>
                        <Typography variant="h5" fontWeight="bold" color="success.main">R$ 4.500,00</Typography>
                    </CardContent>
                </Card>
            </Grid>
            <Grid item xs={12} sm={6}>
                <Card>
                    <CardContent>
                        <Typography variant="subtitle1" color="text.secondary">Despesas do Mês</Typography>
                        <Typography variant="h5" fontWeight="bold" color="error.main">R$ 1.250,00</Typography>
                    </CardContent>
                </Card>
            </Grid>


            <Grid item xs={12} md={8}>
                <Paper sx={{ p: 2, mb: 3 }}><Typography>Top 5 Despesas Aqui</Typography></Paper>
                <Paper sx={{ p: 2 }}><Typography>Últimas Transações Aqui</Typography></Paper>
            </Grid>


            <Grid item xs={12} md={4}>
                <Paper sx={{ p: 2 }}><Typography>Evolução Mensal Aqui</Typography></Paper>
            </Grid>
        </Grid>
    </Box>
    );
}