import { AppBar, Box, Button, Container, Toolbar, Typography } from "@mui/material";
import { NavLink, Route, Routes } from "react-router-dom";

import HomePage from "./pages/HomePage";
import AboutPage from "./pages/InformacionPage";
import NotFoundPage from "./pages/NotFoundPage";
import CategoriasPage from "./pages/CategoriasPage";
import NuevaCategoriaPage from "./pages/NuevaCategoriaPage";
import CalculosPage from "./pages/CalculosPage";

const linkBtnSx = {
  color: "white",
  textTransform: "none",
  borderRadius: 2,
  px: 2,
  "&.active": { bgcolor: "hsla(0, 0.00%, 100.00%, 0.00)" },
};

export default function App() {
  return (
    <>
      <AppBar position="static" sx={{ bgcolor:" #2e830c" }}>
        <Toolbar sx={{ gap: 1 }}>
          <Typography variant="h6" sx={{ fontWeight: 800, mr: 2 }}>
            Gestión de Categorías
          </Typography>

          <Button component={NavLink} to="/" end sx={linkBtnSx}>
            Home
          </Button>
          <Button component={NavLink} to="/categorias" sx={linkBtnSx}>
            Categorias
          </Button>
          <Button component={NavLink} to="/nueva" sx={linkBtnSx}>
            Nueva categoria
          </Button>
          <Button component={NavLink} to="/calculos" sx={linkBtnSx}>
            Calculos
          </Button>
          <Button component={NavLink} to="/informacion" sx={linkBtnSx}>
            Información
          </Button>

          <Box sx={{ flex: 1 }} />
        </Toolbar>
      </AppBar>

      <Container sx={{ py: 3 }}>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/categorias" element={<CategoriasPage />} />
          <Route path="/nueva" element={<NuevaCategoriaPage />} />
          <Route path="/calculos" element={<CalculosPage />} />
          <Route path="/informacion" element={<AboutPage />} />
          <Route path="*" element={<NotFoundPage />} />
        </Routes>
      </Container>
    </>
  );
}