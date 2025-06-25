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

  const alternarSenha = () => {
    setSenhaVisivel(!senhaVisivel);
    console.log("Botão de visibilidade clicado");
  };

  return (
  
  <Box sx={{ backgroundColor: '#ffffff', minHeight: '100vh' }}>
    <Grid container sx={{ minHeight: '100vh' }}>

   )
   

      
      <Grid
        item
        xs={12}
        md={5}
        style={{
          backgroundColor: '#000000',
          color: '#FFFFFF',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'center',
          alignItems: 'center',
          padding: 32
        }}
      >
        <Typography variant="h3" component="h1" fontWeight="bold">
          Organiza<span style={{ color: '#A978FE' }}>+</span>
        </Typography>
        <Typography variant="subtitle1" style={{ marginTop: 16 }}>
          Sua vida financeira organizada
        </Typography>
      </Grid>

     
      <Grid item xs={12} md={7}>
        <Container maxWidth="sm" style={{ height: '100%', display: 'flex', alignItems: 'center' }}>
          <Box width="100%">
            <Typography variant="h4" fontWeight="bold" gutterBottom>
              ENTRAR
            </Typography>

            
            <TextField
              fullWidth
              label="E-mail"
              type="email"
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
                    <IconButton onClick={alternarSenha}>
                      {senhaVisivel ? <VisibilityOff /> : <Visibility />}
                    </IconButton>
                  </InputAdornment>
                )
              }}
            />

           
            <Box display="flex" justifyContent="space-between" alignItems="center" mt={1}>
              <Box display="flex" alignItems="center">
                <Checkbox />
                <Typography variant="body2">Lembrar dos meus dados.</Typography>
              </Box>
              <Link href="#" underline="hover" color="#8E15EA">
                Esqueceu a senha?
              </Link>
            </Box>

            
            <Button
              fullWidth
              variant="contained"
              style={{ marginTop: 24, marginBottom: 16, backgroundColor: '#a259ff' }}
            >
              ENTRAR
            </Button>

           
            <Typography align="center">
              Não tem uma conta?{' '}
              <Link href="#" underline="hover" color="#a259ff">
                Registrar-se
              </Link>
            </Typography>

           
            <Box mt={3} textAlign="center">
              <Typography variant="body2" gutterBottom>
                Entrar com:
              </Typography>
              <Button
                variant="outlined"
                startIcon={<GoogleIcon />}
                style={{ borderRadius: 10, textTransform: 'none' }}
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
