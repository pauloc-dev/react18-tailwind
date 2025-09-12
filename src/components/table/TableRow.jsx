import { Checkbox, Typography, IconButton } from '@mui/material'
import { Visibility, Edit, Delete } from '@mui/icons-material'

const TableRow = ({ row, isSelected, onSelectRow, onEdit }) => {
  return (
    <div className={`flex ${isSelected ? 'bg-grey-50' : 'bg-white'} border-b border-grey-300`}>
      <div className="w-12 flex items-center justify-center py-3 border-r border-grey-300">
        <Checkbox
          checked={isSelected}
          onChange={onSelectRow}
          sx={{ color: '#69788A', '&.Mui-checked': { color: '#69788A' } }}
        />
      </div>

      <div className="flex-1 py-3 px-4 border-r border-grey-300">
        <Typography>{row.cuit}</Typography>
      </div>
      <div className="flex-1 py-3 px-4 border-r border-grey-300">
        <Typography>{row.razonSocial}</Typography>
      </div>
      <div className="flex-1 py-3 px-4 border-r border-grey-300">
        <Typography>{row.periodo}</Typography>
      </div>
      <div className="flex-1 py-3 px-4 border-r border-grey-300">
        <Typography>{row.codigoActividad}</Typography>
      </div>
      <div className="flex-1 py-3 px-4 border-r border-grey-300">
        <Typography>{row.actividad}</Typography>
      </div>

      <div className="w-12 flex items-center justify-center py-2 border-r border-grey-300">
        <IconButton size="small"><Visibility /></IconButton>
      </div>
      <div className="w-12 flex items-center justify-center py-2 border-r border-grey-300">
        <IconButton size="small" onClick={onEdit}><Edit /></IconButton>
      </div>
      <div className="w-12 flex items-center justify-center py-2">
        <IconButton size="small"><Delete /></IconButton>
      </div>
    </div>
  )
}

export default TableRow
