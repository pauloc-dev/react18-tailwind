import { useState } from 'react'
import Header from '../components/Header'
import SearchBar from '../components/SearchBar'
import ActionChips from '../components/ActionChips'
import GenericTable from '../components/table/GenericTable'
import Pagination from '../components/table/Pagination'
import EditModal from '../components/modals/EditModal'
import AddModal from '../components/modals/AddModal'
import contribuyentesMockData from '../data/mockData'

const UniversoContribuyentes = () => {
  const [searchValue, setSearchValue] = useState('')
  const [editModalOpen, setEditModalOpen] = useState(false)
  const [addModalOpen, setAddModalOpen] = useState(false)
  const [selectedRows, setSelectedRows] = useState([])

  //Paginación
  const [page, setPage] = useState(1)
  const [rowsPerPage, setRowsPerPage] = useState(5)

  //Columnas configurables
  const columns = [
    { field: 'cuit', headerName: 'CUIT' },
    { field: 'razonSocial', headerName: 'Razón Social' },
    { field: 'periodo', headerName: 'Período' },
    { field: 'codigoActividad', headerName: 'Código Actividad' },
    { field: 'actividad', headerName: 'Actividad' },
  ]

  //Filtrado por buscador
  const filteredData = contribuyentesMockData.filter(
    (row) =>
      row.cuit.toLowerCase().includes(searchValue.toLowerCase()) ||
      row.razonSocial.toLowerCase().includes(searchValue.toLowerCase())
  )

  //Calcular filas visibles para la página actual
  const paginatedData = filteredData.slice(
    (page - 1) * rowsPerPage,
    page * rowsPerPage
  )

  // Selección
  const toggleRow = (id) => {
    setSelectedRows((prev) =>
      prev.includes(id) ? prev.filter((r) => r !== id) : [...prev, id]
    )
  }

  const selectAll = () => {
    if (selectedRows.length === filteredData.length) {
      setSelectedRows([])
    } else {
      setSelectedRows(filteredData.map((r) => r.id))
    }
  }

  return (
    <div className="min-h-screen bg-white px-32 py-10">
      <Header />
      <SearchBar value={searchValue} onChange={setSearchValue} />

      <ActionChips
        onAdd={() => setAddModalOpen(true)}
        selectedRows={selectedRows}
      />

      <GenericTable
        columns={columns}
        rows={paginatedData}
        selectedRows={selectedRows}
        onSelectRow={toggleRow}
        onSelectAll={selectAll}
        onEdit={(row) => {
          setEditModalOpen(true)
          console.log("Editando fila:", row)
        }}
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
      <EditModal open={editModalOpen} onClose={() => setEditModalOpen(false)} />
      <AddModal open={addModalOpen} onClose={() => setAddModalOpen(false)} />
    </div>
  )
}

export default UniversoContribuyentes
