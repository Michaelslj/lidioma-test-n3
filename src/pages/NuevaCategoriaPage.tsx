import { useMemo, useState } from "react";
import { Button, Paper, TextField, Typography } from "@mui/material";

export default function NuevaCategoriaPage() {
  const [a, setA] = useState("");
  const [b, setB] = useState("");


  return (
    <Paper sx={{ p: 3, borderRadius: 3 }}>
      <Typography variant="h5" fontWeight={900} gutterBottom>
      Registrar Nueva Categoría
      </Typography>
      <Typography>
      <TextField
        label="Nombre:"
        type="string"
        value={a}
        onChange={(e) => setA((e.target.value))}
        sx={{ mr: 2, mb: 2 }}
      />
      </Typography>
      <Typography>
      <TextField
        label="Descripción"
        type="string"
        value={b}
        onChange={(e) => setB((e.target.value))}
        sx={{ mb: 2 }}
      />
      </Typography>

    <Button sx= {{borderRadius: 3, px: 2}}>
      Guardar categoría
      </Button>
    </Paper>
  );
}