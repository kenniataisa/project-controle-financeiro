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
      </Typography></>