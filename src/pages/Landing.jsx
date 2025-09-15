import { useNavigate } from "react-router-dom"
import Header from "../components/Header"
import { AltaContribuyentesIcon, FiscalizacionIcon, SeleccionCandidatosIcon, TablerosIcon } from "../icons"

const Landing = () => {
  const navigate = useNavigate()

  // Array de cards
  const cards = [
    {
      id: "universo",
      title: "Universo Contribuyentes",
      icon: <AltaContribuyentesIcon className="w-12 h-12 text-green-600 mb-3" />,
      route: "/universo-contribuyentes",
    },
    {
        id: "fiscalizacion",
        title: "Fiscalización",
        icon: <FiscalizacionIcon className="w-12 h-12 text-red-600 mb-3" />,
        route: "/fiscalizacion",
    },
    {
        id: "tableros",
        title: "Tableros",
        icon: <TablerosIcon className="w-12 h-12 text-blue-600 mb-3" />,
        route: "/tableros",
    },
    {
        id: "seleccion",
        title: "Selección de Candidatos",
        icon: <SeleccionCandidatosIcon className="w-12 h-12 text-yellow-600 mb-3" />,
        route: "/seleccion-candidatos",
    },
    // Agregá más cards según sea necesario
  ]

  return (
    <div className="min-h-screen bg-white px-32 py-10">
      <Header />

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mt-10">
        {cards.map((card) => (
          <div
            key={card.id}
            onClick={() => navigate(card.route)}
            className="cursor-pointer flex flex-col items-center p-6 bg-white rounded-xl shadow hover:shadow-lg transition"
          >
            {card.icon}
            <span className="font-semibold text-gray-700">{card.title}</span>
          </div>
        ))}
      </div>
    </div>
  )
}

export default Landing
