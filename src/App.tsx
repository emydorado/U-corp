import { Routes, Route } from "react-router-dom";

import Home from "./pages/NoAuth/Home";
import Contacto from "./pages/NoAuth/Contacto";
import CasosDeExito from "./pages/NoAuth/CasosDeExito";
import ComoFunciona from "./pages/NoAuth/ComoFunciona";
import Nosotros from "./pages/NoAuth/Nosotros";
import Programas from "./pages/NoAuth/Programas";
import DetallesDeCurso from "./pages/Auth/DetallesCurso";
import Explorar from "./pages/Auth/Explorar";
import MisProgramas from "./pages/Auth/MisProgramas";
import ProgramasAuth from "./pages/Auth/Programas";

function App() {
  return (
    <Routes>
      {/* No Auth */}
      <Route path="/" element={<Home />} />
      <Route path="/CasosDeExito" element={<CasosDeExito />} />
      <Route path="/Contacto" element={<Contacto />} />
      <Route path="/ComoFunciona" element={<ComoFunciona />} />
      <Route path="/Nosotros" element={<Nosotros />} />
      <Route path="/Programas" element={<Programas />} />

      {/* Auth */}
      <Route path="/DetallesDeCurso" element={<DetallesDeCurso />} />
      <Route path="/Explorar" element={<Explorar />} />
      <Route path="/MisProgramas" element={<MisProgramas />} />
      <Route path="/ProgramasAuth" element={<ProgramasAuth />} />
    </Routes>
  );
}

export default App;
