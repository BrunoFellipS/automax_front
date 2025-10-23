import { useState } from "react";
import api from "../services/api";
import { TextField, Button, Box } from "@mui/material";

export default function CartForm({ onCreated }) {
  const [form, setForm] = useState({
    userId: "",
    date: "",
    total_products: "",
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.userId || !form.date || !form.total_products) return;
    await api.post("/carts", {
      userId: parseInt(form.userId),
      date: form.date,
      total_products: parseInt(form.total_products),
    });
    setForm({ userId: "", date: "", total_products: "" });
    if (onCreated) onCreated();
  };

  return (
    <Box
      component="form"
      onSubmit={handleSubmit}
      sx={{
        display: "flex",
        gap: 2,
        alignItems: "center",
        marginBottom: 3,
      }}
    >
      <TextField
        label="User ID"
        name="userId"
        value={form.userId}
        onChange={handleChange}
      />
      <TextField
        label="Data (YYYY-MM-DD)"
        name="date"
        value={form.date}
        onChange={handleChange}
      />
      <TextField
        label="Total de Produtos"
        name="total_products"
        value={form.total_products}
        onChange={handleChange}
      />
      <Button type="submit" variant="contained" color="success">
        Adicionar Carrinho
      </Button>
    </Box>
  );
}
