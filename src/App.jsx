import { BrowserRouter, Routes, Route } from "react-router-dom"
import Landing from "./pages/Landing"
import UniversoContribuyentes from "./pages/UniversoContribuyentes"
import Aprobaciones from "./pages/Aprobaciones"

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        {/* Página inicial */}
        <Route path="/" element={<Landing />} />

        {/* Universo Contribuyentes */}
        <Route path="/universo-contribuyentes" element={<UniversoContribuyentes />} />
        <Route path="/fiscalizacion" element={<Aprobaciones/>} />
        <Route path="/tableros" element={<div>Tableros Page (to be implemented)</div>} />
        <Route path="/seleccion-candidatos" element={<div>Selección de Candidatos Page (to be implemented)</div>} />
        
        <Route path="*" element={<div>404 Not Found</div>} />

      </Routes>
    </BrowserRouter>
  )
}
