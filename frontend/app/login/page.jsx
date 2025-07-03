
"use client";

import React from 'react';
import {
  Box,
  Button,
  Checkbox,
  Container,
  Grid,
  TextField,
  Typography,
  Link,
  IconButton,
  InputAdornment
} from '@mui/material';
import { Visibility, VisibilityOff } from '@mui/icons-material';
import GoogleIcon from '@mui/icons-material/Google';

export default function Login() {
  const [senhaVisivel, setSenhaVisivel] = React.useState(false);

  const alternarVisibilidadeSenha = () => {
    setSenhaVisivel(!senhaVisivel);
  };

  return (
    <Box>
      <Grid container sx={{ minHeight: '100vh' }}>

        <Grid 
          item 
          xs={12}
          md={5}
          sx={{ 
            backgroundColor: 'black', 
            color: 'white',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center'
          }}
        >
          <Typography variant="h3" fontWeight="bold">
            Organiza<span style={{ color: '#A978FE' }}>+</span>
          </Typography>
          <Typography>
            Sua vida financeira organizada
          </Typography>
        </Grid>

        <Grid 
          item 
          xs={12}
          md={7}
          sx={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center'
          }}
        >
          <Container maxWidth="sm">
            <Box>
              <Typography variant="h4" fontWeight="bold" sx={{ marginBottom: '24px' }}>
                ENTRAR
              </Typography>

              <TextField
                fullWidth
                label="E-mail"
                margin="normal"
              />

              <TextField
                fullWidth
                label="Senha"
                type={senhaVisivel ? 'text' : 'password'}
                margin="normal"
                InputProps={{
                  endAdornment: (
                    <InputAdornment position="end">
                      <IconButton onClick={alternarVisibilidadeSenha}>
                        {senhaVisivel ? <VisibilityOff /> : <Visibility />}
                      </IconButton>
                    </InputAdornment>
                  )
                }}
              />
              
              <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <Box sx={{ display: 'flex', alignItems: 'center' }}>
                  <Checkbox />
                  <Typography>Lembrar dos meus dados.</Typography>
                </Box>
                <Link href="#" sx={{ color: '#a259ff' }}>Esqueceu a senha?</Link>
              </Box>

              <Button
                fullWidth
                variant="contained"
                sx={{
                  marginTop: '24px',
                  marginBottom: '16px',
                  padding: '12px',
                  backgroundColor: '#a259ff'
                }}
              >
                ENTRAR
              </Button>

              <Typography align="center">
                Não tem uma conta?{' '}
                <Link href="#" sx={{ color: '#a259ff' }}>
                  Registrar-se
                </Link>
              </Typography>

              <Box sx={{ marginTop: '32px', textAlign: 'center' }}>
                <Typography>Entrar com:</Typography>
                <Button
                  variant="outlined"
                  startIcon={<GoogleIcon />}
                  sx={{ marginTop: '8px' }}
                >
                  Google
                </Button>
              </Box>

            </Box>
          </Container>
        </Grid>

      </Grid>
    </Box>
  );
}