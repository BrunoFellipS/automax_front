import { useEffect, useState } from "react";
import api from "../services/api";
import { Table, TableBody, TableCell, TableHead, TableRow, Button } from "@mui/material";
import CartForm from "./CartForm";

export default function CartList() {
  const [carts, setCarts] = useState([]);

  const loadCarts = async () => {
    const res = await api.get("/carts");
    setCarts(res.data);
  };

  const syncCarts = async () => {
    await api.get("/sync");
    loadCarts();
  };

  useEffect(() => {
    loadCarts();
  }, []);

  return (
    <div style={{ padding: "2rem" }}>
      <CartForm onCreated={loadCarts} />
      <Button variant="contained" color="primary" onClick={syncCarts} sx={{ mb: 2 }}>
        Sincronizar com API
      </Button>
      <Table>
        <TableHead>
          <TableRow>
            <TableCell>ID</TableCell>
            <TableCell>Data</TableCell>
            <TableCell>UserID</TableCell>
            <TableCell>Total Produtos</TableCell>
          </TableRow>
        </TableHead>
        <TableBody>
          {carts.map((c) => (
            <TableRow key={c.id}>
              <TableCell>{c.id}</TableCell>
              <TableCell>{c.date}</TableCell>
              <TableCell>{c.userId}</TableCell>
              <TableCell>{c.total_products}</TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  );
}
