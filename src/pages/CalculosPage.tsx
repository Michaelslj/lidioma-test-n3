import { useMemo, useState } from "react";
import { Paper, TextField, Typography } from "@mui/material";

export default function CalculosPage() {
  const [base, setBase] = useState(0);
  const [altura, setAltura] = useState(0);
  const [largo, setLargo] = useState(0);
  const [ancho, setAncho] = useState(0);

  const result = useMemo(() => base * altura /2, [base, altura]);
  const respues = useMemo(() => largo * ancho, [largo, ancho]);

  return (
    <Paper sx={{ p: 3, borderRadius: 3 }}>
      <Typography variant="h5" fontWeight={900} gutterBottom>
        Cálculos matemáticos
      </Typography>

      <Typography variant="h5" fontWeight={900} gutterBottom>
        Área del triángulo
      </Typography>

      <Typography>
      <TextField
        label="Base"
        type="number"
        value={base}
        onChange={(e) => setBase(Number(e.target.value))}
        sx={{ mr: 2, mb: 2 }}
      />
      </Typography>
      
      <Typography>
      <TextField
        label="Altura"
        type="number"
        value={altura}
        onChange={(e) => setAltura(Number(e.target.value))}
        sx={{ mb: 2 }}
      />
      </Typography>

      <Typography sx={{ mt: 1 }}>
        Área: <strong>{result}</strong>
      </Typography>

      <Typography variant="h5" fontWeight={900} gutterBottom>
        Área del rectángulo
      </Typography>
      <Typography>
      <TextField
        label="Largo"
        type="number"
        value={largo}
        onChange={(e) => setLargo(Number(e.target.value))}
        sx={{ mr: 2, mb: 2 }}
      />
      </Typography>

      <Typography>
      <TextField
        label="Ancho"
        type="number"
        value={ancho}
        onChange={(e) => setAncho(Number(e.target.value))}
        sx={{ mb: 2 }}
      />
      </Typography>

      <Typography sx={{ mt: 1 }}>
        Área: <strong>{respues}</strong>
      </Typography>
    </Paper>
  );
}