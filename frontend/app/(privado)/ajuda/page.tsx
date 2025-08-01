"use client";

import React from "react";
import {
  Box,
  Button,
  Container,
  TextField,
  Typography,
  Accordion,
  AccordionSummary,
  AccordionDetails,
  Stack,
  useMediaQuery,
  useTheme,
  Paper,
} from "@mui/material";
import ExpandMoreIcon from "@mui/icons-material/ExpandMore";
import MenuLateral from "../../componentes/MenuLateral";

export default function Ajuda() {
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down("md"));

  return (
    <Container maxWidth="lg" sx={{ py: 5 }}>
      <Stack direction={isMobile ? "column" : "row"} spacing={4} alignItems="flex-start">
        {/* Menu lateral */}
        <Box sx={{ minWidth: 240 }}>
          <MenuLateral />
        </Box>

        {/* Conteúdo principal perto da sidebar */}
        <Box
          sx={{
            width: "100%",
            maxWidth: 700,
          }}
        >
          <Typography variant="h4" fontWeight="bold" gutterBottom>
            Central de Ajuda
          </Typography>

          {/* FAQ */}
          <Box sx={{ mt: 4 }}>
            <Typography variant="h6" fontWeight="bold" gutterBottom>
              Perguntas Frequentes
            </Typography>

            <Stack spacing={2}>
              {[
                {
                  pergunta: "‣ Como posso recuperar minha senha?",
                  resposta:
                    'Você pode clicar em "Esqueceu a senha?" na tela de login e seguir as instruções enviadas por e-mail.',
                },
                {
                  pergunta: "‣ O sistema funciona offline?",
                  resposta:
                    "Atualmente, o sistema necessita de conexão com a internet para sincronizar dados e garantir a segurança das informações.",
                },
                {
                  pergunta: "‣ Como posso entrar em contato com o suporte?",
                  resposta:
                    "Você pode usar o formulário abaixo para enviar sua dúvida ou entrar em contato via e-mail: suporte@exemplo.com.",
                },
              ].map(({ pergunta, resposta }, index) => (
                <Accordion key={index} disableGutters elevation={1} component={Paper}>
                  <AccordionSummary expandIcon={<ExpandMoreIcon />}>
                    <Typography fontWeight={500}>{pergunta}</Typography>
                  </AccordionSummary>
                  <AccordionDetails>
                    <Typography>{resposta}</Typography>
                  </AccordionDetails>
                </Accordion>
              ))}
            </Stack>
          </Box>

          {/* Formulário */}
          <Box sx={{ mt: 6 }}>
            <Typography variant="h6" fontWeight="bold" gutterBottom>
              Fale Conosco
            </Typography>

            <Box
              component="form"
              sx={{
                display: "flex",
                flexDirection: "column",
                gap: 3,
                mt: 2,
                backgroundColor: "#fafafa",
                p: 3,
                borderRadius: 2,
                boxShadow: 1,
              }}
              onSubmit={(e) => {
                e.preventDefault();
                alert("Mensagem enviada com sucesso!");
              }}
            >
              <TextField label="Nome completo" name="nome" fullWidth required />
              <TextField label="Email" name="email" type="email" fullWidth required />
              <TextField
                label="Descreva seu problema ou dúvida..."
                name="mensagem"
                fullWidth
                multiline
                minRows={6}
                required
              />
              <Box sx={{ display: "flex", justifyContent: "flex-start" }}>
                <Button
                  type="submit"
                  variant="contained"
                  sx={{
                    backgroundColor: "#6200EE",
                    fontWeight: "bold",
                    width: { xs: "100%", sm: "33.33%" },
                    "&:hover": { backgroundColor: "#4b00bb" },
                  }}
                >
                  Enviar
                </Button>
              </Box>
            </Box>
          </Box>
        </Box>
      </Stack>
    </Container>
  );
}
