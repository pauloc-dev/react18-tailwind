import { Chip } from '@mui/material'
import { chipCargarIndividual, chipGenerarLote, chipImportarLotes } from '../styles/actionChipsStyles'

const ActionChips = ({ onAdd, selectedRows }) => (
  <div className="flex gap-4 mb-6">
    <Chip label="Importar Lotes" onClick={onAdd} sx={chipImportarLotes} />

    <Chip
      label="Cargar Individual"
      onClick={() => console.log('Eliminar filas:', selectedRows)}
      sx={chipCargarIndividual}
    />

    <Chip
      label="Generar Lote"
      onClick={() => console.log('Eliminar filas:', selectedRows)}
      sx={chipGenerarLote(selectedRows.length > 0)}
    />
  </div>
)

export default ActionChips
