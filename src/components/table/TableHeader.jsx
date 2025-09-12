import { Checkbox, Typography } from '@mui/material'
import { KeyboardArrowDown } from '@mui/icons-material'

const TableHeader = ({ selectedRows, totalRows, onSelectAll, isIndeterminate }) => {
  return (
    <div className="flex bg-white border-b border-grey-300">
      {/* Checkbox general */}
      <div className="w-12 flex items-center justify-center py-3 border-r border-grey-300">
        <Checkbox
          checked={selectedRows.length === totalRows && totalRows > 0}
          indeterminate={isIndeterminate}
          onChange={onSelectAll}
          sx={{
            color: '#69788A',
            '&.Mui-checked': { color: '#69788A' },
          }}
        />
      </div>

      {/* Columnas */}
      <div className="flex-1 py-3 px-4 border-r border-grey-300">
        <Typography className="font-open-sans font-bold text-dark-blue-text">
          CUIT
        </Typography>
      </div>
      <div className="flex-1 py-3 px-4 border-r border-grey-300 flex items-center gap-2">
        <Typography className="font-open-sans font-bold text-dark-blue-text">
          Razón Social
        </Typography>
        <KeyboardArrowDown sx={{ color: '#101E37' }} />
      </div>
      <div className="flex-1 py-3 px-4 border-r border-grey-300">
        <Typography className="font-open-sans font-bold text-dark-blue-text">
          Período
        </Typography>
      </div>
      <div className="flex-1 py-3 px-4 border-r border-grey-300">
        <Typography className="font-open-sans font-bold text-dark-blue-text">
          Código Actividad
        </Typography>
      </div>
      <div className="flex-1 py-3 px-4 border-r border-grey-300">
        <Typography className="font-open-sans font-bold text-dark-blue-text">
          Actividad
        </Typography>
      </div>
      <div className="w-12"></div>
      <div className="w-12"></div>
      <div className="w-12"></div>
    </div>
  )
}

export default TableHeader
