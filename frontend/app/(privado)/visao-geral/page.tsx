import React from 'react';
import { Box, Grid, Typography, Paper } from '@mui/material';

export default function VisaoGeralPage() {
  return (
    <Box sx={{ p: 4, backgroundColor: '#f4f6f8', minHeight: '100vh' }}>
      <Grid container spacing={3}>
        {}
        <Grid item xs={12}>
          <Paper sx={{ p: 2 }}>
            <Typography>Visão Geral</Typography>
          </Paper>
        </Grid>

        {}
        <Grid item xs={12}>
            <Paper sx={{ p: 2 }}>
              <Typography>cards de resumo aqui</Typography>
            </Paper>
        </Grid>

        {}
        <Grid item xs={12} md={8}>
          <Paper sx={{ p: 2, mb: 3 }}>
            <Typography>top 5 despesas aqui</Typography>
          </Paper>
          <Paper sx={{ p: 2 }}>
            <Typography>ultimas transações aqui</Typography>
          </Paper>
        </Grid>

        {}
        <Grid item xs={12} md={4}>
          <Paper sx={{ p: 2 }}>
            <Typography>evolução mensal aqui</Typography>
          </Paper>
        </Grid>
      </Grid>
    </Box>
  );
}