import { useState } from "react"
import Header from "../components/Header"
import SearchBar from "../components/SearchBar"
import ActionChips from "../components/ActionChips"
import GenericTable from "../components/table/GenericTable"
import Pagination from "../components/table/Pagination"
import aprobacionesMockData from "../data/aprobacionesMockData"

const Aprobaciones = () => {
  const [searchValue, setSearchValue] = useState("")
  const [selectedRows, setSelectedRows] = useState([])

  // Paginación
  const [page, setPage] = useState(1)
  const [rowsPerPage, setRowsPerPage] = useState(8)

  // Columnas específicas para Aprobaciones
  const columns = [
    { field: "cuit", headerName: "CUIT" },
    { field: "razonSocial", headerName: "Razón Social" },
    { field: "codigoActividad", headerName: "Código Actividad" },
    { field: "actividad", headerName: "Actividad" },
    { field: "diferenciaFiscalEstimada", headerName: "Diferencia Fiscal Estimada" },
    { field: "expediente", headerName: "Expediente" },
  ]

  // Filtrado por buscador
  const filteredData = aprobacionesMockData.filter(
    (row) =>
      row.cuit.toLowerCase().includes(searchValue.toLowerCase()) ||
      row.razonSocial.toLowerCase().includes(searchValue.toLowerCase()) ||
      row.expediente.toLowerCase().includes(searchValue.toLowerCase()),
  )

  // Calcular filas visibles para la página actual
  const paginatedData = filteredData.slice((page - 1) * rowsPerPage, page * rowsPerPage)

  // Selección
  const toggleRow = (id) => {
    setSelectedRows((prev) => (prev.includes(id) ? prev.filter((r) => r !== id) : [...prev, id]))
  }

  const selectAll = () => {
    if (selectedRows.length === filteredData.length) {
      setSelectedRows([])
    } else {
      setSelectedRows(filteredData.map((r) => r.id))
    }
  }

  // Acciones específicas para Aprobaciones
  const handleViewExpediente = (row) => {
    console.log("Ver expediente:", row)
    // Aquí iría la lógica para ver el expediente
  }

  const handleEditExpediente = (row) => {
    console.log("Editar expediente:", row)
    // Aquí iría la lógica para editar el expediente
  }

  return (
    <div className="min-h-screen bg-[#f3f6f9]">
      <Header />

      {/* Main Content */}
      <main className="px-6 py-8">
        <h1 className="text-3xl font-bold text-[#1f2832] mb-8">Aprobaciones</h1>

        <SearchBar value={searchValue} onChange={setSearchValue} />

        <ActionChips selectedRows={selectedRows} />

        <GenericTable
          columns={columns}
          rows={paginatedData}
          selectedRows={selectedRows}
          onSelectRow={toggleRow}
          onSelectAll={selectAll}
          onEdit={handleEditExpediente}
          onView={handleViewExpediente}
          showExpedienteActions={true}
        />

        <Pagination
          totalRows={filteredData.length}
          rowsPerPage={rowsPerPage}
          page={page}
          onPageChange={setPage}
          onRowsPerPageChange={(newRowsPerPage) => {
            setRowsPerPage(newRowsPerPage)
            setPage(1)
          }}
        />
      </main>
    </div>
  )
}

export default Aprobaciones
