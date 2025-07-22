import React from 'react';
import {
    Box,
    Grid,
    Typography,
    Paper,
    Card,
    CardContent,
    LinearProgress,
    Table,
    TableBody,
    TableCell,
    TableHead,
    TableRow
} from '@mui/material';

export default function VisaoGeralPage() {
    return (
        <Box sx={{ p: 4, backgroundColor: '#f4f6f8', minHeight: '100vh' }}>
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
                    <Card sx={{ p: 2, mb: 3 }}>
                        <Typography variant="h6" fontWeight="bold" sx={{ mb: 2 }}>Top 5 Despesas</Typography>
                        <Box>
                            <Box sx={{ mb: 2 }}>
                                <Typography variant="body2">Transporte (28%)</Typography>
                                <LinearProgress variant="determinate" value={28} />
                            </Box>
                            <Box sx={{ mb: 2 }}>
                                <Typography variant="body2">Lazer (20%)</Typography>
                                <LinearProgress variant="determinate" value={20} color="secondary" />
                            </Box>
                            <Box sx={{ mb: 2 }}>
                                <Typography variant="body2">Saúde (15%)</Typography>
                                <LinearProgress variant="determinate" value={15} color="success" />
                            </Box>
                            <Box>
                                <Typography variant="body2">Outros (5%)</Typography>
                                <LinearProgress variant="determinate" value={5} color="warning" />
                            </Box>
                        </Box>
                    </Card>
                    <Card sx={{ p: 2 }}>
                        <Typography variant="h6" fontWeight="bold" sx={{ mb: 2 }}>Últimas Transações</Typography>
                        <Table>
                            <TableHead>
                                <TableRow>
                                    <TableCell>Data</TableCell>
                                    <TableCell>Descrição</TableCell>
                                    <TableCell align="right">Valor</TableCell>
                                </TableRow>
                            </TableHead>
                            <TableBody>
                                <TableRow>
                                    <TableCell>28/05/2025</TableCell>
                                    <TableCell>Supermercado</TableCell>
                                    <TableCell align="right" sx={{ color: 'error.main' }}>- R$ 254,00</TableCell>
                                </TableRow>
                                <TableRow>
                                    <TableCell>28/05/2025</TableCell>
                                    <TableCell>Salário</TableCell>
                                    <TableCell align="right" sx={{ color: 'success.main' }}>+ R$ 3.500,00</TableCell>
                                </TableRow>
                                <TableRow>
                                    <TableCell>28/05/2025</TableCell>
                                    <TableCell>Uber</TableCell>
                                    <TableCell align="right" sx={{ color: 'error.main' }}>- R$ 25,00</TableCell>
                                </TableRow>
                            </TableBody>
                        </Table>
                    </Card>
                </Grid>

                <Grid item xs={12} md={4}>
                    <Card sx={{ p: 2 }}>
                        <Typography variant="h6" fontWeight="bold" sx={{ mb: 3 }}>Evolução Mensal</Typography>
                        <Box sx={{ display: 'flex', justifyContent: 'space-around', alignItems: 'flex-end', height: 200 }}>
                            <Box sx={{ width: '12%', height: '50%', backgroundColor: '#e3f2fd' }} />
                            <Box sx={{ width: '12%', height: '70%', backgroundColor: '#bbdefb' }} />
                            <Box sx={{ width: '12%', height: '60%', backgroundColor: '#90caf9' }} />
                            <Box sx={{ width: '12%', height: '85%', backgroundColor: '#64b5f6' }} />
                            <Box sx={{ width: '12%', height: '75%', backgroundColor: '#42a5f5' }} />
                            <Box sx={{ width: '12%', height: '95%', backgroundColor: '#2196f3' }} />
                        </Box>
                        <Box sx={{ display: 'flex', justifyContent: 'space-around', mt: 1 }}>
                            <Typography variant="caption">Jan</Typography>
                            <Typography variant="caption">Fev</Typography>
                            <Typography variant="caption">Mar</Typography>
                            <Typography variant="caption">Abr</Typography>
                            <Typography variant="caption">Mai</Typography>
                            <Typography variant="caption">Jun</Typography>
                        </Box>
                    </Card>
                </Grid>
            </Grid>
        </Box>
    );
}