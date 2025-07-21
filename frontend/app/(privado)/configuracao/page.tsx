import React, { useState } from "react";
import {
  Box,
  Button,
  Checkbox,
  FormControl,
  FormControlLabel,
  InputLabel,
  MenuItem,
  Select,
  TextField,
  Typography,
  Switch,
  Stack,
} from "@mui/material";

export default function Configurações() {
  const [form, setForm] = useState({
    nome: "",
    email: "",
    telefone: "",
    idioma: "pt-BR",
    moeda: "BRL",
    tema: "claro",
    senhaAtual: "",
    novaSenha: "",
    confirmarSenha: "",
    emailNotif: true,
    pushNotif: true,
    whatsappNotif: false,
    relatoriosMensais: true,
  });

  // Correção aplicada aqui: o tipo de 'e' já é adequado para TextField e Select.
  // A desestruturação e.target para name e value é segura.
  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    const { name, value } = e.target;
    setForm({ ...form, [name]: value });
  };

  const handleCheckboxChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const { name, checked } = event.target;
    setForm((prev) => ({ ...prev, [name]: checked }));
  };

  return (
    <Box sx={{ p: 4, maxWidth: "900px", mx: "auto" }}>
      {/* Títulos do Componente */}
      <Typography variant="h4" component="h1" gutterBottom> {/* Adicionado variant e component para melhor semântica HTML */}
        Configurações
      </Typography>
      <Typography variant="subtitle1" color="text.secondary" mb={4}> {/* Adicionado variant para consistência */}
        Gerencie suas preferências e configurações da conta
      </Typography>

      <Stack spacing={4}>
        {/* Perfil */}
        <Box>
          <Typography fontWeight="bold" mb={2}>
            🧍 Informações do Perfil
          </Typography>
          <Stack spacing={2}>
            <TextField
              fullWidth
              label="Nome"
              name="nome"
              value={form.nome}
              onChange={handleChange}
              margin="dense"
            />
            <TextField
              fullWidth
              label="E-mail"
              name="email"
              value={form.email}
              onChange={handleChange}
              margin="dense"
            />
            <TextField
              fullWidth
              label="Telefone"
              name="telefone"
              value={form.telefone}
              onChange={handleChange}
              margin="dense"
            />
          </Stack>
        </Box>
        {/* Notificações */}
        <Box>
          <Typography fontWeight="bold" mb={2}>
            🔔 Notificações
          </Typography>
          <Stack spacing={1}>
            <FormControlLabel
              control={
                <Switch
                  checked={form.emailNotif}
                  onChange={handleCheckboxChange}
                  name="emailNotif"
                />
              }
              label="Notificações por e-mail"
            />
            <FormControlLabel
              control={
                <Switch
                  checked={form.pushNotif}
                  onChange={handleCheckboxChange}
                  name="pushNotif"
                />
              }
              label="Notificações Push"
            />
            <FormControlLabel
              control={
                <Checkbox
                  checked={form.whatsappNotif}
                  onChange={handleCheckboxChange}
                  name="whatsappNotif"
                />
              }
              label="WhatsApp"
            />
            <FormControlLabel
              control={
                <Switch
                  checked={form.relatoriosMensais}
                  onChange={handleCheckboxChange}
                  name="relatoriosMensais"
                />
              }
              label="Relatórios Mensais"
            />
          </Stack>
        </Box>
        {/* Preferências */}
        <Box>
          <Typography fontWeight="bold" mb={2}>
            🎛️ Preferências
          </Typography>
          <Stack spacing={2}>
            <FormControl fullWidth margin="dense">
              <InputLabel id="idioma-label">Idioma</InputLabel> {/* Adicionado id para label */}
              <Select
                labelId="idioma-label"
                value={form.idioma}
                name="idioma"
                label="Idioma"
              >
                <MenuItem value="pt-BR">Português (Brasil)</MenuItem>
                <MenuItem value="en-US">Inglês (US)</MenuItem>
              </Select>
            </FormControl>
            <FormControl fullWidth margin="dense">
              <InputLabel id="moeda-label">Moeda</InputLabel> {/* Adicionado id para label */}
              <Select
                labelId="moeda-label" 
                value={form.moeda}
                name="moeda"
                label="Moeda"
              >
                <MenuItem value="BRL">Real (R$)</MenuItem>
                <MenuItem value="USD">Dólar ($)</MenuItem>
              </Select>
            </FormControl>
            <FormControl fullWidth margin="dense">
              <InputLabel id="tema-label">Tema</InputLabel> {/* Adicionado id para label */}
              <Select
                labelId="tema-label" 
                value={form.tema}

                name="tema"
                label="Tema"
              >
                <MenuItem value="claro">Claro</MenuItem>
                <MenuItem value="escuro">Escuro</MenuItem>
                <MenuItem value="automatico">Automático</MenuItem>
              </Select>
            </FormControl>
          </Stack>
        </Box>
        {/* Segurança */}
        <Box>
          <Typography fontWeight="bold" mb={2}>
            🔒 Segurança
          </Typography>
          <Stack spacing={2}>
            <TextField
              fullWidth
              type="password"
              label="Senha atual"
              name="senhaAtual"
              value={form.senhaAtual}
              onChange={handleChange}
              margin="dense"
            />
            <TextField
              fullWidth
              type="password"
              label="Nova senha"
              name="novaSenha"
              value={form.novaSenha}
              onChange={handleChange}
              margin="dense"
            />
            <TextField
              fullWidth
              type="password"
              label="Confirmar nova senha"
              name="confirmarSenha"
              value={form.confirmarSenha}
              onChange={handleChange}
              margin="dense"
            />
          </Stack>
        </Box>
      </Stack>
      <Box mt={4} textAlign="center">
        <Button variant="contained" sx={{ bgcolor: "#9400D3" }}>
          SALVAR ALTERAÇÕES
        </Button>
      </Box>
    </Box>
  );
}