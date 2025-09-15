import { BrowserRouter, Routes, Route } from "react-router-dom"
import Landing from "./pages/Landing"
import UniversoContribuyentes from "./pages/UniversoContribuyentes"

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        {/* Página inicial */}
        <Route path="/" element={<Landing />} />

        {/* Universo Contribuyentes */}
        <Route path="/universo-contribuyentes" element={<UniversoContribuyentes />} />
      </Routes>
    </BrowserRouter>
  )
}
