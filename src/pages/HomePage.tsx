import { Paper, Typography, Box} from "@mui/material";

export default function HomePage() {
  return (
    <>
    <Paper sx={{ p: 3, borderRadius: 3 }}>
      <Typography variant="h4" fontWeight={900} gutterBottom>
        Bienvenido a la gestión de categorías 
      </Typography>

      <Typography sx={{ mt: 2 }}>
      Sistema para listar, crear categorías y realizar cálculos geométricos.
      </Typography>
    </Paper>

    <img src="https://fastly.picsum.photos/id/1060/800/300.jpg?hmac=Ul1hM6d2ZnlsATmBJPksBo_mOUGLkhUJB1EHdb3OYlY" />

    <Box sx={{p:3, borderRadius: 3, }}>
    <Paper>
      <Typography variant="h6" fontWeight={900} gutterBottom>
        Lista de categorías 
      </Typography>

      <Typography sx={{ mt: 2 }}>
      Se llena dinámicamente con personajes de Star Wars.
      </Typography>
    </Paper>
    </Box>

    <Box sx={{p:3, borderRadius:3, }}>
    <Paper>
      <Typography variant="h6" fontWeight={900} gutterBottom>
        Crear Categoría 
      </Typography>

      <Typography sx={{ mt: 2 }}>
      Registro dinámico con validación y alerta.
      </Typography>
    </Paper>
    </Box>

    <Box sx={{p:3, borderRadius:3, }}>
    <Paper>
      <Typography variant="h6" fontWeight={900} gutterBottom>
        Cálculos Básicos 
      </Typography>

      <Typography sx={{ mt: 2 }}>
      Áreas geométricas simples.
      </Typography>
    </Paper>
    </Box>

    <Box sx={{p:3, borderRadius:3, bgcolor:"#4ece1b"}}>
    <Paper>
      <Typography sx={{ mt: 2, bgcolor:"#4ece1b" }}>
      Sistema listo para gestionar categorías.
      </Typography>
    </Paper>
    </Box>

    <Box sx={{p:3, borderRadius:3,  bgcolor:"#15b0df"}}>
    <Paper>
      <Typography sx={{ mt: 2, bgcolor:"#15b0df" }}>
      Completa los datos antes de avanzar.
      </Typography>
    </Paper>
    </Box>

    </>
  );
}