
"use client";

imporReact frreact';
import {
  Box,
  Button,
  Checkbox,
  Container,
  TextField,
  Typography,
  Link,
  IconButton,
  InputAdornment,
  Grid
  InputAdornment

} from '@mui/material';
import { Visibility, VisibilityOff } from '@mui/icons-material';
import GoogleIcon from '@mui/icons-material/Google';


const primaryColor = '#8E15EA'; 
const logoAccentColor = '#A978FE'; 
const darkPanelBg = '#1F1F1F'; 

export default function LoginPageRefatorada() {

export default function Login() {
 
  const [senhaVisivel, setSenhaVisivel] = React.useState(false);

  const alternarVisibilidadeSenha = () => {
    setSenhaVisivel(!senhaVisivel);
  };

  return (

    <Grid container sx={{ minHeight: '100vh' }}>

      {/* Painel Esquerdo (Apresentação) */}
      <Grid
        item 
        xs={12}
        md={5}
        sx={{ 
          backgroundColor: darkPanelBg, 
          color: 'white',
          display: { xs: 'none', md: 'flex' }, 
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          p: 4
        }}
      >
        <Typography variant="h3" fontWeight="bold">
          Organiza<span style={{ color: logoAccentColor }}>+</span>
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
          justifyContent: 'center',
          p: 4
        }}
      >
        <Container maxWidth="xs">
          <Box>
            <Typography variant="h4" fontWeight="bold" sx={{ mb: 3 }}>
              ENTRAR
            </Typography>

            <Box component="form" sx={{ display: "flex", flexDirection: "column", gap: 2 }}>
              <TextField
                fullWidth
                label="E-mail"
                name="email"
                type="email"
                variant="outlined"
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

                name="senha"
                type={senhaVisivel ? 'text' : 'password'}
                variant="outlined"
                InputProps={{
                  endAdornment: (
                    <InputAdornment position="end">
                      <IconButton onClick={alternarVisibilidadeSenha} edge="end"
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

                  <Checkbox name="lembrar" />
                  <Typography variant="body2">Lembrar dos meus dados.</Typography>
                </Box>
                <Link href="#" variant="body2" sx={{ color: primaryColor, fontWeight: 500 }}>
                  Esqueceu a senha?
                </Link>
              </Box>

              <Button
                type="submit"
                fullWidth
                variant="contained"
                sx={{
                  mt: 2,
                  py: 1.5,
                  backgroundColor: primaryColor,
                  fontWeight: 'bold',
                  '&:hover': {
                    backgroundColor: '#8013D1' 
                  }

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

            </Box>

            <Typography align="center" sx={{ my: 2 }}>
              Não tem uma conta?{' '}
              <Link href="#" sx={{ color: primaryColor, fontWeight: 'bold' }}>
                Registrar-se
              </Link>
            </Typography>

            <Box sx={{ mt: 2, textAlign: 'center' }}>
              <Typography variant="body2" color="text.secondary">Entrar com:</Typography>
              <Button
                variant="outlined"
                startIcon={<GoogleIcon />}
                sx={{ mt: 1, textTransform: 'none', color: 'text.primary', borderColor: 'grey.400' }}
              >
                Google
              </Button>
            </Box>

          </Box>
        </Container>
      </Grid>

    </Grid>
  );
} 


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

