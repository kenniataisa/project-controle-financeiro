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
}