"use client";
import React from "react";
import { Box, Button, Container, TextField, Typography, Accordion, AccordionSummary, AccordionDetails} from "@mui/material";
import ExpandMoreIcon from "@mui/icons-material/ExpandMore";

export default function Ajuda() {
  return (
    <Container maxWidth="md" sx={{ py: 5 }}>
      <Typography variant="h5" gutterBottom>
        Ajuda
      </Typography>

      <Box sx={{ my: 5 }}>
        <Typography variant="h6" fontWeight="bold" gutterBottom>
          Perguntas Frequentes
        </Typography>

        <Box sx={{ display: "flex", flexDirection: "column", gap: 2 }}>
          <Accordion
            disableGutters
            elevation={0}
            sx={{ boxShadow: "none", borderBottom: "none" }}
          >
            <AccordionSummary expandIcon={<ExpandMoreIcon />}>
              <Typography fontWeight={300}>
                ‣ Como posso recuperar minha senha?
              </Typography>
            </AccordionSummary>
            <AccordionDetails>
              <Typography>
                Você pode clicar em "Esqueceu a senha?" na tela de login e seguir
                as instruções enviadas por e-mail.
              </Typography>
            </AccordionDetails>
          </Accordion>

          <Accordion
            disableGutters
            elevation={0}
            sx={{ boxShadow: "none", borderBottom: "none" }}
          >
            <AccordionSummary expandIcon={<ExpandMoreIcon />}>
              <Typography fontWeight={300}>
                ‣ O sistema funciona offline?
              </Typography>
            </AccordionSummary>
            <AccordionDetails>
              <Typography>
                
              </Typography>
            </AccordionDetails>
          </Accordion>

          <Accordion
            disableGutters
            elevation={0}
            sx={{ boxShadow: "none", borderBottom: "none" }}
          >
            <AccordionSummary expandIcon={<ExpandMoreIcon />}>
              <Typography fontWeight={300}>
                ‣ Como posso entrar em contato com o suporte?
              </Typography>
            </AccordionSummary>
            <AccordionDetails>
              <Typography>
              </Typography>
            </AccordionDetails>
          </Accordion>
        </Box>
      </Box>

      <Box sx={{ mt: 5 }}>
        <Typography variant="h5" fontWeight="bold" gutterBottom>
          Fale Conosco
        </Typography>

        <Box
          component="form"
          sx={{ display: "flex", flexDirection: "column", gap: 3, mt: 2 }}
        >
          <TextField
            label="Fulano Junior"
            name="nome"
            fullWidth
          
          />

          <TextField
            label="fulanojunior@gmail.com"
            name="email"
            type="email"
            fullWidth
          />

          <TextField
            label="Descreva seu problema ou dúvida..."
            name="mensagem"
            fullWidth
            multiline
            minRows={6}
          />

          <Box sx={{ display: "flex", justifyContent: "flex-start" }}>
            <Button
              type="submit"
              variant="contained"
              sx={{
                backgroundColor: "#6200EE",
                fontWeight: 300,
                width: "33.33%",
              }}
            >
              Enviar
            </Button>
          </Box>
        </Box>
      </Box>
    </Container>
  );
}
